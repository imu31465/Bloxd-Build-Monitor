export const id = 0;
export const ids = [0];
export const modules = {
  43721: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CapeMaterialPlugin: () => ax,
      HueTintMaterialPlugin: () => Px,
      LifeformMaterialPlugin: () => zx,
      OverlayMaterialPlugin: () => Wx
    });
    var rx = Ox(43726),
      Kx = Ox(40366);
    class hx extends((0, rx.g)(Kx.e)) {}(0, rx.j)(Kx.e, hx);
    var cx = Ox(39676);
    class Jx extends((0, rx.g)(cx.e)) {}(0, rx.j)(cx.e, Jx);
    var tx = Ox(40204);
    class Sx extends((0, rx.g)(tx.f)) {}(0, rx.j)(tx.f, Sx);
    var Dx = Ox(39699),
      ox = Ox(43021),
      ix = Ox(39691);
    class Xx extends((0, rx.g)(ix.i)) {
      constructor(xx, Hx, Ox) {
        super(xx, Hx, Ox), (0, Dx.j)(xx)
      }
      dispose(xx) {
        (0, Dx.l)(this._material), super.dispose(xx)
      }
    }(0, rx.j)(ix.i, Xx), (0, ix.k)({
      disableUnusedSpecularTerm: rx.c,
      isLightingDisabled: xx => xx instanceof ox.StandardMaterial && xx.disableLighting
    });
    var Ix = Ox(41076);
    class jx extends((0, rx.g)(Ix.f)) {}(0, rx.j)(Ix.f, jx);
    var Nx = Ox(41178),
      Ax = Ox(39560),
      fx = Ox(40478),
      Tx = Ox(39686);
    class ax extends((0, rx.g)(Nx.b)) {}(0, rx.j)(Nx.b, ax);
    class Px extends((0, rx.g)(Ax.c)) {}(0, rx.j)(Ax.c, Px);
    class zx extends((0, rx.g)(fx.p)) {}(0, rx.j)(fx.p, zx);
    class Wx extends((0, rx.g)(Tx.e)) {}(0, rx.j)(Tx.e, Wx)
  },
  54908: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      addBabylonLights: () => dH,
      createSceneParticleSystem: () => QH,
      default: () => sH
    });
    var rx = Ox(54911),
      Kx = (Ox(42701), Ox(43719), Ox(43233), Ox(54917)),
      hx = Ox(39549),
      cx = Ox(39424),
      Jx = Ox(54926),
      tx = Ox(54932),
      Sx = Ox(39612),
      Dx = (Ox(43726), Ox(54943)),
      ox = Ox(54941),
      ix = Ox(41115),
      Xx = Ox(54949),
      Ix = Ox(42569),
      jx = Ox(41094);
    const Nx = "gpuParticles",
      Ax = "gpuParticlesSummed",
      fx = jx.t,
      Tx = xx => xx / 4,
      ax = (xx, Hx, Ox, rx) => Array.from({
        length: Hx
      }, ((Kx, hx) => `(${((xx,Hx,Ox)=>0===Hx?`${xx} < 1`:Hx===Ox-1?`${xx} >= ${Hx}`:`${xx} == ${Hx}`)(xx,hx,Hx)} ? ${Ox(hx)} : ${rx})`)).join("\n\t\t+ "),
      Px = (xx, Hx, Ox) => `vec4 ${xx}(int i) {\n\treturn ${ax("i",Ox,(xx=>`gpuParticleSystem[${Hx+xx}]`),"vec4(0.0)")};\n}\n`,
      zx = `\n${Px("colorPositionsAt",Tx(fx.colorPositions),jx.e/4)}\n${Px("color1At",Tx(fx.color1),jx.e)}\n${Px("color2At",Tx(fx.color2),jx.e)}\n${Px("velocityAt",Tx(fx.sN),jx.e)}\n${Px("remapStopAt",Tx(fx.remap),jx.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${ax("j",4,(xx=>`v[${xx}]`),"0.0")};\n}\n`,
      Wx = (xx, Hx, Ox, rx) => xx ? `${Ox}(${rx})` : `gpuParticleSystem[${Hx} + ${rx}]`,
      Yx = xx => `gpuParticleSystem[${xx>>2}].${"xyzw"[3&xx]}`,
      Fx = xx => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${jx.e}\n#define COLOR_POSITIONS ${Tx(fx.colorPositions)}\n#define COLOR1 ${Tx(fx.color1)}\n#define COLOR2 ${Tx(fx.color2)}\n#define VELOCITY ${Tx(fx.sN)}\n#define REMAP ${Tx(fx.remap)}\n#define RECORDS_PER_ROW ${jx.n}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${jx.p/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Yx(fx.gravity)}, ${Yx(fx.gravity+1)}, ${Yx(fx.gravity+2)}); }\nint colorCount() { return int(${Yx(fx.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${Tx(fx.colorDead)}]; }\nint velocityCount() { return int(${Yx(fx.velocityCount)}); }\nint remapCount() { return int(${Yx(fx.remapCount)}); }\n${xx?zx:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${xx?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${Wx(xx,"COLOR1","color1At","i")}, ${Wx(xx,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${Wx(xx,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${Wx(xx,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${Wx(xx,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${Wx(xx,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${Wx(xx,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${Wx(xx,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${Wx(xx,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      ux = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Ix.d.ShadersStore[`${Nx}VertexShader`] = Fx(!1), Ix.d.ShadersStore[`${Nx}PixelShader`] = ux, Ix.d.ShadersStore[`${Ax}VertexShader`] = Fx(!0), Ix.d.ShadersStore[`${Ax}PixelShader`] = ux;
    const dx = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Gx = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var bx = Ox(41088),
      Mx = Ox(54958);
    class Qx extends bx.b {
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, Ox), this.renderer = Ox, this.oN = rx, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(jx.p), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, Mx.e)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (xx, Hx) => {
          const {
            engine: Ox
          } = this, rx = Ox._gl;
          Ox._bindTextureDirectly(rx.TEXTURE_2D, this.records, !0), Ox._unpackFlipY(!1);
          const Kx = this.ring.recordBits;
          for (let hx = xx; hx < Hx;) {
            const xx = Math.floor(hx / jx.n),
              Ox = Math.min(Hx, (xx + 1) * jx.n);
            rx.texSubImage2D(rx.TEXTURE_2D, 0, hx % jx.n * 4, xx, 4 * (Ox - hx), 1, rx.RGBA_INTEGER, rx.UNSIGNED_INT, Kx, hx * jx.i), hx = Ox
          }
          Ox._bindTextureDirectly(rx.TEXTURE_2D, null)
        }, this.id = xx;
        const Kx = rx.rj();
        this.engine = Kx;
        const hx = Math.max(1, Hx),
          cx = Math.min(hx, jx.n);
        this.records = Kx.createRawTexture(null, 4 * cx, Math.ceil(hx / cx), Dx.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Dx.e.TEXTURE_NEAREST_SAMPLINGMODE, null, Dx.e.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.oN.getAnimationRatio() || 1;
        const Hx = this.oN.getFrameId();
        if (Hx === this.animatedFrame) return !1;
        const Ox = super.animate(xx);
        return Ox && (this.animatedFrame = Hx, this.ring.takeUploads(this.uploadSlots)), Ox
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(xx) {
        (0, Mx.f)(this, this.uniforms, this.uniformBits, xx);
        for (const Ox of jx.s) this.uniforms[Ox] = this.uniformBits[Ox];
        var Hx;
        (0, Mx.i)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Hx = this.ramp) || void 0 === Hx || Hx.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = ox.d.CreateRGBATexture(this.rampTexels.texels, jx.m, 1, this.oN, !1, !1, Dx.e.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var xx;
        this.records.dispose(), null === (xx = this.ramp) || void 0 === xx || xx.dispose(), this.ramp = null
      }
    }
    const mx = "the context was lost before the programs linked";
    class sx {
      constructor(xx, Hx) {
        this.oN = xx, this.reportFailure = Hx, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Nx, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, Xx.b)(), this.engine = xx.rj(), this.whiteRamp = ox.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, xx, !1, !1, Dx.e.TEXTURE_NEAREST_SAMPLINGMODE);
        const Ox = this.linkPair(Nx),
          rx = null !== Ox && Ox !== mx ? this.linkPair(Ax) : Ox;
        null === rx && null !== Ox ? (console.warn(`GPU particles link their fallback here: ${Ox}`), this.reportFailure(Ox, !0)) : null !== rx && this.fail(rx === mx ? mx : null !== Ox && void 0 !== Ox ? Ox : rx)
      }
      RV(xx, Hx) {
        const Ox = jx.n * this.engine.getCaps().maxTextureSize;
        Hx > Ox && this.warnOnce(`capacity:${xx}`, `particle system ${xx} holds ${Ox} particles, not ${Hx}: its records texture's limit`);
        const rx = new Qx(xx, Math.min(Hx, Ox), this, this.oN);
        return this.oN.addParticleSystem(rx), rx
      }
      canDraw(xx) {
        var Hx, Ox;
        if (this.failed || null === (Hx = xx.texture) || void 0 === Hx || null === (Ox = Hx.mirror) || void 0 === Ox || !Ox.isReady()) return !1;
        for (const rx of (0, ix.h)(xx.blendMode))
          if (!this.effectFor(rx).isReady()) return !1;
        return !0
      }
      disposeStopped(xx) {
        this.oN._toBeDisposed.push(xx)
      }
      remove(xx) {
        this.oN.removeParticleSystem(xx), xx.releaseGl()
      }
      render(xx) {
        var Hx;
        if (!xx.isReady() || !xx.hasLiveParticles()) return 0;
        const {
          engine: Ox,
          oN: rx,
          frame: Kx
        } = this;
        xx.prepareDraw(this.warnOnce), xx.drawOffset(Kx, 0), Kx[3] = xx.drawTime();
        const hx = xx.ring.drawStart(),
          cx = xx.ring.drawCount(),
          Jx = null !== (Hx = xx.ramp) && void 0 !== Hx ? Hx : this.whiteRamp;
        Ox.setState(!1);
        for (const tx of (0, ix.h)(xx.blendMode)) {
          const Hx = this.effectFor(tx);
          Ox.enableEffect(Hx), Hx.setTexture("gpuParticleTexture", xx.texture.mirror), Hx.setTexture("gpuParticleRampTexture", Jx), Hx._bindTexture("gpuParticleRecords", xx.records), Hx.setMatrix("gpuParticleView", rx.getViewMatrix()), Hx.setMatrix("gpuParticleProjection", rx.getProjectionMatrix()), Hx.setFloatArray4("gpuParticleSystem", xx.uniforms), Hx.setFloat4("gpuParticleFrame", Kx[0], Kx[1], Kx[2], Kx[3]), Hx.setFloat2("gpuParticleRange", hx, cx), Hx.setFloat("gpuParticleRamp", xx.uniforms[jx.t.ramp]), Ox.bindBuffers(this.vertexBuffers, null, Hx), Ox.setAlphaMode((0, ix.g)(tx)), Ox.drawArraysType(Dx.e.MATERIAL_TriangleStripDrawMode, 0, 4, cx), Hx._bindTexture("gpuParticleRecords", null)
        }
        return Ox.setAlphaMode(Dx.e.ALPHA_DISABLE), cx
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
        const Hx = xx.getPipelineContext(),
          Ox = this.gl();
        Ox && null === this.pairFailure && (!Hx || Hx.isParallelCompiled && !Hx.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Hx.isParallelCompiled && Hx.program && (Ox.getProgramParameter(Hx.program, Ox.LINK_STATUS) || this.programFailed(function(xx, Hx, Ox) {
          if (xx.isContextLost()) return mx;
          for (const [rx, Kx] of [
              ["VERTEX SHADER", Hx.vertexShader],
              ["FRAGMENT SHADER", Hx.fragmentShader]
            ]) {
            const Hx = Kx && !xx.getShaderParameter(Kx, xx.COMPILE_STATUS) ? xx.getShaderInfoLog(Kx) : null;
            if (Hx) return `${rx} ${Hx}`
          }
          return xx.getProgramInfoLog(Ox) || "a program did not link"
        }(Ox, Hx, Hx.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(xx) {
        return xx === ix.e ? this.multiplyEffect : this.effect
      }
      createEffect(xx, Hx) {
        return this.engine.createEffect(xx, [], dx, Gx, Hx, void 0, void 0, ((Hx, Ox) => {
          var rx;
          xx === this.shader && this.programFailed(null !== (rx = this.gl()) && void 0 !== rx && rx.isContextLost() ? mx : function(xx) {
            const Hx = xx.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Hx) ? "a program failed, its log not in this browser's stack" : Hx.replace(/^Error: /, "")
          }(Ox))
        }))
      }
      programFailed(xx) {
        this.linkingPair ? this.pairFailure ??= xx : this.fail(xx)
      }
      fail(xx) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${xx}`), this.reportFailure(xx, !1);
          for (const xx of this.oN.QG.slice()) xx instanceof Qx && xx.disposeOnStop && xx.dispose()
        }
      }
    }
    var nx = Ox(42528);
    class lx extends nx.e {
      createEffect() {
        const xx = super.createEffect(...arguments);
        return px(xx), ex.has(xx) || (ex.add(xx), xx.onCompileObservable.add((() => {
          px(xx)
        }))), xx
      }
    }
    const ex = new WeakSet;

    function px(xx) {
      xx._vertexSourceCodeBeforeMigration = "", xx._fragmentSourceCodeBeforeMigration = ""
    }
    var Ex = Ox(42973),
      Rx = Ox(43704),
      Ux = Ox(42667),
      qx = Ox(42933),
      Lx = Ox(42924),
      Vx = Ox(42841),
      wx = Ox(43767),
      Bx = Ox(39886),
      Zx = Ox(54962),
      gx = Ox(54967),
      Cx = Ox(54974),
      kx = Ox(42867),
      yx = Ox(4208),
      vx = Ox(39751),
      xH = Ox(43064),
      HH = Ox(39835),
      OH = Ox(39776);

    function rH(xx) {
      if (xx.visibility < 1 || !xx.isVisible || !xx.isEnabled() || xx.metadata[OH.f] || !xx.isReady()) return !0;
      const Hx = xx.YG;
      if (!Hx || 0 === Hx.length) return !0;
      for (let Ox = 0; Ox < Hx.length; Ox++) {
        const rx = Hx[Ox],
          Kx = rx.Sj();
        if (!Kx || !Kx.isReadyForSubMesh(xx, rx, !1)) return !0
      }
      return !1
    }
    class KH {
      constructor(xx, Hx) {
        this.xX = xx, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Hx.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      qo(xx) {
        var Hx;
        const Ox = this.armed;
        if (this.armed = !1, this.vis = null, !Ox) return !1;
        this.culled = 0;
        const {
          xX: rx
        } = this, Kx = null === (Hx = rx.JG) || void 0 === Hx ? void 0 : Hx.visibility;
        if (!Kx || !xx || rx.yo.Yj) return !1;
        if (!(rx.Ki.BJx[0] >= HH.i)) return !1;
        const hx = xx.getProjectionMatrix().m;
        if (0 !== hx[15]) return !1;
        const cx = rx.NX,
          Jx = xx.globalPosition,
          tx = this.eye;
        return tx[0] = Jx.x + cx[0], tx[1] = Jx.y + cx[1], tx[2] = Jx.z + cx[2], !!Kx.eyeClear(tx[0], tx[1], tx[2], xx.minZ, hx, rx.Ki) && (this.vis = Kx, this.passable.clear(), this.count = 0, !0)
      }
      see(xx, Hx) {
        const Ox = this.count++;
        if (Ox === this.cellSlots.length) {
          const xx = new Int32Array(2 * Ox);
          xx.set(this.cellSlots), this.cellSlots = xx
        }
        this.cellSlots[Ox] = Hx, this.meshes[Ox] = xx
      }
      seeThrough(xx) {
        this.passable.add(xx)
      }
      finish(xx, Hx) {
        const {
          vis: Ox,
          eye: rx,
          meshes: Kx,
          count: hx,
          cellSlots: cx
        } = this, {
          Ki: Jx
        } = this.xX, [tx, Sx] = Jx.BJx, Dx = null !== Ox && Ox.update(rx[0], rx[1], rx[2], Jx.Uo, tx, Sx, this.passable);
        let ox = 0;
        for (let ix = 0; ix < hx; ix++) {
          const rx = Kx[ix];
          if (Dx) {
            const xx = 3 * cx[ix];
            if (xx >= 0 && !Ox.isDrawn(Hx[xx], Hx[xx + 1], Hx[xx + 2])) {
              ox++;
              continue
            }
          }
          kx.i.prototype.push.call(xx, rx)
        }
        Kx.fill(null, 0, hx), this.count = 0, this.vis = null, this.culled = ox
      }
    }
    var hH = Ox(39817),
      cH = Ox(39761),
      JH = Ox(43039),
      tH = Ox(54982),
      SH = Ox(43047),
      DH = Ox(42989);
    let oH = 1;
    const iH = new WeakSet;

    function XH() {
      return oH
    }

    function IH() {
      oH = oH >= 1073741823 ? 1 : oH + 1
    }

    function jH(xx) {
      const Hx = xx.metadata;
      if (!Hx || !0 !== Hx[vx.l]) return;
      const Ox = Hx[vx.q],
        rx = null === Ox || void 0 === Ox ? void 0 : Ox._noaStamps;
      if (!Ox || !rx) return;
      const Kx = Ox.entries.indexOf(xx);
      Kx >= 0 && (rx[Kx] = 0)
    }

    function NH(xx) {
      const Hx = xx.YG;
      for (let Ox = 0; Ox < Hx.length; Ox++) {
        const xx = Hx[Ox].Sj();
        if (xx && !xx.isFrozen) return !1
      }
      for (let Ox = 0; Ox < Hx.length; Ox++) {
        const xx = Hx[Ox].Sj();
        xx && iH.add(xx)
      }
      return !0
    }
    let AH = !1;
    const fH = new WeakSet;

    function TH(xx, Hx) {
      const Ox = xx[Hx];
      if ("function" !== typeof Ox) throw new Error(`terrainDrawState: Babylon has no ${Hx} to hook`);
      return Ox
    }

    function aH(xx, Hx, Ox, rx, Kx) {
      const hx = Ox.Ki.Uo,
        cx = new Map;
      let Jx = 0;
      const tx = new KH(Ox, xx),
        Sx = new hH.d(hx, xx.rj());
      ! function(xx) {
        if (fH.has(xx) || (fH.add(xx), xx.onContextLostObservable.add(IH), xx.Oj.add(IH)), AH) return;
        AH = !0;
        const Hx = tH.e.prototype,
          Ox = TH(Hx, "_markSubMeshesAsDirty");
        Object.assign(Hx, {
          _markSubMeshesAsDirty(xx) {
            Ox.call(this, xx), jH(this)
          }
        });
        const rx = TH(DH.c.prototype, "_syncParentEnabledState");
        Object.assign(DH.c.prototype, {
          _syncParentEnabledState() {
            rx.call(this), jH(this)
          }
        });
        const Kx = TH(SH.e.prototype, "resetDrawCache");
        SH.e.prototype.resetDrawCache = function(xx, Hx) {
          Kx.call(this, xx, Hx), jH(this.getMesh())
        };
        const hx = JH.b.prototype,
          cx = TH(hx, "markDirty");
        hx.markDirty = function(xx) {
          cx.call(this, xx), iH.has(this) && IH()
        };
        const Jx = TH(hx, "_markAllSubMeshesAsDirty");
        Object.assign(hx, {
          _markAllSubMeshesAsDirty(xx) {
            Jx.call(this, xx), iH.has(this) && IH()
          }
        })
      }(xx.rj());
      let Dx = new Float64Array(384),
        ox = new Int32Array(64),
        ix = new Uint8Array(64),
        Xx = new Float64Array(64),
        Ix = new Int32Array(192),
        jx = 0;
      const Nx = [],
        Ax = new Float64Array(24),
        fx = () => {
          const xx = Nx.pop();
          return void 0 !== xx ? (ox[xx] = 0, xx) : (jx === ox.length && (Dx = PH(Dx, new Float64Array(2 * Dx.length)), ox = PH(ox, new Int32Array(2 * ox.length)), ix = PH(ix, new Uint8Array(2 * ix.length)), Xx = PH(Xx, new Float64Array(2 * Xx.length)), Ix = PH(Ix, new Int32Array(2 * Ix.length))), jx++)
        },
        Tx = xx => {
          const Hx = 6 * xx._noaSlot,
            Ox = xx.xtx[0],
            rx = xx.xtx[1];
          Dx[Hx] = Ox.x, Dx[Hx + 1] = Ox.y, Dx[Hx + 2] = Ox.z, Dx[Hx + 3] = rx.x, Dx[Hx + 4] = rx.y, Dx[Hx + 5] = rx.z
        },
        ax = (xx, Hx, Ox) => {
          if (!Ox) return tx.see(xx, -1), !1;
          const rx = rH(xx);
          return rx && tx.seeThrough(Xx[Hx]), tx.see(xx, Hx), !rx
        };
      let Px = -1;
      return xx.getActiveMeshCandidates = () => {
        const Ox = xx.frustumPlanes,
          rx = Hx._selectionContent;
        rx.reset(), (Ox => {
          const rx = xx.frustumPlanes;
          Jx = Jx + 1 | 0 || 1;
          const Kx = Hx.blocks,
            hx = tx.qo(xx.activeCamera),
            cx = hx && !0;
          if (cx) {
            const Hx = xx.rj().currentRenderPassId;
            Hx !== Px && (Px = Hx, IH())
          }
          const Sx = XH(),
            Xx = cx && !1;
          Kx.length > 0 && function(xx, Hx) {
            for (let Ox = 0; Ox < 6; Ox++) {
              const rx = xx[Ox],
                Kx = rx.normal;
              Hx[4 * Ox] = Kx.x, Hx[4 * Ox + 1] = Kx.y, Hx[4 * Ox + 2] = Kx.z, Hx[4 * Ox + 3] = rx.d
            }
          }(rx, Ax);
          const jx = Dx,
            Nx = ox,
            fx = ix;
          for (let xx = 0; xx < Kx.length; xx++) {
            const Hx = Kx[xx];
            if (!xH.d.IsInFrustum(Hx.xtx, rx)) continue;
            const Dx = Hx.entries;
            {
              const xx = Hx._noaSlots,
                rx = Hx._noaStamps,
                Kx = Hx._noaTerrain;
              for (let Hx = 0; Hx < Dx.length; Hx++) {
                const ox = xx[Hx];
                if (Nx[ox] !== Jx && (Nx[ox] = Jx, fx[ox] = zH(jx, 6 * ox, Ax) ? 1 : 0), 0 === fx[ox]) continue;
                const ix = Dx[Hx];
                if (cx && rx[Hx] === Sx) Xx && 1 === Kx[Hx] && rH(ix) && 0, tx.see(ix, 1 === Kx[Hx] ? ox : -1);
                else if (cx) {
                  rx[Hx] = Sx;
                  const xx = !0 === ix.metadata[cH.l];
                  Kx[Hx] = xx ? 1 : 0;
                  const Ox = ax(ix, ox, xx);
                  !xx || Ox && NH(ix) || (rx[Hx] = 0)
                } else hx ? ax(ix, ox, !0 === ix.metadata[cH.l]) : kx.i.prototype.push.call(Ox, ix)
              }
              continue
            }
          }
          hx && tx.finish(Ox, Ix)
        })(rx), Sx.apply(rx, xx.activeCamera);
        const hx = Hx.vJx;
        for (let xx = 0; xx < hx.length; xx++) {
          const Hx = hx[xx];
          Hx.isEnabled() && kx.i.prototype.push.call(rx, Hx)
        }
        return Kx(rx, Ox), rx
      }, {
        Htx: () => tx.culled,
        Khx: (xx, Hx) => {
          const Kx = Math.floor(Hx[0] / hx),
            Jx = Math.floor(Hx[1] / hx),
            tx = Math.floor(Hx[2] / hx),
            Sx = `${Kx}|${Jx}|${tx}`;
          let Dx = cx.get(Sx);
          if (!Dx) {
            const xx = [0, 0, 0];
            Ox.irx([Kx * hx - 1, Jx * hx - 1, tx * hx - 1], null, xx), Dx = Object.assign(rx(xx, hx + 2), {
              Otx: Sx,
              Ktx: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: fx()
            }), Tx(Dx), Xx[Dx._noaSlot] = (0, yx.f)(Kx, Jx, tx), Ix[3 * Dx._noaSlot] = Kx, Ix[3 * Dx._noaSlot + 1] = Jx, Ix[3 * Dx._noaSlot + 2] = tx, cx.set(Sx, Dx)
          }
          Dx.Ktx++, xx.metadata[vx.t] = Dx
        },
        JV: xx => {
          const Hx = xx.metadata[vx.t];
          Hx && (Hx.Ktx--, Hx.Ktx <= 0 && (cx.delete(Hx.Otx), Nx.push(Hx._noaSlot)), xx.metadata[vx.t] = null)
        },
        yJx: (xx, Hx) => {
          const Ox = xx,
            rx = Hx.metadata[vx.t];
          (Ox._noaSlots ??= []).push(rx._noaSlot), (Ox._noaStamps ??= []).push(0), (Ox._noaTerrain ??= []).push(0), Ox.entries.push(Hx)
        },
        removeEntry: (xx, Hx) => {
          const Ox = xx,
            rx = Ox.entries,
            Kx = rx.indexOf(Hx);
          if (Kx < 0) return;
          const hx = Ox._noaSlots,
            cx = Ox._noaStamps,
            Jx = Ox._noaTerrain,
            tx = rx.length - 1;
          rx[Kx] = rx[tx], hx[Kx] = hx[tx], cx[Kx] = cx[tx], Jx[Kx] = Jx[tx], rx.pop(), hx.pop(), cx.pop(), Jx.pop()
        },
        wHx: xx => {
          for (const Hx of cx.values()) {
            Hx.wJx.htx(xx), Hx.VJx.htx(xx);
            for (const Ox of Hx.xtx) Ox.htx(xx);
            Tx(Hx)
          }
        }
      }
    }

    function PH(xx, Hx) {
      return Hx.set(xx), Hx
    }

    function zH(xx, Hx, Ox) {
      const rx = xx[Hx],
        Kx = xx[Hx + 1],
        hx = xx[Hx + 2],
        cx = xx[Hx + 3],
        Jx = xx[Hx + 4],
        tx = xx[Hx + 5];
      for (let Sx = 0; Sx < 24; Sx += 4) {
        const xx = Ox[Sx],
          Hx = Ox[Sx + 1],
          Dx = Ox[Sx + 2];
        if (!(xx * (xx >= 0 ? cx : rx) + Hx * (Hx >= 0 ? Jx : Kx) + Dx * (Dx >= 0 ? tx : hx) + Ox[Sx + 3] >= 0)) return !1
      }
      return !0
    }
    var WH = Ox(40116);
    class YH {
      constructor(xx, Hx) {
        var Ox = xx.oN;
        Ox.gKx(new Cx.e(Ox));
        var rx = new Zx.b(tx);
        Ox.ttx = rx, rx.blocks = [];
        var Kx, hx = {},
          Jx = [];
        this.textPlanes = Jx, this.Htx = () => Kx.Htx(), this.wHx = xx => {
          Dx(rx, xx), Kx.wHx(xx)
        }, this.Khx = (Hx, Ox, cx) => {
          if (!Hx.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Hx.metadata[vx.q] && !Hx.metadata[vx.k]) {
            if (!Ox) {
              var tx = rx.vJx;
              if (Hx.metadata[vx.y] && !Hx.parent) {
                tx = Jx;
                var Dx = Hx.Kw().Dtx;
                Hx.metadata[vx.z] = Dx.center.length() + Dx.radius, Hx.Kj = !0
              }
              return tx.push(Hx), Hx.metadata[vx.i] = tx, void(Hx.metadata[vx.k] = !0)
            }
            var ix = Math.floor(cx[0] / Sx),
              Xx = Math.floor(cx[1] / Sx),
              Ix = Math.floor(cx[2] / Sx),
              jx = ix + "|" + Xx + "|" + Ix,
              Nx = hx[jx];
            if (!Nx) {
              var Ax = [ix * Sx, Xx * Sx, Ix * Sx],
                fx = [0, 0, 0];
              xx.xX.irx(Ax, null, fx), Nx = ox(fx, Sx), rx.blocks.push(Nx), hx[jx] = Nx, Nx.Otx = jx
            }
            Kx.Khx(Hx, cx), Kx.yJx(Nx, Hx), Nx.Ktx = (Nx.Ktx || 0) + 1, Hx.metadata[vx.q] = Nx, Hx.metadata[vx.l] = !0, Hx.Kj = !0
          }
        }, this.JV = xx => {
          if (xx.metadata) {
            xx.metadata[vx.k] && ((0, yx.i)(xx.metadata[vx.i], xx), xx.metadata[vx.k] = !1), xx.metadata[vx.i] === Jx && (xx.Kj = !1), xx.metadata[vx.i] = void 0, xx.metadata[vx.z] = void 0;
            var Hx = xx.metadata[vx.q];
            Hx && Hx.entries && (xx.metadata[vx.l] && Kx.removeEntry(Hx, xx), Hx.Ktx--, Hx.Ktx <= 0 && (delete hx[Hx.Otx], (0, yx.i)(rx.blocks, Hx))), Kx.JV(xx), xx.metadata[vx.q] = null, xx.metadata[vx.l] = !1
          }
        }, this.FHx = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (xx.metadata[vx.q]) {
            if (xx.metadata[vx.l] === Hx) return;
            var Ox = xx.metadata[vx.q];
            Ox && Ox.entries && (Hx ? Kx.yJx(Ox, xx) : Kx.removeEntry(Ox, xx)), xx.metadata[vx.l] = Hx
          } else {
            if (xx.metadata[vx.k] === Hx) return;
            var hx = xx.metadata[vx.i] || rx.vJx;
            Hx ? hx.push(xx) : (0, yx.i)(hx, xx), xx.metadata[vx.k] = Hx
          }
        };
        var tx = () => {},
          Sx = Hx * xx.xX.Ki.Uo,
          Dx = (xx, Hx) => {
            xx.blocks.forEach((xx => {
              xx.wJx.htx(Hx), xx.VJx.htx(Hx), xx.xtx.forEach((xx => xx.htx(Hx))), xx.blocks && Dx(xx, Hx)
            }))
          },
          ox = (xx, Hx) => {
            var Ox = new cx.hj(xx[0], xx[1], xx[2]),
              rx = new cx.hj(xx[0] + Hx, xx[1] + Hx, xx[2] + Hx);
            return new gx.c(Ox, rx, void 0, void 0, void 0, tx)
          };
        Kx = aH(Ox, rx, xx.xX, ox, ((xx, Hx) => {
          for (var Ox = 0; Ox < Jx.length; Ox++) {
            var rx = Jx[Ox];
            rx.isEnabled(!1) && ((0, WH.c)(rx, Hx) && kx.i.prototype.push.call(xx, rx))
          }
        }))
      }
    }

    function FH(xx) {
      const {
        holderPosition: Hx,
        holderRotation: Ox,
        Sxx: rx,
        fov: Kx,
        near: hx,
        far: cx
      } = xx.model.txx, Jx = xx.Atx;
      Jx.position.BHx(Hx[0], Hx[1], Hx[2]), Jx.rotation.BHx(Ox[0], Ox[1], Ox[2]);
      const tx = xx.camera;
      tx.position.BHx(rx[0], rx[1], rx[2]), tx.fov = Kx, tx.minZ = hx, tx.maxZ = cx
    }

    function uH(xx) {
      const Hx = xx.rj(),
        Ox = Hx,
        rx = Ox._gl;
      if (!rx || Ox.mj < 2 || Hx.hhx || rx.getParameter(rx.DEPTH_BITS) < 24) return !1;
      const Kx = xx._renderingManager,
        hx = Kx.getRenderingGroup(-1),
        cx = Kx.getRenderingGroup(0),
        Jx = qx.e.prototype.render;
      return hx.render = function(xx, Hx, Ox, rx, Kx, hx, tx, Sx, Dx) {
        (xx || cx._empty) && Jx.call(this, xx, Hx, Ox, rx, Kx, hx, tx, Sx, Dx)
      }, cx.render = function(xx, Ox, Kx, cx) {
        let tx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Sx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          ox = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ix = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Xx = arguments.length > 8 ? arguments[8] : void 0;
        xx ? Jx.call(this, xx, Ox, Kx, cx, tx, Sx, ox, ix, Xx) : (Hx.setAlphaMode(Dx.e.ALPHA_DISABLE), Jx.call(this, null, !1, !1, cx, tx, Sx, ox, !1), hx._empty || (rx.depthRange(1, 1), Jx.call(hx, null, Ox, Kx, cx, tx, Sx, ox, ix, Xx), rx.depthRange(0, 1)), Jx.call(this, null, Ox, Kx, cx, !1, !1, !1, ix, Xx))
      }, !0
    }

    function dH(xx, Hx) {
      return [Hx, Bx.h].map(((Hx, Ox) => {
        const rx = new Kx.e("light", cx.hj.FromArray(Hx), xx);
        return rx.diffuse = hx.Color3.FromArray([1, 1, 1]), rx.specular = hx.Color3.FromArray([1, 1, 1]), rx.intensity = Bx.d[Ox], rx
      }))
    }
    class GH extends tx.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(xx) {
        var Hx;
        this.heldTexture = xx, this.particleTexture = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.mirror) && void 0 !== Hx ? Hx : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        xx && (this.particleTexture = null, (0, Sx.D)(this.heldTexture), this.heldTexture = null), super.dispose(xx, Hx, Ox)
      }
    }

    function bH(xx, Hx, Ox, rx) {
      return Hx && !Hx.failed ? Hx.RV(Ox, rx) : new GH(Ox, rx, xx)
    }
    const MH = new WeakMap;

    function QH(xx, Hx, Ox) {
      var rx;
      let Kx = null !== (rx = MH.get(xx)) && void 0 !== rx ? rx : null;
      return !Kx && xx.rj().mj >= 2 && (Kx = new sx(xx, (Hx => {
        console.error(`Particle programs failed in scene ${xx.uid}: ${Hx}`)
      })), MH.set(xx, Kx)), bH(xx, Kx, Hx, Ox)
    }
    const mH = rx.e.Zero();
    const sH = {
      PKx: function(xx, Hx) {
        return new lx(xx, Hx.AKx, {
          preserveDrawingBuffer: Hx.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      atx: function(xx, Hx) {
        ! function(xx, Hx, Ox) {
          const rx = new Vx.c(xx.engine);
          xx.oN = rx, rx.detachControl(), rx.autoClear = !1, Lx.b.MIN_RENDERINGGROUPS = -1;
          for (let hx = Lx.b.MIN_RENDERINGGROUPS; hx <= 1; hx++) rx.setRenderingOrder(hx, qx.e.PainterSortCompare, qx.e.PainterSortCompare, qx.e.PainterSortCompare);
          rx.setRenderingAutoClearDepthStencil(0, !1), Ux.b.Enabled = !1, xx.Itx = new YH(xx, Math.round(Hx.jtx)), xx.Atx = new Rx.e("camHolder", rx), xx.camera = new Ex.b("camera", new cx.hj(0, 0, 0), rx), xx.camera.parent = xx.Atx, FH(xx), (0, Bx.i)(xx, ((xx, Hx, Ox) => (0, wx.h)(Hx, Ox, xx.oN))), rx.clearColor = hx.e.FromArray(Hx.clearColor), rx.ambientColor = hx.Color3.FromArray(Hx.ambientColor);
          const Kx = Ox(rx, Hx.Ttx);
          rx.onNewLightAddedObservable.add((xx => {
            Kx.some((Hx => Hx === xx)) || console.error(`Light "${xx.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), rx.skipPointerMovePicking = !0
        }(xx, Hx, dH), uH(xx.oN)
      },
      Ntx: FH,
      setBabylonFog: function(xx, Hx, Ox, rx) {
        const Kx = xx.oN;
        Kx.fogMode = 3, Kx.fogStart = Hx, Kx.fogEnd = Ox, Kx.fogColor.set(rx[0], rx[1], rx[2])
      },
      ztx: function(xx, Hx, Ox) {
        return xx.engine.mj >= 2 && !xx.Wtx && (xx.Wtx = new sx(xx.oN, xx.Ytx)), bH(xx.oN, xx.Wtx, Hx, Ox)
      },
      utx: function(xx, Hx) {
        xx.oN.QG.forEach((Ox => {
          if (Ox instanceof Qx) return void Ox.wHx(Hx, xx.xX.NX);
          const rx = Ox;
          if (rx.emitter.getConnectedParticleSystems)
            for (const xx of rx._particles) xx.position.set(xx.position.x - Hx[0], xx.position.y - Hx[1], xx.position.z - Hx[2]);
          else {
            if (!rx.worldOffset) throw new Error("Particle system has no world offset");
            rx.worldOffset.x = -xx.xX.NX[0], rx.worldOffset.y = -xx.xX.NX[1], rx.worldOffset.z = -xx.xX.NX[2]
          }
        }))
      },
      linesFromArrays: function(xx, Hx, Ox) {
        const rx = new Jx.d(Hx, xx.oN, null, void 0, void 0, !1);
        return (0, wx.f)(Hx, Ox, xx.oN, rx), rx
      },
      iN: jH,
      Ftx: function(xx, Hx) {
        return mH.origin.xR(Hx.origin), mH.direction.xR(Hx.direction), mH.length = Hx.length, mH.epsilon = Hx.epsilon, mH.Ftx(xx, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  43726: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => qx,
      g: () => Tx,
      j: () => Cx
    });
    var rx = Ox(43021),
      Kx = Ox(43731),
      hx = Ox(43772),
      cx = Ox(43736),
      Jx = Ox(40176),
      tx = Ox(40179),
      Sx = Ox(40188),
      Dx = Ox(40192),
      ox = Ox(39654),
      ix = Ox(39610),
      Xx = Ox(39612),
      Ix = Ox(43742),
      jx = Ox(39585),
      Nx = Ox(39600),
      Ax = Ox(39576);

    function fx(xx, Hx) {
      return Object.assign((function(xx, Ox, rx, Kx) {
        return Hx(this.featureState, xx, Ox, rx, Kx)
      }), {
        Go: xx
      })
    }

    function Tx(xx) {
      const Hx = class extends Ix.b {
          constructor(Hx, Ox) {
            const rx = (0, Nx.fb)(Hx),
              Kx = rx && (0, Nx.A)(rx, xx.name);
            for (var hx = arguments.length, cx = new Array(hx > 2 ? hx - 2 : 0), Jx = 2; Jx < hx; Jx++) cx[Jx - 2] = arguments[Jx];
            super(Hx, xx.name, xx.priority, Kx ? Kx.defines : xx.defines(...cx), !1), this.featureState = void 0, this.featureState = Ox, this._pluginManager._addPlugin(this), this._enable(!0), (0, Nx.D)(this._material, xx, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return xx.className
          }
          isCompatible(xx) {
            return xx === Ax.b.GLSL || xx === Ax.b.WGSL
          }
        },
        Ox = (0, jx.m)(xx);
      for (const [rx, Kx] of Object.entries(jx.e)) {
        const hx = xx[rx];
        if (hx) {
          const xx = Ox[rx];
          Object.defineProperty(Hx.prototype, Kx, {
            value: fx(hx, xx),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Hx
    }
    class ax extends(Tx(Jx.b)) {}
    var Px = Ox(42528),
      zx = Ox(43747),
      Wx = Ox(43754);

    function Yx(xx, Hx, Ox) {
      return (0, Wx.c)(Ox, Hx.urls, (() => async function(xx, Hx, Ox) {
        const {
          width: rx
        } = xx[0].getSize(), Kx = xx.map(((xx, Ox) => {
          var Kx;
          const hx = Math.round(xx.getSize().height / rx),
            cx = null === Hx || void 0 === Hx ? void 0 : Hx[Ox];
          return {
            pixels: cx && cx.byteLength === rx * rx * hx * 4 ? cx : null !== (Kx = Fx.get(xx.getInternalTexture())) && void 0 !== Kx ? Kx : xx._readPixelsSync(),
            layers: hx
          }
        })), hx = Math.min(Ox.rj().getCaps().texture2DArrayMaxLayerCount, 256), Jx = (0, Wx.b)(Kx, rx, hx).map((xx => {
          let {
            pixels: Hx,
            layers: Kx
          } = xx;
          return {
            atlas: new zx.d(Hx, rx, rx, Kx, Px.e.TEXTUREFORMAT_RGBA, Ox, !0, !1, cx.d.NEAREST_NEAREST_MIPLINEAR),
            layers: Kx
          }
        }));
        return xx.forEach(((xx, Hx) => {
          const rx = xx.getInternalTexture();
          Fx.has(rx) || (! function(xx, Hx) {
            const Ox = Hx.createRawTexture(new Uint8Array(4), 1, 1, Px.e.TEXTUREFORMAT_RGBA, !1, !1, cx.d.NEAREST_SAMPLINGMODE);
            xx._hardwareTexture.release(), Hx.unbindAllTextures(), Ox._swapAndDie(xx, !1)
          }(rx, Ox.rj()), Fx.set(rx, Kx[Hx].pixels))
        })), Jx
      }(xx, Hx.pixels, Ox)))
    }
    const Fx = new WeakMap;
    var ux = Ox(40197);
    class dx extends(Tx(tx.g)) {
      constructor(xx, Hx) {
        super(xx, Hx), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Hx.textures.map((xx => xx.mirror)), Hx.useWebGL2 && !Hx.imagesPerAtlas.length && Hx.textureAtlases.splice(0, Hx.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((xx, Hx) => {
          xx.onLoadObservable.add((xx => {
            this.setTextureArrayData(xx, Hx).catch((xx => {
              console.error(`Failed to build the texture arrays, at atlas ${Hx}`, xx)
            }))
          }))
        })), (0, ux.p)(Hx, xx.shaderLanguage)
      }
      async setTextureArrayData(xx, Hx) {
        const Ox = this.featureState,
          {
            width: rx,
            height: Kx
          } = xx.getSize(),
          hx = this._material.shaderLanguage;
        if (!Ox.useWebGL2) return void(0, ux.i)(this._material, Ox, Hx, rx, Math.round(Kx / rx), hx);
        if (this.loaded.add(Hx), this.loaded.size < this.mirrors.length) return;
        const cx = await Yx(this.mirrors, Ox.sources, this._material.qL());
        (0, ux.e)(this._material, Ox, cx, rx, hx)
      }
    }
    var Gx = Ox(43756),
      bx = Ox(43059),
      Mx = Ox(39424),
      Qx = Ox(43763),
      mx = Ox(43165),
      sx = Ox(43047),
      nx = Ox(43704),
      lx = Ox(39859),
      ex = Ox(43767);
    class px extends Gx.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Ex = {
      Mesh: Qx.e,
      TransformNode: nx.e,
      Po: Gx.c,
      VertexBuffer: Gx.g,
      BoundingInfo: bx.c,
      hj: Mx.hj,
      ArenaBuffer: px,
      SubMesh: sx.e,
      VertexData: mx.d,
      MirroredGeometry: ex.e,
      meshFromArrays: ex.f,
      plainMeshFromArrays: ex.h
    };
    (0, lx.e)(Ex);
    var Rx = Ox(39699);
    class Ux extends(Tx(Dx.g)) {
      constructor(xx, Hx) {
        if (super(xx, Hx), xx instanceof rx.StandardMaterial && Hx.dirLightCount > 0) {
          const Hx = xx,
            Ox = Hx._blockDirtyMechanism;
          Hx._blockDirtyMechanism = !0, xx.disableLighting = !0, Hx._blockDirtyMechanism = Ox;
          const rx = (0, Nx.fb)(xx);
          rx && (rx.disableLighting = !0, (0, Nx.db)(rx))
        }(0, Rx.j)(xx)
      }
      dispose(xx) {
        (0, Rx.l)(this._material), super.dispose(xx)
      }
    }

    function qx(xx, Hx) {
      if (!(Hx instanceof rx.StandardMaterial) || Hx.specularTexture) return;
      const {
        r: Ox,
        g: Kx,
        b: hx
      } = Hx.specularColor;
      0 === Ox && 0 === Kx && 0 === hx && (xx.SPECULARTERM = !1)
    }(0, Dx.c)({
      disableUnusedSpecularTerm: qx
    });
    var Lx = Ox(39621),
      Vx = Ox(39873);
    const wx = new RegExp(`^#define ${Sx.e}\\s*$`, "m");
    class Bx extends(Tx(Sx.m)) {
      constructor(xx, Hx) {
        super(xx, Hx), this.wI = !1, Hx.ditherOnlyWhileFading && (Vx.g.add(xx), this.prewarmDitherTwins(xx))
      }
      prewarmDitherTwins(xx) {
        const Hx = new WeakSet;
        xx.onEffectCreatedObservable.add((Ox => {
          let {
            effect: rx,
            subMesh: Kx
          } = Ox;
          if (this.featureState.prewarmingDither || Hx.has(rx)) return;
          Hx.add(rx);
          const hx = null === Kx || void 0 === Kx ? void 0 : Kx.getMesh();
          hx && !wx.test(rx.defines) && xx.qL().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(hx) || Hx.delete(rx)
          }))
        }))
      }
      prewarmDither(xx) {
        if (this.wI || xx.pM()) return !1;
        const Hx = new sx.e(0, 0, 0, 0, 0, xx, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(xx, Hx)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Hx.effect
      }
      dispose(xx) {
        this.wI = !0, super.dispose(xx)
      }
    }
    class Zx extends(Tx(ox.b)) {}
    const gx = new Map;

    function Cx(xx, Hx) {
      gx.set(xx, Hx)
    }
    Cx(Jx.b, ax), Cx(tx.g, dx), Cx(Sx.m, Bx), Cx(Dx.g, Ux), Cx(ox.b, Zx), (0, ix.b)({
      create: (xx, Hx) => {
        const Ox = new rx.StandardMaterial(xx.name, Hx);
        return (0, Lx.p)(xx, Ox), Ox.detailMap._pluginDefineNames
      },
      write: (xx, Hx, Ox) => {
        (0, Lx.Z)(xx.mirror, Hx, Ox)
      },
      addFeature: (xx, Hx, Ox) => {
        const rx = gx.get(Hx.feature);
        if (!rx) throw new Error(`${Hx.feature.name} has no plugin class (registerPluginClass)`);
        new rx(xx.mirror, Hx.state, ...Ox)
      },
      texture: (xx, Hx, Ox) => {
        let {
          url: rx,
          noMipmap: Kx,
          invertY: hx,
          samplingMode: Jx,
          data: tx,
          sets: Sx
        } = Ox;
        if (!tx) {
          const Ox = new cx.d(rx, Hx, Kx, hx, Jx);
          return Object.assign(Ox, Sx), void(0, Xx.I)(xx, Ox)
        }
        const Dx = {},
          ox = new Promise(((xx, Hx) => {
            Dx.onLoad = xx, Dx.onError = (xx, Ox) => {
              Hx(new Error(`${tx.context}: ${(null===Ox||void 0===Ox?void 0:Ox.message)||xx||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ix,
            bytes: Ix,
            label: jx
          } = tx,
          Nx = {
            noMipmap: Kx,
            invertY: !1,
            samplingMode: Jx,
            ...Dx,
            mimeType: ix,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ax = new cx.d(null, Hx, Nx);
        Lx.s.set(Ax, ox), Object.assign(Ax, Sx), Ax.updateURL(rx, Ix);
        const fx = Ax.getInternalTexture();
        fx && (fx.label = jx), xx.uvSet = Ax.coordinatesIndex, xx.matrix.set((0, Lx.R)(Ax)), (0, Xx.I)(xx, Ax)
      },
      cube: (xx, Hx, Ox) => {
        let {
          rootUrl: rx,
          files: hx,
          noMipmap: Jx,
          luminance: tx
        } = Ox;
        const {
          samplingMode: Sx
        } = xx.sampler, Dx = Sx === (0, Xx.C)(Jx) ? null : () => {
          (0, Lx.N)(ox, Sx)
        }, ox = new Kx.d(rx, Hx, null, Jx, hx, Dx, null, (0, Xx.B)(tx));
        ox.coordinatesMode = cx.d.SKYBOX_MODE, (0, Xx.I)(xx, ox)
      },
      canvas: (xx, Hx, Ox) => {
        let {
          width: rx,
          height: Kx,
          mipmaps: Jx,
          samplingMode: tx,
          hasAlpha: Sx = !1,
          wrap: Dx = cx.d.CLAMP_ADDRESSMODE
        } = Ox;
        const ox = new hx.e(Hx, {
          width: rx,
          height: Kx
        }, xx, Jx, tx);
        ox.hasAlpha = Sx, ox.wrapU = Dx, ox.wrapV = Dx;
        const ix = (0, Lx.B)(ox);
        return (0, Lx.E)(ix, ox), ix
      }
    })
  },
  43767: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx,
      f: () => ox,
      h: () => ix
    });
    var rx = Ox(43756),
      Kx = Ox(42811),
      hx = Ox(43059),
      cx = Ox(43170),
      Jx = Ox(43763),
      tx = Ox(43165),
      Sx = Ox(39739);
    class Dx extends cx.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (xx, Hx) => {
          this.releaseUnlessInstanced(Hx)
        }, this.onLinked = null
      }
      link(xx) {
        var Hx;
        (0, Sx.n)(xx), this.model = xx, null === (Hx = this.onLinked) || void 0 === Hx || Hx.call(this, xx)
      }
      relink() {
        this.release();
        const xx = [];
        for (const Kx of Object.values(this._vertexBuffers))
          if (!Kx.getIsInstanced()) {
            const {
              byteOffset: Hx,
              byteStride: Ox,
              type: rx,
              normalized: hx
            } = Kx;
            xx.push({
              kind: Kx.getKind(),
              data: Kx.getData(),
              offset: Hx,
              stride: Ox,
              components: Kx.getSize(),
              glType: rx,
              isNormalized: hx
            })
          } const Hx = this._indices.length ? this._indices : null,
          {
            minimum: Ox,
            maximum: rx
          } = this.extend;
        this.link(new Sx.c(xx, Hx, this.getTotalVertices(), new Float64Array(Ox.Jhx()), new Float64Array(rx.Jhx())))
      }
      copy(xx) {
        if (!this.model) return super.copy(xx);
        const Hx = new Dx(xx, this.qL()),
          Ox = this.thx(void 0, !0);
        Ox && Hx.setIndices(Ox);
        let cx = !1;
        for (const hx in this._vertexBuffers) {
          const xx = this._vertexBuffers[hx],
            Ox = xx.getData();
          if (!Ox) continue;
          const Jx = xx.getSize(),
            {
              type: tx,
              byteOffset: Sx,
              byteStride: Dx,
              normalized: ox
            } = xx;
          cx ||= xx.isUpdatable();
          const ix = xx.getIsInstanced() ? (Ox instanceof Array ? 4 * Ox.length : Ox.byteLength) / Dx : this.getTotalVertices(),
            Xx = (0, Kx.w)(Ox, Jx, tx, Sx, Dx, ix, !0),
            Ix = {
              updatable: xx.isUpdatable(),
              stride: Jx,
              type: tx,
              normalized: ox,
              takeBufferOwnership: !0,
              instanced: xx.getIsInstanced()
            };
          Hx.setVerticesBuffer(new rx.g(this.rj(), Xx, hx, Ix), ix)
        }
        return Hx._updatable = cx, Hx._boundingInfo = new hx.c(this.extend.minimum, this.extend.maximum), Hx.relink(), Hx
      }
      static mergeMeshes(xx, Hx, Ox, rx, Kx, hx) {
        const tx = xx[0].qL(),
          Sx = new Jx.e(xx[0].name + "_merged", tx),
          ox = new Dx(cx.d.RandomId(), tx, void 0, !1, Sx);
        try {
          if (!Jx.e.MergeMeshes(xx, Hx, Ox, Sx, Kx, hx)) return Sx.dispose(), null
        } catch (ix) {
          throw Sx.dispose(), ix
        }
        return ox.relink(), Sx
      }
      removeVerticesData(xx) {
        this.releaseUnlessInstanced(xx), super.removeVerticesData(xx)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(xx) {
        var Hx;
        xx && null !== (Hx = this.getVertexBuffer(xx)) && void 0 !== Hx && Hx.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Sx.x)(this.model), this.model = null)
      }
    }

    function ox(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Jx.e(xx, Ox);
      const Kx = (0, Sx.k)(Hx),
        {
          positions: hx,
          normals: ox,
          uvs: ix,
          indices: Xx,
          named: Ix = {}
        } = Hx,
        jx = new tx.d;
      jx.positions = hx, jx.normals = null !== ox && void 0 !== ox ? ox : null, jx.uvs = null !== ix && void 0 !== ix ? ix : null, jx.indices = Xx;
      const Nx = new Dx(cx.d.RandomId(), Ox, jx, !1, rx);
      for (const {
          kind: cx,
          components: Jx
        }
        of Kx.vertexAttributes) cx in Ix && rx.setVerticesData(cx, Ix[cx], !1, Jx);
      return Nx.link(Kx), rx
    }

    function ix(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Kx = new Jx.e(xx, Ox),
        {
          positions: hx,
          normals: cx,
          uvs: Sx,
          indices: Dx
        } = Hx;
      return Object.assign(new tx.d, {
        positions: hx,
        normals: cx,
        uvs: Sx,
        indices: Dx
      }).applyToMesh(Kx, rx), Kx
    }
  },
  41094: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      i: () => cx,
      k: () => hx,
      m: () => Kx,
      n: () => Jx,
      p: () => Sx,
      s: () => Dx,
      t: () => tx
    });
    const rx = 16,
      Kx = 256,
      hx = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      cx = 16,
      Jx = 256,
      tx = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + rx,
        color2: 12 + 5 * rx,
        sN: 12 + 9 * rx,
        remap: 12 + 13 * rx
      },
      Sx = 12 + 17 * rx,
      Dx = [tx.colorCount, tx.velocityCount, tx.remapCount, tx.ramp]
  },
  41088: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Nx,
      e: () => Tx
    });
    var rx = Ox(39472),
      Kx = Ox(39424),
      hx = Ox(39612),
      cx = Ox(41094);
    class Jx {
      constructor(xx) {
        this.ji = xx, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Hx = Math.max(1, xx);
        this.records = new Float32Array(Hx * cx.i), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Hx).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(xx) {
        const Hx = this.ji;
        for (let Ox = 0; Ox < Hx; Ox++) {
          const Ox = this.cursor;
          if (this.cursor = Ox + 1 === Hx ? 0 : Ox + 1, this.deaths[Ox] <= xx) return Ox
        }
        return -1
      }
      written(xx, Hx) {
        this.deaths[xx] = Hx, xx >= this.highWater && (this.highWater = xx + 1), this.uploadFrom < 0 ? (this.uploadFrom = xx, this.uploadTo = xx + 1) : xx >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, xx + 1) : this.wrapTo = Math.max(this.wrapTo, xx + 1)
      }
      shiftTimes(xx) {
        const Hx = this.records,
          Ox = this.highWater * cx.i;
        for (let rx = cx.k.time; rx < Ox; rx += cx.i) Hx[rx] -= xx;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(xx) {
        this.uploadFrom >= 0 && (xx(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && xx(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(xx) {
        let Hx = 0;
        for (let Ox = 0; Ox < this.highWater; Ox++) this.deaths[Ox] > xx && Hx++;
        return Hx
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var tx = Ox(39549),
      Sx = Ox(41099),
      Dx = Ox(41106),
      ox = Ox(41115);
    class ix {
      constructor() {
        this.particleEmitterType = new Dx.e, this.texture = null, this.blendMode = ox.f, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Kx.hj.Zero(), this.worldOffset = new Kx.hj(0, 0, 0), this.color1 = new tx.e(1, 1, 1, 1), this.color2 = new tx.e(1, 1, 1, 1), this.colorDead = new tx.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var xx;
        return null !== (xx = Xx(this).direction1) && void 0 !== xx ? xx : Kx.hj.Zero()
      }
      set direction1(xx) {
        const Hx = Xx(this);
        Hx.direction1 && (Hx.direction1 = xx)
      }
      get direction2() {
        var xx;
        return null !== (xx = Xx(this).direction2) && void 0 !== xx ? xx : Kx.hj.Zero()
      }
      set direction2(xx) {
        const Hx = Xx(this);
        Hx.direction2 && (Hx.direction2 = xx)
      }
      get minEmitBox() {
        var xx;
        return null !== (xx = Xx(this).minEmitBox) && void 0 !== xx ? xx : Kx.hj.Zero()
      }
      set minEmitBox(xx) {
        const Hx = Xx(this);
        Hx.minEmitBox && (Hx.minEmitBox = xx)
      }
      get maxEmitBox() {
        var xx;
        return null !== (xx = Xx(this).maxEmitBox) && void 0 !== xx ? xx : Kx.hj.Zero()
      }
      set maxEmitBox(xx) {
        const Hx = Xx(this);
        Hx.maxEmitBox && (Hx.maxEmitBox = xx)
      }
      createBoxEmitter(xx, Hx, Ox, rx) {
        const Kx = new Dx.e;
        return this.particleEmitterType = Kx, Kx.direction1 = xx, Kx.direction2 = Hx, Kx.minEmitBox = Ox, Kx.maxEmitBox = rx, Kx
      }
      addColorGradient(xx, Hx, Ox) {
        return this.colorGradients ??= [], this.colorGradients.push(new Sx.b(xx, Hx, Ox)), this.colorGradients.sort(Ix), this
      }
      removeColorGradient(xx) {
        return jx(this.colorGradients, xx), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(xx, Hx, Ox) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Sx.g(xx, Hx, Ox)), this.velocityGradients.sort(Ix), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(xx, Hx, Ox) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Sx.g(xx, Hx, Ox)), this.colorRemapGradients.sort(Ix), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(xx, Hx) {
        return this.rampGradients ??= [], this.rampGradients.push(new Sx.d(xx, Hx)), this.rampGradients.sort(Ix), this
      }
      removeRampGradient(xx) {
        return jx(this.rampGradients, xx), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Xx(xx) {
      return xx.particleEmitterType
    }

    function Ix(xx, Hx) {
      return xx.gradient < Hx.gradient ? -1 : xx.gradient > Hx.gradient ? 1 : 0
    }

    function jx(xx, Hx) {
      const Ox = xx ? xx.findIndex((xx => xx.gradient === Hx)) : -1;
      Ox >= 0 && xx.splice(Ox, 1)
    }
    class Nx extends ix {
      constructor(xx, Hx, Ox) {
        super(), this.name = xx, this.host = Ox, this.onDispose = Ax, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Kx.hj.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.wI = !1, this.emitterMatrix = new Kx.Matrix, this.inverseEmitterMatrix = new Kx.Matrix, this.spawned = {
          position: new Kx.hj,
          direction: new Kx.hj
        }, this.ring = new Jx(Hx)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(xx) {
        var Hx;
        null === (Hx = this.emitterDisposed) || void 0 === Hx || Hx.remove(), this.emitterDisposed = null, this.emitterValue = xx, xx && ax(xx) && (this.emitterDisposed = xx.gL.add((() => {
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
        return !this.wI && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var xx;
        let Hx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.wI || (this.wI = !0, null === (xx = this.emitterDisposed) || void 0 === xx || xx.remove(), this.emitterDisposed = null, Hx && ((0, hx.D)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(xx) {
        const Hx = this.emitter;
        return !!Hx && !(ax(Hx) && !Hx.isEnabled()) && this.animate(xx)
      }
      animate(xx) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Hx = this.updateSpeed * xx;
        let Ox;
        return this.manualEmitCount > -1 ? (Ox = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (Ox = this.emitRate * Hx | 0, this.newPartsExcess += this.emitRate * Hx - Ox), this.newPartsExcess > 1 && (Ox += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (Ox = 0), this.alive = this.liveUntil > this.time, this.time += Hx, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), Ox > 0 && this.spawn(Ox), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.wI && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var xx;
        return this.started = !1, null === (xx = this.onAnimationEnd) || void 0 === xx || xx.call(this), !!this.wI || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(xx, Hx) {
        xx[Hx] = this.anchor[0] + this.shift[0] + this.worldOffset.x, xx[Hx + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, xx[Hx + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      wHx(xx, Hx) {
        this.emitterValue && ax(this.emitterValue) ? (this.shift[0] -= xx[0], this.shift[1] -= xx[1], this.shift[2] -= xx[2]) : this.worldOffset.set(-Hx[0], -Hx[1], -Hx[2])
      }
      spawn(xx) {
        var Hx, Ox;
        const hx = this.emitterValue,
          Jx = ax(hx) ? hx.getWorldMatrix() : Kx.Matrix.TranslationToRef(hx.x, hx.y, hx.z, this.emitterMatrix);
        Jx.invertToRef(this.inverseEmitterMatrix);
        const {
          position: tx,
          direction: Sx
        } = this.spawned, Dx = this.spawned, ox = this.ring, ix = this.liveUntil <= this.time;
        ix && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, ox.restart());
        const {
          records: Xx,
          recordBits: Ix
        } = ox, jx = cx.k, Nx = null === (Hx = this.getColorGradients()) || void 0 === Hx ? void 0 : Hx[0], Ax = Nx ? Nx.color1 : this.color1, fx = Nx ? null !== (Ox = Nx.color2) && void 0 !== Ox ? Ox : Nx.color1 : this.color2;
        for (let Kx = 0; Kx < xx; Kx++) {
          const xx = ox.freeSlot(this.time);
          if (xx < 0) break;
          const Hx = (0, rx.RandomRange)(this.minLifeTime, this.maxLifeTime),
            Ox = (0, rx.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Jx, tx, Dx, !1), this.particleEmitterType.startDirectionFunction(Jx, Sx, Dx, !1, this.inverseEmitterMatrix), 0 === Ox ? Sx.set(0, 0, 0) : Sx.scaleInPlace(Ox);
          const hx = (0, rx.RandomRange)(this.minSize, this.maxSize);
          ix && 0 === Kx && (this.anchor[0] = tx.x, this.anchor[1] = tx.y, this.anchor[2] = tx.z);
          const Nx = xx * cx.i;
          Xx[Nx + jx.position] = tx.x - this.anchor[0] - this.shift[0], Xx[Nx + jx.position + 1] = tx.y - this.anchor[1] - this.shift[1], Xx[Nx + jx.position + 2] = tx.z - this.anchor[2] - this.shift[2], Xx[Nx + jx.time] = this.time - this.epoch, Xx[Nx + jx.direction] = Sx.x, Xx[Nx + jx.direction + 1] = Sx.y, Xx[Nx + jx.direction + 2] = Sx.z, Xx[Nx + jx.lifeTime] = Hx, Xx[Nx + jx.size] = hx, Ix[Nx + jx.seed] = 4294967296 * Math.random() >>> 0;
          const Tx = Math.random();
          Xx[Nx + jx.colour] = Ax.r + (fx.r - Ax.r) * Tx, Xx[Nx + jx.colour + 1] = Ax.g + (fx.g - Ax.g) * Tx, Xx[Nx + jx.colour + 2] = Ax.b + (fx.b - Ax.b) * Tx, Xx[Nx + jx.colour + 3] = Ax.a + (fx.a - Ax.a) * Tx;
          const ax = this.time + Hx;
          ax > this.liveUntil && (this.liveUntil = ax), ox.written(xx, ax)
        }
      }
    }

    function Ax() {}
    const fx = 5;

    function Tx(xx, Hx) {
      const Ox = [];
      let rx = 0;
      for (const Kx of xx) Kx.isReady() || (rx++, Ox.length < fx && Ox.push(`${Hx} particle system ${Kx.name}`));
      return rx > Ox.length && Ox.push(`${rx-Ox.length} more ${Hx} particle systems`), Ox
    }

    function ax(xx) {
      return void 0 !== xx.position
    }
  },
  54958: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Nx,
      e: () => Jx,
      f: () => cx,
      i: () => Sx
    });
    var rx = Ox(39549),
      Kx = Ox(41099),
      hx = Ox(41094);

    function cx(xx, Hx, Ox, rx) {
      const Kx = hx.t;
      Hx.fill(0), xx.gravity.toArray(Hx, Kx.gravity), xx.colorDead.toArray(Hx, Kx.colorDead), Ox[Kx.ramp] = xx.useRampGradients ? 1 : 0;
      const cx = xx.getColorGradients(),
        Jx = ix(xx, cx, "colour", rx);
      Ox[Kx.colorCount] = Jx;
      for (let hx = 0; hx < Jx; hx++) {
        var tx;
        const xx = cx[Xx(cx, hx)];
        Hx[Kx.colorPositions + hx] = xx.gradient, xx.color1.toArray(Hx, Kx.color1 + 4 * hx), (null !== (tx = xx.color2) && void 0 !== tx ? tx : xx.color1).toArray(Hx, Kx.color2 + 4 * hx)
      }
      const Sx = xx.getVelocityGradients(),
        Dx = ix(xx, Sx, "sN", rx);
      Ox[Kx.velocityCount] = Dx;
      for (let hx = 0; hx < Dx; hx++) fx(Hx, Kx.sN + 4 * hx, Sx[Xx(Sx, hx)]);
      const ox = xx.useRampGradients ? xx.getColorRemapGradients() : null,
        Ix = ix(xx, ox, "colour remap", rx);
      Ox[Kx.remapCount] = Ix;
      for (let hx = 0; hx < Ix; hx++) fx(Hx, Kx.remap + 4 * hx, ox[Xx(ox, hx)])
    }

    function Jx() {
      return {
        key: [],
        texels: new Uint8Array(4 * hx.m)
      }
    }
    const tx = [];

    function Sx(xx, Hx) {
      return Dx(xx, tx), !Ax(tx, Hx.key) && (Hx.key.length = 0, Hx.key.push(...tx), Hx.key.length > 0 && function(xx, Hx) {
        for (let Ox = 0; Ox < hx.m; Ox++) Kx.j.GetCurrentGradient(Ox / hx.m, xx, ((xx, Hx, Ox) => {
          rx.Color3.LerpToRef(xx.color, Hx.color, Ox, ox)
        })), Hx[4 * Ox] = 255 * ox.r, Hx[4 * Ox + 1] = 255 * ox.g, Hx[4 * Ox + 2] = 255 * ox.b, Hx[4 * Ox + 3] = 255
      }(xx.getRampGradients(), Hx.texels), !0)
    }

    function Dx(xx, Hx) {
      Hx.length = 0;
      const Ox = xx.useRampGradients ? xx.getRampGradients() : null;
      if (null !== Ox && void 0 !== Ox && Ox.length) {
        Hx.push(Ox.length);
        for (const xx of Ox) Hx.push(xx.gradient, xx.color.r, xx.color.g, xx.color.b)
      }
    }
    const ox = new rx.Color3;

    function ix(xx, Hx, Ox, rx) {
      return Hx ? Hx.length > hx.e ? (rx(`particleStops:${Ox}`, `GPU particles use the first 2 and last ${hx.e-2} of more than ${hx.e} ${Ox} gradient stops (${xx.name})`), hx.e) : Hx.length : 0
    }

    function Xx(xx, Hx) {
      return Hx < 2 || xx.length <= hx.e ? Hx : xx.length - hx.e + Hx
    }
    const Ix = new Float32Array(hx.p),
      jx = new Uint32Array(Ix.buffer);

    function Nx(xx, Hx, Ox) {
      return cx(xx, Ix, jx, Ox), Hx && Ax(jx, Hx) ? null : jx.slice()
    }

    function Ax(xx, Hx) {
      if (xx.length !== Hx.length) return !1;
      for (let Ox = 0; Ox < xx.length; Ox++)
        if (xx[Ox] !== Hx[Ox]) return !1;
      return !0
    }

    function fx(xx, Hx, Ox) {
      var rx;
      xx[Hx] = Ox.gradient, xx[Hx + 1] = Ox.factor1, xx[Hx + 2] = null !== (rx = Ox.factor2) && void 0 !== rx ? rx : Ox.factor1
    }
  },
  43754: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      const rx = Hx * Hx * 4,
        Kx = xx[0].layers,
        hx = Kx * (xx.length - 1) + xx[xx.length - 1].layers,
        cx = new Uint8Array(hx * rx);
      xx.forEach(((Hx, Ox) => {
        const hx = Ox + 1 < xx.length ? Math.min(Hx.layers, Kx) : Hx.layers;
        cx.set(new Uint8Array(Hx.pixels.buffer, Hx.pixels.byteOffset, hx * rx), Ox * Kx * rx)
      }));
      const Jx = Math.max(1, Math.min(hx, Ox || hx));
      if (Jx === hx) return [{
        pixels: cx,
        layers: hx
      }];
      const tx = [];
      for (let Sx = 0; Sx < hx; Sx += Jx) {
        const xx = Math.min(hx, Sx + Jx);
        tx.push({
          pixels: cx.slice(Sx * rx, xx * rx),
          layers: xx - Sx
        })
      }
      return tx
    }
    Ox.d(Hx, {
      b: () => rx,
      c: () => hx
    });
    const Kx = new WeakMap;

    function hx(xx, Hx, Ox) {
      var rx, hx;
      const cx = null !== (rx = Kx.get(xx)) && void 0 !== rx ? rx : new Map;
      Kx.set(xx, cx);
      const Jx = null !== (hx = cx.get(Hx[0])) && void 0 !== hx ? hx : [];
      cx.set(Hx[0], Jx);
      const tx = Jx.find((xx => xx.urls.length === Hx.length && xx.urls.every(((xx, Ox) => xx === Hx[Ox]))));
      if (tx) return tx.built;
      const Sx = {
        urls: [...Hx],
        built: Ox()
      };
      return Jx.push(Sx), Sx.built.catch((() => {
        Jx.splice(Jx.indexOf(Sx), 1)
      })), Sx.built
    }
  },
  41115: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      f: () => Kx,
      g: () => tx,
      h: () => ox
    });
    var rx = Ox(39542);
    const Kx = 0,
      hx = 3,
      cx = 4,
      Jx = new Map([
        [Kx, rx.b.ALPHA_ONEONE],
        [1, rx.b.ALPHA_COMBINE],
        [2, rx.b.ALPHA_ADD],
        [hx, rx.b.ALPHA_MULTIPLY],
        [-1, rx.b.ALPHA_SUBTRACT]
      ]);

    function tx(xx) {
      var Hx;
      return null !== (Hx = Jx.get(xx)) && void 0 !== Hx ? Hx : xx
    }
    const Sx = [hx, 2],
      Dx = new Map;

    function ox(xx) {
      if (xx === cx) return Sx;
      let Hx = Dx.get(xx);
      return Hx || (Hx = [xx], Dx.set(xx, Hx)), Hx
    }
  },
  54949: (xx, Hx, Ox) => {
    function rx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Hx = new Set;
      return (Ox, rx) => {
        Hx.has(Ox) || (Hx.add(Ox), console.warn(xx + rx))
      }
    }
    Ox.d(Hx, {
      b: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);