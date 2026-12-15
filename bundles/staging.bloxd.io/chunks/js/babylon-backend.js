export const id = 0;
export const ids = [0];
export const modules = {
  65037: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      addBabylonLights: () => HE,
      createSceneParticleSystem: () => tE,
      default: () => wE
    });
    var kO = EO(65042),
      LO = (EO(42200), EO(44382), EO(42706), EO(65049)),
      zO = EO(42645),
      nO = EO(42652),
      dO = EO(65055),
      BO = EO(65063),
      HO = EO(43639),
      QO = (EO(44397), EO(65091)),
      hO = EO(65075),
      VO = EO(43589);
    const tO = new Map([
      [0, VO.b.ALPHA_ONEONE],
      [1, VO.b.ALPHA_COMBINE],
      [2, VO.b.ALPHA_ADD],
      [3, VO.b.ALPHA_MULTIPLY],
      [-1, VO.b.ALPHA_SUBTRACT]
    ]);

    function gO(OO) {
      var yO;
      return null !== (yO = tO.get(OO)) && void 0 !== yO ? yO : OO
    }
    const wO = [3, 2],
      bO = new Map;

    function DO(OO) {
      if (4 === OO) return wO;
      let yO = bO.get(OO);
      return yO || (yO = [OO], bO.set(OO, yO)), yO
    }
    var UO = EO(42085);
    const RO = 16,
      KO = 256,
      cO = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      FO = 256,
      fO = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        Lb: 156,
        remap: 220
      },
      GO = [fO.colorCount, fO.velocityCount, fO.remapCount, fO.ramp],
      ZO = "gpuParticles",
      vO = "gpuParticlesSummed",
      JO = fO,
      pO = OO => OO / 4,
      mO = (OO, yO, EO, kO) => Array.from({
        length: yO
      }, ((LO, zO) => `(${((OO,yO,EO)=>0===yO?`${OO} < 1`:yO===EO-1?`${OO} >= ${yO}`:`${OO} == ${yO}`)(OO,zO,yO)} ? ${EO(zO)} : ${kO})`)).join("\n\t\t+ "),
      jO = (OO, yO, EO) => `vec4 ${OO}(int i) {\n\treturn ${mO("i",EO,(OO=>`gpuParticleSystem[${yO+OO}]`),"vec4(0.0)")};\n}\n`,
      sO = `\n${jO("colorPositionsAt",pO(JO.colorPositions),4)}\n${jO("color1At",pO(JO.color1),RO)}\n${jO("color2At",pO(JO.color2),RO)}\n${jO("velocityAt",pO(JO.Lb),RO)}\n${jO("remapStopAt",pO(JO.remap),RO)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${mO("j",4,(OO=>`v[${OO}]`),"0.0")};\n}\n`,
      oO = (OO, yO, EO, kO) => OO ? `${EO}(${kO})` : `gpuParticleSystem[${yO} + ${kO}]`,
      iO = OO => `gpuParticleSystem[${OO>>2}].${"xyzw"[3&OO]}`,
      lO = OO => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${pO(JO.colorPositions)}\n#define COLOR1 ${pO(JO.color1)}\n#define COLOR2 ${pO(JO.color2)}\n#define VELOCITY ${pO(JO.Lb)}\n#define REMAP ${pO(JO.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${iO(JO.gravity)}, ${iO(JO.gravity+1)}, ${iO(JO.gravity+2)}); }\nint colorCount() { return int(${iO(JO.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${pO(JO.colorDead)}]; }\nint velocityCount() { return int(${iO(JO.velocityCount)}); }\nint remapCount() { return int(${iO(JO.remapCount)}); }\n${OO?sO:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${OO?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${oO(OO,"COLOR1","color1At","i")}, ${oO(OO,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${oO(OO,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${oO(OO,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${oO(OO,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${oO(OO,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${oO(OO,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${oO(OO,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${oO(OO,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      TO = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    UO.e.ShadersStore[`${ZO}VertexShader`] = lO(!1), UO.e.ShadersStore[`${ZO}PixelShader`] = TO, UO.e.ShadersStore[`${vO}VertexShader`] = lO(!0), UO.e.ShadersStore[`${vO}PixelShader`] = TO;
    const uO = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      qO = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var xO = EO(42229);
    class NO {
      constructor(OO) {
        this.capacity = OO, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const yO = Math.max(1, OO);
        this.records = new Float32Array(16 * yO), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(yO).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(OO) {
        const yO = this.capacity;
        for (let EO = 0; EO < yO; EO++) {
          const EO = this.cursor;
          if (this.cursor = EO + 1 === yO ? 0 : EO + 1, this.deaths[EO] <= OO) return EO
        }
        return -1
      }
      written(OO, yO) {
        this.deaths[OO] = yO, OO >= this.highWater && (this.highWater = OO + 1), this.uploadFrom < 0 ? (this.uploadFrom = OO, this.uploadTo = OO + 1) : OO >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, OO + 1) : this.wrapTo = Math.max(this.wrapTo, OO + 1)
      }
      shiftTimes(OO) {
        const yO = this.records,
          EO = 16 * this.highWater;
        for (let kO = cO.time; kO < EO; kO += 16) yO[kO] -= OO;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(OO) {
        this.uploadFrom >= 0 && (OO(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && OO(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(OO) {
        let yO = 0;
        for (let EO = 0; EO < this.highWater; EO++) this.deaths[EO] > OO && yO++;
        return yO
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var IO = EO(65066),
      YO = EO(65083);
    class XO {
      constructor() {
        this.particleEmitterType = new YO.e, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = nO.m.Zero(), this.worldOffset = new nO.m(0, 0, 0), this.color1 = new zO.f(1, 1, 1, 1), this.color2 = new zO.f(1, 1, 1, 1), this.colorDead = new zO.f(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var OO;
        return null !== (OO = aO(this).direction1) && void 0 !== OO ? OO : nO.m.Zero()
      }
      set direction1(OO) {
        const yO = aO(this);
        yO.direction1 && (yO.direction1 = OO)
      }
      get direction2() {
        var OO;
        return null !== (OO = aO(this).direction2) && void 0 !== OO ? OO : nO.m.Zero()
      }
      set direction2(OO) {
        const yO = aO(this);
        yO.direction2 && (yO.direction2 = OO)
      }
      get minEmitBox() {
        var OO;
        return null !== (OO = aO(this).minEmitBox) && void 0 !== OO ? OO : nO.m.Zero()
      }
      set minEmitBox(OO) {
        const yO = aO(this);
        yO.minEmitBox && (yO.minEmitBox = OO)
      }
      get maxEmitBox() {
        var OO;
        return null !== (OO = aO(this).maxEmitBox) && void 0 !== OO ? OO : nO.m.Zero()
      }
      set maxEmitBox(OO) {
        const yO = aO(this);
        yO.maxEmitBox && (yO.maxEmitBox = OO)
      }
      createBoxEmitter(OO, yO, EO, kO) {
        const LO = new YO.e;
        return this.particleEmitterType = LO, LO.direction1 = OO, LO.direction2 = yO, LO.minEmitBox = EO, LO.maxEmitBox = kO, LO
      }
      addColorGradient(OO, yO, EO) {
        return this.colorGradients ??= [], this.colorGradients.push(new IO.b(OO, yO, EO)), this.colorGradients.sort(CO), this
      }
      removeColorGradient(OO) {
        return PO(this.colorGradients, OO), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(OO, yO, EO) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new IO.h(OO, yO, EO)), this.velocityGradients.sort(CO), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(OO, yO, EO) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new IO.h(OO, yO, EO)), this.colorRemapGradients.sort(CO), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(OO, yO) {
        return this.rampGradients ??= [], this.rampGradients.push(new IO.f(OO, yO)), this.rampGradients.sort(CO), this
      }
      removeRampGradient(OO) {
        return PO(this.rampGradients, OO), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function aO(OO) {
      return OO.particleEmitterType
    }

    function CO(OO, yO) {
      return OO.gradient < yO.gradient ? -1 : OO.gradient > yO.gradient ? 1 : 0
    }

    function PO(OO, yO) {
      const EO = OO ? OO.findIndex((OO => OO.gradient === yO)) : -1;
      EO >= 0 && OO.splice(EO, 1)
    }
    class rO extends XO {
      constructor(OO, yO, EO) {
        super(), this.name = OO, this.host = EO, this.onDispose = WO, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = nO.m.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.zt = !1, this.emitterMatrix = new nO.c, this.inverseEmitterMatrix = new nO.c, this.spawned = {
          position: new nO.m,
          direction: new nO.m
        }, this.ring = new NO(yO)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(OO) {
        var yO;
        null === (yO = this.emitterDisposed) || void 0 === yO || yO.remove(), this.emitterDisposed = null, this.emitterValue = OO, OO && AO(OO) && (this.emitterDisposed = OO.T_.add((() => {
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
        return !this.zt && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var OO;
        let yO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.zt || (this.zt = !0, null === (OO = this.emitterDisposed) || void 0 === OO || OO.remove(), this.emitterDisposed = null, yO && ((0, HO.v)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(OO) {
        const yO = this.emitter;
        return !!yO && !(AO(yO) && !yO.isEnabled()) && this.animate(OO)
      }
      animate(OO) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const yO = this.updateSpeed * OO;
        let EO;
        return this.manualEmitCount > -1 ? (EO = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (EO = this.emitRate * yO | 0, this.newPartsExcess += this.emitRate * yO - EO), this.newPartsExcess > 1 && (EO += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (EO = 0), this.alive = this.liveUntil > this.time, this.time += yO, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), EO > 0 && this.spawn(EO), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.zt && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var OO;
        return this.started = !1, null === (OO = this.onAnimationEnd) || void 0 === OO || OO.call(this), !!this.zt || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(OO, yO) {
        OO[yO] = this.anchor[0] + this.shift[0] + this.worldOffset.x, OO[yO + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, OO[yO + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      AEO(OO, yO) {
        this.emitterValue && AO(this.emitterValue) ? (this.shift[0] -= OO[0], this.shift[1] -= OO[1], this.shift[2] -= OO[2]) : this.worldOffset.set(-yO[0], -yO[1], -yO[2])
      }
      spawn(OO) {
        var yO, EO;
        const kO = this.emitterValue,
          LO = AO(kO) ? kO.getWorldMatrix() : nO.c.TranslationToRef(kO.x, kO.y, kO.z, this.emitterMatrix);
        LO.invertToRef(this.inverseEmitterMatrix);
        const {
          position: zO,
          direction: dO
        } = this.spawned, BO = this.spawned, HO = this.ring, QO = this.liveUntil <= this.time;
        QO && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, HO.restart());
        const {
          records: hO,
          recordBits: VO
        } = HO, tO = cO, gO = null === (yO = this.getColorGradients()) || void 0 === yO ? void 0 : yO[0], wO = gO ? gO.color1 : this.color1, bO = gO ? null !== (EO = gO.color2) && void 0 !== EO ? EO : gO.color1 : this.color2;
        for (let nO = 0; nO < OO; nO++) {
          const OO = HO.freeSlot(this.time);
          if (OO < 0) break;
          const yO = (0, xO.n)(this.minLifeTime, this.maxLifeTime),
            EO = (0, xO.n)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(LO, zO, BO, !1), this.particleEmitterType.startDirectionFunction(LO, dO, BO, !1, this.inverseEmitterMatrix), 0 === EO ? dO.set(0, 0, 0) : dO.scaleInPlace(EO);
          const kO = (0, xO.n)(this.minSize, this.maxSize);
          QO && 0 === nO && (this.anchor[0] = zO.x, this.anchor[1] = zO.y, this.anchor[2] = zO.z);
          const gO = 16 * OO;
          hO[gO + tO.position] = zO.x - this.anchor[0] - this.shift[0], hO[gO + tO.position + 1] = zO.y - this.anchor[1] - this.shift[1], hO[gO + tO.position + 2] = zO.z - this.anchor[2] - this.shift[2], hO[gO + tO.time] = this.time - this.epoch, hO[gO + tO.direction] = dO.x, hO[gO + tO.direction + 1] = dO.y, hO[gO + tO.direction + 2] = dO.z, hO[gO + tO.lifeTime] = yO, hO[gO + tO.size] = kO, VO[gO + tO.seed] = 4294967296 * Math.random() >>> 0;
          const DO = Math.random();
          hO[gO + tO.colour] = wO.r + (bO.r - wO.r) * DO, hO[gO + tO.colour + 1] = wO.g + (bO.g - wO.g) * DO, hO[gO + tO.colour + 2] = wO.b + (bO.b - wO.b) * DO, hO[gO + tO.colour + 3] = wO.a + (bO.a - wO.a) * DO;
          const UO = this.time + yO;
          UO > this.liveUntil && (this.liveUntil = UO), HO.written(OO, UO)
        }
      }
    }

    function WO() {}

    function AO(OO) {
      return void 0 !== OO.position
    }

    function eO(OO, yO, EO, kO) {
      const LO = fO;
      yO.fill(0), OO.gravity.toArray(yO, LO.gravity), OO.colorDead.toArray(yO, LO.colorDead), EO[LO.ramp] = OO.useRampGradients ? 1 : 0;
      const zO = OO.getColorGradients(),
        nO = Ey(OO, zO, "colour", kO);
      EO[LO.colorCount] = nO;
      for (let VO = 0; VO < nO; VO++) {
        var dO;
        const OO = zO[ky(zO, VO)];
        yO[LO.colorPositions + VO] = OO.gradient, OO.color1.toArray(yO, LO.color1 + 4 * VO), (null !== (dO = OO.color2) && void 0 !== dO ? dO : OO.color1).toArray(yO, LO.color2 + 4 * VO)
      }
      const BO = OO.getVelocityGradients(),
        HO = Ey(OO, BO, "Lb", kO);
      EO[LO.velocityCount] = HO;
      for (let VO = 0; VO < HO; VO++) ny(yO, LO.Lb + 4 * VO, BO[ky(BO, VO)]);
      const QO = OO.useRampGradients ? OO.getColorRemapGradients() : null,
        hO = Ey(OO, QO, "colour remap", kO);
      EO[LO.remapCount] = hO;
      for (let VO = 0; VO < hO; VO++) ny(yO, LO.remap + 4 * VO, QO[ky(QO, VO)])
    }
    const SO = [];

    function MO(OO, yO) {
      return Oy(OO, SO), !zy(SO, yO.key) && (yO.key.length = 0, yO.key.push(...SO), yO.key.length > 0 && function(OO, yO) {
        for (let EO = 0; EO < KO; EO++) IO.l.GetCurrentGradient(EO / KO, OO, ((OO, yO, EO) => {
          zO.c.LerpToRef(OO.color, yO.color, EO, yy)
        })), yO[4 * EO] = 255 * yy.r, yO[4 * EO + 1] = 255 * yy.g, yO[4 * EO + 2] = 255 * yy.b, yO[4 * EO + 3] = 255
      }(OO.getRampGradients(), yO.texels), !0)
    }

    function Oy(OO, yO) {
      yO.length = 0;
      const EO = OO.useRampGradients ? OO.getRampGradients() : null;
      if (null !== EO && void 0 !== EO && EO.length) {
        yO.push(EO.length);
        for (const OO of EO) yO.push(OO.gradient, OO.color.r, OO.color.g, OO.color.b)
      }
    }
    const yy = new zO.c;

    function Ey(OO, yO, EO, kO) {
      return yO ? yO.length > RO ? (kO(`particleStops:${EO}`, `GPU particles use the first 2 and last 14 of more than 16 ${EO} gradient stops (${OO.name})`), RO) : yO.length : 0
    }

    function ky(OO, yO) {
      return yO < 2 || OO.length <= RO ? yO : OO.length - RO + yO
    }
    const Ly = new Float32Array(284);
    new Uint32Array(Ly.buffer);

    function zy(OO, yO) {
      if (OO.length !== yO.length) return !1;
      for (let EO = 0; EO < OO.length; EO++)
        if (OO[EO] !== yO[EO]) return !1;
      return !0
    }

    function ny(OO, yO, EO) {
      var kO;
      OO[yO] = EO.gradient, OO[yO + 1] = EO.factor1, OO[yO + 2] = null !== (kO = EO.factor2) && void 0 !== kO ? kO : EO.factor1
    }
    class dy extends rO {
      constructor(OO, yO, EO, kO) {
        super(OO, yO, EO), this.renderer = EO, this.TO = kO, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (OO, yO) => {
          const {
            engine: EO
          } = this, kO = EO._gl;
          EO._bindTextureDirectly(kO.TEXTURE_2D, this.records, !0), EO._unpackFlipY(!1);
          const LO = this.ring.recordBits;
          for (let zO = OO; zO < yO;) {
            const OO = Math.floor(zO / FO),
              EO = Math.min(yO, (OO + 1) * FO);
            kO.texSubImage2D(kO.TEXTURE_2D, 0, zO % FO * 4, OO, 4 * (EO - zO), 1, kO.RGBA_INTEGER, kO.UNSIGNED_INT, LO, 16 * zO), zO = EO
          }
          EO._bindTextureDirectly(kO.TEXTURE_2D, null)
        }, this.id = OO;
        const LO = kO.IU();
        this.engine = LO;
        const zO = Math.max(1, yO),
          nO = Math.min(zO, FO);
        this.records = LO.createRawTexture(null, 4 * nO, Math.ceil(zO / nO), QO.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, QO.d.TEXTURE_NEAREST_SAMPLINGMODE, null, QO.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.TO.getAnimationRatio() || 1;
        const yO = this.TO.getFrameId();
        if (yO === this.animatedFrame) return !1;
        const EO = super.animate(OO);
        return EO && (this.animatedFrame = yO, this.ring.takeUploads(this.uploadSlots)), EO
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(OO) {
        eO(this, this.uniforms, this.uniformBits, OO);
        for (const EO of GO) this.uniforms[EO] = this.uniformBits[EO];
        var yO;
        MO(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (yO = this.ramp) || void 0 === yO || yO.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = hO.d.CreateRGBATexture(this.rampTexels.texels, KO, 1, this.TO, !1, !1, QO.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var OO;
        this.records.dispose(), null === (OO = this.ramp) || void 0 === OO || OO.dispose(), this.ramp = null
      }
    }
    const By = "the context was lost before the programs linked";
    class Hy {
      constructor(OO, yO) {
        this.TO = OO, this.reportFailure = yO, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = ZO, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const yO = new Set;
          return (EO, kO) => {
            yO.has(EO) || (yO.add(EO), console.warn(OO + kO))
          }
        }(), this.engine = OO.IU(), this.whiteRamp = hO.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, OO, !1, !1, QO.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const EO = this.linkPair(ZO),
          kO = null !== EO && EO !== By ? this.linkPair(vO) : EO;
        null === kO && null !== EO ? (console.warn(`GPU particles link their fallback here: ${EO}`), this.reportFailure(EO, !0)) : null !== kO && this.fail(kO === By ? By : null !== EO && void 0 !== EO ? EO : kO)
      }
      XM(OO, yO) {
        const EO = FO * this.engine.getCaps().maxTextureSize;
        yO > EO && this.warnOnce(`capacity:${OO}`, `particle system ${OO} holds ${EO} particles, not ${yO}: its records texture's limit`);
        const kO = new dy(OO, Math.min(yO, EO), this, this.TO);
        return this.TO.addParticleSystem(kO), kO
      }
      canDraw(OO) {
        var yO, EO;
        if (this.failed || null === (yO = OO.texture) || void 0 === yO || null === (EO = yO.mirror) || void 0 === EO || !EO.isReady()) return !1;
        for (const kO of DO(OO.blendMode))
          if (!this.effectFor(kO).isReady()) return !1;
        return !0
      }
      disposeStopped(OO) {
        this.TO._toBeDisposed.push(OO)
      }
      remove(OO) {
        this.TO.removeParticleSystem(OO), OO.releaseGl()
      }
      render(OO) {
        var yO;
        if (!OO.isReady() || !OO.hasLiveParticles()) return 0;
        const {
          engine: EO,
          TO: kO,
          frame: LO
        } = this;
        OO.prepareDraw(this.warnOnce), OO.drawOffset(LO, 0), LO[3] = OO.drawTime();
        const zO = OO.ring.drawStart(),
          nO = OO.ring.drawCount(),
          dO = null !== (yO = OO.ramp) && void 0 !== yO ? yO : this.whiteRamp;
        EO.setState(!1);
        for (const BO of DO(OO.blendMode)) {
          const yO = this.effectFor(BO);
          EO.enableEffect(yO), yO.setTexture("gpuParticleTexture", OO.texture.mirror), yO.setTexture("gpuParticleRampTexture", dO), yO._bindTexture("gpuParticleRecords", OO.records), yO.setMatrix("gpuParticleView", kO.getViewMatrix()), yO.setMatrix("gpuParticleProjection", kO.getProjectionMatrix()), yO.setFloatArray4("gpuParticleSystem", OO.uniforms), yO.setFloat4("gpuParticleFrame", LO[0], LO[1], LO[2], LO[3]), yO.setFloat2("gpuParticleRange", zO, nO), yO.setFloat("gpuParticleRamp", OO.uniforms[fO.ramp]), EO.bindBuffers(this.vertexBuffers, null, yO), EO.setAlphaMode(gO(BO)), EO.drawArraysType(QO.d.MATERIAL_TriangleStripDrawMode, 0, 4, nO), yO._bindTexture("gpuParticleRecords", null)
        }
        return EO.setAlphaMode(QO.d.ALPHA_DISABLE), nO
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
        const yO = OO.getPipelineContext(),
          EO = this.gl();
        EO && null === this.pairFailure && (!yO || yO.isParallelCompiled && !yO.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : yO.isParallelCompiled && yO.program && (EO.getProgramParameter(yO.program, EO.LINK_STATUS) || this.programFailed(function(OO, yO, EO) {
          if (OO.isContextLost()) return By;
          for (const [kO, LO] of [
              ["VERTEX SHADER", yO.vertexShader],
              ["FRAGMENT SHADER", yO.fragmentShader]
            ]) {
            const yO = LO && !OO.getShaderParameter(LO, OO.COMPILE_STATUS) ? OO.getShaderInfoLog(LO) : null;
            if (yO) return `${kO} ${yO}`
          }
          return OO.getProgramInfoLog(EO) || "a program did not link"
        }(EO, yO, yO.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(OO) {
        return 3 === OO ? this.multiplyEffect : this.effect
      }
      createEffect(OO, yO) {
        return this.engine.createEffect(OO, [], uO, qO, yO, void 0, void 0, ((yO, EO) => {
          var kO;
          OO === this.shader && this.programFailed(null !== (kO = this.gl()) && void 0 !== kO && kO.isContextLost() ? By : function(OO) {
            const yO = OO.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(yO) ? "a program failed, its log not in this browser's stack" : yO.replace(/^Error: /, "")
          }(EO))
        }))
      }
      programFailed(OO) {
        this.linkingPair ? this.pairFailure ??= OO : this.fail(OO)
      }
      fail(OO) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${OO}`), this.reportFailure(OO, !1);
          for (const OO of this.TO.IG.slice()) OO instanceof dy && OO.disposeOnStop && OO.dispose()
        }
      }
    }
    var Qy = EO(42043);
    class hy extends Qy.e {
      createEffect() {
        const OO = super.createEffect(...arguments);
        return ty(OO), Vy.has(OO) || (Vy.add(OO), OO.onCompileObservable.add((() => {
          ty(OO)
        }))), OO
      }
    }
    const Vy = new WeakSet;

    function ty(OO) {
      OO._vertexSourceCodeBeforeMigration = "", OO._fragmentSourceCodeBeforeMigration = ""
    }
    var gy = EO(42478),
      wy = EO(43507),
      by = EO(42179),
      Dy = EO(42427),
      Uy = EO(42419),
      Ry = EO(42346),
      Ky = EO(44430),
      cy = EO(43820),
      Fy = EO(65098),
      fy = EO(65100),
      Gy = EO(65102),
      Zy = EO(42377),
      vy = EO(43778),
      Jy = EO(43775),
      py = EO(42577);
    new Uint8Array(0), new Uint8Array(0);
    const my = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function jy(OO) {
      if (OO.visibility < 1 || !OO.isVisible || !OO.isEnabled() || OO.metadata[my] || !OO.isReady()) return !0;
      const yO = OO.xG;
      if (!yO || 0 === yO.length) return !0;
      for (let EO = 0; EO < yO.length; EO++) {
        const kO = yO[EO],
          LO = kO.dkO();
        if (!LO || !LO.isReadyForSubMesh(OO, kO, !1)) return !0
      }
      return !1
    }
    class sy {
      constructor(OO, yO) {
        this.uV = OO, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, yO.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      ph(OO) {
        var yO;
        const EO = this.armed;
        if (this.armed = !1, this.vis = null, !EO) return !1;
        this.culled = 0;
        const {
          uV: kO
        } = this, LO = null === (yO = kO.uZ) || void 0 === yO ? void 0 : yO.visibility;
        if (!LO || !OO || kO.uh.QJ) return !1;
        if (!(kO.Xh.QkO[0] >= 4)) return !1;
        const zO = OO.getProjectionMatrix().m;
        if (0 !== zO[15]) return !1;
        const nO = kO.mg,
          dO = OO.globalPosition,
          BO = this.eye;
        return BO[0] = dO.x + nO[0], BO[1] = dO.y + nO[1], BO[2] = dO.z + nO[2], !!LO.eyeClear(BO[0], BO[1], BO[2], OO.minZ, zO, kO.Xh) && (this.vis = LO, this.passable.clear(), this.count = 0, !0)
      }
      see(OO, yO) {
        const EO = this.count++;
        if (EO === this.cellSlots.length) {
          const OO = new Int32Array(2 * EO);
          OO.set(this.cellSlots), this.cellSlots = OO
        }
        this.cellSlots[EO] = yO, this.meshes[EO] = OO
      }
      seeThrough(OO) {
        this.passable.add(OO)
      }
      finish(OO, yO) {
        const {
          vis: EO,
          eye: kO,
          meshes: LO,
          count: zO,
          cellSlots: nO
        } = this, {
          Xh: dO
        } = this.uV, [BO, HO] = dO.QkO, QO = null !== EO && EO.update(kO[0], kO[1], kO[2], dO.Jh, BO, HO, this.passable);
        let hO = 0;
        for (let VO = 0; VO < zO; VO++) {
          const kO = LO[VO];
          if (QO) {
            const OO = 3 * nO[VO];
            if (OO >= 0 && !EO.isDrawn(yO[OO], yO[OO + 1], yO[OO + 2])) {
              hO++;
              continue
            }
          }
          Zy.d.prototype.push.call(OO, kO)
        }
        LO.fill(null, 0, zO), this.count = 0, this.vis = null, this.culled = hO
      }
    }
    const oy = [0, 2, 4, 1, 3, 5, 0, 2],
      iy = [1, 0, 3, 2, 5, 4];
    for (let bE = 6; bE < oy.length; bE++)
      if (oy[bE] !== oy[bE - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const ly = oy.length + 1;
    (() => {
      const OO = [];
      for (let yO = 0; yO < 6; yO++) OO[oy[yO]] = yO
    })();

    function Ty(OO, yO) {
      return .0625 + .015625 * OO * OO / yO
    }

    function uy(OO, yO, EO, kO, LO) {
      const zO = ly;
      return function(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO) {
        return (nO <= OO - HO ? 0 : 1) | (nO >= yO + HO ? 0 : 2) | (dO <= EO - HO ? 0 : 4) | (dO >= kO + HO ? 0 : 8) | (BO <= LO - HO ? 0 : 16) | (BO >= zO + HO ? 0 : 32)
      }(OO[zO], OO[zO + 1], OO[zO + 2], OO[zO + 3], OO[zO + 4], OO[zO + 5], yO, EO, kO, LO)
    }(() => {
      const OO = [];
      for (let yO = 0; yO < oy.length; yO++) {
        let EO = 0;
        for (let kO = yO + 1; kO <= oy.length; kO++) {
          const LO = 1 << oy[kO - 1];
          if (EO & LO) break;
          EO |= LO, OO.push({
            start: yO,
            end: kO,
            pO: EO
          })
        }
      }
    })();
    let qy = 0;

    function xy(OO, yO, EO) {
      let kO = -1,
        LO = 0;
      for (let zO = 0; zO < 6; zO++) {
        const EO = OO[zO],
          nO = OO[zO + 1];
        nO > EO && yO & 1 << iy[zO] && (kO < 0 && (kO = EO), LO = nO)
      }
      return kO < 0 ? (EO[0] = 0, EO[1] = 0, 0) : (EO[0] = kO, EO[1] = LO - kO, LO - kO)
    }
    class Ny {
      constructor(OO, yO) {
        this.Zh = OO, this.engine = yO, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(OO, yO) {
        if (!yO) return;
        const EO = yO.getProjectionMatrix().m,
          kO = 0 === qy && 0 === EO[15],
          LO = yO.globalPosition,
          {
            engine: zO
          } = this,
          nO = kO ? function(OO, yO, EO) {
            return Math.min(Math.abs(OO[0] * yO), Math.abs(OO[5] * EO)) / 2
          }(EO, zO.getRenderWidth(), zO.getRenderHeight()) : 0;
        LO.x === this.eyeX && LO.y === this.eyeY && LO.z === this.eyeZ && nO === this.focalPx && kO === this.culling || (this.epoch++, this.eyeX = LO.x, this.eyeY = LO.y, this.eyeZ = LO.z, this.focalPx = nO, this.culling = kO);
        const {
          epoch: dO,
          range: BO
        } = this, HO = this.Zh / 2, QO = HO * Math.sqrt(3), hO = OO.data, VO = OO.length;
        let tO = 0;
        for (let wO = 0; wO < VO; wO++) {
          const OO = hO[wO],
            yO = OO._noaFaceGroups;
          if (yO && (OO._noaFaceEpoch !== dO || OO._noaFaceMaterial !== OO.material)) {
            OO._noaFaceEpoch = dO, OO._noaFaceMaterial = OO.material;
            const EO = OO.xG,
              zO = EO && 1 === EO.length ? EO[0] : null;
            let hO = -1;
            if (kO && zO && ((gO = OO.material) && gO.backFaceCulling && (0 === gO.transparencyMode || 1 === gO.transparencyMode))) {
              const EO = OO.position,
                kO = LO.x - EO.x,
                zO = LO.y - EO.y,
                dO = LO.z - EO.z,
                BO = kO - HO,
                VO = zO - HO,
                tO = dO - HO;
              hO = uy(yO, kO, zO, dO, Ty(Math.sqrt(BO * BO + VO * VO + tO * tO) + QO, nO))
            }
            if (zO && hO !== OO._noaFaceMask) {
              OO._noaFaceMask = hO;
              let EO = 0,
                kO = yO[6]; - 1 !== hO && (kO = xy(yO, hO, BO), EO = BO[0]), OO._noaFaceCount = kO, zO.indexStart = 6 * EO, zO.indexCount = 6 * kO, zO.setBoundingInfo(OO.m_())
            }
          }
          yO && 0 === OO._noaFaceCount || (hO[tO++] = OO)
        }
        var gO;
        OO.length = tO
      }
    }
    var Iy = EO(43788),
      Yy = EO(42549),
      Xy = EO(65107),
      ay = EO(42558),
      Cy = EO(42494);
    let Py = 1;
    const ry = new WeakSet;

    function Wy() {
      return Py
    }

    function Ay() {
      Py = Py >= 1073741823 ? 1 : Py + 1
    }

    function ey(OO) {
      const yO = OO.metadata;
      if (!yO || !0 !== yO[Jy.h]) return;
      const EO = yO[Jy.j],
        kO = null === EO || void 0 === EO ? void 0 : EO._noaStamps;
      if (!EO || !kO) return;
      const LO = EO.entries.indexOf(OO);
      LO >= 0 && (kO[LO] = 0)
    }

    function Sy(OO) {
      const yO = OO.xG;
      for (let EO = 0; EO < yO.length; EO++) {
        const OO = yO[EO].dkO();
        if (OO && !OO.isFrozen) return !1
      }
      for (let EO = 0; EO < yO.length; EO++) {
        const OO = yO[EO].dkO();
        OO && ry.add(OO)
      }
      return !0
    }
    let My = !1;
    const OE = new WeakSet;

    function yE(OO, yO) {
      const EO = OO[yO];
      if ("function" !== typeof EO) throw new Error(`terrainDrawState: Babylon has no ${yO} to hook`);
      return EO
    }

    function EE(OO, yO, EO, kO, LO) {
      const zO = EO.Xh.Jh,
        nO = new Map;
      let dO = 0;
      const BO = new sy(EO, OO),
        HO = new Ny(zO, OO.IU());
      ! function(OO) {
        if (OE.has(OO) || (OE.add(OO), OO.onContextLostObservable.add(Ay), OO.aEO.add(Ay)), My) return;
        My = !0;
        const yO = Xy.b.prototype,
          EO = yE(yO, "_markSubMeshesAsDirty");
        Object.assign(yO, {
          _markSubMeshesAsDirty(OO) {
            EO.call(this, OO), ey(this)
          }
        });
        const kO = yE(Cy.c.prototype, "_syncParentEnabledState");
        Object.assign(Cy.c.prototype, {
          _syncParentEnabledState() {
            kO.call(this), ey(this)
          }
        });
        const LO = yE(ay.b.prototype, "resetDrawCache");
        ay.b.prototype.resetDrawCache = function(OO, yO) {
          LO.call(this, OO, yO), ey(this.getMesh())
        };
        const zO = Yy.d.prototype,
          nO = yE(zO, "markDirty");
        zO.markDirty = function(OO) {
          nO.call(this, OO), ry.has(this) && Ay()
        };
        const dO = yE(zO, "_markAllSubMeshesAsDirty");
        Object.assign(zO, {
          _markAllSubMeshesAsDirty(OO) {
            dO.call(this, OO), ry.has(this) && Ay()
          }
        })
      }(OO.IU());
      let QO = new Float64Array(384),
        hO = new Int32Array(64),
        VO = new Uint8Array(64),
        tO = new Float64Array(64),
        gO = new Int32Array(192),
        wO = 0;
      const bO = [],
        DO = new Float64Array(24),
        UO = () => {
          const OO = bO.pop();
          return void 0 !== OO ? (hO[OO] = 0, OO) : (wO === hO.length && (QO = kE(QO, new Float64Array(2 * QO.length)), hO = kE(hO, new Int32Array(2 * hO.length)), VO = kE(VO, new Uint8Array(2 * VO.length)), tO = kE(tO, new Float64Array(2 * tO.length)), gO = kE(gO, new Int32Array(2 * gO.length))), wO++)
        },
        RO = OO => {
          const yO = 6 * OO._noaSlot,
            EO = OO.RkO[0],
            kO = OO.RkO[1];
          QO[yO] = EO.x, QO[yO + 1] = EO.y, QO[yO + 2] = EO.z, QO[yO + 3] = kO.x, QO[yO + 4] = kO.y, QO[yO + 5] = kO.z
        },
        KO = (OO, yO, EO) => {
          if (!EO) return BO.see(OO, -1), !1;
          const kO = jy(OO);
          return kO && BO.seeThrough(tO[yO]), BO.see(OO, yO), !kO
        };
      let cO = -1;
      return OO.getActiveMeshCandidates = () => {
        const EO = OO.frustumPlanes,
          kO = yO._selectionContent;
        kO.reset(), (EO => {
          const kO = OO.frustumPlanes;
          dO = dO + 1 | 0 || 1;
          const LO = yO.blocks,
            zO = BO.ph(OO.activeCamera),
            nO = zO && !0;
          if (nO) {
            const yO = OO.IU().currentRenderPassId;
            yO !== cO && (cO = yO, Ay())
          }
          const HO = Wy(),
            tO = nO && !1;
          LO.length > 0 && function(OO, yO) {
            for (let EO = 0; EO < 6; EO++) {
              const kO = OO[EO],
                LO = kO.normal;
              yO[4 * EO] = LO.x, yO[4 * EO + 1] = LO.y, yO[4 * EO + 2] = LO.z, yO[4 * EO + 3] = kO.d
            }
          }(kO, DO);
          const wO = QO,
            bO = hO,
            UO = VO;
          for (let OO = 0; OO < LO.length; OO++) {
            const yO = LO[OO];
            if (!py.e.IsInFrustum(yO.RkO, kO)) continue;
            const QO = yO.entries;
            {
              const OO = yO._noaSlots,
                kO = yO._noaStamps,
                LO = yO._noaTerrain;
              for (let yO = 0; yO < QO.length; yO++) {
                const hO = OO[yO];
                if (bO[hO] !== dO && (bO[hO] = dO, UO[hO] = LE(wO, 6 * hO, DO) ? 1 : 0), 0 === UO[hO]) continue;
                const VO = QO[yO];
                if (nO && kO[yO] === HO) tO && 1 === LO[yO] && jy(VO) && 0, BO.see(VO, 1 === LO[yO] ? hO : -1);
                else if (nO) {
                  kO[yO] = HO;
                  const OO = !0 === VO.metadata[Iy.c];
                  LO[yO] = OO ? 1 : 0;
                  const EO = KO(VO, hO, OO);
                  !OO || EO && Sy(VO) || (kO[yO] = 0)
                } else zO ? KO(VO, hO, !0 === VO.metadata[Iy.c]) : Zy.d.prototype.push.call(EO, VO)
              }
              continue
            }
          }
          zO && BO.finish(EO, gO)
        })(kO), HO.apply(kO, OO.activeCamera);
        const zO = yO.UkO;
        for (let OO = 0; OO < zO.length; OO++) {
          const yO = zO[OO];
          yO.isEnabled() && Zy.d.prototype.push.call(kO, yO)
        }
        return LO(kO, EO), kO
      }, {
        ckO: () => BO.culled,
        rEO: (OO, yO) => {
          const LO = Math.floor(yO[0] / zO),
            dO = Math.floor(yO[1] / zO),
            BO = Math.floor(yO[2] / zO),
            HO = `${LO}|${dO}|${BO}`;
          let QO = nO.get(HO);
          if (!QO) {
            const OO = [0, 0, 0];
            EO.FkO([LO * zO - 1, dO * zO - 1, BO * zO - 1], null, OO), QO = Object.assign(kO(OO, zO + 2), {
              fkO: HO,
              GkO: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: UO()
            }), RO(QO), tO[QO._noaSlot] = (0, vy.g)(LO, dO, BO), gO[3 * QO._noaSlot] = LO, gO[3 * QO._noaSlot + 1] = dO, gO[3 * QO._noaSlot + 2] = BO, nO.set(HO, QO)
          }
          QO.GkO++, OO.metadata[Jy.k] = QO
        },
        ZkO: OO => {
          const yO = OO.metadata[Jy.k];
          yO && (yO.GkO--, yO.GkO <= 0 && (nO.delete(yO.fkO), bO.push(yO._noaSlot)), OO.metadata[Jy.k] = null)
        },
        DkO: (OO, yO) => {
          const EO = OO,
            kO = yO.metadata[Jy.k];
          (EO._noaSlots ??= []).push(kO._noaSlot), (EO._noaStamps ??= []).push(0), (EO._noaTerrain ??= []).push(0), EO.entries.push(yO)
        },
        removeEntry: (OO, yO) => {
          const EO = OO,
            kO = EO.entries,
            LO = kO.indexOf(yO);
          if (LO < 0) return;
          const zO = EO._noaSlots,
            nO = EO._noaStamps,
            dO = EO._noaTerrain,
            BO = kO.length - 1;
          kO[LO] = kO[BO], zO[LO] = zO[BO], nO[LO] = nO[BO], dO[LO] = dO[BO], kO.pop(), zO.pop(), nO.pop(), dO.pop()
        },
        AEO: OO => {
          for (const yO of nO.values()) {
            yO.uEO.pkO(OO), yO.TEO.pkO(OO);
            for (const EO of yO.RkO) EO.pkO(OO);
            RO(yO)
          }
        }
      }
    }

    function kE(OO, yO) {
      return yO.set(OO), yO
    }

    function LE(OO, yO, EO) {
      const kO = OO[yO],
        LO = OO[yO + 1],
        zO = OO[yO + 2],
        nO = OO[yO + 3],
        dO = OO[yO + 4],
        BO = OO[yO + 5];
      for (let HO = 0; HO < 24; HO += 4) {
        const OO = EO[HO],
          yO = EO[HO + 1],
          QO = EO[HO + 2];
        if (!(OO * (OO >= 0 ? nO : kO) + yO * (yO >= 0 ? dO : LO) + QO * (QO >= 0 ? BO : zO) + EO[HO + 3] >= 0)) return !1
      }
      return !0
    }

    function zE(OO, yO) {
      const EO = OO.ih,
        kO = OO.metadata[Jy.u] * Math.max(Math.abs(EO.x), Math.abs(EO.y), Math.abs(EO.z)),
        LO = OO.position;
      for (let zO = 0; zO < 6; zO++) {
        const OO = yO[zO],
          EO = OO.normal;
        if (EO.x * LO.x + EO.y * LO.y + EO.z * LO.z + OO.d <= -kO) return !1
      }
      return !0
    }
    class nE {
      constructor(OO, yO) {
        var EO = OO.TO;
        EO.zC(new Gy.e(EO));
        var kO = new Fy.b(BO);
        EO.skO = kO, kO.blocks = [];
        var LO, zO = {},
          dO = [];
        this.textPlanes = dO, this.ckO = () => LO.ckO(), this.AEO = OO => {
          QO(kO, OO), LO.AEO(OO)
        }, this.rEO = (yO, EO, nO) => {
          if (!yO.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!yO.metadata[Jy.j] && !yO.metadata[Jy.d]) {
            if (!EO) {
              var BO = kO.UkO;
              if (yO.metadata[Jy.q] && !yO.parent) {
                BO = dO;
                var QO = yO.m_().lkO;
                yO.metadata[Jy.u] = QO.center.length() + QO.radius, yO.iN = !0
              }
              return BO.push(yO), yO.metadata[Jy.c] = BO, void(yO.metadata[Jy.d] = !0)
            }
            var VO = Math.floor(nO[0] / HO),
              tO = Math.floor(nO[1] / HO),
              gO = Math.floor(nO[2] / HO),
              wO = VO + "|" + tO + "|" + gO,
              bO = zO[wO];
            if (!bO) {
              var DO = [VO * HO, tO * HO, gO * HO],
                UO = [0, 0, 0];
              OO.uV.FkO(DO, null, UO), bO = hO(UO, HO), kO.blocks.push(bO), zO[wO] = bO, bO.fkO = wO
            }
            LO.rEO(yO, nO), LO.DkO(bO, yO), bO.GkO = (bO.GkO || 0) + 1, yO.metadata[Jy.j] = bO, yO.metadata[Jy.h] = !0, yO.iN = !0
          }
        }, this.ZkO = OO => {
          if (OO.metadata) {
            OO.metadata[Jy.d] && ((0, vy.j)(OO.metadata[Jy.c], OO), OO.metadata[Jy.d] = !1), OO.metadata[Jy.c] === dO && (OO.iN = !1), OO.metadata[Jy.c] = void 0, OO.metadata[Jy.u] = void 0;
            var yO = OO.metadata[Jy.j];
            yO && yO.entries && (OO.metadata[Jy.h] && LO.removeEntry(yO, OO), yO.GkO--, yO.GkO <= 0 && (delete zO[yO.fkO], (0, vy.j)(kO.blocks, yO))), LO.ZkO(OO), OO.metadata[Jy.j] = null, OO.metadata[Jy.h] = !1
          }
        }, this.okO = function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (OO.metadata[Jy.j]) {
            if (OO.metadata[Jy.h] === yO) return;
            var EO = OO.metadata[Jy.j];
            EO && EO.entries && (yO ? LO.DkO(EO, OO) : LO.removeEntry(EO, OO)), OO.metadata[Jy.h] = yO
          } else {
            if (OO.metadata[Jy.d] === yO) return;
            var zO = OO.metadata[Jy.c] || kO.UkO;
            yO ? zO.push(OO) : (0, vy.j)(zO, OO), OO.metadata[Jy.d] = yO
          }
        };
        var BO = () => {},
          HO = yO * OO.uV.Xh.Jh,
          QO = (OO, yO) => {
            OO.blocks.forEach((OO => {
              OO.uEO.pkO(yO), OO.TEO.pkO(yO), OO.RkO.forEach((OO => OO.pkO(yO))), OO.blocks && QO(OO, yO)
            }))
          },
          hO = (OO, yO) => {
            var EO = new nO.m(OO[0], OO[1], OO[2]),
              kO = new nO.m(OO[0] + yO, OO[1] + yO, OO[2] + yO);
            return new fy.d(EO, kO, void 0, void 0, void 0, BO)
          };
        LO = EE(EO, kO, OO.uV, hO, ((OO, yO) => {
          for (var EO = 0; EO < dO.length; EO++) {
            var kO = dO[EO];
            kO.isEnabled(!1) && (zE(kO, yO) && Zy.d.prototype.push.call(OO, kO))
          }
        }))
      }
    }

    function dE(OO) {
      const {
        holderPosition: yO,
        holderRotation: EO,
        F_: kO,
        fov: LO,
        near: zO,
        far: nO
      } = OO.model.R_, dO = OO.IkO;
      dO.position.xEO(yO[0], yO[1], yO[2]), dO.rotation.xEO(EO[0], EO[1], EO[2]);
      const BO = OO.camera;
      BO.position.xEO(kO[0], kO[1], kO[2]), BO.fov = LO, BO.minZ = zO, BO.maxZ = nO
    }

    function BE(OO) {
      const yO = OO.IU(),
        EO = yO,
        kO = EO._gl;
      if (!kO || EO.rG < 2 || yO.kS || kO.getParameter(kO.DEPTH_BITS) < 24) return !1;
      const LO = OO._renderingManager,
        zO = LO.getRenderingGroup(-1),
        nO = LO.getRenderingGroup(0),
        dO = Dy.d.prototype.render;
      return zO.render = function(OO, yO, EO, kO, LO, zO, BO, HO, QO) {
        (OO || nO._empty) && dO.call(this, OO, yO, EO, kO, LO, zO, BO, HO, QO)
      }, nO.render = function(OO, EO, LO, nO) {
        let BO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          HO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          hO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          VO = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          tO = arguments.length > 8 ? arguments[8] : void 0;
        OO ? dO.call(this, OO, EO, LO, nO, BO, HO, hO, VO, tO) : (yO.setAlphaMode(QO.d.ALPHA_DISABLE), dO.call(this, null, !1, !1, nO, BO, HO, hO, !1), zO._empty || (kO.depthRange(1, 1), dO.call(zO, null, EO, LO, nO, BO, HO, hO, VO, tO), kO.depthRange(0, 1)), dO.call(this, null, EO, LO, nO, !1, !1, !1, VO, tO))
      }, !0
    }

    function HE(OO, yO) {
      return [yO, cy.e].map(((yO, EO) => {
        const kO = new LO.d("light", nO.m.FromArray(yO), OO);
        return kO.diffuse = zO.c.FromArray([1, 1, 1]), kO.specular = zO.c.FromArray([1, 1, 1]), kO.intensity = cy.c[EO], kO
      }))
    }
    class QE extends BO.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(OO) {
        var yO;
        this.heldTexture = OO, this.particleTexture = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.mirror) && void 0 !== yO ? yO : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        OO && (this.particleTexture = null, (0, HO.v)(this.heldTexture), this.heldTexture = null), super.dispose(OO, yO, EO)
      }
    }

    function hE(OO, yO, EO, kO) {
      return yO && !yO.failed ? yO.XM(EO, kO) : new QE(EO, kO, OO)
    }
    const VE = new WeakMap;

    function tE(OO, yO, EO) {
      var kO;
      let LO = null !== (kO = VE.get(OO)) && void 0 !== kO ? kO : null;
      return !LO && OO.IU().rG >= 2 && (LO = new Hy(OO, (yO => {
        console.error(`Particle programs failed in scene ${OO.uid}: ${yO}`)
      })), VE.set(OO, LO)), hE(OO, LO, yO, EO)
    }
    const gE = kO.c.Zero();
    const wE = {
      rkO: function(OO, yO) {
        return new hy(OO, yO.dN, {
          preserveDrawingBuffer: yO.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      CkO: function(OO, yO) {
        ! function(OO, yO, EO) {
          const kO = new Ry.d(OO.engine);
          OO.TO = kO, kO.detachControl(), kO.autoClear = !1, Uy.b.MIN_RENDERINGGROUPS = -1;
          for (let zO = Uy.b.MIN_RENDERINGGROUPS; zO <= 1; zO++) kO.setRenderingOrder(zO, Dy.d.PainterSortCompare, Dy.d.PainterSortCompare, Dy.d.PainterSortCompare);
          kO.setRenderingAutoClearDepthStencil(0, !1), by.b.Enabled = !1, OO.qkO = new nE(OO, Math.round(yO.xkO)), OO.IkO = new wy.d("camHolder", kO), OO.camera = new gy.c("camera", new nO.m(0, 0, 0), kO), OO.camera.parent = OO.IkO, dE(OO), (0, cy.f)(OO, ((OO, yO, EO) => (0, Ky.f)(yO, EO, OO.TO))), kO.clearColor = zO.f.FromArray(yO.clearColor), kO.ambientColor = zO.c.FromArray(yO.ambientColor);
          const LO = EO(kO, yO.akO);
          kO.onNewLightAddedObservable.add((OO => {
            LO.some((yO => yO === OO)) || console.error(`Light "${OO.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), kO.skipPointerMovePicking = !0
        }(OO, yO, HE), BE(OO.TO)
      },
      NkO: dE,
      setBabylonFog: function(OO, yO, EO, kO) {
        const LO = OO.TO;
        LO.fogMode = 3, LO.fogStart = yO, LO.fogEnd = EO, LO.fogColor.set(kO[0], kO[1], kO[2])
      },
      AkO: function(OO, yO, EO) {
        return OO.engine.rG >= 2 && !OO.ekO && (OO.ekO = new Hy(OO.TO, OO.SkO)), hE(OO.TO, OO.ekO, yO, EO)
      },
      OLO: function(OO, yO) {
        OO.TO.IG.forEach((EO => {
          if (EO instanceof dy) return void EO.AEO(yO, OO.uV.mg);
          const kO = EO;
          if (kO.emitter.getConnectedParticleSystems)
            for (const OO of kO._particles) OO.position.set(OO.position.x - yO[0], OO.position.y - yO[1], OO.position.z - yO[2]);
          else {
            if (!kO.worldOffset) throw new Error("Particle system has no world offset");
            kO.worldOffset.x = -OO.uV.mg[0], kO.worldOffset.y = -OO.uV.mg[1], kO.worldOffset.z = -OO.uV.mg[2]
          }
        }))
      },
      linesFromArrays: function(OO, yO, EO) {
        const kO = new dO.e(yO, OO.TO, null, void 0, void 0, !1);
        return (0, Ky.c)(yO, EO, OO.TO, kO), kO
      },
      tkO: ey,
      MkO: function(OO, yO) {
        return gE.origin.bS(yO.origin), gE.direction.bS(yO.direction), gE.length = yO.length, gE.epsilon = yO.epsilon, gE.MkO(OO, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);