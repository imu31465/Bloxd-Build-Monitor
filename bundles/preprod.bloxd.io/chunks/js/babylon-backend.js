export const id = 0;
export const ids = [0];
export const modules = {
  66175: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      addBabylonLights: () => pF,
      createSceneParticleSystem: () => eF,
      default: () => hF
    });
    var kD = FD(66184),
      sD = (FD(43263), FD(45672), FD(43745), FD(66196)),
      UD = FD(43680),
      xD = FD(43682),
      dD = FD(66205),
      uD = FD(66209),
      pD = FD(44947),
      zD = (FD(45686), FD(66228)),
      jD = FD(66216),
      tD = FD(44888);
    const eD = new Map([
      [0, tD.b.ALPHA_ONEONE],
      [1, tD.b.ALPHA_COMBINE],
      [2, tD.b.ALPHA_ADD],
      [3, tD.b.ALPHA_MULTIPLY],
      [-1, tD.b.ALPHA_SUBTRACT]
    ]);

    function yD(DD) {
      var JD;
      return null !== (JD = eD.get(DD)) && void 0 !== JD ? JD : DD
    }
    const hD = [3, 2],
      rD = new Map;

    function GD(DD) {
      if (4 === DD) return hD;
      let JD = rD.get(DD);
      return JD || (JD = [DD], rD.set(DD, JD)), JD
    }
    var BD = FD(43135);
    const LD = 16,
      SD = 256,
      fD = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      nD = 256,
      qD = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        Tr: 156,
        remap: 220
      },
      ID = [qD.colorCount, qD.velocityCount, qD.remapCount, qD.ramp],
      cD = "gpuParticles",
      CD = "gpuParticlesSummed",
      ZD = qD,
      VD = DD => DD / 4,
      bD = (DD, JD, FD, kD) => Array.from({
        length: JD
      }, ((sD, UD) => `(${((DD,JD,FD)=>0===JD?`${DD} < 1`:JD===FD-1?`${DD} >= ${JD}`:`${DD} == ${JD}`)(DD,UD,JD)} ? ${FD(UD)} : ${kD})`)).join("\n\t\t+ "),
      TD = (DD, JD, FD) => `vec4 ${DD}(int i) {\n\treturn ${bD("i",FD,(DD=>`gpuParticleSystem[${JD+DD}]`),"vec4(0.0)")};\n}\n`,
      iD = `\n${TD("colorPositionsAt",VD(ZD.colorPositions),4)}\n${TD("color1At",VD(ZD.color1),LD)}\n${TD("color2At",VD(ZD.color2),LD)}\n${TD("velocityAt",VD(ZD.Tr),LD)}\n${TD("remapStopAt",VD(ZD.remap),LD)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${bD("j",4,(DD=>`v[${DD}]`),"0.0")};\n}\n`,
      mD = (DD, JD, FD, kD) => DD ? `${FD}(${kD})` : `gpuParticleSystem[${JD} + ${kD}]`,
      KD = DD => `gpuParticleSystem[${DD>>2}].${"xyzw"[3&DD]}`,
      ED = DD => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${VD(ZD.colorPositions)}\n#define COLOR1 ${VD(ZD.color1)}\n#define COLOR2 ${VD(ZD.color2)}\n#define VELOCITY ${VD(ZD.Tr)}\n#define REMAP ${VD(ZD.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${KD(ZD.gravity)}, ${KD(ZD.gravity+1)}, ${KD(ZD.gravity+2)}); }\nint colorCount() { return int(${KD(ZD.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${VD(ZD.colorDead)}]; }\nint velocityCount() { return int(${KD(ZD.velocityCount)}); }\nint remapCount() { return int(${KD(ZD.remapCount)}); }\n${DD?iD:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${DD?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${mD(DD,"COLOR1","color1At","i")}, ${mD(DD,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${mD(DD,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${mD(DD,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${mD(DD,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${mD(DD,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${mD(DD,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${mD(DD,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${mD(DD,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      YD = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    BD.b.ShadersStore[`${cD}VertexShader`] = ED(!1), BD.b.ShadersStore[`${cD}PixelShader`] = YD, BD.b.ShadersStore[`${CD}VertexShader`] = ED(!0), BD.b.ShadersStore[`${CD}PixelShader`] = YD;
    const MD = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      ND = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var aD = FD(43292);
    class RD {
      constructor(DD) {
        this.capacity = DD, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const JD = Math.max(1, DD);
        this.records = new Float32Array(16 * JD), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(JD).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(DD) {
        const JD = this.capacity;
        for (let FD = 0; FD < JD; FD++) {
          const FD = this.cursor;
          if (this.cursor = FD + 1 === JD ? 0 : FD + 1, this.deaths[FD] <= DD) return FD
        }
        return -1
      }
      written(DD, JD) {
        this.deaths[DD] = JD, DD >= this.highWater && (this.highWater = DD + 1), this.uploadFrom < 0 ? (this.uploadFrom = DD, this.uploadTo = DD + 1) : DD >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, DD + 1) : this.wrapTo = Math.max(this.wrapTo, DD + 1)
      }
      shiftTimes(DD) {
        const JD = this.records,
          FD = 16 * this.highWater;
        for (let kD = fD.time; kD < FD; kD += 16) JD[kD] -= DD;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(DD) {
        this.uploadFrom >= 0 && (DD(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && DD(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(DD) {
        let JD = 0;
        for (let FD = 0; FD < this.highWater; FD++) this.deaths[FD] > DD && JD++;
        return JD
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var HD = FD(66214),
      oD = FD(66225);
    class gD {
      constructor() {
        this.particleEmitterType = new oD.b, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = xD.g.Zero(), this.worldOffset = new xD.g(0, 0, 0), this.color1 = new UD.f(1, 1, 1, 1), this.color2 = new UD.f(1, 1, 1, 1), this.colorDead = new UD.f(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var DD;
        return null !== (DD = vD(this).direction1) && void 0 !== DD ? DD : xD.g.Zero()
      }
      set direction1(DD) {
        const JD = vD(this);
        JD.direction1 && (JD.direction1 = DD)
      }
      get direction2() {
        var DD;
        return null !== (DD = vD(this).direction2) && void 0 !== DD ? DD : xD.g.Zero()
      }
      set direction2(DD) {
        const JD = vD(this);
        JD.direction2 && (JD.direction2 = DD)
      }
      get minEmitBox() {
        var DD;
        return null !== (DD = vD(this).minEmitBox) && void 0 !== DD ? DD : xD.g.Zero()
      }
      set minEmitBox(DD) {
        const JD = vD(this);
        JD.minEmitBox && (JD.minEmitBox = DD)
      }
      get maxEmitBox() {
        var DD;
        return null !== (DD = vD(this).maxEmitBox) && void 0 !== DD ? DD : xD.g.Zero()
      }
      set maxEmitBox(DD) {
        const JD = vD(this);
        JD.maxEmitBox && (JD.maxEmitBox = DD)
      }
      createBoxEmitter(DD, JD, FD, kD) {
        const sD = new oD.b;
        return this.particleEmitterType = sD, sD.direction1 = DD, sD.direction2 = JD, sD.minEmitBox = FD, sD.maxEmitBox = kD, sD
      }
      addColorGradient(DD, JD, FD) {
        return this.colorGradients ??= [], this.colorGradients.push(new HD.d(DD, JD, FD)), this.colorGradients.sort(PD), this
      }
      removeColorGradient(DD) {
        return lD(this.colorGradients, DD), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(DD, JD, FD) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new HD.k(DD, JD, FD)), this.velocityGradients.sort(PD), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(DD, JD, FD) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new HD.k(DD, JD, FD)), this.colorRemapGradients.sort(PD), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(DD, JD) {
        return this.rampGradients ??= [], this.rampGradients.push(new HD.h(DD, JD)), this.rampGradients.sort(PD), this
      }
      removeRampGradient(DD) {
        return lD(this.rampGradients, DD), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function vD(DD) {
      return DD.particleEmitterType
    }

    function PD(DD, JD) {
      return DD.gradient < JD.gradient ? -1 : DD.gradient > JD.gradient ? 1 : 0
    }

    function lD(DD, JD) {
      const FD = DD ? DD.findIndex((DD => DD.gradient === JD)) : -1;
      FD >= 0 && DD.splice(FD, 1)
    }
    class OD extends gD {
      constructor(DD, JD, FD) {
        super(), this.name = DD, this.host = FD, this.onDispose = QD, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = xD.g.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.ue = !1, this.emitterMatrix = new xD.d, this.inverseEmitterMatrix = new xD.d, this.spawned = {
          position: new xD.g,
          direction: new xD.g
        }, this.ring = new RD(JD)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(DD) {
        var JD;
        null === (JD = this.emitterDisposed) || void 0 === JD || JD.remove(), this.emitterDisposed = null, this.emitterValue = DD, DD && XD(DD) && (this.emitterDisposed = DD.J9.add((() => {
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
        return !this.ue && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var DD;
        let JD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.ue || (this.ue = !0, null === (DD = this.emitterDisposed) || void 0 === DD || DD.remove(), this.emitterDisposed = null, JD && ((0, pD.u)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(DD) {
        const JD = this.emitter;
        return !!JD && !(XD(JD) && !JD.isEnabled()) && this.animate(DD)
      }
      animate(DD) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const JD = this.updateSpeed * DD;
        let FD;
        return this.manualEmitCount > -1 ? (FD = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (FD = this.emitRate * JD | 0, this.newPartsExcess += this.emitRate * JD - FD), this.newPartsExcess > 1 && (FD += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (FD = 0), this.alive = this.liveUntil > this.time, this.time += JD, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), FD > 0 && this.spawn(FD), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.ue && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var DD;
        return this.started = !1, null === (DD = this.onAnimationEnd) || void 0 === DD || DD.call(this), !!this.ue || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(DD, JD) {
        DD[JD] = this.anchor[0] + this.shift[0] + this.worldOffset.x, DD[JD + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, DD[JD + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      bFD(DD, JD) {
        this.emitterValue && XD(this.emitterValue) ? (this.shift[0] -= DD[0], this.shift[1] -= DD[1], this.shift[2] -= DD[2]) : this.worldOffset.set(-JD[0], -JD[1], -JD[2])
      }
      spawn(DD) {
        var JD, FD;
        const kD = this.emitterValue,
          sD = XD(kD) ? kD.getWorldMatrix() : xD.d.TranslationToRef(kD.x, kD.y, kD.z, this.emitterMatrix);
        sD.invertToRef(this.inverseEmitterMatrix);
        const {
          position: UD,
          direction: dD
        } = this.spawned, uD = this.spawned, pD = this.ring, zD = this.liveUntil <= this.time;
        zD && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, pD.restart());
        const {
          records: jD,
          recordBits: tD
        } = pD, eD = fD, yD = null === (JD = this.getColorGradients()) || void 0 === JD ? void 0 : JD[0], hD = yD ? yD.color1 : this.color1, rD = yD ? null !== (FD = yD.color2) && void 0 !== FD ? FD : yD.color1 : this.color2;
        for (let xD = 0; xD < DD; xD++) {
          const DD = pD.freeSlot(this.time);
          if (DD < 0) break;
          const JD = (0, aD.p)(this.minLifeTime, this.maxLifeTime),
            FD = (0, aD.p)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(sD, UD, uD, !1), this.particleEmitterType.startDirectionFunction(sD, dD, uD, !1, this.inverseEmitterMatrix), 0 === FD ? dD.set(0, 0, 0) : dD.scaleInPlace(FD);
          const kD = (0, aD.p)(this.minSize, this.maxSize);
          zD && 0 === xD && (this.anchor[0] = UD.x, this.anchor[1] = UD.y, this.anchor[2] = UD.z);
          const yD = 16 * DD;
          jD[yD + eD.position] = UD.x - this.anchor[0] - this.shift[0], jD[yD + eD.position + 1] = UD.y - this.anchor[1] - this.shift[1], jD[yD + eD.position + 2] = UD.z - this.anchor[2] - this.shift[2], jD[yD + eD.time] = this.time - this.epoch, jD[yD + eD.direction] = dD.x, jD[yD + eD.direction + 1] = dD.y, jD[yD + eD.direction + 2] = dD.z, jD[yD + eD.lifeTime] = JD, jD[yD + eD.size] = kD, tD[yD + eD.seed] = 4294967296 * Math.random() >>> 0;
          const GD = Math.random();
          jD[yD + eD.colour] = hD.r + (rD.r - hD.r) * GD, jD[yD + eD.colour + 1] = hD.g + (rD.g - hD.g) * GD, jD[yD + eD.colour + 2] = hD.b + (rD.b - hD.b) * GD, jD[yD + eD.colour + 3] = hD.a + (rD.a - hD.a) * GD;
          const BD = this.time + JD;
          BD > this.liveUntil && (this.liveUntil = BD), pD.written(DD, BD)
        }
      }
    }

    function QD() {}

    function XD(DD) {
      return void 0 !== DD.position
    }

    function wD(DD, JD, FD, kD) {
      const sD = qD;
      JD.fill(0), DD.gravity.toArray(JD, sD.gravity), DD.colorDead.toArray(JD, sD.colorDead), FD[sD.ramp] = DD.useRampGradients ? 1 : 0;
      const UD = DD.getColorGradients(),
        xD = FJ(DD, UD, "colour", kD);
      FD[sD.colorCount] = xD;
      for (let tD = 0; tD < xD; tD++) {
        var dD;
        const DD = UD[kJ(UD, tD)];
        JD[sD.colorPositions + tD] = DD.gradient, DD.color1.toArray(JD, sD.color1 + 4 * tD), (null !== (dD = DD.color2) && void 0 !== dD ? dD : DD.color1).toArray(JD, sD.color2 + 4 * tD)
      }
      const uD = DD.getVelocityGradients(),
        pD = FJ(DD, uD, "Tr", kD);
      FD[sD.velocityCount] = pD;
      for (let tD = 0; tD < pD; tD++) xJ(JD, sD.Tr + 4 * tD, uD[kJ(uD, tD)]);
      const zD = DD.useRampGradients ? DD.getColorRemapGradients() : null,
        jD = FJ(DD, zD, "colour remap", kD);
      FD[sD.remapCount] = jD;
      for (let tD = 0; tD < jD; tD++) xJ(JD, sD.remap + 4 * tD, zD[kJ(zD, tD)])
    }
    const WD = [];

    function AD(DD, JD) {
      return DJ(DD, WD), !UJ(WD, JD.key) && (JD.key.length = 0, JD.key.push(...WD), JD.key.length > 0 && function(DD, JD) {
        for (let FD = 0; FD < SD; FD++) HD.o.GetCurrentGradient(FD / SD, DD, ((DD, JD, FD) => {
          UD.d.LerpToRef(DD.color, JD.color, FD, JJ)
        })), JD[4 * FD] = 255 * JJ.r, JD[4 * FD + 1] = 255 * JJ.g, JD[4 * FD + 2] = 255 * JJ.b, JD[4 * FD + 3] = 255
      }(DD.getRampGradients(), JD.texels), !0)
    }

    function DJ(DD, JD) {
      JD.length = 0;
      const FD = DD.useRampGradients ? DD.getRampGradients() : null;
      if (null !== FD && void 0 !== FD && FD.length) {
        JD.push(FD.length);
        for (const DD of FD) JD.push(DD.gradient, DD.color.r, DD.color.g, DD.color.b)
      }
    }
    const JJ = new UD.d;

    function FJ(DD, JD, FD, kD) {
      return JD ? JD.length > LD ? (kD(`particleStops:${FD}`, `GPU particles use the first 2 and last 14 of more than 16 ${FD} gradient stops (${DD.name})`), LD) : JD.length : 0
    }

    function kJ(DD, JD) {
      return JD < 2 || DD.length <= LD ? JD : DD.length - LD + JD
    }
    const sJ = new Float32Array(284);
    new Uint32Array(sJ.buffer);

    function UJ(DD, JD) {
      if (DD.length !== JD.length) return !1;
      for (let FD = 0; FD < DD.length; FD++)
        if (DD[FD] !== JD[FD]) return !1;
      return !0
    }

    function xJ(DD, JD, FD) {
      var kD;
      DD[JD] = FD.gradient, DD[JD + 1] = FD.factor1, DD[JD + 2] = null !== (kD = FD.factor2) && void 0 !== kD ? kD : FD.factor1
    }
    class dJ extends OD {
      constructor(DD, JD, FD, kD) {
        super(DD, JD, FD), this.renderer = FD, this.OF = kD, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (DD, JD) => {
          const {
            engine: FD
          } = this, kD = FD._gl;
          FD._bindTextureDirectly(kD.TEXTURE_2D, this.records, !0), FD._unpackFlipY(!1);
          const sD = this.ring.recordBits;
          for (let UD = DD; UD < JD;) {
            const DD = Math.floor(UD / nD),
              FD = Math.min(JD, (DD + 1) * nD);
            kD.texSubImage2D(kD.TEXTURE_2D, 0, UD % nD * 4, DD, 4 * (FD - UD), 1, kD.RGBA_INTEGER, kD.UNSIGNED_INT, sD, 16 * UD), UD = FD
          }
          FD._bindTextureDirectly(kD.TEXTURE_2D, null)
        }, this.id = DD;
        const sD = kD.vG();
        this.engine = sD;
        const UD = Math.max(1, JD),
          xD = Math.min(UD, nD);
        this.records = sD.createRawTexture(null, 4 * xD, Math.ceil(UD / xD), zD.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, zD.d.TEXTURE_NEAREST_SAMPLINGMODE, null, zD.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.OF.getAnimationRatio() || 1;
        const JD = this.OF.getFrameId();
        if (JD === this.animatedFrame) return !1;
        const FD = super.animate(DD);
        return FD && (this.animatedFrame = JD, this.ring.takeUploads(this.uploadSlots)), FD
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(DD) {
        wD(this, this.uniforms, this.uniformBits, DD);
        for (const FD of ID) this.uniforms[FD] = this.uniformBits[FD];
        var JD;
        AD(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (JD = this.ramp) || void 0 === JD || JD.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = jD.d.CreateRGBATexture(this.rampTexels.texels, SD, 1, this.OF, !1, !1, zD.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var DD;
        this.records.dispose(), null === (DD = this.ramp) || void 0 === DD || DD.dispose(), this.ramp = null
      }
    }
    const uJ = "the context was lost before the programs linked";
    class pJ {
      constructor(DD, JD) {
        this.OF = DD, this.reportFailure = JD, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = cD, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const JD = new Set;
          return (FD, kD) => {
            JD.has(FD) || (JD.add(FD), console.warn(DD + kD))
          }
        }(), this.engine = DD.vG(), this.whiteRamp = jD.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, DD, !1, !1, zD.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const FD = this.linkPair(cD),
          kD = null !== FD && FD !== uJ ? this.linkPair(CD) : FD;
        null === kD && null !== FD ? (console.warn(`GPU particles link their fallback here: ${FD}`), this.reportFailure(FD, !0)) : null !== kD && this.fail(kD === uJ ? uJ : null !== FD && void 0 !== FD ? FD : kD)
      }
      LO(DD, JD) {
        const FD = nD * this.engine.getCaps().maxTextureSize;
        JD > FD && this.warnOnce(`capacity:${DD}`, `particle system ${DD} holds ${FD} particles, not ${JD}: its records texture's limit`);
        const kD = new dJ(DD, Math.min(JD, FD), this, this.OF);
        return this.OF.addParticleSystem(kD), kD
      }
      canDraw(DD) {
        var JD, FD;
        if (this.failed || null === (JD = DD.texture) || void 0 === JD || null === (FD = JD.mirror) || void 0 === FD || !FD.isReady()) return !1;
        for (const kD of GD(DD.blendMode))
          if (!this.effectFor(kD).isReady()) return !1;
        return !0
      }
      disposeStopped(DD) {
        this.OF._toBeDisposed.push(DD)
      }
      remove(DD) {
        this.OF.removeParticleSystem(DD), DD.releaseGl()
      }
      render(DD) {
        var JD;
        if (!DD.isReady() || !DD.hasLiveParticles()) return 0;
        const {
          engine: FD,
          OF: kD,
          frame: sD
        } = this;
        DD.prepareDraw(this.warnOnce), DD.drawOffset(sD, 0), sD[3] = DD.drawTime();
        const UD = DD.ring.drawStart(),
          xD = DD.ring.drawCount(),
          dD = null !== (JD = DD.ramp) && void 0 !== JD ? JD : this.whiteRamp;
        FD.setState(!1);
        for (const uD of GD(DD.blendMode)) {
          const JD = this.effectFor(uD);
          FD.enableEffect(JD), JD.setTexture("gpuParticleTexture", DD.texture.mirror), JD.setTexture("gpuParticleRampTexture", dD), JD._bindTexture("gpuParticleRecords", DD.records), JD.setMatrix("gpuParticleView", kD.getViewMatrix()), JD.setMatrix("gpuParticleProjection", kD.getProjectionMatrix()), JD.setFloatArray4("gpuParticleSystem", DD.uniforms), JD.setFloat4("gpuParticleFrame", sD[0], sD[1], sD[2], sD[3]), JD.setFloat2("gpuParticleRange", UD, xD), JD.setFloat("gpuParticleRamp", DD.uniforms[qD.ramp]), FD.bindBuffers(this.vertexBuffers, null, JD), FD.setAlphaMode(yD(uD)), FD.drawArraysType(zD.d.MATERIAL_TriangleStripDrawMode, 0, 4, xD), JD._bindTexture("gpuParticleRecords", null)
        }
        return FD.setAlphaMode(zD.d.ALPHA_DISABLE), xD
      }
      linkPair(DD) {
        this.shader = DD, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(DD, ""), this.multiplyEffect = this.createEffect(DD, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(DD) {
        const JD = DD.getPipelineContext(),
          FD = this.gl();
        FD && null === this.pairFailure && (!JD || JD.isParallelCompiled && !JD.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : JD.isParallelCompiled && JD.program && (FD.getProgramParameter(JD.program, FD.LINK_STATUS) || this.programFailed(function(DD, JD, FD) {
          if (DD.isContextLost()) return uJ;
          for (const [kD, sD] of [
              ["VERTEX SHADER", JD.vertexShader],
              ["FRAGMENT SHADER", JD.fragmentShader]
            ]) {
            const JD = sD && !DD.getShaderParameter(sD, DD.COMPILE_STATUS) ? DD.getShaderInfoLog(sD) : null;
            if (JD) return `${kD} ${JD}`
          }
          return DD.getProgramInfoLog(FD) || "a program did not link"
        }(FD, JD, JD.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(DD) {
        return 3 === DD ? this.multiplyEffect : this.effect
      }
      createEffect(DD, JD) {
        return this.engine.createEffect(DD, [], MD, ND, JD, void 0, void 0, ((JD, FD) => {
          var kD;
          DD === this.shader && this.programFailed(null !== (kD = this.gl()) && void 0 !== kD && kD.isContextLost() ? uJ : function(DD) {
            const JD = DD.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(JD) ? "a program failed, its log not in this browser's stack" : JD.replace(/^Error: /, "")
          }(FD))
        }))
      }
      programFailed(DD) {
        this.linkingPair ? this.pairFailure ??= DD : this.fail(DD)
      }
      fail(DD) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${DD}`), this.reportFailure(DD, !1);
          for (const DD of this.OF.VZ.slice()) DD instanceof dJ && DD.disposeOnStop && DD.dispose()
        }
      }
    }
    var zJ = FD(43101);
    class jJ extends zJ.d {
      createEffect() {
        const DD = super.createEffect(...arguments);
        return eJ(DD), tJ.has(DD) || (tJ.add(DD), DD.onCompileObservable.add((() => {
          eJ(DD)
        }))), DD
      }
    }
    const tJ = new WeakSet;

    function eJ(DD) {
      DD._vertexSourceCodeBeforeMigration = "", DD._fragmentSourceCodeBeforeMigration = ""
    }
    var yJ = FD(43510),
      hJ = FD(44820),
      rJ = FD(43246),
      GJ = FD(43455),
      BJ = FD(43453),
      LJ = FD(43382),
      SJ = FD(45741),
      fJ = FD(45110),
      nJ = FD(66232),
      qJ = FD(66235),
      IJ = FD(66241),
      cJ = FD(43410),
      CJ = FD(45081),
      ZJ = FD(45076),
      VJ = FD(43614);
    new Uint8Array(0), new Uint8Array(0);
    const bJ = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function TJ(DD) {
      if (DD.visibility < 1 || !DD.isVisible || !DD.isEnabled() || DD.metadata[bJ] || !DD.isReady()) return !0;
      const JD = DD.eZ;
      if (!JD || 0 === JD.length) return !0;
      for (let FD = 0; FD < JD.length; FD++) {
        const kD = JD[FD],
          sD = kD.RFD();
        if (!sD || !sD.isReadyForSubMesh(DD, kD, !1)) return !0
      }
      return !1
    }
    class iJ {
      constructor(DD, JD) {
        this.ot = DD, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, JD.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Zj(DD) {
        var JD;
        const FD = this.armed;
        if (this.armed = !1, this.vis = null, !FD) return !1;
        this.culled = 0;
        const {
          ot: kD
        } = this, sD = null === (JD = kD.GV) || void 0 === JD ? void 0 : JD.visibility;
        if (!sD || !DD || kD.Kj.oV) return !1;
        if (!(kD.Rj.oFD[0] >= 4)) return !1;
        const UD = DD.getProjectionMatrix().m;
        if (0 !== UD[15]) return !1;
        const xD = kD.Dh,
          dD = DD.globalPosition,
          uD = this.eye;
        return uD[0] = dD.x + xD[0], uD[1] = dD.y + xD[1], uD[2] = dD.z + xD[2], !!sD.eyeClear(uD[0], uD[1], uD[2], DD.minZ, UD, kD.Rj) && (this.vis = sD, this.passable.clear(), this.count = 0, !0)
      }
      see(DD, JD) {
        const FD = this.count++;
        if (FD === this.cellSlots.length) {
          const DD = new Int32Array(2 * FD);
          DD.set(this.cellSlots), this.cellSlots = DD
        }
        this.cellSlots[FD] = JD, this.meshes[FD] = DD
      }
      seeThrough(DD) {
        this.passable.add(DD)
      }
      finish(DD, JD) {
        const {
          vis: FD,
          eye: kD,
          meshes: sD,
          count: UD,
          cellSlots: xD
        } = this, {
          Rj: dD
        } = this.ot, [uD, pD] = dD.oFD, zD = null !== FD && FD.update(kD[0], kD[1], kD[2], dD.Cj, uD, pD, this.passable);
        let jD = 0;
        for (let tD = 0; tD < UD; tD++) {
          const kD = sD[tD];
          if (zD) {
            const DD = 3 * xD[tD];
            if (DD >= 0 && !FD.isDrawn(JD[DD], JD[DD + 1], JD[DD + 2])) {
              jD++;
              continue
            }
          }
          cJ.h.prototype.push.call(DD, kD)
        }
        sD.fill(null, 0, UD), this.count = 0, this.vis = null, this.culled = jD
      }
    }
    const mJ = [0, 2, 4, 1, 3, 5, 0, 2],
      KJ = [1, 0, 3, 2, 5, 4];
    for (let rF = 6; rF < mJ.length; rF++)
      if (mJ[rF] !== mJ[rF - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const EJ = mJ.length + 1;
    (() => {
      const DD = [];
      for (let JD = 0; JD < 6; JD++) DD[mJ[JD]] = JD
    })();

    function YJ(DD, JD) {
      return .0625 + .015625 * DD * DD / JD
    }

    function MJ(DD, JD, FD, kD, sD) {
      const UD = EJ;
      return function(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD) {
        return (xD <= DD - pD ? 0 : 1) | (xD >= JD + pD ? 0 : 2) | (dD <= FD - pD ? 0 : 4) | (dD >= kD + pD ? 0 : 8) | (uD <= sD - pD ? 0 : 16) | (uD >= UD + pD ? 0 : 32)
      }(DD[UD], DD[UD + 1], DD[UD + 2], DD[UD + 3], DD[UD + 4], DD[UD + 5], JD, FD, kD, sD)
    }(() => {
      const DD = [];
      for (let JD = 0; JD < mJ.length; JD++) {
        let FD = 0;
        for (let kD = JD + 1; kD <= mJ.length; kD++) {
          const sD = 1 << mJ[kD - 1];
          if (FD & sD) break;
          FD |= sD, DD.push({
            start: JD,
            end: kD,
            AF: FD
          })
        }
      }
    })();
    let NJ = 0;

    function aJ(DD, JD, FD) {
      let kD = -1,
        sD = 0;
      for (let UD = 0; UD < 6; UD++) {
        const FD = DD[UD],
          xD = DD[UD + 1];
        xD > FD && JD & 1 << KJ[UD] && (kD < 0 && (kD = FD), sD = xD)
      }
      return kD < 0 ? (FD[0] = 0, FD[1] = 0, 0) : (FD[0] = kD, FD[1] = sD - kD, sD - kD)
    }
    class RJ {
      constructor(DD, JD) {
        this.cj = DD, this.engine = JD, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(DD, JD) {
        if (!JD) return;
        const FD = JD.getProjectionMatrix().m,
          kD = 0 === NJ && 0 === FD[15],
          sD = JD.globalPosition,
          {
            engine: UD
          } = this,
          xD = kD ? function(DD, JD, FD) {
            return Math.min(Math.abs(DD[0] * JD), Math.abs(DD[5] * FD)) / 2
          }(FD, UD.getRenderWidth(), UD.getRenderHeight()) : 0;
        sD.x === this.eyeX && sD.y === this.eyeY && sD.z === this.eyeZ && xD === this.focalPx && kD === this.culling || (this.epoch++, this.eyeX = sD.x, this.eyeY = sD.y, this.eyeZ = sD.z, this.focalPx = xD, this.culling = kD);
        const {
          epoch: dD,
          range: uD
        } = this, pD = this.cj / 2, zD = pD * Math.sqrt(3), jD = DD.data, tD = DD.length;
        let eD = 0;
        for (let hD = 0; hD < tD; hD++) {
          const DD = jD[hD],
            JD = DD._noaFaceGroups;
          if (JD && (DD._noaFaceEpoch !== dD || DD._noaFaceMaterial !== DD.material)) {
            DD._noaFaceEpoch = dD, DD._noaFaceMaterial = DD.material;
            const FD = DD.eZ,
              UD = FD && 1 === FD.length ? FD[0] : null;
            let jD = -1;
            if (kD && UD && ((yD = DD.material) && yD.backFaceCulling && (0 === yD.transparencyMode || 1 === yD.transparencyMode))) {
              const FD = DD.position,
                kD = sD.x - FD.x,
                UD = sD.y - FD.y,
                dD = sD.z - FD.z,
                uD = kD - pD,
                tD = UD - pD,
                eD = dD - pD;
              jD = MJ(JD, kD, UD, dD, YJ(Math.sqrt(uD * uD + tD * tD + eD * eD) + zD, xD))
            }
            if (UD && jD !== DD._noaFaceMask) {
              DD._noaFaceMask = jD;
              let FD = 0,
                kD = JD[6]; - 1 !== jD && (kD = aJ(JD, jD, uD), FD = uD[0]), DD._noaFaceCount = kD, UD.indexStart = 6 * FD, UD.indexCount = 6 * kD, UD.setBoundingInfo(DD.zW())
            }
          }
          JD && 0 === DD._noaFaceCount || (jD[eD++] = DD)
        }
        var yD;
        DD.length = eD
      }
    }
    var HJ = FD(45085),
      oJ = FD(43587),
      gJ = FD(66250),
      vJ = FD(43595),
      PJ = FD(43528);
    let lJ = 1;
    const OJ = new WeakSet;

    function QJ() {
      return lJ
    }

    function XJ() {
      lJ = lJ >= 1073741823 ? 1 : lJ + 1
    }

    function wJ(DD) {
      const JD = DD.metadata;
      if (!JD || !0 !== JD[ZJ.i]) return;
      const FD = JD[ZJ.j],
        kD = null === FD || void 0 === FD ? void 0 : FD._noaStamps;
      if (!FD || !kD) return;
      const sD = FD.entries.indexOf(DD);
      sD >= 0 && (kD[sD] = 0)
    }

    function WJ(DD) {
      const JD = DD.eZ;
      for (let FD = 0; FD < JD.length; FD++) {
        const DD = JD[FD].RFD();
        if (DD && !DD.isFrozen) return !1
      }
      for (let FD = 0; FD < JD.length; FD++) {
        const DD = JD[FD].RFD();
        DD && OJ.add(DD)
      }
      return !0
    }
    let AJ = !1;
    const DF = new WeakSet;

    function JF(DD, JD) {
      const FD = DD[JD];
      if ("function" !== typeof FD) throw new Error(`terrainDrawState: Babylon has no ${JD} to hook`);
      return FD
    }

    function FF(DD, JD, FD, kD, sD) {
      const UD = FD.Rj.Cj,
        xD = new Map;
      let dD = 0;
      const uD = new iJ(FD, DD),
        pD = new RJ(UD, DD.vG());
      ! function(DD) {
        if (DF.has(DD) || (DF.add(DD), DD.onContextLostObservable.add(XJ), DD.IFD.add(XJ)), AJ) return;
        AJ = !0;
        const JD = gJ.d.prototype,
          FD = JF(JD, "_markSubMeshesAsDirty");
        Object.assign(JD, {
          _markSubMeshesAsDirty(DD) {
            FD.call(this, DD), wJ(this)
          }
        });
        const kD = JF(PJ.d.prototype, "_syncParentEnabledState");
        Object.assign(PJ.d.prototype, {
          _syncParentEnabledState() {
            kD.call(this), wJ(this)
          }
        });
        const sD = JF(vJ.c.prototype, "resetDrawCache");
        vJ.c.prototype.resetDrawCache = function(DD, JD) {
          sD.call(this, DD, JD), wJ(this.getMesh())
        };
        const UD = oJ.e.prototype,
          xD = JF(UD, "markDirty");
        UD.markDirty = function(DD) {
          xD.call(this, DD), OJ.has(this) && XJ()
        };
        const dD = JF(UD, "_markAllSubMeshesAsDirty");
        Object.assign(UD, {
          _markAllSubMeshesAsDirty(DD) {
            dD.call(this, DD), OJ.has(this) && XJ()
          }
        })
      }(DD.vG());
      let zD = new Float64Array(384),
        jD = new Int32Array(64),
        tD = new Uint8Array(64),
        eD = new Float64Array(64),
        yD = new Int32Array(192),
        hD = 0;
      const rD = [],
        GD = new Float64Array(24),
        BD = () => {
          const DD = rD.pop();
          return void 0 !== DD ? (jD[DD] = 0, DD) : (hD === jD.length && (zD = kF(zD, new Float64Array(2 * zD.length)), jD = kF(jD, new Int32Array(2 * jD.length)), tD = kF(tD, new Uint8Array(2 * tD.length)), eD = kF(eD, new Float64Array(2 * eD.length)), yD = kF(yD, new Int32Array(2 * yD.length))), hD++)
        },
        LD = DD => {
          const JD = 6 * DD._noaSlot,
            FD = DD.WFD[0],
            kD = DD.WFD[1];
          zD[JD] = FD.x, zD[JD + 1] = FD.y, zD[JD + 2] = FD.z, zD[JD + 3] = kD.x, zD[JD + 4] = kD.y, zD[JD + 5] = kD.z
        },
        SD = (DD, JD, FD) => {
          if (!FD) return uD.see(DD, -1), !1;
          const kD = TJ(DD);
          return kD && uD.seeThrough(eD[JD]), uD.see(DD, JD), !kD
        };
      let fD = -1;
      return DD.getActiveMeshCandidates = () => {
        const FD = DD.frustumPlanes,
          kD = JD._selectionContent;
        kD.reset(), (FD => {
          const kD = DD.frustumPlanes;
          dD = dD + 1 | 0 || 1;
          const sD = JD.blocks,
            UD = uD.Zj(DD.activeCamera),
            xD = UD && !0;
          if (xD) {
            const JD = DD.vG().currentRenderPassId;
            JD !== fD && (fD = JD, XJ())
          }
          const pD = QJ(),
            eD = xD && !1;
          sD.length > 0 && function(DD, JD) {
            for (let FD = 0; FD < 6; FD++) {
              const kD = DD[FD],
                sD = kD.normal;
              JD[4 * FD] = sD.x, JD[4 * FD + 1] = sD.y, JD[4 * FD + 2] = sD.z, JD[4 * FD + 3] = kD.d
            }
          }(kD, GD);
          const hD = zD,
            rD = jD,
            BD = tD;
          for (let DD = 0; DD < sD.length; DD++) {
            const JD = sD[DD];
            if (!VJ.c.IsInFrustum(JD.WFD, kD)) continue;
            const zD = JD.entries;
            {
              const DD = JD._noaSlots,
                kD = JD._noaStamps,
                sD = JD._noaTerrain;
              for (let JD = 0; JD < zD.length; JD++) {
                const jD = DD[JD];
                if (rD[jD] !== dD && (rD[jD] = dD, BD[jD] = sF(hD, 6 * jD, GD) ? 1 : 0), 0 === BD[jD]) continue;
                const tD = zD[JD];
                if (xD && kD[JD] === pD) eD && 1 === sD[JD] && TJ(tD) && 0, uD.see(tD, 1 === sD[JD] ? jD : -1);
                else if (xD) {
                  kD[JD] = pD;
                  const DD = !0 === tD.metadata[HJ.b];
                  sD[JD] = DD ? 1 : 0;
                  const FD = SD(tD, jD, DD);
                  !DD || FD && WJ(tD) || (kD[JD] = 0)
                } else UD ? SD(tD, jD, !0 === tD.metadata[HJ.b]) : cJ.h.prototype.push.call(FD, tD)
              }
              continue
            }
          }
          UD && uD.finish(FD, yD)
        })(kD), pD.apply(kD, DD.activeCamera);
        const UD = JD.XFD;
        for (let DD = 0; DD < UD.length; DD++) {
          const JD = UD[DD];
          JD.isEnabled() && cJ.h.prototype.push.call(kD, JD)
        }
        return sD(kD, FD), kD
      }, {
        JkD: () => uD.culled,
        ZFD: (DD, JD) => {
          const sD = Math.floor(JD[0] / UD),
            dD = Math.floor(JD[1] / UD),
            uD = Math.floor(JD[2] / UD),
            pD = `${sD}|${dD}|${uD}`;
          let zD = xD.get(pD);
          if (!zD) {
            const DD = [0, 0, 0];
            FD.FkD([sD * UD - 1, dD * UD - 1, uD * UD - 1], null, DD), zD = Object.assign(kD(DD, UD + 2), {
              kkD: pD,
              skD: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: BD()
            }), LD(zD), eD[zD._noaSlot] = (0, CJ.i)(sD, dD, uD), yD[3 * zD._noaSlot] = sD, yD[3 * zD._noaSlot + 1] = dD, yD[3 * zD._noaSlot + 2] = uD, xD.set(pD, zD)
          }
          zD.skD++, DD.metadata[ZJ.k] = zD
        },
        xkD: DD => {
          const JD = DD.metadata[ZJ.k];
          JD && (JD.skD--, JD.skD <= 0 && (xD.delete(JD.kkD), rD.push(JD._noaSlot)), DD.metadata[ZJ.k] = null)
        },
        QFD: (DD, JD) => {
          const FD = DD,
            kD = JD.metadata[ZJ.k];
          (FD._noaSlots ??= []).push(kD._noaSlot), (FD._noaStamps ??= []).push(0), (FD._noaTerrain ??= []).push(0), FD.entries.push(JD)
        },
        removeEntry: (DD, JD) => {
          const FD = DD,
            kD = FD.entries,
            sD = kD.indexOf(JD);
          if (sD < 0) return;
          const UD = FD._noaSlots,
            xD = FD._noaStamps,
            dD = FD._noaTerrain,
            uD = kD.length - 1;
          kD[sD] = kD[uD], UD[sD] = UD[uD], xD[sD] = xD[uD], dD[sD] = dD[uD], kD.pop(), UD.pop(), xD.pop(), dD.pop()
        },
        bFD: DD => {
          for (const JD of xD.values()) {
            JD.GFD.ukD(DD), JD.rFD.ukD(DD);
            for (const FD of JD.WFD) FD.ukD(DD);
            LD(JD)
          }
        }
      }
    }

    function kF(DD, JD) {
      return JD.set(DD), JD
    }

    function sF(DD, JD, FD) {
      const kD = DD[JD],
        sD = DD[JD + 1],
        UD = DD[JD + 2],
        xD = DD[JD + 3],
        dD = DD[JD + 4],
        uD = DD[JD + 5];
      for (let pD = 0; pD < 24; pD += 4) {
        const DD = FD[pD],
          JD = FD[pD + 1],
          zD = FD[pD + 2];
        if (!(DD * (DD >= 0 ? xD : kD) + JD * (JD >= 0 ? dD : sD) + zD * (zD >= 0 ? uD : UD) + FD[pD + 3] >= 0)) return !1
      }
      return !0
    }

    function UF(DD, JD) {
      const FD = DD.ij,
        kD = DD.metadata[ZJ.u] * Math.max(Math.abs(FD.x), Math.abs(FD.y), Math.abs(FD.z)),
        sD = DD.position;
      for (let UD = 0; UD < 6; UD++) {
        const DD = JD[UD],
          FD = DD.normal;
        if (FD.x * sD.x + FD.y * sD.y + FD.z * sD.z + DD.d <= -kD) return !1
      }
      return !0
    }
    class xF {
      constructor(DD, JD) {
        var FD = DD.OF;
        FD.oN(new IJ.e(FD));
        var kD = new nJ.d(uD);
        FD.jkD = kD, kD.blocks = [];
        var sD, UD = {},
          dD = [];
        this.textPlanes = dD, this.JkD = () => sD.JkD(), this.bFD = DD => {
          zD(kD, DD), sD.bFD(DD)
        }, this.ZFD = (JD, FD, xD) => {
          if (!JD.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!JD.metadata[ZJ.j] && !JD.metadata[ZJ.f]) {
            if (!FD) {
              var uD = kD.XFD;
              if (JD.metadata[ZJ.s] && !JD.parent) {
                uD = dD;
                var zD = JD.zW().ykD;
                JD.metadata[ZJ.u] = zD.center.length() + zD.radius, JD.rM = !0
              }
              return uD.push(JD), JD.metadata[ZJ.d] = uD, void(JD.metadata[ZJ.f] = !0)
            }
            var tD = Math.floor(xD[0] / pD),
              eD = Math.floor(xD[1] / pD),
              yD = Math.floor(xD[2] / pD),
              hD = tD + "|" + eD + "|" + yD,
              rD = UD[hD];
            if (!rD) {
              var GD = [tD * pD, eD * pD, yD * pD],
                BD = [0, 0, 0];
              DD.ot.FkD(GD, null, BD), rD = jD(BD, pD), kD.blocks.push(rD), UD[hD] = rD, rD.kkD = hD
            }
            sD.ZFD(JD, xD), sD.QFD(rD, JD), rD.skD = (rD.skD || 0) + 1, JD.metadata[ZJ.j] = rD, JD.metadata[ZJ.i] = !0, JD.rM = !0
          }
        }, this.xkD = DD => {
          if (DD.metadata) {
            DD.metadata[ZJ.f] && ((0, CJ.m)(DD.metadata[ZJ.d], DD), DD.metadata[ZJ.f] = !1), DD.metadata[ZJ.d] === dD && (DD.rM = !1), DD.metadata[ZJ.d] = void 0, DD.metadata[ZJ.u] = void 0;
            var JD = DD.metadata[ZJ.j];
            JD && JD.entries && (DD.metadata[ZJ.i] && sD.removeEntry(JD, DD), JD.skD--, JD.skD <= 0 && (delete UD[JD.kkD], (0, CJ.m)(kD.blocks, JD))), sD.xkD(DD), DD.metadata[ZJ.j] = null, DD.metadata[ZJ.i] = !1
          }
        }, this.tkD = function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (DD.metadata[ZJ.j]) {
            if (DD.metadata[ZJ.i] === JD) return;
            var FD = DD.metadata[ZJ.j];
            FD && FD.entries && (JD ? sD.QFD(FD, DD) : sD.removeEntry(FD, DD)), DD.metadata[ZJ.i] = JD
          } else {
            if (DD.metadata[ZJ.f] === JD) return;
            var UD = DD.metadata[ZJ.d] || kD.XFD;
            JD ? UD.push(DD) : (0, CJ.m)(UD, DD), DD.metadata[ZJ.f] = JD
          }
        };
        var uD = () => {},
          pD = JD * DD.ot.Rj.Cj,
          zD = (DD, JD) => {
            DD.blocks.forEach((DD => {
              DD.GFD.ukD(JD), DD.rFD.ukD(JD), DD.WFD.forEach((DD => DD.ukD(JD))), DD.blocks && zD(DD, JD)
            }))
          },
          jD = (DD, JD) => {
            var FD = new xD.g(DD[0], DD[1], DD[2]),
              kD = new xD.g(DD[0] + JD, DD[1] + JD, DD[2] + JD);
            return new qJ.d(FD, kD, void 0, void 0, void 0, uD)
          };
        sD = FF(FD, kD, DD.ot, jD, ((DD, JD) => {
          for (var FD = 0; FD < dD.length; FD++) {
            var kD = dD[FD];
            kD.isEnabled(!1) && (UF(kD, JD) && cJ.h.prototype.push.call(DD, kD))
          }
        }))
      }
    }

    function dF(DD) {
      const {
        holderPosition: JD,
        holderRotation: FD,
        FW: kD,
        fov: sD,
        near: UD,
        far: xD
      } = DD.model.DW, dD = DD.SkD;
      dD.position.LFD(JD[0], JD[1], JD[2]), dD.rotation.LFD(FD[0], FD[1], FD[2]);
      const uD = DD.camera;
      uD.position.LFD(kD[0], kD[1], kD[2]), uD.fov = sD, uD.minZ = UD, uD.maxZ = xD
    }

    function uF(DD) {
      const JD = DD.vG(),
        FD = JD,
        kD = FD._gl;
      if (!kD || FD.HZ < 2 || JD.YH || kD.getParameter(kD.DEPTH_BITS) < 24) return !1;
      const sD = DD._renderingManager,
        UD = sD.getRenderingGroup(-1),
        xD = sD.getRenderingGroup(0),
        dD = GJ.c.prototype.render;
      return UD.render = function(DD, JD, FD, kD, sD, UD, uD, pD, zD) {
        (DD || xD._empty) && dD.call(this, DD, JD, FD, kD, sD, UD, uD, pD, zD)
      }, xD.render = function(DD, FD, sD, xD) {
        let uD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          pD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          jD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          tD = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          eD = arguments.length > 8 ? arguments[8] : void 0;
        DD ? dD.call(this, DD, FD, sD, xD, uD, pD, jD, tD, eD) : (JD.setAlphaMode(zD.d.ALPHA_DISABLE), dD.call(this, null, !1, !1, xD, uD, pD, jD, !1), UD._empty || (kD.depthRange(1, 1), dD.call(UD, null, FD, sD, xD, uD, pD, jD, tD, eD), kD.depthRange(0, 1)), dD.call(this, null, FD, sD, xD, !1, !1, !1, tD, eD))
      }, !0
    }

    function pF(DD, JD) {
      return [JD, fJ.d].map(((JD, FD) => {
        const kD = new sD.b("light", xD.g.FromArray(JD), DD);
        return kD.diffuse = UD.d.FromArray([1, 1, 1]), kD.specular = UD.d.FromArray([1, 1, 1]), kD.intensity = fJ.c[FD], kD
      }))
    }
    class zF extends uD.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(DD) {
        var JD;
        this.heldTexture = DD, this.particleTexture = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.mirror) && void 0 !== JD ? JD : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        DD && (this.particleTexture = null, (0, pD.u)(this.heldTexture), this.heldTexture = null), super.dispose(DD, JD, FD)
      }
    }

    function jF(DD, JD, FD, kD) {
      return JD && !JD.failed ? JD.LO(FD, kD) : new zF(FD, kD, DD)
    }
    const tF = new WeakMap;

    function eF(DD, JD, FD) {
      var kD;
      let sD = null !== (kD = tF.get(DD)) && void 0 !== kD ? kD : null;
      return !sD && DD.vG().HZ >= 2 && (sD = new pJ(DD, (JD => {
        console.error(`Particle programs failed in scene ${DD.uid}: ${JD}`)
      })), tF.set(DD, sD)), jF(DD, sD, JD, FD)
    }
    const yF = kD.c.Zero();
    const hF = {
      ckD: function(DD, JD) {
        return new jJ(DD, JD.EY, {
          preserveDrawingBuffer: JD.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      qkD: function(DD, JD) {
        ! function(DD, JD, FD) {
          const kD = new LJ.d(DD.engine);
          DD.OF = kD, kD.detachControl(), kD.autoClear = !1, BJ.b.MIN_RENDERINGGROUPS = -1;
          for (let UD = BJ.b.MIN_RENDERINGGROUPS; UD <= 1; UD++) kD.setRenderingOrder(UD, GJ.c.PainterSortCompare, GJ.c.PainterSortCompare, GJ.c.PainterSortCompare);
          kD.setRenderingAutoClearDepthStencil(0, !1), rJ.c.Enabled = !1, DD.GkD = new xF(DD, Math.round(JD.BkD)), DD.SkD = new hJ.e("camHolder", kD), DD.camera = new yJ.e("camera", new xD.g(0, 0, 0), kD), DD.camera.parent = DD.SkD, dF(DD), (0, fJ.e)(DD, ((DD, JD, FD) => (0, SJ.j)(JD, FD, DD.OF))), kD.clearColor = UD.f.FromArray(JD.clearColor), kD.ambientColor = UD.d.FromArray(JD.ambientColor);
          const sD = FD(kD, JD.nkD);
          kD.onNewLightAddedObservable.add((DD => {
            sD.some((JD => JD === DD)) || console.error(`Light "${DD.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), kD.skipPointerMovePicking = !0
        }(DD, JD, pF), uF(DD.OF)
      },
      LkD: dF,
      setBabylonFog: function(DD, JD, FD, kD) {
        const sD = DD.OF;
        sD.fogMode = 3, sD.fogStart = JD, sD.fogEnd = FD, sD.fogColor.set(kD[0], kD[1], kD[2])
      },
      CkD: function(DD, JD, FD) {
        return DD.engine.HZ >= 2 && !DD.ZkD && (DD.ZkD = new pJ(DD.OF, DD.VkD)), jF(DD.OF, DD.ZkD, JD, FD)
      },
      TkD: function(DD, JD) {
        DD.OF.VZ.forEach((FD => {
          if (FD instanceof dJ) return void FD.bFD(JD, DD.ot.Dh);
          const kD = FD;
          if (kD.emitter.getConnectedParticleSystems)
            for (const DD of kD._particles) DD.position.set(DD.position.x - JD[0], DD.position.y - JD[1], DD.position.z - JD[2]);
          else {
            if (!kD.worldOffset) throw new Error("Particle system has no world offset");
            kD.worldOffset.x = -DD.ot.Dh[0], kD.worldOffset.y = -DD.ot.Dh[1], kD.worldOffset.z = -DD.ot.Dh[2]
          }
        }))
      },
      linesFromArrays: function(DD, JD, FD) {
        const kD = new dD.e(JD, DD.OF, null, void 0, void 0, !1);
        return (0, SJ.g)(JD, FD, DD.OF, kD), kD
      },
      PFD: wJ,
      bkD: function(DD, JD) {
        return yF.origin.lH(JD.origin), yF.direction.lH(JD.direction), yF.length = JD.length, yF.epsilon = JD.epsilon, yF.bkD(DD, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);