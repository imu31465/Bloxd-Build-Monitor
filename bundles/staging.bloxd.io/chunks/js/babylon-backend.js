export const id = 0;
export const ids = [0];
export const modules = {
  66340: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      addBabylonLights: () => aM,
      createSceneParticleSystem: () => zM,
      default: () => PM
    });
    var TO = MO(66348),
      SO = (MO(43167), MO(45655), MO(43692), MO(66355)),
      HO = MO(43621),
      IO = MO(43627),
      uO = MO(66364),
      kO = MO(66372),
      aO = MO(44891),
      QO = (MO(45665), MO(66397)),
      LO = MO(66386),
      gO = MO(44813);
    const zO = new Map([
      [0, gO.d.ALPHA_ONEONE],
      [1, gO.d.ALPHA_COMBINE],
      [2, gO.d.ALPHA_ADD],
      [3, gO.d.ALPHA_MULTIPLY],
      [-1, gO.d.ALPHA_SUBTRACT]
    ]);

    function EO(OO) {
      var DO;
      return null !== (DO = zO.get(OO)) && void 0 !== DO ? DO : OO
    }
    const PO = [3, 2],
      xO = new Map;

    function XO(OO) {
      if (4 === OO) return PO;
      let DO = xO.get(OO);
      return DO || (DO = [OO], xO.set(OO, DO)), DO
    }
    var pO = MO(43051);
    const wO = 16,
      CO = 256,
      ZO = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      KO = 256,
      UO = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        Tx: 156,
        remap: 220
      },
      sO = [UO.colorCount, UO.velocityCount, UO.remapCount, UO.ramp],
      AO = "gpuParticles",
      RO = "gpuParticlesSummed",
      jO = UO,
      eO = OO => OO / 4,
      yO = (OO, DO, MO, TO) => Array.from({
        length: DO
      }, ((SO, HO) => `(${((OO,DO,MO)=>0===DO?`${OO} < 1`:DO===MO-1?`${OO} >= ${DO}`:`${OO} == ${DO}`)(OO,HO,DO)} ? ${MO(HO)} : ${TO})`)).join("\n\t\t+ "),
      iO = (OO, DO, MO) => `vec4 ${OO}(int i) {\n\treturn ${yO("i",MO,(OO=>`gpuParticleSystem[${DO+OO}]`),"vec4(0.0)")};\n}\n`,
      YO = `\n${iO("colorPositionsAt",eO(jO.colorPositions),4)}\n${iO("color1At",eO(jO.color1),wO)}\n${iO("color2At",eO(jO.color2),wO)}\n${iO("velocityAt",eO(jO.Tx),wO)}\n${iO("remapStopAt",eO(jO.remap),wO)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${yO("j",4,(OO=>`v[${OO}]`),"0.0")};\n}\n`,
      WO = (OO, DO, MO, TO) => OO ? `${MO}(${TO})` : `gpuParticleSystem[${DO} + ${TO}]`,
      fO = OO => `gpuParticleSystem[${OO>>2}].${"xyzw"[3&OO]}`,
      NO = OO => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${eO(jO.colorPositions)}\n#define COLOR1 ${eO(jO.color1)}\n#define COLOR2 ${eO(jO.color2)}\n#define VELOCITY ${eO(jO.Tx)}\n#define REMAP ${eO(jO.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${fO(jO.gravity)}, ${fO(jO.gravity+1)}, ${fO(jO.gravity+2)}); }\nint colorCount() { return int(${fO(jO.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${eO(jO.colorDead)}]; }\nint velocityCount() { return int(${fO(jO.velocityCount)}); }\nint remapCount() { return int(${fO(jO.remapCount)}); }\n${OO?YO:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${OO?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${WO(OO,"COLOR1","color1At","i")}, ${WO(OO,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${WO(OO,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${WO(OO,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${WO(OO,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${WO(OO,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${WO(OO,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${WO(OO,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${WO(OO,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      lO = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    pO.e.ShadersStore[`${AO}VertexShader`] = NO(!1), pO.e.ShadersStore[`${AO}PixelShader`] = lO, pO.e.ShadersStore[`${RO}VertexShader`] = NO(!0), pO.e.ShadersStore[`${RO}PixelShader`] = lO;
    const dO = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      qO = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var hO = MO(43201);
    class rO {
      constructor(OO) {
        this.capacity = OO, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const DO = Math.max(1, OO);
        this.records = new Float32Array(16 * DO), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(DO).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(OO) {
        const DO = this.capacity;
        for (let MO = 0; MO < DO; MO++) {
          const MO = this.cursor;
          if (this.cursor = MO + 1 === DO ? 0 : MO + 1, this.deaths[MO] <= OO) return MO
        }
        return -1
      }
      written(OO, DO) {
        this.deaths[OO] = DO, OO >= this.highWater && (this.highWater = OO + 1), this.uploadFrom < 0 ? (this.uploadFrom = OO, this.uploadTo = OO + 1) : OO >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, OO + 1) : this.wrapTo = Math.max(this.wrapTo, OO + 1)
      }
      shiftTimes(OO) {
        const DO = this.records,
          MO = 16 * this.highWater;
        for (let TO = ZO.time; TO < MO; TO += 16) DO[TO] -= OO;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(OO) {
        this.uploadFrom >= 0 && (OO(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && OO(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(OO) {
        let DO = 0;
        for (let MO = 0; MO < this.highWater; MO++) this.deaths[MO] > OO && DO++;
        return DO
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var cO = MO(66378),
      JO = MO(66392);
    class BO {
      constructor() {
        this.particleEmitterType = new JO.c, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = IO.k.Zero(), this.worldOffset = new IO.k(0, 0, 0), this.color1 = new HO.e(1, 1, 1, 1), this.color2 = new HO.e(1, 1, 1, 1), this.colorDead = new HO.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var OO;
        return null !== (OO = mO(this).direction1) && void 0 !== OO ? OO : IO.k.Zero()
      }
      set direction1(OO) {
        const DO = mO(this);
        DO.direction1 && (DO.direction1 = OO)
      }
      get direction2() {
        var OO;
        return null !== (OO = mO(this).direction2) && void 0 !== OO ? OO : IO.k.Zero()
      }
      set direction2(OO) {
        const DO = mO(this);
        DO.direction2 && (DO.direction2 = OO)
      }
      get minEmitBox() {
        var OO;
        return null !== (OO = mO(this).minEmitBox) && void 0 !== OO ? OO : IO.k.Zero()
      }
      set minEmitBox(OO) {
        const DO = mO(this);
        DO.minEmitBox && (DO.minEmitBox = OO)
      }
      get maxEmitBox() {
        var OO;
        return null !== (OO = mO(this).maxEmitBox) && void 0 !== OO ? OO : IO.k.Zero()
      }
      set maxEmitBox(OO) {
        const DO = mO(this);
        DO.maxEmitBox && (DO.maxEmitBox = OO)
      }
      createBoxEmitter(OO, DO, MO, TO) {
        const SO = new JO.c;
        return this.particleEmitterType = SO, SO.direction1 = OO, SO.direction2 = DO, SO.minEmitBox = MO, SO.maxEmitBox = TO, SO
      }
      addColorGradient(OO, DO, MO) {
        return this.colorGradients ??= [], this.colorGradients.push(new cO.d(OO, DO, MO)), this.colorGradients.sort(FO), this
      }
      removeColorGradient(OO) {
        return tO(this.colorGradients, OO), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(OO, DO, MO) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new cO.i(OO, DO, MO)), this.velocityGradients.sort(FO), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(OO, DO, MO) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new cO.i(OO, DO, MO)), this.colorRemapGradients.sort(FO), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(OO, DO) {
        return this.rampGradients ??= [], this.rampGradients.push(new cO.e(OO, DO)), this.rampGradients.sort(FO), this
      }
      removeRampGradient(OO) {
        return tO(this.rampGradients, OO), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function mO(OO) {
      return OO.particleEmitterType
    }

    function FO(OO, DO) {
      return OO.gradient < DO.gradient ? -1 : OO.gradient > DO.gradient ? 1 : 0
    }

    function tO(OO, DO) {
      const MO = OO ? OO.findIndex((OO => OO.gradient === DO)) : -1;
      MO >= 0 && OO.splice(MO, 1)
    }
    class oO extends BO {
      constructor(OO, DO, MO) {
        super(), this.name = OO, this.host = MO, this.onDispose = vO, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = IO.k.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Vg = !1, this.emitterMatrix = new IO.e, this.inverseEmitterMatrix = new IO.e, this.spawned = {
          position: new IO.k,
          direction: new IO.k
        }, this.ring = new rO(DO)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(OO) {
        var DO;
        null === (DO = this.emitterDisposed) || void 0 === DO || DO.remove(), this.emitterDisposed = null, this.emitterValue = OO, OO && VO(OO) && (this.emitterDisposed = OO.mG.add((() => {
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
        return !this.Vg && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var OO;
        let DO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Vg || (this.Vg = !0, null === (OO = this.emitterDisposed) || void 0 === OO || OO.remove(), this.emitterDisposed = null, DO && ((0, aO.r)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(OO) {
        const DO = this.emitter;
        return !!DO && !(VO(DO) && !DO.isEnabled()) && this.animate(OO)
      }
      animate(OO) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const DO = this.updateSpeed * OO;
        let MO;
        return this.manualEmitCount > -1 ? (MO = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (MO = this.emitRate * DO | 0, this.newPartsExcess += this.emitRate * DO - MO), this.newPartsExcess > 1 && (MO += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (MO = 0), this.alive = this.liveUntil > this.time, this.time += DO, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), MO > 0 && this.spawn(MO), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Vg && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var OO;
        return this.started = !1, null === (OO = this.onAnimationEnd) || void 0 === OO || OO.call(this), !!this.Vg || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(OO, DO) {
        OO[DO] = this.anchor[0] + this.shift[0] + this.worldOffset.x, OO[DO + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, OO[DO + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      sMO(OO, DO) {
        this.emitterValue && VO(this.emitterValue) ? (this.shift[0] -= OO[0], this.shift[1] -= OO[1], this.shift[2] -= OO[2]) : this.worldOffset.set(-DO[0], -DO[1], -DO[2])
      }
      spawn(OO) {
        var DO, MO;
        const TO = this.emitterValue,
          SO = VO(TO) ? TO.getWorldMatrix() : IO.e.TranslationToRef(TO.x, TO.y, TO.z, this.emitterMatrix);
        SO.invertToRef(this.inverseEmitterMatrix);
        const {
          position: HO,
          direction: uO
        } = this.spawned, kO = this.spawned, aO = this.ring, QO = this.liveUntil <= this.time;
        QO && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, aO.restart());
        const {
          records: LO,
          recordBits: gO
        } = aO, zO = ZO, EO = null === (DO = this.getColorGradients()) || void 0 === DO ? void 0 : DO[0], PO = EO ? EO.color1 : this.color1, xO = EO ? null !== (MO = EO.color2) && void 0 !== MO ? MO : EO.color1 : this.color2;
        for (let IO = 0; IO < OO; IO++) {
          const OO = aO.freeSlot(this.time);
          if (OO < 0) break;
          const DO = (0, hO.s)(this.minLifeTime, this.maxLifeTime),
            MO = (0, hO.s)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(SO, HO, kO, !1), this.particleEmitterType.startDirectionFunction(SO, uO, kO, !1, this.inverseEmitterMatrix), 0 === MO ? uO.set(0, 0, 0) : uO.scaleInPlace(MO);
          const TO = (0, hO.s)(this.minSize, this.maxSize);
          QO && 0 === IO && (this.anchor[0] = HO.x, this.anchor[1] = HO.y, this.anchor[2] = HO.z);
          const EO = 16 * OO;
          LO[EO + zO.position] = HO.x - this.anchor[0] - this.shift[0], LO[EO + zO.position + 1] = HO.y - this.anchor[1] - this.shift[1], LO[EO + zO.position + 2] = HO.z - this.anchor[2] - this.shift[2], LO[EO + zO.time] = this.time - this.epoch, LO[EO + zO.direction] = uO.x, LO[EO + zO.direction + 1] = uO.y, LO[EO + zO.direction + 2] = uO.z, LO[EO + zO.lifeTime] = DO, LO[EO + zO.size] = TO, gO[EO + zO.seed] = 4294967296 * Math.random() >>> 0;
          const XO = Math.random();
          LO[EO + zO.colour] = PO.r + (xO.r - PO.r) * XO, LO[EO + zO.colour + 1] = PO.g + (xO.g - PO.g) * XO, LO[EO + zO.colour + 2] = PO.b + (xO.b - PO.b) * XO, LO[EO + zO.colour + 3] = PO.a + (xO.a - PO.a) * XO;
          const pO = this.time + DO;
          pO > this.liveUntil && (this.liveUntil = pO), aO.written(OO, pO)
        }
      }
    }

    function vO() {}

    function VO(OO) {
      return void 0 !== OO.position
    }

    function bO(OO, DO, MO, TO) {
      const SO = UO;
      DO.fill(0), OO.gravity.toArray(DO, SO.gravity), OO.colorDead.toArray(DO, SO.colorDead), MO[SO.ramp] = OO.useRampGradients ? 1 : 0;
      const HO = OO.getColorGradients(),
        IO = MD(OO, HO, "colour", TO);
      MO[SO.colorCount] = IO;
      for (let gO = 0; gO < IO; gO++) {
        var uO;
        const OO = HO[TD(HO, gO)];
        DO[SO.colorPositions + gO] = OO.gradient, OO.color1.toArray(DO, SO.color1 + 4 * gO), (null !== (uO = OO.color2) && void 0 !== uO ? uO : OO.color1).toArray(DO, SO.color2 + 4 * gO)
      }
      const kO = OO.getVelocityGradients(),
        aO = MD(OO, kO, "Tx", TO);
      MO[SO.velocityCount] = aO;
      for (let gO = 0; gO < aO; gO++) ID(DO, SO.Tx + 4 * gO, kO[TD(kO, gO)]);
      const QO = OO.useRampGradients ? OO.getColorRemapGradients() : null,
        LO = MD(OO, QO, "colour remap", TO);
      MO[SO.remapCount] = LO;
      for (let gO = 0; gO < LO; gO++) ID(DO, SO.remap + 4 * gO, QO[TD(QO, gO)])
    }
    const GO = [];

    function nO(OO, DO) {
      return OD(OO, GO), !HD(GO, DO.key) && (DO.key.length = 0, DO.key.push(...GO), DO.key.length > 0 && function(OO, DO) {
        for (let MO = 0; MO < CO; MO++) cO.m.GetCurrentGradient(MO / CO, OO, ((OO, DO, MO) => {
          HO.d.LerpToRef(OO.color, DO.color, MO, DD)
        })), DO[4 * MO] = 255 * DD.r, DO[4 * MO + 1] = 255 * DD.g, DO[4 * MO + 2] = 255 * DD.b, DO[4 * MO + 3] = 255
      }(OO.getRampGradients(), DO.texels), !0)
    }

    function OD(OO, DO) {
      DO.length = 0;
      const MO = OO.useRampGradients ? OO.getRampGradients() : null;
      if (null !== MO && void 0 !== MO && MO.length) {
        DO.push(MO.length);
        for (const OO of MO) DO.push(OO.gradient, OO.color.r, OO.color.g, OO.color.b)
      }
    }
    const DD = new HO.d;

    function MD(OO, DO, MO, TO) {
      return DO ? DO.length > wO ? (TO(`particleStops:${MO}`, `GPU particles use the first 2 and last 14 of more than 16 ${MO} gradient stops (${OO.name})`), wO) : DO.length : 0
    }

    function TD(OO, DO) {
      return DO < 2 || OO.length <= wO ? DO : OO.length - wO + DO
    }
    const SD = new Float32Array(284);
    new Uint32Array(SD.buffer);

    function HD(OO, DO) {
      if (OO.length !== DO.length) return !1;
      for (let MO = 0; MO < OO.length; MO++)
        if (OO[MO] !== DO[MO]) return !1;
      return !0
    }

    function ID(OO, DO, MO) {
      var TO;
      OO[DO] = MO.gradient, OO[DO + 1] = MO.factor1, OO[DO + 2] = null !== (TO = MO.factor2) && void 0 !== TO ? TO : MO.factor1
    }
    class uD extends oO {
      constructor(OO, DO, MO, TO) {
        super(OO, DO, MO), this.renderer = MO, this.TO = TO, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (OO, DO) => {
          const {
            engine: MO
          } = this, TO = MO._gl;
          MO._bindTextureDirectly(TO.TEXTURE_2D, this.records, !0), MO._unpackFlipY(!1);
          const SO = this.ring.recordBits;
          for (let HO = OO; HO < DO;) {
            const OO = Math.floor(HO / KO),
              MO = Math.min(DO, (OO + 1) * KO);
            TO.texSubImage2D(TO.TEXTURE_2D, 0, HO % KO * 4, OO, 4 * (MO - HO), 1, TO.RGBA_INTEGER, TO.UNSIGNED_INT, SO, 16 * HO), HO = MO
          }
          MO._bindTextureDirectly(TO.TEXTURE_2D, null)
        }, this.id = OO;
        const SO = TO.Dp();
        this.engine = SO;
        const HO = Math.max(1, DO),
          IO = Math.min(HO, KO);
        this.records = SO.createRawTexture(null, 4 * IO, Math.ceil(HO / IO), QO.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, QO.b.TEXTURE_NEAREST_SAMPLINGMODE, null, QO.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.TO.getAnimationRatio() || 1;
        const DO = this.TO.getFrameId();
        if (DO === this.animatedFrame) return !1;
        const MO = super.animate(OO);
        return MO && (this.animatedFrame = DO, this.ring.takeUploads(this.uploadSlots)), MO
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(OO) {
        bO(this, this.uniforms, this.uniformBits, OO);
        for (const MO of sO) this.uniforms[MO] = this.uniformBits[MO];
        var DO;
        nO(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (DO = this.ramp) || void 0 === DO || DO.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = LO.d.CreateRGBATexture(this.rampTexels.texels, CO, 1, this.TO, !1, !1, QO.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var OO;
        this.records.dispose(), null === (OO = this.ramp) || void 0 === OO || OO.dispose(), this.ramp = null
      }
    }
    const kD = "the context was lost before the programs linked";
    class aD {
      constructor(OO, DO) {
        this.TO = OO, this.reportFailure = DO, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = AO, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const DO = new Set;
          return (MO, TO) => {
            DO.has(MO) || (DO.add(MO), console.warn(OO + TO))
          }
        }(), this.engine = OO.Dp(), this.whiteRamp = LO.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, OO, !1, !1, QO.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const MO = this.linkPair(AO),
          TO = null !== MO && MO !== kD ? this.linkPair(RO) : MO;
        null === TO && null !== MO ? (console.warn(`GPU particles link their fallback here: ${MO}`), this.reportFailure(MO, !0)) : null !== TO && this.fail(TO === kD ? kD : null !== MO && void 0 !== MO ? MO : TO)
      }
      vF(OO, DO) {
        const MO = KO * this.engine.getCaps().maxTextureSize;
        DO > MO && this.warnOnce(`capacity:${OO}`, `particle system ${OO} holds ${MO} particles, not ${DO}: its records texture's limit`);
        const TO = new uD(OO, Math.min(DO, MO), this, this.TO);
        return this.TO.addParticleSystem(TO), TO
      }
      canDraw(OO) {
        var DO, MO;
        if (this.failed || null === (DO = OO.texture) || void 0 === DO || null === (MO = DO.mirror) || void 0 === MO || !MO.isReady()) return !1;
        for (const TO of XO(OO.blendMode))
          if (!this.effectFor(TO).isReady()) return !1;
        return !0
      }
      disposeStopped(OO) {
        this.TO._toBeDisposed.push(OO)
      }
      remove(OO) {
        this.TO.removeParticleSystem(OO), OO.releaseGl()
      }
      render(OO) {
        var DO;
        if (!OO.isReady() || !OO.hasLiveParticles()) return 0;
        const {
          engine: MO,
          TO: TO,
          frame: SO
        } = this;
        OO.prepareDraw(this.warnOnce), OO.drawOffset(SO, 0), SO[3] = OO.drawTime();
        const HO = OO.ring.drawStart(),
          IO = OO.ring.drawCount(),
          uO = null !== (DO = OO.ramp) && void 0 !== DO ? DO : this.whiteRamp;
        MO.setState(!1);
        for (const kO of XO(OO.blendMode)) {
          const DO = this.effectFor(kO);
          MO.enableEffect(DO), DO.setTexture("gpuParticleTexture", OO.texture.mirror), DO.setTexture("gpuParticleRampTexture", uO), DO._bindTexture("gpuParticleRecords", OO.records), DO.setMatrix("gpuParticleView", TO.getViewMatrix()), DO.setMatrix("gpuParticleProjection", TO.getProjectionMatrix()), DO.setFloatArray4("gpuParticleSystem", OO.uniforms), DO.setFloat4("gpuParticleFrame", SO[0], SO[1], SO[2], SO[3]), DO.setFloat2("gpuParticleRange", HO, IO), DO.setFloat("gpuParticleRamp", OO.uniforms[UO.ramp]), MO.bindBuffers(this.vertexBuffers, null, DO), MO.setAlphaMode(EO(kO)), MO.drawArraysType(QO.b.MATERIAL_TriangleStripDrawMode, 0, 4, IO), DO._bindTexture("gpuParticleRecords", null)
        }
        return MO.setAlphaMode(QO.b.ALPHA_DISABLE), IO
      }
      linkPair(OO) {
        this.shader = OO, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(OO, ""), this.multiplyEffect = this.createEffect(OO, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(OO) {
        const DO = OO.getPipelineContext(),
          MO = this.gl();
        MO && null === this.pairFailure && (!DO || DO.isParallelCompiled && !DO.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : DO.isParallelCompiled && DO.program && (MO.getProgramParameter(DO.program, MO.LINK_STATUS) || this.programFailed(function(OO, DO, MO) {
          if (OO.isContextLost()) return kD;
          for (const [TO, SO] of [
              ["VERTEX SHADER", DO.vertexShader],
              ["FRAGMENT SHADER", DO.fragmentShader]
            ]) {
            const DO = SO && !OO.getShaderParameter(SO, OO.COMPILE_STATUS) ? OO.getShaderInfoLog(SO) : null;
            if (DO) return `${TO} ${DO}`
          }
          return OO.getProgramInfoLog(MO) || "a program did not link"
        }(MO, DO, DO.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(OO) {
        return 3 === OO ? this.multiplyEffect : this.effect
      }
      createEffect(OO, DO) {
        return this.engine.createEffect(OO, [], dO, qO, DO, void 0, void 0, ((DO, MO) => {
          var TO;
          OO === this.shader && this.programFailed(null !== (TO = this.gl()) && void 0 !== TO && TO.isContextLost() ? kD : function(OO) {
            const DO = OO.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(DO) ? "a program failed, its log not in this browser's stack" : DO.replace(/^Error: /, "")
          }(MO))
        }))
      }
      programFailed(OO) {
        this.linkingPair ? this.pairFailure ??= OO : this.fail(OO)
      }
      fail(OO) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${OO}`), this.reportFailure(OO, !1);
          for (const OO of this.TO.kU.slice()) OO instanceof uD && OO.disposeOnStop && OO.dispose()
        }
      }
    }
    var QD = MO(43017);
    class LD extends QD.d {
      createEffect() {
        const OO = super.createEffect(...arguments);
        return zD(OO), gD.has(OO) || (gD.add(OO), OO.onCompileObservable.add((() => {
          zD(OO)
        }))), OO
      }
    }
    const gD = new WeakSet;

    function zD(OO) {
      OO._vertexSourceCodeBeforeMigration = "", OO._fragmentSourceCodeBeforeMigration = ""
    }
    var ED = MO(43449),
      PD = MO(44733),
      xD = MO(43141),
      XD = MO(43390),
      pD = MO(43382),
      wD = MO(43310),
      CD = MO(45713),
      ZD = MO(45071),
      KD = MO(66399),
      UD = MO(66401),
      sD = MO(66409),
      AD = MO(43336),
      RD = MO(45033),
      jD = MO(45029),
      eD = MO(43556);
    new Uint8Array(0), new Uint8Array(0);
    const yD = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function iD(OO) {
      if (OO.visibility < 1 || !OO.isVisible || !OO.isEnabled() || OO.metadata[yD] || !OO.isReady()) return !0;
      const DO = OO.IU;
      if (!DO || 0 === DO.length) return !0;
      for (let MO = 0; MO < DO.length; MO++) {
        const TO = DO[MO],
          SO = TO.WMO();
        if (!SO || !SO.isReadyForSubMesh(OO, TO, !1)) return !0
      }
      return !1
    }
    class YD {
      constructor(OO, DO) {
        this.yg = OO, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, DO.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      AL(OO) {
        var DO;
        const MO = this.armed;
        if (this.armed = !1, this.vis = null, !MO) return !1;
        this.culled = 0;
        const {
          yg: TO
        } = this, SO = null === (DO = TO.kR) || void 0 === DO ? void 0 : DO.visibility;
        if (!SO || !OO || TO.YL.yR) return !1;
        if (!(TO.qL.NMO[0] >= 4)) return !1;
        const HO = OO.getProjectionMatrix().m;
        if (0 !== HO[15]) return !1;
        const IO = TO.YE,
          uO = OO.globalPosition,
          kO = this.eye;
        return kO[0] = uO.x + IO[0], kO[1] = uO.y + IO[1], kO[2] = uO.z + IO[2], !!SO.eyeClear(kO[0], kO[1], kO[2], OO.minZ, HO, TO.qL) && (this.vis = SO, this.passable.clear(), this.count = 0, !0)
      }
      see(OO, DO) {
        const MO = this.count++;
        if (MO === this.cellSlots.length) {
          const OO = new Int32Array(2 * MO);
          OO.set(this.cellSlots), this.cellSlots = OO
        }
        this.cellSlots[MO] = DO, this.meshes[MO] = OO
      }
      seeThrough(OO) {
        this.passable.add(OO)
      }
      finish(OO, DO) {
        const {
          vis: MO,
          eye: TO,
          meshes: SO,
          count: HO,
          cellSlots: IO
        } = this, {
          qL: uO
        } = this.yg, [kO, aO] = uO.NMO, QO = null !== MO && MO.update(TO[0], TO[1], TO[2], uO.sL, kO, aO, this.passable);
        let LO = 0;
        for (let gO = 0; gO < HO; gO++) {
          const TO = SO[gO];
          if (QO) {
            const OO = 3 * IO[gO];
            if (OO >= 0 && !MO.isDrawn(DO[OO], DO[OO + 1], DO[OO + 2])) {
              LO++;
              continue
            }
          }
          AD.h.prototype.push.call(OO, TO)
        }
        SO.fill(null, 0, HO), this.count = 0, this.vis = null, this.culled = LO
      }
    }
    const WD = [0, 2, 4, 1, 3, 5, 0, 2],
      fD = [1, 0, 3, 2, 5, 4];
    for (let xM = 6; xM < WD.length; xM++)
      if (WD[xM] !== WD[xM - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const ND = WD.length + 1;
    (() => {
      const OO = [];
      for (let DO = 0; DO < 6; DO++) OO[WD[DO]] = DO
    })();

    function lD(OO, DO) {
      return .0625 + .015625 * OO * OO / DO
    }

    function dD(OO, DO, MO, TO, SO) {
      const HO = ND;
      return function(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO) {
        return (IO <= OO - aO ? 0 : 1) | (IO >= DO + aO ? 0 : 2) | (uO <= MO - aO ? 0 : 4) | (uO >= TO + aO ? 0 : 8) | (kO <= SO - aO ? 0 : 16) | (kO >= HO + aO ? 0 : 32)
      }(OO[HO], OO[HO + 1], OO[HO + 2], OO[HO + 3], OO[HO + 4], OO[HO + 5], DO, MO, TO, SO)
    }(() => {
      const OO = [];
      for (let DO = 0; DO < WD.length; DO++) {
        let MO = 0;
        for (let TO = DO + 1; TO <= WD.length; TO++) {
          const SO = 1 << WD[TO - 1];
          if (MO & SO) break;
          MO |= SO, OO.push({
            start: DO,
            end: TO,
            XO: MO
          })
        }
      }
    })();
    let qD = 0;

    function hD(OO, DO, MO) {
      let TO = -1,
        SO = 0;
      for (let HO = 0; HO < 6; HO++) {
        const MO = OO[HO],
          IO = OO[HO + 1];
        IO > MO && DO & 1 << fD[HO] && (TO < 0 && (TO = MO), SO = IO)
      }
      return TO < 0 ? (MO[0] = 0, MO[1] = 0, 0) : (MO[0] = TO, MO[1] = SO - TO, SO - TO)
    }
    class rD {
      constructor(OO, DO) {
        this.UL = OO, this.engine = DO, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(OO, DO) {
        if (!DO) return;
        const MO = DO.getProjectionMatrix().m,
          TO = 0 === qD && 0 === MO[15],
          SO = DO.globalPosition,
          {
            engine: HO
          } = this,
          IO = TO ? function(OO, DO, MO) {
            return Math.min(Math.abs(OO[0] * DO), Math.abs(OO[5] * MO)) / 2
          }(MO, HO.getRenderWidth(), HO.getRenderHeight()) : 0;
        SO.x === this.eyeX && SO.y === this.eyeY && SO.z === this.eyeZ && IO === this.focalPx && TO === this.culling || (this.epoch++, this.eyeX = SO.x, this.eyeY = SO.y, this.eyeZ = SO.z, this.focalPx = IO, this.culling = TO);
        const {
          epoch: uO,
          range: kO
        } = this, aO = this.UL / 2, QO = aO * Math.sqrt(3), LO = OO.data, gO = OO.length;
        let zO = 0;
        for (let PO = 0; PO < gO; PO++) {
          const OO = LO[PO],
            DO = OO._noaFaceGroups;
          if (DO && (OO._noaFaceEpoch !== uO || OO._noaFaceMaterial !== OO.material)) {
            OO._noaFaceEpoch = uO, OO._noaFaceMaterial = OO.material;
            const MO = OO.IU,
              HO = MO && 1 === MO.length ? MO[0] : null;
            let LO = -1;
            if (TO && HO && ((EO = OO.material) && EO.backFaceCulling && (0 === EO.transparencyMode || 1 === EO.transparencyMode))) {
              const MO = OO.position,
                TO = SO.x - MO.x,
                HO = SO.y - MO.y,
                uO = SO.z - MO.z,
                kO = TO - aO,
                gO = HO - aO,
                zO = uO - aO;
              LO = dD(DO, TO, HO, uO, lD(Math.sqrt(kO * kO + gO * gO + zO * zO) + QO, IO))
            }
            if (HO && LO !== OO._noaFaceMask) {
              OO._noaFaceMask = LO;
              let MO = 0,
                TO = DO[6]; - 1 !== LO && (TO = hD(DO, LO, kO), MO = kO[0]), OO._noaFaceCount = TO, HO.indexStart = 6 * MO, HO.indexCount = 6 * TO, HO.setBoundingInfo(OO.YG())
            }
          }
          DO && 0 === OO._noaFaceCount || (LO[zO++] = OO)
        }
        var EO;
        OO.length = zO
      }
    }
    var cD = MO(45044),
      JD = MO(43531),
      BD = MO(66412),
      mD = MO(43539),
      FD = MO(43467);
    let tD = 1;
    const oD = new WeakSet;

    function vD() {
      return tD
    }

    function VD() {
      tD = tD >= 1073741823 ? 1 : tD + 1
    }

    function bD(OO) {
      const DO = OO.metadata;
      if (!DO || !0 !== DO[jD.f]) return;
      const MO = DO[jD.i],
        TO = null === MO || void 0 === MO ? void 0 : MO._noaStamps;
      if (!MO || !TO) return;
      const SO = MO.entries.indexOf(OO);
      SO >= 0 && (TO[SO] = 0)
    }

    function GD(OO) {
      const DO = OO.IU;
      for (let MO = 0; MO < DO.length; MO++) {
        const OO = DO[MO].WMO();
        if (OO && !OO.isFrozen) return !1
      }
      for (let MO = 0; MO < DO.length; MO++) {
        const OO = DO[MO].WMO();
        OO && oD.add(OO)
      }
      return !0
    }
    let nD = !1;
    const OM = new WeakSet;

    function DM(OO, DO) {
      const MO = OO[DO];
      if ("function" !== typeof MO) throw new Error(`terrainDrawState: Babylon has no ${DO} to hook`);
      return MO
    }

    function MM(OO, DO, MO, TO, SO) {
      const HO = MO.qL.sL,
        IO = new Map;
      let uO = 0;
      const kO = new YD(MO, OO),
        aO = new rD(HO, OO.Dp());
      ! function(OO) {
        if (OM.has(OO) || (OM.add(OO), OO.onContextLostObservable.add(VD), OO.wMO.add(VD)), nD) return;
        nD = !0;
        const DO = BD.c.prototype,
          MO = DM(DO, "_markSubMeshesAsDirty");
        Object.assign(DO, {
          _markSubMeshesAsDirty(OO) {
            MO.call(this, OO), bD(this)
          }
        });
        const TO = DM(FD.d.prototype, "_syncParentEnabledState");
        Object.assign(FD.d.prototype, {
          _syncParentEnabledState() {
            TO.call(this), bD(this)
          }
        });
        const SO = DM(mD.e.prototype, "resetDrawCache");
        mD.e.prototype.resetDrawCache = function(OO, DO) {
          SO.call(this, OO, DO), bD(this.getMesh())
        };
        const HO = JD.e.prototype,
          IO = DM(HO, "markDirty");
        HO.markDirty = function(OO) {
          IO.call(this, OO), oD.has(this) && VD()
        };
        const uO = DM(HO, "_markAllSubMeshesAsDirty");
        Object.assign(HO, {
          _markAllSubMeshesAsDirty(OO) {
            uO.call(this, OO), oD.has(this) && VD()
          }
        })
      }(OO.Dp());
      let QO = new Float64Array(384),
        LO = new Int32Array(64),
        gO = new Uint8Array(64),
        zO = new Float64Array(64),
        EO = new Int32Array(192),
        PO = 0;
      const xO = [],
        XO = new Float64Array(24),
        pO = () => {
          const OO = xO.pop();
          return void 0 !== OO ? (LO[OO] = 0, OO) : (PO === LO.length && (QO = TM(QO, new Float64Array(2 * QO.length)), LO = TM(LO, new Int32Array(2 * LO.length)), gO = TM(gO, new Uint8Array(2 * gO.length)), zO = TM(zO, new Float64Array(2 * zO.length)), EO = TM(EO, new Int32Array(2 * EO.length))), PO++)
        },
        wO = OO => {
          const DO = 6 * OO._noaSlot,
            MO = OO.BMO[0],
            TO = OO.BMO[1];
          QO[DO] = MO.x, QO[DO + 1] = MO.y, QO[DO + 2] = MO.z, QO[DO + 3] = TO.x, QO[DO + 4] = TO.y, QO[DO + 5] = TO.z
        },
        CO = (OO, DO, MO) => {
          if (!MO) return kO.see(OO, -1), !1;
          const TO = iD(OO);
          return TO && kO.seeThrough(zO[DO]), kO.see(OO, DO), !TO
        };
      let ZO = -1;
      return OO.getActiveMeshCandidates = () => {
        const MO = OO.frustumPlanes,
          TO = DO._selectionContent;
        TO.reset(), (MO => {
          const TO = OO.frustumPlanes;
          uO = uO + 1 | 0 || 1;
          const SO = DO.blocks,
            HO = kO.AL(OO.activeCamera),
            IO = HO && !0;
          if (IO) {
            const DO = OO.Dp().currentRenderPassId;
            DO !== ZO && (ZO = DO, VD())
          }
          const aO = vD(),
            zO = IO && !1;
          SO.length > 0 && function(OO, DO) {
            for (let MO = 0; MO < 6; MO++) {
              const TO = OO[MO],
                SO = TO.normal;
              DO[4 * MO] = SO.x, DO[4 * MO + 1] = SO.y, DO[4 * MO + 2] = SO.z, DO[4 * MO + 3] = TO.d
            }
          }(TO, XO);
          const PO = QO,
            xO = LO,
            pO = gO;
          for (let OO = 0; OO < SO.length; OO++) {
            const DO = SO[OO];
            if (!eD.c.IsInFrustum(DO.BMO, TO)) continue;
            const QO = DO.entries;
            {
              const OO = DO._noaSlots,
                TO = DO._noaStamps,
                SO = DO._noaTerrain;
              for (let DO = 0; DO < QO.length; DO++) {
                const LO = OO[DO];
                if (xO[LO] !== uO && (xO[LO] = uO, pO[LO] = SM(PO, 6 * LO, XO) ? 1 : 0), 0 === pO[LO]) continue;
                const gO = QO[DO];
                if (IO && TO[DO] === aO) zO && 1 === SO[DO] && iD(gO) && 0, kO.see(gO, 1 === SO[DO] ? LO : -1);
                else if (IO) {
                  TO[DO] = aO;
                  const OO = !0 === gO.metadata[cD.e];
                  SO[DO] = OO ? 1 : 0;
                  const MO = CO(gO, LO, OO);
                  !OO || MO && GD(gO) || (TO[DO] = 0)
                } else HO ? CO(gO, LO, !0 === gO.metadata[cD.e]) : AD.h.prototype.push.call(MO, gO)
              }
              continue
            }
          }
          HO && kO.finish(MO, EO)
        })(TO), aO.apply(TO, OO.activeCamera);
        const HO = DO.JMO;
        for (let OO = 0; OO < HO.length; OO++) {
          const DO = HO[OO];
          DO.isEnabled() && AD.h.prototype.push.call(TO, DO)
        }
        return SO(TO, MO), TO
      }, {
        FMO: () => kO.culled,
        KMO: (OO, DO) => {
          const SO = Math.floor(DO[0] / HO),
            uO = Math.floor(DO[1] / HO),
            kO = Math.floor(DO[2] / HO),
            aO = `${SO}|${uO}|${kO}`;
          let QO = IO.get(aO);
          if (!QO) {
            const OO = [0, 0, 0];
            MO.tMO([SO * HO - 1, uO * HO - 1, kO * HO - 1], null, OO), QO = Object.assign(TO(OO, HO + 2), {
              oMO: aO,
              vMO: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: pO()
            }), wO(QO), zO[QO._noaSlot] = (0, RD.i)(SO, uO, kO), EO[3 * QO._noaSlot] = SO, EO[3 * QO._noaSlot + 1] = uO, EO[3 * QO._noaSlot + 2] = kO, IO.set(aO, QO)
          }
          QO.vMO++, OO.metadata[jD.j] = QO
        },
        VMO: OO => {
          const DO = OO.metadata[jD.j];
          DO && (DO.vMO--, DO.vMO <= 0 && (IO.delete(DO.oMO), xO.push(DO._noaSlot)), OO.metadata[jD.j] = null)
        },
        cMO: (OO, DO) => {
          const MO = OO,
            TO = DO.metadata[jD.j];
          (MO._noaSlots ??= []).push(TO._noaSlot), (MO._noaStamps ??= []).push(0), (MO._noaTerrain ??= []).push(0), MO.entries.push(DO)
        },
        removeEntry: (OO, DO) => {
          const MO = OO,
            TO = MO.entries,
            SO = TO.indexOf(DO);
          if (SO < 0) return;
          const HO = MO._noaSlots,
            IO = MO._noaStamps,
            uO = MO._noaTerrain,
            kO = TO.length - 1;
          TO[SO] = TO[kO], HO[SO] = HO[kO], IO[SO] = IO[kO], uO[SO] = uO[kO], TO.pop(), HO.pop(), IO.pop(), uO.pop()
        },
        sMO: OO => {
          for (const DO of IO.values()) {
            DO.gMO.GMO(OO), DO.LMO.GMO(OO);
            for (const MO of DO.BMO) MO.GMO(OO);
            wO(DO)
          }
        }
      }
    }

    function TM(OO, DO) {
      return DO.set(OO), DO
    }

    function SM(OO, DO, MO) {
      const TO = OO[DO],
        SO = OO[DO + 1],
        HO = OO[DO + 2],
        IO = OO[DO + 3],
        uO = OO[DO + 4],
        kO = OO[DO + 5];
      for (let aO = 0; aO < 24; aO += 4) {
        const OO = MO[aO],
          DO = MO[aO + 1],
          QO = MO[aO + 2];
        if (!(OO * (OO >= 0 ? IO : TO) + DO * (DO >= 0 ? uO : SO) + QO * (QO >= 0 ? kO : HO) + MO[aO + 3] >= 0)) return !1
      }
      return !0
    }

    function HM(OO, DO) {
      const MO = OO.yL,
        TO = OO.metadata[jD.r] * Math.max(Math.abs(MO.x), Math.abs(MO.y), Math.abs(MO.z)),
        SO = OO.position;
      for (let HO = 0; HO < 6; HO++) {
        const OO = DO[HO],
          MO = OO.normal;
        if (MO.x * SO.x + MO.y * SO.y + MO.z * SO.z + OO.d <= -TO) return !1
      }
      return !0
    }
    class IM {
      constructor(OO, DO) {
        var MO = OO.TO;
        MO.Yq(new sD.d(MO));
        var TO = new KD.b(kO);
        MO.DTO = TO, TO.blocks = [];
        var SO, HO = {},
          uO = [];
        this.textPlanes = uO, this.FMO = () => SO.FMO(), this.sMO = OO => {
          QO(TO, OO), SO.sMO(OO)
        }, this.KMO = (DO, MO, IO) => {
          if (!DO.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!DO.metadata[jD.i] && !DO.metadata[jD.c]) {
            if (!MO) {
              var kO = TO.JMO;
              if (DO.metadata[jD.p] && !DO.parent) {
                kO = uO;
                var QO = DO.YG().STO;
                DO.metadata[jD.r] = QO.center.length() + QO.radius, DO.FW = !0
              }
              return kO.push(DO), DO.metadata[jD.b] = kO, void(DO.metadata[jD.c] = !0)
            }
            var gO = Math.floor(IO[0] / aO),
              zO = Math.floor(IO[1] / aO),
              EO = Math.floor(IO[2] / aO),
              PO = gO + "|" + zO + "|" + EO,
              xO = HO[PO];
            if (!xO) {
              var XO = [gO * aO, zO * aO, EO * aO],
                pO = [0, 0, 0];
              OO.yg.tMO(XO, null, pO), xO = LO(pO, aO), TO.blocks.push(xO), HO[PO] = xO, xO.oMO = PO
            }
            SO.KMO(DO, IO), SO.cMO(xO, DO), xO.vMO = (xO.vMO || 0) + 1, DO.metadata[jD.i] = xO, DO.metadata[jD.f] = !0, DO.FW = !0
          }
        }, this.VMO = OO => {
          if (OO.metadata) {
            OO.metadata[jD.c] && ((0, RD.n)(OO.metadata[jD.b], OO), OO.metadata[jD.c] = !1), OO.metadata[jD.b] === uO && (OO.FW = !1), OO.metadata[jD.b] = void 0, OO.metadata[jD.r] = void 0;
            var DO = OO.metadata[jD.i];
            DO && DO.entries && (OO.metadata[jD.f] && SO.removeEntry(DO, OO), DO.vMO--, DO.vMO <= 0 && (delete HO[DO.oMO], (0, RD.n)(TO.blocks, DO))), SO.VMO(OO), OO.metadata[jD.i] = null, OO.metadata[jD.f] = !1
          }
        }, this.MTO = function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (OO.metadata[jD.i]) {
            if (OO.metadata[jD.f] === DO) return;
            var MO = OO.metadata[jD.i];
            MO && MO.entries && (DO ? SO.cMO(MO, OO) : SO.removeEntry(MO, OO)), OO.metadata[jD.f] = DO
          } else {
            if (OO.metadata[jD.c] === DO) return;
            var HO = OO.metadata[jD.b] || TO.JMO;
            DO ? HO.push(OO) : (0, RD.n)(HO, OO), OO.metadata[jD.c] = DO
          }
        };
        var kO = () => {},
          aO = DO * OO.yg.qL.sL,
          QO = (OO, DO) => {
            OO.blocks.forEach((OO => {
              OO.gMO.GMO(DO), OO.LMO.GMO(DO), OO.BMO.forEach((OO => OO.GMO(DO))), OO.blocks && QO(OO, DO)
            }))
          },
          LO = (OO, DO) => {
            var MO = new IO.k(OO[0], OO[1], OO[2]),
              TO = new IO.k(OO[0] + DO, OO[1] + DO, OO[2] + DO);
            return new UD.c(MO, TO, void 0, void 0, void 0, kO)
          };
        SO = MM(MO, TO, OO.yg, LO, ((OO, DO) => {
          for (var MO = 0; MO < uO.length; MO++) {
            var TO = uO[MO];
            TO.isEnabled(!1) && (HM(TO, DO) && AD.h.prototype.push.call(OO, TO))
          }
        }))
      }
    }

    function uM(OO) {
      const {
        holderPosition: DO,
        holderRotation: MO,
        xG: TO,
        fov: SO,
        near: HO,
        far: IO
      } = OO.model.QG, uO = OO.QTO;
      uO.position.EMO(DO[0], DO[1], DO[2]), uO.rotation.EMO(MO[0], MO[1], MO[2]);
      const kO = OO.camera;
      kO.position.EMO(TO[0], TO[1], TO[2]), kO.fov = SO, kO.minZ = HO, kO.maxZ = IO
    }

    function kM(OO) {
      const DO = OO.Dp(),
        MO = DO,
        TO = MO._gl;
      if (!TO || MO.PU < 2 || DO.YF || TO.getParameter(TO.DEPTH_BITS) < 24) return !1;
      const SO = OO._renderingManager,
        HO = SO.getRenderingGroup(-1),
        IO = SO.getRenderingGroup(0),
        uO = XD.e.prototype.render;
      return HO.render = function(OO, DO, MO, TO, SO, HO, kO, aO, QO) {
        (OO || IO._empty) && uO.call(this, OO, DO, MO, TO, SO, HO, kO, aO, QO)
      }, IO.render = function(OO, MO, SO, IO) {
        let kO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          aO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          LO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          gO = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          zO = arguments.length > 8 ? arguments[8] : void 0;
        OO ? uO.call(this, OO, MO, SO, IO, kO, aO, LO, gO, zO) : (DO.setAlphaMode(QO.b.ALPHA_DISABLE), uO.call(this, null, !1, !1, IO, kO, aO, LO, !1), HO._empty || (TO.depthRange(1, 1), uO.call(HO, null, MO, SO, IO, kO, aO, LO, gO, zO), TO.depthRange(0, 1)), uO.call(this, null, MO, SO, IO, !1, !1, !1, gO, zO))
      }, !0
    }

    function aM(OO, DO) {
      return [DO, ZD.e].map(((DO, MO) => {
        const TO = new SO.b("light", IO.k.FromArray(DO), OO);
        return TO.diffuse = HO.d.FromArray([1, 1, 1]), TO.specular = HO.d.FromArray([1, 1, 1]), TO.intensity = ZD.d[MO], TO
      }))
    }
    class QM extends kO.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(OO) {
        var DO;
        this.heldTexture = OO, this.particleTexture = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.mirror) && void 0 !== DO ? DO : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        OO && (this.particleTexture = null, (0, aO.r)(this.heldTexture), this.heldTexture = null), super.dispose(OO, DO, MO)
      }
    }

    function LM(OO, DO, MO, TO) {
      return DO && !DO.failed ? DO.vF(MO, TO) : new QM(MO, TO, OO)
    }
    const gM = new WeakMap;

    function zM(OO, DO, MO) {
      var TO;
      let SO = null !== (TO = gM.get(OO)) && void 0 !== TO ? TO : null;
      return !SO && OO.Dp().PU >= 2 && (SO = new aD(OO, (DO => {
        console.error(`Particle programs failed in scene ${OO.uid}: ${DO}`)
      })), gM.set(OO, SO)), LM(OO, SO, DO, MO)
    }
    const EM = TO.d.Zero();
    const PM = {
      XTO: function(OO, DO) {
        return new LD(OO, DO.iW, {
          preserveDrawingBuffer: DO.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      PTO: function(OO, DO) {
        ! function(OO, DO, MO) {
          const TO = new wD.e(OO.engine);
          OO.TO = TO, TO.detachControl(), TO.autoClear = !1, pD.c.MIN_RENDERINGGROUPS = -1;
          for (let HO = pD.c.MIN_RENDERINGGROUPS; HO <= 1; HO++) TO.setRenderingOrder(HO, XD.e.PainterSortCompare, XD.e.PainterSortCompare, XD.e.PainterSortCompare);
          TO.setRenderingAutoClearDepthStencil(0, !1), xD.e.Enabled = !1, OO.uTO = new IM(OO, Math.round(DO.kTO)), OO.QTO = new PD.d("camHolder", TO), OO.camera = new ED.c("camera", new IO.k(0, 0, 0), TO), OO.camera.parent = OO.QTO, uM(OO), (0, ZD.f)(OO, ((OO, DO, MO) => (0, CD.i)(DO, MO, OO.TO))), TO.clearColor = HO.e.FromArray(DO.clearColor), TO.ambientColor = HO.d.FromArray(DO.ambientColor);
          const SO = MO(TO, DO.zTO);
          TO.onNewLightAddedObservable.add((OO => {
            SO.some((DO => DO === OO)) || console.error(`Light "${OO.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), TO.skipPointerMovePicking = !0
        }(OO, DO, aM), kM(OO.TO)
      },
      aTO: uM,
      setBabylonFog: function(OO, DO, MO, TO) {
        const SO = OO.TO;
        SO.fogMode = 3, SO.fogStart = DO, SO.fogEnd = MO, SO.fogColor.set(TO[0], TO[1], TO[2])
      },
      pTO: function(OO, DO, MO) {
        return OO.engine.PU >= 2 && !OO.wTO && (OO.wTO = new aD(OO.TO, OO.CTO)), LM(OO.TO, OO.wTO, DO, MO)
      },
      UTO: function(OO, DO) {
        OO.TO.kU.forEach((MO => {
          if (MO instanceof uD) return void MO.sMO(DO, OO.yg.YE);
          const TO = MO;
          if (TO.emitter.getConnectedParticleSystems)
            for (const OO of TO._particles) OO.position.set(OO.position.x - DO[0], OO.position.y - DO[1], OO.position.z - DO[2]);
          else {
            if (!TO.worldOffset) throw new Error("Particle system has no world offset");
            TO.worldOffset.x = -OO.yg.YE[0], TO.worldOffset.y = -OO.yg.YE[1], TO.worldOffset.z = -OO.yg.YE[2]
          }
        }))
      },
      linesFromArrays: function(OO, DO, MO) {
        const TO = new uO.d(DO, OO.TO, null, void 0, void 0, !1);
        return (0, CD.f)(DO, MO, OO.TO, TO), TO
      },
      qMO: bD,
      ZTO: function(OO, DO) {
        return EM.origin.lF(DO.origin), EM.direction.lF(DO.direction), EM.length = DO.length, EM.epsilon = DO.epsilon, EM.ZTO(OO, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);