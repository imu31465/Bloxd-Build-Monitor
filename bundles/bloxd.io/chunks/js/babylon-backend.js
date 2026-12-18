export const id = 0;
export const ids = [0];
export const modules = {
  65756: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      addBabylonLights: () => sN,
      createSceneParticleSystem: () => LN,
      default: () => hN
    });
    var Me = Ne(65761),
      qe = (Ne(43104), Ne(45435), Ne(43577), Ne(65765)),
      ye = Ne(43520),
      Ye = Ne(43529),
      te = Ne(65770),
      le = Ne(65773),
      se = Ne(44775),
      Qe = (Ne(45446), Ne(65796)),
      xe = Ne(65783),
      Re = Ne(44689);
    const Le = new Map([
      [0, Re.b.ALPHA_ONEONE],
      [1, Re.b.ALPHA_COMBINE],
      [2, Re.b.ALPHA_ADD],
      [3, Re.b.ALPHA_MULTIPLY],
      [-1, Re.b.ALPHA_SUBTRACT]
    ]);

    function me(ee) {
      var Pe;
      return null !== (Pe = Le.get(ee)) && void 0 !== Pe ? Pe : ee
    }
    const he = [3, 2],
      ue = new Map;

    function He(ee) {
      if (4 === ee) return he;
      let Pe = ue.get(ee);
      return Pe || (Pe = [ee], ue.set(ee, Pe)), Pe
    }
    var Xe = Ne(42965);
    const de = 16,
      Ve = 256,
      Fe = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Se = 256,
      Ze = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        Hu: 156,
        remap: 220
      },
      je = [Ze.colorCount, Ze.velocityCount, Ze.remapCount, Ze.ramp],
      Ke = "gpuParticles",
      ze = "gpuParticlesSummed",
      We = Ze,
      ke = ee => ee / 4,
      De = (ee, Pe, Ne, Me) => Array.from({
        length: Pe
      }, ((qe, ye) => `(${((ee,Pe,Ne)=>0===Pe?`${ee} < 1`:Pe===Ne-1?`${ee} >= ${Pe}`:`${ee} == ${Pe}`)(ee,ye,Pe)} ? ${Ne(ye)} : ${Me})`)).join("\n\t\t+ "),
      Je = (ee, Pe, Ne) => `vec4 ${ee}(int i) {\n\treturn ${De("i",Ne,(ee=>`gpuParticleSystem[${Pe+ee}]`),"vec4(0.0)")};\n}\n`,
      ve = `\n${Je("colorPositionsAt",ke(We.colorPositions),4)}\n${Je("color1At",ke(We.color1),de)}\n${Je("color2At",ke(We.color2),de)}\n${Je("velocityAt",ke(We.Hu),de)}\n${Je("remapStopAt",ke(We.remap),de)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${De("j",4,(ee=>`v[${ee}]`),"0.0")};\n}\n`,
      pe = (ee, Pe, Ne, Me) => ee ? `${Ne}(${Me})` : `gpuParticleSystem[${Pe} + ${Me}]`,
      Ae = ee => `gpuParticleSystem[${ee>>2}].${"xyzw"[3&ee]}`,
      ne = ee => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${ke(We.colorPositions)}\n#define COLOR1 ${ke(We.color1)}\n#define COLOR2 ${ke(We.color2)}\n#define VELOCITY ${ke(We.Hu)}\n#define REMAP ${ke(We.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Ae(We.gravity)}, ${Ae(We.gravity+1)}, ${Ae(We.gravity+2)}); }\nint colorCount() { return int(${Ae(We.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${ke(We.colorDead)}]; }\nint velocityCount() { return int(${Ae(We.velocityCount)}); }\nint remapCount() { return int(${Ae(We.remapCount)}); }\n${ee?ve:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ee?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${pe(ee,"COLOR1","color1At","i")}, ${pe(ee,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${pe(ee,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${pe(ee,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${pe(ee,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${pe(ee,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${pe(ee,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${pe(ee,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${pe(ee,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Ue = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Xe.e.ShadersStore[`${Ke}VertexShader`] = ne(!1), Xe.e.ShadersStore[`${Ke}PixelShader`] = Ue, Xe.e.ShadersStore[`${ze}VertexShader`] = ne(!0), Xe.e.ShadersStore[`${ze}PixelShader`] = Ue;
    const we = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Ee = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Te = Ne(43127);
    class oe {
      constructor(ee) {
        this.capacity = ee, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Pe = Math.max(1, ee);
        this.records = new Float32Array(16 * Pe), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Pe).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ee) {
        const Pe = this.capacity;
        for (let Ne = 0; Ne < Pe; Ne++) {
          const Ne = this.cursor;
          if (this.cursor = Ne + 1 === Pe ? 0 : Ne + 1, this.deaths[Ne] <= ee) return Ne
        }
        return -1
      }
      written(ee, Pe) {
        this.deaths[ee] = Pe, ee >= this.highWater && (this.highWater = ee + 1), this.uploadFrom < 0 ? (this.uploadFrom = ee, this.uploadTo = ee + 1) : ee >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ee + 1) : this.wrapTo = Math.max(this.wrapTo, ee + 1)
      }
      shiftTimes(ee) {
        const Pe = this.records,
          Ne = 16 * this.highWater;
        for (let Me = Fe.time; Me < Ne; Me += 16) Pe[Me] -= ee;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ee) {
        this.uploadFrom >= 0 && (ee(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ee(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ee) {
        let Pe = 0;
        for (let Ne = 0; Ne < this.highWater; Ne++) this.deaths[Ne] > ee && Pe++;
        return Pe
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var ge = Ne(65780),
      Ge = Ne(65788);
    class re {
      constructor() {
        this.particleEmitterType = new Ge.c, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Ye.k.Zero(), this.worldOffset = new Ye.k(0, 0, 0), this.color1 = new ye.g(1, 1, 1, 1), this.color2 = new ye.g(1, 1, 1, 1), this.colorDead = new ye.g(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ee;
        return null !== (ee = Be(this).direction1) && void 0 !== ee ? ee : Ye.k.Zero()
      }
      set direction1(ee) {
        const Pe = Be(this);
        Pe.direction1 && (Pe.direction1 = ee)
      }
      get direction2() {
        var ee;
        return null !== (ee = Be(this).direction2) && void 0 !== ee ? ee : Ye.k.Zero()
      }
      set direction2(ee) {
        const Pe = Be(this);
        Pe.direction2 && (Pe.direction2 = ee)
      }
      get minEmitBox() {
        var ee;
        return null !== (ee = Be(this).minEmitBox) && void 0 !== ee ? ee : Ye.k.Zero()
      }
      set minEmitBox(ee) {
        const Pe = Be(this);
        Pe.minEmitBox && (Pe.minEmitBox = ee)
      }
      get maxEmitBox() {
        var ee;
        return null !== (ee = Be(this).maxEmitBox) && void 0 !== ee ? ee : Ye.k.Zero()
      }
      set maxEmitBox(ee) {
        const Pe = Be(this);
        Pe.maxEmitBox && (Pe.maxEmitBox = ee)
      }
      createBoxEmitter(ee, Pe, Ne, Me) {
        const qe = new Ge.c;
        return this.particleEmitterType = qe, qe.direction1 = ee, qe.direction2 = Pe, qe.minEmitBox = Ne, qe.maxEmitBox = Me, qe
      }
      addColorGradient(ee, Pe, Ne) {
        return this.colorGradients ??= [], this.colorGradients.push(new ge.c(ee, Pe, Ne)), this.colorGradients.sort(Ce), this
      }
      removeColorGradient(ee) {
        return fe(this.colorGradients, ee), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ee, Pe, Ne) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new ge.i(ee, Pe, Ne)), this.velocityGradients.sort(Ce), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ee, Pe, Ne) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new ge.i(ee, Pe, Ne)), this.colorRemapGradients.sort(Ce), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ee, Pe) {
        return this.rampGradients ??= [], this.rampGradients.push(new ge.e(ee, Pe)), this.rampGradients.sort(Ce), this
      }
      removeRampGradient(ee) {
        return fe(this.rampGradients, ee), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Be(ee) {
      return ee.particleEmitterType
    }

    function Ce(ee, Pe) {
      return ee.gradient < Pe.gradient ? -1 : ee.gradient > Pe.gradient ? 1 : 0
    }

    function fe(ee, Pe) {
      const Ne = ee ? ee.findIndex((ee => ee.gradient === Pe)) : -1;
      Ne >= 0 && ee.splice(Ne, 1)
    }
    class Ie extends re {
      constructor(ee, Pe, Ne) {
        super(), this.name = ee, this.host = Ne, this.onDispose = ie, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Ye.k.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.DL = !1, this.emitterMatrix = new Ye.d, this.inverseEmitterMatrix = new Ye.d, this.spawned = {
          position: new Ye.k,
          direction: new Ye.k
        }, this.ring = new oe(Pe)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ee) {
        var Pe;
        null === (Pe = this.emitterDisposed) || void 0 === Pe || Pe.remove(), this.emitterDisposed = null, this.emitterValue = ee, ee && Oe(ee) && (this.emitterDisposed = ee.K8.add((() => {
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
        return !this.DL && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ee;
        let Pe = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.DL || (this.DL = !0, null === (ee = this.emitterDisposed) || void 0 === ee || ee.remove(), this.emitterDisposed = null, Pe && ((0, se.s)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ee) {
        const Pe = this.emitter;
        return !!Pe && !(Oe(Pe) && !Pe.isEnabled()) && this.animate(ee)
      }
      animate(ee) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Pe = this.updateSpeed * ee;
        let Ne;
        return this.manualEmitCount > -1 ? (Ne = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (Ne = this.emitRate * Pe | 0, this.newPartsExcess += this.emitRate * Pe - Ne), this.newPartsExcess > 1 && (Ne += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (Ne = 0), this.alive = this.liveUntil > this.time, this.time += Pe, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), Ne > 0 && this.spawn(Ne), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.DL && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ee;
        return this.started = !1, null === (ee = this.onAnimationEnd) || void 0 === ee || ee.call(this), !!this.DL || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ee, Pe) {
        ee[Pe] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ee[Pe + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ee[Pe + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      aNe(ee, Pe) {
        this.emitterValue && Oe(this.emitterValue) ? (this.shift[0] -= ee[0], this.shift[1] -= ee[1], this.shift[2] -= ee[2]) : this.worldOffset.set(-Pe[0], -Pe[1], -Pe[2])
      }
      spawn(ee) {
        var Pe, Ne;
        const Me = this.emitterValue,
          qe = Oe(Me) ? Me.getWorldMatrix() : Ye.d.TranslationToRef(Me.x, Me.y, Me.z, this.emitterMatrix);
        qe.invertToRef(this.inverseEmitterMatrix);
        const {
          position: ye,
          direction: te
        } = this.spawned, le = this.spawned, se = this.ring, Qe = this.liveUntil <= this.time;
        Qe && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, se.restart());
        const {
          records: xe,
          recordBits: Re
        } = se, Le = Fe, me = null === (Pe = this.getColorGradients()) || void 0 === Pe ? void 0 : Pe[0], he = me ? me.color1 : this.color1, ue = me ? null !== (Ne = me.color2) && void 0 !== Ne ? Ne : me.color1 : this.color2;
        for (let Ye = 0; Ye < ee; Ye++) {
          const ee = se.freeSlot(this.time);
          if (ee < 0) break;
          const Pe = (0, Te.l)(this.minLifeTime, this.maxLifeTime),
            Ne = (0, Te.l)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(qe, ye, le, !1), this.particleEmitterType.startDirectionFunction(qe, te, le, !1, this.inverseEmitterMatrix), 0 === Ne ? te.set(0, 0, 0) : te.scaleInPlace(Ne);
          const Me = (0, Te.l)(this.minSize, this.maxSize);
          Qe && 0 === Ye && (this.anchor[0] = ye.x, this.anchor[1] = ye.y, this.anchor[2] = ye.z);
          const me = 16 * ee;
          xe[me + Le.position] = ye.x - this.anchor[0] - this.shift[0], xe[me + Le.position + 1] = ye.y - this.anchor[1] - this.shift[1], xe[me + Le.position + 2] = ye.z - this.anchor[2] - this.shift[2], xe[me + Le.time] = this.time - this.epoch, xe[me + Le.direction] = te.x, xe[me + Le.direction + 1] = te.y, xe[me + Le.direction + 2] = te.z, xe[me + Le.lifeTime] = Pe, xe[me + Le.size] = Me, Re[me + Le.seed] = 4294967296 * Math.random() >>> 0;
          const He = Math.random();
          xe[me + Le.colour] = he.r + (ue.r - he.r) * He, xe[me + Le.colour + 1] = he.g + (ue.g - he.g) * He, xe[me + Le.colour + 2] = he.b + (ue.b - he.b) * He, xe[me + Le.colour + 3] = he.a + (ue.a - he.a) * He;
          const Xe = this.time + Pe;
          Xe > this.liveUntil && (this.liveUntil = Xe), se.written(ee, Xe)
        }
      }
    }

    function ie() {}

    function Oe(ee) {
      return void 0 !== ee.position
    }

    function ce(ee, Pe, Ne, Me) {
      const qe = Ze;
      Pe.fill(0), ee.gravity.toArray(Pe, qe.gravity), ee.colorDead.toArray(Pe, qe.colorDead), Ne[qe.ramp] = ee.useRampGradients ? 1 : 0;
      const ye = ee.getColorGradients(),
        Ye = NP(ee, ye, "colour", Me);
      Ne[qe.colorCount] = Ye;
      for (let Re = 0; Re < Ye; Re++) {
        var te;
        const ee = ye[MP(ye, Re)];
        Pe[qe.colorPositions + Re] = ee.gradient, ee.color1.toArray(Pe, qe.color1 + 4 * Re), (null !== (te = ee.color2) && void 0 !== te ? te : ee.color1).toArray(Pe, qe.color2 + 4 * Re)
      }
      const le = ee.getVelocityGradients(),
        se = NP(ee, le, "Hu", Me);
      Ne[qe.velocityCount] = se;
      for (let Re = 0; Re < se; Re++) YP(Pe, qe.Hu + 4 * Re, le[MP(le, Re)]);
      const Qe = ee.useRampGradients ? ee.getColorRemapGradients() : null,
        xe = NP(ee, Qe, "colour remap", Me);
      Ne[qe.remapCount] = xe;
      for (let Re = 0; Re < xe; Re++) YP(Pe, qe.remap + 4 * Re, Qe[MP(Qe, Re)])
    }
    const ae = [];

    function be(ee, Pe) {
      return eP(ee, ae), !yP(ae, Pe.key) && (Pe.key.length = 0, Pe.key.push(...ae), Pe.key.length > 0 && function(ee, Pe) {
        for (let Ne = 0; Ne < Ve; Ne++) ge.l.GetCurrentGradient(Ne / Ve, ee, ((ee, Pe, Ne) => {
          ye.d.LerpToRef(ee.color, Pe.color, Ne, PP)
        })), Pe[4 * Ne] = 255 * PP.r, Pe[4 * Ne + 1] = 255 * PP.g, Pe[4 * Ne + 2] = 255 * PP.b, Pe[4 * Ne + 3] = 255
      }(ee.getRampGradients(), Pe.texels), !0)
    }

    function eP(ee, Pe) {
      Pe.length = 0;
      const Ne = ee.useRampGradients ? ee.getRampGradients() : null;
      if (null !== Ne && void 0 !== Ne && Ne.length) {
        Pe.push(Ne.length);
        for (const ee of Ne) Pe.push(ee.gradient, ee.color.r, ee.color.g, ee.color.b)
      }
    }
    const PP = new ye.d;

    function NP(ee, Pe, Ne, Me) {
      return Pe ? Pe.length > de ? (Me(`particleStops:${Ne}`, `GPU particles use the first 2 and last 14 of more than 16 ${Ne} gradient stops (${ee.name})`), de) : Pe.length : 0
    }

    function MP(ee, Pe) {
      return Pe < 2 || ee.length <= de ? Pe : ee.length - de + Pe
    }
    const qP = new Float32Array(284);
    new Uint32Array(qP.buffer);

    function yP(ee, Pe) {
      if (ee.length !== Pe.length) return !1;
      for (let Ne = 0; Ne < ee.length; Ne++)
        if (ee[Ne] !== Pe[Ne]) return !1;
      return !0
    }

    function YP(ee, Pe, Ne) {
      var Me;
      ee[Pe] = Ne.gradient, ee[Pe + 1] = Ne.factor1, ee[Pe + 2] = null !== (Me = Ne.factor2) && void 0 !== Me ? Me : Ne.factor1
    }
    class tP extends Ie {
      constructor(ee, Pe, Ne, Me) {
        super(ee, Pe, Ne), this.renderer = Ne, this.AN = Me, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ee, Pe) => {
          const {
            engine: Ne
          } = this, Me = Ne._gl;
          Ne._bindTextureDirectly(Me.TEXTURE_2D, this.records, !0), Ne._unpackFlipY(!1);
          const qe = this.ring.recordBits;
          for (let ye = ee; ye < Pe;) {
            const ee = Math.floor(ye / Se),
              Ne = Math.min(Pe, (ee + 1) * Se);
            Me.texSubImage2D(Me.TEXTURE_2D, 0, ye % Se * 4, ee, 4 * (Ne - ye), 1, Me.RGBA_INTEGER, Me.UNSIGNED_INT, qe, 16 * ye), ye = Ne
          }
          Ne._bindTextureDirectly(Me.TEXTURE_2D, null)
        }, this.id = ee;
        const qe = Me.IH();
        this.engine = qe;
        const ye = Math.max(1, Pe),
          Ye = Math.min(ye, Se);
        this.records = qe.createRawTexture(null, 4 * Ye, Math.ceil(ye / Ye), Qe.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Qe.d.TEXTURE_NEAREST_SAMPLINGMODE, null, Qe.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.AN.getAnimationRatio() || 1;
        const Pe = this.AN.getFrameId();
        if (Pe === this.animatedFrame) return !1;
        const Ne = super.animate(ee);
        return Ne && (this.animatedFrame = Pe, this.ring.takeUploads(this.uploadSlots)), Ne
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ee) {
        ce(this, this.uniforms, this.uniformBits, ee);
        for (const Ne of je) this.uniforms[Ne] = this.uniformBits[Ne];
        var Pe;
        be(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Pe = this.ramp) || void 0 === Pe || Pe.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = xe.d.CreateRGBATexture(this.rampTexels.texels, Ve, 1, this.AN, !1, !1, Qe.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ee;
        this.records.dispose(), null === (ee = this.ramp) || void 0 === ee || ee.dispose(), this.ramp = null
      }
    }
    const lP = "the context was lost before the programs linked";
    class sP {
      constructor(ee, Pe) {
        this.AN = ee, this.reportFailure = Pe, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Ke, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Pe = new Set;
          return (Ne, Me) => {
            Pe.has(Ne) || (Pe.add(Ne), console.warn(ee + Me))
          }
        }(), this.engine = ee.IH(), this.whiteRamp = xe.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ee, !1, !1, Qe.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const Ne = this.linkPair(Ke),
          Me = null !== Ne && Ne !== lP ? this.linkPair(ze) : Ne;
        null === Me && null !== Ne ? (console.warn(`GPU particles link their fallback here: ${Ne}`), this.reportFailure(Ne, !0)) : null !== Me && this.fail(Me === lP ? lP : null !== Ne && void 0 !== Ne ? Ne : Me)
      }
      JC(ee, Pe) {
        const Ne = Se * this.engine.getCaps().maxTextureSize;
        Pe > Ne && this.warnOnce(`capacity:${ee}`, `particle system ${ee} holds ${Ne} particles, not ${Pe}: its records texture's limit`);
        const Me = new tP(ee, Math.min(Pe, Ne), this, this.AN);
        return this.AN.addParticleSystem(Me), Me
      }
      canDraw(ee) {
        var Pe, Ne;
        if (this.failed || null === (Pe = ee.texture) || void 0 === Pe || null === (Ne = Pe.mirror) || void 0 === Ne || !Ne.isReady()) return !1;
        for (const Me of He(ee.blendMode))
          if (!this.effectFor(Me).isReady()) return !1;
        return !0
      }
      disposeStopped(ee) {
        this.AN._toBeDisposed.push(ee)
      }
      remove(ee) {
        this.AN.removeParticleSystem(ee), ee.releaseGl()
      }
      render(ee) {
        var Pe;
        if (!ee.isReady() || !ee.hasLiveParticles()) return 0;
        const {
          engine: Ne,
          AN: Me,
          frame: qe
        } = this;
        ee.prepareDraw(this.warnOnce), ee.drawOffset(qe, 0), qe[3] = ee.drawTime();
        const ye = ee.ring.drawStart(),
          Ye = ee.ring.drawCount(),
          te = null !== (Pe = ee.ramp) && void 0 !== Pe ? Pe : this.whiteRamp;
        Ne.setState(!1);
        for (const le of He(ee.blendMode)) {
          const Pe = this.effectFor(le);
          Ne.enableEffect(Pe), Pe.setTexture("gpuParticleTexture", ee.texture.mirror), Pe.setTexture("gpuParticleRampTexture", te), Pe._bindTexture("gpuParticleRecords", ee.records), Pe.setMatrix("gpuParticleView", Me.getViewMatrix()), Pe.setMatrix("gpuParticleProjection", Me.getProjectionMatrix()), Pe.setFloatArray4("gpuParticleSystem", ee.uniforms), Pe.setFloat4("gpuParticleFrame", qe[0], qe[1], qe[2], qe[3]), Pe.setFloat2("gpuParticleRange", ye, Ye), Pe.setFloat("gpuParticleRamp", ee.uniforms[Ze.ramp]), Ne.bindBuffers(this.vertexBuffers, null, Pe), Ne.setAlphaMode(me(le)), Ne.drawArraysType(Qe.d.MATERIAL_TriangleStripDrawMode, 0, 4, Ye), Pe._bindTexture("gpuParticleRecords", null)
        }
        return Ne.setAlphaMode(Qe.d.ALPHA_DISABLE), Ye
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
        const Pe = ee.getPipelineContext(),
          Ne = this.gl();
        Ne && null === this.pairFailure && (!Pe || Pe.isParallelCompiled && !Pe.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Pe.isParallelCompiled && Pe.program && (Ne.getProgramParameter(Pe.program, Ne.LINK_STATUS) || this.programFailed(function(ee, Pe, Ne) {
          if (ee.isContextLost()) return lP;
          for (const [Me, qe] of [
              ["VERTEX SHADER", Pe.vertexShader],
              ["FRAGMENT SHADER", Pe.fragmentShader]
            ]) {
            const Pe = qe && !ee.getShaderParameter(qe, ee.COMPILE_STATUS) ? ee.getShaderInfoLog(qe) : null;
            if (Pe) return `${Me} ${Pe}`
          }
          return ee.getProgramInfoLog(Ne) || "a program did not link"
        }(Ne, Pe, Pe.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ee) {
        return 3 === ee ? this.multiplyEffect : this.effect
      }
      createEffect(ee, Pe) {
        return this.engine.createEffect(ee, [], we, Ee, Pe, void 0, void 0, ((Pe, Ne) => {
          var Me;
          ee === this.shader && this.programFailed(null !== (Me = this.gl()) && void 0 !== Me && Me.isContextLost() ? lP : function(ee) {
            const Pe = ee.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Pe) ? "a program failed, its log not in this browser's stack" : Pe.replace(/^Error: /, "")
          }(Ne))
        }))
      }
      programFailed(ee) {
        this.linkingPair ? this.pairFailure ??= ee : this.fail(ee)
      }
      fail(ee) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ee}`), this.reportFailure(ee, !1);
          for (const ee of this.AN.jW.slice()) ee instanceof tP && ee.disposeOnStop && ee.dispose()
        }
      }
    }
    var QP = Ne(42924);
    class xP extends QP.c {
      createEffect() {
        const ee = super.createEffect(...arguments);
        return LP(ee), RP.has(ee) || (RP.add(ee), ee.onCompileObservable.add((() => {
          LP(ee)
        }))), ee
      }
    }
    const RP = new WeakSet;

    function LP(ee) {
      ee._vertexSourceCodeBeforeMigration = "", ee._fragmentSourceCodeBeforeMigration = ""
    }
    var mP = Ne(43358),
      hP = Ne(44614),
      uP = Ne(43079),
      HP = Ne(43307),
      XP = Ne(43304),
      dP = Ne(43232),
      VP = Ne(45492),
      FP = Ne(44920),
      SP = Ne(65799),
      ZP = Ne(65808),
      jP = Ne(65817),
      KP = Ne(43258),
      zP = Ne(44879),
      WP = Ne(44875),
      kP = Ne(43451);
    new Uint8Array(0), new Uint8Array(0);
    const DP = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function JP(ee) {
      if (ee.visibility < 1 || !ee.isVisible || !ee.isEnabled() || ee.metadata[DP] || !ee.isReady()) return !0;
      const Pe = ee.FW;
      if (!Pe || 0 === Pe.length) return !0;
      for (let Ne = 0; Ne < Pe.length; Ne++) {
        const Me = Pe[Ne],
          qe = Me.YMe();
        if (!qe || !qe.isReadyForSubMesh(ee, Me, !1)) return !0
      }
      return !1
    }
    class vP {
      constructor(ee, Pe) {
        this.QL = ee, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Pe.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      bx(ee) {
        var Pe;
        const Ne = this.armed;
        if (this.armed = !1, this.vis = null, !Ne) return !1;
        this.culled = 0;
        const {
          QL: Me
        } = this, qe = null === (Pe = Me.iW) || void 0 === Pe ? void 0 : Pe.visibility;
        if (!qe || !ee || Me.yR.Vk) return !1;
        if (!(Me.xR.lMe[0] >= 4)) return !1;
        const ye = ee.getProjectionMatrix().m;
        if (0 !== ye[15]) return !1;
        const Ye = Me.Gm,
          te = ee.globalPosition,
          le = this.eye;
        return le[0] = te.x + Ye[0], le[1] = te.y + Ye[1], le[2] = te.z + Ye[2], !!qe.eyeClear(le[0], le[1], le[2], ee.minZ, ye, Me.xR) && (this.vis = qe, this.passable.clear(), this.count = 0, !0)
      }
      see(ee, Pe) {
        const Ne = this.count++;
        if (Ne === this.cellSlots.length) {
          const ee = new Int32Array(2 * Ne);
          ee.set(this.cellSlots), this.cellSlots = ee
        }
        this.cellSlots[Ne] = Pe, this.meshes[Ne] = ee
      }
      seeThrough(ee) {
        this.passable.add(ee)
      }
      finish(ee, Pe) {
        const {
          vis: Ne,
          eye: Me,
          meshes: qe,
          count: ye,
          cellSlots: Ye
        } = this, {
          xR: te
        } = this.QL, [le, se] = te.lMe, Qe = null !== Ne && Ne.update(Me[0], Me[1], Me[2], te.Ox, le, se, this.passable);
        let xe = 0;
        for (let Re = 0; Re < ye; Re++) {
          const Me = qe[Re];
          if (Qe) {
            const ee = 3 * Ye[Re];
            if (ee >= 0 && !Ne.isDrawn(Pe[ee], Pe[ee + 1], Pe[ee + 2])) {
              xe++;
              continue
            }
          }
          KP.d.prototype.push.call(ee, Me)
        }
        qe.fill(null, 0, ye), this.count = 0, this.vis = null, this.culled = xe
      }
    }
    const pP = [0, 2, 4, 1, 3, 5, 0, 2],
      AP = [1, 0, 3, 2, 5, 4];
    for (let uN = 6; uN < pP.length; uN++)
      if (pP[uN] !== pP[uN - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const nP = pP.length + 1;
    (() => {
      const ee = [];
      for (let Pe = 0; Pe < 6; Pe++) ee[pP[Pe]] = Pe
    })();

    function UP(ee, Pe) {
      return .0625 + .015625 * ee * ee / Pe
    }

    function wP(ee, Pe, Ne, Me, qe) {
      const ye = nP;
      return function(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se) {
        return (Ye <= ee - se ? 0 : 1) | (Ye >= Pe + se ? 0 : 2) | (te <= Ne - se ? 0 : 4) | (te >= Me + se ? 0 : 8) | (le <= qe - se ? 0 : 16) | (le >= ye + se ? 0 : 32)
      }(ee[ye], ee[ye + 1], ee[ye + 2], ee[ye + 3], ee[ye + 4], ee[ye + 5], Pe, Ne, Me, qe)
    }(() => {
      const ee = [];
      for (let Pe = 0; Pe < pP.length; Pe++) {
        let Ne = 0;
        for (let Me = Pe + 1; Me <= pP.length; Me++) {
          const qe = 1 << pP[Me - 1];
          if (Ne & qe) break;
          Ne |= qe, ee.push({
            start: Pe,
            end: Me,
            Ae: Ne
          })
        }
      }
    })();
    let EP = 0;

    function TP(ee, Pe, Ne) {
      let Me = -1,
        qe = 0;
      for (let ye = 0; ye < 6; ye++) {
        const Ne = ee[ye],
          Ye = ee[ye + 1];
        Ye > Ne && Pe & 1 << AP[ye] && (Me < 0 && (Me = Ne), qe = Ye)
      }
      return Me < 0 ? (Ne[0] = 0, Ne[1] = 0, 0) : (Ne[0] = Me, Ne[1] = qe - Me, qe - Me)
    }
    class oP {
      constructor(ee, Pe) {
        this.ix = ee, this.engine = Pe, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ee, Pe) {
        if (!Pe) return;
        const Ne = Pe.getProjectionMatrix().m,
          Me = 0 === EP && 0 === Ne[15],
          qe = Pe.globalPosition,
          {
            engine: ye
          } = this,
          Ye = Me ? function(ee, Pe, Ne) {
            return Math.min(Math.abs(ee[0] * Pe), Math.abs(ee[5] * Ne)) / 2
          }(Ne, ye.getRenderWidth(), ye.getRenderHeight()) : 0;
        qe.x === this.eyeX && qe.y === this.eyeY && qe.z === this.eyeZ && Ye === this.focalPx && Me === this.culling || (this.epoch++, this.eyeX = qe.x, this.eyeY = qe.y, this.eyeZ = qe.z, this.focalPx = Ye, this.culling = Me);
        const {
          epoch: te,
          range: le
        } = this, se = this.ix / 2, Qe = se * Math.sqrt(3), xe = ee.data, Re = ee.length;
        let Le = 0;
        for (let he = 0; he < Re; he++) {
          const ee = xe[he],
            Pe = ee._noaFaceGroups;
          if (Pe && (ee._noaFaceEpoch !== te || ee._noaFaceMaterial !== ee.material)) {
            ee._noaFaceEpoch = te, ee._noaFaceMaterial = ee.material;
            const Ne = ee.FW,
              ye = Ne && 1 === Ne.length ? Ne[0] : null;
            let xe = -1;
            if (Me && ye && ((me = ee.material) && me.backFaceCulling && (0 === me.transparencyMode || 1 === me.transparencyMode))) {
              const Ne = ee.position,
                Me = qe.x - Ne.x,
                ye = qe.y - Ne.y,
                te = qe.z - Ne.z,
                le = Me - se,
                Re = ye - se,
                Le = te - se;
              xe = wP(Pe, Me, ye, te, UP(Math.sqrt(le * le + Re * Re + Le * Le) + Qe, Ye))
            }
            if (ye && xe !== ee._noaFaceMask) {
              ee._noaFaceMask = xe;
              let Ne = 0,
                Me = Pe[6]; - 1 !== xe && (Me = TP(Pe, xe, le), Ne = le[0]), ee._noaFaceCount = Me, ye.indexStart = 6 * Ne, ye.indexCount = 6 * Me, ye.setBoundingInfo(ee.o4())
            }
          }
          Pe && 0 === ee._noaFaceCount || (xe[Le++] = ee)
        }
        var me;
        ee.length = Le
      }
    }
    var gP = Ne(44893),
      GP = Ne(43433),
      rP = Ne(65820),
      BP = Ne(43435),
      CP = Ne(43372);
    let fP = 1;
    const IP = new WeakSet;

    function iP() {
      return fP
    }

    function OP() {
      fP = fP >= 1073741823 ? 1 : fP + 1
    }

    function cP(ee) {
      const Pe = ee.metadata;
      if (!Pe || !0 !== Pe[WP.g]) return;
      const Ne = Pe[WP.h],
        Me = null === Ne || void 0 === Ne ? void 0 : Ne._noaStamps;
      if (!Ne || !Me) return;
      const qe = Ne.entries.indexOf(ee);
      qe >= 0 && (Me[qe] = 0)
    }

    function aP(ee) {
      const Pe = ee.FW;
      for (let Ne = 0; Ne < Pe.length; Ne++) {
        const ee = Pe[Ne].YMe();
        if (ee && !ee.isFrozen) return !1
      }
      for (let Ne = 0; Ne < Pe.length; Ne++) {
        const ee = Pe[Ne].YMe();
        ee && IP.add(ee)
      }
      return !0
    }
    let bP = !1;
    const eN = new WeakSet;

    function PN(ee, Pe) {
      const Ne = ee[Pe];
      if ("function" !== typeof Ne) throw new Error(`terrainDrawState: Babylon has no ${Pe} to hook`);
      return Ne
    }

    function NN(ee, Pe, Ne, Me, qe) {
      const ye = Ne.xR.Ox,
        Ye = new Map;
      let te = 0;
      const le = new vP(Ne, ee),
        se = new oP(ye, ee.IH());
      ! function(ee) {
        if (eN.has(ee) || (eN.add(ee), ee.onContextLostObservable.add(OP), ee.fNe.add(OP)), bP) return;
        bP = !0;
        const Pe = rP.e.prototype,
          Ne = PN(Pe, "_markSubMeshesAsDirty");
        Object.assign(Pe, {
          _markSubMeshesAsDirty(ee) {
            Ne.call(this, ee), cP(this)
          }
        });
        const Me = PN(CP.b.prototype, "_syncParentEnabledState");
        Object.assign(CP.b.prototype, {
          _syncParentEnabledState() {
            Me.call(this), cP(this)
          }
        });
        const qe = PN(BP.c.prototype, "resetDrawCache");
        BP.c.prototype.resetDrawCache = function(ee, Pe) {
          qe.call(this, ee, Pe), cP(this.getMesh())
        };
        const ye = GP.d.prototype,
          Ye = PN(ye, "markDirty");
        ye.markDirty = function(ee) {
          Ye.call(this, ee), IP.has(this) && OP()
        };
        const te = PN(ye, "_markAllSubMeshesAsDirty");
        Object.assign(ye, {
          _markAllSubMeshesAsDirty(ee) {
            te.call(this, ee), IP.has(this) && OP()
          }
        })
      }(ee.IH());
      let Qe = new Float64Array(384),
        xe = new Int32Array(64),
        Re = new Uint8Array(64),
        Le = new Float64Array(64),
        me = new Int32Array(192),
        he = 0;
      const ue = [],
        He = new Float64Array(24),
        Xe = () => {
          const ee = ue.pop();
          return void 0 !== ee ? (xe[ee] = 0, ee) : (he === xe.length && (Qe = MN(Qe, new Float64Array(2 * Qe.length)), xe = MN(xe, new Int32Array(2 * xe.length)), Re = MN(Re, new Uint8Array(2 * Re.length)), Le = MN(Le, new Float64Array(2 * Le.length)), me = MN(me, new Int32Array(2 * me.length))), he++)
        },
        de = ee => {
          const Pe = 6 * ee._noaSlot,
            Ne = ee.uMe[0],
            Me = ee.uMe[1];
          Qe[Pe] = Ne.x, Qe[Pe + 1] = Ne.y, Qe[Pe + 2] = Ne.z, Qe[Pe + 3] = Me.x, Qe[Pe + 4] = Me.y, Qe[Pe + 5] = Me.z
        },
        Ve = (ee, Pe, Ne) => {
          if (!Ne) return le.see(ee, -1), !1;
          const Me = JP(ee);
          return Me && le.seeThrough(Le[Pe]), le.see(ee, Pe), !Me
        };
      let Fe = -1;
      return ee.getActiveMeshCandidates = () => {
        const Ne = ee.frustumPlanes,
          Me = Pe._selectionContent;
        Me.reset(), (Ne => {
          const Me = ee.frustumPlanes;
          te = te + 1 | 0 || 1;
          const qe = Pe.blocks,
            ye = le.bx(ee.activeCamera),
            Ye = ye && !0;
          if (Ye) {
            const Pe = ee.IH().currentRenderPassId;
            Pe !== Fe && (Fe = Pe, OP())
          }
          const se = iP(),
            Le = Ye && !1;
          qe.length > 0 && function(ee, Pe) {
            for (let Ne = 0; Ne < 6; Ne++) {
              const Me = ee[Ne],
                qe = Me.normal;
              Pe[4 * Ne] = qe.x, Pe[4 * Ne + 1] = qe.y, Pe[4 * Ne + 2] = qe.z, Pe[4 * Ne + 3] = Me.d
            }
          }(Me, He);
          const he = Qe,
            ue = xe,
            Xe = Re;
          for (let ee = 0; ee < qe.length; ee++) {
            const Pe = qe[ee];
            if (!kP.c.IsInFrustum(Pe.uMe, Me)) continue;
            const Qe = Pe.entries;
            {
              const ee = Pe._noaSlots,
                Me = Pe._noaStamps,
                qe = Pe._noaTerrain;
              for (let Pe = 0; Pe < Qe.length; Pe++) {
                const xe = ee[Pe];
                if (ue[xe] !== te && (ue[xe] = te, Xe[xe] = qN(he, 6 * xe, He) ? 1 : 0), 0 === Xe[xe]) continue;
                const Re = Qe[Pe];
                if (Ye && Me[Pe] === se) Le && 1 === qe[Pe] && JP(Re) && 0, le.see(Re, 1 === qe[Pe] ? xe : -1);
                else if (Ye) {
                  Me[Pe] = se;
                  const ee = !0 === Re.metadata[gP.c];
                  qe[Pe] = ee ? 1 : 0;
                  const Ne = Ve(Re, xe, ee);
                  !ee || Ne && aP(Re) || (Me[Pe] = 0)
                } else ye ? Ve(Re, xe, !0 === Re.metadata[gP.c]) : KP.d.prototype.push.call(Ne, Re)
              }
              continue
            }
          }
          ye && le.finish(Ne, me)
        })(Me), se.apply(Me, ee.activeCamera);
        const ye = Pe.hMe;
        for (let ee = 0; ee < ye.length; ee++) {
          const Pe = ye[ee];
          Pe.isEnabled() && KP.d.prototype.push.call(Me, Pe)
        }
        return qe(Me, Ne), Me
      }, {
        dMe: () => le.culled,
        ONe: (ee, Pe) => {
          const qe = Math.floor(Pe[0] / ye),
            te = Math.floor(Pe[1] / ye),
            le = Math.floor(Pe[2] / ye),
            se = `${qe}|${te}|${le}`;
          let Qe = Ye.get(se);
          if (!Qe) {
            const ee = [0, 0, 0];
            Ne.VMe([qe * ye - 1, te * ye - 1, le * ye - 1], null, ee), Qe = Object.assign(Me(ee, ye + 2), {
              FMe: se,
              SMe: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: Xe()
            }), de(Qe), Le[Qe._noaSlot] = (0, zP.h)(qe, te, le), me[3 * Qe._noaSlot] = qe, me[3 * Qe._noaSlot + 1] = te, me[3 * Qe._noaSlot + 2] = le, Ye.set(se, Qe)
          }
          Qe.SMe++, ee.metadata[WP.i] = Qe
        },
        ZMe: ee => {
          const Pe = ee.metadata[WP.i];
          Pe && (Pe.SMe--, Pe.SMe <= 0 && (Ye.delete(Pe.FMe), ue.push(Pe._noaSlot)), ee.metadata[WP.i] = null)
        },
        mMe: (ee, Pe) => {
          const Ne = ee,
            Me = Pe.metadata[WP.i];
          (Ne._noaSlots ??= []).push(Me._noaSlot), (Ne._noaStamps ??= []).push(0), (Ne._noaTerrain ??= []).push(0), Ne.entries.push(Pe)
        },
        removeEntry: (ee, Pe) => {
          const Ne = ee,
            Me = Ne.entries,
            qe = Me.indexOf(Pe);
          if (qe < 0) return;
          const ye = Ne._noaSlots,
            Ye = Ne._noaStamps,
            te = Ne._noaTerrain,
            le = Me.length - 1;
          Me[qe] = Me[le], ye[qe] = ye[le], Ye[qe] = Ye[le], te[qe] = te[le], Me.pop(), ye.pop(), Ye.pop(), te.pop()
        },
        aNe: ee => {
          for (const Pe of Ye.values()) {
            Pe.TNe.KMe(ee), Pe.ENe.KMe(ee);
            for (const Ne of Pe.uMe) Ne.KMe(ee);
            de(Pe)
          }
        }
      }
    }

    function MN(ee, Pe) {
      return Pe.set(ee), Pe
    }

    function qN(ee, Pe, Ne) {
      const Me = ee[Pe],
        qe = ee[Pe + 1],
        ye = ee[Pe + 2],
        Ye = ee[Pe + 3],
        te = ee[Pe + 4],
        le = ee[Pe + 5];
      for (let se = 0; se < 24; se += 4) {
        const ee = Ne[se],
          Pe = Ne[se + 1],
          Qe = Ne[se + 2];
        if (!(ee * (ee >= 0 ? Ye : Me) + Pe * (Pe >= 0 ? te : qe) + Qe * (Qe >= 0 ? le : ye) + Ne[se + 3] >= 0)) return !1
      }
      return !0
    }

    function yN(ee, Pe) {
      const Ne = ee.MR,
        Me = ee.metadata[WP.o] * Math.max(Math.abs(Ne.x), Math.abs(Ne.y), Math.abs(Ne.z)),
        qe = ee.position;
      for (let ye = 0; ye < 6; ye++) {
        const ee = Pe[ye],
          Ne = ee.normal;
        if (Ne.x * qe.x + Ne.y * qe.y + Ne.z * qe.z + ee.d <= -Me) return !1
      }
      return !0
    }
    class YN {
      constructor(ee, Pe) {
        var Ne = ee.AN;
        Ne.eT(new jP.c(Ne));
        var Me = new SP.c(le);
        Ne.kMe = Me, Me.blocks = [];
        var qe, ye = {},
          te = [];
        this.textPlanes = te, this.dMe = () => qe.dMe(), this.aNe = ee => {
          Qe(Me, ee), qe.aNe(ee)
        }, this.ONe = (Pe, Ne, Ye) => {
          if (!Pe.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Pe.metadata[WP.h] && !Pe.metadata[WP.d]) {
            if (!Ne) {
              var le = Me.hMe;
              if (Pe.metadata[WP.n] && !Pe.parent) {
                le = te;
                var Qe = Pe.o4().vMe;
                Pe.metadata[WP.o] = Qe.center.length() + Qe.radius, Pe.rU = !0
              }
              return le.push(Pe), Pe.metadata[WP.c] = le, void(Pe.metadata[WP.d] = !0)
            }
            var Re = Math.floor(Ye[0] / se),
              Le = Math.floor(Ye[1] / se),
              me = Math.floor(Ye[2] / se),
              he = Re + "|" + Le + "|" + me,
              ue = ye[he];
            if (!ue) {
              var He = [Re * se, Le * se, me * se],
                Xe = [0, 0, 0];
              ee.QL.VMe(He, null, Xe), ue = xe(Xe, se), Me.blocks.push(ue), ye[he] = ue, ue.FMe = he
            }
            qe.ONe(Pe, Ye), qe.mMe(ue, Pe), ue.SMe = (ue.SMe || 0) + 1, Pe.metadata[WP.h] = ue, Pe.metadata[WP.g] = !0, Pe.rU = !0
          }
        }, this.ZMe = ee => {
          if (ee.metadata) {
            ee.metadata[WP.d] && ((0, zP.j)(ee.metadata[WP.c], ee), ee.metadata[WP.d] = !1), ee.metadata[WP.c] === te && (ee.rU = !1), ee.metadata[WP.c] = void 0, ee.metadata[WP.o] = void 0;
            var Pe = ee.metadata[WP.h];
            Pe && Pe.entries && (ee.metadata[WP.g] && qe.removeEntry(Pe, ee), Pe.SMe--, Pe.SMe <= 0 && (delete ye[Pe.FMe], (0, zP.j)(Me.blocks, Pe))), qe.ZMe(ee), ee.metadata[WP.h] = null, ee.metadata[WP.g] = !1
          }
        }, this.DMe = function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ee.metadata[WP.h]) {
            if (ee.metadata[WP.g] === Pe) return;
            var Ne = ee.metadata[WP.h];
            Ne && Ne.entries && (Pe ? qe.mMe(Ne, ee) : qe.removeEntry(Ne, ee)), ee.metadata[WP.g] = Pe
          } else {
            if (ee.metadata[WP.d] === Pe) return;
            var ye = ee.metadata[WP.c] || Me.hMe;
            Pe ? ye.push(ee) : (0, zP.j)(ye, ee), ee.metadata[WP.d] = Pe
          }
        };
        var le = () => {},
          se = Pe * ee.QL.xR.Ox,
          Qe = (ee, Pe) => {
            ee.blocks.forEach((ee => {
              ee.TNe.KMe(Pe), ee.ENe.KMe(Pe), ee.uMe.forEach((ee => ee.KMe(Pe))), ee.blocks && Qe(ee, Pe)
            }))
          },
          xe = (ee, Pe) => {
            var Ne = new Ye.k(ee[0], ee[1], ee[2]),
              Me = new Ye.k(ee[0] + Pe, ee[1] + Pe, ee[2] + Pe);
            return new ZP.d(Ne, Me, void 0, void 0, void 0, le)
          };
        qe = NN(Ne, Me, ee.QL, xe, ((ee, Pe) => {
          for (var Ne = 0; Ne < te.length; Ne++) {
            var Me = te[Ne];
            Me.isEnabled(!1) && (yN(Me, Pe) && KP.d.prototype.push.call(ee, Me))
          }
        }))
      }
    }

    function tN(ee) {
      const {
        holderPosition: Pe,
        holderRotation: Ne,
        E1: Me,
        fov: qe,
        near: ye,
        far: Ye
      } = ee.model.Y1, te = ee.EMe;
      te.position.gNe(Pe[0], Pe[1], Pe[2]), te.rotation.gNe(Ne[0], Ne[1], Ne[2]);
      const le = ee.camera;
      le.position.gNe(Me[0], Me[1], Me[2]), le.fov = qe, le.minZ = ye, le.maxZ = Ye
    }

    function lN(ee) {
      const Pe = ee.IH(),
        Ne = Pe,
        Me = Ne._gl;
      if (!Me || Ne.DW < 2 || Pe.mC || Me.getParameter(Me.DEPTH_BITS) < 24) return !1;
      const qe = ee._renderingManager,
        ye = qe.getRenderingGroup(-1),
        Ye = qe.getRenderingGroup(0),
        te = HP.e.prototype.render;
      return ye.render = function(ee, Pe, Ne, Me, qe, ye, le, se, Qe) {
        (ee || Ye._empty) && te.call(this, ee, Pe, Ne, Me, qe, ye, le, se, Qe)
      }, Ye.render = function(ee, Ne, qe, Ye) {
        let le = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          se = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          xe = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Re = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Le = arguments.length > 8 ? arguments[8] : void 0;
        ee ? te.call(this, ee, Ne, qe, Ye, le, se, xe, Re, Le) : (Pe.setAlphaMode(Qe.d.ALPHA_DISABLE), te.call(this, null, !1, !1, Ye, le, se, xe, !1), ye._empty || (Me.depthRange(1, 1), te.call(ye, null, Ne, qe, Ye, le, se, xe, Re, Le), Me.depthRange(0, 1)), te.call(this, null, Ne, qe, Ye, !1, !1, !1, Re, Le))
      }, !0
    }

    function sN(ee, Pe) {
      return [Pe, FP.h].map(((Pe, Ne) => {
        const Me = new qe.d("light", Ye.k.FromArray(Pe), ee);
        return Me.diffuse = ye.d.FromArray([1, 1, 1]), Me.specular = ye.d.FromArray([1, 1, 1]), Me.intensity = FP.e[Ne], Me
      }))
    }
    class QN extends le.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ee) {
        var Pe;
        this.heldTexture = ee, this.particleTexture = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.mirror) && void 0 !== Pe ? Pe : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ee && (this.particleTexture = null, (0, se.s)(this.heldTexture), this.heldTexture = null), super.dispose(ee, Pe, Ne)
      }
    }

    function xN(ee, Pe, Ne, Me) {
      return Pe && !Pe.failed ? Pe.JC(Ne, Me) : new QN(Ne, Me, ee)
    }
    const RN = new WeakMap;

    function LN(ee, Pe, Ne) {
      var Me;
      let qe = null !== (Me = RN.get(ee)) && void 0 !== Me ? Me : null;
      return !qe && ee.IH().DW >= 2 && (qe = new sP(ee, (Pe => {
        console.error(`Particle programs failed in scene ${ee.uid}: ${Pe}`)
      })), RN.set(ee, qe)), xN(ee, qe, Pe, Ne)
    }
    const mN = Me.e.Zero();
    const hN = {
      rMe: function(ee, Pe) {
        return new xP(ee, Pe.KU, {
          preserveDrawingBuffer: Pe.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      gMe: function(ee, Pe) {
        ! function(ee, Pe, Ne) {
          const Me = new dP.c(ee.engine);
          ee.AN = Me, Me.detachControl(), Me.autoClear = !1, XP.b.MIN_RENDERINGGROUPS = -1;
          for (let ye = XP.b.MIN_RENDERINGGROUPS; ye <= 1; ye++) Me.setRenderingOrder(ye, HP.e.PainterSortCompare, HP.e.PainterSortCompare, HP.e.PainterSortCompare);
          Me.setRenderingAutoClearDepthStencil(0, !1), uP.d.Enabled = !1, ee.nMe = new YN(ee, Math.round(Pe.UMe)), ee.EMe = new hP.b("camHolder", Me), ee.camera = new mP.e("camera", new Ye.k(0, 0, 0), Me), ee.camera.parent = ee.EMe, tN(ee), (0, FP.k)(ee, ((ee, Pe, Ne) => (0, VP.j)(Pe, Ne, ee.AN))), Me.clearColor = ye.g.FromArray(Pe.clearColor), Me.ambientColor = ye.d.FromArray(Pe.ambientColor);
          const qe = Ne(Me, Pe.oMe);
          Me.onNewLightAddedObservable.add((ee => {
            qe.some((Pe => Pe === ee)) || console.error(`Light "${ee.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Me.skipPointerMovePicking = !0
        }(ee, Pe, sN), lN(ee.AN)
      },
      wMe: tN,
      setBabylonFog: function(ee, Pe, Ne, Me) {
        const qe = ee.AN;
        qe.fogMode = 3, qe.fogStart = Pe, qe.fogEnd = Ne, qe.fogColor.set(Me[0], Me[1], Me[2])
      },
      CMe: function(ee, Pe, Ne) {
        return ee.engine.DW >= 2 && !ee.fMe && (ee.fMe = new sP(ee.AN, ee.IMe)), xN(ee.AN, ee.fMe, Pe, Ne)
      },
      OMe: function(ee, Pe) {
        ee.AN.jW.forEach((Ne => {
          if (Ne instanceof tP) return void Ne.aNe(Pe, ee.QL.Gm);
          const Me = Ne;
          if (Me.emitter.getConnectedParticleSystems)
            for (const ee of Me._particles) ee.position.set(ee.position.x - Pe[0], ee.position.y - Pe[1], ee.position.z - Pe[2]);
          else {
            if (!Me.worldOffset) throw new Error("Particle system has no world offset");
            Me.worldOffset.x = -ee.QL.Gm[0], Me.worldOffset.y = -ee.QL.Gm[1], Me.worldOffset.z = -ee.QL.Gm[2]
          }
        }))
      },
      linesFromArrays: function(ee, Pe, Ne) {
        const Me = new te.b(Pe, ee.AN, null, void 0, void 0, !1);
        return (0, VP.h)(Pe, Ne, ee.AN, Me), Me
      },
      xMe: cP,
      iMe: function(ee, Pe) {
        return mN.origin.hC(Pe.origin), mN.direction.hC(Pe.direction), mN.length = Pe.length, mN.epsilon = Pe.epsilon, mN.iMe(ee, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);