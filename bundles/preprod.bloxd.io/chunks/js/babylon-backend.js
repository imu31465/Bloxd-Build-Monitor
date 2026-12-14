export const id = 0;
export const ids = [0];
export const modules = {
  63996: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      addBabylonLights: () => VN,
      createSceneParticleSystem: () => BN,
      default: () => RN
    });
    var dT = NT(64e3),
      yT = (NT(41270), NT(43267), NT(41753), NT(64008)),
      rT = NT(41695),
      xT = NT(41699),
      YT = NT(64016),
      GT = NT(64024),
      oT = NT(42559),
      VT = (NT(43272), NT(64038)),
      hT = NT(64033),
      mT = NT(42504);
    const WT = new Map([
      [0, mT.b.ALPHA_ONEONE],
      [1, mT.b.ALPHA_COMBINE],
      [2, mT.b.ALPHA_ADD],
      [3, mT.b.ALPHA_MULTIPLY],
      [-1, mT.b.ALPHA_SUBTRACT]
    ]);

    function BT(TT) {
      var wT;
      return null !== (wT = WT.get(TT)) && void 0 !== wT ? wT : TT
    }
    const FT = [3, 2],
      RT = new Map;

    function ST(TT) {
      if (4 === TT) return FT;
      let wT = RT.get(TT);
      return wT || (wT = [TT], RT.set(TT, wT)), wT
    }
    var AT = NT(41167);
    const DT = 16,
      MT = 256,
      uT = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      fT = 256,
      kT = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        VR: 156,
        remap: 220
      },
      XT = [kT.colorCount, kT.velocityCount, kT.remapCount, kT.ramp],
      UT = "gpuParticles",
      lT = "gpuParticlesSummed",
      bT = kT,
      gT = TT => TT / 4,
      eT = (TT, wT, NT, dT) => Array.from({
        length: wT
      }, ((yT, rT) => `(${((TT,wT,NT)=>0===wT?`${TT} < 1`:wT===NT-1?`${TT} >= ${wT}`:`${TT} == ${wT}`)(TT,rT,wT)} ? ${NT(rT)} : ${dT})`)).join("\n\t\t+ "),
      LT = (TT, wT, NT) => `vec4 ${TT}(int i) {\n\treturn ${eT("i",NT,(TT=>`gpuParticleSystem[${wT+TT}]`),"vec4(0.0)")};\n}\n`,
      ET = `\n${LT("colorPositionsAt",gT(bT.colorPositions),4)}\n${LT("color1At",gT(bT.color1),DT)}\n${LT("color2At",gT(bT.color2),DT)}\n${LT("velocityAt",gT(bT.VR),DT)}\n${LT("remapStopAt",gT(bT.remap),DT)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${eT("j",4,(TT=>`v[${TT}]`),"0.0")};\n}\n`,
      iT = (TT, wT, NT, dT) => TT ? `${NT}(${dT})` : `gpuParticleSystem[${wT} + ${dT}]`,
      cT = TT => `gpuParticleSystem[${TT>>2}].${"xyzw"[3&TT]}`,
      KT = TT => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${gT(bT.colorPositions)}\n#define COLOR1 ${gT(bT.color1)}\n#define COLOR2 ${gT(bT.color2)}\n#define VELOCITY ${gT(bT.VR)}\n#define REMAP ${gT(bT.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${cT(bT.gravity)}, ${cT(bT.gravity+1)}, ${cT(bT.gravity+2)}); }\nint colorCount() { return int(${cT(bT.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${gT(bT.colorDead)}]; }\nint velocityCount() { return int(${cT(bT.velocityCount)}); }\nint remapCount() { return int(${cT(bT.remapCount)}); }\n${TT?ET:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${TT?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${iT(TT,"COLOR1","color1At","i")}, ${iT(TT,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${iT(TT,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${iT(TT,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${iT(TT,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${iT(TT,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${iT(TT,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${iT(TT,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${iT(TT,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      jT = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    AT.e.ShadersStore[`${UT}VertexShader`] = KT(!1), AT.e.ShadersStore[`${UT}PixelShader`] = jT, AT.e.ShadersStore[`${lT}VertexShader`] = KT(!0), AT.e.ShadersStore[`${lT}PixelShader`] = jT;
    const PT = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      qT = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var zT = NT(41297);
    class sT {
      constructor(TT) {
        this.capacity = TT, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const wT = Math.max(1, TT);
        this.records = new Float32Array(16 * wT), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(wT).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(TT) {
        const wT = this.capacity;
        for (let NT = 0; NT < wT; NT++) {
          const NT = this.cursor;
          if (this.cursor = NT + 1 === wT ? 0 : NT + 1, this.deaths[NT] <= TT) return NT
        }
        return -1
      }
      written(TT, wT) {
        this.deaths[TT] = wT, TT >= this.highWater && (this.highWater = TT + 1), this.uploadFrom < 0 ? (this.uploadFrom = TT, this.uploadTo = TT + 1) : TT >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, TT + 1) : this.wrapTo = Math.max(this.wrapTo, TT + 1)
      }
      shiftTimes(TT) {
        const wT = this.records,
          NT = 16 * this.highWater;
        for (let dT = uT.time; dT < NT; dT += 16) wT[dT] -= TT;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(TT) {
        this.uploadFrom >= 0 && (TT(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && TT(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(TT) {
        let wT = 0;
        for (let NT = 0; NT < this.highWater; NT++) this.deaths[NT] > TT && wT++;
        return wT
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var aT = NT(64028),
      pT = NT(64036);
    class nT {
      constructor() {
        this.particleEmitterType = new pT.e, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = xT.m.Zero(), this.worldOffset = new xT.m(0, 0, 0), this.color1 = new rT.h(1, 1, 1, 1), this.color2 = new rT.h(1, 1, 1, 1), this.colorDead = new rT.h(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var TT;
        return null !== (TT = vT(this).direction1) && void 0 !== TT ? TT : xT.m.Zero()
      }
      set direction1(TT) {
        const wT = vT(this);
        wT.direction1 && (wT.direction1 = TT)
      }
      get direction2() {
        var TT;
        return null !== (TT = vT(this).direction2) && void 0 !== TT ? TT : xT.m.Zero()
      }
      set direction2(TT) {
        const wT = vT(this);
        wT.direction2 && (wT.direction2 = TT)
      }
      get minEmitBox() {
        var TT;
        return null !== (TT = vT(this).minEmitBox) && void 0 !== TT ? TT : xT.m.Zero()
      }
      set minEmitBox(TT) {
        const wT = vT(this);
        wT.minEmitBox && (wT.minEmitBox = TT)
      }
      get maxEmitBox() {
        var TT;
        return null !== (TT = vT(this).maxEmitBox) && void 0 !== TT ? TT : xT.m.Zero()
      }
      set maxEmitBox(TT) {
        const wT = vT(this);
        wT.maxEmitBox && (wT.maxEmitBox = TT)
      }
      createBoxEmitter(TT, wT, NT, dT) {
        const yT = new pT.e;
        return this.particleEmitterType = yT, yT.direction1 = TT, yT.direction2 = wT, yT.minEmitBox = NT, yT.maxEmitBox = dT, yT
      }
      addColorGradient(TT, wT, NT) {
        return this.colorGradients ??= [], this.colorGradients.push(new aT.b(TT, wT, NT)), this.colorGradients.sort(JT), this
      }
      removeColorGradient(TT) {
        return OT(this.colorGradients, TT), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(TT, wT, NT) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new aT.e(TT, wT, NT)), this.velocityGradients.sort(JT), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(TT, wT, NT) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new aT.e(TT, wT, NT)), this.colorRemapGradients.sort(JT), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(TT, wT) {
        return this.rampGradients ??= [], this.rampGradients.push(new aT.d(TT, wT)), this.rampGradients.sort(JT), this
      }
      removeRampGradient(TT) {
        return OT(this.rampGradients, TT), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function vT(TT) {
      return TT.particleEmitterType
    }

    function JT(TT, wT) {
      return TT.gradient < wT.gradient ? -1 : TT.gradient > wT.gradient ? 1 : 0
    }

    function OT(TT, wT) {
      const NT = TT ? TT.findIndex((TT => TT.gradient === wT)) : -1;
      NT >= 0 && TT.splice(NT, 1)
    }
    class CT extends nT {
      constructor(TT, wT, NT) {
        super(), this.name = TT, this.host = NT, this.onDispose = ZT, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = xT.m.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.kW = !1, this.emitterMatrix = new xT.e, this.inverseEmitterMatrix = new xT.e, this.spawned = {
          position: new xT.m,
          direction: new xT.m
        }, this.ring = new sT(wT)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(TT) {
        var wT;
        null === (wT = this.emitterDisposed) || void 0 === wT || wT.remove(), this.emitterDisposed = null, this.emitterValue = TT, TT && IT(TT) && (this.emitterDisposed = TT.hTT.add((() => {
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
        return !this.kW && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var TT;
        let wT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.kW || (this.kW = !0, null === (TT = this.emitterDisposed) || void 0 === TT || TT.remove(), this.emitterDisposed = null, wT && ((0, oT.q)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(TT) {
        const wT = this.emitter;
        return !!wT && !(IT(wT) && !wT.isEnabled()) && this.animate(TT)
      }
      animate(TT) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const wT = this.updateSpeed * TT;
        let NT;
        return this.manualEmitCount > -1 ? (NT = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (NT = this.emitRate * wT | 0, this.newPartsExcess += this.emitRate * wT - NT), this.newPartsExcess > 1 && (NT += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (NT = 0), this.alive = this.liveUntil > this.time, this.time += wT, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), NT > 0 && this.spawn(NT), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.kW && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var TT;
        return this.started = !1, null === (TT = this.onAnimationEnd) || void 0 === TT || TT.call(this), !!this.kW || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(TT, wT) {
        TT[wT] = this.anchor[0] + this.shift[0] + this.worldOffset.x, TT[wT + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, TT[wT + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      MdT(TT, wT) {
        this.emitterValue && IT(this.emitterValue) ? (this.shift[0] -= TT[0], this.shift[1] -= TT[1], this.shift[2] -= TT[2]) : this.worldOffset.set(-wT[0], -wT[1], -wT[2])
      }
      spawn(TT) {
        var wT, NT;
        const dT = this.emitterValue,
          yT = IT(dT) ? dT.getWorldMatrix() : xT.e.TranslationToRef(dT.x, dT.y, dT.z, this.emitterMatrix);
        yT.invertToRef(this.inverseEmitterMatrix);
        const {
          position: rT,
          direction: YT
        } = this.spawned, GT = this.spawned, oT = this.ring, VT = this.liveUntil <= this.time;
        VT && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, oT.restart());
        const {
          records: hT,
          recordBits: mT
        } = oT, WT = uT, BT = null === (wT = this.getColorGradients()) || void 0 === wT ? void 0 : wT[0], FT = BT ? BT.color1 : this.color1, RT = BT ? null !== (NT = BT.color2) && void 0 !== NT ? NT : BT.color1 : this.color2;
        for (let xT = 0; xT < TT; xT++) {
          const TT = oT.freeSlot(this.time);
          if (TT < 0) break;
          const wT = (0, zT.n)(this.minLifeTime, this.maxLifeTime),
            NT = (0, zT.n)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(yT, rT, GT, !1), this.particleEmitterType.startDirectionFunction(yT, YT, GT, !1, this.inverseEmitterMatrix), 0 === NT ? YT.set(0, 0, 0) : YT.scaleInPlace(NT);
          const dT = (0, zT.n)(this.minSize, this.maxSize);
          VT && 0 === xT && (this.anchor[0] = rT.x, this.anchor[1] = rT.y, this.anchor[2] = rT.z);
          const BT = 16 * TT;
          hT[BT + WT.position] = rT.x - this.anchor[0] - this.shift[0], hT[BT + WT.position + 1] = rT.y - this.anchor[1] - this.shift[1], hT[BT + WT.position + 2] = rT.z - this.anchor[2] - this.shift[2], hT[BT + WT.time] = this.time - this.epoch, hT[BT + WT.direction] = YT.x, hT[BT + WT.direction + 1] = YT.y, hT[BT + WT.direction + 2] = YT.z, hT[BT + WT.lifeTime] = wT, hT[BT + WT.size] = dT, mT[BT + WT.seed] = 4294967296 * Math.random() >>> 0;
          const ST = Math.random();
          hT[BT + WT.colour] = FT.r + (RT.r - FT.r) * ST, hT[BT + WT.colour + 1] = FT.g + (RT.g - FT.g) * ST, hT[BT + WT.colour + 2] = FT.b + (RT.b - FT.b) * ST, hT[BT + WT.colour + 3] = FT.a + (RT.a - FT.a) * ST;
          const AT = this.time + wT;
          AT > this.liveUntil && (this.liveUntil = AT), oT.written(TT, AT)
        }
      }
    }

    function ZT() {}

    function IT(TT) {
      return void 0 !== TT.position
    }

    function tT(TT, wT, NT, dT) {
      const yT = kT;
      wT.fill(0), TT.gravity.toArray(wT, yT.gravity), TT.colorDead.toArray(wT, yT.colorDead), NT[yT.ramp] = TT.useRampGradients ? 1 : 0;
      const rT = TT.getColorGradients(),
        xT = Nw(TT, rT, "colour", dT);
      NT[yT.colorCount] = xT;
      for (let mT = 0; mT < xT; mT++) {
        var YT;
        const TT = rT[dw(rT, mT)];
        wT[yT.colorPositions + mT] = TT.gradient, TT.color1.toArray(wT, yT.color1 + 4 * mT), (null !== (YT = TT.color2) && void 0 !== YT ? YT : TT.color1).toArray(wT, yT.color2 + 4 * mT)
      }
      const GT = TT.getVelocityGradients(),
        oT = Nw(TT, GT, "VR", dT);
      NT[yT.velocityCount] = oT;
      for (let mT = 0; mT < oT; mT++) xw(wT, yT.VR + 4 * mT, GT[dw(GT, mT)]);
      const VT = TT.useRampGradients ? TT.getColorRemapGradients() : null,
        hT = Nw(TT, VT, "colour remap", dT);
      NT[yT.remapCount] = hT;
      for (let mT = 0; mT < hT; mT++) xw(wT, yT.remap + 4 * mT, VT[dw(VT, mT)])
    }
    const QT = [];

    function HT(TT, wT) {
      return Tw(TT, QT), !rw(QT, wT.key) && (wT.key.length = 0, wT.key.push(...QT), wT.key.length > 0 && function(TT, wT) {
        for (let NT = 0; NT < MT; NT++) aT.i.GetCurrentGradient(NT / MT, TT, ((TT, wT, NT) => {
          rT.e.LerpToRef(TT.color, wT.color, NT, ww)
        })), wT[4 * NT] = 255 * ww.r, wT[4 * NT + 1] = 255 * ww.g, wT[4 * NT + 2] = 255 * ww.b, wT[4 * NT + 3] = 255
      }(TT.getRampGradients(), wT.texels), !0)
    }

    function Tw(TT, wT) {
      wT.length = 0;
      const NT = TT.useRampGradients ? TT.getRampGradients() : null;
      if (null !== NT && void 0 !== NT && NT.length) {
        wT.push(NT.length);
        for (const TT of NT) wT.push(TT.gradient, TT.color.r, TT.color.g, TT.color.b)
      }
    }
    const ww = new rT.e;

    function Nw(TT, wT, NT, dT) {
      return wT ? wT.length > DT ? (dT(`particleStops:${NT}`, `GPU particles use the first 2 and last 14 of more than 16 ${NT} gradient stops (${TT.name})`), DT) : wT.length : 0
    }

    function dw(TT, wT) {
      return wT < 2 || TT.length <= DT ? wT : TT.length - DT + wT
    }
    const yw = new Float32Array(284);
    new Uint32Array(yw.buffer);

    function rw(TT, wT) {
      if (TT.length !== wT.length) return !1;
      for (let NT = 0; NT < TT.length; NT++)
        if (TT[NT] !== wT[NT]) return !1;
      return !0
    }

    function xw(TT, wT, NT) {
      var dT;
      TT[wT] = NT.gradient, TT[wT + 1] = NT.factor1, TT[wT + 2] = null !== (dT = NT.factor2) && void 0 !== dT ? dT : NT.factor1
    }
    class Yw extends CT {
      constructor(TT, wT, NT, dT) {
        super(TT, wT, NT), this.renderer = NT, this.AN = dT, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (TT, wT) => {
          const {
            engine: NT
          } = this, dT = NT._gl;
          NT._bindTextureDirectly(dT.TEXTURE_2D, this.records, !0), NT._unpackFlipY(!1);
          const yT = this.ring.recordBits;
          for (let rT = TT; rT < wT;) {
            const TT = Math.floor(rT / fT),
              NT = Math.min(wT, (TT + 1) * fT);
            dT.texSubImage2D(dT.TEXTURE_2D, 0, rT % fT * 4, TT, 4 * (NT - rT), 1, dT.RGBA_INTEGER, dT.UNSIGNED_INT, yT, 16 * rT), rT = NT
          }
          NT._bindTextureDirectly(dT.TEXTURE_2D, null)
        }, this.id = TT;
        const yT = dT.bS();
        this.engine = yT;
        const rT = Math.max(1, wT),
          xT = Math.min(rT, fT);
        this.records = yT.createRawTexture(null, 4 * xT, Math.ceil(rT / xT), VT.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, VT.b.TEXTURE_NEAREST_SAMPLINGMODE, null, VT.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.AN.getAnimationRatio() || 1;
        const wT = this.AN.getFrameId();
        if (wT === this.animatedFrame) return !1;
        const NT = super.animate(TT);
        return NT && (this.animatedFrame = wT, this.ring.takeUploads(this.uploadSlots)), NT
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(TT) {
        tT(this, this.uniforms, this.uniformBits, TT);
        for (const NT of XT) this.uniforms[NT] = this.uniformBits[NT];
        var wT;
        HT(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (wT = this.ramp) || void 0 === wT || wT.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = hT.d.CreateRGBATexture(this.rampTexels.texels, MT, 1, this.AN, !1, !1, VT.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var TT;
        this.records.dispose(), null === (TT = this.ramp) || void 0 === TT || TT.dispose(), this.ramp = null
      }
    }
    const Gw = "the context was lost before the programs linked";
    class ow {
      constructor(TT, wT) {
        this.AN = TT, this.reportFailure = wT, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = UT, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const wT = new Set;
          return (NT, dT) => {
            wT.has(NT) || (wT.add(NT), console.warn(TT + dT))
          }
        }(), this.engine = TT.bS(), this.whiteRamp = hT.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, TT, !1, !1, VT.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const NT = this.linkPair(UT),
          dT = null !== NT && NT !== Gw ? this.linkPair(lT) : NT;
        null === dT && null !== NT ? (console.warn(`GPU particles link their fallback here: ${NT}`), this.reportFailure(NT, !0)) : null !== dT && this.fail(dT === Gw ? Gw : null !== NT && void 0 !== NT ? NT : dT)
      }
      J3(TT, wT) {
        const NT = fT * this.engine.getCaps().maxTextureSize;
        wT > NT && this.warnOnce(`capacity:${TT}`, `particle system ${TT} holds ${NT} particles, not ${wT}: its records texture's limit`);
        const dT = new Yw(TT, Math.min(wT, NT), this, this.AN);
        return this.AN.addParticleSystem(dT), dT
      }
      canDraw(TT) {
        var wT, NT;
        if (this.failed || null === (wT = TT.texture) || void 0 === wT || null === (NT = wT.mirror) || void 0 === NT || !NT.isReady()) return !1;
        for (const dT of ST(TT.blendMode))
          if (!this.effectFor(dT).isReady()) return !1;
        return !0
      }
      disposeStopped(TT) {
        this.AN._toBeDisposed.push(TT)
      }
      remove(TT) {
        this.AN.removeParticleSystem(TT), TT.releaseGl()
      }
      render(TT) {
        var wT;
        if (!TT.isReady() || !TT.hasLiveParticles()) return 0;
        const {
          engine: NT,
          AN: dT,
          frame: yT
        } = this;
        TT.prepareDraw(this.warnOnce), TT.drawOffset(yT, 0), yT[3] = TT.drawTime();
        const rT = TT.ring.drawStart(),
          xT = TT.ring.drawCount(),
          YT = null !== (wT = TT.ramp) && void 0 !== wT ? wT : this.whiteRamp;
        NT.setState(!1);
        for (const GT of ST(TT.blendMode)) {
          const wT = this.effectFor(GT);
          NT.enableEffect(wT), wT.setTexture("gpuParticleTexture", TT.texture.mirror), wT.setTexture("gpuParticleRampTexture", YT), wT._bindTexture("gpuParticleRecords", TT.records), wT.setMatrix("gpuParticleView", dT.getViewMatrix()), wT.setMatrix("gpuParticleProjection", dT.getProjectionMatrix()), wT.setFloatArray4("gpuParticleSystem", TT.uniforms), wT.setFloat4("gpuParticleFrame", yT[0], yT[1], yT[2], yT[3]), wT.setFloat2("gpuParticleRange", rT, xT), wT.setFloat("gpuParticleRamp", TT.uniforms[kT.ramp]), NT.bindBuffers(this.vertexBuffers, null, wT), NT.setAlphaMode(BT(GT)), NT.drawArraysType(VT.b.MATERIAL_TriangleStripDrawMode, 0, 4, xT), wT._bindTexture("gpuParticleRecords", null)
        }
        return NT.setAlphaMode(VT.b.ALPHA_DISABLE), xT
      }
      linkPair(TT) {
        this.shader = TT, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(TT, ""), this.multiplyEffect = this.createEffect(TT, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(TT) {
        const wT = TT.getPipelineContext(),
          NT = this.gl();
        NT && null === this.pairFailure && (!wT || wT.isParallelCompiled && !wT.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : wT.isParallelCompiled && wT.program && (NT.getProgramParameter(wT.program, NT.LINK_STATUS) || this.programFailed(function(TT, wT, NT) {
          if (TT.isContextLost()) return Gw;
          for (const [dT, yT] of [
              ["VERTEX SHADER", wT.vertexShader],
              ["FRAGMENT SHADER", wT.fragmentShader]
            ]) {
            const wT = yT && !TT.getShaderParameter(yT, TT.COMPILE_STATUS) ? TT.getShaderInfoLog(yT) : null;
            if (wT) return `${dT} ${wT}`
          }
          return TT.getProgramInfoLog(NT) || "a program did not link"
        }(NT, wT, wT.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(TT) {
        return 3 === TT ? this.multiplyEffect : this.effect
      }
      createEffect(TT, wT) {
        return this.engine.createEffect(TT, [], PT, qT, wT, void 0, void 0, ((wT, NT) => {
          var dT;
          TT === this.shader && this.programFailed(null !== (dT = this.gl()) && void 0 !== dT && dT.isContextLost() ? Gw : function(TT) {
            const wT = TT.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(wT) ? "a program failed, its log not in this browser's stack" : wT.replace(/^Error: /, "")
          }(NT))
        }))
      }
      programFailed(TT) {
        this.linkingPair ? this.pairFailure ??= TT : this.fail(TT)
      }
      fail(TT) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${TT}`), this.reportFailure(TT, !1);
          for (const TT of this.AN.GK.slice()) TT instanceof Yw && TT.disposeOnStop && TT.dispose()
        }
      }
    }
    var Vw = NT(41129);
    class hw extends Vw.d {
      createEffect() {
        const TT = super.createEffect(...arguments);
        return Ww(TT), mw.has(TT) || (mw.add(TT), TT.onCompileObservable.add((() => {
          Ww(TT)
        }))), TT
      }
    }
    const mw = new WeakSet;

    function Ww(TT) {
      TT._vertexSourceCodeBeforeMigration = "", TT._fragmentSourceCodeBeforeMigration = ""
    }
    var Bw = NT(41528),
      Fw = NT(42414),
      Rw = NT(41246),
      Sw = NT(41487),
      Aw = NT(41479),
      Dw = NT(41395),
      Mw = NT(43313),
      uw = NT(42728),
      fw = NT(64044),
      kw = NT(64051),
      Xw = NT(64059),
      Uw = NT(41430),
      lw = NT(42688),
      bw = NT(42681),
      gw = NT(41619);
    new Uint8Array(0), new Uint8Array(0);
    const ew = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function Lw(TT) {
      if (TT.visibility < 1 || !TT.isVisible || !TT.isEnabled() || TT.metadata[ew] || !TT.isReady()) return !0;
      const wT = TT.rK;
      if (!wT || 0 === wT.length) return !0;
      for (let NT = 0; NT < wT.length; NT++) {
        const dT = wT[NT],
          yT = dT.gdT();
        if (!yT || !yT.isReadyForSubMesh(TT, dT, !1)) return !0
      }
      return !1
    }
    class Ew {
      constructor(TT, wT) {
        this.Hm = TT, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, wT.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Jh(TT) {
        var wT;
        const NT = this.armed;
        if (this.armed = !1, this.vis = null, !NT) return !1;
        this.culled = 0;
        const {
          Hm: dT
        } = this, yT = null === (wT = dT.aK) || void 0 === wT ? void 0 : wT.visibility;
        if (!yT || !TT || dT.Hh.oq) return !1;
        if (!(dT.rm.LdT[0] >= 4)) return !1;
        const rT = TT.getProjectionMatrix().m;
        if (0 !== rT[15]) return !1;
        const xT = dT.aB,
          YT = TT.globalPosition,
          GT = this.eye;
        return GT[0] = YT.x + xT[0], GT[1] = YT.y + xT[1], GT[2] = YT.z + xT[2], !!yT.eyeClear(GT[0], GT[1], GT[2], TT.minZ, rT, dT.rm) && (this.vis = yT, this.passable.clear(), this.count = 0, !0)
      }
      see(TT, wT) {
        const NT = this.count++;
        if (NT === this.cellSlots.length) {
          const TT = new Int32Array(2 * NT);
          TT.set(this.cellSlots), this.cellSlots = TT
        }
        this.cellSlots[NT] = wT, this.meshes[NT] = TT
      }
      seeThrough(TT) {
        this.passable.add(TT)
      }
      finish(TT, wT) {
        const {
          vis: NT,
          eye: dT,
          meshes: yT,
          count: rT,
          cellSlots: xT
        } = this, {
          rm: YT
        } = this.Hm, [GT, oT] = YT.LdT, VT = null !== NT && NT.update(dT[0], dT[1], dT[2], YT.nh, GT, oT, this.passable);
        let hT = 0;
        for (let mT = 0; mT < rT; mT++) {
          const dT = yT[mT];
          if (VT) {
            const TT = 3 * xT[mT];
            if (TT >= 0 && !NT.isDrawn(wT[TT], wT[TT + 1], wT[TT + 2])) {
              hT++;
              continue
            }
          }
          Uw.f.prototype.push.call(TT, dT)
        }
        yT.fill(null, 0, rT), this.count = 0, this.vis = null, this.culled = hT
      }
    }
    const iw = [0, 2, 4, 1, 3, 5, 0, 2],
      Kw = [1, 0, 3, 2, 5, 4];
    for (let SN = 6; SN < iw.length; SN++)
      if (iw[SN] !== iw[SN - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const jw = iw.length + 1;
    (() => {
      const TT = [];
      for (let wT = 0; wT < 6; wT++) TT[iw[wT]] = wT
    })();

    function Pw(TT, wT) {
      return .0625 + .015625 * TT * TT / wT
    }

    function qw(TT, wT, NT, dT, yT) {
      const rT = jw;
      return function(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT) {
        return (xT <= TT - oT ? 0 : 1) | (xT >= wT + oT ? 0 : 2) | (YT <= NT - oT ? 0 : 4) | (YT >= dT + oT ? 0 : 8) | (GT <= yT - oT ? 0 : 16) | (GT >= rT + oT ? 0 : 32)
      }(TT[rT], TT[rT + 1], TT[rT + 2], TT[rT + 3], TT[rT + 4], TT[rT + 5], wT, NT, dT, yT)
    }(() => {
      const TT = [];
      for (let wT = 0; wT < iw.length; wT++) {
        let NT = 0;
        for (let dT = wT + 1; dT <= iw.length; dT++) {
          const yT = 1 << iw[dT - 1];
          if (NT & yT) break;
          NT |= yT, TT.push({
            start: wT,
            end: dT,
            UN: NT
          })
        }
      }
    })();
    let zw = 0;

    function sw(TT, wT, NT) {
      let dT = -1,
        yT = 0;
      for (let rT = 0; rT < 6; rT++) {
        const NT = TT[rT],
          xT = TT[rT + 1];
        xT > NT && wT & 1 << Kw[rT] && (dT < 0 && (dT = NT), yT = xT)
      }
      return dT < 0 ? (NT[0] = 0, NT[1] = 0, 0) : (NT[0] = dT, NT[1] = yT - dT, yT - dT)
    }
    class aw {
      constructor(TT, wT) {
        this.ph = TT, this.engine = wT, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(TT, wT) {
        if (!wT) return;
        const NT = wT.getProjectionMatrix().m,
          dT = 0 === zw && 0 === NT[15],
          yT = wT.globalPosition,
          {
            engine: rT
          } = this,
          xT = dT ? function(TT, wT, NT) {
            return Math.min(Math.abs(TT[0] * wT), Math.abs(TT[5] * NT)) / 2
          }(NT, rT.getRenderWidth(), rT.getRenderHeight()) : 0;
        yT.x === this.eyeX && yT.y === this.eyeY && yT.z === this.eyeZ && xT === this.focalPx && dT === this.culling || (this.epoch++, this.eyeX = yT.x, this.eyeY = yT.y, this.eyeZ = yT.z, this.focalPx = xT, this.culling = dT);
        const {
          epoch: YT,
          range: GT
        } = this, oT = this.ph / 2, VT = oT * Math.sqrt(3), hT = TT.data, mT = TT.length;
        let WT = 0;
        for (let FT = 0; FT < mT; FT++) {
          const TT = hT[FT],
            wT = TT._noaFaceGroups;
          if (wT && (TT._noaFaceEpoch !== YT || TT._noaFaceMaterial !== TT.material)) {
            TT._noaFaceEpoch = YT, TT._noaFaceMaterial = TT.material;
            const NT = TT.rK,
              rT = NT && 1 === NT.length ? NT[0] : null;
            let hT = -1;
            if (dT && rT && ((BT = TT.material) && BT.backFaceCulling && (0 === BT.transparencyMode || 1 === BT.transparencyMode))) {
              const NT = TT.position,
                dT = yT.x - NT.x,
                rT = yT.y - NT.y,
                YT = yT.z - NT.z,
                GT = dT - oT,
                mT = rT - oT,
                WT = YT - oT;
              hT = qw(wT, dT, rT, YT, Pw(Math.sqrt(GT * GT + mT * mT + WT * WT) + VT, xT))
            }
            if (rT && hT !== TT._noaFaceMask) {
              TT._noaFaceMask = hT;
              let NT = 0,
                dT = wT[6]; - 1 !== hT && (dT = sw(wT, hT, GT), NT = GT[0]), TT._noaFaceCount = dT, rT.indexStart = 6 * NT, rT.indexCount = 6 * dT, rT.setBoundingInfo(TT.yTT())
            }
          }
          wT && 0 === TT._noaFaceCount || (hT[WT++] = TT)
        }
        var BT;
        TT.length = WT
      }
    }
    var pw = NT(42700),
      nw = NT(41597),
      vw = NT(64062),
      Jw = NT(41604),
      Ow = NT(41544);
    let Cw = 1;
    const Zw = new WeakSet;

    function Iw() {
      return Cw
    }

    function tw() {
      Cw = Cw >= 1073741823 ? 1 : Cw + 1
    }

    function Qw(TT) {
      const wT = TT.metadata;
      if (!wT || !0 !== wT[bw.h]) return;
      const NT = wT[bw.i],
        dT = null === NT || void 0 === NT ? void 0 : NT._noaStamps;
      if (!NT || !dT) return;
      const yT = NT.entries.indexOf(TT);
      yT >= 0 && (dT[yT] = 0)
    }

    function Hw(TT) {
      const wT = TT.rK;
      for (let NT = 0; NT < wT.length; NT++) {
        const TT = wT[NT].gdT();
        if (TT && !TT.isFrozen) return !1
      }
      for (let NT = 0; NT < wT.length; NT++) {
        const TT = wT[NT].gdT();
        TT && Zw.add(TT)
      }
      return !0
    }
    let TN = !1;
    const wN = new WeakSet;

    function NN(TT, wT) {
      const NT = TT[wT];
      if ("function" !== typeof NT) throw new Error(`terrainDrawState: Babylon has no ${wT} to hook`);
      return NT
    }

    function dN(TT, wT, NT, dT, yT) {
      const rT = NT.rm.nh,
        xT = new Map;
      let YT = 0;
      const GT = new Ew(NT, TT),
        oT = new aw(rT, TT.bS());
      ! function(TT) {
        if (wN.has(TT) || (wN.add(TT), TT.onContextLostObservable.add(tw), TT.FdT.add(tw)), TN) return;
        TN = !0;
        const wT = vw.e.prototype,
          NT = NN(wT, "_markSubMeshesAsDirty");
        Object.assign(wT, {
          _markSubMeshesAsDirty(TT) {
            NT.call(this, TT), Qw(this)
          }
        });
        const dT = NN(Ow.e.prototype, "_syncParentEnabledState");
        Object.assign(Ow.e.prototype, {
          _syncParentEnabledState() {
            dT.call(this), Qw(this)
          }
        });
        const yT = NN(Jw.c.prototype, "resetDrawCache");
        Jw.c.prototype.resetDrawCache = function(TT, wT) {
          yT.call(this, TT, wT), Qw(this.getMesh())
        };
        const rT = nw.e.prototype,
          xT = NN(rT, "markDirty");
        rT.markDirty = function(TT) {
          xT.call(this, TT), Zw.has(this) && tw()
        };
        const YT = NN(rT, "_markAllSubMeshesAsDirty");
        Object.assign(rT, {
          _markAllSubMeshesAsDirty(TT) {
            YT.call(this, TT), Zw.has(this) && tw()
          }
        })
      }(TT.bS());
      let VT = new Float64Array(384),
        hT = new Int32Array(64),
        mT = new Uint8Array(64),
        WT = new Float64Array(64),
        BT = new Int32Array(192),
        FT = 0;
      const RT = [],
        ST = new Float64Array(24),
        AT = () => {
          const TT = RT.pop();
          return void 0 !== TT ? (hT[TT] = 0, TT) : (FT === hT.length && (VT = yN(VT, new Float64Array(2 * VT.length)), hT = yN(hT, new Int32Array(2 * hT.length)), mT = yN(mT, new Uint8Array(2 * mT.length)), WT = yN(WT, new Float64Array(2 * WT.length)), BT = yN(BT, new Int32Array(2 * BT.length))), FT++)
        },
        DT = TT => {
          const wT = 6 * TT._noaSlot,
            NT = TT.zdT[0],
            dT = TT.zdT[1];
          VT[wT] = NT.x, VT[wT + 1] = NT.y, VT[wT + 2] = NT.z, VT[wT + 3] = dT.x, VT[wT + 4] = dT.y, VT[wT + 5] = dT.z
        },
        MT = (TT, wT, NT) => {
          if (!NT) return GT.see(TT, -1), !1;
          const dT = Lw(TT);
          return dT && GT.seeThrough(WT[wT]), GT.see(TT, wT), !dT
        };
      let uT = -1;
      return TT.getActiveMeshCandidates = () => {
        const NT = TT.frustumPlanes,
          dT = wT._selectionContent;
        dT.reset(), (NT => {
          const dT = TT.frustumPlanes;
          YT = YT + 1 | 0 || 1;
          const yT = wT.blocks,
            rT = GT.Jh(TT.activeCamera),
            xT = rT && !0;
          if (xT) {
            const wT = TT.bS().currentRenderPassId;
            wT !== uT && (uT = wT, tw())
          }
          const oT = Iw(),
            WT = xT && !1;
          yT.length > 0 && function(TT, wT) {
            for (let NT = 0; NT < 6; NT++) {
              const dT = TT[NT],
                yT = dT.normal;
              wT[4 * NT] = yT.x, wT[4 * NT + 1] = yT.y, wT[4 * NT + 2] = yT.z, wT[4 * NT + 3] = dT.d
            }
          }(dT, ST);
          const FT = VT,
            RT = hT,
            AT = mT;
          for (let TT = 0; TT < yT.length; TT++) {
            const wT = yT[TT];
            if (!gw.b.IsInFrustum(wT.zdT, dT)) continue;
            const VT = wT.entries;
            {
              const TT = wT._noaSlots,
                dT = wT._noaStamps,
                yT = wT._noaTerrain;
              for (let wT = 0; wT < VT.length; wT++) {
                const hT = TT[wT];
                if (RT[hT] !== YT && (RT[hT] = YT, AT[hT] = rN(FT, 6 * hT, ST) ? 1 : 0), 0 === AT[hT]) continue;
                const mT = VT[wT];
                if (xT && dT[wT] === oT) WT && 1 === yT[wT] && Lw(mT) && 0, GT.see(mT, 1 === yT[wT] ? hT : -1);
                else if (xT) {
                  dT[wT] = oT;
                  const TT = !0 === mT.metadata[pw.e];
                  yT[wT] = TT ? 1 : 0;
                  const NT = MT(mT, hT, TT);
                  !TT || NT && Hw(mT) || (dT[wT] = 0)
                } else rT ? MT(mT, hT, !0 === mT.metadata[pw.e]) : Uw.f.prototype.push.call(NT, mT)
              }
              continue
            }
          }
          rT && GT.finish(NT, BT)
        })(dT), oT.apply(dT, TT.activeCamera);
        const rT = wT.qdT;
        for (let TT = 0; TT < rT.length; TT++) {
          const wT = rT[TT];
          wT.isEnabled() && Uw.f.prototype.push.call(dT, wT)
        }
        return yT(dT, NT), dT
      }, {
        adT: () => GT.culled,
        AdT: (TT, wT) => {
          const yT = Math.floor(wT[0] / rT),
            YT = Math.floor(wT[1] / rT),
            GT = Math.floor(wT[2] / rT),
            oT = `${yT}|${YT}|${GT}`;
          let VT = xT.get(oT);
          if (!VT) {
            const TT = [0, 0, 0];
            NT.pdT([yT * rT - 1, YT * rT - 1, GT * rT - 1], null, TT), VT = Object.assign(dT(TT, rT + 2), {
              ndT: oT,
              vdT: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: AT()
            }), DT(VT), WT[VT._noaSlot] = (0, lw.g)(yT, YT, GT), BT[3 * VT._noaSlot] = yT, BT[3 * VT._noaSlot + 1] = YT, BT[3 * VT._noaSlot + 2] = GT, xT.set(oT, VT)
          }
          VT.vdT++, TT.metadata[bw.l] = VT
        },
        JdT: TT => {
          const wT = TT.metadata[bw.l];
          wT && (wT.vdT--, wT.vdT <= 0 && (xT.delete(wT.ndT), RT.push(wT._noaSlot)), TT.metadata[bw.l] = null)
        },
        PdT: (TT, wT) => {
          const NT = TT,
            dT = wT.metadata[bw.l];
          (NT._noaSlots ??= []).push(dT._noaSlot), (NT._noaStamps ??= []).push(0), (NT._noaTerrain ??= []).push(0), NT.entries.push(wT)
        },
        removeEntry: (TT, wT) => {
          const NT = TT,
            dT = NT.entries,
            yT = dT.indexOf(wT);
          if (yT < 0) return;
          const rT = NT._noaSlots,
            xT = NT._noaStamps,
            YT = NT._noaTerrain,
            GT = dT.length - 1;
          dT[yT] = dT[GT], rT[yT] = rT[GT], xT[yT] = xT[GT], YT[yT] = YT[GT], dT.pop(), rT.pop(), xT.pop(), YT.pop()
        },
        MdT: TT => {
          for (const wT of xT.values()) {
            wT.GdT.CdT(TT), wT.YdT.CdT(TT);
            for (const NT of wT.zdT) NT.CdT(TT);
            DT(wT)
          }
        }
      }
    }

    function yN(TT, wT) {
      return wT.set(TT), wT
    }

    function rN(TT, wT, NT) {
      const dT = TT[wT],
        yT = TT[wT + 1],
        rT = TT[wT + 2],
        xT = TT[wT + 3],
        YT = TT[wT + 4],
        GT = TT[wT + 5];
      for (let oT = 0; oT < 24; oT += 4) {
        const TT = NT[oT],
          wT = NT[oT + 1],
          VT = NT[oT + 2];
        if (!(TT * (TT >= 0 ? xT : dT) + wT * (wT >= 0 ? YT : yT) + VT * (VT >= 0 ? GT : rT) + NT[oT + 3] >= 0)) return !1
      }
      return !0
    }

    function xN(TT, wT) {
      const NT = TT.Ih,
        dT = TT.metadata[bw.s] * Math.max(Math.abs(NT.x), Math.abs(NT.y), Math.abs(NT.z)),
        yT = TT.position;
      for (let rT = 0; rT < 6; rT++) {
        const TT = wT[rT],
          NT = TT.normal;
        if (NT.x * yT.x + NT.y * yT.y + NT.z * yT.z + TT.d <= -dT) return !1
      }
      return !0
    }
    class YN {
      constructor(TT, wT) {
        var NT = TT.AN;
        NT.o5(new Xw.d(NT));
        var dT = new fw.e(GT);
        NT.tdT = dT, dT.blocks = [];
        var yT, rT = {},
          YT = [];
        this.textPlanes = YT, this.adT = () => yT.adT(), this.MdT = TT => {
          VT(dT, TT), yT.MdT(TT)
        }, this.AdT = (wT, NT, xT) => {
          if (!wT.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!wT.metadata[bw.i] && !wT.metadata[bw.g]) {
            if (!NT) {
              var GT = dT.qdT;
              if (wT.metadata[bw.r] && !wT.parent) {
                GT = YT;
                var VT = wT.yTT().TyT;
                wT.metadata[bw.s] = VT.center.length() + VT.radius, wT.RH = !0
              }
              return GT.push(wT), wT.metadata[bw.d] = GT, void(wT.metadata[bw.g] = !0)
            }
            var mT = Math.floor(xT[0] / oT),
              WT = Math.floor(xT[1] / oT),
              BT = Math.floor(xT[2] / oT),
              FT = mT + "|" + WT + "|" + BT,
              RT = rT[FT];
            if (!RT) {
              var ST = [mT * oT, WT * oT, BT * oT],
                AT = [0, 0, 0];
              TT.Hm.pdT(ST, null, AT), RT = hT(AT, oT), dT.blocks.push(RT), rT[FT] = RT, RT.ndT = FT
            }
            yT.AdT(wT, xT), yT.PdT(RT, wT), RT.vdT = (RT.vdT || 0) + 1, wT.metadata[bw.i] = RT, wT.metadata[bw.h] = !0, wT.RH = !0
          }
        }, this.JdT = TT => {
          if (TT.metadata) {
            TT.metadata[bw.g] && ((0, lw.k)(TT.metadata[bw.d], TT), TT.metadata[bw.g] = !1), TT.metadata[bw.d] === YT && (TT.RH = !1), TT.metadata[bw.d] = void 0, TT.metadata[bw.s] = void 0;
            var wT = TT.metadata[bw.i];
            wT && wT.entries && (TT.metadata[bw.h] && yT.removeEntry(wT, TT), wT.vdT--, wT.vdT <= 0 && (delete rT[wT.ndT], (0, lw.k)(dT.blocks, wT))), yT.JdT(TT), TT.metadata[bw.i] = null, TT.metadata[bw.h] = !1
          }
        }, this.QdT = function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (TT.metadata[bw.i]) {
            if (TT.metadata[bw.h] === wT) return;
            var NT = TT.metadata[bw.i];
            NT && NT.entries && (wT ? yT.PdT(NT, TT) : yT.removeEntry(NT, TT)), TT.metadata[bw.h] = wT
          } else {
            if (TT.metadata[bw.g] === wT) return;
            var rT = TT.metadata[bw.d] || dT.qdT;
            wT ? rT.push(TT) : (0, lw.k)(rT, TT), TT.metadata[bw.g] = wT
          }
        };
        var GT = () => {},
          oT = wT * TT.Hm.rm.nh,
          VT = (TT, wT) => {
            TT.blocks.forEach((TT => {
              TT.GdT.CdT(wT), TT.YdT.CdT(wT), TT.zdT.forEach((TT => TT.CdT(wT))), TT.blocks && VT(TT, wT)
            }))
          },
          hT = (TT, wT) => {
            var NT = new xT.m(TT[0], TT[1], TT[2]),
              dT = new xT.m(TT[0] + wT, TT[1] + wT, TT[2] + wT);
            return new kw.c(NT, dT, void 0, void 0, void 0, GT)
          };
        yT = dN(NT, dT, TT.Hm, hT, ((TT, wT) => {
          for (var NT = 0; NT < YT.length; NT++) {
            var dT = YT[NT];
            dT.isEnabled(!1) && (xN(dT, wT) && Uw.f.prototype.push.call(TT, dT))
          }
        }))
      }
    }

    function GN(TT) {
      const {
        holderPosition: wT,
        holderRotation: NT,
        TTT: dT,
        fov: yT,
        near: rT,
        far: xT
      } = TT.model.H0, YT = TT.xyT;
      YT.position.VdT(wT[0], wT[1], wT[2]), YT.rotation.VdT(NT[0], NT[1], NT[2]);
      const GT = TT.camera;
      GT.position.VdT(dT[0], dT[1], dT[2]), GT.fov = yT, GT.minZ = rT, GT.maxZ = xT
    }

    function oN(TT) {
      const wT = TT.bS(),
        NT = wT,
        dT = NT._gl;
      if (!dT || NT.WK < 2 || wT.J9 || dT.getParameter(dT.DEPTH_BITS) < 24) return !1;
      const yT = TT._renderingManager,
        rT = yT.getRenderingGroup(-1),
        xT = yT.getRenderingGroup(0),
        YT = Sw.d.prototype.render;
      return rT.render = function(TT, wT, NT, dT, yT, rT, GT, oT, VT) {
        (TT || xT._empty) && YT.call(this, TT, wT, NT, dT, yT, rT, GT, oT, VT)
      }, xT.render = function(TT, NT, yT, xT) {
        let GT = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          oT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          hT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          mT = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          WT = arguments.length > 8 ? arguments[8] : void 0;
        TT ? YT.call(this, TT, NT, yT, xT, GT, oT, hT, mT, WT) : (wT.setAlphaMode(VT.b.ALPHA_DISABLE), YT.call(this, null, !1, !1, xT, GT, oT, hT, !1), rT._empty || (dT.depthRange(1, 1), YT.call(rT, null, NT, yT, xT, GT, oT, hT, mT, WT), dT.depthRange(0, 1)), YT.call(this, null, NT, yT, xT, !1, !1, !1, mT, WT))
      }, !0
    }

    function VN(TT, wT) {
      return [wT, uw.f].map(((wT, NT) => {
        const dT = new yT.e("light", xT.m.FromArray(wT), TT);
        return dT.diffuse = rT.e.FromArray([1, 1, 1]), dT.specular = rT.e.FromArray([1, 1, 1]), dT.intensity = uw.d[NT], dT
      }))
    }
    class hN extends GT.d {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(TT) {
        var wT;
        this.heldTexture = TT, this.particleTexture = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.mirror) && void 0 !== wT ? wT : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        TT && (this.particleTexture = null, (0, oT.q)(this.heldTexture), this.heldTexture = null), super.dispose(TT, wT, NT)
      }
    }

    function mN(TT, wT, NT, dT) {
      return wT && !wT.failed ? wT.J3(NT, dT) : new hN(NT, dT, TT)
    }
    const WN = new WeakMap;

    function BN(TT, wT, NT) {
      var dT;
      let yT = null !== (dT = WN.get(TT)) && void 0 !== dT ? dT : null;
      return !yT && TT.bS().WK >= 2 && (yT = new ow(TT, (wT => {
        console.error(`Particle programs failed in scene ${TT.uid}: ${wT}`)
      })), WN.set(TT, yT)), mN(TT, yT, wT, NT)
    }
    const FN = dT.d.Zero();
    const RN = {
      hyT: function(TT, wT) {
        return new hw(TT, wT.sZ, {
          preserveDrawingBuffer: wT.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      oyT: function(TT, wT) {
        ! function(TT, wT, NT) {
          const dT = new Dw.b(TT.engine);
          TT.AN = dT, dT.detachControl(), dT.autoClear = !1, Aw.b.MIN_RENDERINGGROUPS = -1;
          for (let rT = Aw.b.MIN_RENDERINGGROUPS; rT <= 1; rT++) dT.setRenderingOrder(rT, Sw.d.PainterSortCompare, Sw.d.PainterSortCompare, Sw.d.PainterSortCompare);
          dT.setRenderingAutoClearDepthStencil(0, !1), Rw.d.Enabled = !1, TT.dyT = new YN(TT, Math.round(wT.yyT)), TT.xyT = new Fw.e("camHolder", dT), TT.camera = new Bw.e("camera", new xT.m(0, 0, 0), dT), TT.camera.parent = TT.xyT, GN(TT), (0, uw.g)(TT, ((TT, wT, NT) => (0, Mw.i)(wT, NT, TT.AN))), dT.clearColor = rT.h.FromArray(wT.clearColor), dT.ambientColor = rT.e.FromArray(wT.ambientColor);
          const yT = NT(dT, wT.GyT);
          dT.onNewLightAddedObservable.add((TT => {
            yT.some((wT => wT === TT)) || console.error(`Light "${TT.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), dT.skipPointerMovePicking = !0
        }(TT, wT, VN), oN(TT.AN)
      },
      ryT: GN,
      setBabylonFog: function(TT, wT, NT, dT) {
        const yT = TT.AN;
        yT.fogMode = 3, yT.fogStart = wT, yT.fogEnd = NT, yT.fogColor.set(dT[0], dT[1], dT[2])
      },
      myT: function(TT, wT, NT) {
        return TT.engine.WK >= 2 && !TT.WyT && (TT.WyT = new ow(TT.AN, TT.ByT)), mN(TT.AN, TT.WyT, wT, NT)
      },
      RyT: function(TT, wT) {
        TT.AN.GK.forEach((NT => {
          if (NT instanceof Yw) return void NT.MdT(wT, TT.Hm.aB);
          const dT = NT;
          if (dT.emitter.getConnectedParticleSystems)
            for (const TT of dT._particles) TT.position.set(TT.position.x - wT[0], TT.position.y - wT[1], TT.position.z - wT[2]);
          else {
            if (!dT.worldOffset) throw new Error("Particle system has no world offset");
            dT.worldOffset.x = -TT.Hm.aB[0], dT.worldOffset.y = -TT.Hm.aB[1], dT.worldOffset.z = -TT.Hm.aB[2]
          }
        }))
      },
      linesFromArrays: function(TT, wT, NT) {
        const dT = new YT.c(wT, TT.AN, null, void 0, void 0, !1);
        return (0, Mw.f)(wT, NT, TT.AN, dT), dT
      },
      cdT: Qw,
      FyT: function(TT, wT) {
        return FN.origin.I9(wT.origin), FN.direction.I9(wT.direction), FN.length = wT.length, FN.epsilon = wT.epsilon, FN.FyT(TT, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);