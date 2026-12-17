export const id = 0;
export const ids = [0];
export const modules = {
  66289: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      addBabylonLights: () => we,
      createSceneParticleSystem: () => le,
      default: () => We
    });
    var nU = eU(66294),
      FU = (eU(43533), eU(45951), eU(44035), eU(66304)),
      OU = eU(43960),
      pU = eU(43966),
      KU = eU(66312),
      TU = eU(66321),
      wU = eU(45219),
      qU = (eU(45955), eU(66333)),
      uU = eU(66327),
      AU = eU(45151);
    const lU = new Map([
      [0, AU.d.ALPHA_ONEONE],
      [1, AU.d.ALPHA_COMBINE],
      [2, AU.d.ALPHA_ADD],
      [3, AU.d.ALPHA_MULTIPLY],
      [-1, AU.d.ALPHA_SUBTRACT]
    ]);

    function JU(UU) {
      var jU;
      return null !== (jU = lU.get(UU)) && void 0 !== jU ? jU : UU
    }
    const WU = [3, 2],
      aU = new Map;

    function zU(UU) {
      if (4 === UU) return WU;
      let jU = aU.get(UU);
      return jU || (jU = [UU], aU.set(UU, jU)), jU
    }
    var fU = eU(43404);
    const tU = 16,
      HU = 256,
      DU = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      RU = 256,
      LU = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        xW: 156,
        remap: 220
      },
      SU = [LU.colorCount, LU.velocityCount, LU.remapCount, LU.ramp],
      cU = "gpuParticles",
      NU = "gpuParticlesSummed",
      XU = LU,
      oU = UU => UU / 4,
      EU = (UU, jU, eU, nU) => Array.from({
        length: jU
      }, ((FU, OU) => `(${((UU,jU,eU)=>0===jU?`${UU} < 1`:jU===eU-1?`${UU} >= ${jU}`:`${UU} == ${jU}`)(UU,OU,jU)} ? ${eU(OU)} : ${nU})`)).join("\n\t\t+ "),
      BU = (UU, jU, eU) => `vec4 ${UU}(int i) {\n\treturn ${EU("i",eU,(UU=>`gpuParticleSystem[${jU+UU}]`),"vec4(0.0)")};\n}\n`,
      ZU = `\n${BU("colorPositionsAt",oU(XU.colorPositions),4)}\n${BU("color1At",oU(XU.color1),tU)}\n${BU("color2At",oU(XU.color2),tU)}\n${BU("velocityAt",oU(XU.xW),tU)}\n${BU("remapStopAt",oU(XU.remap),tU)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${EU("j",4,(UU=>`v[${UU}]`),"0.0")};\n}\n`,
      rU = (UU, jU, eU, nU) => UU ? `${eU}(${nU})` : `gpuParticleSystem[${jU} + ${nU}]`,
      YU = UU => `gpuParticleSystem[${UU>>2}].${"xyzw"[3&UU]}`,
      IU = UU => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${oU(XU.colorPositions)}\n#define COLOR1 ${oU(XU.color1)}\n#define COLOR2 ${oU(XU.color2)}\n#define VELOCITY ${oU(XU.xW)}\n#define REMAP ${oU(XU.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${YU(XU.gravity)}, ${YU(XU.gravity+1)}, ${YU(XU.gravity+2)}); }\nint colorCount() { return int(${YU(XU.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${oU(XU.colorDead)}]; }\nint velocityCount() { return int(${YU(XU.velocityCount)}); }\nint remapCount() { return int(${YU(XU.remapCount)}); }\n${UU?ZU:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${UU?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${rU(UU,"COLOR1","color1At","i")}, ${rU(UU,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${rU(UU,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${rU(UU,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${rU(UU,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${rU(UU,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${rU(UU,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${rU(UU,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${rU(UU,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      GU = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    fU.e.ShadersStore[`${cU}VertexShader`] = IU(!1), fU.e.ShadersStore[`${cU}PixelShader`] = GU, fU.e.ShadersStore[`${NU}VertexShader`] = IU(!0), fU.e.ShadersStore[`${NU}PixelShader`] = GU;
    const hU = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      VU = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var yU = eU(43562);
    class iU {
      constructor(UU) {
        this.capacity = UU, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const jU = Math.max(1, UU);
        this.records = new Float32Array(16 * jU), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(jU).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(UU) {
        const jU = this.capacity;
        for (let eU = 0; eU < jU; eU++) {
          const eU = this.cursor;
          if (this.cursor = eU + 1 === jU ? 0 : eU + 1, this.deaths[eU] <= UU) return eU
        }
        return -1
      }
      written(UU, jU) {
        this.deaths[UU] = jU, UU >= this.highWater && (this.highWater = UU + 1), this.uploadFrom < 0 ? (this.uploadFrom = UU, this.uploadTo = UU + 1) : UU >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, UU + 1) : this.wrapTo = Math.max(this.wrapTo, UU + 1)
      }
      shiftTimes(UU) {
        const jU = this.records,
          eU = 16 * this.highWater;
        for (let nU = DU.time; nU < eU; nU += 16) jU[nU] -= UU;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(UU) {
        this.uploadFrom >= 0 && (UU(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && UU(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(UU) {
        let jU = 0;
        for (let eU = 0; eU < this.highWater; eU++) this.deaths[eU] > UU && jU++;
        return jU
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var gU = eU(66325),
      QU = eU(66331);
    class CU {
      constructor() {
        this.particleEmitterType = new QU.c, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = pU.h.Zero(), this.worldOffset = new pU.h(0, 0, 0), this.color1 = new OU.e(1, 1, 1, 1), this.color2 = new OU.e(1, 1, 1, 1), this.colorDead = new OU.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var UU;
        return null !== (UU = mU(this).direction1) && void 0 !== UU ? UU : pU.h.Zero()
      }
      set direction1(UU) {
        const jU = mU(this);
        jU.direction1 && (jU.direction1 = UU)
      }
      get direction2() {
        var UU;
        return null !== (UU = mU(this).direction2) && void 0 !== UU ? UU : pU.h.Zero()
      }
      set direction2(UU) {
        const jU = mU(this);
        jU.direction2 && (jU.direction2 = UU)
      }
      get minEmitBox() {
        var UU;
        return null !== (UU = mU(this).minEmitBox) && void 0 !== UU ? UU : pU.h.Zero()
      }
      set minEmitBox(UU) {
        const jU = mU(this);
        jU.minEmitBox && (jU.minEmitBox = UU)
      }
      get maxEmitBox() {
        var UU;
        return null !== (UU = mU(this).maxEmitBox) && void 0 !== UU ? UU : pU.h.Zero()
      }
      set maxEmitBox(UU) {
        const jU = mU(this);
        jU.maxEmitBox && (jU.maxEmitBox = UU)
      }
      createBoxEmitter(UU, jU, eU, nU) {
        const FU = new QU.c;
        return this.particleEmitterType = FU, FU.direction1 = UU, FU.direction2 = jU, FU.minEmitBox = eU, FU.maxEmitBox = nU, FU
      }
      addColorGradient(UU, jU, eU) {
        return this.colorGradients ??= [], this.colorGradients.push(new gU.e(UU, jU, eU)), this.colorGradients.sort(kU), this
      }
      removeColorGradient(UU) {
        return sU(this.colorGradients, UU), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(UU, jU, eU) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new gU.h(UU, jU, eU)), this.velocityGradients.sort(kU), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(UU, jU, eU) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new gU.h(UU, jU, eU)), this.colorRemapGradients.sort(kU), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(UU, jU) {
        return this.rampGradients ??= [], this.rampGradients.push(new gU.g(UU, jU)), this.rampGradients.sort(kU), this
      }
      removeRampGradient(UU) {
        return sU(this.rampGradients, UU), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function mU(UU) {
      return UU.particleEmitterType
    }

    function kU(UU, jU) {
      return UU.gradient < jU.gradient ? -1 : UU.gradient > jU.gradient ? 1 : 0
    }

    function sU(UU, jU) {
      const eU = UU ? UU.findIndex((UU => UU.gradient === jU)) : -1;
      eU >= 0 && UU.splice(eU, 1)
    }
    class bU extends CU {
      constructor(UU, jU, eU) {
        super(), this.name = UU, this.host = eU, this.onDispose = MU, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = pU.h.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.ll = !1, this.emitterMatrix = new pU.b, this.inverseEmitterMatrix = new pU.b, this.spawned = {
          position: new pU.h,
          direction: new pU.h
        }, this.ring = new iU(jU)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(UU) {
        var jU;
        null === (jU = this.emitterDisposed) || void 0 === jU || jU.remove(), this.emitterDisposed = null, this.emitterValue = UU, UU && xU(UU) && (this.emitterDisposed = UU.l_.add((() => {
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
        return !this.ll && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var UU;
        let jU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.ll || (this.ll = !0, null === (UU = this.emitterDisposed) || void 0 === UU || UU.remove(), this.emitterDisposed = null, jU && ((0, wU.q)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(UU) {
        const jU = this.emitter;
        return !!jU && !(xU(jU) && !jU.isEnabled()) && this.animate(UU)
      }
      animate(UU) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const jU = this.updateSpeed * UU;
        let eU;
        return this.manualEmitCount > -1 ? (eU = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (eU = this.emitRate * jU | 0, this.newPartsExcess += this.emitRate * jU - eU), this.newPartsExcess > 1 && (eU += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (eU = 0), this.alive = this.liveUntil > this.time, this.time += jU, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), eU > 0 && this.spawn(eU), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.ll && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var UU;
        return this.started = !1, null === (UU = this.onAnimationEnd) || void 0 === UU || UU.call(this), !!this.ll || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(UU, jU) {
        UU[jU] = this.anchor[0] + this.shift[0] + this.worldOffset.x, UU[jU + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, UU[jU + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      GeU(UU, jU) {
        this.emitterValue && xU(this.emitterValue) ? (this.shift[0] -= UU[0], this.shift[1] -= UU[1], this.shift[2] -= UU[2]) : this.worldOffset.set(-jU[0], -jU[1], -jU[2])
      }
      spawn(UU) {
        var jU, eU;
        const nU = this.emitterValue,
          FU = xU(nU) ? nU.getWorldMatrix() : pU.b.TranslationToRef(nU.x, nU.y, nU.z, this.emitterMatrix);
        FU.invertToRef(this.inverseEmitterMatrix);
        const {
          position: OU,
          direction: KU
        } = this.spawned, TU = this.spawned, wU = this.ring, qU = this.liveUntil <= this.time;
        qU && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, wU.restart());
        const {
          records: uU,
          recordBits: AU
        } = wU, lU = DU, JU = null === (jU = this.getColorGradients()) || void 0 === jU ? void 0 : jU[0], WU = JU ? JU.color1 : this.color1, aU = JU ? null !== (eU = JU.color2) && void 0 !== eU ? eU : JU.color1 : this.color2;
        for (let pU = 0; pU < UU; pU++) {
          const UU = wU.freeSlot(this.time);
          if (UU < 0) break;
          const jU = (0, yU.u)(this.minLifeTime, this.maxLifeTime),
            eU = (0, yU.u)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(FU, OU, TU, !1), this.particleEmitterType.startDirectionFunction(FU, KU, TU, !1, this.inverseEmitterMatrix), 0 === eU ? KU.set(0, 0, 0) : KU.scaleInPlace(eU);
          const nU = (0, yU.u)(this.minSize, this.maxSize);
          qU && 0 === pU && (this.anchor[0] = OU.x, this.anchor[1] = OU.y, this.anchor[2] = OU.z);
          const JU = 16 * UU;
          uU[JU + lU.position] = OU.x - this.anchor[0] - this.shift[0], uU[JU + lU.position + 1] = OU.y - this.anchor[1] - this.shift[1], uU[JU + lU.position + 2] = OU.z - this.anchor[2] - this.shift[2], uU[JU + lU.time] = this.time - this.epoch, uU[JU + lU.direction] = KU.x, uU[JU + lU.direction + 1] = KU.y, uU[JU + lU.direction + 2] = KU.z, uU[JU + lU.lifeTime] = jU, uU[JU + lU.size] = nU, AU[JU + lU.seed] = 4294967296 * Math.random() >>> 0;
          const zU = Math.random();
          uU[JU + lU.colour] = WU.r + (aU.r - WU.r) * zU, uU[JU + lU.colour + 1] = WU.g + (aU.g - WU.g) * zU, uU[JU + lU.colour + 2] = WU.b + (aU.b - WU.b) * zU, uU[JU + lU.colour + 3] = WU.a + (aU.a - WU.a) * zU;
          const fU = this.time + jU;
          fU > this.liveUntil && (this.liveUntil = fU), wU.written(UU, fU)
        }
      }
    }

    function MU() {}

    function xU(UU) {
      return void 0 !== UU.position
    }

    function vU(UU, jU, eU, nU) {
      const FU = LU;
      jU.fill(0), UU.gravity.toArray(jU, FU.gravity), UU.colorDead.toArray(jU, FU.colorDead), eU[FU.ramp] = UU.useRampGradients ? 1 : 0;
      const OU = UU.getColorGradients(),
        pU = ej(UU, OU, "colour", nU);
      eU[FU.colorCount] = pU;
      for (let AU = 0; AU < pU; AU++) {
        var KU;
        const UU = OU[nj(OU, AU)];
        jU[FU.colorPositions + AU] = UU.gradient, UU.color1.toArray(jU, FU.color1 + 4 * AU), (null !== (KU = UU.color2) && void 0 !== KU ? KU : UU.color1).toArray(jU, FU.color2 + 4 * AU)
      }
      const TU = UU.getVelocityGradients(),
        wU = ej(UU, TU, "xW", nU);
      eU[FU.velocityCount] = wU;
      for (let AU = 0; AU < wU; AU++) pj(jU, FU.xW + 4 * AU, TU[nj(TU, AU)]);
      const qU = UU.useRampGradients ? UU.getColorRemapGradients() : null,
        uU = ej(UU, qU, "colour remap", nU);
      eU[FU.remapCount] = uU;
      for (let AU = 0; AU < uU; AU++) pj(jU, FU.remap + 4 * AU, qU[nj(qU, AU)])
    }
    const PU = [];

    function dU(UU, jU) {
      return Uj(UU, PU), !Oj(PU, jU.key) && (jU.key.length = 0, jU.key.push(...PU), jU.key.length > 0 && function(UU, jU) {
        for (let eU = 0; eU < HU; eU++) gU.i.GetCurrentGradient(eU / HU, UU, ((UU, jU, eU) => {
          OU.c.LerpToRef(UU.color, jU.color, eU, jj)
        })), jU[4 * eU] = 255 * jj.r, jU[4 * eU + 1] = 255 * jj.g, jU[4 * eU + 2] = 255 * jj.b, jU[4 * eU + 3] = 255
      }(UU.getRampGradients(), jU.texels), !0)
    }

    function Uj(UU, jU) {
      jU.length = 0;
      const eU = UU.useRampGradients ? UU.getRampGradients() : null;
      if (null !== eU && void 0 !== eU && eU.length) {
        jU.push(eU.length);
        for (const UU of eU) jU.push(UU.gradient, UU.color.r, UU.color.g, UU.color.b)
      }
    }
    const jj = new OU.c;

    function ej(UU, jU, eU, nU) {
      return jU ? jU.length > tU ? (nU(`particleStops:${eU}`, `GPU particles use the first 2 and last 14 of more than 16 ${eU} gradient stops (${UU.name})`), tU) : jU.length : 0
    }

    function nj(UU, jU) {
      return jU < 2 || UU.length <= tU ? jU : UU.length - tU + jU
    }
    const Fj = new Float32Array(284);
    new Uint32Array(Fj.buffer);

    function Oj(UU, jU) {
      if (UU.length !== jU.length) return !1;
      for (let eU = 0; eU < UU.length; eU++)
        if (UU[eU] !== jU[eU]) return !1;
      return !0
    }

    function pj(UU, jU, eU) {
      var nU;
      UU[jU] = eU.gradient, UU[jU + 1] = eU.factor1, UU[jU + 2] = null !== (nU = eU.factor2) && void 0 !== nU ? nU : eU.factor1
    }
    class Kj extends bU {
      constructor(UU, jU, eU, nU) {
        super(UU, jU, eU), this.renderer = eU, this.OF = nU, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (UU, jU) => {
          const {
            engine: eU
          } = this, nU = eU._gl;
          eU._bindTextureDirectly(nU.TEXTURE_2D, this.records, !0), eU._unpackFlipY(!1);
          const FU = this.ring.recordBits;
          for (let OU = UU; OU < jU;) {
            const UU = Math.floor(OU / RU),
              eU = Math.min(jU, (UU + 1) * RU);
            nU.texSubImage2D(nU.TEXTURE_2D, 0, OU % RU * 4, UU, 4 * (eU - OU), 1, nU.RGBA_INTEGER, nU.UNSIGNED_INT, FU, 16 * OU), OU = eU
          }
          eU._bindTextureDirectly(nU.TEXTURE_2D, null)
        }, this.id = UU;
        const FU = nU.ZH();
        this.engine = FU;
        const OU = Math.max(1, jU),
          pU = Math.min(OU, RU);
        this.records = FU.createRawTexture(null, 4 * pU, Math.ceil(OU / pU), qU.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, qU.b.TEXTURE_NEAREST_SAMPLINGMODE, null, qU.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.OF.getAnimationRatio() || 1;
        const jU = this.OF.getFrameId();
        if (jU === this.animatedFrame) return !1;
        const eU = super.animate(UU);
        return eU && (this.animatedFrame = jU, this.ring.takeUploads(this.uploadSlots)), eU
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(UU) {
        vU(this, this.uniforms, this.uniformBits, UU);
        for (const eU of SU) this.uniforms[eU] = this.uniformBits[eU];
        var jU;
        dU(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (jU = this.ramp) || void 0 === jU || jU.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = uU.c.CreateRGBATexture(this.rampTexels.texels, HU, 1, this.OF, !1, !1, qU.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var UU;
        this.records.dispose(), null === (UU = this.ramp) || void 0 === UU || UU.dispose(), this.ramp = null
      }
    }
    const Tj = "the context was lost before the programs linked";
    class wj {
      constructor(UU, jU) {
        this.OF = UU, this.reportFailure = jU, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = cU, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const jU = new Set;
          return (eU, nU) => {
            jU.has(eU) || (jU.add(eU), console.warn(UU + nU))
          }
        }(), this.engine = UU.ZH(), this.whiteRamp = uU.c.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, UU, !1, !1, qU.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const eU = this.linkPair(cU),
          nU = null !== eU && eU !== Tj ? this.linkPair(NU) : eU;
        null === nU && null !== eU ? (console.warn(`GPU particles link their fallback here: ${eU}`), this.reportFailure(eU, !0)) : null !== nU && this.fail(nU === Tj ? Tj : null !== eU && void 0 !== eU ? eU : nU)
      }
      qP(UU, jU) {
        const eU = RU * this.engine.getCaps().maxTextureSize;
        jU > eU && this.warnOnce(`capacity:${UU}`, `particle system ${UU} holds ${eU} particles, not ${jU}: its records texture's limit`);
        const nU = new Kj(UU, Math.min(jU, eU), this, this.OF);
        return this.OF.addParticleSystem(nU), nU
      }
      canDraw(UU) {
        var jU, eU;
        if (this.failed || null === (jU = UU.texture) || void 0 === jU || null === (eU = jU.mirror) || void 0 === eU || !eU.isReady()) return !1;
        for (const nU of zU(UU.blendMode))
          if (!this.effectFor(nU).isReady()) return !1;
        return !0
      }
      disposeStopped(UU) {
        this.OF._toBeDisposed.push(UU)
      }
      remove(UU) {
        this.OF.removeParticleSystem(UU), UU.releaseGl()
      }
      render(UU) {
        var jU;
        if (!UU.isReady() || !UU.hasLiveParticles()) return 0;
        const {
          engine: eU,
          OF: nU,
          frame: FU
        } = this;
        UU.prepareDraw(this.warnOnce), UU.drawOffset(FU, 0), FU[3] = UU.drawTime();
        const OU = UU.ring.drawStart(),
          pU = UU.ring.drawCount(),
          KU = null !== (jU = UU.ramp) && void 0 !== jU ? jU : this.whiteRamp;
        eU.setState(!1);
        for (const TU of zU(UU.blendMode)) {
          const jU = this.effectFor(TU);
          eU.enableEffect(jU), jU.setTexture("gpuParticleTexture", UU.texture.mirror), jU.setTexture("gpuParticleRampTexture", KU), jU._bindTexture("gpuParticleRecords", UU.records), jU.setMatrix("gpuParticleView", nU.getViewMatrix()), jU.setMatrix("gpuParticleProjection", nU.getProjectionMatrix()), jU.setFloatArray4("gpuParticleSystem", UU.uniforms), jU.setFloat4("gpuParticleFrame", FU[0], FU[1], FU[2], FU[3]), jU.setFloat2("gpuParticleRange", OU, pU), jU.setFloat("gpuParticleRamp", UU.uniforms[LU.ramp]), eU.bindBuffers(this.vertexBuffers, null, jU), eU.setAlphaMode(JU(TU)), eU.drawArraysType(qU.b.MATERIAL_TriangleStripDrawMode, 0, 4, pU), jU._bindTexture("gpuParticleRecords", null)
        }
        return eU.setAlphaMode(qU.b.ALPHA_DISABLE), pU
      }
      linkPair(UU) {
        this.shader = UU, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(UU, ""), this.multiplyEffect = this.createEffect(UU, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(UU) {
        const jU = UU.getPipelineContext(),
          eU = this.gl();
        eU && null === this.pairFailure && (!jU || jU.isParallelCompiled && !jU.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : jU.isParallelCompiled && jU.program && (eU.getProgramParameter(jU.program, eU.LINK_STATUS) || this.programFailed(function(UU, jU, eU) {
          if (UU.isContextLost()) return Tj;
          for (const [nU, FU] of [
              ["VERTEX SHADER", jU.vertexShader],
              ["FRAGMENT SHADER", jU.fragmentShader]
            ]) {
            const jU = FU && !UU.getShaderParameter(FU, UU.COMPILE_STATUS) ? UU.getShaderInfoLog(FU) : null;
            if (jU) return `${nU} ${jU}`
          }
          return UU.getProgramInfoLog(eU) || "a program did not link"
        }(eU, jU, jU.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(UU) {
        return 3 === UU ? this.multiplyEffect : this.effect
      }
      createEffect(UU, jU) {
        return this.engine.createEffect(UU, [], hU, VU, jU, void 0, void 0, ((jU, eU) => {
          var nU;
          UU === this.shader && this.programFailed(null !== (nU = this.gl()) && void 0 !== nU && nU.isContextLost() ? Tj : function(UU) {
            const jU = UU.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(jU) ? "a program failed, its log not in this browser's stack" : jU.replace(/^Error: /, "")
          }(eU))
        }))
      }
      programFailed(UU) {
        this.linkingPair ? this.pairFailure ??= UU : this.fail(UU)
      }
      fail(UU) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${UU}`), this.reportFailure(UU, !1);
          for (const UU of this.OF.cX.slice()) UU instanceof Kj && UU.disposeOnStop && UU.dispose()
        }
      }
    }
    var qj = eU(43370);
    class uj extends qj.b {
      createEffect() {
        const UU = super.createEffect(...arguments);
        return lj(UU), Aj.has(UU) || (Aj.add(UU), UU.onCompileObservable.add((() => {
          lj(UU)
        }))), UU
      }
    }
    const Aj = new WeakSet;

    function lj(UU) {
      UU._vertexSourceCodeBeforeMigration = "", UU._fragmentSourceCodeBeforeMigration = ""
    }
    var Jj = eU(43796),
      Wj = eU(45085),
      aj = eU(43505),
      zj = eU(43752),
      fj = eU(43743),
      tj = eU(43657),
      Hj = eU(46005),
      Dj = eU(45390),
      Rj = eU(66340),
      Lj = eU(66347),
      Sj = eU(66353),
      cj = eU(43691),
      Nj = eU(45336),
      Xj = eU(45331),
      oj = eU(43890);
    new Uint8Array(0), new Uint8Array(0);
    const Ej = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function Bj(UU) {
      if (UU.visibility < 1 || !UU.isVisible || !UU.isEnabled() || UU.metadata[Ej] || !UU.isReady()) return !0;
      const jU = UU.FX;
      if (!jU || 0 === jU.length) return !0;
      for (let eU = 0; eU < jU.length; eU++) {
        const nU = jU[eU],
          FU = nU.meU();
        if (!FU || !FU.isReadyForSubMesh(UU, nU, !1)) return !0
      }
      return !1
    }
    class Zj {
      constructor(UU, jU) {
        this.sA = UU, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, jU.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Bu(UU) {
        var jU;
        const eU = this.armed;
        if (this.armed = !1, this.vis = null, !eU) return !1;
        this.culled = 0;
        const {
          sA: nU
        } = this, FU = null === (jU = nU.lE) || void 0 === jU ? void 0 : jU.visibility;
        if (!FU || !UU || nU.hu.sE) return !1;
        if (!(nU.Cu.seU[0] >= 4)) return !1;
        const OU = UU.getProjectionMatrix().m;
        if (0 !== OU[15]) return !1;
        const pU = nU.cJ,
          KU = UU.globalPosition,
          TU = this.eye;
        return TU[0] = KU.x + pU[0], TU[1] = KU.y + pU[1], TU[2] = KU.z + pU[2], !!FU.eyeClear(TU[0], TU[1], TU[2], UU.minZ, OU, nU.Cu) && (this.vis = FU, this.passable.clear(), this.count = 0, !0)
      }
      see(UU, jU) {
        const eU = this.count++;
        if (eU === this.cellSlots.length) {
          const UU = new Int32Array(2 * eU);
          UU.set(this.cellSlots), this.cellSlots = UU
        }
        this.cellSlots[eU] = jU, this.meshes[eU] = UU
      }
      seeThrough(UU) {
        this.passable.add(UU)
      }
      finish(UU, jU) {
        const {
          vis: eU,
          eye: nU,
          meshes: FU,
          count: OU,
          cellSlots: pU
        } = this, {
          Cu: KU
        } = this.sA, [TU, wU] = KU.seU, qU = null !== eU && eU.update(nU[0], nU[1], nU[2], KU.Eu, TU, wU, this.passable);
        let uU = 0;
        for (let AU = 0; AU < OU; AU++) {
          const nU = FU[AU];
          if (qU) {
            const UU = 3 * pU[AU];
            if (UU >= 0 && !eU.isDrawn(jU[UU], jU[UU + 1], jU[UU + 2])) {
              uU++;
              continue
            }
          }
          cj.e.prototype.push.call(UU, nU)
        }
        FU.fill(null, 0, OU), this.count = 0, this.vis = null, this.culled = uU
      }
    }
    const rj = [0, 2, 4, 1, 3, 5, 0, 2],
      Yj = [1, 0, 3, 2, 5, 4];
    for (let ae = 6; ae < rj.length; ae++)
      if (rj[ae] !== rj[ae - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Ij = rj.length + 1;
    (() => {
      const UU = [];
      for (let jU = 0; jU < 6; jU++) UU[rj[jU]] = jU
    })();

    function Gj(UU, jU) {
      return .0625 + .015625 * UU * UU / jU
    }

    function hj(UU, jU, eU, nU, FU) {
      const OU = Ij;
      return function(UU, jU, eU, nU, FU, OU, pU, KU, TU, wU) {
        return (pU <= UU - wU ? 0 : 1) | (pU >= jU + wU ? 0 : 2) | (KU <= eU - wU ? 0 : 4) | (KU >= nU + wU ? 0 : 8) | (TU <= FU - wU ? 0 : 16) | (TU >= OU + wU ? 0 : 32)
      }(UU[OU], UU[OU + 1], UU[OU + 2], UU[OU + 3], UU[OU + 4], UU[OU + 5], jU, eU, nU, FU)
    }(() => {
      const UU = [];
      for (let jU = 0; jU < rj.length; jU++) {
        let eU = 0;
        for (let nU = jU + 1; nU <= rj.length; nU++) {
          const FU = 1 << rj[nU - 1];
          if (eU & FU) break;
          eU |= FU, UU.push({
            start: jU,
            end: nU,
            aU: eU
          })
        }
      }
    })();
    let Vj = 0;

    function yj(UU, jU, eU) {
      let nU = -1,
        FU = 0;
      for (let OU = 0; OU < 6; OU++) {
        const eU = UU[OU],
          pU = UU[OU + 1];
        pU > eU && jU & 1 << Yj[OU] && (nU < 0 && (nU = eU), FU = pU)
      }
      return nU < 0 ? (eU[0] = 0, eU[1] = 0, 0) : (eU[0] = nU, eU[1] = FU - nU, FU - nU)
    }
    class ij {
      constructor(UU, jU) {
        this.ou = UU, this.engine = jU, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(UU, jU) {
        if (!jU) return;
        const eU = jU.getProjectionMatrix().m,
          nU = 0 === Vj && 0 === eU[15],
          FU = jU.globalPosition,
          {
            engine: OU
          } = this,
          pU = nU ? function(UU, jU, eU) {
            return Math.min(Math.abs(UU[0] * jU), Math.abs(UU[5] * eU)) / 2
          }(eU, OU.getRenderWidth(), OU.getRenderHeight()) : 0;
        FU.x === this.eyeX && FU.y === this.eyeY && FU.z === this.eyeZ && pU === this.focalPx && nU === this.culling || (this.epoch++, this.eyeX = FU.x, this.eyeY = FU.y, this.eyeZ = FU.z, this.focalPx = pU, this.culling = nU);
        const {
          epoch: KU,
          range: TU
        } = this, wU = this.ou / 2, qU = wU * Math.sqrt(3), uU = UU.data, AU = UU.length;
        let lU = 0;
        for (let WU = 0; WU < AU; WU++) {
          const UU = uU[WU],
            jU = UU._noaFaceGroups;
          if (jU && (UU._noaFaceEpoch !== KU || UU._noaFaceMaterial !== UU.material)) {
            UU._noaFaceEpoch = KU, UU._noaFaceMaterial = UU.material;
            const eU = UU.FX,
              OU = eU && 1 === eU.length ? eU[0] : null;
            let uU = -1;
            if (nU && OU && ((JU = UU.material) && JU.backFaceCulling && (0 === JU.transparencyMode || 1 === JU.transparencyMode))) {
              const eU = UU.position,
                nU = FU.x - eU.x,
                OU = FU.y - eU.y,
                KU = FU.z - eU.z,
                TU = nU - wU,
                AU = OU - wU,
                lU = KU - wU;
              uU = hj(jU, nU, OU, KU, Gj(Math.sqrt(TU * TU + AU * AU + lU * lU) + qU, pU))
            }
            if (OU && uU !== UU._noaFaceMask) {
              UU._noaFaceMask = uU;
              let eU = 0,
                nU = jU[6]; - 1 !== uU && (nU = yj(jU, uU, TU), eU = TU[0]), UU._noaFaceCount = nU, OU.indexStart = 6 * eU, OU.indexCount = 6 * nU, OU.setBoundingInfo(UU.e_())
            }
          }
          jU && 0 === UU._noaFaceCount || (uU[lU++] = UU)
        }
        var JU;
        UU.length = lU
      }
    }
    var gj = eU(45352),
      Qj = eU(43867),
      Cj = eU(66359),
      mj = eU(43874),
      kj = eU(43807);
    let sj = 1;
    const bj = new WeakSet;

    function Mj() {
      return sj
    }

    function xj() {
      sj = sj >= 1073741823 ? 1 : sj + 1
    }

    function vj(UU) {
      const jU = UU.metadata;
      if (!jU || !0 !== jU[Xj.g]) return;
      const eU = jU[Xj.k],
        nU = null === eU || void 0 === eU ? void 0 : eU._noaStamps;
      if (!eU || !nU) return;
      const FU = eU.entries.indexOf(UU);
      FU >= 0 && (nU[FU] = 0)
    }

    function Pj(UU) {
      const jU = UU.FX;
      for (let eU = 0; eU < jU.length; eU++) {
        const UU = jU[eU].meU();
        if (UU && !UU.isFrozen) return !1
      }
      for (let eU = 0; eU < jU.length; eU++) {
        const UU = jU[eU].meU();
        UU && bj.add(UU)
      }
      return !0
    }
    let dj = !1;
    const Ue = new WeakSet;

    function je(UU, jU) {
      const eU = UU[jU];
      if ("function" !== typeof eU) throw new Error(`terrainDrawState: Babylon has no ${jU} to hook`);
      return eU
    }

    function ee(UU, jU, eU, nU, FU) {
      const OU = eU.Cu.Eu,
        pU = new Map;
      let KU = 0;
      const TU = new Zj(eU, UU),
        wU = new ij(OU, UU.ZH());
      ! function(UU) {
        if (Ue.has(UU) || (Ue.add(UU), UU.onContextLostObservable.add(xj), UU.BeU.add(xj)), dj) return;
        dj = !0;
        const jU = Cj.b.prototype,
          eU = je(jU, "_markSubMeshesAsDirty");
        Object.assign(jU, {
          _markSubMeshesAsDirty(UU) {
            eU.call(this, UU), vj(this)
          }
        });
        const nU = je(kj.d.prototype, "_syncParentEnabledState");
        Object.assign(kj.d.prototype, {
          _syncParentEnabledState() {
            nU.call(this), vj(this)
          }
        });
        const FU = je(mj.d.prototype, "resetDrawCache");
        mj.d.prototype.resetDrawCache = function(UU, jU) {
          FU.call(this, UU, jU), vj(this.getMesh())
        };
        const OU = Qj.e.prototype,
          pU = je(OU, "markDirty");
        OU.markDirty = function(UU) {
          pU.call(this, UU), bj.has(this) && xj()
        };
        const KU = je(OU, "_markAllSubMeshesAsDirty");
        Object.assign(OU, {
          _markAllSubMeshesAsDirty(UU) {
            KU.call(this, UU), bj.has(this) && xj()
          }
        })
      }(UU.ZH());
      let qU = new Float64Array(384),
        uU = new Int32Array(64),
        AU = new Uint8Array(64),
        lU = new Float64Array(64),
        JU = new Int32Array(192),
        WU = 0;
      const aU = [],
        zU = new Float64Array(24),
        fU = () => {
          const UU = aU.pop();
          return void 0 !== UU ? (uU[UU] = 0, UU) : (WU === uU.length && (qU = ne(qU, new Float64Array(2 * qU.length)), uU = ne(uU, new Int32Array(2 * uU.length)), AU = ne(AU, new Uint8Array(2 * AU.length)), lU = ne(lU, new Float64Array(2 * lU.length)), JU = ne(JU, new Int32Array(2 * JU.length))), WU++)
        },
        tU = UU => {
          const jU = 6 * UU._noaSlot,
            eU = UU.jnU[0],
            nU = UU.jnU[1];
          qU[jU] = eU.x, qU[jU + 1] = eU.y, qU[jU + 2] = eU.z, qU[jU + 3] = nU.x, qU[jU + 4] = nU.y, qU[jU + 5] = nU.z
        },
        HU = (UU, jU, eU) => {
          if (!eU) return TU.see(UU, -1), !1;
          const nU = Bj(UU);
          return nU && TU.seeThrough(lU[jU]), TU.see(UU, jU), !nU
        };
      let DU = -1;
      return UU.getActiveMeshCandidates = () => {
        const eU = UU.frustumPlanes,
          nU = jU._selectionContent;
        nU.reset(), (eU => {
          const nU = UU.frustumPlanes;
          KU = KU + 1 | 0 || 1;
          const FU = jU.blocks,
            OU = TU.Bu(UU.activeCamera),
            pU = OU && !0;
          if (pU) {
            const jU = UU.ZH().currentRenderPassId;
            jU !== DU && (DU = jU, xj())
          }
          const wU = Mj(),
            lU = pU && !1;
          FU.length > 0 && function(UU, jU) {
            for (let eU = 0; eU < 6; eU++) {
              const nU = UU[eU],
                FU = nU.normal;
              jU[4 * eU] = FU.x, jU[4 * eU + 1] = FU.y, jU[4 * eU + 2] = FU.z, jU[4 * eU + 3] = nU.d
            }
          }(nU, zU);
          const WU = qU,
            aU = uU,
            fU = AU;
          for (let UU = 0; UU < FU.length; UU++) {
            const jU = FU[UU];
            if (!oj.d.IsInFrustum(jU.jnU, nU)) continue;
            const qU = jU.entries;
            {
              const UU = jU._noaSlots,
                nU = jU._noaStamps,
                FU = jU._noaTerrain;
              for (let jU = 0; jU < qU.length; jU++) {
                const uU = UU[jU];
                if (aU[uU] !== KU && (aU[uU] = KU, fU[uU] = Fe(WU, 6 * uU, zU) ? 1 : 0), 0 === fU[uU]) continue;
                const AU = qU[jU];
                if (pU && nU[jU] === wU) lU && 1 === FU[jU] && Bj(AU) && 0, TU.see(AU, 1 === FU[jU] ? uU : -1);
                else if (pU) {
                  nU[jU] = wU;
                  const UU = !0 === AU.metadata[gj.e];
                  FU[jU] = UU ? 1 : 0;
                  const eU = HU(AU, uU, UU);
                  !UU || eU && Pj(AU) || (nU[jU] = 0)
                } else OU ? HU(AU, uU, !0 === AU.metadata[gj.e]) : cj.e.prototype.push.call(eU, AU)
              }
              continue
            }
          }
          OU && TU.finish(eU, JU)
        })(nU), wU.apply(nU, UU.activeCamera);
        const OU = jU.UnU;
        for (let UU = 0; UU < OU.length; UU++) {
          const jU = OU[UU];
          jU.isEnabled() && cj.e.prototype.push.call(nU, jU)
        }
        return FU(nU, eU), nU
      }, {
        nnU: () => TU.culled,
        YeU: (UU, jU) => {
          const FU = Math.floor(jU[0] / OU),
            KU = Math.floor(jU[1] / OU),
            TU = Math.floor(jU[2] / OU),
            wU = `${FU}|${KU}|${TU}`;
          let qU = pU.get(wU);
          if (!qU) {
            const UU = [0, 0, 0];
            eU.FnU([FU * OU - 1, KU * OU - 1, TU * OU - 1], null, UU), qU = Object.assign(nU(UU, OU + 2), {
              pnU: wU,
              KnU: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: fU()
            }), tU(qU), lU[qU._noaSlot] = (0, Nj.j)(FU, KU, TU), JU[3 * qU._noaSlot] = FU, JU[3 * qU._noaSlot + 1] = KU, JU[3 * qU._noaSlot + 2] = TU, pU.set(wU, qU)
          }
          qU.KnU++, UU.metadata[Xj.n] = qU
        },
        TnU: UU => {
          const jU = UU.metadata[Xj.n];
          jU && (jU.KnU--, jU.KnU <= 0 && (pU.delete(jU.pnU), aU.push(jU._noaSlot)), UU.metadata[Xj.n] = null)
        },
        deU: (UU, jU) => {
          const eU = UU,
            nU = jU.metadata[Xj.n];
          (eU._noaSlots ??= []).push(nU._noaSlot), (eU._noaStamps ??= []).push(0), (eU._noaTerrain ??= []).push(0), eU.entries.push(jU)
        },
        removeEntry: (UU, jU) => {
          const eU = UU,
            nU = eU.entries,
            FU = nU.indexOf(jU);
          if (FU < 0) return;
          const OU = eU._noaSlots,
            pU = eU._noaStamps,
            KU = eU._noaTerrain,
            TU = nU.length - 1;
          nU[FU] = nU[TU], OU[FU] = OU[TU], pU[FU] = pU[TU], KU[FU] = KU[TU], nU.pop(), OU.pop(), pU.pop(), KU.pop()
        },
        GeU: UU => {
          for (const jU of pU.values()) {
            jU.LeU.qnU(UU), jU.ReU.qnU(UU);
            for (const eU of jU.jnU) eU.qnU(UU);
            tU(jU)
          }
        }
      }
    }

    function ne(UU, jU) {
      return jU.set(UU), jU
    }

    function Fe(UU, jU, eU) {
      const nU = UU[jU],
        FU = UU[jU + 1],
        OU = UU[jU + 2],
        pU = UU[jU + 3],
        KU = UU[jU + 4],
        TU = UU[jU + 5];
      for (let wU = 0; wU < 24; wU += 4) {
        const UU = eU[wU],
          jU = eU[wU + 1],
          qU = eU[wU + 2];
        if (!(UU * (UU >= 0 ? pU : nU) + jU * (jU >= 0 ? KU : FU) + qU * (qU >= 0 ? TU : OU) + eU[wU + 3] >= 0)) return !1
      }
      return !0
    }

    function Oe(UU, jU) {
      const eU = UU.Iu,
        nU = UU.metadata[Xj.s] * Math.max(Math.abs(eU.x), Math.abs(eU.y), Math.abs(eU.z)),
        FU = UU.position;
      for (let OU = 0; OU < 6; OU++) {
        const UU = jU[OU],
          eU = UU.normal;
        if (eU.x * FU.x + eU.y * FU.y + eU.z * FU.z + UU.d <= -nU) return !1
      }
      return !0
    }
    class pe {
      constructor(UU, jU) {
        var eU = UU.OF;
        eU.Py(new Sj.d(eU));
        var nU = new Rj.d(TU);
        eU.lnU = nU, nU.blocks = [];
        var FU, OU = {},
          KU = [];
        this.textPlanes = KU, this.nnU = () => FU.nnU(), this.GeU = UU => {
          qU(nU, UU), FU.GeU(UU)
        }, this.YeU = (jU, eU, pU) => {
          if (!jU.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!jU.metadata[Xj.k] && !jU.metadata[Xj.d]) {
            if (!eU) {
              var TU = nU.UnU;
              if (jU.metadata[Xj.r] && !jU.parent) {
                TU = KU;
                var qU = jU.e_().anU;
                jU.metadata[Xj.s] = qU.center.length() + qU.radius, jU.vG = !0
              }
              return TU.push(jU), jU.metadata[Xj.c] = TU, void(jU.metadata[Xj.d] = !0)
            }
            var AU = Math.floor(pU[0] / wU),
              lU = Math.floor(pU[1] / wU),
              JU = Math.floor(pU[2] / wU),
              WU = AU + "|" + lU + "|" + JU,
              aU = OU[WU];
            if (!aU) {
              var zU = [AU * wU, lU * wU, JU * wU],
                fU = [0, 0, 0];
              UU.sA.FnU(zU, null, fU), aU = uU(fU, wU), nU.blocks.push(aU), OU[WU] = aU, aU.pnU = WU
            }
            FU.YeU(jU, pU), FU.deU(aU, jU), aU.KnU = (aU.KnU || 0) + 1, jU.metadata[Xj.k] = aU, jU.metadata[Xj.g] = !0, jU.vG = !0
          }
        }, this.TnU = UU => {
          if (UU.metadata) {
            UU.metadata[Xj.d] && ((0, Nj.o)(UU.metadata[Xj.c], UU), UU.metadata[Xj.d] = !1), UU.metadata[Xj.c] === KU && (UU.vG = !1), UU.metadata[Xj.c] = void 0, UU.metadata[Xj.s] = void 0;
            var jU = UU.metadata[Xj.k];
            jU && jU.entries && (UU.metadata[Xj.g] && FU.removeEntry(jU, UU), jU.KnU--, jU.KnU <= 0 && (delete OU[jU.pnU], (0, Nj.o)(nU.blocks, jU))), FU.TnU(UU), UU.metadata[Xj.k] = null, UU.metadata[Xj.g] = !1
          }
        }, this.JnU = function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (UU.metadata[Xj.k]) {
            if (UU.metadata[Xj.g] === jU) return;
            var eU = UU.metadata[Xj.k];
            eU && eU.entries && (jU ? FU.deU(eU, UU) : FU.removeEntry(eU, UU)), UU.metadata[Xj.g] = jU
          } else {
            if (UU.metadata[Xj.d] === jU) return;
            var OU = UU.metadata[Xj.c] || nU.UnU;
            jU ? OU.push(UU) : (0, Nj.o)(OU, UU), UU.metadata[Xj.d] = jU
          }
        };
        var TU = () => {},
          wU = jU * UU.sA.Cu.Eu,
          qU = (UU, jU) => {
            UU.blocks.forEach((UU => {
              UU.LeU.qnU(jU), UU.ReU.qnU(jU), UU.jnU.forEach((UU => UU.qnU(jU))), UU.blocks && qU(UU, jU)
            }))
          },
          uU = (UU, jU) => {
            var eU = new pU.h(UU[0], UU[1], UU[2]),
              nU = new pU.h(UU[0] + jU, UU[1] + jU, UU[2] + jU);
            return new Lj.b(eU, nU, void 0, void 0, void 0, TU)
          };
        FU = ee(eU, nU, UU.sA, uU, ((UU, jU) => {
          for (var eU = 0; eU < KU.length; eU++) {
            var nU = KU[eU];
            nU.isEnabled(!1) && (Oe(nU, jU) && cj.e.prototype.push.call(UU, nU))
          }
        }))
      }
    }

    function Ke(UU) {
      const {
        holderPosition: jU,
        holderRotation: eU,
        J3: nU,
        fov: FU,
        near: OU,
        far: pU
      } = UU.model.K3, KU = UU.RnU;
      KU.position.ceU(jU[0], jU[1], jU[2]), KU.rotation.ceU(eU[0], eU[1], eU[2]);
      const TU = UU.camera;
      TU.position.ceU(nU[0], nU[1], nU[2]), TU.fov = FU, TU.minZ = OU, TU.maxZ = pU
    }

    function Te(UU) {
      const jU = UU.ZH(),
        eU = jU,
        nU = eU._gl;
      if (!nU || eU.BX < 2 || jU.Kx || nU.getParameter(nU.DEPTH_BITS) < 24) return !1;
      const FU = UU._renderingManager,
        OU = FU.getRenderingGroup(-1),
        pU = FU.getRenderingGroup(0),
        KU = zj.c.prototype.render;
      return OU.render = function(UU, jU, eU, nU, FU, OU, TU, wU, qU) {
        (UU || pU._empty) && KU.call(this, UU, jU, eU, nU, FU, OU, TU, wU, qU)
      }, pU.render = function(UU, eU, FU, pU) {
        let TU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          wU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          AU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          lU = arguments.length > 8 ? arguments[8] : void 0;
        UU ? KU.call(this, UU, eU, FU, pU, TU, wU, uU, AU, lU) : (jU.setAlphaMode(qU.b.ALPHA_DISABLE), KU.call(this, null, !1, !1, pU, TU, wU, uU, !1), OU._empty || (nU.depthRange(1, 1), KU.call(OU, null, eU, FU, pU, TU, wU, uU, AU, lU), nU.depthRange(0, 1)), KU.call(this, null, eU, FU, pU, !1, !1, !1, AU, lU))
      }, !0
    }

    function we(UU, jU) {
      return [jU, Dj.f].map(((jU, eU) => {
        const nU = new FU.c("light", pU.h.FromArray(jU), UU);
        return nU.diffuse = OU.c.FromArray([1, 1, 1]), nU.specular = OU.c.FromArray([1, 1, 1]), nU.intensity = Dj.c[eU], nU
      }))
    }
    class qe extends TU.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(UU) {
        var jU;
        this.heldTexture = UU, this.particleTexture = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.mirror) && void 0 !== jU ? jU : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        UU && (this.particleTexture = null, (0, wU.q)(this.heldTexture), this.heldTexture = null), super.dispose(UU, jU, eU)
      }
    }

    function ue(UU, jU, eU, nU) {
      return jU && !jU.failed ? jU.qP(eU, nU) : new qe(eU, nU, UU)
    }
    const Ae = new WeakMap;

    function le(UU, jU, eU) {
      var nU;
      let FU = null !== (nU = Ae.get(UU)) && void 0 !== nU ? nU : null;
      return !FU && UU.ZH().BX >= 2 && (FU = new wj(UU, (jU => {
        console.error(`Particle programs failed in scene ${UU.uid}: ${jU}`)
      })), Ae.set(UU, FU)), ue(UU, FU, jU, eU)
    }
    const Je = nU.c.Zero();
    const We = {
      XnU: function(UU, jU) {
        return new uj(UU, jU.mG, {
          preserveDrawingBuffer: jU.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      cnU: function(UU, jU) {
        ! function(UU, jU, eU) {
          const nU = new tj.c(UU.engine);
          UU.OF = nU, nU.detachControl(), nU.autoClear = !1, fj.c.MIN_RENDERINGGROUPS = -1;
          for (let OU = fj.c.MIN_RENDERINGGROUPS; OU <= 1; OU++) nU.setRenderingOrder(OU, zj.c.PainterSortCompare, zj.c.PainterSortCompare, zj.c.PainterSortCompare);
          nU.setRenderingAutoClearDepthStencil(0, !1), aj.d.Enabled = !1, UU.tnU = new pe(UU, Math.round(jU.HnU)), UU.RnU = new Wj.b("camHolder", nU), UU.camera = new Jj.d("camera", new pU.h(0, 0, 0), nU), UU.camera.parent = UU.RnU, Ke(UU), (0, Dj.g)(UU, ((UU, jU, eU) => (0, Hj.j)(jU, eU, UU.OF))), nU.clearColor = OU.e.FromArray(jU.clearColor), nU.ambientColor = OU.c.FromArray(jU.ambientColor);
          const FU = eU(nU, jU.SnU);
          nU.onNewLightAddedObservable.add((UU => {
            FU.some((jU => jU === UU)) || console.error(`Light "${UU.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), nU.skipPointerMovePicking = !0
        }(UU, jU, we), Te(UU.OF)
      },
      DnU: Ke,
      setBabylonFog: function(UU, jU, eU, nU) {
        const FU = UU.OF;
        FU.fogMode = 3, FU.fogStart = jU, FU.fogEnd = eU, FU.fogColor.set(nU[0], nU[1], nU[2])
      },
      onU: function(UU, jU, eU) {
        return UU.engine.BX >= 2 && !UU.EnU && (UU.EnU = new wj(UU.OF, UU.BnU)), ue(UU.OF, UU.EnU, jU, eU)
      },
      rnU: function(UU, jU) {
        UU.OF.cX.forEach((eU => {
          if (eU instanceof Kj) return void eU.GeU(jU, UU.sA.cJ);
          const nU = eU;
          if (nU.emitter.getConnectedParticleSystems)
            for (const UU of nU._particles) UU.position.set(UU.position.x - jU[0], UU.position.y - jU[1], UU.position.z - jU[2]);
          else {
            if (!nU.worldOffset) throw new Error("Particle system has no world offset");
            nU.worldOffset.x = -UU.sA.cJ[0], nU.worldOffset.y = -UU.sA.cJ[1], nU.worldOffset.z = -UU.sA.cJ[2]
          }
        }))
      },
      linesFromArrays: function(UU, jU, eU) {
        const nU = new KU.c(jU, UU.OF, null, void 0, void 0, !1);
        return (0, Hj.f)(jU, eU, UU.OF, nU), nU
      },
      xeU: vj,
      ZnU: function(UU, jU) {
        return Je.origin.Ix(jU.origin), Je.direction.Ix(jU.direction), Je.length = jU.length, Je.epsilon = jU.epsilon, Je.ZnU(UU, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);