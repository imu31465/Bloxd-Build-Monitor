export const id = 0;
export const ids = [0];
export const modules = {
  43916: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CapeMaterialPlugin: () => Se,
      HueTintMaterialPlugin: () => re,
      LifeformMaterialPlugin: () => Ie,
      OverlayMaterialPlugin: () => De
    });
    var Be = Pe(43922),
      fe = Pe(40521);
    class Ee extends((0, Be.f)(fe.c)) {}(0, Be.j)(fe.c, Ee);
    var Ne = Pe(39780);
    class Qe extends((0, Be.f)(Ne.f)) {}(0, Be.j)(Ne.f, Qe);
    var Fe = Pe(40331);
    class ge extends((0, Be.f)(Fe.h)) {}(0, Be.j)(Fe.h, ge);
    var Ue = Pe(39804),
      Ke = Pe(43273),
      ke = Pe(39795);
    class ie extends((0, Be.f)(ke.h)) {
      constructor(ee, Me, Pe) {
        super(ee, Me, Pe), (0, Ue.g)(ee)
      }
      dispose(ee) {
        (0, Ue.i)(this._material), super.dispose(ee)
      }
    }(0, Be.j)(ke.h, ie), (0, ke.k)({
      disableUnusedSpecularTerm: Be.e,
      isLightingDisabled: ee => ee instanceof Ke.StandardMaterial && ee.disableLighting
    });
    var de = Pe(41295);
    class me extends((0, Be.f)(de.e)) {}(0, Be.j)(de.e, me);
    var Oe = Pe(41396),
      Re = Pe(39679),
      ue = Pe(40653),
      Ze = Pe(39792);
    class Se extends((0, Be.f)(Oe.c)) {}(0, Be.j)(Oe.c, Se);
    class re extends((0, Be.f)(Re.e)) {}(0, Be.j)(Re.e, re);
    class Ie extends((0, Be.f)(ue.o)) {}(0, Be.j)(ue.o, Ie);
    class De extends((0, Be.f)(Ze.c)) {}(0, Be.j)(Ze.c, De)
  },
  55215: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      addBabylonLights: () => AM,
      createSceneParticleSystem: () => JM,
      default: () => lM
    });
    var Be = Pe(55222),
      fe = (Pe(42991), Pe(43913), Pe(43497), Pe(55232)),
      Ee = Pe(39666),
      Ne = Pe(39545),
      Qe = Pe(55242),
      Fe = Pe(55250),
      ge = Pe(39734),
      Ue = (Pe(43922), Pe(55261)),
      Ke = Pe(55256),
      ke = Pe(41330),
      ie = Pe(55265),
      de = Pe(42872),
      me = Pe(41309);
    const Oe = "gpuParticles",
      Re = "gpuParticlesSummed",
      ue = me.r,
      Ze = ee => ee / 4,
      Se = (ee, Me, Pe, Be) => Array.from({
        length: Me
      }, ((fe, Ee) => `(${((ee,Me,Pe)=>0===Me?`${ee} < 1`:Me===Pe-1?`${ee} >= ${Me}`:`${ee} == ${Me}`)(ee,Ee,Me)} ? ${Pe(Ee)} : ${Be})`)).join("\n\t\t+ "),
      re = (ee, Me, Pe) => `vec4 ${ee}(int i) {\n\treturn ${Se("i",Pe,(ee=>`gpuParticleSystem[${Me+ee}]`),"vec4(0.0)")};\n}\n`,
      Ie = `\n${re("colorPositionsAt",Ze(ue.colorPositions),me.b/4)}\n${re("color1At",Ze(ue.color1),me.b)}\n${re("color2At",Ze(ue.color2),me.b)}\n${re("velocityAt",Ze(ue.SO),me.b)}\n${re("remapStopAt",Ze(ue.remap),me.b)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Se("j",4,(ee=>`v[${ee}]`),"0.0")};\n}\n`,
      De = (ee, Me, Pe, Be) => ee ? `${Pe}(${Be})` : `gpuParticleSystem[${Me} + ${Be}]`,
      be = ee => `gpuParticleSystem[${ee>>2}].${"xyzw"[3&ee]}`,
      ve = ee => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${me.b}\n#define COLOR_POSITIONS ${Ze(ue.colorPositions)}\n#define COLOR1 ${Ze(ue.color1)}\n#define COLOR2 ${Ze(ue.color2)}\n#define VELOCITY ${Ze(ue.SO)}\n#define REMAP ${Ze(ue.remap)}\n#define RECORDS_PER_ROW ${me.k}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${me.l/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${be(ue.gravity)}, ${be(ue.gravity+1)}, ${be(ue.gravity+2)}); }\nint colorCount() { return int(${be(ue.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${Ze(ue.colorDead)}]; }\nint velocityCount() { return int(${be(ue.velocityCount)}); }\nint remapCount() { return int(${be(ue.remapCount)}); }\n${ee?Ie:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ee?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${De(ee,"COLOR1","color1At","i")}, ${De(ee,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${De(ee,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${De(ee,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${De(ee,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${De(ee,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${De(ee,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${De(ee,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${De(ee,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      ne = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    de.d.ShadersStore[`${Oe}VertexShader`] = ve(!1), de.d.ShadersStore[`${Oe}PixelShader`] = ne, de.d.ShadersStore[`${Re}VertexShader`] = ve(!0), de.d.ShadersStore[`${Re}PixelShader`] = ne;
    const Ae = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      ae = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var oe = Pe(41304),
      we = Pe(55274);
    class Je extends oe.d {
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, Pe), this.renderer = Pe, this.PO = Be, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(me.l), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, we.g)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ee, Me) => {
          const {
            engine: Pe
          } = this, Be = Pe._gl;
          Pe._bindTextureDirectly(Be.TEXTURE_2D, this.records, !0), Pe._unpackFlipY(!1);
          const fe = this.ring.recordBits;
          for (let Ee = ee; Ee < Me;) {
            const ee = Math.floor(Ee / me.k),
              Pe = Math.min(Me, (ee + 1) * me.k);
            Be.texSubImage2D(Be.TEXTURE_2D, 0, Ee % me.k * 4, ee, 4 * (Pe - Ee), 1, Be.RGBA_INTEGER, Be.UNSIGNED_INT, fe, Ee * me.d), Ee = Pe
          }
          Pe._bindTextureDirectly(Be.TEXTURE_2D, null)
        }, this.id = ee;
        const fe = Be.xd();
        this.engine = fe;
        const Ee = Math.max(1, Me),
          Ne = Math.min(Ee, me.k);
        this.records = fe.createRawTexture(null, 4 * Ne, Math.ceil(Ee / Ne), Ue.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Ue.c.TEXTURE_NEAREST_SAMPLINGMODE, null, Ue.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.PO.getAnimationRatio() || 1;
        const Me = this.PO.getFrameId();
        if (Me === this.animatedFrame) return !1;
        const Pe = super.animate(ee);
        return Pe && (this.animatedFrame = Me, this.ring.takeUploads(this.uploadSlots)), Pe
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ee) {
        (0, we.h)(this, this.uniforms, this.uniformBits, ee);
        for (const Pe of me.p) this.uniforms[Pe] = this.uniformBits[Pe];
        var Me;
        (0, we.j)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Me = this.ramp) || void 0 === Me || Me.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Ke.e.CreateRGBATexture(this.rampTexels.texels, me.h, 1, this.PO, !1, !1, Ue.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ee;
        this.records.dispose(), null === (ee = this.ramp) || void 0 === ee || ee.dispose(), this.ramp = null
      }
    }
    const Xe = "the context was lost before the programs linked";
    class le {
      constructor(ee, Me) {
        this.PO = ee, this.reportFailure = Me, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Oe, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, ie.d)(), this.engine = ee.xd(), this.whiteRamp = Ke.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ee, !1, !1, Ue.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const Pe = this.linkPair(Oe),
          Be = null !== Pe && Pe !== Xe ? this.linkPair(Re) : Pe;
        null === Be && null !== Pe ? (console.warn(`GPU particles link their fallback here: ${Pe}`), this.reportFailure(Pe, !0)) : null !== Be && this.fail(Be === Xe ? Xe : null !== Pe && void 0 !== Pe ? Pe : Be)
      }
      aY(ee, Me) {
        const Pe = me.k * this.engine.getCaps().maxTextureSize;
        Me > Pe && this.warnOnce(`capacity:${ee}`, `particle system ${ee} holds ${Pe} particles, not ${Me}: its records texture's limit`);
        const Be = new Je(ee, Math.min(Me, Pe), this, this.PO);
        return this.PO.addParticleSystem(Be), Be
      }
      canDraw(ee) {
        var Me, Pe;
        if (this.failed || null === (Me = ee.texture) || void 0 === Me || null === (Pe = Me.mirror) || void 0 === Pe || !Pe.isReady()) return !1;
        for (const Be of (0, ke.j)(ee.blendMode))
          if (!this.effectFor(Be).isReady()) return !1;
        return !0
      }
      disposeStopped(ee) {
        this.PO._toBeDisposed.push(ee)
      }
      remove(ee) {
        this.PO.removeParticleSystem(ee), ee.releaseGl()
      }
      render(ee) {
        var Me;
        if (!ee.isReady() || !ee.hasLiveParticles()) return 0;
        const {
          engine: Pe,
          PO: Be,
          frame: fe
        } = this;
        ee.prepareDraw(this.warnOnce), ee.drawOffset(fe, 0), fe[3] = ee.drawTime();
        const Ee = ee.ring.drawStart(),
          Ne = ee.ring.drawCount(),
          Qe = null !== (Me = ee.ramp) && void 0 !== Me ? Me : this.whiteRamp;
        Pe.setState(!1);
        for (const Fe of (0, ke.j)(ee.blendMode)) {
          const Me = this.effectFor(Fe);
          Pe.enableEffect(Me), Me.setTexture("gpuParticleTexture", ee.texture.mirror), Me.setTexture("gpuParticleRampTexture", Qe), Me._bindTexture("gpuParticleRecords", ee.records), Me.setMatrix("gpuParticleView", Be.getViewMatrix()), Me.setMatrix("gpuParticleProjection", Be.getProjectionMatrix()), Me.setFloatArray4("gpuParticleSystem", ee.uniforms), Me.setFloat4("gpuParticleFrame", fe[0], fe[1], fe[2], fe[3]), Me.setFloat2("gpuParticleRange", Ee, Ne), Me.setFloat("gpuParticleRamp", ee.uniforms[me.r.ramp]), Pe.bindBuffers(this.vertexBuffers, null, Me), Pe.setAlphaMode((0, ke.h)(Fe)), Pe.drawArraysType(Ue.c.MATERIAL_TriangleStripDrawMode, 0, 4, Ne), Me._bindTexture("gpuParticleRecords", null)
        }
        return Pe.setAlphaMode(Ue.c.ALPHA_DISABLE), Ne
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
        const Me = ee.getPipelineContext(),
          Pe = this.gl();
        Pe && null === this.pairFailure && (!Me || Me.isParallelCompiled && !Me.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Me.isParallelCompiled && Me.program && (Pe.getProgramParameter(Me.program, Pe.LINK_STATUS) || this.programFailed(function(ee, Me, Pe) {
          if (ee.isContextLost()) return Xe;
          for (const [Be, fe] of [
              ["VERTEX SHADER", Me.vertexShader],
              ["FRAGMENT SHADER", Me.fragmentShader]
            ]) {
            const Me = fe && !ee.getShaderParameter(fe, ee.COMPILE_STATUS) ? ee.getShaderInfoLog(fe) : null;
            if (Me) return `${Be} ${Me}`
          }
          return ee.getProgramInfoLog(Pe) || "a program did not link"
        }(Pe, Me, Me.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ee) {
        return ee === ke.c ? this.multiplyEffect : this.effect
      }
      createEffect(ee, Me) {
        return this.engine.createEffect(ee, [], Ae, ae, Me, void 0, void 0, ((Me, Pe) => {
          var Be;
          ee === this.shader && this.programFailed(null !== (Be = this.gl()) && void 0 !== Be && Be.isContextLost() ? Xe : function(ee) {
            const Me = ee.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Me) ? "a program failed, its log not in this browser's stack" : Me.replace(/^Error: /, "")
          }(Pe))
        }))
      }
      programFailed(ee) {
        this.linkingPair ? this.pairFailure ??= ee : this.fail(ee)
      }
      fail(ee) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ee}`), this.reportFailure(ee, !1);
          for (const ee of this.PO.GJ.slice()) ee instanceof Je && ee.disposeOnStop && ee.dispose()
        }
      }
    }
    var Ge = Pe(42842);
    class Ve extends Ge.c {
      createEffect() {
        const ee = super.createEffect(...arguments);
        return Le(ee), ye.has(ee) || (ye.add(ee), ee.onCompileObservable.add((() => {
          Le(ee)
        }))), ee
      }
    }
    const ye = new WeakSet;

    function Le(ee) {
      ee._vertexSourceCodeBeforeMigration = "", ee._fragmentSourceCodeBeforeMigration = ""
    }
    var Ce = Pe(43203),
      We = Pe(43903),
      Ye = Pe(42955),
      Te = Pe(43172),
      xe = Pe(43163),
      He = Pe(43098),
      qe = Pe(43955),
      ze = Pe(39990),
      pe = Pe(55281),
      ce = Pe(55290),
      je = Pe(55298),
      se = Pe(43112),
      he = Pe(4146),
      te = Pe(39862),
      eM = Pe(43311),
      MM = Pe(39940),
      PM = Pe(39877);

    function BM(ee) {
      if (ee.visibility < 1 || !ee.isVisible || !ee.isEnabled() || ee.metadata[PM.f] || !ee.isReady()) return !0;
      const Me = ee.aJ;
      if (!Me || 0 === Me.length) return !0;
      for (let Pe = 0; Pe < Me.length; Pe++) {
        const Be = Me[Pe],
          fe = Be.jd();
        if (!fe || !fe.isReadyForSubMesh(ee, Be, !1)) return !0
      }
      return !1
    }
    class fM {
      constructor(ee, Me) {
        this.Ik = ee, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Me.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      kK(ee) {
        var Me;
        const Pe = this.armed;
        if (this.armed = !1, this.vis = null, !Pe) return !1;
        this.culled = 0;
        const {
          Ik: Be
        } = this, fe = null === (Me = Be.OJ) || void 0 === Me ? void 0 : Me.visibility;
        if (!fe || !ee || Be.SK.km) return !1;
        if (!(Be.nK.ZFe[0] >= MM.d)) return !1;
        const Ee = ee.getProjectionMatrix().m;
        if (0 !== Ee[15]) return !1;
        const Ne = Be.Wk,
          Qe = ee.globalPosition,
          Fe = this.eye;
        return Fe[0] = Qe.x + Ne[0], Fe[1] = Qe.y + Ne[1], Fe[2] = Qe.z + Ne[2], !!fe.eyeClear(Fe[0], Fe[1], Fe[2], ee.minZ, Ee, Be.nK) && (this.vis = fe, this.passable.clear(), this.count = 0, !0)
      }
      see(ee, Me) {
        const Pe = this.count++;
        if (Pe === this.cellSlots.length) {
          const ee = new Int32Array(2 * Pe);
          ee.set(this.cellSlots), this.cellSlots = ee
        }
        this.cellSlots[Pe] = Me, this.meshes[Pe] = ee
      }
      seeThrough(ee) {
        this.passable.add(ee)
      }
      finish(ee, Me) {
        const {
          vis: Pe,
          eye: Be,
          meshes: fe,
          count: Ee,
          cellSlots: Ne
        } = this, {
          nK: Qe
        } = this.Ik, [Fe, ge] = Qe.ZFe, Ue = null !== Pe && Pe.update(Be[0], Be[1], Be[2], Qe.KK, Fe, ge, this.passable);
        let Ke = 0;
        for (let ke = 0; ke < Ee; ke++) {
          const Be = fe[ke];
          if (Ue) {
            const ee = 3 * Ne[ke];
            if (ee >= 0 && !Pe.isDrawn(Me[ee], Me[ee + 1], Me[ee + 2])) {
              Ke++;
              continue
            }
          }
          se.g.prototype.push.call(ee, Be)
        }
        fe.fill(null, 0, Ee), this.count = 0, this.vis = null, this.culled = Ke
      }
    }
    var EM = Pe(39926),
      NM = Pe(39872),
      QM = Pe(43297),
      FM = Pe(55300),
      gM = Pe(43302),
      UM = Pe(43225);
    let KM = 1;
    const kM = new WeakSet;

    function iM() {
      return KM
    }

    function dM() {
      KM = KM >= 1073741823 ? 1 : KM + 1
    }

    function mM(ee) {
      const Me = ee.metadata;
      if (!Me || !0 !== Me[te.t]) return;
      const Pe = Me[te.x],
        Be = null === Pe || void 0 === Pe ? void 0 : Pe._noaStamps;
      if (!Pe || !Be) return;
      const fe = Pe.entries.indexOf(ee);
      fe >= 0 && (Be[fe] = 0)
    }

    function OM(ee) {
      const Me = ee.aJ;
      for (let Pe = 0; Pe < Me.length; Pe++) {
        const ee = Me[Pe].jd();
        if (ee && !ee.isFrozen) return !1
      }
      for (let Pe = 0; Pe < Me.length; Pe++) {
        const ee = Me[Pe].jd();
        ee && kM.add(ee)
      }
      return !0
    }
    let RM = !1;
    const uM = new WeakSet;

    function ZM(ee, Me) {
      const Pe = ee[Me];
      if ("function" !== typeof Pe) throw new Error(`terrainDrawState: Babylon has no ${Me} to hook`);
      return Pe
    }

    function SM(ee, Me, Pe, Be, fe) {
      const Ee = Pe.nK.KK,
        Ne = new Map;
      let Qe = 0;
      const Fe = new fM(Pe, ee),
        ge = new EM.d(Ee, ee.xd());
      ! function(ee) {
        if (uM.has(ee) || (uM.add(ee), ee.onContextLostObservable.add(dM), ee.Td.add(dM)), RM) return;
        RM = !0;
        const Me = FM.e.prototype,
          Pe = ZM(Me, "_markSubMeshesAsDirty");
        Object.assign(Me, {
          _markSubMeshesAsDirty(ee) {
            Pe.call(this, ee), mM(this)
          }
        });
        const Be = ZM(UM.c.prototype, "_syncParentEnabledState");
        Object.assign(UM.c.prototype, {
          _syncParentEnabledState() {
            Be.call(this), mM(this)
          }
        });
        const fe = ZM(gM.e.prototype, "resetDrawCache");
        gM.e.prototype.resetDrawCache = function(ee, Me) {
          fe.call(this, ee, Me), mM(this.getMesh())
        };
        const Ee = QM.b.prototype,
          Ne = ZM(Ee, "markDirty");
        Ee.markDirty = function(ee) {
          Ne.call(this, ee), kM.has(this) && dM()
        };
        const Qe = ZM(Ee, "_markAllSubMeshesAsDirty");
        Object.assign(Ee, {
          _markAllSubMeshesAsDirty(ee) {
            Qe.call(this, ee), kM.has(this) && dM()
          }
        })
      }(ee.xd());
      let Ue = new Float64Array(384),
        Ke = new Int32Array(64),
        ke = new Uint8Array(64),
        ie = new Float64Array(64),
        de = new Int32Array(192),
        me = 0;
      const Oe = [],
        Re = new Float64Array(24),
        ue = () => {
          const ee = Oe.pop();
          return void 0 !== ee ? (Ke[ee] = 0, ee) : (me === Ke.length && (Ue = rM(Ue, new Float64Array(2 * Ue.length)), Ke = rM(Ke, new Int32Array(2 * Ke.length)), ke = rM(ke, new Uint8Array(2 * ke.length)), ie = rM(ie, new Float64Array(2 * ie.length)), de = rM(de, new Int32Array(2 * de.length))), me++)
        },
        Ze = ee => {
          const Me = 6 * ee._noaSlot,
            Pe = ee.nFe[0],
            Be = ee.nFe[1];
          Ue[Me] = Pe.x, Ue[Me + 1] = Pe.y, Ue[Me + 2] = Pe.z, Ue[Me + 3] = Be.x, Ue[Me + 4] = Be.y, Ue[Me + 5] = Be.z
        },
        Se = (ee, Me, Pe) => {
          if (!Pe) return Fe.see(ee, -1), !1;
          const Be = BM(ee);
          return Be && Fe.seeThrough(ie[Me]), Fe.see(ee, Me), !Be
        };
      let re = -1;
      return ee.getActiveMeshCandidates = () => {
        const Pe = ee.frustumPlanes,
          Be = Me._selectionContent;
        Be.reset(), (Pe => {
          const Be = ee.frustumPlanes;
          Qe = Qe + 1 | 0 || 1;
          const fe = Me.blocks,
            Ee = Fe.kK(ee.activeCamera),
            Ne = Ee && !0;
          if (Ne) {
            const Me = ee.xd().currentRenderPassId;
            Me !== re && (re = Me, dM())
          }
          const ge = iM(),
            ie = Ne && !1;
          fe.length > 0 && function(ee, Me) {
            for (let Pe = 0; Pe < 6; Pe++) {
              const Be = ee[Pe],
                fe = Be.normal;
              Me[4 * Pe] = fe.x, Me[4 * Pe + 1] = fe.y, Me[4 * Pe + 2] = fe.z, Me[4 * Pe + 3] = Be.d
            }
          }(Be, Re);
          const me = Ue,
            Oe = Ke,
            ue = ke;
          for (let ee = 0; ee < fe.length; ee++) {
            const Me = fe[ee];
            if (!eM.e.IsInFrustum(Me.nFe, Be)) continue;
            const Ue = Me.entries;
            {
              const ee = Me._noaSlots,
                Be = Me._noaStamps,
                fe = Me._noaTerrain;
              for (let Me = 0; Me < Ue.length; Me++) {
                const Ke = ee[Me];
                if (Oe[Ke] !== Qe && (Oe[Ke] = Qe, ue[Ke] = IM(me, 6 * Ke, Re) ? 1 : 0), 0 === ue[Ke]) continue;
                const ke = Ue[Me];
                if (Ne && Be[Me] === ge) ie && 1 === fe[Me] && BM(ke) && 0, Fe.see(ke, 1 === fe[Me] ? Ke : -1);
                else if (Ne) {
                  Be[Me] = ge;
                  const ee = !0 === ke.metadata[NM.l];
                  fe[Me] = ee ? 1 : 0;
                  const Pe = Se(ke, Ke, ee);
                  !ee || Pe && OM(ke) || (Be[Me] = 0)
                } else Ee ? Se(ke, Ke, !0 === ke.metadata[NM.l]) : se.g.prototype.push.call(Pe, ke)
              }
              continue
            }
          }
          Ee && Fe.finish(Pe, de)
        })(Be), ge.apply(Be, ee.activeCamera);
        const Ee = Me.vFe;
        for (let ee = 0; ee < Ee.length; ee++) {
          const Me = Ee[ee];
          Me.isEnabled() && se.g.prototype.push.call(Be, Me)
        }
        return fe(Be, Pe), Be
      }, {
        AFe: () => Fe.culled,
        JEe: (ee, Me) => {
          const fe = Math.floor(Me[0] / Ee),
            Qe = Math.floor(Me[1] / Ee),
            Fe = Math.floor(Me[2] / Ee),
            ge = `${fe}|${Qe}|${Fe}`;
          let Ue = Ne.get(ge);
          if (!Ue) {
            const ee = [0, 0, 0];
            Pe.bBe([fe * Ee - 1, Qe * Ee - 1, Fe * Ee - 1], null, ee), Ue = Object.assign(Be(ee, Ee + 2), {
              aFe: ge,
              oFe: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: ue()
            }), Ze(Ue), ie[Ue._noaSlot] = (0, he.k)(fe, Qe, Fe), de[3 * Ue._noaSlot] = fe, de[3 * Ue._noaSlot + 1] = Qe, de[3 * Ue._noaSlot + 2] = Fe, Ne.set(ge, Ue)
          }
          Ue.oFe++, ee.metadata[te.z] = Ue
        },
        FY: ee => {
          const Me = ee.metadata[te.z];
          Me && (Me.oFe--, Me.oFe <= 0 && (Ne.delete(Me.aFe), Oe.push(Me._noaSlot)), ee.metadata[te.z] = null)
        },
        bFe: (ee, Me) => {
          const Pe = ee,
            Be = Me.metadata[te.z];
          (Pe._noaSlots ??= []).push(Be._noaSlot), (Pe._noaStamps ??= []).push(0), (Pe._noaTerrain ??= []).push(0), Pe.entries.push(Me)
        },
        removeEntry: (ee, Me) => {
          const Pe = ee,
            Be = Pe.entries,
            fe = Be.indexOf(Me);
          if (fe < 0) return;
          const Ee = Pe._noaSlots,
            Ne = Pe._noaStamps,
            Qe = Pe._noaTerrain,
            Fe = Be.length - 1;
          Be[fe] = Be[Fe], Ee[fe] = Ee[Fe], Ne[fe] = Ne[Fe], Qe[fe] = Qe[Fe], Be.pop(), Ee.pop(), Ne.pop(), Qe.pop()
        },
        QPe: ee => {
          for (const Me of Ne.values()) {
            Me.uFe.wFe(ee), Me.RFe.wFe(ee);
            for (const Pe of Me.nFe) Pe.wFe(ee);
            Ze(Me)
          }
        }
      }
    }

    function rM(ee, Me) {
      return Me.set(ee), Me
    }

    function IM(ee, Me, Pe) {
      const Be = ee[Me],
        fe = ee[Me + 1],
        Ee = ee[Me + 2],
        Ne = ee[Me + 3],
        Qe = ee[Me + 4],
        Fe = ee[Me + 5];
      for (let ge = 0; ge < 24; ge += 4) {
        const ee = Pe[ge],
          Me = Pe[ge + 1],
          Ue = Pe[ge + 2];
        if (!(ee * (ee >= 0 ? Ne : Be) + Me * (Me >= 0 ? Qe : fe) + Ue * (Ue >= 0 ? Fe : Ee) + Pe[ge + 3] >= 0)) return !1
      }
      return !0
    }
    var DM = Pe(40255);
    class bM {
      constructor(ee, Me) {
        var Pe = ee.PO;
        Pe.kEe(new je.b(Pe));
        var Be = new pe.e(Fe);
        Pe.XFe = Be, Be.blocks = [];
        var fe, Ee = {},
          Qe = [];
        this.textPlanes = Qe, this.AFe = () => fe.AFe(), this.QPe = ee => {
          Ue(Be, ee), fe.QPe(ee)
        }, this.JEe = (Me, Pe, Ne) => {
          if (!Me.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Me.metadata[te.x] && !Me.metadata[te.q]) {
            if (!Pe) {
              var Fe = Be.vFe;
              if (Me.metadata[te.H] && !Me.parent) {
                Fe = Qe;
                var Ue = Me.TY().GFe;
                Me.metadata[te.L] = Ue.center.length() + Ue.radius, Me.Hd = !0
              }
              return Fe.push(Me), Me.metadata[te.j] = Fe, void(Me.metadata[te.q] = !0)
            }
            var ke = Math.floor(Ne[0] / ge),
              ie = Math.floor(Ne[1] / ge),
              de = Math.floor(Ne[2] / ge),
              me = ke + "|" + ie + "|" + de,
              Oe = Ee[me];
            if (!Oe) {
              var Re = [ke * ge, ie * ge, de * ge],
                ue = [0, 0, 0];
              ee.Ik.bBe(Re, null, ue), Oe = Ke(ue, ge), Be.blocks.push(Oe), Ee[me] = Oe, Oe.aFe = me
            }
            fe.JEe(Me, Ne), fe.bFe(Oe, Me), Oe.oFe = (Oe.oFe || 0) + 1, Me.metadata[te.x] = Oe, Me.metadata[te.t] = !0, Me.Hd = !0
          }
        }, this.FY = ee => {
          if (ee.metadata) {
            ee.metadata[te.q] && ((0, he.o)(ee.metadata[te.j], ee), ee.metadata[te.q] = !1), ee.metadata[te.j] === Qe && (ee.Hd = !1), ee.metadata[te.j] = void 0, ee.metadata[te.L] = void 0;
            var Me = ee.metadata[te.x];
            Me && Me.entries && (ee.metadata[te.t] && fe.removeEntry(Me, ee), Me.oFe--, Me.oFe <= 0 && (delete Ee[Me.aFe], (0, he.o)(Be.blocks, Me))), fe.FY(ee), ee.metadata[te.x] = null, ee.metadata[te.t] = !1
          }
        }, this.TMe = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ee.metadata[te.x]) {
            if (ee.metadata[te.t] === Me) return;
            var Pe = ee.metadata[te.x];
            Pe && Pe.entries && (Me ? fe.bFe(Pe, ee) : fe.removeEntry(Pe, ee)), ee.metadata[te.t] = Me
          } else {
            if (ee.metadata[te.q] === Me) return;
            var Ee = ee.metadata[te.j] || Be.vFe;
            Me ? Ee.push(ee) : (0, he.o)(Ee, ee), ee.metadata[te.q] = Me
          }
        };
        var Fe = () => {},
          ge = Me * ee.Ik.nK.KK,
          Ue = (ee, Me) => {
            ee.blocks.forEach((ee => {
              ee.uFe.wFe(Me), ee.RFe.wFe(Me), ee.nFe.forEach((ee => ee.wFe(Me))), ee.blocks && Ue(ee, Me)
            }))
          },
          Ke = (ee, Me) => {
            var Pe = new Ne.qd(ee[0], ee[1], ee[2]),
              Be = new Ne.qd(ee[0] + Me, ee[1] + Me, ee[2] + Me);
            return new ce.b(Pe, Be, void 0, void 0, void 0, Fe)
          };
        fe = SM(Pe, Be, ee.Ik, Ke, ((ee, Me) => {
          for (var Pe = 0; Pe < Qe.length; Pe++) {
            var Be = Qe[Pe];
            Be.isEnabled(!1) && ((0, DM.b)(Be, Me) && se.g.prototype.push.call(ee, Be))
          }
        }))
      }
    }

    function vM(ee) {
      const {
        holderPosition: Me,
        holderRotation: Pe,
        mee: Be,
        fov: fe,
        near: Ee,
        far: Ne
      } = ee.model.iee, Qe = ee.TFe;
      Qe.position.FPe(Me[0], Me[1], Me[2]), Qe.rotation.FPe(Pe[0], Pe[1], Pe[2]);
      const Fe = ee.camera;
      Fe.position.FPe(Be[0], Be[1], Be[2]), Fe.fov = fe, Fe.minZ = Ee, Fe.maxZ = Ne
    }

    function nM(ee) {
      const Me = ee.xd(),
        Pe = Me,
        Be = Pe._gl;
      if (!Be || Pe.Sm < 2 || Me.XEe || Be.getParameter(Be.DEPTH_BITS) < 24) return !1;
      const fe = ee._renderingManager,
        Ee = fe.getRenderingGroup(-1),
        Ne = fe.getRenderingGroup(0),
        Qe = Te.e.prototype.render;
      return Ee.render = function(ee, Me, Pe, Be, fe, Ee, Fe, ge, Ue) {
        (ee || Ne._empty) && Qe.call(this, ee, Me, Pe, Be, fe, Ee, Fe, ge, Ue)
      }, Ne.render = function(ee, Pe, fe, Ne) {
        let Fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ge = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ke = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ke = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          ie = arguments.length > 8 ? arguments[8] : void 0;
        ee ? Qe.call(this, ee, Pe, fe, Ne, Fe, ge, Ke, ke, ie) : (Me.setAlphaMode(Ue.c.ALPHA_DISABLE), Qe.call(this, null, !1, !1, Ne, Fe, ge, Ke, !1), Ee._empty || (Be.depthRange(1, 1), Qe.call(Ee, null, Pe, fe, Ne, Fe, ge, Ke, ke, ie), Be.depthRange(0, 1)), Qe.call(this, null, Pe, fe, Ne, !1, !1, !1, ke, ie))
      }, !0
    }

    function AM(ee, Me) {
      return [Me, ze.f].map(((Me, Pe) => {
        const Be = new fe.b("light", Ne.qd.FromArray(Me), ee);
        return Be.diffuse = Ee.Color3.FromArray([1, 1, 1]), Be.specular = Ee.Color3.FromArray([1, 1, 1]), Be.intensity = ze.e[Pe], Be
      }))
    }
    class aM extends Fe.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ee) {
        var Me;
        this.heldTexture = ee, this.particleTexture = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.mirror) && void 0 !== Me ? Me : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ee && (this.particleTexture = null, (0, ge.w)(this.heldTexture), this.heldTexture = null), super.dispose(ee, Me, Pe)
      }
    }

    function oM(ee, Me, Pe, Be) {
      return Me && !Me.failed ? Me.aY(Pe, Be) : new aM(Pe, Be, ee)
    }
    const wM = new WeakMap;

    function JM(ee, Me, Pe) {
      var Be;
      let fe = null !== (Be = wM.get(ee)) && void 0 !== Be ? Be : null;
      return !fe && ee.xd().Sm >= 2 && (fe = new le(ee, (Me => {
        console.error(`Particle programs failed in scene ${ee.uid}: ${Me}`)
      })), wM.set(ee, fe)), oM(ee, fe, Me, Pe)
    }
    const XM = Be.e.Zero();
    const lM = {
      Vfe: function(ee, Me) {
        return new Ve(ee, Me.YC, {
          preserveDrawingBuffer: Me.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      qFe: function(ee, Me) {
        ! function(ee, Me, Pe) {
          const Be = new He.d(ee.engine);
          ee.PO = Be, Be.detachControl(), Be.autoClear = !1, xe.d.MIN_RENDERINGGROUPS = -1;
          for (let Ee = xe.d.MIN_RENDERINGGROUPS; Ee <= 1; Ee++) Be.setRenderingOrder(Ee, Te.e.PainterSortCompare, Te.e.PainterSortCompare, Te.e.PainterSortCompare);
          Be.setRenderingAutoClearDepthStencil(0, !1), Ye.b.Enabled = !1, ee.CFe = new bM(ee, Math.round(Me.WFe)), ee.TFe = new We.e("camHolder", Be), ee.camera = new Ce.d("camera", new Ne.qd(0, 0, 0), Be), ee.camera.parent = ee.TFe, vM(ee), (0, ze.g)(ee, ((ee, Me, Pe) => (0, qe.k)(Me, Pe, ee.PO))), Be.clearColor = Ee.d.FromArray(Me.clearColor), Be.ambientColor = Ee.Color3.FromArray(Me.ambientColor);
          const fe = Pe(Be, Me.HFe);
          Be.onNewLightAddedObservable.add((ee => {
            fe.some((Me => Me === ee)) || console.error(`Light "${ee.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Be.skipPointerMovePicking = !0
        }(ee, Me, AM), nM(ee.PO)
      },
      YFe: vM,
      setBabylonFog: function(ee, Me, Pe, Be) {
        const fe = ee.PO;
        fe.fogMode = 3, fe.fogStart = Me, fe.fogEnd = Pe, fe.fogColor.set(Be[0], Be[1], Be[2])
      },
      pFe: function(ee, Me, Pe) {
        return ee.engine.Sm >= 2 && !ee.cFe && (ee.cFe = new le(ee.PO, ee.jFe)), oM(ee.PO, ee.cFe, Me, Pe)
      },
      tFe: function(ee, Me) {
        ee.PO.GJ.forEach((Pe => {
          if (Pe instanceof Je) return void Pe.QPe(Me, ee.Ik.Wk);
          const Be = Pe;
          if (Be.emitter.getConnectedParticleSystems)
            for (const ee of Be._particles) ee.position.set(ee.position.x - Me[0], ee.position.y - Me[1], ee.position.z - Me[2]);
          else {
            if (!Be.worldOffset) throw new Error("Particle system has no world offset");
            Be.worldOffset.x = -ee.Ik.Wk[0], Be.worldOffset.y = -ee.Ik.Wk[1], Be.worldOffset.z = -ee.Ik.Wk[2]
          }
        }))
      },
      linesFromArrays: function(ee, Me, Pe) {
        const Be = new Qe.d(Me, ee.PO, null, void 0, void 0, !1);
        return (0, qe.i)(Me, Pe, ee.PO, Be), Be
      },
      BO: mM,
      hFe: function(ee, Me) {
        return XM.origin.tV(Me.origin), XM.direction.tV(Me.direction), XM.length = Me.length, XM.epsilon = Me.epsilon, XM.hFe(ee, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  43922: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Te,
      f: () => Ze,
      j: () => je
    });
    var Be = Pe(43273),
      fe = Pe(43926),
      Ee = Pe(43964),
      Ne = Pe(43932),
      Qe = Pe(40303),
      Fe = Pe(40307),
      ge = Pe(40310),
      Ue = Pe(40318),
      Ke = Pe(39767),
      ke = Pe(39730),
      ie = Pe(39734),
      de = Pe(43936),
      me = Pe(39693),
      Oe = Pe(39712),
      Re = Pe(39686);

    function ue(ee, Me) {
      return Object.assign((function(ee, Pe, Be, fe) {
        return Me(this.featureState, ee, Pe, Be, fe)
      }), {
        PK: ee
      })
    }

    function Ze(ee) {
      const Me = class extends de.b {
          constructor(Me, Pe) {
            const Be = (0, Oe.pb)(Me),
              fe = Be && (0, Oe.E)(Be, ee.name);
            for (var Ee = arguments.length, Ne = new Array(Ee > 2 ? Ee - 2 : 0), Qe = 2; Qe < Ee; Qe++) Ne[Qe - 2] = arguments[Qe];
            super(Me, ee.name, ee.priority, fe ? fe.defines : ee.defines(...Ne), !1), this.featureState = void 0, this.featureState = Pe, this._pluginManager._addPlugin(this), this._enable(!0), (0, Oe.G)(this._material, ee, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ee.className
          }
          isCompatible(ee) {
            return ee === Re.d.GLSL || ee === Re.d.WGSL
          }
        },
        Pe = (0, me.h)(ee);
      for (const [Be, fe] of Object.entries(me.c)) {
        const Ee = ee[Be];
        if (Ee) {
          const ee = Pe[Be];
          Object.defineProperty(Me.prototype, fe, {
            value: ue(Ee, ee),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Me
    }
    class Se extends(Ze(Qe.c)) {}
    var re = Pe(42842),
      Ie = Pe(43939),
      De = Pe(43944);

    function be(ee, Me, Pe) {
      return (0, De.f)(Pe, Me.urls, (() => async function(ee, Me, Pe) {
        const {
          width: Be
        } = ee[0].getSize(), fe = ee.map(((ee, Pe) => {
          var fe;
          const Ee = Math.round(ee.getSize().height / Be),
            Ne = null === Me || void 0 === Me ? void 0 : Me[Pe];
          return {
            pixels: Ne && Ne.byteLength === Be * Be * Ee * 4 ? Ne : null !== (fe = ve.get(ee.getInternalTexture())) && void 0 !== fe ? fe : ee._readPixelsSync(),
            layers: Ee
          }
        })), Ee = Math.min(Pe.xd().getCaps().texture2DArrayMaxLayerCount, 256), Qe = (0, De.c)(fe, Be, Ee).map((ee => {
          let {
            pixels: Me,
            layers: fe
          } = ee;
          return {
            atlas: new Ie.c(Me, Be, Be, fe, re.c.TEXTUREFORMAT_RGBA, Pe, !0, !1, Ne.d.NEAREST_NEAREST_MIPLINEAR),
            layers: fe
          }
        }));
        return ee.forEach(((ee, Me) => {
          const Be = ee.getInternalTexture();
          ve.has(Be) || (! function(ee, Me) {
            const Pe = Me.createRawTexture(new Uint8Array(4), 1, 1, re.c.TEXTUREFORMAT_RGBA, !1, !1, Ne.d.NEAREST_SAMPLINGMODE);
            ee._hardwareTexture.release(), Me.unbindAllTextures(), Pe._swapAndDie(ee, !1)
          }(Be, Pe.xd()), ve.set(Be, fe[Me].pixels))
        })), Qe
      }(ee, Me.pixels, Pe)))
    }
    const ve = new WeakMap;
    var ne = Pe(40327);
    class Ae extends(Ze(Fe.k)) {
      constructor(ee, Me) {
        super(ee, Me), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Me.textures.map((ee => ee.mirror)), Me.useWebGL2 && !Me.imagesPerAtlas.length && Me.textureAtlases.splice(0, Me.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ee, Me) => {
          ee.onLoadObservable.add((ee => {
            this.setTextureArrayData(ee, Me).catch((ee => {
              console.error(`Failed to build the texture arrays, at atlas ${Me}`, ee)
            }))
          }))
        })), (0, ne.i)(Me, ee.shaderLanguage)
      }
      async setTextureArrayData(ee, Me) {
        const Pe = this.featureState,
          {
            width: Be,
            height: fe
          } = ee.getSize(),
          Ee = this._material.shaderLanguage;
        if (!Pe.useWebGL2) return void(0, ne.f)(this._material, Pe, Me, Be, Math.round(fe / Be), Ee);
        if (this.loaded.add(Me), this.loaded.size < this.mirrors.length) return;
        const Ne = await be(this.mirrors, Pe.sources, this._material.oW());
        (0, ne.e)(this._material, Pe, Ne, Be, Ee)
      }
    }
    var ae = Pe(43950),
      oe = Pe(43307),
      we = Pe(39545),
      Je = Pe(43953),
      Xe = Pe(43423),
      le = Pe(43302),
      Ge = Pe(43903),
      Ve = Pe(39965),
      ye = Pe(43955);
    class Le extends ae.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Ce = {
      Mesh: Je.c,
      TransformNode: Ge.e,
      jU: ae.e,
      VertexBuffer: ae.g,
      BoundingInfo: oe.d,
      qd: we.qd,
      ArenaBuffer: Le,
      SubMesh: le.e,
      VertexData: Xe.c,
      MirroredGeometry: ye.e,
      meshFromArrays: ye.i,
      plainMeshFromArrays: ye.k
    };
    (0, Ve.g)(Ce);
    var We = Pe(39804);
    class Ye extends(Ze(Ue.i)) {
      constructor(ee, Me) {
        if (super(ee, Me), ee instanceof Be.StandardMaterial && Me.dirLightCount > 0) {
          const Me = ee,
            Pe = Me._blockDirtyMechanism;
          Me._blockDirtyMechanism = !0, ee.disableLighting = !0, Me._blockDirtyMechanism = Pe;
          const Be = (0, Oe.pb)(ee);
          Be && (Be.disableLighting = !0, (0, Oe.mb)(Be))
        }(0, We.g)(ee)
      }
      dispose(ee) {
        (0, We.i)(this._material), super.dispose(ee)
      }
    }

    function Te(ee, Me) {
      if (!(Me instanceof Be.StandardMaterial) || Me.specularTexture) return;
      const {
        r: Pe,
        g: fe,
        b: Ee
      } = Me.specularColor;
      0 === Pe && 0 === fe && 0 === Ee && (ee.SPECULARTERM = !1)
    }(0, Ue.e)({
      disableUnusedSpecularTerm: Te
    });
    var xe = Pe(39738),
      He = Pe(39981);
    const qe = new RegExp(`^#define ${ge.b}\\s*$`, "m");
    class ze extends(Ze(ge.f)) {
      constructor(ee, Me) {
        super(ee, Me), this.Jd = !1, Me.ditherOnlyWhileFading && (He.g.add(ee), this.prewarmDitherTwins(ee))
      }
      prewarmDitherTwins(ee) {
        const Me = new WeakSet;
        ee.onEffectCreatedObservable.add((Pe => {
          let {
            effect: Be,
            subMesh: fe
          } = Pe;
          if (this.featureState.prewarmingDither || Me.has(Be)) return;
          Me.add(Be);
          const Ee = null === fe || void 0 === fe ? void 0 : fe.getMesh();
          Ee && !qe.test(Be.defines) && ee.oW().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ee) || Me.delete(Be)
          }))
        }))
      }
      prewarmDither(ee) {
        if (this.Jd || ee.mG()) return !1;
        const Me = new le.e(0, 0, 0, 0, 0, ee, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ee, Me)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Me.effect
      }
      dispose(ee) {
        this.Jd = !0, super.dispose(ee)
      }
    }
    class pe extends(Ze(Ke.d)) {}
    const ce = new Map;

    function je(ee, Me) {
      ce.set(ee, Me)
    }
    je(Qe.c, Se), je(Fe.k, Ae), je(ge.f, ze), je(Ue.i, Ye), je(Ke.d, pe), (0, ke.c)({
      create: (ee, Me) => {
        const Pe = new Be.StandardMaterial(ee.name, Me);
        return (0, xe.l)(ee, Pe), Pe.detailMap._pluginDefineNames
      },
      write: (ee, Me, Pe) => {
        (0, xe.Q)(ee.mirror, Me, Pe)
      },
      addFeature: (ee, Me, Pe) => {
        const Be = ce.get(Me.feature);
        if (!Be) throw new Error(`${Me.feature.name} has no plugin class (registerPluginClass)`);
        new Be(ee.mirror, Me.state, ...Pe)
      },
      texture: (ee, Me, Pe) => {
        let {
          url: Be,
          noMipmap: fe,
          invertY: Ee,
          samplingMode: Qe,
          data: Fe,
          sets: ge
        } = Pe;
        if (!Fe) {
          const Pe = new Ne.d(Be, Me, fe, Ee, Qe);
          return Object.assign(Pe, ge), void(0, ie.A)(ee, Pe)
        }
        const Ue = {},
          Ke = new Promise(((ee, Me) => {
            Ue.onLoad = ee, Ue.onError = (ee, Pe) => {
              Me(new Error(`${Fe.context}: ${(null===Pe||void 0===Pe?void 0:Pe.message)||ee||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ke,
            bytes: de,
            label: me
          } = Fe,
          Oe = {
            noMipmap: fe,
            invertY: !1,
            samplingMode: Qe,
            ...Ue,
            mimeType: ke,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Re = new Ne.d(null, Me, Oe);
        xe.o.set(Re, Ke), Object.assign(Re, ge), Re.updateURL(Be, de);
        const ue = Re.getInternalTexture();
        ue && (ue.label = me), ee.uvSet = Re.coordinatesIndex, ee.matrix.set((0, xe.J)(Re)), (0, ie.A)(ee, Re)
      },
      cube: (ee, Me, Pe) => {
        let {
          rootUrl: Be,
          files: Ee,
          noMipmap: Qe,
          luminance: Fe
        } = Pe;
        const {
          samplingMode: ge
        } = ee.sampler, Ue = ge === (0, ie.t)(Qe) ? null : () => {
          (0, xe.F)(Ke, ge)
        }, Ke = new fe.d(Be, Me, null, Qe, Ee, Ue, null, (0, ie.r)(Fe));
        Ke.coordinatesMode = Ne.d.SKYBOX_MODE, (0, ie.A)(ee, Ke)
      },
      canvas: (ee, Me, Pe) => {
        let {
          width: Be,
          height: fe,
          mipmaps: Qe,
          samplingMode: Fe,
          hasAlpha: ge = !1,
          wrap: Ue = Ne.d.CLAMP_ADDRESSMODE
        } = Pe;
        const Ke = new Ee.d(Me, {
          width: Be,
          height: fe
        }, ee, Qe, Fe);
        Ke.hasAlpha = ge, Ke.wrapU = Ue, Ke.wrapV = Ue;
        const ke = (0, xe.w)(Ke);
        return (0, xe.x)(ke, Ke), ke
      }
    })
  },
  43955: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue,
      i: () => Ke,
      k: () => ke
    });
    var Be = Pe(43950),
      fe = Pe(43080),
      Ee = Pe(43307),
      Ne = Pe(43428),
      Qe = Pe(43953),
      Fe = Pe(43423),
      ge = Pe(39849);
    class Ue extends Ne.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ee, Me) => {
          this.releaseUnlessInstanced(Me)
        }, this.onLinked = null
      }
      link(ee) {
        var Me;
        (0, ge.m)(ee), this.model = ee, null === (Me = this.onLinked) || void 0 === Me || Me.call(this, ee)
      }
      relink() {
        this.release();
        const ee = [];
        for (const fe of Object.values(this._vertexBuffers))
          if (!fe.getIsInstanced()) {
            const {
              byteOffset: Me,
              byteStride: Pe,
              type: Be,
              normalized: Ee
            } = fe;
            ee.push({
              kind: fe.getKind(),
              data: fe.getData(),
              offset: Me,
              stride: Pe,
              components: fe.getSize(),
              glType: Be,
              isNormalized: Ee
            })
          } const Me = this._indices.length ? this._indices : null,
          {
            minimum: Pe,
            maximum: Be
          } = this.extend;
        this.link(new ge.f(ee, Me, this.getTotalVertices(), new Float64Array(Pe.GEe()), new Float64Array(Be.GEe())))
      }
      copy(ee) {
        if (!this.model) return super.copy(ee);
        const Me = new Ue(ee, this.oW()),
          Pe = this.VEe(void 0, !0);
        Pe && Me.setIndices(Pe);
        let Ne = !1;
        for (const Ee in this._vertexBuffers) {
          const ee = this._vertexBuffers[Ee],
            Pe = ee.getData();
          if (!Pe) continue;
          const Qe = ee.getSize(),
            {
              type: Fe,
              byteOffset: ge,
              byteStride: Ue,
              normalized: Ke
            } = ee;
          Ne ||= ee.isUpdatable();
          const ke = ee.getIsInstanced() ? (Pe instanceof Array ? 4 * Pe.length : Pe.byteLength) / Ue : this.getTotalVertices(),
            ie = (0, fe.r)(Pe, Qe, Fe, ge, Ue, ke, !0),
            de = {
              updatable: ee.isUpdatable(),
              stride: Qe,
              type: Fe,
              normalized: Ke,
              takeBufferOwnership: !0,
              instanced: ee.getIsInstanced()
            };
          Me.setVerticesBuffer(new Be.g(this.xd(), ie, Ee, de), ke)
        }
        return Me._updatable = Ne, Me._boundingInfo = new Ee.d(this.extend.minimum, this.extend.maximum), Me.relink(), Me
      }
      static mergeMeshes(ee, Me, Pe, Be, fe, Ee) {
        const Fe = ee[0].oW(),
          ge = new Qe.c(ee[0].name + "_merged", Fe),
          Ke = new Ue(Ne.b.RandomId(), Fe, void 0, !1, ge);
        try {
          if (!Qe.c.MergeMeshes(ee, Me, Pe, ge, fe, Ee)) return ge.dispose(), null
        } catch (ke) {
          throw ge.dispose(), ke
        }
        return Ke.relink(), ge
      }
      removeVerticesData(ee) {
        this.releaseUnlessInstanced(ee), super.removeVerticesData(ee)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ee) {
        var Me;
        ee && null !== (Me = this.getVertexBuffer(ee)) && void 0 !== Me && Me.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, ge.t)(this.model), this.model = null)
      }
    }

    function Ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qe.c(ee, Pe);
      const fe = (0, ge.k)(Me),
        {
          positions: Ee,
          normals: Ke,
          uvs: ke,
          indices: ie,
          named: de = {}
        } = Me,
        me = new Fe.c;
      me.positions = Ee, me.normals = null !== Ke && void 0 !== Ke ? Ke : null, me.uvs = null !== ke && void 0 !== ke ? ke : null, me.indices = ie;
      const Oe = new Ue(Ne.b.RandomId(), Pe, me, !1, Be);
      for (const {
          kind: Ne,
          components: Qe
        }
        of fe.vertexAttributes) Ne in de && Be.setVerticesData(Ne, de[Ne], !1, Qe);
      return Oe.link(fe), Be
    }

    function ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fe = new Qe.c(ee, Pe),
        {
          positions: Ee,
          normals: Ne,
          uvs: ge,
          indices: Ue
        } = Me;
      return Object.assign(new Fe.c, {
        positions: Ee,
        normals: Ne,
        uvs: ge,
        indices: Ue
      }).applyToMesh(fe, Be), fe
    }
  },
  41309: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be,
      d: () => Ne,
      e: () => Ee,
      h: () => fe,
      k: () => Qe,
      l: () => ge,
      p: () => Ue,
      r: () => Fe
    });
    const Be = 16,
      fe = 256,
      Ee = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Ne = 16,
      Qe = 256,
      Fe = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + Be,
        color2: 12 + 5 * Be,
        SO: 12 + 9 * Be,
        remap: 12 + 13 * Be
      },
      ge = 12 + 17 * Be,
      Ue = [Fe.colorCount, Fe.velocityCount, Fe.remapCount, Fe.ramp]
  },
  41304: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Oe,
      h: () => Ze
    });
    var Be = Pe(39582),
      fe = Pe(39545),
      Ee = Pe(39734),
      Ne = Pe(41309);
    class Qe {
      constructor(ee) {
        this.TK = ee, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Me = Math.max(1, ee);
        this.records = new Float32Array(Me * Ne.d), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Me).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ee) {
        const Me = this.TK;
        for (let Pe = 0; Pe < Me; Pe++) {
          const Pe = this.cursor;
          if (this.cursor = Pe + 1 === Me ? 0 : Pe + 1, this.deaths[Pe] <= ee) return Pe
        }
        return -1
      }
      written(ee, Me) {
        this.deaths[ee] = Me, ee >= this.highWater && (this.highWater = ee + 1), this.uploadFrom < 0 ? (this.uploadFrom = ee, this.uploadTo = ee + 1) : ee >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ee + 1) : this.wrapTo = Math.max(this.wrapTo, ee + 1)
      }
      shiftTimes(ee) {
        const Me = this.records,
          Pe = this.highWater * Ne.d;
        for (let Be = Ne.e.time; Be < Pe; Be += Ne.d) Me[Be] -= ee;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ee) {
        this.uploadFrom >= 0 && (ee(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ee(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ee) {
        let Me = 0;
        for (let Pe = 0; Pe < this.highWater; Pe++) this.deaths[Pe] > ee && Me++;
        return Me
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Fe = Pe(39666),
      ge = Pe(41314),
      Ue = Pe(41322),
      Ke = Pe(41330);
    class ke {
      constructor() {
        this.particleEmitterType = new Ue.c, this.texture = null, this.blendMode = Ke.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = fe.qd.Zero(), this.worldOffset = new fe.qd(0, 0, 0), this.color1 = new Fe.d(1, 1, 1, 1), this.color2 = new Fe.d(1, 1, 1, 1), this.colorDead = new Fe.d(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ee;
        return null !== (ee = ie(this).direction1) && void 0 !== ee ? ee : fe.qd.Zero()
      }
      set direction1(ee) {
        const Me = ie(this);
        Me.direction1 && (Me.direction1 = ee)
      }
      get direction2() {
        var ee;
        return null !== (ee = ie(this).direction2) && void 0 !== ee ? ee : fe.qd.Zero()
      }
      set direction2(ee) {
        const Me = ie(this);
        Me.direction2 && (Me.direction2 = ee)
      }
      get minEmitBox() {
        var ee;
        return null !== (ee = ie(this).minEmitBox) && void 0 !== ee ? ee : fe.qd.Zero()
      }
      set minEmitBox(ee) {
        const Me = ie(this);
        Me.minEmitBox && (Me.minEmitBox = ee)
      }
      get maxEmitBox() {
        var ee;
        return null !== (ee = ie(this).maxEmitBox) && void 0 !== ee ? ee : fe.qd.Zero()
      }
      set maxEmitBox(ee) {
        const Me = ie(this);
        Me.maxEmitBox && (Me.maxEmitBox = ee)
      }
      createBoxEmitter(ee, Me, Pe, Be) {
        const fe = new Ue.c;
        return this.particleEmitterType = fe, fe.direction1 = ee, fe.direction2 = Me, fe.minEmitBox = Pe, fe.maxEmitBox = Be, fe
      }
      addColorGradient(ee, Me, Pe) {
        return this.colorGradients ??= [], this.colorGradients.push(new ge.e(ee, Me, Pe)), this.colorGradients.sort(de), this
      }
      removeColorGradient(ee) {
        return me(this.colorGradients, ee), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ee, Me, Pe) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new ge.g(ee, Me, Pe)), this.velocityGradients.sort(de), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ee, Me, Pe) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new ge.g(ee, Me, Pe)), this.colorRemapGradients.sort(de), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ee, Me) {
        return this.rampGradients ??= [], this.rampGradients.push(new ge.f(ee, Me)), this.rampGradients.sort(de), this
      }
      removeRampGradient(ee) {
        return me(this.rampGradients, ee), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function ie(ee) {
      return ee.particleEmitterType
    }

    function de(ee, Me) {
      return ee.gradient < Me.gradient ? -1 : ee.gradient > Me.gradient ? 1 : 0
    }

    function me(ee, Me) {
      const Pe = ee ? ee.findIndex((ee => ee.gradient === Me)) : -1;
      Pe >= 0 && ee.splice(Pe, 1)
    }
    class Oe extends ke {
      constructor(ee, Me, Pe) {
        super(), this.name = ee, this.host = Pe, this.onDispose = Re, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = fe.qd.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Jd = !1, this.emitterMatrix = new fe.Matrix, this.inverseEmitterMatrix = new fe.Matrix, this.spawned = {
          position: new fe.qd,
          direction: new fe.qd
        }, this.ring = new Qe(Me)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ee) {
        var Me;
        null === (Me = this.emitterDisposed) || void 0 === Me || Me.remove(), this.emitterDisposed = null, this.emitterValue = ee, ee && Se(ee) && (this.emitterDisposed = ee.zW.add((() => {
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
        return !this.Jd && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ee;
        let Me = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Jd || (this.Jd = !0, null === (ee = this.emitterDisposed) || void 0 === ee || ee.remove(), this.emitterDisposed = null, Me && ((0, Ee.w)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ee) {
        const Me = this.emitter;
        return !!Me && !(Se(Me) && !Me.isEnabled()) && this.animate(ee)
      }
      animate(ee) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Me = this.updateSpeed * ee;
        let Pe;
        return this.manualEmitCount > -1 ? (Pe = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (Pe = this.emitRate * Me | 0, this.newPartsExcess += this.emitRate * Me - Pe), this.newPartsExcess > 1 && (Pe += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (Pe = 0), this.alive = this.liveUntil > this.time, this.time += Me, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), Pe > 0 && this.spawn(Pe), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Jd && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ee;
        return this.started = !1, null === (ee = this.onAnimationEnd) || void 0 === ee || ee.call(this), !!this.Jd || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ee, Me) {
        ee[Me] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ee[Me + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ee[Me + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      QPe(ee, Me) {
        this.emitterValue && Se(this.emitterValue) ? (this.shift[0] -= ee[0], this.shift[1] -= ee[1], this.shift[2] -= ee[2]) : this.worldOffset.set(-Me[0], -Me[1], -Me[2])
      }
      spawn(ee) {
        var Me, Pe;
        const Ee = this.emitterValue,
          Qe = Se(Ee) ? Ee.getWorldMatrix() : fe.Matrix.TranslationToRef(Ee.x, Ee.y, Ee.z, this.emitterMatrix);
        Qe.invertToRef(this.inverseEmitterMatrix);
        const {
          position: Fe,
          direction: ge
        } = this.spawned, Ue = this.spawned, Ke = this.ring, ke = this.liveUntil <= this.time;
        ke && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Ke.restart());
        const {
          records: ie,
          recordBits: de
        } = Ke, me = Ne.e, Oe = null === (Me = this.getColorGradients()) || void 0 === Me ? void 0 : Me[0], Re = Oe ? Oe.color1 : this.color1, ue = Oe ? null !== (Pe = Oe.color2) && void 0 !== Pe ? Pe : Oe.color1 : this.color2;
        for (let fe = 0; fe < ee; fe++) {
          const ee = Ke.freeSlot(this.time);
          if (ee < 0) break;
          const Me = (0, Be.RandomRange)(this.minLifeTime, this.maxLifeTime),
            Pe = (0, Be.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Qe, Fe, Ue, !1), this.particleEmitterType.startDirectionFunction(Qe, ge, Ue, !1, this.inverseEmitterMatrix), 0 === Pe ? ge.set(0, 0, 0) : ge.scaleInPlace(Pe);
          const Ee = (0, Be.RandomRange)(this.minSize, this.maxSize);
          ke && 0 === fe && (this.anchor[0] = Fe.x, this.anchor[1] = Fe.y, this.anchor[2] = Fe.z);
          const Oe = ee * Ne.d;
          ie[Oe + me.position] = Fe.x - this.anchor[0] - this.shift[0], ie[Oe + me.position + 1] = Fe.y - this.anchor[1] - this.shift[1], ie[Oe + me.position + 2] = Fe.z - this.anchor[2] - this.shift[2], ie[Oe + me.time] = this.time - this.epoch, ie[Oe + me.direction] = ge.x, ie[Oe + me.direction + 1] = ge.y, ie[Oe + me.direction + 2] = ge.z, ie[Oe + me.lifeTime] = Me, ie[Oe + me.size] = Ee, de[Oe + me.seed] = 4294967296 * Math.random() >>> 0;
          const Ze = Math.random();
          ie[Oe + me.colour] = Re.r + (ue.r - Re.r) * Ze, ie[Oe + me.colour + 1] = Re.g + (ue.g - Re.g) * Ze, ie[Oe + me.colour + 2] = Re.b + (ue.b - Re.b) * Ze, ie[Oe + me.colour + 3] = Re.a + (ue.a - Re.a) * Ze;
          const Se = this.time + Me;
          Se > this.liveUntil && (this.liveUntil = Se), Ke.written(ee, Se)
        }
      }
    }

    function Re() {}
    const ue = 5;

    function Ze(ee, Me) {
      const Pe = [];
      let Be = 0;
      for (const fe of ee) fe.isReady() || (Be++, Pe.length < ue && Pe.push(`${Me} particle system ${fe.name}`));
      return Be > Pe.length && Pe.push(`${Be-Pe.length} more ${Me} particle systems`), Pe
    }

    function Se(ee) {
      return void 0 !== ee.position
    }
  },
  55274: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Oe,
      g: () => Qe,
      h: () => Ne,
      j: () => ge
    });
    var Be = Pe(39666),
      fe = Pe(41314),
      Ee = Pe(41309);

    function Ne(ee, Me, Pe, Be) {
      const fe = Ee.r;
      Me.fill(0), ee.gravity.toArray(Me, fe.gravity), ee.colorDead.toArray(Me, fe.colorDead), Pe[fe.ramp] = ee.useRampGradients ? 1 : 0;
      const Ne = ee.getColorGradients(),
        Qe = ke(ee, Ne, "colour", Be);
      Pe[fe.colorCount] = Qe;
      for (let Ee = 0; Ee < Qe; Ee++) {
        var Fe;
        const ee = Ne[ie(Ne, Ee)];
        Me[fe.colorPositions + Ee] = ee.gradient, ee.color1.toArray(Me, fe.color1 + 4 * Ee), (null !== (Fe = ee.color2) && void 0 !== Fe ? Fe : ee.color1).toArray(Me, fe.color2 + 4 * Ee)
      }
      const ge = ee.getVelocityGradients(),
        Ue = ke(ee, ge, "SO", Be);
      Pe[fe.velocityCount] = Ue;
      for (let Ee = 0; Ee < Ue; Ee++) ue(Me, fe.SO + 4 * Ee, ge[ie(ge, Ee)]);
      const Ke = ee.useRampGradients ? ee.getColorRemapGradients() : null,
        de = ke(ee, Ke, "colour remap", Be);
      Pe[fe.remapCount] = de;
      for (let Ee = 0; Ee < de; Ee++) ue(Me, fe.remap + 4 * Ee, Ke[ie(Ke, Ee)])
    }

    function Qe() {
      return {
        key: [],
        texels: new Uint8Array(4 * Ee.h)
      }
    }
    const Fe = [];

    function ge(ee, Me) {
      return Ue(ee, Fe), !Re(Fe, Me.key) && (Me.key.length = 0, Me.key.push(...Fe), Me.key.length > 0 && function(ee, Me) {
        for (let Pe = 0; Pe < Ee.h; Pe++) fe.i.GetCurrentGradient(Pe / Ee.h, ee, ((ee, Me, Pe) => {
          Be.Color3.LerpToRef(ee.color, Me.color, Pe, Ke)
        })), Me[4 * Pe] = 255 * Ke.r, Me[4 * Pe + 1] = 255 * Ke.g, Me[4 * Pe + 2] = 255 * Ke.b, Me[4 * Pe + 3] = 255
      }(ee.getRampGradients(), Me.texels), !0)
    }

    function Ue(ee, Me) {
      Me.length = 0;
      const Pe = ee.useRampGradients ? ee.getRampGradients() : null;
      if (null !== Pe && void 0 !== Pe && Pe.length) {
        Me.push(Pe.length);
        for (const ee of Pe) Me.push(ee.gradient, ee.color.r, ee.color.g, ee.color.b)
      }
    }
    const Ke = new Be.Color3;

    function ke(ee, Me, Pe, Be) {
      return Me ? Me.length > Ee.b ? (Be(`particleStops:${Pe}`, `GPU particles use the first 2 and last ${Ee.b-2} of more than ${Ee.b} ${Pe} gradient stops (${ee.name})`), Ee.b) : Me.length : 0
    }

    function ie(ee, Me) {
      return Me < 2 || ee.length <= Ee.b ? Me : ee.length - Ee.b + Me
    }
    const de = new Float32Array(Ee.l),
      me = new Uint32Array(de.buffer);

    function Oe(ee, Me, Pe) {
      return Ne(ee, de, me, Pe), Me && Re(me, Me) ? null : me.slice()
    }

    function Re(ee, Me) {
      if (ee.length !== Me.length) return !1;
      for (let Pe = 0; Pe < ee.length; Pe++)
        if (ee[Pe] !== Me[Pe]) return !1;
      return !0
    }

    function ue(ee, Me, Pe) {
      var Be;
      ee[Me] = Pe.gradient, ee[Me + 1] = Pe.factor1, ee[Me + 2] = null !== (Be = Pe.factor2) && void 0 !== Be ? Be : Pe.factor1
    }
  },
  43944: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      const Be = Me * Me * 4,
        fe = ee[0].layers,
        Ee = fe * (ee.length - 1) + ee[ee.length - 1].layers,
        Ne = new Uint8Array(Ee * Be);
      ee.forEach(((Me, Pe) => {
        const Ee = Pe + 1 < ee.length ? Math.min(Me.layers, fe) : Me.layers;
        Ne.set(new Uint8Array(Me.pixels.buffer, Me.pixels.byteOffset, Ee * Be), Pe * fe * Be)
      }));
      const Qe = Math.max(1, Math.min(Ee, Pe || Ee));
      if (Qe === Ee) return [{
        pixels: Ne,
        layers: Ee
      }];
      const Fe = [];
      for (let ge = 0; ge < Ee; ge += Qe) {
        const ee = Math.min(Ee, ge + Qe);
        Fe.push({
          pixels: Ne.slice(ge * Be, ee * Be),
          layers: ee - ge
        })
      }
      return Fe
    }
    Pe.d(Me, {
      c: () => Be,
      f: () => Ee
    });
    const fe = new WeakMap;

    function Ee(ee, Me, Pe) {
      var Be, Ee;
      const Ne = null !== (Be = fe.get(ee)) && void 0 !== Be ? Be : new Map;
      fe.set(ee, Ne);
      const Qe = null !== (Ee = Ne.get(Me[0])) && void 0 !== Ee ? Ee : [];
      Ne.set(Me[0], Qe);
      const Fe = Qe.find((ee => ee.urls.length === Me.length && ee.urls.every(((ee, Pe) => ee === Me[Pe]))));
      if (Fe) return Fe.built;
      const ge = {
        urls: [...Me],
        built: Pe()
      };
      return Qe.push(ge), ge.built.catch((() => {
        Qe.splice(Qe.indexOf(ge), 1)
      })), ge.built
    }
  },
  41330: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      d: () => fe,
      h: () => Fe,
      j: () => Ke
    });
    var Be = Pe(39659);
    const fe = 0,
      Ee = 3,
      Ne = 4,
      Qe = new Map([
        [fe, Be.e.ALPHA_ONEONE],
        [1, Be.e.ALPHA_COMBINE],
        [2, Be.e.ALPHA_ADD],
        [Ee, Be.e.ALPHA_MULTIPLY],
        [-1, Be.e.ALPHA_SUBTRACT]
      ]);

    function Fe(ee) {
      var Me;
      return null !== (Me = Qe.get(ee)) && void 0 !== Me ? Me : ee
    }
    const ge = [Ee, 2],
      Ue = new Map;

    function Ke(ee) {
      if (ee === Ne) return ge;
      let Me = Ue.get(ee);
      return Me || (Me = [ee], Ue.set(ee, Me)), Me
    }
  },
  55265: (ee, Me, Pe) => {
    function Be() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Me = new Set;
      return (Pe, Be) => {
        Me.has(Pe) || (Me.add(Pe), console.warn(ee + Be))
      }
    }
    Pe.d(Me, {
      d: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);