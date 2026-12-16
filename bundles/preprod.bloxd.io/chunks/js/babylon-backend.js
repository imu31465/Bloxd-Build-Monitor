export const id = 0;
export const ids = [0];
export const modules = {
  66672: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      addBabylonLights: () => ui,
      createSceneParticleSystem: () => Pi,
      default: () => Li
    });
    var pI = iI(66675),
      rI = (iI(43580), iI(46145), iI(44086), iI(66685)),
      mI = iI(44014),
      EI = iI(44021),
      gI = iI(66694),
      wI = iI(66699),
      MI = iI(45381),
      uI = (iI(46156), iI(66715)),
      xI = iI(66711),
      kI = iI(45313);
    const eI = new Map([
      [0, kI.e.ALPHA_ONEONE],
      [1, kI.e.ALPHA_COMBINE],
      [2, kI.e.ALPHA_ADD],
      [3, kI.e.ALPHA_MULTIPLY],
      [-1, kI.e.ALPHA_SUBTRACT]
    ]);

    function PI(II) {
      var JI;
      return null !== (JI = eI.get(II)) && void 0 !== JI ? JI : II
    }
    const DI = [3, 2],
      LI = new Map;

    function XI(II) {
      if (4 === II) return DI;
      let JI = LI.get(II);
      return JI || (JI = [II], LI.set(II, JI)), JI
    }
    var HI = iI(43466);
    const qI = 16,
      hI = 256,
      ZI = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      KI = 256,
      yI = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        xL: 156,
        remap: 220
      },
      cI = [yI.colorCount, yI.velocityCount, yI.remapCount, yI.ramp],
      nI = "gpuParticles",
      CI = "gpuParticlesSummed",
      FI = yI,
      NI = II => II / 4,
      AI = (II, JI, iI, pI) => Array.from({
        length: JI
      }, ((rI, mI) => `(${((II,JI,iI)=>0===JI?`${II} < 1`:JI===iI-1?`${II} >= ${JI}`:`${II} == ${JI}`)(II,mI,JI)} ? ${iI(mI)} : ${pI})`)).join("\n\t\t+ "),
      VI = (II, JI, iI) => `vec4 ${II}(int i) {\n\treturn ${AI("i",iI,(II=>`gpuParticleSystem[${JI+II}]`),"vec4(0.0)")};\n}\n`,
      bI = `\n${VI("colorPositionsAt",NI(FI.colorPositions),4)}\n${VI("color1At",NI(FI.color1),qI)}\n${VI("color2At",NI(FI.color2),qI)}\n${VI("velocityAt",NI(FI.xL),qI)}\n${VI("remapStopAt",NI(FI.remap),qI)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${AI("j",4,(II=>`v[${II}]`),"0.0")};\n}\n`,
      WI = (II, JI, iI, pI) => II ? `${iI}(${pI})` : `gpuParticleSystem[${JI} + ${pI}]`,
      GI = II => `gpuParticleSystem[${II>>2}].${"xyzw"[3&II]}`,
      jI = II => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${NI(FI.colorPositions)}\n#define COLOR1 ${NI(FI.color1)}\n#define COLOR2 ${NI(FI.color2)}\n#define VELOCITY ${NI(FI.xL)}\n#define REMAP ${NI(FI.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${GI(FI.gravity)}, ${GI(FI.gravity+1)}, ${GI(FI.gravity+2)}); }\nint colorCount() { return int(${GI(FI.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${NI(FI.colorDead)}]; }\nint velocityCount() { return int(${GI(FI.velocityCount)}); }\nint remapCount() { return int(${GI(FI.remapCount)}); }\n${II?bI:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${II?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${WI(II,"COLOR1","color1At","i")}, ${WI(II,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${WI(II,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${WI(II,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${WI(II,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${WI(II,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${WI(II,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${WI(II,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${WI(II,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      oI = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    HI.b.ShadersStore[`${nI}VertexShader`] = jI(!1), HI.b.ShadersStore[`${nI}PixelShader`] = oI, HI.b.ShadersStore[`${CI}VertexShader`] = jI(!0), HI.b.ShadersStore[`${CI}PixelShader`] = oI;
    const fI = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      sI = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var tI = iI(43620);
    class SI {
      constructor(II) {
        this.capacity = II, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const JI = Math.max(1, II);
        this.records = new Float32Array(16 * JI), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(JI).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(II) {
        const JI = this.capacity;
        for (let iI = 0; iI < JI; iI++) {
          const iI = this.cursor;
          if (this.cursor = iI + 1 === JI ? 0 : iI + 1, this.deaths[iI] <= II) return iI
        }
        return -1
      }
      written(II, JI) {
        this.deaths[II] = JI, II >= this.highWater && (this.highWater = II + 1), this.uploadFrom < 0 ? (this.uploadFrom = II, this.uploadTo = II + 1) : II >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, II + 1) : this.wrapTo = Math.max(this.wrapTo, II + 1)
      }
      shiftTimes(II) {
        const JI = this.records,
          iI = 16 * this.highWater;
        for (let pI = ZI.time; pI < iI; pI += 16) JI[pI] -= II;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(II) {
        this.uploadFrom >= 0 && (II(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && II(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(II) {
        let JI = 0;
        for (let iI = 0; iI < this.highWater; iI++) this.deaths[iI] > II && JI++;
        return JI
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var TI = iI(66704),
      dI = iI(66713);
    class aI {
      constructor() {
        this.particleEmitterType = new dI.c, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = EI.j.Zero(), this.worldOffset = new EI.j(0, 0, 0), this.color1 = new mI.e(1, 1, 1, 1), this.color2 = new mI.e(1, 1, 1, 1), this.colorDead = new mI.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var II;
        return null !== (II = OI(this).direction1) && void 0 !== II ? II : EI.j.Zero()
      }
      set direction1(II) {
        const JI = OI(this);
        JI.direction1 && (JI.direction1 = II)
      }
      get direction2() {
        var II;
        return null !== (II = OI(this).direction2) && void 0 !== II ? II : EI.j.Zero()
      }
      set direction2(II) {
        const JI = OI(this);
        JI.direction2 && (JI.direction2 = II)
      }
      get minEmitBox() {
        var II;
        return null !== (II = OI(this).minEmitBox) && void 0 !== II ? II : EI.j.Zero()
      }
      set minEmitBox(II) {
        const JI = OI(this);
        JI.minEmitBox && (JI.minEmitBox = II)
      }
      get maxEmitBox() {
        var II;
        return null !== (II = OI(this).maxEmitBox) && void 0 !== II ? II : EI.j.Zero()
      }
      set maxEmitBox(II) {
        const JI = OI(this);
        JI.maxEmitBox && (JI.maxEmitBox = II)
      }
      createBoxEmitter(II, JI, iI, pI) {
        const rI = new dI.c;
        return this.particleEmitterType = rI, rI.direction1 = II, rI.direction2 = JI, rI.minEmitBox = iI, rI.maxEmitBox = pI, rI
      }
      addColorGradient(II, JI, iI) {
        return this.colorGradients ??= [], this.colorGradients.push(new TI.e(II, JI, iI)), this.colorGradients.sort(YI), this
      }
      removeColorGradient(II) {
        return RI(this.colorGradients, II), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(II, JI, iI) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new TI.g(II, JI, iI)), this.velocityGradients.sort(YI), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(II, JI, iI) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new TI.g(II, JI, iI)), this.colorRemapGradients.sort(YI), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(II, JI) {
        return this.rampGradients ??= [], this.rampGradients.push(new TI.f(II, JI)), this.rampGradients.sort(YI), this
      }
      removeRampGradient(II) {
        return RI(this.rampGradients, II), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function OI(II) {
      return II.particleEmitterType
    }

    function YI(II, JI) {
      return II.gradient < JI.gradient ? -1 : II.gradient > JI.gradient ? 1 : 0
    }

    function RI(II, JI) {
      const iI = II ? II.findIndex((II => II.gradient === JI)) : -1;
      iI >= 0 && II.splice(iI, 1)
    }
    class QI extends aI {
      constructor(II, JI, iI) {
        super(), this.name = II, this.host = iI, this.onDispose = UI, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = EI.j.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.De = !1, this.emitterMatrix = new EI.d, this.inverseEmitterMatrix = new EI.d, this.spawned = {
          position: new EI.j,
          direction: new EI.j
        }, this.ring = new SI(JI)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(II) {
        var JI;
        null === (JI = this.emitterDisposed) || void 0 === JI || JI.remove(), this.emitterDisposed = null, this.emitterValue = II, II && lI(II) && (this.emitterDisposed = II.y_.add((() => {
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
        return !this.De && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var II;
        let JI = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.De || (this.De = !0, null === (II = this.emitterDisposed) || void 0 === II || II.remove(), this.emitterDisposed = null, JI && ((0, MI.v)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(II) {
        const JI = this.emitter;
        return !!JI && !(lI(JI) && !JI.isEnabled()) && this.animate(II)
      }
      animate(II) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const JI = this.updateSpeed * II;
        let iI;
        return this.manualEmitCount > -1 ? (iI = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (iI = this.emitRate * JI | 0, this.newPartsExcess += this.emitRate * JI - iI), this.newPartsExcess > 1 && (iI += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (iI = 0), this.alive = this.liveUntil > this.time, this.time += JI, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), iI > 0 && this.spawn(iI), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.De && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var II;
        return this.started = !1, null === (II = this.onAnimationEnd) || void 0 === II || II.call(this), !!this.De || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(II, JI) {
        II[JI] = this.anchor[0] + this.shift[0] + this.worldOffset.x, II[JI + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, II[JI + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      aiI(II, JI) {
        this.emitterValue && lI(this.emitterValue) ? (this.shift[0] -= II[0], this.shift[1] -= II[1], this.shift[2] -= II[2]) : this.worldOffset.set(-JI[0], -JI[1], -JI[2])
      }
      spawn(II) {
        var JI, iI;
        const pI = this.emitterValue,
          rI = lI(pI) ? pI.getWorldMatrix() : EI.d.TranslationToRef(pI.x, pI.y, pI.z, this.emitterMatrix);
        rI.invertToRef(this.inverseEmitterMatrix);
        const {
          position: mI,
          direction: gI
        } = this.spawned, wI = this.spawned, MI = this.ring, uI = this.liveUntil <= this.time;
        uI && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, MI.restart());
        const {
          records: xI,
          recordBits: kI
        } = MI, eI = ZI, PI = null === (JI = this.getColorGradients()) || void 0 === JI ? void 0 : JI[0], DI = PI ? PI.color1 : this.color1, LI = PI ? null !== (iI = PI.color2) && void 0 !== iI ? iI : PI.color1 : this.color2;
        for (let EI = 0; EI < II; EI++) {
          const II = MI.freeSlot(this.time);
          if (II < 0) break;
          const JI = (0, tI.s)(this.minLifeTime, this.maxLifeTime),
            iI = (0, tI.s)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(rI, mI, wI, !1), this.particleEmitterType.startDirectionFunction(rI, gI, wI, !1, this.inverseEmitterMatrix), 0 === iI ? gI.set(0, 0, 0) : gI.scaleInPlace(iI);
          const pI = (0, tI.s)(this.minSize, this.maxSize);
          uI && 0 === EI && (this.anchor[0] = mI.x, this.anchor[1] = mI.y, this.anchor[2] = mI.z);
          const PI = 16 * II;
          xI[PI + eI.position] = mI.x - this.anchor[0] - this.shift[0], xI[PI + eI.position + 1] = mI.y - this.anchor[1] - this.shift[1], xI[PI + eI.position + 2] = mI.z - this.anchor[2] - this.shift[2], xI[PI + eI.time] = this.time - this.epoch, xI[PI + eI.direction] = gI.x, xI[PI + eI.direction + 1] = gI.y, xI[PI + eI.direction + 2] = gI.z, xI[PI + eI.lifeTime] = JI, xI[PI + eI.size] = pI, kI[PI + eI.seed] = 4294967296 * Math.random() >>> 0;
          const XI = Math.random();
          xI[PI + eI.colour] = DI.r + (LI.r - DI.r) * XI, xI[PI + eI.colour + 1] = DI.g + (LI.g - DI.g) * XI, xI[PI + eI.colour + 2] = DI.b + (LI.b - DI.b) * XI, xI[PI + eI.colour + 3] = DI.a + (LI.a - DI.a) * XI;
          const HI = this.time + JI;
          HI > this.liveUntil && (this.liveUntil = HI), MI.written(II, HI)
        }
      }
    }

    function UI() {}

    function lI(II) {
      return void 0 !== II.position
    }

    function vI(II, JI, iI, pI) {
      const rI = yI;
      JI.fill(0), II.gravity.toArray(JI, rI.gravity), II.colorDead.toArray(JI, rI.colorDead), iI[rI.ramp] = II.useRampGradients ? 1 : 0;
      const mI = II.getColorGradients(),
        EI = iJ(II, mI, "colour", pI);
      iI[rI.colorCount] = EI;
      for (let kI = 0; kI < EI; kI++) {
        var gI;
        const II = mI[pJ(mI, kI)];
        JI[rI.colorPositions + kI] = II.gradient, II.color1.toArray(JI, rI.color1 + 4 * kI), (null !== (gI = II.color2) && void 0 !== gI ? gI : II.color1).toArray(JI, rI.color2 + 4 * kI)
      }
      const wI = II.getVelocityGradients(),
        MI = iJ(II, wI, "xL", pI);
      iI[rI.velocityCount] = MI;
      for (let kI = 0; kI < MI; kI++) EJ(JI, rI.xL + 4 * kI, wI[pJ(wI, kI)]);
      const uI = II.useRampGradients ? II.getColorRemapGradients() : null,
        xI = iJ(II, uI, "colour remap", pI);
      iI[rI.remapCount] = xI;
      for (let kI = 0; kI < xI; kI++) EJ(JI, rI.remap + 4 * kI, uI[pJ(uI, kI)])
    }
    const zI = [];

    function BI(II, JI) {
      return IJ(II, zI), !mJ(zI, JI.key) && (JI.key.length = 0, JI.key.push(...zI), JI.key.length > 0 && function(II, JI) {
        for (let iI = 0; iI < hI; iI++) TI.k.GetCurrentGradient(iI / hI, II, ((II, JI, iI) => {
          mI.c.LerpToRef(II.color, JI.color, iI, JJ)
        })), JI[4 * iI] = 255 * JJ.r, JI[4 * iI + 1] = 255 * JJ.g, JI[4 * iI + 2] = 255 * JJ.b, JI[4 * iI + 3] = 255
      }(II.getRampGradients(), JI.texels), !0)
    }

    function IJ(II, JI) {
      JI.length = 0;
      const iI = II.useRampGradients ? II.getRampGradients() : null;
      if (null !== iI && void 0 !== iI && iI.length) {
        JI.push(iI.length);
        for (const II of iI) JI.push(II.gradient, II.color.r, II.color.g, II.color.b)
      }
    }
    const JJ = new mI.c;

    function iJ(II, JI, iI, pI) {
      return JI ? JI.length > qI ? (pI(`particleStops:${iI}`, `GPU particles use the first 2 and last 14 of more than 16 ${iI} gradient stops (${II.name})`), qI) : JI.length : 0
    }

    function pJ(II, JI) {
      return JI < 2 || II.length <= qI ? JI : II.length - qI + JI
    }
    const rJ = new Float32Array(284);
    new Uint32Array(rJ.buffer);

    function mJ(II, JI) {
      if (II.length !== JI.length) return !1;
      for (let iI = 0; iI < II.length; iI++)
        if (II[iI] !== JI[iI]) return !1;
      return !0
    }

    function EJ(II, JI, iI) {
      var pI;
      II[JI] = iI.gradient, II[JI + 1] = iI.factor1, II[JI + 2] = null !== (pI = iI.factor2) && void 0 !== pI ? pI : iI.factor1
    }
    class gJ extends QI {
      constructor(II, JI, iI, pI) {
        super(II, JI, iI), this.renderer = iI, this.ip = pI, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (II, JI) => {
          const {
            engine: iI
          } = this, pI = iI._gl;
          iI._bindTextureDirectly(pI.TEXTURE_2D, this.records, !0), iI._unpackFlipY(!1);
          const rI = this.ring.recordBits;
          for (let mI = II; mI < JI;) {
            const II = Math.floor(mI / KI),
              iI = Math.min(JI, (II + 1) * KI);
            pI.texSubImage2D(pI.TEXTURE_2D, 0, mI % KI * 4, II, 4 * (iI - mI), 1, pI.RGBA_INTEGER, pI.UNSIGNED_INT, rI, 16 * mI), mI = iI
          }
          iI._bindTextureDirectly(pI.TEXTURE_2D, null)
        }, this.id = II;
        const rI = pI.DH();
        this.engine = rI;
        const mI = Math.max(1, JI),
          EI = Math.min(mI, KI);
        this.records = rI.createRawTexture(null, 4 * EI, Math.ceil(mI / EI), uI.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, uI.c.TEXTURE_NEAREST_SAMPLINGMODE, null, uI.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.ip.getAnimationRatio() || 1;
        const JI = this.ip.getFrameId();
        if (JI === this.animatedFrame) return !1;
        const iI = super.animate(II);
        return iI && (this.animatedFrame = JI, this.ring.takeUploads(this.uploadSlots)), iI
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(II) {
        vI(this, this.uniforms, this.uniformBits, II);
        for (const iI of cI) this.uniforms[iI] = this.uniformBits[iI];
        var JI;
        BI(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (JI = this.ramp) || void 0 === JI || JI.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = xI.b.CreateRGBATexture(this.rampTexels.texels, hI, 1, this.ip, !1, !1, uI.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var II;
        this.records.dispose(), null === (II = this.ramp) || void 0 === II || II.dispose(), this.ramp = null
      }
    }
    const wJ = "the context was lost before the programs linked";
    class MJ {
      constructor(II, JI) {
        this.ip = II, this.reportFailure = JI, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = nI, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const JI = new Set;
          return (iI, pI) => {
            JI.has(iI) || (JI.add(iI), console.warn(II + pI))
          }
        }(), this.engine = II.DH(), this.whiteRamp = xI.b.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, II, !1, !1, uI.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const iI = this.linkPair(nI),
          pI = null !== iI && iI !== wJ ? this.linkPair(CI) : iI;
        null === pI && null !== iI ? (console.warn(`GPU particles link their fallback here: ${iI}`), this.reportFailure(iI, !0)) : null !== pI && this.fail(pI === wJ ? wJ : null !== iI && void 0 !== iI ? iI : pI)
      }
      uB(II, JI) {
        const iI = KI * this.engine.getCaps().maxTextureSize;
        JI > iI && this.warnOnce(`capacity:${II}`, `particle system ${II} holds ${iI} particles, not ${JI}: its records texture's limit`);
        const pI = new gJ(II, Math.min(JI, iI), this, this.ip);
        return this.ip.addParticleSystem(pI), pI
      }
      canDraw(II) {
        var JI, iI;
        if (this.failed || null === (JI = II.texture) || void 0 === JI || null === (iI = JI.mirror) || void 0 === iI || !iI.isReady()) return !1;
        for (const pI of XI(II.blendMode))
          if (!this.effectFor(pI).isReady()) return !1;
        return !0
      }
      disposeStopped(II) {
        this.ip._toBeDisposed.push(II)
      }
      remove(II) {
        this.ip.removeParticleSystem(II), II.releaseGl()
      }
      render(II) {
        var JI;
        if (!II.isReady() || !II.hasLiveParticles()) return 0;
        const {
          engine: iI,
          ip: pI,
          frame: rI
        } = this;
        II.prepareDraw(this.warnOnce), II.drawOffset(rI, 0), rI[3] = II.drawTime();
        const mI = II.ring.drawStart(),
          EI = II.ring.drawCount(),
          gI = null !== (JI = II.ramp) && void 0 !== JI ? JI : this.whiteRamp;
        iI.setState(!1);
        for (const wI of XI(II.blendMode)) {
          const JI = this.effectFor(wI);
          iI.enableEffect(JI), JI.setTexture("gpuParticleTexture", II.texture.mirror), JI.setTexture("gpuParticleRampTexture", gI), JI._bindTexture("gpuParticleRecords", II.records), JI.setMatrix("gpuParticleView", pI.getViewMatrix()), JI.setMatrix("gpuParticleProjection", pI.getProjectionMatrix()), JI.setFloatArray4("gpuParticleSystem", II.uniforms), JI.setFloat4("gpuParticleFrame", rI[0], rI[1], rI[2], rI[3]), JI.setFloat2("gpuParticleRange", mI, EI), JI.setFloat("gpuParticleRamp", II.uniforms[yI.ramp]), iI.bindBuffers(this.vertexBuffers, null, JI), iI.setAlphaMode(PI(wI)), iI.drawArraysType(uI.c.MATERIAL_TriangleStripDrawMode, 0, 4, EI), JI._bindTexture("gpuParticleRecords", null)
        }
        return iI.setAlphaMode(uI.c.ALPHA_DISABLE), EI
      }
      linkPair(II) {
        this.shader = II, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(II, ""), this.multiplyEffect = this.createEffect(II, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(II) {
        const JI = II.getPipelineContext(),
          iI = this.gl();
        iI && null === this.pairFailure && (!JI || JI.isParallelCompiled && !JI.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : JI.isParallelCompiled && JI.program && (iI.getProgramParameter(JI.program, iI.LINK_STATUS) || this.programFailed(function(II, JI, iI) {
          if (II.isContextLost()) return wJ;
          for (const [pI, rI] of [
              ["VERTEX SHADER", JI.vertexShader],
              ["FRAGMENT SHADER", JI.fragmentShader]
            ]) {
            const JI = rI && !II.getShaderParameter(rI, II.COMPILE_STATUS) ? II.getShaderInfoLog(rI) : null;
            if (JI) return `${pI} ${JI}`
          }
          return II.getProgramInfoLog(iI) || "a program did not link"
        }(iI, JI, JI.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(II) {
        return 3 === II ? this.multiplyEffect : this.effect
      }
      createEffect(II, JI) {
        return this.engine.createEffect(II, [], fI, sI, JI, void 0, void 0, ((JI, iI) => {
          var pI;
          II === this.shader && this.programFailed(null !== (pI = this.gl()) && void 0 !== pI && pI.isContextLost() ? wJ : function(II) {
            const JI = II.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(JI) ? "a program failed, its log not in this browser's stack" : JI.replace(/^Error: /, "")
          }(iI))
        }))
      }
      programFailed(II) {
        this.linkingPair ? this.pairFailure ??= II : this.fail(II)
      }
      fail(II) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${II}`), this.reportFailure(II, !1);
          for (const II of this.ip.uC.slice()) II instanceof gJ && II.disposeOnStop && II.dispose()
        }
      }
    }
    var uJ = iI(43428);
    class xJ extends uJ.e {
      createEffect() {
        const II = super.createEffect(...arguments);
        return eJ(II), kJ.has(II) || (kJ.add(II), II.onCompileObservable.add((() => {
          eJ(II)
        }))), II
      }
    }
    const kJ = new WeakSet;

    function eJ(II) {
      II._vertexSourceCodeBeforeMigration = "", II._fragmentSourceCodeBeforeMigration = ""
    }
    var PJ = iI(43857),
      DJ = iI(45246),
      LJ = iI(43567),
      XJ = iI(43801),
      HJ = iI(43797),
      qJ = iI(43726),
      hJ = iI(46220),
      ZJ = iI(45586),
      KJ = iI(66718),
      yJ = iI(66722),
      cJ = iI(66727),
      nJ = iI(43747),
      CJ = iI(45539),
      FJ = iI(45532),
      NJ = iI(43944);
    new Uint8Array(0), new Uint8Array(0);
    const AJ = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function VJ(II) {
      if (II.visibility < 1 || !II.isVisible || !II.isEnabled() || II.metadata[AJ] || !II.isReady()) return !0;
      const JI = II.gC;
      if (!JI || 0 === JI.length) return !0;
      for (let iI = 0; iI < JI.length; iI++) {
        const pI = JI[iI],
          rI = pI.ziI();
        if (!rI || !rI.isReadyForSubMesh(II, pI, !1)) return !0
      }
      return !1
    }
    class bJ {
      constructor(II, JI) {
        this.lk = II, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, JI.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Ax(II) {
        var JI;
        const iI = this.armed;
        if (this.armed = !1, this.vis = null, !iI) return !1;
        this.culled = 0;
        const {
          lk: pI
        } = this, rI = null === (JI = pI.JF) || void 0 === JI ? void 0 : JI.visibility;
        if (!rI || !II || pI.ox.lF) return !1;
        if (!(pI.Qx.IpI[0] >= 4)) return !1;
        const mI = II.getProjectionMatrix().m;
        if (0 !== mI[15]) return !1;
        const EI = pI.TP,
          gI = II.globalPosition,
          wI = this.eye;
        return wI[0] = gI.x + EI[0], wI[1] = gI.y + EI[1], wI[2] = gI.z + EI[2], !!rI.eyeClear(wI[0], wI[1], wI[2], II.minZ, mI, pI.Qx) && (this.vis = rI, this.passable.clear(), this.count = 0, !0)
      }
      see(II, JI) {
        const iI = this.count++;
        if (iI === this.cellSlots.length) {
          const II = new Int32Array(2 * iI);
          II.set(this.cellSlots), this.cellSlots = II
        }
        this.cellSlots[iI] = JI, this.meshes[iI] = II
      }
      seeThrough(II) {
        this.passable.add(II)
      }
      finish(II, JI) {
        const {
          vis: iI,
          eye: pI,
          meshes: rI,
          count: mI,
          cellSlots: EI
        } = this, {
          Qx: gI
        } = this.lk, [wI, MI] = gI.IpI, uI = null !== iI && iI.update(pI[0], pI[1], pI[2], gI.Nx, wI, MI, this.passable);
        let xI = 0;
        for (let kI = 0; kI < mI; kI++) {
          const pI = rI[kI];
          if (uI) {
            const II = 3 * EI[kI];
            if (II >= 0 && !iI.isDrawn(JI[II], JI[II + 1], JI[II + 2])) {
              xI++;
              continue
            }
          }
          nJ.d.prototype.push.call(II, pI)
        }
        rI.fill(null, 0, mI), this.count = 0, this.vis = null, this.culled = xI
      }
    }
    const WJ = [0, 2, 4, 1, 3, 5, 0, 2],
      GJ = [1, 0, 3, 2, 5, 4];
    for (let Xi = 6; Xi < WJ.length; Xi++)
      if (WJ[Xi] !== WJ[Xi - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const jJ = WJ.length + 1;
    (() => {
      const II = [];
      for (let JI = 0; JI < 6; JI++) II[WJ[JI]] = JI
    })();

    function oJ(II, JI) {
      return .0625 + .015625 * II * II / JI
    }

    function fJ(II, JI, iI, pI, rI) {
      const mI = jJ;
      return function(II, JI, iI, pI, rI, mI, EI, gI, wI, MI) {
        return (EI <= II - MI ? 0 : 1) | (EI >= JI + MI ? 0 : 2) | (gI <= iI - MI ? 0 : 4) | (gI >= pI + MI ? 0 : 8) | (wI <= rI - MI ? 0 : 16) | (wI >= mI + MI ? 0 : 32)
      }(II[mI], II[mI + 1], II[mI + 2], II[mI + 3], II[mI + 4], II[mI + 5], JI, iI, pI, rI)
    }(() => {
      const II = [];
      for (let JI = 0; JI < WJ.length; JI++) {
        let iI = 0;
        for (let pI = JI + 1; pI <= WJ.length; pI++) {
          const rI = 1 << WJ[pI - 1];
          if (iI & rI) break;
          iI |= rI, II.push({
            start: JI,
            end: pI,
            mi: iI
          })
        }
      }
    })();
    let sJ = 0;

    function tJ(II, JI, iI) {
      let pI = -1,
        rI = 0;
      for (let mI = 0; mI < 6; mI++) {
        const iI = II[mI],
          EI = II[mI + 1];
        EI > iI && JI & 1 << GJ[mI] && (pI < 0 && (pI = iI), rI = EI)
      }
      return pI < 0 ? (iI[0] = 0, iI[1] = 0, 0) : (iI[0] = pI, iI[1] = rI - pI, rI - pI)
    }
    class SJ {
      constructor(II, JI) {
        this.Fx = II, this.engine = JI, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(II, JI) {
        if (!JI) return;
        const iI = JI.getProjectionMatrix().m,
          pI = 0 === sJ && 0 === iI[15],
          rI = JI.globalPosition,
          {
            engine: mI
          } = this,
          EI = pI ? function(II, JI, iI) {
            return Math.min(Math.abs(II[0] * JI), Math.abs(II[5] * iI)) / 2
          }(iI, mI.getRenderWidth(), mI.getRenderHeight()) : 0;
        rI.x === this.eyeX && rI.y === this.eyeY && rI.z === this.eyeZ && EI === this.focalPx && pI === this.culling || (this.epoch++, this.eyeX = rI.x, this.eyeY = rI.y, this.eyeZ = rI.z, this.focalPx = EI, this.culling = pI);
        const {
          epoch: gI,
          range: wI
        } = this, MI = this.Fx / 2, uI = MI * Math.sqrt(3), xI = II.data, kI = II.length;
        let eI = 0;
        for (let DI = 0; DI < kI; DI++) {
          const II = xI[DI],
            JI = II._noaFaceGroups;
          if (JI && (II._noaFaceEpoch !== gI || II._noaFaceMaterial !== II.material)) {
            II._noaFaceEpoch = gI, II._noaFaceMaterial = II.material;
            const iI = II.gC,
              mI = iI && 1 === iI.length ? iI[0] : null;
            let xI = -1;
            if (pI && mI && ((PI = II.material) && PI.backFaceCulling && (0 === PI.transparencyMode || 1 === PI.transparencyMode))) {
              const iI = II.position,
                pI = rI.x - iI.x,
                mI = rI.y - iI.y,
                gI = rI.z - iI.z,
                wI = pI - MI,
                kI = mI - MI,
                eI = gI - MI;
              xI = fJ(JI, pI, mI, gI, oJ(Math.sqrt(wI * wI + kI * kI + eI * eI) + uI, EI))
            }
            if (mI && xI !== II._noaFaceMask) {
              II._noaFaceMask = xI;
              let iI = 0,
                pI = JI[6]; - 1 !== xI && (pI = tJ(JI, xI, wI), iI = wI[0]), II._noaFaceCount = pI, mI.indexStart = 6 * iI, mI.indexCount = 6 * pI, mI.setBoundingInfo(II.e_())
            }
          }
          JI && 0 === II._noaFaceCount || (xI[eI++] = II)
        }
        var PI;
        II.length = eI
      }
    }
    var TJ = iI(45551),
      dJ = iI(43930),
      aJ = iI(66733),
      OJ = iI(43932),
      YJ = iI(43879);
    let RJ = 1;
    const QJ = new WeakSet;

    function UJ() {
      return RJ
    }

    function lJ() {
      RJ = RJ >= 1073741823 ? 1 : RJ + 1
    }

    function vJ(II) {
      const JI = II.metadata;
      if (!JI || !0 !== JI[FJ.h]) return;
      const iI = JI[FJ.i],
        pI = null === iI || void 0 === iI ? void 0 : iI._noaStamps;
      if (!iI || !pI) return;
      const rI = iI.entries.indexOf(II);
      rI >= 0 && (pI[rI] = 0)
    }

    function zJ(II) {
      const JI = II.gC;
      for (let iI = 0; iI < JI.length; iI++) {
        const II = JI[iI].ziI();
        if (II && !II.isFrozen) return !1
      }
      for (let iI = 0; iI < JI.length; iI++) {
        const II = JI[iI].ziI();
        II && QJ.add(II)
      }
      return !0
    }
    let BJ = !1;
    const Ii = new WeakSet;

    function Ji(II, JI) {
      const iI = II[JI];
      if ("function" !== typeof iI) throw new Error(`terrainDrawState: Babylon has no ${JI} to hook`);
      return iI
    }

    function ii(II, JI, iI, pI, rI) {
      const mI = iI.Qx.Nx,
        EI = new Map;
      let gI = 0;
      const wI = new bJ(iI, II),
        MI = new SJ(mI, II.DH());
      ! function(II) {
        if (Ii.has(II) || (Ii.add(II), II.onContextLostObservable.add(lJ), II.siI.add(lJ)), BJ) return;
        BJ = !0;
        const JI = aJ.d.prototype,
          iI = Ji(JI, "_markSubMeshesAsDirty");
        Object.assign(JI, {
          _markSubMeshesAsDirty(II) {
            iI.call(this, II), vJ(this)
          }
        });
        const pI = Ji(YJ.c.prototype, "_syncParentEnabledState");
        Object.assign(YJ.c.prototype, {
          _syncParentEnabledState() {
            pI.call(this), vJ(this)
          }
        });
        const rI = Ji(OJ.c.prototype, "resetDrawCache");
        OJ.c.prototype.resetDrawCache = function(II, JI) {
          rI.call(this, II, JI), vJ(this.getMesh())
        };
        const mI = dJ.c.prototype,
          EI = Ji(mI, "markDirty");
        mI.markDirty = function(II) {
          EI.call(this, II), QJ.has(this) && lJ()
        };
        const gI = Ji(mI, "_markAllSubMeshesAsDirty");
        Object.assign(mI, {
          _markAllSubMeshesAsDirty(II) {
            gI.call(this, II), QJ.has(this) && lJ()
          }
        })
      }(II.DH());
      let uI = new Float64Array(384),
        xI = new Int32Array(64),
        kI = new Uint8Array(64),
        eI = new Float64Array(64),
        PI = new Int32Array(192),
        DI = 0;
      const LI = [],
        XI = new Float64Array(24),
        HI = () => {
          const II = LI.pop();
          return void 0 !== II ? (xI[II] = 0, II) : (DI === xI.length && (uI = ri(uI, new Float64Array(2 * uI.length)), xI = ri(xI, new Int32Array(2 * xI.length)), kI = ri(kI, new Uint8Array(2 * kI.length)), eI = ri(eI, new Float64Array(2 * eI.length)), PI = ri(PI, new Int32Array(2 * PI.length))), DI++)
        },
        qI = II => {
          const JI = 6 * II._noaSlot,
            iI = II.wpI[0],
            pI = II.wpI[1];
          uI[JI] = iI.x, uI[JI + 1] = iI.y, uI[JI + 2] = iI.z, uI[JI + 3] = pI.x, uI[JI + 4] = pI.y, uI[JI + 5] = pI.z
        },
        hI = (II, JI, iI) => {
          if (!iI) return wI.see(II, -1), !1;
          const pI = VJ(II);
          return pI && wI.seeThrough(eI[JI]), wI.see(II, JI), !pI
        };
      let ZI = -1;
      return II.getActiveMeshCandidates = () => {
        const iI = II.frustumPlanes,
          pI = JI._selectionContent;
        pI.reset(), (iI => {
          const pI = II.frustumPlanes;
          gI = gI + 1 | 0 || 1;
          const rI = JI.blocks,
            mI = wI.Ax(II.activeCamera),
            EI = mI && !0;
          if (EI) {
            const JI = II.DH().currentRenderPassId;
            JI !== ZI && (ZI = JI, lJ())
          }
          const MI = UJ(),
            eI = EI && !1;
          rI.length > 0 && function(II, JI) {
            for (let iI = 0; iI < 6; iI++) {
              const pI = II[iI],
                rI = pI.normal;
              JI[4 * iI] = rI.x, JI[4 * iI + 1] = rI.y, JI[4 * iI + 2] = rI.z, JI[4 * iI + 3] = pI.d
            }
          }(pI, XI);
          const DI = uI,
            LI = xI,
            HI = kI;
          for (let II = 0; II < rI.length; II++) {
            const JI = rI[II];
            if (!NJ.d.IsInFrustum(JI.wpI, pI)) continue;
            const uI = JI.entries;
            {
              const II = JI._noaSlots,
                pI = JI._noaStamps,
                rI = JI._noaTerrain;
              for (let JI = 0; JI < uI.length; JI++) {
                const xI = II[JI];
                if (LI[xI] !== gI && (LI[xI] = gI, HI[xI] = mi(DI, 6 * xI, XI) ? 1 : 0), 0 === HI[xI]) continue;
                const kI = uI[JI];
                if (EI && pI[JI] === MI) eI && 1 === rI[JI] && VJ(kI) && 0, wI.see(kI, 1 === rI[JI] ? xI : -1);
                else if (EI) {
                  pI[JI] = MI;
                  const II = !0 === kI.metadata[TJ.e];
                  rI[JI] = II ? 1 : 0;
                  const iI = hI(kI, xI, II);
                  !II || iI && zJ(kI) || (pI[JI] = 0)
                } else mI ? hI(kI, xI, !0 === kI.metadata[TJ.e]) : nJ.d.prototype.push.call(iI, kI)
              }
              continue
            }
          }
          mI && wI.finish(iI, PI)
        })(pI), MI.apply(pI, II.activeCamera);
        const mI = JI.gpI;
        for (let II = 0; II < mI.length; II++) {
          const JI = mI[II];
          JI.isEnabled() && nJ.d.prototype.push.call(pI, JI)
        }
        return rI(pI, iI), pI
      }, {
        upI: () => wI.culled,
        TiI: (II, JI) => {
          const rI = Math.floor(JI[0] / mI),
            gI = Math.floor(JI[1] / mI),
            wI = Math.floor(JI[2] / mI),
            MI = `${rI}|${gI}|${wI}`;
          let uI = EI.get(MI);
          if (!uI) {
            const II = [0, 0, 0];
            iI.xpI([rI * mI - 1, gI * mI - 1, wI * mI - 1], null, II), uI = Object.assign(pI(II, mI + 2), {
              kpI: MI,
              epI: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: HI()
            }), qI(uI), eI[uI._noaSlot] = (0, CJ.g)(rI, gI, wI), PI[3 * uI._noaSlot] = rI, PI[3 * uI._noaSlot + 1] = gI, PI[3 * uI._noaSlot + 2] = wI, EI.set(MI, uI)
          }
          uI.epI++, II.metadata[FJ.k] = uI
        },
        PpI: II => {
          const JI = II.metadata[FJ.k];
          JI && (JI.epI--, JI.epI <= 0 && (EI.delete(JI.kpI), LI.push(JI._noaSlot)), II.metadata[FJ.k] = null)
        },
        EpI: (II, JI) => {
          const iI = II,
            pI = JI.metadata[FJ.k];
          (iI._noaSlots ??= []).push(pI._noaSlot), (iI._noaStamps ??= []).push(0), (iI._noaTerrain ??= []).push(0), iI.entries.push(JI)
        },
        removeEntry: (II, JI) => {
          const iI = II,
            pI = iI.entries,
            rI = pI.indexOf(JI);
          if (rI < 0) return;
          const mI = iI._noaSlots,
            EI = iI._noaStamps,
            gI = iI._noaTerrain,
            wI = pI.length - 1;
          pI[rI] = pI[wI], mI[rI] = mI[wI], EI[rI] = EI[wI], gI[rI] = gI[wI], pI.pop(), mI.pop(), EI.pop(), gI.pop()
        },
        aiI: II => {
          for (const JI of EI.values()) {
            JI.ViI.LpI(II), JI.AiI.LpI(II);
            for (const iI of JI.wpI) iI.LpI(II);
            qI(JI)
          }
        }
      }
    }

    function ri(II, JI) {
      return JI.set(II), JI
    }

    function mi(II, JI, iI) {
      const pI = II[JI],
        rI = II[JI + 1],
        mI = II[JI + 2],
        EI = II[JI + 3],
        gI = II[JI + 4],
        wI = II[JI + 5];
      for (let MI = 0; MI < 24; MI += 4) {
        const II = iI[MI],
          JI = iI[MI + 1],
          uI = iI[MI + 2];
        if (!(II * (II >= 0 ? EI : pI) + JI * (JI >= 0 ? gI : rI) + uI * (uI >= 0 ? wI : mI) + iI[MI + 3] >= 0)) return !1
      }
      return !0
    }

    function Ei(II, JI) {
      const iI = II.Gx,
        pI = II.metadata[FJ.r] * Math.max(Math.abs(iI.x), Math.abs(iI.y), Math.abs(iI.z)),
        rI = II.position;
      for (let mI = 0; mI < 6; mI++) {
        const II = JI[mI],
          iI = II.normal;
        if (iI.x * rI.x + iI.y * rI.y + iI.z * rI.z + II.d <= -pI) return !1
      }
      return !0
    }
    class gi {
      constructor(II, JI) {
        var iI = II.ip;
        iI.bY(new cJ.c(iI));
        var pI = new KJ.d(wI);
        iI.qpI = pI, pI.blocks = [];
        var rI, mI = {},
          gI = [];
        this.textPlanes = gI, this.upI = () => rI.upI(), this.aiI = II => {
          uI(pI, II), rI.aiI(II)
        }, this.TiI = (JI, iI, EI) => {
          if (!JI.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!JI.metadata[FJ.i] && !JI.metadata[FJ.e]) {
            if (!iI) {
              var wI = pI.gpI;
              if (JI.metadata[FJ.o] && !JI.parent) {
                wI = gI;
                var uI = JI.e_().ypI;
                JI.metadata[FJ.r] = uI.center.length() + uI.radius, JI.lG = !0
              }
              return wI.push(JI), JI.metadata[FJ.c] = wI, void(JI.metadata[FJ.e] = !0)
            }
            var kI = Math.floor(EI[0] / MI),
              eI = Math.floor(EI[1] / MI),
              PI = Math.floor(EI[2] / MI),
              DI = kI + "|" + eI + "|" + PI,
              LI = mI[DI];
            if (!LI) {
              var XI = [kI * MI, eI * MI, PI * MI],
                HI = [0, 0, 0];
              II.lk.xpI(XI, null, HI), LI = xI(HI, MI), pI.blocks.push(LI), mI[DI] = LI, LI.kpI = DI
            }
            rI.TiI(JI, EI), rI.EpI(LI, JI), LI.epI = (LI.epI || 0) + 1, JI.metadata[FJ.i] = LI, JI.metadata[FJ.h] = !0, JI.lG = !0
          }
        }, this.PpI = II => {
          if (II.metadata) {
            II.metadata[FJ.e] && ((0, CJ.o)(II.metadata[FJ.c], II), II.metadata[FJ.e] = !1), II.metadata[FJ.c] === gI && (II.lG = !1), II.metadata[FJ.c] = void 0, II.metadata[FJ.r] = void 0;
            var JI = II.metadata[FJ.i];
            JI && JI.entries && (II.metadata[FJ.h] && rI.removeEntry(JI, II), JI.epI--, JI.epI <= 0 && (delete mI[JI.kpI], (0, CJ.o)(pI.blocks, JI))), rI.PpI(II), II.metadata[FJ.i] = null, II.metadata[FJ.h] = !1
          }
        }, this.hpI = function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (II.metadata[FJ.i]) {
            if (II.metadata[FJ.h] === JI) return;
            var iI = II.metadata[FJ.i];
            iI && iI.entries && (JI ? rI.EpI(iI, II) : rI.removeEntry(iI, II)), II.metadata[FJ.h] = JI
          } else {
            if (II.metadata[FJ.e] === JI) return;
            var mI = II.metadata[FJ.c] || pI.gpI;
            JI ? mI.push(II) : (0, CJ.o)(mI, II), II.metadata[FJ.e] = JI
          }
        };
        var wI = () => {},
          MI = JI * II.lk.Qx.Nx,
          uI = (II, JI) => {
            II.blocks.forEach((II => {
              II.ViI.LpI(JI), II.AiI.LpI(JI), II.wpI.forEach((II => II.LpI(JI))), II.blocks && uI(II, JI)
            }))
          },
          xI = (II, JI) => {
            var iI = new EI.j(II[0], II[1], II[2]),
              pI = new EI.j(II[0] + JI, II[1] + JI, II[2] + JI);
            return new yJ.e(iI, pI, void 0, void 0, void 0, wI)
          };
        rI = ii(iI, pI, II.lk, xI, ((II, JI) => {
          for (var iI = 0; iI < gI.length; iI++) {
            var pI = gI[iI];
            pI.isEnabled(!1) && (Ei(pI, JI) && nJ.d.prototype.push.call(II, pI))
          }
        }))
      }
    }

    function wi(II) {
      const {
        holderPosition: JI,
        holderRotation: iI,
        E_: pI,
        fov: rI,
        near: mI,
        far: EI
      } = II.model.m_, gI = II.ApI;
      gI.position.WiI(JI[0], JI[1], JI[2]), gI.rotation.WiI(iI[0], iI[1], iI[2]);
      const wI = II.camera;
      wI.position.WiI(pI[0], pI[1], pI[2]), wI.fov = rI, wI.minZ = mI, wI.maxZ = EI
    }

    function Mi(II) {
      const JI = II.DH(),
        iI = JI,
        pI = iI._gl;
      if (!pI || iI.hC < 2 || JI.KU || pI.getParameter(pI.DEPTH_BITS) < 24) return !1;
      const rI = II._renderingManager,
        mI = rI.getRenderingGroup(-1),
        EI = rI.getRenderingGroup(0),
        gI = XJ.d.prototype.render;
      return mI.render = function(II, JI, iI, pI, rI, mI, wI, MI, uI) {
        (II || EI._empty) && gI.call(this, II, JI, iI, pI, rI, mI, wI, MI, uI)
      }, EI.render = function(II, iI, rI, EI) {
        let wI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          MI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          xI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          kI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          eI = arguments.length > 8 ? arguments[8] : void 0;
        II ? gI.call(this, II, iI, rI, EI, wI, MI, xI, kI, eI) : (JI.setAlphaMode(uI.c.ALPHA_DISABLE), gI.call(this, null, !1, !1, EI, wI, MI, xI, !1), mI._empty || (pI.depthRange(1, 1), gI.call(mI, null, iI, rI, EI, wI, MI, xI, kI, eI), pI.depthRange(0, 1)), gI.call(this, null, iI, rI, EI, !1, !1, !1, kI, eI))
      }, !0
    }

    function ui(II, JI) {
      return [JI, ZJ.e].map(((JI, iI) => {
        const pI = new rI.c("light", EI.j.FromArray(JI), II);
        return pI.diffuse = mI.c.FromArray([1, 1, 1]), pI.specular = mI.c.FromArray([1, 1, 1]), pI.intensity = ZJ.b[iI], pI
      }))
    }
    class xi extends wI.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(II) {
        var JI;
        this.heldTexture = II, this.particleTexture = null !== (JI = null === II || void 0 === II ? void 0 : II.mirror) && void 0 !== JI ? JI : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        II && (this.particleTexture = null, (0, MI.v)(this.heldTexture), this.heldTexture = null), super.dispose(II, JI, iI)
      }
    }

    function ki(II, JI, iI, pI) {
      return JI && !JI.failed ? JI.uB(iI, pI) : new xi(iI, pI, II)
    }
    const ei = new WeakMap;

    function Pi(II, JI, iI) {
      var pI;
      let rI = null !== (pI = ei.get(II)) && void 0 !== pI ? pI : null;
      return !rI && II.DH().hC >= 2 && (rI = new MJ(II, (JI => {
        console.error(`Particle programs failed in scene ${II.uid}: ${JI}`)
      })), ei.set(II, rI)), ki(II, rI, JI, iI)
    }
    const Di = pI.b.Zero();
    const Li = {
      opI: function(II, JI) {
        return new xJ(II, JI.xG, {
          preserveDrawingBuffer: JI.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      GpI: function(II, JI) {
        ! function(II, JI, iI) {
          const pI = new qJ.e(II.engine);
          II.ip = pI, pI.detachControl(), pI.autoClear = !1, HJ.d.MIN_RENDERINGGROUPS = -1;
          for (let mI = HJ.d.MIN_RENDERINGGROUPS; mI <= 1; mI++) pI.setRenderingOrder(mI, XJ.d.PainterSortCompare, XJ.d.PainterSortCompare, XJ.d.PainterSortCompare);
          pI.setRenderingAutoClearDepthStencil(0, !1), LJ.d.Enabled = !1, II.CpI = new gi(II, Math.round(JI.FpI)), II.ApI = new DJ.b("camHolder", pI), II.camera = new PJ.c("camera", new EI.j(0, 0, 0), pI), II.camera.parent = II.ApI, wi(II), (0, ZJ.i)(II, ((II, JI, iI) => (0, hJ.f)(JI, iI, II.ip))), pI.clearColor = mI.e.FromArray(JI.clearColor), pI.ambientColor = mI.c.FromArray(JI.ambientColor);
          const rI = iI(pI, JI.bpI);
          pI.onNewLightAddedObservable.add((II => {
            rI.some((JI => JI === II)) || console.error(`Light "${II.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), pI.skipPointerMovePicking = !0
        }(II, JI, ui), Mi(II.ip)
      },
      NpI: wi,
      setBabylonFog: function(II, JI, iI, pI) {
        const rI = II.ip;
        rI.fogMode = 3, rI.fogStart = JI, rI.fogEnd = iI, rI.fogColor.set(pI[0], pI[1], pI[2])
      },
      fpI: function(II, JI, iI) {
        return II.engine.hC >= 2 && !II.spI && (II.spI = new MJ(II.ip, II.tpI)), ki(II.ip, II.spI, JI, iI)
      },
      TpI: function(II, JI) {
        II.ip.uC.forEach((iI => {
          if (iI instanceof gJ) return void iI.aiI(JI, II.lk.TP);
          const pI = iI;
          if (pI.emitter.getConnectedParticleSystems)
            for (const II of pI._particles) II.position.set(II.position.x - JI[0], II.position.y - JI[1], II.position.z - JI[2]);
          else {
            if (!pI.worldOffset) throw new Error("Particle system has no world offset");
            pI.worldOffset.x = -II.lk.TP[0], pI.worldOffset.y = -II.lk.TP[1], pI.worldOffset.z = -II.lk.TP[2]
          }
        }))
      },
      linesFromArrays: function(II, JI, iI) {
        const pI = new gI.e(JI, II.ip, null, void 0, void 0, !1);
        return (0, hJ.d)(JI, iI, II.ip, pI), pI
      },
      ppI: vJ,
      SpI: function(II, JI) {
        return Di.origin.WU(JI.origin), Di.direction.WU(JI.direction), Di.length = JI.length, Di.epsilon = JI.epsilon, Di.SpI(II, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);