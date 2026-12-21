export const id = 0;
export const ids = [0];
export const modules = {
  66058: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      addBabylonLights: () => Uj,
      createSceneParticleSystem: () => Gj,
      default: () => Dj
    });
    var rk = jk(66066),
      Yk = (jk(43301), jk(45589), jk(43765), jk(66082)),
      Qk = jk(43684),
      wk = jk(43688),
      Tk = jk(66087),
      ck = jk(66096),
      yk = jk(44903),
      Uk = (jk(45602), jk(66112)),
      Ak = jk(66107),
      Ck = jk(44837);
    const Ek = new Map([
      [0, Ck.e.ALPHA_ONEONE],
      [1, Ck.e.ALPHA_COMBINE],
      [2, Ck.e.ALPHA_ADD],
      [3, Ck.e.ALPHA_MULTIPLY],
      [-1, Ck.e.ALPHA_SUBTRACT]
    ]);

    function Gk(kk) {
      var Rk;
      return null !== (Rk = Ek.get(kk)) && void 0 !== Rk ? Rk : kk
    }
    const Lk = [3, 2],
      Dk = new Map;

    function bk(kk) {
      if (4 === kk) return Lk;
      let Rk = Dk.get(kk);
      return Rk || (Rk = [kk], Dk.set(kk, Rk)), Rk
    }
    var Bk = jk(43187);
    const Ik = 16,
      dk = 256,
      lk = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Sk = 256,
      qk = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        RD: 156,
        remap: 220
      },
      nk = [qk.colorCount, qk.velocityCount, qk.remapCount, qk.ramp],
      Kk = "gpuParticles",
      ak = "gpuParticlesSummed",
      pk = qk,
      zk = kk => kk / 4,
      Fk = (kk, Rk, jk, rk) => Array.from({
        length: Rk
      }, ((Yk, Qk) => `(${((kk,Rk,jk)=>0===Rk?`${kk} < 1`:Rk===jk-1?`${kk} >= ${Rk}`:`${kk} == ${Rk}`)(kk,Qk,Rk)} ? ${jk(Qk)} : ${rk})`)).join("\n\t\t+ "),
      Hk = (kk, Rk, jk) => `vec4 ${kk}(int i) {\n\treturn ${Fk("i",jk,(kk=>`gpuParticleSystem[${Rk+kk}]`),"vec4(0.0)")};\n}\n`,
      Zk = `\n${Hk("colorPositionsAt",zk(pk.colorPositions),4)}\n${Hk("color1At",zk(pk.color1),Ik)}\n${Hk("color2At",zk(pk.color2),Ik)}\n${Hk("velocityAt",zk(pk.RD),Ik)}\n${Hk("remapStopAt",zk(pk.remap),Ik)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Fk("j",4,(kk=>`v[${kk}]`),"0.0")};\n}\n`,
      tk = (kk, Rk, jk, rk) => kk ? `${jk}(${rk})` : `gpuParticleSystem[${Rk} + ${rk}]`,
      Xk = kk => `gpuParticleSystem[${kk>>2}].${"xyzw"[3&kk]}`,
      xk = kk => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${zk(pk.colorPositions)}\n#define COLOR1 ${zk(pk.color1)}\n#define COLOR2 ${zk(pk.color2)}\n#define VELOCITY ${zk(pk.RD)}\n#define REMAP ${zk(pk.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Xk(pk.gravity)}, ${Xk(pk.gravity+1)}, ${Xk(pk.gravity+2)}); }\nint colorCount() { return int(${Xk(pk.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${zk(pk.colorDead)}]; }\nint velocityCount() { return int(${Xk(pk.velocityCount)}); }\nint remapCount() { return int(${Xk(pk.remapCount)}); }\n${kk?Zk:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${kk?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${tk(kk,"COLOR1","color1At","i")}, ${tk(kk,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${tk(kk,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${tk(kk,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${tk(kk,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${tk(kk,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${tk(kk,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${tk(kk,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${tk(kk,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Jk = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Bk.e.ShadersStore[`${Kk}VertexShader`] = xk(!1), Bk.e.ShadersStore[`${Kk}PixelShader`] = Jk, Bk.e.ShadersStore[`${ak}VertexShader`] = xk(!0), Bk.e.ShadersStore[`${ak}PixelShader`] = Jk;
    const Nk = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      vk = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var fk = jk(43326);
    class ik {
      constructor(kk) {
        this.capacity = kk, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Rk = Math.max(1, kk);
        this.records = new Float32Array(16 * Rk), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Rk).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(kk) {
        const Rk = this.capacity;
        for (let jk = 0; jk < Rk; jk++) {
          const jk = this.cursor;
          if (this.cursor = jk + 1 === Rk ? 0 : jk + 1, this.deaths[jk] <= kk) return jk
        }
        return -1
      }
      written(kk, Rk) {
        this.deaths[kk] = Rk, kk >= this.highWater && (this.highWater = kk + 1), this.uploadFrom < 0 ? (this.uploadFrom = kk, this.uploadTo = kk + 1) : kk >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, kk + 1) : this.wrapTo = Math.max(this.wrapTo, kk + 1)
      }
      shiftTimes(kk) {
        const Rk = this.records,
          jk = 16 * this.highWater;
        for (let rk = lk.time; rk < jk; rk += 16) Rk[rk] -= kk;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(kk) {
        this.uploadFrom >= 0 && (kk(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && kk(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(kk) {
        let Rk = 0;
        for (let jk = 0; jk < this.highWater; jk++) this.deaths[jk] > kk && Rk++;
        return Rk
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Vk = jk(66101),
      sk = jk(66110);
    class uk {
      constructor() {
        this.particleEmitterType = new sk.d, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = wk.j.Zero(), this.worldOffset = new wk.j(0, 0, 0), this.color1 = new Qk.h(1, 1, 1, 1), this.color2 = new Qk.h(1, 1, 1, 1), this.colorDead = new Qk.h(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var kk;
        return null !== (kk = Pk(this).direction1) && void 0 !== kk ? kk : wk.j.Zero()
      }
      set direction1(kk) {
        const Rk = Pk(this);
        Rk.direction1 && (Rk.direction1 = kk)
      }
      get direction2() {
        var kk;
        return null !== (kk = Pk(this).direction2) && void 0 !== kk ? kk : wk.j.Zero()
      }
      set direction2(kk) {
        const Rk = Pk(this);
        Rk.direction2 && (Rk.direction2 = kk)
      }
      get minEmitBox() {
        var kk;
        return null !== (kk = Pk(this).minEmitBox) && void 0 !== kk ? kk : wk.j.Zero()
      }
      set minEmitBox(kk) {
        const Rk = Pk(this);
        Rk.minEmitBox && (Rk.minEmitBox = kk)
      }
      get maxEmitBox() {
        var kk;
        return null !== (kk = Pk(this).maxEmitBox) && void 0 !== kk ? kk : wk.j.Zero()
      }
      set maxEmitBox(kk) {
        const Rk = Pk(this);
        Rk.maxEmitBox && (Rk.maxEmitBox = kk)
      }
      createBoxEmitter(kk, Rk, jk, rk) {
        const Yk = new sk.d;
        return this.particleEmitterType = Yk, Yk.direction1 = kk, Yk.direction2 = Rk, Yk.minEmitBox = jk, Yk.maxEmitBox = rk, Yk
      }
      addColorGradient(kk, Rk, jk) {
        return this.colorGradients ??= [], this.colorGradients.push(new Vk.b(kk, Rk, jk)), this.colorGradients.sort(mk), this
      }
      removeColorGradient(kk) {
        return hk(this.colorGradients, kk), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(kk, Rk, jk) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Vk.e(kk, Rk, jk)), this.velocityGradients.sort(mk), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(kk, Rk, jk) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Vk.e(kk, Rk, jk)), this.colorRemapGradients.sort(mk), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(kk, Rk) {
        return this.rampGradients ??= [], this.rampGradients.push(new Vk.c(kk, Rk)), this.rampGradients.sort(mk), this
      }
      removeRampGradient(kk) {
        return hk(this.rampGradients, kk), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Pk(kk) {
      return kk.particleEmitterType
    }

    function mk(kk, Rk) {
      return kk.gradient < Rk.gradient ? -1 : kk.gradient > Rk.gradient ? 1 : 0
    }

    function hk(kk, Rk) {
      const jk = kk ? kk.findIndex((kk => kk.gradient === Rk)) : -1;
      jk >= 0 && kk.splice(jk, 1)
    }
    class gk extends uk {
      constructor(kk, Rk, jk) {
        super(), this.name = kk, this.host = jk, this.onDispose = ek, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = wk.j.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.dE = !1, this.emitterMatrix = new wk.d, this.inverseEmitterMatrix = new wk.d, this.spawned = {
          position: new wk.j,
          direction: new wk.j
        }, this.ring = new ik(Rk)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(kk) {
        var Rk;
        null === (Rk = this.emitterDisposed) || void 0 === Rk || Rk.remove(), this.emitterDisposed = null, this.emitterValue = kk, kk && Wk(kk) && (this.emitterDisposed = kk.H6.add((() => {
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
        return !this.dE && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var kk;
        let Rk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.dE || (this.dE = !0, null === (kk = this.emitterDisposed) || void 0 === kk || kk.remove(), this.emitterDisposed = null, Rk && ((0, yk.u)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(kk) {
        const Rk = this.emitter;
        return !!Rk && !(Wk(Rk) && !Rk.isEnabled()) && this.animate(kk)
      }
      animate(kk) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Rk = this.updateSpeed * kk;
        let jk;
        return this.manualEmitCount > -1 ? (jk = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (jk = this.emitRate * Rk | 0, this.newPartsExcess += this.emitRate * Rk - jk), this.newPartsExcess > 1 && (jk += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (jk = 0), this.alive = this.liveUntil > this.time, this.time += Rk, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), jk > 0 && this.spawn(jk), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.dE && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var kk;
        return this.started = !1, null === (kk = this.onAnimationEnd) || void 0 === kk || kk.call(this), !!this.dE || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(kk, Rk) {
        kk[Rk] = this.anchor[0] + this.shift[0] + this.worldOffset.x, kk[Rk + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, kk[Rk + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      Crk(kk, Rk) {
        this.emitterValue && Wk(this.emitterValue) ? (this.shift[0] -= kk[0], this.shift[1] -= kk[1], this.shift[2] -= kk[2]) : this.worldOffset.set(-Rk[0], -Rk[1], -Rk[2])
      }
      spawn(kk) {
        var Rk, jk;
        const rk = this.emitterValue,
          Yk = Wk(rk) ? rk.getWorldMatrix() : wk.d.TranslationToRef(rk.x, rk.y, rk.z, this.emitterMatrix);
        Yk.invertToRef(this.inverseEmitterMatrix);
        const {
          position: Qk,
          direction: Tk
        } = this.spawned, ck = this.spawned, yk = this.ring, Uk = this.liveUntil <= this.time;
        Uk && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, yk.restart());
        const {
          records: Ak,
          recordBits: Ck
        } = yk, Ek = lk, Gk = null === (Rk = this.getColorGradients()) || void 0 === Rk ? void 0 : Rk[0], Lk = Gk ? Gk.color1 : this.color1, Dk = Gk ? null !== (jk = Gk.color2) && void 0 !== jk ? jk : Gk.color1 : this.color2;
        for (let wk = 0; wk < kk; wk++) {
          const kk = yk.freeSlot(this.time);
          if (kk < 0) break;
          const Rk = (0, fk.p)(this.minLifeTime, this.maxLifeTime),
            jk = (0, fk.p)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Yk, Qk, ck, !1), this.particleEmitterType.startDirectionFunction(Yk, Tk, ck, !1, this.inverseEmitterMatrix), 0 === jk ? Tk.set(0, 0, 0) : Tk.scaleInPlace(jk);
          const rk = (0, fk.p)(this.minSize, this.maxSize);
          Uk && 0 === wk && (this.anchor[0] = Qk.x, this.anchor[1] = Qk.y, this.anchor[2] = Qk.z);
          const Gk = 16 * kk;
          Ak[Gk + Ek.position] = Qk.x - this.anchor[0] - this.shift[0], Ak[Gk + Ek.position + 1] = Qk.y - this.anchor[1] - this.shift[1], Ak[Gk + Ek.position + 2] = Qk.z - this.anchor[2] - this.shift[2], Ak[Gk + Ek.time] = this.time - this.epoch, Ak[Gk + Ek.direction] = Tk.x, Ak[Gk + Ek.direction + 1] = Tk.y, Ak[Gk + Ek.direction + 2] = Tk.z, Ak[Gk + Ek.lifeTime] = Rk, Ak[Gk + Ek.size] = rk, Ck[Gk + Ek.seed] = 4294967296 * Math.random() >>> 0;
          const bk = Math.random();
          Ak[Gk + Ek.colour] = Lk.r + (Dk.r - Lk.r) * bk, Ak[Gk + Ek.colour + 1] = Lk.g + (Dk.g - Lk.g) * bk, Ak[Gk + Ek.colour + 2] = Lk.b + (Dk.b - Lk.b) * bk, Ak[Gk + Ek.colour + 3] = Lk.a + (Dk.a - Lk.a) * bk;
          const Bk = this.time + Rk;
          Bk > this.liveUntil && (this.liveUntil = Bk), yk.written(kk, Bk)
        }
      }
    }

    function ek() {}

    function Wk(kk) {
      return void 0 !== kk.position
    }

    function Ok(kk, Rk, jk, rk) {
      const Yk = qk;
      Rk.fill(0), kk.gravity.toArray(Rk, Yk.gravity), kk.colorDead.toArray(Rk, Yk.colorDead), jk[Yk.ramp] = kk.useRampGradients ? 1 : 0;
      const Qk = kk.getColorGradients(),
        wk = rR(kk, Qk, "colour", rk);
      jk[Yk.colorCount] = wk;
      for (let Ck = 0; Ck < wk; Ck++) {
        var Tk;
        const kk = Qk[YR(Qk, Ck)];
        Rk[Yk.colorPositions + Ck] = kk.gradient, kk.color1.toArray(Rk, Yk.color1 + 4 * Ck), (null !== (Tk = kk.color2) && void 0 !== Tk ? Tk : kk.color1).toArray(Rk, Yk.color2 + 4 * Ck)
      }
      const ck = kk.getVelocityGradients(),
        yk = rR(kk, ck, "RD", rk);
      jk[Yk.velocityCount] = yk;
      for (let Ck = 0; Ck < yk; Ck++) TR(Rk, Yk.RD + 4 * Ck, ck[YR(ck, Ck)]);
      const Uk = kk.useRampGradients ? kk.getColorRemapGradients() : null,
        Ak = rR(kk, Uk, "colour remap", rk);
      jk[Yk.remapCount] = Ak;
      for (let Ck = 0; Ck < Ak; Ck++) TR(Rk, Yk.remap + 4 * Ck, Uk[YR(Uk, Ck)])
    }
    const Mk = [];

    function kR(kk, Rk) {
      return RR(kk, Mk), !wR(Mk, Rk.key) && (Rk.key.length = 0, Rk.key.push(...Mk), Rk.key.length > 0 && function(kk, Rk) {
        for (let jk = 0; jk < dk; jk++) Vk.i.GetCurrentGradient(jk / dk, kk, ((kk, Rk, jk) => {
          Qk.d.LerpToRef(kk.color, Rk.color, jk, jR)
        })), Rk[4 * jk] = 255 * jR.r, Rk[4 * jk + 1] = 255 * jR.g, Rk[4 * jk + 2] = 255 * jR.b, Rk[4 * jk + 3] = 255
      }(kk.getRampGradients(), Rk.texels), !0)
    }

    function RR(kk, Rk) {
      Rk.length = 0;
      const jk = kk.useRampGradients ? kk.getRampGradients() : null;
      if (null !== jk && void 0 !== jk && jk.length) {
        Rk.push(jk.length);
        for (const kk of jk) Rk.push(kk.gradient, kk.color.r, kk.color.g, kk.color.b)
      }
    }
    const jR = new Qk.d;

    function rR(kk, Rk, jk, rk) {
      return Rk ? Rk.length > Ik ? (rk(`particleStops:${jk}`, `GPU particles use the first 2 and last 14 of more than 16 ${jk} gradient stops (${kk.name})`), Ik) : Rk.length : 0
    }

    function YR(kk, Rk) {
      return Rk < 2 || kk.length <= Ik ? Rk : kk.length - Ik + Rk
    }
    const QR = new Float32Array(284);
    new Uint32Array(QR.buffer);

    function wR(kk, Rk) {
      if (kk.length !== Rk.length) return !1;
      for (let jk = 0; jk < kk.length; jk++)
        if (kk[jk] !== Rk[jk]) return !1;
      return !0
    }

    function TR(kk, Rk, jk) {
      var rk;
      kk[Rk] = jk.gradient, kk[Rk + 1] = jk.factor1, kk[Rk + 2] = null !== (rk = jk.factor2) && void 0 !== rk ? rk : jk.factor1
    }
    class cR extends gk {
      constructor(kk, Rk, jk, rk) {
        super(kk, Rk, jk), this.renderer = jk, this.OR = rk, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (kk, Rk) => {
          const {
            engine: jk
          } = this, rk = jk._gl;
          jk._bindTextureDirectly(rk.TEXTURE_2D, this.records, !0), jk._unpackFlipY(!1);
          const Yk = this.ring.recordBits;
          for (let Qk = kk; Qk < Rk;) {
            const kk = Math.floor(Qk / Sk),
              jk = Math.min(Rk, (kk + 1) * Sk);
            rk.texSubImage2D(rk.TEXTURE_2D, 0, Qk % Sk * 4, kk, 4 * (jk - Qk), 1, rk.RGBA_INTEGER, rk.UNSIGNED_INT, Yk, 16 * Qk), Qk = jk
          }
          jk._bindTextureDirectly(rk.TEXTURE_2D, null)
        }, this.id = kk;
        const Yk = rk.YB();
        this.engine = Yk;
        const Qk = Math.max(1, Rk),
          wk = Math.min(Qk, Sk);
        this.records = Yk.createRawTexture(null, 4 * wk, Math.ceil(Qk / wk), Uk.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Uk.c.TEXTURE_NEAREST_SAMPLINGMODE, null, Uk.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.OR.getAnimationRatio() || 1;
        const Rk = this.OR.getFrameId();
        if (Rk === this.animatedFrame) return !1;
        const jk = super.animate(kk);
        return jk && (this.animatedFrame = Rk, this.ring.takeUploads(this.uploadSlots)), jk
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(kk) {
        Ok(this, this.uniforms, this.uniformBits, kk);
        for (const jk of nk) this.uniforms[jk] = this.uniformBits[jk];
        var Rk;
        kR(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Rk = this.ramp) || void 0 === Rk || Rk.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Ak.c.CreateRGBATexture(this.rampTexels.texels, dk, 1, this.OR, !1, !1, Uk.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var kk;
        this.records.dispose(), null === (kk = this.ramp) || void 0 === kk || kk.dispose(), this.ramp = null
      }
    }
    const yR = "the context was lost before the programs linked";
    class UR {
      constructor(kk, Rk) {
        this.OR = kk, this.reportFailure = Rk, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Kk, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Rk = new Set;
          return (jk, rk) => {
            Rk.has(jk) || (Rk.add(jk), console.warn(kk + rk))
          }
        }(), this.engine = kk.YB(), this.whiteRamp = Ak.c.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, kk, !1, !1, Uk.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const jk = this.linkPair(Kk),
          rk = null !== jk && jk !== yR ? this.linkPair(ak) : jk;
        null === rk && null !== jk ? (console.warn(`GPU particles link their fallback here: ${jk}`), this.reportFailure(jk, !0)) : null !== rk && this.fail(rk === yR ? yR : null !== jk && void 0 !== jk ? jk : rk)
      }
      b_(kk, Rk) {
        const jk = Sk * this.engine.getCaps().maxTextureSize;
        Rk > jk && this.warnOnce(`capacity:${kk}`, `particle system ${kk} holds ${jk} particles, not ${Rk}: its records texture's limit`);
        const rk = new cR(kk, Math.min(Rk, jk), this, this.OR);
        return this.OR.addParticleSystem(rk), rk
      }
      canDraw(kk) {
        var Rk, jk;
        if (this.failed || null === (Rk = kk.texture) || void 0 === Rk || null === (jk = Rk.mirror) || void 0 === jk || !jk.isReady()) return !1;
        for (const rk of bk(kk.blendMode))
          if (!this.effectFor(rk).isReady()) return !1;
        return !0
      }
      disposeStopped(kk) {
        this.OR._toBeDisposed.push(kk)
      }
      remove(kk) {
        this.OR.removeParticleSystem(kk), kk.releaseGl()
      }
      render(kk) {
        var Rk;
        if (!kk.isReady() || !kk.hasLiveParticles()) return 0;
        const {
          engine: jk,
          OR: rk,
          frame: Yk
        } = this;
        kk.prepareDraw(this.warnOnce), kk.drawOffset(Yk, 0), Yk[3] = kk.drawTime();
        const Qk = kk.ring.drawStart(),
          wk = kk.ring.drawCount(),
          Tk = null !== (Rk = kk.ramp) && void 0 !== Rk ? Rk : this.whiteRamp;
        jk.setState(!1);
        for (const ck of bk(kk.blendMode)) {
          const Rk = this.effectFor(ck);
          jk.enableEffect(Rk), Rk.setTexture("gpuParticleTexture", kk.texture.mirror), Rk.setTexture("gpuParticleRampTexture", Tk), Rk._bindTexture("gpuParticleRecords", kk.records), Rk.setMatrix("gpuParticleView", rk.getViewMatrix()), Rk.setMatrix("gpuParticleProjection", rk.getProjectionMatrix()), Rk.setFloatArray4("gpuParticleSystem", kk.uniforms), Rk.setFloat4("gpuParticleFrame", Yk[0], Yk[1], Yk[2], Yk[3]), Rk.setFloat2("gpuParticleRange", Qk, wk), Rk.setFloat("gpuParticleRamp", kk.uniforms[qk.ramp]), jk.bindBuffers(this.vertexBuffers, null, Rk), jk.setAlphaMode(Gk(ck)), jk.drawArraysType(Uk.c.MATERIAL_TriangleStripDrawMode, 0, 4, wk), Rk._bindTexture("gpuParticleRecords", null)
        }
        return jk.setAlphaMode(Uk.c.ALPHA_DISABLE), wk
      }
      linkPair(kk) {
        this.shader = kk, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(kk, ""), this.multiplyEffect = this.createEffect(kk, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(kk) {
        const Rk = kk.getPipelineContext(),
          jk = this.gl();
        jk && null === this.pairFailure && (!Rk || Rk.isParallelCompiled && !Rk.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Rk.isParallelCompiled && Rk.program && (jk.getProgramParameter(Rk.program, jk.LINK_STATUS) || this.programFailed(function(kk, Rk, jk) {
          if (kk.isContextLost()) return yR;
          for (const [rk, Yk] of [
              ["VERTEX SHADER", Rk.vertexShader],
              ["FRAGMENT SHADER", Rk.fragmentShader]
            ]) {
            const Rk = Yk && !kk.getShaderParameter(Yk, kk.COMPILE_STATUS) ? kk.getShaderInfoLog(Yk) : null;
            if (Rk) return `${rk} ${Rk}`
          }
          return kk.getProgramInfoLog(jk) || "a program did not link"
        }(jk, Rk, Rk.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(kk) {
        return 3 === kk ? this.multiplyEffect : this.effect
      }
      createEffect(kk, Rk) {
        return this.engine.createEffect(kk, [], Nk, vk, Rk, void 0, void 0, ((Rk, jk) => {
          var rk;
          kk === this.shader && this.programFailed(null !== (rk = this.gl()) && void 0 !== rk && rk.isContextLost() ? yR : function(kk) {
            const Rk = kk.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Rk) ? "a program failed, its log not in this browser's stack" : Rk.replace(/^Error: /, "")
          }(jk))
        }))
      }
      programFailed(kk) {
        this.linkingPair ? this.pairFailure ??= kk : this.fail(kk)
      }
      fail(kk) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${kk}`), this.reportFailure(kk, !1);
          for (const kk of this.OR.vF.slice()) kk instanceof cR && kk.disposeOnStop && kk.dispose()
        }
      }
    }
    var AR = jk(43159);
    class CR extends AR.b {
      createEffect() {
        const kk = super.createEffect(...arguments);
        return GR(kk), ER.has(kk) || (ER.add(kk), kk.onCompileObservable.add((() => {
          GR(kk)
        }))), kk
      }
    }
    const ER = new WeakSet;

    function GR(kk) {
      kk._vertexSourceCodeBeforeMigration = "", kk._fragmentSourceCodeBeforeMigration = ""
    }
    var LR = jk(43547),
      DR = jk(44775),
      bR = jk(43281),
      BR = jk(43498),
      IR = jk(43490),
      dR = jk(43413),
      lR = jk(45641),
      SR = jk(45084),
      qR = jk(66121),
      nR = jk(66125),
      KR = jk(66134),
      aR = jk(43435),
      pR = jk(45033),
      zR = jk(45031),
      FR = jk(43625);
    new Uint8Array(0), new Uint8Array(0);
    const HR = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function ZR(kk) {
      if (kk.visibility < 1 || !kk.isVisible || !kk.isEnabled() || kk.metadata[HR] || !kk.isReady()) return !0;
      const Rk = kk.JF;
      if (!Rk || 0 === Rk.length) return !0;
      for (let jk = 0; jk < Rk.length; jk++) {
        const rk = Rk[jk],
          Yk = rk.lrk();
        if (!Yk || !Yk.isReadyForSubMesh(kk, rk, !1)) return !0
      }
      return !1
    }
    class oR {
      constructor(kk, Rk) {
        this.mC = kk, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Rk.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      HA(kk) {
        var Rk;
        const jk = this.armed;
        if (this.armed = !1, this.vis = null, !jk) return !1;
        this.culled = 0;
        const {
          mC: rk
        } = this, Yk = null === (Rk = rk.IH) || void 0 === Rk ? void 0 : Rk.visibility;
        if (!Yk || !kk || rk.JA.JH) return !1;
        if (!(rk.uA.qrk[0] >= 4)) return !1;
        const Qk = kk.getProjectionMatrix().m;
        if (0 !== Qk[15]) return !1;
        const wk = rk.oG,
          Tk = kk.globalPosition,
          ck = this.eye;
        return ck[0] = Tk.x + wk[0], ck[1] = Tk.y + wk[1], ck[2] = Tk.z + wk[2], !!Yk.eyeClear(ck[0], ck[1], ck[2], kk.minZ, Qk, rk.uA) && (this.vis = Yk, this.passable.clear(), this.count = 0, !0)
      }
      see(kk, Rk) {
        const jk = this.count++;
        if (jk === this.cellSlots.length) {
          const kk = new Int32Array(2 * jk);
          kk.set(this.cellSlots), this.cellSlots = kk
        }
        this.cellSlots[jk] = Rk, this.meshes[jk] = kk
      }
      seeThrough(kk) {
        this.passable.add(kk)
      }
      finish(kk, Rk) {
        const {
          vis: jk,
          eye: rk,
          meshes: Yk,
          count: Qk,
          cellSlots: wk
        } = this, {
          uA: Tk
        } = this.mC, [ck, yk] = Tk.qrk, Uk = null !== jk && jk.update(rk[0], rk[1], rk[2], Tk.FA, ck, yk, this.passable);
        let Ak = 0;
        for (let Ck = 0; Ck < Qk; Ck++) {
          const rk = Yk[Ck];
          if (Uk) {
            const kk = 3 * wk[Ck];
            if (kk >= 0 && !jk.isDrawn(Rk[kk], Rk[kk + 1], Rk[kk + 2])) {
              Ak++;
              continue
            }
          }
          aR.i.prototype.push.call(kk, rk)
        }
        Yk.fill(null, 0, Qk), this.count = 0, this.vis = null, this.culled = Ak
      }
    }
    const tR = [0, 2, 4, 1, 3, 5, 0, 2],
      XR = [1, 0, 3, 2, 5, 4];
    for (let bj = 6; bj < tR.length; bj++)
      if (tR[bj] !== tR[bj - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const xR = tR.length + 1;
    (() => {
      const kk = [];
      for (let Rk = 0; Rk < 6; Rk++) kk[tR[Rk]] = Rk
    })();

    function JR(kk, Rk) {
      return .0625 + .015625 * kk * kk / Rk
    }

    function NR(kk, Rk, jk, rk, Yk) {
      const Qk = xR;
      return function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk) {
        return (wk <= kk - yk ? 0 : 1) | (wk >= Rk + yk ? 0 : 2) | (Tk <= jk - yk ? 0 : 4) | (Tk >= rk + yk ? 0 : 8) | (ck <= Yk - yk ? 0 : 16) | (ck >= Qk + yk ? 0 : 32)
      }(kk[Qk], kk[Qk + 1], kk[Qk + 2], kk[Qk + 3], kk[Qk + 4], kk[Qk + 5], Rk, jk, rk, Yk)
    }(() => {
      const kk = [];
      for (let Rk = 0; Rk < tR.length; Rk++) {
        let jk = 0;
        for (let rk = Rk + 1; rk <= tR.length; rk++) {
          const Yk = 1 << tR[rk - 1];
          if (jk & Yk) break;
          jk |= Yk, kk.push({
            start: Rk,
            end: rk,
            Fk: jk
          })
        }
      }
    })();
    let vR = 0;

    function fR(kk, Rk, jk) {
      let rk = -1,
        Yk = 0;
      for (let Qk = 0; Qk < 6; Qk++) {
        const jk = kk[Qk],
          wk = kk[Qk + 1];
        wk > jk && Rk & 1 << XR[Qk] && (rk < 0 && (rk = jk), Yk = wk)
      }
      return rk < 0 ? (jk[0] = 0, jk[1] = 0, 0) : (jk[0] = rk, jk[1] = Yk - rk, Yk - rk)
    }
    class iR {
      constructor(kk, Rk) {
        this.zA = kk, this.engine = Rk, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(kk, Rk) {
        if (!Rk) return;
        const jk = Rk.getProjectionMatrix().m,
          rk = 0 === vR && 0 === jk[15],
          Yk = Rk.globalPosition,
          {
            engine: Qk
          } = this,
          wk = rk ? function(kk, Rk, jk) {
            return Math.min(Math.abs(kk[0] * Rk), Math.abs(kk[5] * jk)) / 2
          }(jk, Qk.getRenderWidth(), Qk.getRenderHeight()) : 0;
        Yk.x === this.eyeX && Yk.y === this.eyeY && Yk.z === this.eyeZ && wk === this.focalPx && rk === this.culling || (this.epoch++, this.eyeX = Yk.x, this.eyeY = Yk.y, this.eyeZ = Yk.z, this.focalPx = wk, this.culling = rk);
        const {
          epoch: Tk,
          range: ck
        } = this, yk = this.zA / 2, Uk = yk * Math.sqrt(3), Ak = kk.data, Ck = kk.length;
        let Ek = 0;
        for (let Lk = 0; Lk < Ck; Lk++) {
          const kk = Ak[Lk],
            Rk = kk._noaFaceGroups;
          if (Rk && (kk._noaFaceEpoch !== Tk || kk._noaFaceMaterial !== kk.material)) {
            kk._noaFaceEpoch = Tk, kk._noaFaceMaterial = kk.material;
            const jk = kk.JF,
              Qk = jk && 1 === jk.length ? jk[0] : null;
            let Ak = -1;
            if (rk && Qk && ((Gk = kk.material) && Gk.backFaceCulling && (0 === Gk.transparencyMode || 1 === Gk.transparencyMode))) {
              const jk = kk.position,
                rk = Yk.x - jk.x,
                Qk = Yk.y - jk.y,
                Tk = Yk.z - jk.z,
                ck = rk - yk,
                Ck = Qk - yk,
                Ek = Tk - yk;
              Ak = NR(Rk, rk, Qk, Tk, JR(Math.sqrt(ck * ck + Ck * Ck + Ek * Ek) + Uk, wk))
            }
            if (Qk && Ak !== kk._noaFaceMask) {
              kk._noaFaceMask = Ak;
              let jk = 0,
                rk = Rk[6]; - 1 !== Ak && (rk = fR(Rk, Ak, ck), jk = ck[0]), kk._noaFaceCount = rk, Qk.indexStart = 6 * jk, Qk.indexCount = 6 * rk, Qk.setBoundingInfo(kk.B3())
            }
          }
          Rk && 0 === kk._noaFaceCount || (Ak[Ek++] = kk)
        }
        var Gk;
        kk.length = Ek
      }
    }
    var VR = jk(45045),
      sR = jk(43607),
      uR = jk(66137),
      PR = jk(43612),
      mR = jk(43554);
    let hR = 1;
    const gR = new WeakSet;

    function eR() {
      return hR
    }

    function WR() {
      hR = hR >= 1073741823 ? 1 : hR + 1
    }

    function OR(kk) {
      const Rk = kk.metadata;
      if (!Rk || !0 !== Rk[zR.i]) return;
      const jk = Rk[zR.k],
        rk = null === jk || void 0 === jk ? void 0 : jk._noaStamps;
      if (!jk || !rk) return;
      const Yk = jk.entries.indexOf(kk);
      Yk >= 0 && (rk[Yk] = 0)
    }

    function MR(kk) {
      const Rk = kk.JF;
      for (let jk = 0; jk < Rk.length; jk++) {
        const kk = Rk[jk].lrk();
        if (kk && !kk.isFrozen) return !1
      }
      for (let jk = 0; jk < Rk.length; jk++) {
        const kk = Rk[jk].lrk();
        kk && gR.add(kk)
      }
      return !0
    }
    let kj = !1;
    const Rj = new WeakSet;

    function jj(kk, Rk) {
      const jk = kk[Rk];
      if ("function" !== typeof jk) throw new Error(`terrainDrawState: Babylon has no ${Rk} to hook`);
      return jk
    }

    function rj(kk, Rk, jk, rk, Yk) {
      const Qk = jk.uA.FA,
        wk = new Map;
      let Tk = 0;
      const ck = new oR(jk, kk),
        yk = new iR(Qk, kk.YB());
      ! function(kk) {
        if (Rj.has(kk) || (Rj.add(kk), kk.onContextLostObservable.add(WR), kk.Trk.add(WR)), kj) return;
        kj = !0;
        const Rk = uR.e.prototype,
          jk = jj(Rk, "_markSubMeshesAsDirty");
        Object.assign(Rk, {
          _markSubMeshesAsDirty(kk) {
            jk.call(this, kk), OR(this)
          }
        });
        const rk = jj(mR.c.prototype, "_syncParentEnabledState");
        Object.assign(mR.c.prototype, {
          _syncParentEnabledState() {
            rk.call(this), OR(this)
          }
        });
        const Yk = jj(PR.d.prototype, "resetDrawCache");
        PR.d.prototype.resetDrawCache = function(kk, Rk) {
          Yk.call(this, kk, Rk), OR(this.getMesh())
        };
        const Qk = sR.c.prototype,
          wk = jj(Qk, "markDirty");
        Qk.markDirty = function(kk) {
          wk.call(this, kk), gR.has(this) && WR()
        };
        const Tk = jj(Qk, "_markAllSubMeshesAsDirty");
        Object.assign(Qk, {
          _markAllSubMeshesAsDirty(kk) {
            Tk.call(this, kk), gR.has(this) && WR()
          }
        })
      }(kk.YB());
      let Uk = new Float64Array(384),
        Ak = new Int32Array(64),
        Ck = new Uint8Array(64),
        Ek = new Float64Array(64),
        Gk = new Int32Array(192),
        Lk = 0;
      const Dk = [],
        bk = new Float64Array(24),
        Bk = () => {
          const kk = Dk.pop();
          return void 0 !== kk ? (Ak[kk] = 0, kk) : (Lk === Ak.length && (Uk = Yj(Uk, new Float64Array(2 * Uk.length)), Ak = Yj(Ak, new Int32Array(2 * Ak.length)), Ck = Yj(Ck, new Uint8Array(2 * Ck.length)), Ek = Yj(Ek, new Float64Array(2 * Ek.length)), Gk = Yj(Gk, new Int32Array(2 * Gk.length))), Lk++)
        },
        Ik = kk => {
          const Rk = 6 * kk._noaSlot,
            jk = kk.Zrk[0],
            rk = kk.Zrk[1];
          Uk[Rk] = jk.x, Uk[Rk + 1] = jk.y, Uk[Rk + 2] = jk.z, Uk[Rk + 3] = rk.x, Uk[Rk + 4] = rk.y, Uk[Rk + 5] = rk.z
        },
        dk = (kk, Rk, jk) => {
          if (!jk) return ck.see(kk, -1), !1;
          const rk = ZR(kk);
          return rk && ck.seeThrough(Ek[Rk]), ck.see(kk, Rk), !rk
        };
      let lk = -1;
      return kk.getActiveMeshCandidates = () => {
        const jk = kk.frustumPlanes,
          rk = Rk._selectionContent;
        rk.reset(), (jk => {
          const rk = kk.frustumPlanes;
          Tk = Tk + 1 | 0 || 1;
          const Yk = Rk.blocks,
            Qk = ck.HA(kk.activeCamera),
            wk = Qk && !0;
          if (wk) {
            const Rk = kk.YB().currentRenderPassId;
            Rk !== lk && (lk = Rk, WR())
          }
          const yk = eR(),
            Ek = wk && !1;
          Yk.length > 0 && function(kk, Rk) {
            for (let jk = 0; jk < 6; jk++) {
              const rk = kk[jk],
                Yk = rk.normal;
              Rk[4 * jk] = Yk.x, Rk[4 * jk + 1] = Yk.y, Rk[4 * jk + 2] = Yk.z, Rk[4 * jk + 3] = rk.d
            }
          }(rk, bk);
          const Lk = Uk,
            Dk = Ak,
            Bk = Ck;
          for (let kk = 0; kk < Yk.length; kk++) {
            const Rk = Yk[kk];
            if (!FR.d.IsInFrustum(Rk.Zrk, rk)) continue;
            const Uk = Rk.entries;
            {
              const kk = Rk._noaSlots,
                rk = Rk._noaStamps,
                Yk = Rk._noaTerrain;
              for (let Rk = 0; Rk < Uk.length; Rk++) {
                const Ak = kk[Rk];
                if (Dk[Ak] !== Tk && (Dk[Ak] = Tk, Bk[Ak] = Qj(Lk, 6 * Ak, bk) ? 1 : 0), 0 === Bk[Ak]) continue;
                const Ck = Uk[Rk];
                if (wk && rk[Rk] === yk) Ek && 1 === Yk[Rk] && ZR(Ck) && 0, ck.see(Ck, 1 === Yk[Rk] ? Ak : -1);
                else if (wk) {
                  rk[Rk] = yk;
                  const kk = !0 === Ck.metadata[VR.c];
                  Yk[Rk] = kk ? 1 : 0;
                  const jk = dk(Ck, Ak, kk);
                  !kk || jk && MR(Ck) || (rk[Rk] = 0)
                } else Qk ? dk(Ck, Ak, !0 === Ck.metadata[VR.c]) : aR.i.prototype.push.call(jk, Ck)
              }
              continue
            }
          }
          Qk && ck.finish(jk, Gk)
        })(rk), yk.apply(rk, kk.activeCamera);
        const Qk = Rk.Hrk;
        for (let kk = 0; kk < Qk.length; kk++) {
          const Rk = Qk[kk];
          Rk.isEnabled() && aR.i.prototype.push.call(rk, Rk)
        }
        return Yk(rk, jk), rk
      }, {
        trk: () => ck.culled,
        Urk: (kk, Rk) => {
          const Yk = Math.floor(Rk[0] / Qk),
            Tk = Math.floor(Rk[1] / Qk),
            ck = Math.floor(Rk[2] / Qk),
            yk = `${Yk}|${Tk}|${ck}`;
          let Uk = wk.get(yk);
          if (!Uk) {
            const kk = [0, 0, 0];
            jk.Xrk([Yk * Qk - 1, Tk * Qk - 1, ck * Qk - 1], null, kk), Uk = Object.assign(rk(kk, Qk + 2), {
              xrk: yk,
              Jrk: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: Bk()
            }), Ik(Uk), Ek[Uk._noaSlot] = (0, pR.g)(Yk, Tk, ck), Gk[3 * Uk._noaSlot] = Yk, Gk[3 * Uk._noaSlot + 1] = Tk, Gk[3 * Uk._noaSlot + 2] = ck, wk.set(yk, Uk)
          }
          Uk.Jrk++, kk.metadata[zR.o] = Uk
        },
        Nrk: kk => {
          const Rk = kk.metadata[zR.o];
          Rk && (Rk.Jrk--, Rk.Jrk <= 0 && (wk.delete(Rk.xrk), Dk.push(Rk._noaSlot)), kk.metadata[zR.o] = null)
        },
        Frk: (kk, Rk) => {
          const jk = kk,
            rk = Rk.metadata[zR.o];
          (jk._noaSlots ??= []).push(rk._noaSlot), (jk._noaStamps ??= []).push(0), (jk._noaTerrain ??= []).push(0), jk.entries.push(Rk)
        },
        removeEntry: (kk, Rk) => {
          const jk = kk,
            rk = jk.entries,
            Yk = rk.indexOf(Rk);
          if (Yk < 0) return;
          const Qk = jk._noaSlots,
            wk = jk._noaStamps,
            Tk = jk._noaTerrain,
            ck = rk.length - 1;
          rk[Yk] = rk[ck], Qk[Yk] = Qk[ck], wk[Yk] = wk[ck], Tk[Yk] = Tk[ck], rk.pop(), Qk.pop(), wk.pop(), Tk.pop()
        },
        Crk: kk => {
          for (const Rk of wk.values()) {
            Rk.krk.frk(kk), Rk.Mjk.frk(kk);
            for (const jk of Rk.Zrk) jk.frk(kk);
            Ik(Rk)
          }
        }
      }
    }

    function Yj(kk, Rk) {
      return Rk.set(kk), Rk
    }

    function Qj(kk, Rk, jk) {
      const rk = kk[Rk],
        Yk = kk[Rk + 1],
        Qk = kk[Rk + 2],
        wk = kk[Rk + 3],
        Tk = kk[Rk + 4],
        ck = kk[Rk + 5];
      for (let yk = 0; yk < 24; yk += 4) {
        const kk = jk[yk],
          Rk = jk[yk + 1],
          Uk = jk[yk + 2];
        if (!(kk * (kk >= 0 ? wk : rk) + Rk * (Rk >= 0 ? Tk : Yk) + Uk * (Uk >= 0 ? ck : Qk) + jk[yk + 3] >= 0)) return !1
      }
      return !0
    }

    function wj(kk, Rk) {
      const jk = kk.XA,
        rk = kk.metadata[zR.u] * Math.max(Math.abs(jk.x), Math.abs(jk.y), Math.abs(jk.z)),
        Yk = kk.position;
      for (let Qk = 0; Qk < 6; Qk++) {
        const kk = Rk[Qk],
          jk = kk.normal;
        if (jk.x * Yk.x + jk.y * Yk.y + jk.z * Yk.z + kk.d <= -rk) return !1
      }
      return !0
    }
    class Tj {
      constructor(kk, Rk) {
        var jk = kk.OR;
        jk.Rm(new KR.d(jk));
        var rk = new qR.b(ck);
        jk.srk = rk, rk.blocks = [];
        var Yk, Qk = {},
          Tk = [];
        this.textPlanes = Tk, this.trk = () => Yk.trk(), this.Crk = kk => {
          Uk(rk, kk), Yk.Crk(kk)
        }, this.Urk = (Rk, jk, wk) => {
          if (!Rk.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Rk.metadata[zR.k] && !Rk.metadata[zR.g]) {
            if (!jk) {
              var ck = rk.Hrk;
              if (Rk.metadata[zR.r] && !Rk.parent) {
                ck = Tk;
                var Uk = Rk.B3().mrk;
                Rk.metadata[zR.u] = Uk.center.length() + Uk.radius, Rk.iN = !0
              }
              return ck.push(Rk), Rk.metadata[zR.d] = ck, void(Rk.metadata[zR.g] = !0)
            }
            var Ck = Math.floor(wk[0] / yk),
              Ek = Math.floor(wk[1] / yk),
              Gk = Math.floor(wk[2] / yk),
              Lk = Ck + "|" + Ek + "|" + Gk,
              Dk = Qk[Lk];
            if (!Dk) {
              var bk = [Ck * yk, Ek * yk, Gk * yk],
                Bk = [0, 0, 0];
              kk.mC.Xrk(bk, null, Bk), Dk = Ak(Bk, yk), rk.blocks.push(Dk), Qk[Lk] = Dk, Dk.xrk = Lk
            }
            Yk.Urk(Rk, wk), Yk.Frk(Dk, Rk), Dk.Jrk = (Dk.Jrk || 0) + 1, Rk.metadata[zR.k] = Dk, Rk.metadata[zR.i] = !0, Rk.iN = !0
          }
        }, this.Nrk = kk => {
          if (kk.metadata) {
            kk.metadata[zR.g] && ((0, pR.l)(kk.metadata[zR.d], kk), kk.metadata[zR.g] = !1), kk.metadata[zR.d] === Tk && (kk.iN = !1), kk.metadata[zR.d] = void 0, kk.metadata[zR.u] = void 0;
            var Rk = kk.metadata[zR.k];
            Rk && Rk.entries && (kk.metadata[zR.i] && Yk.removeEntry(Rk, kk), Rk.Jrk--, Rk.Jrk <= 0 && (delete Qk[Rk.xrk], (0, pR.l)(rk.blocks, Rk))), Yk.Nrk(kk), kk.metadata[zR.k] = null, kk.metadata[zR.i] = !1
          }
        }, this.urk = function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (kk.metadata[zR.k]) {
            if (kk.metadata[zR.i] === Rk) return;
            var jk = kk.metadata[zR.k];
            jk && jk.entries && (Rk ? Yk.Frk(jk, kk) : Yk.removeEntry(jk, kk)), kk.metadata[zR.i] = Rk
          } else {
            if (kk.metadata[zR.g] === Rk) return;
            var Qk = kk.metadata[zR.d] || rk.Hrk;
            Rk ? Qk.push(kk) : (0, pR.l)(Qk, kk), kk.metadata[zR.g] = Rk
          }
        };
        var ck = () => {},
          yk = Rk * kk.mC.uA.FA,
          Uk = (kk, Rk) => {
            kk.blocks.forEach((kk => {
              kk.krk.frk(Rk), kk.Mjk.frk(Rk), kk.Zrk.forEach((kk => kk.frk(Rk))), kk.blocks && Uk(kk, Rk)
            }))
          },
          Ak = (kk, Rk) => {
            var jk = new wk.j(kk[0], kk[1], kk[2]),
              rk = new wk.j(kk[0] + Rk, kk[1] + Rk, kk[2] + Rk);
            return new nR.d(jk, rk, void 0, void 0, void 0, ck)
          };
        Yk = rj(jk, rk, kk.mC, Ak, ((kk, Rk) => {
          for (var jk = 0; jk < Tk.length; jk++) {
            var rk = Tk[jk];
            rk.isEnabled(!1) && (wj(rk, Rk) && aR.i.prototype.push.call(kk, rk))
          }
        }))
      }
    }

    function cj(kk) {
      const {
        holderPosition: Rk,
        holderRotation: jk,
        P_: rk,
        fov: Yk,
        near: Qk,
        far: wk
      } = kk.model.i_, Tk = kk.kYk;
      Tk.position.jrk(Rk[0], Rk[1], Rk[2]), Tk.rotation.jrk(jk[0], jk[1], jk[2]);
      const ck = kk.camera;
      ck.position.jrk(rk[0], rk[1], rk[2]), ck.fov = Yk, ck.minZ = Qk, ck.maxZ = wk
    }

    function yj(kk) {
      const Rk = kk.YB(),
        jk = Rk,
        rk = jk._gl;
      if (!rk || jk.mF < 2 || Rk.y_ || rk.getParameter(rk.DEPTH_BITS) < 24) return !1;
      const Yk = kk._renderingManager,
        Qk = Yk.getRenderingGroup(-1),
        wk = Yk.getRenderingGroup(0),
        Tk = BR.c.prototype.render;
      return Qk.render = function(kk, Rk, jk, rk, Yk, Qk, ck, yk, Uk) {
        (kk || wk._empty) && Tk.call(this, kk, Rk, jk, rk, Yk, Qk, ck, yk, Uk)
      }, wk.render = function(kk, jk, Yk, wk) {
        let ck = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          yk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ak = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ck = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Ek = arguments.length > 8 ? arguments[8] : void 0;
        kk ? Tk.call(this, kk, jk, Yk, wk, ck, yk, Ak, Ck, Ek) : (Rk.setAlphaMode(Uk.c.ALPHA_DISABLE), Tk.call(this, null, !1, !1, wk, ck, yk, Ak, !1), Qk._empty || (rk.depthRange(1, 1), Tk.call(Qk, null, jk, Yk, wk, ck, yk, Ak, Ck, Ek), rk.depthRange(0, 1)), Tk.call(this, null, jk, Yk, wk, !1, !1, !1, Ck, Ek))
      }, !0
    }

    function Uj(kk, Rk) {
      return [Rk, SR.c].map(((Rk, jk) => {
        const rk = new Yk.c("light", wk.j.FromArray(Rk), kk);
        return rk.diffuse = Qk.d.FromArray([1, 1, 1]), rk.specular = Qk.d.FromArray([1, 1, 1]), rk.intensity = SR.b[jk], rk
      }))
    }
    class Aj extends ck.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(kk) {
        var Rk;
        this.heldTexture = kk, this.particleTexture = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.mirror) && void 0 !== Rk ? Rk : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        kk && (this.particleTexture = null, (0, yk.u)(this.heldTexture), this.heldTexture = null), super.dispose(kk, Rk, jk)
      }
    }

    function Cj(kk, Rk, jk, rk) {
      return Rk && !Rk.failed ? Rk.b_(jk, rk) : new Aj(jk, rk, kk)
    }
    const Ej = new WeakMap;

    function Gj(kk, Rk, jk) {
      var rk;
      let Yk = null !== (rk = Ej.get(kk)) && void 0 !== rk ? rk : null;
      return !Yk && kk.YB().mF >= 2 && (Yk = new UR(kk, (Rk => {
        console.error(`Particle programs failed in scene ${kk.uid}: ${Rk}`)
      })), Ej.set(kk, Yk)), Cj(kk, Yk, Rk, jk)
    }
    const Lj = rk.e.Zero();
    const Dj = {
      QYk: function(kk, Rk) {
        return new CR(kk, Rk.oN, {
          preserveDrawingBuffer: Rk.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      rYk: function(kk, Rk) {
        ! function(kk, Rk, jk) {
          const rk = new dR.c(kk.engine);
          kk.OR = rk, rk.detachControl(), rk.autoClear = !1, IR.d.MIN_RENDERINGGROUPS = -1;
          for (let Qk = IR.d.MIN_RENDERINGGROUPS; Qk <= 1; Qk++) rk.setRenderingOrder(Qk, BR.c.PainterSortCompare, BR.c.PainterSortCompare, BR.c.PainterSortCompare);
          rk.setRenderingAutoClearDepthStencil(0, !1), bR.e.Enabled = !1, kk.Wrk = new Tj(kk, Math.round(Rk.Ork)), kk.kYk = new DR.e("camHolder", rk), kk.camera = new LR.b("camera", new wk.j(0, 0, 0), rk), kk.camera.parent = kk.kYk, cj(kk), (0, SR.d)(kk, ((kk, Rk, jk) => (0, lR.f)(Rk, jk, kk.OR))), rk.clearColor = Qk.h.FromArray(Rk.clearColor), rk.ambientColor = Qk.d.FromArray(Rk.ambientColor);
          const Yk = jk(rk, Rk.jYk);
          rk.onNewLightAddedObservable.add((kk => {
            Yk.some((Rk => Rk === kk)) || console.error(`Light "${kk.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), rk.skipPointerMovePicking = !0
        }(kk, Rk, Uj), yj(kk.OR)
      },
      Mrk: cj,
      setBabylonFog: function(kk, Rk, jk, rk) {
        const Yk = kk.OR;
        Yk.fogMode = 3, Yk.fogStart = Rk, Yk.fogEnd = jk, Yk.fogColor.set(rk[0], rk[1], rk[2])
      },
      wYk: function(kk, Rk, jk) {
        return kk.engine.mF >= 2 && !kk.TYk && (kk.TYk = new UR(kk.OR, kk.cYk)), Cj(kk.OR, kk.TYk, Rk, jk)
      },
      UYk: function(kk, Rk) {
        kk.OR.vF.forEach((jk => {
          if (jk instanceof cR) return void jk.Crk(Rk, kk.mC.oG);
          const rk = jk;
          if (rk.emitter.getConnectedParticleSystems)
            for (const kk of rk._particles) kk.position.set(kk.position.x - Rk[0], kk.position.y - Rk[1], kk.position.z - Rk[2]);
          else {
            if (!rk.worldOffset) throw new Error("Particle system has no world offset");
            rk.worldOffset.x = -kk.mC.oG[0], rk.worldOffset.y = -kk.mC.oG[1], rk.worldOffset.z = -kk.mC.oG[2]
          }
        }))
      },
      linesFromArrays: function(kk, Rk, jk) {
        const rk = new Tk.c(Rk, kk.OR, null, void 0, void 0, !1);
        return (0, lR.d)(Rk, jk, kk.OR, rk), rk
      },
      ark: OR,
      yYk: function(kk, Rk) {
        return Lj.origin.U_(Rk.origin), Lj.direction.U_(Rk.direction), Lj.length = Rk.length, Lj.epsilon = Rk.epsilon, Lj.yYk(kk, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);