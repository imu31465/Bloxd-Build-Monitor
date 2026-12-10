export const id = 0;
export const ids = [0];
export const modules = {
  63793: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      addBabylonLights: () => Xo,
      createSceneParticleSystem: () => Bo,
      default: () => Uo
    });
    var mr = or(63797),
      xr = (or(41361), or(43359), or(41844), or(63810)),
      Vr = or(41782),
      Zr = or(41790),
      dr = or(63817),
      Rr = or(63821),
      gr = or(42596),
      Xr = (or(43370), or(63841)),
      nr = or(63831),
      Sr = or(42545);
    const Er = new Map([
      [0, Sr.b.ALPHA_ONEONE],
      [1, Sr.b.ALPHA_COMBINE],
      [2, Sr.b.ALPHA_ADD],
      [3, Sr.b.ALPHA_MULTIPLY],
      [-1, Sr.b.ALPHA_SUBTRACT]
    ]);

    function Br(rr) {
      var Wr;
      return null !== (Wr = Er.get(rr)) && void 0 !== Wr ? Wr : rr
    }
    const Nr = [3, 2],
      Ur = new Map;

    function zr(rr) {
      if (4 === rr) return Nr;
      let Wr = Ur.get(rr);
      return Wr || (Wr = [rr], Ur.set(rr, Wr)), Wr
    }
    var Dr = or(41233);
    const pr = 16,
      Kr = 256,
      Lr = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      lr = 256,
      Qr = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        nU: 156,
        remap: 220
      },
      Fr = [Qr.colorCount, Qr.velocityCount, Qr.remapCount, Qr.ramp],
      ar = "gpuParticles",
      Cr = "gpuParticlesSummed",
      Ar = Qr,
      fr = rr => rr / 4,
      wr = (rr, Wr, or, mr) => Array.from({
        length: Wr
      }, ((xr, Vr) => `(${((rr,Wr,or)=>0===Wr?`${rr} < 1`:Wr===or-1?`${rr} >= ${Wr}`:`${rr} == ${Wr}`)(rr,Vr,Wr)} ? ${or(Vr)} : ${mr})`)).join("\n\t\t+ "),
      Or = (rr, Wr, or) => `vec4 ${rr}(int i) {\n\treturn ${wr("i",or,(rr=>`gpuParticleSystem[${Wr+rr}]`),"vec4(0.0)")};\n}\n`,
      kr = `\n${Or("colorPositionsAt",fr(Ar.colorPositions),4)}\n${Or("color1At",fr(Ar.color1),pr)}\n${Or("color2At",fr(Ar.color2),pr)}\n${Or("velocityAt",fr(Ar.nU),pr)}\n${Or("remapStopAt",fr(Ar.remap),pr)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${wr("j",4,(rr=>`v[${rr}]`),"0.0")};\n}\n`,
      hr = (rr, Wr, or, mr) => rr ? `${or}(${mr})` : `gpuParticleSystem[${Wr} + ${mr}]`,
      cr = rr => `gpuParticleSystem[${rr>>2}].${"xyzw"[3&rr]}`,
      br = rr => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${fr(Ar.colorPositions)}\n#define COLOR1 ${fr(Ar.color1)}\n#define COLOR2 ${fr(Ar.color2)}\n#define VELOCITY ${fr(Ar.nU)}\n#define REMAP ${fr(Ar.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${cr(Ar.gravity)}, ${cr(Ar.gravity+1)}, ${cr(Ar.gravity+2)}); }\nint colorCount() { return int(${cr(Ar.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${fr(Ar.colorDead)}]; }\nint velocityCount() { return int(${cr(Ar.velocityCount)}); }\nint remapCount() { return int(${cr(Ar.remapCount)}); }\n${rr?kr:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${rr?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${hr(rr,"COLOR1","color1At","i")}, ${hr(rr,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${hr(rr,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${hr(rr,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${hr(rr,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${hr(rr,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${hr(rr,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${hr(rr,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${hr(rr,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Gr = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Dr.b.ShadersStore[`${ar}VertexShader`] = br(!1), Dr.b.ShadersStore[`${ar}PixelShader`] = Gr, Dr.b.ShadersStore[`${Cr}VertexShader`] = br(!0), Dr.b.ShadersStore[`${Cr}PixelShader`] = Gr;
    const tr = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      er = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Ir = or(41396);
    class vr {
      constructor(rr) {
        this.capacity = rr, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Wr = Math.max(1, rr);
        this.records = new Float32Array(16 * Wr), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Wr).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(rr) {
        const Wr = this.capacity;
        for (let or = 0; or < Wr; or++) {
          const or = this.cursor;
          if (this.cursor = or + 1 === Wr ? 0 : or + 1, this.deaths[or] <= rr) return or
        }
        return -1
      }
      written(rr, Wr) {
        this.deaths[rr] = Wr, rr >= this.highWater && (this.highWater = rr + 1), this.uploadFrom < 0 ? (this.uploadFrom = rr, this.uploadTo = rr + 1) : rr >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, rr + 1) : this.wrapTo = Math.max(this.wrapTo, rr + 1)
      }
      shiftTimes(rr) {
        const Wr = this.records,
          or = 16 * this.highWater;
        for (let mr = Lr.time; mr < or; mr += 16) Wr[mr] -= rr;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(rr) {
        this.uploadFrom >= 0 && (rr(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && rr(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(rr) {
        let Wr = 0;
        for (let or = 0; or < this.highWater; or++) this.deaths[or] > rr && Wr++;
        return Wr
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Mr = or(63828),
      Jr = or(63838);
    class qr {
      constructor() {
        this.particleEmitterType = new Jr.d, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Zr.l.Zero(), this.worldOffset = new Zr.l(0, 0, 0), this.color1 = new Vr.f(1, 1, 1, 1), this.color2 = new Vr.f(1, 1, 1, 1), this.colorDead = new Vr.f(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var rr;
        return null !== (rr = Hr(this).direction1) && void 0 !== rr ? rr : Zr.l.Zero()
      }
      set direction1(rr) {
        const Wr = Hr(this);
        Wr.direction1 && (Wr.direction1 = rr)
      }
      get direction2() {
        var rr;
        return null !== (rr = Hr(this).direction2) && void 0 !== rr ? rr : Zr.l.Zero()
      }
      set direction2(rr) {
        const Wr = Hr(this);
        Wr.direction2 && (Wr.direction2 = rr)
      }
      get minEmitBox() {
        var rr;
        return null !== (rr = Hr(this).minEmitBox) && void 0 !== rr ? rr : Zr.l.Zero()
      }
      set minEmitBox(rr) {
        const Wr = Hr(this);
        Wr.minEmitBox && (Wr.minEmitBox = rr)
      }
      get maxEmitBox() {
        var rr;
        return null !== (rr = Hr(this).maxEmitBox) && void 0 !== rr ? rr : Zr.l.Zero()
      }
      set maxEmitBox(rr) {
        const Wr = Hr(this);
        Wr.maxEmitBox && (Wr.maxEmitBox = rr)
      }
      createBoxEmitter(rr, Wr, or, mr) {
        const xr = new Jr.d;
        return this.particleEmitterType = xr, xr.direction1 = rr, xr.direction2 = Wr, xr.minEmitBox = or, xr.maxEmitBox = mr, xr
      }
      addColorGradient(rr, Wr, or) {
        return this.colorGradients ??= [], this.colorGradients.push(new Mr.d(rr, Wr, or)), this.colorGradients.sort(ur), this
      }
      removeColorGradient(rr) {
        return Tr(this.colorGradients, rr), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(rr, Wr, or) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Mr.i(rr, Wr, or)), this.velocityGradients.sort(ur), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(rr, Wr, or) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Mr.i(rr, Wr, or)), this.colorRemapGradients.sort(ur), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(rr, Wr) {
        return this.rampGradients ??= [], this.rampGradients.push(new Mr.g(rr, Wr)), this.rampGradients.sort(ur), this
      }
      removeRampGradient(rr) {
        return Tr(this.rampGradients, rr), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Hr(rr) {
      return rr.particleEmitterType
    }

    function ur(rr, Wr) {
      return rr.gradient < Wr.gradient ? -1 : rr.gradient > Wr.gradient ? 1 : 0
    }

    function Tr(rr, Wr) {
      const or = rr ? rr.findIndex((rr => rr.gradient === Wr)) : -1;
      or >= 0 && rr.splice(or, 1)
    }
    class Yr extends qr {
      constructor(rr, Wr, or) {
        super(), this.name = rr, this.host = or, this.onDispose = sr, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Zr.l.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.wE = !1, this.emitterMatrix = new Zr.d, this.inverseEmitterMatrix = new Zr.d, this.spawned = {
          position: new Zr.l,
          direction: new Zr.l
        }, this.ring = new vr(Wr)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(rr) {
        var Wr;
        null === (Wr = this.emitterDisposed) || void 0 === Wr || Wr.remove(), this.emitterDisposed = null, this.emitterValue = rr, rr && yr(rr) && (this.emitterDisposed = rr.k_.add((() => {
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
        return !this.wE && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var rr;
        let Wr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.wE || (this.wE = !0, null === (rr = this.emitterDisposed) || void 0 === rr || rr.remove(), this.emitterDisposed = null, Wr && ((0, gr.t)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(rr) {
        const Wr = this.emitter;
        return !!Wr && !(yr(Wr) && !Wr.isEnabled()) && this.animate(rr)
      }
      animate(rr) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Wr = this.updateSpeed * rr;
        let or;
        return this.manualEmitCount > -1 ? (or = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (or = this.emitRate * Wr | 0, this.newPartsExcess += this.emitRate * Wr - or), this.newPartsExcess > 1 && (or += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (or = 0), this.alive = this.liveUntil > this.time, this.time += Wr, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), or > 0 && this.spawn(or), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.wE && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var rr;
        return this.started = !1, null === (rr = this.onAnimationEnd) || void 0 === rr || rr.call(this), !!this.wE || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(rr, Wr) {
        rr[Wr] = this.anchor[0] + this.shift[0] + this.worldOffset.x, rr[Wr + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, rr[Wr + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      Xmr(rr, Wr) {
        this.emitterValue && yr(this.emitterValue) ? (this.shift[0] -= rr[0], this.shift[1] -= rr[1], this.shift[2] -= rr[2]) : this.worldOffset.set(-Wr[0], -Wr[1], -Wr[2])
      }
      spawn(rr) {
        var Wr, or;
        const mr = this.emitterValue,
          xr = yr(mr) ? mr.getWorldMatrix() : Zr.d.TranslationToRef(mr.x, mr.y, mr.z, this.emitterMatrix);
        xr.invertToRef(this.inverseEmitterMatrix);
        const {
          position: Vr,
          direction: dr
        } = this.spawned, Rr = this.spawned, gr = this.ring, Xr = this.liveUntil <= this.time;
        Xr && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, gr.restart());
        const {
          records: nr,
          recordBits: Sr
        } = gr, Er = Lr, Br = null === (Wr = this.getColorGradients()) || void 0 === Wr ? void 0 : Wr[0], Nr = Br ? Br.color1 : this.color1, Ur = Br ? null !== (or = Br.color2) && void 0 !== or ? or : Br.color1 : this.color2;
        for (let Zr = 0; Zr < rr; Zr++) {
          const rr = gr.freeSlot(this.time);
          if (rr < 0) break;
          const Wr = (0, Ir.q)(this.minLifeTime, this.maxLifeTime),
            or = (0, Ir.q)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(xr, Vr, Rr, !1), this.particleEmitterType.startDirectionFunction(xr, dr, Rr, !1, this.inverseEmitterMatrix), 0 === or ? dr.set(0, 0, 0) : dr.scaleInPlace(or);
          const mr = (0, Ir.q)(this.minSize, this.maxSize);
          Xr && 0 === Zr && (this.anchor[0] = Vr.x, this.anchor[1] = Vr.y, this.anchor[2] = Vr.z);
          const Br = 16 * rr;
          nr[Br + Er.position] = Vr.x - this.anchor[0] - this.shift[0], nr[Br + Er.position + 1] = Vr.y - this.anchor[1] - this.shift[1], nr[Br + Er.position + 2] = Vr.z - this.anchor[2] - this.shift[2], nr[Br + Er.time] = this.time - this.epoch, nr[Br + Er.direction] = dr.x, nr[Br + Er.direction + 1] = dr.y, nr[Br + Er.direction + 2] = dr.z, nr[Br + Er.lifeTime] = Wr, nr[Br + Er.size] = mr, Sr[Br + Er.seed] = 4294967296 * Math.random() >>> 0;
          const zr = Math.random();
          nr[Br + Er.colour] = Nr.r + (Ur.r - Nr.r) * zr, nr[Br + Er.colour + 1] = Nr.g + (Ur.g - Nr.g) * zr, nr[Br + Er.colour + 2] = Nr.b + (Ur.b - Nr.b) * zr, nr[Br + Er.colour + 3] = Nr.a + (Ur.a - Nr.a) * zr;
          const Dr = this.time + Wr;
          Dr > this.liveUntil && (this.liveUntil = Dr), gr.written(rr, Dr)
        }
      }
    }

    function sr() {}

    function yr(rr) {
      return void 0 !== rr.position
    }

    function ir(rr, Wr, or, mr) {
      const xr = Qr;
      Wr.fill(0), rr.gravity.toArray(Wr, xr.gravity), rr.colorDead.toArray(Wr, xr.colorDead), or[xr.ramp] = rr.useRampGradients ? 1 : 0;
      const Vr = rr.getColorGradients(),
        Zr = oW(rr, Vr, "colour", mr);
      or[xr.colorCount] = Zr;
      for (let Sr = 0; Sr < Zr; Sr++) {
        var dr;
        const rr = Vr[mW(Vr, Sr)];
        Wr[xr.colorPositions + Sr] = rr.gradient, rr.color1.toArray(Wr, xr.color1 + 4 * Sr), (null !== (dr = rr.color2) && void 0 !== dr ? dr : rr.color1).toArray(Wr, xr.color2 + 4 * Sr)
      }
      const Rr = rr.getVelocityGradients(),
        gr = oW(rr, Rr, "nU", mr);
      or[xr.velocityCount] = gr;
      for (let Sr = 0; Sr < gr; Sr++) ZW(Wr, xr.nU + 4 * Sr, Rr[mW(Rr, Sr)]);
      const Xr = rr.useRampGradients ? rr.getColorRemapGradients() : null,
        nr = oW(rr, Xr, "colour remap", mr);
      or[xr.remapCount] = nr;
      for (let Sr = 0; Sr < nr; Sr++) ZW(Wr, xr.remap + 4 * Sr, Xr[mW(Xr, Sr)])
    }
    const Pr = [];

    function jr(rr, Wr) {
      return rW(rr, Pr), !VW(Pr, Wr.key) && (Wr.key.length = 0, Wr.key.push(...Pr), Wr.key.length > 0 && function(rr, Wr) {
        for (let or = 0; or < Kr; or++) Mr.j.GetCurrentGradient(or / Kr, rr, ((rr, Wr, or) => {
          Vr.d.LerpToRef(rr.color, Wr.color, or, WW)
        })), Wr[4 * or] = 255 * WW.r, Wr[4 * or + 1] = 255 * WW.g, Wr[4 * or + 2] = 255 * WW.b, Wr[4 * or + 3] = 255
      }(rr.getRampGradients(), Wr.texels), !0)
    }

    function rW(rr, Wr) {
      Wr.length = 0;
      const or = rr.useRampGradients ? rr.getRampGradients() : null;
      if (null !== or && void 0 !== or && or.length) {
        Wr.push(or.length);
        for (const rr of or) Wr.push(rr.gradient, rr.color.r, rr.color.g, rr.color.b)
      }
    }
    const WW = new Vr.d;

    function oW(rr, Wr, or, mr) {
      return Wr ? Wr.length > pr ? (mr(`particleStops:${or}`, `GPU particles use the first 2 and last 14 of more than 16 ${or} gradient stops (${rr.name})`), pr) : Wr.length : 0
    }

    function mW(rr, Wr) {
      return Wr < 2 || rr.length <= pr ? Wr : rr.length - pr + Wr
    }
    const xW = new Float32Array(284);
    new Uint32Array(xW.buffer);

    function VW(rr, Wr) {
      if (rr.length !== Wr.length) return !1;
      for (let or = 0; or < rr.length; or++)
        if (rr[or] !== Wr[or]) return !1;
      return !0
    }

    function ZW(rr, Wr, or) {
      var mr;
      rr[Wr] = or.gradient, rr[Wr + 1] = or.factor1, rr[Wr + 2] = null !== (mr = or.factor2) && void 0 !== mr ? mr : or.factor1
    }
    class dW extends Yr {
      constructor(rr, Wr, or, mr) {
        super(rr, Wr, or), this.renderer = or, this.xx = mr, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (rr, Wr) => {
          const {
            engine: or
          } = this, mr = or._gl;
          or._bindTextureDirectly(mr.TEXTURE_2D, this.records, !0), or._unpackFlipY(!1);
          const xr = this.ring.recordBits;
          for (let Vr = rr; Vr < Wr;) {
            const rr = Math.floor(Vr / lr),
              or = Math.min(Wr, (rr + 1) * lr);
            mr.texSubImage2D(mr.TEXTURE_2D, 0, Vr % lr * 4, rr, 4 * (or - Vr), 1, mr.RGBA_INTEGER, mr.UNSIGNED_INT, xr, 16 * Vr), Vr = or
          }
          or._bindTextureDirectly(mr.TEXTURE_2D, null)
        }, this.id = rr;
        const xr = mr.pD();
        this.engine = xr;
        const Vr = Math.max(1, Wr),
          Zr = Math.min(Vr, lr);
        this.records = xr.createRawTexture(null, 4 * Zr, Math.ceil(Vr / Zr), Xr.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Xr.e.TEXTURE_NEAREST_SAMPLINGMODE, null, Xr.e.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.xx.getAnimationRatio() || 1;
        const Wr = this.xx.getFrameId();
        if (Wr === this.animatedFrame) return !1;
        const or = super.animate(rr);
        return or && (this.animatedFrame = Wr, this.ring.takeUploads(this.uploadSlots)), or
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(rr) {
        ir(this, this.uniforms, this.uniformBits, rr);
        for (const or of Fr) this.uniforms[or] = this.uniformBits[or];
        var Wr;
        jr(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Wr = this.ramp) || void 0 === Wr || Wr.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = nr.d.CreateRGBATexture(this.rampTexels.texels, Kr, 1, this.xx, !1, !1, Xr.e.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var rr;
        this.records.dispose(), null === (rr = this.ramp) || void 0 === rr || rr.dispose(), this.ramp = null
      }
    }
    const RW = "the context was lost before the programs linked";
    class gW {
      constructor(rr, Wr) {
        this.xx = rr, this.reportFailure = Wr, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = ar, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Wr = new Set;
          return (or, mr) => {
            Wr.has(or) || (Wr.add(or), console.warn(rr + mr))
          }
        }(), this.engine = rr.pD(), this.whiteRamp = nr.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, rr, !1, !1, Xr.e.TEXTURE_NEAREST_SAMPLINGMODE);
        const or = this.linkPair(ar),
          mr = null !== or && or !== RW ? this.linkPair(Cr) : or;
        null === mr && null !== or ? (console.warn(`GPU particles link their fallback here: ${or}`), this.reportFailure(or, !0)) : null !== mr && this.fail(mr === RW ? RW : null !== or && void 0 !== or ? or : mr)
      }
      E1(rr, Wr) {
        const or = lr * this.engine.getCaps().maxTextureSize;
        Wr > or && this.warnOnce(`capacity:${rr}`, `particle system ${rr} holds ${or} particles, not ${Wr}: its records texture's limit`);
        const mr = new dW(rr, Math.min(Wr, or), this, this.xx);
        return this.xx.addParticleSystem(mr), mr
      }
      canDraw(rr) {
        var Wr, or;
        if (this.failed || null === (Wr = rr.texture) || void 0 === Wr || null === (or = Wr.mirror) || void 0 === or || !or.isReady()) return !1;
        for (const mr of zr(rr.blendMode))
          if (!this.effectFor(mr).isReady()) return !1;
        return !0
      }
      disposeStopped(rr) {
        this.xx._toBeDisposed.push(rr)
      }
      remove(rr) {
        this.xx.removeParticleSystem(rr), rr.releaseGl()
      }
      render(rr) {
        var Wr;
        if (!rr.isReady() || !rr.hasLiveParticles()) return 0;
        const {
          engine: or,
          xx: mr,
          frame: xr
        } = this;
        rr.prepareDraw(this.warnOnce), rr.drawOffset(xr, 0), xr[3] = rr.drawTime();
        const Vr = rr.ring.drawStart(),
          Zr = rr.ring.drawCount(),
          dr = null !== (Wr = rr.ramp) && void 0 !== Wr ? Wr : this.whiteRamp;
        or.setState(!1);
        for (const Rr of zr(rr.blendMode)) {
          const Wr = this.effectFor(Rr);
          or.enableEffect(Wr), Wr.setTexture("gpuParticleTexture", rr.texture.mirror), Wr.setTexture("gpuParticleRampTexture", dr), Wr._bindTexture("gpuParticleRecords", rr.records), Wr.setMatrix("gpuParticleView", mr.getViewMatrix()), Wr.setMatrix("gpuParticleProjection", mr.getProjectionMatrix()), Wr.setFloatArray4("gpuParticleSystem", rr.uniforms), Wr.setFloat4("gpuParticleFrame", xr[0], xr[1], xr[2], xr[3]), Wr.setFloat2("gpuParticleRange", Vr, Zr), Wr.setFloat("gpuParticleRamp", rr.uniforms[Qr.ramp]), or.bindBuffers(this.vertexBuffers, null, Wr), or.setAlphaMode(Br(Rr)), or.drawArraysType(Xr.e.MATERIAL_TriangleStripDrawMode, 0, 4, Zr), Wr._bindTexture("gpuParticleRecords", null)
        }
        return or.setAlphaMode(Xr.e.ALPHA_DISABLE), Zr
      }
      linkPair(rr) {
        this.shader = rr, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(rr, ""), this.multiplyEffect = this.createEffect(rr, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(rr) {
        const Wr = rr.getPipelineContext(),
          or = this.gl();
        or && null === this.pairFailure && (!Wr || Wr.isParallelCompiled && !Wr.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Wr.isParallelCompiled && Wr.program && (or.getProgramParameter(Wr.program, or.LINK_STATUS) || this.programFailed(function(rr, Wr, or) {
          if (rr.isContextLost()) return RW;
          for (const [mr, xr] of [
              ["VERTEX SHADER", Wr.vertexShader],
              ["FRAGMENT SHADER", Wr.fragmentShader]
            ]) {
            const Wr = xr && !rr.getShaderParameter(xr, rr.COMPILE_STATUS) ? rr.getShaderInfoLog(xr) : null;
            if (Wr) return `${mr} ${Wr}`
          }
          return rr.getProgramInfoLog(or) || "a program did not link"
        }(or, Wr, Wr.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(rr) {
        return 3 === rr ? this.multiplyEffect : this.effect
      }
      createEffect(rr, Wr) {
        return this.engine.createEffect(rr, [], tr, er, Wr, void 0, void 0, ((Wr, or) => {
          var mr;
          rr === this.shader && this.programFailed(null !== (mr = this.gl()) && void 0 !== mr && mr.isContextLost() ? RW : function(rr) {
            const Wr = rr.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Wr) ? "a program failed, its log not in this browser's stack" : Wr.replace(/^Error: /, "")
          }(or))
        }))
      }
      programFailed(rr) {
        this.linkingPair ? this.pairFailure ??= rr : this.fail(rr)
      }
      fail(rr) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${rr}`), this.reportFailure(rr, !1);
          for (const rr of this.xx.Gw.slice()) rr instanceof dW && rr.disposeOnStop && rr.dispose()
        }
      }
    }
    var XW = or(41195);
    class nW extends XW.e {
      createEffect() {
        const rr = super.createEffect(...arguments);
        return EW(rr), SW.has(rr) || (SW.add(rr), rr.onCompileObservable.add((() => {
          EW(rr)
        }))), rr
      }
    }
    const SW = new WeakSet;

    function EW(rr) {
      rr._vertexSourceCodeBeforeMigration = "", rr._fragmentSourceCodeBeforeMigration = ""
    }
    var BW = or(41614),
      NW = or(42484),
      UW = or(41333),
      zW = or(41566),
      DW = or(41558),
      pW = or(41502),
      KW = or(43416),
      LW = or(42795),
      lW = or(63843),
      QW = or(63845),
      FW = or(63852),
      aW = or(41527),
      CW = or(42746),
      AW = or(42739),
      fW = or(41712);
    new Uint8Array(0), new Uint8Array(0);
    const wW = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function OW(rr) {
      if (rr.visibility < 1 || !rr.isVisible || !rr.isEnabled() || rr.metadata[wW] || !rr.isReady()) return !0;
      const Wr = rr.Xw;
      if (!Wr || 0 === Wr.length) return !0;
      for (let or = 0; or < Wr.length; or++) {
        const mr = Wr[or],
          xr = mr.Dmr();
        if (!xr || !xr.isReadyForSubMesh(rr, mr, !1)) return !0
      }
      return !1
    }
    class kW {
      constructor(rr, Wr) {
        this.oE = rr, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Wr.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      vn(rr) {
        var Wr;
        const or = this.armed;
        if (this.armed = !1, this.vis = null, !or) return !1;
        this.culled = 0;
        const {
          oE: mr
        } = this, xr = null === (Wr = mr.Nk) || void 0 === Wr ? void 0 : Wr.visibility;
        if (!xr || !rr || mr.Yn.WG) return !1;
        if (!(mr.WS.Kmr[0] >= 4)) return !1;
        const Vr = rr.getProjectionMatrix().m;
        if (0 !== Vr[15]) return !1;
        const Zr = mr.JB,
          dr = rr.globalPosition,
          Rr = this.eye;
        return Rr[0] = dr.x + Zr[0], Rr[1] = dr.y + Zr[1], Rr[2] = dr.z + Zr[2], !!xr.eyeClear(Rr[0], Rr[1], Rr[2], rr.minZ, Vr, mr.WS) && (this.vis = xr, this.passable.clear(), this.count = 0, !0)
      }
      see(rr, Wr) {
        const or = this.count++;
        if (or === this.cellSlots.length) {
          const rr = new Int32Array(2 * or);
          rr.set(this.cellSlots), this.cellSlots = rr
        }
        this.cellSlots[or] = Wr, this.meshes[or] = rr
      }
      seeThrough(rr) {
        this.passable.add(rr)
      }
      finish(rr, Wr) {
        const {
          vis: or,
          eye: mr,
          meshes: xr,
          count: Vr,
          cellSlots: Zr
        } = this, {
          WS: dr
        } = this.oE, [Rr, gr] = dr.Kmr, Xr = null !== or && or.update(mr[0], mr[1], mr[2], dr.tn, Rr, gr, this.passable);
        let nr = 0;
        for (let Sr = 0; Sr < Vr; Sr++) {
          const mr = xr[Sr];
          if (Xr) {
            const rr = 3 * Zr[Sr];
            if (rr >= 0 && !or.isDrawn(Wr[rr], Wr[rr + 1], Wr[rr + 2])) {
              nr++;
              continue
            }
          }
          aW.f.prototype.push.call(rr, mr)
        }
        xr.fill(null, 0, Vr), this.count = 0, this.vis = null, this.culled = nr
      }
    }
    const hW = [0, 2, 4, 1, 3, 5, 0, 2],
      cW = [1, 0, 3, 2, 5, 4];
    for (let zo = 6; zo < hW.length; zo++)
      if (hW[zo] !== hW[zo - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const bW = hW.length + 1;
    (() => {
      const rr = [];
      for (let Wr = 0; Wr < 6; Wr++) rr[hW[Wr]] = Wr
    })();

    function GW(rr, Wr) {
      return .0625 + .015625 * rr * rr / Wr
    }

    function tW(rr, Wr, or, mr, xr) {
      const Vr = bW;
      return function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr) {
        return (Zr <= rr - gr ? 0 : 1) | (Zr >= Wr + gr ? 0 : 2) | (dr <= or - gr ? 0 : 4) | (dr >= mr + gr ? 0 : 8) | (Rr <= xr - gr ? 0 : 16) | (Rr >= Vr + gr ? 0 : 32)
      }(rr[Vr], rr[Vr + 1], rr[Vr + 2], rr[Vr + 3], rr[Vr + 4], rr[Vr + 5], Wr, or, mr, xr)
    }(() => {
      const rr = [];
      for (let Wr = 0; Wr < hW.length; Wr++) {
        let or = 0;
        for (let mr = Wr + 1; mr <= hW.length; mr++) {
          const xr = 1 << hW[mr - 1];
          if (or & xr) break;
          or |= xr, rr.push({
            start: Wr,
            end: mr,
            Tm: or
          })
        }
      }
    })();
    let eW = 0;

    function IW(rr, Wr, or) {
      let mr = -1,
        xr = 0;
      for (let Vr = 0; Vr < 6; Vr++) {
        const or = rr[Vr],
          Zr = rr[Vr + 1];
        Zr > or && Wr & 1 << cW[Vr] && (mr < 0 && (mr = or), xr = Zr)
      }
      return mr < 0 ? (or[0] = 0, or[1] = 0, 0) : (or[0] = mr, or[1] = xr - mr, xr - mr)
    }
    class vW {
      constructor(rr, Wr) {
        this.Gn = rr, this.engine = Wr, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(rr, Wr) {
        if (!Wr) return;
        const or = Wr.getProjectionMatrix().m,
          mr = 0 === eW && 0 === or[15],
          xr = Wr.globalPosition,
          {
            engine: Vr
          } = this,
          Zr = mr ? function(rr, Wr, or) {
            return Math.min(Math.abs(rr[0] * Wr), Math.abs(rr[5] * or)) / 2
          }(or, Vr.getRenderWidth(), Vr.getRenderHeight()) : 0;
        xr.x === this.eyeX && xr.y === this.eyeY && xr.z === this.eyeZ && Zr === this.focalPx && mr === this.culling || (this.epoch++, this.eyeX = xr.x, this.eyeY = xr.y, this.eyeZ = xr.z, this.focalPx = Zr, this.culling = mr);
        const {
          epoch: dr,
          range: Rr
        } = this, gr = this.Gn / 2, Xr = gr * Math.sqrt(3), nr = rr.data, Sr = rr.length;
        let Er = 0;
        for (let Nr = 0; Nr < Sr; Nr++) {
          const rr = nr[Nr],
            Wr = rr._noaFaceGroups;
          if (Wr && (rr._noaFaceEpoch !== dr || rr._noaFaceMaterial !== rr.material)) {
            rr._noaFaceEpoch = dr, rr._noaFaceMaterial = rr.material;
            const or = rr.Xw,
              Vr = or && 1 === or.length ? or[0] : null;
            let nr = -1;
            if (mr && Vr && ((Br = rr.material) && Br.backFaceCulling && (0 === Br.transparencyMode || 1 === Br.transparencyMode))) {
              const or = rr.position,
                mr = xr.x - or.x,
                Vr = xr.y - or.y,
                dr = xr.z - or.z,
                Rr = mr - gr,
                Sr = Vr - gr,
                Er = dr - gr;
              nr = tW(Wr, mr, Vr, dr, GW(Math.sqrt(Rr * Rr + Sr * Sr + Er * Er) + Xr, Zr))
            }
            if (Vr && nr !== rr._noaFaceMask) {
              rr._noaFaceMask = nr;
              let or = 0,
                mr = Wr[6]; - 1 !== nr && (mr = IW(Wr, nr, Rr), or = Rr[0]), rr._noaFaceCount = mr, Vr.indexStart = 6 * or, Vr.indexCount = 6 * mr, Vr.setBoundingInfo(rr.p_())
            }
          }
          Wr && 0 === rr._noaFaceCount || (nr[Er++] = rr)
        }
        var Br;
        rr.length = Er
      }
    }
    var MW = or(42763),
      JW = or(41690),
      qW = or(63858),
      HW = or(41694),
      uW = or(41633);
    let TW = 1;
    const YW = new WeakSet;

    function sW() {
      return TW
    }

    function yW() {
      TW = TW >= 1073741823 ? 1 : TW + 1
    }

    function iW(rr) {
      const Wr = rr.metadata;
      if (!Wr || !0 !== Wr[AW.i]) return;
      const or = Wr[AW.l],
        mr = null === or || void 0 === or ? void 0 : or._noaStamps;
      if (!or || !mr) return;
      const xr = or.entries.indexOf(rr);
      xr >= 0 && (mr[xr] = 0)
    }

    function PW(rr) {
      const Wr = rr.Xw;
      for (let or = 0; or < Wr.length; or++) {
        const rr = Wr[or].Dmr();
        if (rr && !rr.isFrozen) return !1
      }
      for (let or = 0; or < Wr.length; or++) {
        const rr = Wr[or].Dmr();
        rr && YW.add(rr)
      }
      return !0
    }
    let jW = !1;
    const ro = new WeakSet;

    function Wo(rr, Wr) {
      const or = rr[Wr];
      if ("function" !== typeof or) throw new Error(`terrainDrawState: Babylon has no ${Wr} to hook`);
      return or
    }

    function oo(rr, Wr, or, mr, xr) {
      const Vr = or.WS.tn,
        Zr = new Map;
      let dr = 0;
      const Rr = new kW(or, rr),
        gr = new vW(Vr, rr.pD());
      ! function(rr) {
        if (ro.has(rr) || (ro.add(rr), rr.onContextLostObservable.add(yW), rr.xmr.add(yW)), jW) return;
        jW = !0;
        const Wr = qW.e.prototype,
          or = Wo(Wr, "_markSubMeshesAsDirty");
        Object.assign(Wr, {
          _markSubMeshesAsDirty(rr) {
            or.call(this, rr), iW(this)
          }
        });
        const mr = Wo(uW.e.prototype, "_syncParentEnabledState");
        Object.assign(uW.e.prototype, {
          _syncParentEnabledState() {
            mr.call(this), iW(this)
          }
        });
        const xr = Wo(HW.d.prototype, "resetDrawCache");
        HW.d.prototype.resetDrawCache = function(rr, Wr) {
          xr.call(this, rr, Wr), iW(this.getMesh())
        };
        const Vr = JW.d.prototype,
          Zr = Wo(Vr, "markDirty");
        Vr.markDirty = function(rr) {
          Zr.call(this, rr), YW.has(this) && yW()
        };
        const dr = Wo(Vr, "_markAllSubMeshesAsDirty");
        Object.assign(Vr, {
          _markAllSubMeshesAsDirty(rr) {
            dr.call(this, rr), YW.has(this) && yW()
          }
        })
      }(rr.pD());
      let Xr = new Float64Array(384),
        nr = new Int32Array(64),
        Sr = new Uint8Array(64),
        Er = new Float64Array(64),
        Br = new Int32Array(192),
        Nr = 0;
      const Ur = [],
        zr = new Float64Array(24),
        Dr = () => {
          const rr = Ur.pop();
          return void 0 !== rr ? (nr[rr] = 0, rr) : (Nr === nr.length && (Xr = mo(Xr, new Float64Array(2 * Xr.length)), nr = mo(nr, new Int32Array(2 * nr.length)), Sr = mo(Sr, new Uint8Array(2 * Sr.length)), Er = mo(Er, new Float64Array(2 * Er.length)), Br = mo(Br, new Int32Array(2 * Br.length))), Nr++)
        },
        pr = rr => {
          const Wr = 6 * rr._noaSlot,
            or = rr.fmr[0],
            mr = rr.fmr[1];
          Xr[Wr] = or.x, Xr[Wr + 1] = or.y, Xr[Wr + 2] = or.z, Xr[Wr + 3] = mr.x, Xr[Wr + 4] = mr.y, Xr[Wr + 5] = mr.z
        },
        Kr = (rr, Wr, or) => {
          if (!or) return Rr.see(rr, -1), !1;
          const mr = OW(rr);
          return mr && Rr.seeThrough(Er[Wr]), Rr.see(rr, Wr), !mr
        };
      let Lr = -1;
      return rr.getActiveMeshCandidates = () => {
        const or = rr.frustumPlanes,
          mr = Wr._selectionContent;
        mr.reset(), (or => {
          const mr = rr.frustumPlanes;
          dr = dr + 1 | 0 || 1;
          const xr = Wr.blocks,
            Vr = Rr.vn(rr.activeCamera),
            Zr = Vr && !0;
          if (Zr) {
            const Wr = rr.pD().currentRenderPassId;
            Wr !== Lr && (Lr = Wr, yW())
          }
          const gr = sW(),
            Er = Zr && !1;
          xr.length > 0 && function(rr, Wr) {
            for (let or = 0; or < 6; or++) {
              const mr = rr[or],
                xr = mr.normal;
              Wr[4 * or] = xr.x, Wr[4 * or + 1] = xr.y, Wr[4 * or + 2] = xr.z, Wr[4 * or + 3] = mr.d
            }
          }(mr, zr);
          const Nr = Xr,
            Ur = nr,
            Dr = Sr;
          for (let rr = 0; rr < xr.length; rr++) {
            const Wr = xr[rr];
            if (!fW.e.IsInFrustum(Wr.fmr, mr)) continue;
            const Xr = Wr.entries;
            {
              const rr = Wr._noaSlots,
                mr = Wr._noaStamps,
                xr = Wr._noaTerrain;
              for (let Wr = 0; Wr < Xr.length; Wr++) {
                const nr = rr[Wr];
                if (Ur[nr] !== dr && (Ur[nr] = dr, Dr[nr] = xo(Nr, 6 * nr, zr) ? 1 : 0), 0 === Dr[nr]) continue;
                const Sr = Xr[Wr];
                if (Zr && mr[Wr] === gr) Er && 1 === xr[Wr] && OW(Sr) && 0, Rr.see(Sr, 1 === xr[Wr] ? nr : -1);
                else if (Zr) {
                  mr[Wr] = gr;
                  const rr = !0 === Sr.metadata[MW.e];
                  xr[Wr] = rr ? 1 : 0;
                  const or = Kr(Sr, nr, rr);
                  !rr || or && PW(Sr) || (mr[Wr] = 0)
                } else Vr ? Kr(Sr, nr, !0 === Sr.metadata[MW.e]) : aW.f.prototype.push.call(or, Sr)
              }
              continue
            }
          }
          Vr && Rr.finish(or, Br)
        })(mr), gr.apply(mr, rr.activeCamera);
        const Vr = Wr.Amr;
        for (let rr = 0; rr < Vr.length; rr++) {
          const Wr = Vr[rr];
          Wr.isEnabled() && aW.f.prototype.push.call(mr, Wr)
        }
        return xr(mr, or), mr
      }, {
        Omr: () => Rr.culled,
        Rmr: (rr, Wr) => {
          const xr = Math.floor(Wr[0] / Vr),
            dr = Math.floor(Wr[1] / Vr),
            Rr = Math.floor(Wr[2] / Vr),
            gr = `${xr}|${dr}|${Rr}`;
          let Xr = Zr.get(gr);
          if (!Xr) {
            const rr = [0, 0, 0];
            or.kmr([xr * Vr - 1, dr * Vr - 1, Rr * Vr - 1], null, rr), Xr = Object.assign(mr(rr, Vr + 2), {
              bmr: gr,
              Gmr: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: Dr()
            }), pr(Xr), Er[Xr._noaSlot] = (0, CW.i)(xr, dr, Rr), Br[3 * Xr._noaSlot] = xr, Br[3 * Xr._noaSlot + 1] = dr, Br[3 * Xr._noaSlot + 2] = Rr, Zr.set(gr, Xr)
          }
          Xr.Gmr++, rr.metadata[AW.o] = Xr
        },
        tmr: rr => {
          const Wr = rr.metadata[AW.o];
          Wr && (Wr.Gmr--, Wr.Gmr <= 0 && (Zr.delete(Wr.bmr), Ur.push(Wr._noaSlot)), rr.metadata[AW.o] = null)
        },
        Cmr: (rr, Wr) => {
          const or = rr,
            mr = Wr.metadata[AW.o];
          (or._noaSlots ??= []).push(mr._noaSlot), (or._noaStamps ??= []).push(0), (or._noaTerrain ??= []).push(0), or.entries.push(Wr)
        },
        removeEntry: (rr, Wr) => {
          const or = rr,
            mr = or.entries,
            xr = mr.indexOf(Wr);
          if (xr < 0) return;
          const Vr = or._noaSlots,
            Zr = or._noaStamps,
            dr = or._noaTerrain,
            Rr = mr.length - 1;
          mr[xr] = mr[Rr], Vr[xr] = Vr[Rr], Zr[xr] = Zr[Rr], dr[xr] = dr[Rr], mr.pop(), Vr.pop(), Zr.pop(), dr.pop()
        },
        Xmr: rr => {
          for (const Wr of Zr.values()) {
            Wr.Yor.Imr(rr), Wr.Tor.Imr(rr);
            for (const or of Wr.fmr) or.Imr(rr);
            pr(Wr)
          }
        }
      }
    }

    function mo(rr, Wr) {
      return Wr.set(rr), Wr
    }

    function xo(rr, Wr, or) {
      const mr = rr[Wr],
        xr = rr[Wr + 1],
        Vr = rr[Wr + 2],
        Zr = rr[Wr + 3],
        dr = rr[Wr + 4],
        Rr = rr[Wr + 5];
      for (let gr = 0; gr < 24; gr += 4) {
        const rr = or[gr],
          Wr = or[gr + 1],
          Xr = or[gr + 2];
        if (!(rr * (rr >= 0 ? Zr : mr) + Wr * (Wr >= 0 ? dr : xr) + Xr * (Xr >= 0 ? Rr : Vr) + or[gr + 3] >= 0)) return !1
      }
      return !0
    }

    function Vo(rr, Wr) {
      const or = rr.un,
        mr = rr.metadata[AW.w] * Math.max(Math.abs(or.x), Math.abs(or.y), Math.abs(or.z)),
        xr = rr.position;
      for (let Vr = 0; Vr < 6; Vr++) {
        const rr = Wr[Vr],
          or = rr.normal;
        if (or.x * xr.x + or.y * xr.y + or.z * xr.z + rr.d <= -mr) return !1
      }
      return !0
    }
    class Zo {
      constructor(rr, Wr) {
        var or = rr.xx;
        or.ZY(new FW.c(or));
        var mr = new lW.b(Rr);
        or.Jmr = mr, mr.blocks = [];
        var xr, Vr = {},
          dr = [];
        this.textPlanes = dr, this.Omr = () => xr.Omr(), this.Xmr = rr => {
          Xr(mr, rr), xr.Xmr(rr)
        }, this.Rmr = (Wr, or, Zr) => {
          if (!Wr.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Wr.metadata[AW.l] && !Wr.metadata[AW.g]) {
            if (!or) {
              var Rr = mr.Amr;
              if (Wr.metadata[AW.s] && !Wr.parent) {
                Rr = dr;
                var Xr = Wr.p_().umr;
                Wr.metadata[AW.w] = Xr.center.length() + Xr.radius, Wr.UH = !0
              }
              return Rr.push(Wr), Wr.metadata[AW.e] = Rr, void(Wr.metadata[AW.g] = !0)
            }
            var Sr = Math.floor(Zr[0] / gr),
              Er = Math.floor(Zr[1] / gr),
              Br = Math.floor(Zr[2] / gr),
              Nr = Sr + "|" + Er + "|" + Br,
              Ur = Vr[Nr];
            if (!Ur) {
              var zr = [Sr * gr, Er * gr, Br * gr],
                Dr = [0, 0, 0];
              rr.oE.kmr(zr, null, Dr), Ur = nr(Dr, gr), mr.blocks.push(Ur), Vr[Nr] = Ur, Ur.bmr = Nr
            }
            xr.Rmr(Wr, Zr), xr.Cmr(Ur, Wr), Ur.Gmr = (Ur.Gmr || 0) + 1, Wr.metadata[AW.l] = Ur, Wr.metadata[AW.i] = !0, Wr.UH = !0
          }
        }, this.tmr = rr => {
          if (rr.metadata) {
            rr.metadata[AW.g] && ((0, CW.n)(rr.metadata[AW.e], rr), rr.metadata[AW.g] = !1), rr.metadata[AW.e] === dr && (rr.UH = !1), rr.metadata[AW.e] = void 0, rr.metadata[AW.w] = void 0;
            var Wr = rr.metadata[AW.l];
            Wr && Wr.entries && (rr.metadata[AW.i] && xr.removeEntry(Wr, rr), Wr.Gmr--, Wr.Gmr <= 0 && (delete Vr[Wr.bmr], (0, CW.n)(mr.blocks, Wr))), xr.tmr(rr), rr.metadata[AW.l] = null, rr.metadata[AW.i] = !1
          }
        }, this.qmr = function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (rr.metadata[AW.l]) {
            if (rr.metadata[AW.i] === Wr) return;
            var or = rr.metadata[AW.l];
            or && or.entries && (Wr ? xr.Cmr(or, rr) : xr.removeEntry(or, rr)), rr.metadata[AW.i] = Wr
          } else {
            if (rr.metadata[AW.g] === Wr) return;
            var Vr = rr.metadata[AW.e] || mr.Amr;
            Wr ? Vr.push(rr) : (0, CW.n)(Vr, rr), rr.metadata[AW.g] = Wr
          }
        };
        var Rr = () => {},
          gr = Wr * rr.oE.WS.tn,
          Xr = (rr, Wr) => {
            rr.blocks.forEach((rr => {
              rr.Yor.Imr(Wr), rr.Tor.Imr(Wr), rr.fmr.forEach((rr => rr.Imr(Wr))), rr.blocks && Xr(rr, Wr)
            }))
          },
          nr = (rr, Wr) => {
            var or = new Zr.l(rr[0], rr[1], rr[2]),
              mr = new Zr.l(rr[0] + Wr, rr[1] + Wr, rr[2] + Wr);
            return new QW.d(or, mr, void 0, void 0, void 0, Rr)
          };
        xr = oo(or, mr, rr.oE, nr, ((rr, Wr) => {
          for (var or = 0; or < dr.length; or++) {
            var mr = dr[or];
            mr.isEnabled(!1) && (Vo(mr, Wr) && aW.f.prototype.push.call(rr, mr))
          }
        }))
      }
    }

    function Ro(rr) {
      const {
        holderPosition: Wr,
        holderRotation: or,
        E_: mr,
        fov: xr,
        near: Vr,
        far: Zr
      } = rr.model.S_, dr = rr.Pmr;
      dr.position.ior(Wr[0], Wr[1], Wr[2]), dr.rotation.ior(or[0], or[1], or[2]);
      const Rr = rr.camera;
      Rr.position.ior(mr[0], mr[1], mr[2]), Rr.fov = xr, Rr.minZ = Vr, Rr.maxZ = Zr
    }

    function go(rr) {
      const Wr = rr.pD(),
        or = Wr,
        mr = or._gl;
      if (!mr || or.Wk < 2 || Wr.K4 || mr.getParameter(mr.DEPTH_BITS) < 24) return !1;
      const xr = rr._renderingManager,
        Vr = xr.getRenderingGroup(-1),
        Zr = xr.getRenderingGroup(0),
        dr = zW.d.prototype.render;
      return Vr.render = function(rr, Wr, or, mr, xr, Vr, Rr, gr, Xr) {
        (rr || Zr._empty) && dr.call(this, rr, Wr, or, mr, xr, Vr, Rr, gr, Xr)
      }, Zr.render = function(rr, or, xr, Zr) {
        let Rr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          nr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Sr = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Er = arguments.length > 8 ? arguments[8] : void 0;
        rr ? dr.call(this, rr, or, xr, Zr, Rr, gr, nr, Sr, Er) : (Wr.setAlphaMode(Xr.e.ALPHA_DISABLE), dr.call(this, null, !1, !1, Zr, Rr, gr, nr, !1), Vr._empty || (mr.depthRange(1, 1), dr.call(Vr, null, or, xr, Zr, Rr, gr, nr, Sr, Er), mr.depthRange(0, 1)), dr.call(this, null, or, xr, Zr, !1, !1, !1, Sr, Er))
      }, !0
    }

    function Xo(rr, Wr) {
      return [Wr, LW.e].map(((Wr, or) => {
        const mr = new xr.d("light", Zr.l.FromArray(Wr), rr);
        return mr.diffuse = Vr.d.FromArray([1, 1, 1]), mr.specular = Vr.d.FromArray([1, 1, 1]), mr.intensity = LW.b[or], mr
      }))
    }
    class no extends Rr.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(rr) {
        var Wr;
        this.heldTexture = rr, this.particleTexture = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.mirror) && void 0 !== Wr ? Wr : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        rr && (this.particleTexture = null, (0, gr.t)(this.heldTexture), this.heldTexture = null), super.dispose(rr, Wr, or)
      }
    }

    function So(rr, Wr, or, mr) {
      return Wr && !Wr.failed ? Wr.E1(or, mr) : new no(or, mr, rr)
    }
    const Eo = new WeakMap;

    function Bo(rr, Wr, or) {
      var mr;
      let xr = null !== (mr = Eo.get(rr)) && void 0 !== mr ? mr : null;
      return !xr && rr.pD().Wk >= 2 && (xr = new gW(rr, (Wr => {
        console.error(`Particle programs failed in scene ${rr.uid}: ${Wr}`)
      })), Eo.set(rr, xr)), So(rr, xr, Wr, or)
    }
    const No = mr.c.Zero();
    const Uo = {
      xxr: function(rr, Wr) {
        return new nW(rr, Wr.oq, {
          preserveDrawingBuffer: Wr.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      oxr: function(rr, Wr) {
        ! function(rr, Wr, or) {
          const mr = new pW.e(rr.engine);
          rr.xx = mr, mr.detachControl(), mr.autoClear = !1, DW.b.MIN_RENDERINGGROUPS = -1;
          for (let Vr = DW.b.MIN_RENDERINGGROUPS; Vr <= 1; Vr++) mr.setRenderingOrder(Vr, zW.d.PainterSortCompare, zW.d.PainterSortCompare, zW.d.PainterSortCompare);
          mr.setRenderingAutoClearDepthStencil(0, !1), UW.d.Enabled = !1, rr.smr = new Zo(rr, Math.round(Wr.ymr)), rr.Pmr = new NW.b("camHolder", mr), rr.camera = new BW.c("camera", new Zr.l(0, 0, 0), mr), rr.camera.parent = rr.Pmr, Ro(rr), (0, LW.h)(rr, ((rr, Wr, or) => (0, KW.i)(Wr, or, rr.xx))), mr.clearColor = Vr.f.FromArray(Wr.clearColor), mr.ambientColor = Vr.d.FromArray(Wr.ambientColor);
          const xr = or(mr, Wr.Wxr);
          mr.onNewLightAddedObservable.add((rr => {
            xr.some((Wr => Wr === rr)) || console.error(`Light "${rr.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), mr.skipPointerMovePicking = !0
        }(rr, Wr, Xo), go(rr.xx)
      },
      imr: Ro,
      setBabylonFog: function(rr, Wr, or, mr) {
        const xr = rr.xx;
        xr.fogMode = 3, xr.fogStart = Wr, xr.fogEnd = or, xr.fogColor.set(mr[0], mr[1], mr[2])
      },
      Zxr: function(rr, Wr, or) {
        return rr.engine.Wk >= 2 && !rr.dxr && (rr.dxr = new gW(rr.xx, rr.Rxr)), So(rr.xx, rr.dxr, Wr, or)
      },
      Xxr: function(rr, Wr) {
        rr.xx.Gw.forEach((or => {
          if (or instanceof dW) return void or.Xmr(Wr, rr.oE.JB);
          const mr = or;
          if (mr.emitter.getConnectedParticleSystems)
            for (const rr of mr._particles) rr.position.set(rr.position.x - Wr[0], rr.position.y - Wr[1], rr.position.z - Wr[2]);
          else {
            if (!mr.worldOffset) throw new Error("Particle system has no world offset");
            mr.worldOffset.x = -rr.oE.JB[0], mr.worldOffset.y = -rr.oE.JB[1], mr.worldOffset.z = -rr.oE.JB[2]
          }
        }))
      },
      linesFromArrays: function(rr, Wr, or) {
        const mr = new dr.b(Wr, rr.xx, null, void 0, void 0, !1);
        return (0, KW.e)(Wr, or, rr.xx, mr), mr
      },
      Qmr: iW,
      gxr: function(rr, Wr) {
        return No.origin.f4(Wr.origin), No.direction.f4(Wr.direction), No.length = Wr.length, No.epsilon = Wr.epsilon, No.gxr(rr, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);