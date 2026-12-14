export const id = 0;
export const ids = [0];
export const modules = {
  65193: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      addBabylonLights: () => bg,
      createSceneParticleSystem: () => ig,
      default: () => rg
    });
    var Zp = gp(65195),
      Tp = (gp(42297), gp(44471), gp(42812), gp(65204)),
      zp = gp(42738),
      Op = gp(42747),
      Dp = gp(65213),
      ap = gp(65219),
      Bp = gp(43691),
      Ip = (gp(44477), gp(65239)),
      lp = gp(65231),
      bp = gp(43640);
    const jp = new Map([
      [0, bp.e.ALPHA_ONEONE],
      [1, bp.e.ALPHA_COMBINE],
      [2, bp.e.ALPHA_ADD],
      [3, bp.e.ALPHA_MULTIPLY],
      [-1, bp.e.ALPHA_SUBTRACT]
    ]);

    function qp(pp) {
      var op;
      return null !== (op = jp.get(pp)) && void 0 !== op ? op : pp
    }
    const Cp = [3, 2],
      ip = new Map;

    function Up(pp) {
      if (4 === pp) return Cp;
      let op = ip.get(pp);
      return op || (op = [pp], ip.set(pp, op)), op
    }
    var rp = gp(42170);
    const dp = 16,
      Vp = 256,
      vp = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Sp = 256,
      Rp = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        wC: 156,
        remap: 220
      },
      Fp = [Rp.colorCount, Rp.velocityCount, Rp.remapCount, Rp.ramp],
      Ap = "gpuParticles",
      yp = "gpuParticlesSummed",
      sp = Rp,
      Jp = pp => pp / 4,
      Lp = (pp, op, gp, Zp) => Array.from({
        length: op
      }, ((Tp, zp) => `(${((pp,op,gp)=>0===op?`${pp} < 1`:op===gp-1?`${pp} >= ${op}`:`${pp} == ${op}`)(pp,zp,op)} ? ${gp(zp)} : ${Zp})`)).join("\n\t\t+ "),
      kp = (pp, op, gp) => `vec4 ${pp}(int i) {\n\treturn ${Lp("i",gp,(pp=>`gpuParticleSystem[${op+pp}]`),"vec4(0.0)")};\n}\n`,
      Mp = `\n${kp("colorPositionsAt",Jp(sp.colorPositions),4)}\n${kp("color1At",Jp(sp.color1),dp)}\n${kp("color2At",Jp(sp.color2),dp)}\n${kp("velocityAt",Jp(sp.wC),dp)}\n${kp("remapStopAt",Jp(sp.remap),dp)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Lp("j",4,(pp=>`v[${pp}]`),"0.0")};\n}\n`,
      np = (pp, op, gp, Zp) => pp ? `${gp}(${Zp})` : `gpuParticleSystem[${op} + ${Zp}]`,
      Xp = pp => `gpuParticleSystem[${pp>>2}].${"xyzw"[3&pp]}`,
      mp = pp => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${Jp(sp.colorPositions)}\n#define COLOR1 ${Jp(sp.color1)}\n#define COLOR2 ${Jp(sp.color2)}\n#define VELOCITY ${Jp(sp.wC)}\n#define REMAP ${Jp(sp.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Xp(sp.gravity)}, ${Xp(sp.gravity+1)}, ${Xp(sp.gravity+2)}); }\nint colorCount() { return int(${Xp(sp.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${Jp(sp.colorDead)}]; }\nint velocityCount() { return int(${Xp(sp.velocityCount)}); }\nint remapCount() { return int(${Xp(sp.remapCount)}); }\n${pp?Mp:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${pp?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${np(pp,"COLOR1","color1At","i")}, ${np(pp,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${np(pp,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${np(pp,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${np(pp,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${np(pp,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${np(pp,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${np(pp,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${np(pp,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Wp = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    rp.d.ShadersStore[`${Ap}VertexShader`] = mp(!1), rp.d.ShadersStore[`${Ap}PixelShader`] = Wp, rp.d.ShadersStore[`${yp}VertexShader`] = mp(!0), rp.d.ShadersStore[`${yp}PixelShader`] = Wp;
    const cp = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Gp = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var wp = gp(42337);
    class Pp {
      constructor(pp) {
        this.capacity = pp, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const op = Math.max(1, pp);
        this.records = new Float32Array(16 * op), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(op).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(pp) {
        const op = this.capacity;
        for (let gp = 0; gp < op; gp++) {
          const gp = this.cursor;
          if (this.cursor = gp + 1 === op ? 0 : gp + 1, this.deaths[gp] <= pp) return gp
        }
        return -1
      }
      written(pp, op) {
        this.deaths[pp] = op, pp >= this.highWater && (this.highWater = pp + 1), this.uploadFrom < 0 ? (this.uploadFrom = pp, this.uploadTo = pp + 1) : pp >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, pp + 1) : this.wrapTo = Math.max(this.wrapTo, pp + 1)
      }
      shiftTimes(pp) {
        const op = this.records,
          gp = 16 * this.highWater;
        for (let Zp = vp.time; Zp < gp; Zp += 16) op[Zp] -= pp;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(pp) {
        this.uploadFrom >= 0 && (pp(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && pp(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(pp) {
        let op = 0;
        for (let gp = 0; gp < this.highWater; gp++) this.deaths[gp] > pp && op++;
        return op
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Hp = gp(65225),
      Yp = gp(65235);
    class xp {
      constructor() {
        this.particleEmitterType = new Yp.b, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Op.j.Zero(), this.worldOffset = new Op.j(0, 0, 0), this.color1 = new zp.e(1, 1, 1, 1), this.color2 = new zp.e(1, 1, 1, 1), this.colorDead = new zp.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var pp;
        return null !== (pp = Qp(this).direction1) && void 0 !== pp ? pp : Op.j.Zero()
      }
      set direction1(pp) {
        const op = Qp(this);
        op.direction1 && (op.direction1 = pp)
      }
      get direction2() {
        var pp;
        return null !== (pp = Qp(this).direction2) && void 0 !== pp ? pp : Op.j.Zero()
      }
      set direction2(pp) {
        const op = Qp(this);
        op.direction2 && (op.direction2 = pp)
      }
      get minEmitBox() {
        var pp;
        return null !== (pp = Qp(this).minEmitBox) && void 0 !== pp ? pp : Op.j.Zero()
      }
      set minEmitBox(pp) {
        const op = Qp(this);
        op.minEmitBox && (op.minEmitBox = pp)
      }
      get maxEmitBox() {
        var pp;
        return null !== (pp = Qp(this).maxEmitBox) && void 0 !== pp ? pp : Op.j.Zero()
      }
      set maxEmitBox(pp) {
        const op = Qp(this);
        op.maxEmitBox && (op.maxEmitBox = pp)
      }
      createBoxEmitter(pp, op, gp, Zp) {
        const Tp = new Yp.b;
        return this.particleEmitterType = Tp, Tp.direction1 = pp, Tp.direction2 = op, Tp.minEmitBox = gp, Tp.maxEmitBox = Zp, Tp
      }
      addColorGradient(pp, op, gp) {
        return this.colorGradients ??= [], this.colorGradients.push(new Hp.b(pp, op, gp)), this.colorGradients.sort(Ep), this
      }
      removeColorGradient(pp) {
        return hp(this.colorGradients, pp), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(pp, op, gp) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Hp.e(pp, op, gp)), this.velocityGradients.sort(Ep), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(pp, op, gp) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Hp.e(pp, op, gp)), this.colorRemapGradients.sort(Ep), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(pp, op) {
        return this.rampGradients ??= [], this.rampGradients.push(new Hp.d(pp, op)), this.rampGradients.sort(Ep), this
      }
      removeRampGradient(pp) {
        return hp(this.rampGradients, pp), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Qp(pp) {
      return pp.particleEmitterType
    }

    function Ep(pp, op) {
      return pp.gradient < op.gradient ? -1 : pp.gradient > op.gradient ? 1 : 0
    }

    function hp(pp, op) {
      const gp = pp ? pp.findIndex((pp => pp.gradient === op)) : -1;
      gp >= 0 && pp.splice(gp, 1)
    }
    class tp extends xp {
      constructor(pp, op, gp) {
        super(), this.name = pp, this.host = gp, this.onDispose = ep, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Op.j.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Eb = !1, this.emitterMatrix = new Op.c, this.inverseEmitterMatrix = new Op.c, this.spawned = {
          position: new Op.j,
          direction: new Op.j
        }, this.ring = new Pp(op)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(pp) {
        var op;
        null === (op = this.emitterDisposed) || void 0 === op || op.remove(), this.emitterDisposed = null, this.emitterValue = pp, pp && fp(pp) && (this.emitterDisposed = pp.NK.add((() => {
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
        return !this.Eb && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var pp;
        let op = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Eb || (this.Eb = !0, null === (pp = this.emitterDisposed) || void 0 === pp || pp.remove(), this.emitterDisposed = null, op && ((0, Bp.v)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(pp) {
        const op = this.emitter;
        return !!op && !(fp(op) && !op.isEnabled()) && this.animate(pp)
      }
      animate(pp) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const op = this.updateSpeed * pp;
        let gp;
        return this.manualEmitCount > -1 ? (gp = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (gp = this.emitRate * op | 0, this.newPartsExcess += this.emitRate * op - gp), this.newPartsExcess > 1 && (gp += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (gp = 0), this.alive = this.liveUntil > this.time, this.time += op, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), gp > 0 && this.spawn(gp), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Eb && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var pp;
        return this.started = !1, null === (pp = this.onAnimationEnd) || void 0 === pp || pp.call(this), !!this.Eb || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(pp, op) {
        pp[op] = this.anchor[0] + this.shift[0] + this.worldOffset.x, pp[op + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, pp[op + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      Sgp(pp, op) {
        this.emitterValue && fp(this.emitterValue) ? (this.shift[0] -= pp[0], this.shift[1] -= pp[1], this.shift[2] -= pp[2]) : this.worldOffset.set(-op[0], -op[1], -op[2])
      }
      spawn(pp) {
        var op, gp;
        const Zp = this.emitterValue,
          Tp = fp(Zp) ? Zp.getWorldMatrix() : Op.c.TranslationToRef(Zp.x, Zp.y, Zp.z, this.emitterMatrix);
        Tp.invertToRef(this.inverseEmitterMatrix);
        const {
          position: zp,
          direction: Dp
        } = this.spawned, ap = this.spawned, Bp = this.ring, Ip = this.liveUntil <= this.time;
        Ip && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Bp.restart());
        const {
          records: lp,
          recordBits: bp
        } = Bp, jp = vp, qp = null === (op = this.getColorGradients()) || void 0 === op ? void 0 : op[0], Cp = qp ? qp.color1 : this.color1, ip = qp ? null !== (gp = qp.color2) && void 0 !== gp ? gp : qp.color1 : this.color2;
        for (let Op = 0; Op < pp; Op++) {
          const pp = Bp.freeSlot(this.time);
          if (pp < 0) break;
          const op = (0, wp.p)(this.minLifeTime, this.maxLifeTime),
            gp = (0, wp.p)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Tp, zp, ap, !1), this.particleEmitterType.startDirectionFunction(Tp, Dp, ap, !1, this.inverseEmitterMatrix), 0 === gp ? Dp.set(0, 0, 0) : Dp.scaleInPlace(gp);
          const Zp = (0, wp.p)(this.minSize, this.maxSize);
          Ip && 0 === Op && (this.anchor[0] = zp.x, this.anchor[1] = zp.y, this.anchor[2] = zp.z);
          const qp = 16 * pp;
          lp[qp + jp.position] = zp.x - this.anchor[0] - this.shift[0], lp[qp + jp.position + 1] = zp.y - this.anchor[1] - this.shift[1], lp[qp + jp.position + 2] = zp.z - this.anchor[2] - this.shift[2], lp[qp + jp.time] = this.time - this.epoch, lp[qp + jp.direction] = Dp.x, lp[qp + jp.direction + 1] = Dp.y, lp[qp + jp.direction + 2] = Dp.z, lp[qp + jp.lifeTime] = op, lp[qp + jp.size] = Zp, bp[qp + jp.seed] = 4294967296 * Math.random() >>> 0;
          const Up = Math.random();
          lp[qp + jp.colour] = Cp.r + (ip.r - Cp.r) * Up, lp[qp + jp.colour + 1] = Cp.g + (ip.g - Cp.g) * Up, lp[qp + jp.colour + 2] = Cp.b + (ip.b - Cp.b) * Up, lp[qp + jp.colour + 3] = Cp.a + (ip.a - Cp.a) * Up;
          const rp = this.time + op;
          rp > this.liveUntil && (this.liveUntil = rp), Bp.written(pp, rp)
        }
      }
    }

    function ep() {}

    function fp(pp) {
      return void 0 !== pp.position
    }

    function Kp(pp, op, gp, Zp) {
      const Tp = Rp;
      op.fill(0), pp.gravity.toArray(op, Tp.gravity), pp.colorDead.toArray(op, Tp.colorDead), gp[Tp.ramp] = pp.useRampGradients ? 1 : 0;
      const zp = pp.getColorGradients(),
        Op = Zo(pp, zp, "colour", Zp);
      gp[Tp.colorCount] = Op;
      for (let bp = 0; bp < Op; bp++) {
        var Dp;
        const pp = zp[To(zp, bp)];
        op[Tp.colorPositions + bp] = pp.gradient, pp.color1.toArray(op, Tp.color1 + 4 * bp), (null !== (Dp = pp.color2) && void 0 !== Dp ? Dp : pp.color1).toArray(op, Tp.color2 + 4 * bp)
      }
      const ap = pp.getVelocityGradients(),
        Bp = Zo(pp, ap, "wC", Zp);
      gp[Tp.velocityCount] = Bp;
      for (let bp = 0; bp < Bp; bp++) Do(op, Tp.wC + 4 * bp, ap[To(ap, bp)]);
      const Ip = pp.useRampGradients ? pp.getColorRemapGradients() : null,
        lp = Zo(pp, Ip, "colour remap", Zp);
      gp[Tp.remapCount] = lp;
      for (let bp = 0; bp < lp; bp++) Do(op, Tp.remap + 4 * bp, Ip[To(Ip, bp)])
    }
    const Np = [];

    function po(pp, op) {
      return oo(pp, Np), !Oo(Np, op.key) && (op.key.length = 0, op.key.push(...Np), op.key.length > 0 && function(pp, op) {
        for (let gp = 0; gp < Vp; gp++) Hp.g.GetCurrentGradient(gp / Vp, pp, ((pp, op, gp) => {
          zp.c.LerpToRef(pp.color, op.color, gp, go)
        })), op[4 * gp] = 255 * go.r, op[4 * gp + 1] = 255 * go.g, op[4 * gp + 2] = 255 * go.b, op[4 * gp + 3] = 255
      }(pp.getRampGradients(), op.texels), !0)
    }

    function oo(pp, op) {
      op.length = 0;
      const gp = pp.useRampGradients ? pp.getRampGradients() : null;
      if (null !== gp && void 0 !== gp && gp.length) {
        op.push(gp.length);
        for (const pp of gp) op.push(pp.gradient, pp.color.r, pp.color.g, pp.color.b)
      }
    }
    const go = new zp.c;

    function Zo(pp, op, gp, Zp) {
      return op ? op.length > dp ? (Zp(`particleStops:${gp}`, `GPU particles use the first 2 and last 14 of more than 16 ${gp} gradient stops (${pp.name})`), dp) : op.length : 0
    }

    function To(pp, op) {
      return op < 2 || pp.length <= dp ? op : pp.length - dp + op
    }
    const zo = new Float32Array(284);
    new Uint32Array(zo.buffer);

    function Oo(pp, op) {
      if (pp.length !== op.length) return !1;
      for (let gp = 0; gp < pp.length; gp++)
        if (pp[gp] !== op[gp]) return !1;
      return !0
    }

    function Do(pp, op, gp) {
      var Zp;
      pp[op] = gp.gradient, pp[op + 1] = gp.factor1, pp[op + 2] = null !== (Zp = gp.factor2) && void 0 !== Zp ? Zp : gp.factor1
    }
    class ao extends tp {
      constructor(pp, op, gp, Zp) {
        super(pp, op, gp), this.renderer = gp, this.ip = Zp, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (pp, op) => {
          const {
            engine: gp
          } = this, Zp = gp._gl;
          gp._bindTextureDirectly(Zp.TEXTURE_2D, this.records, !0), gp._unpackFlipY(!1);
          const Tp = this.ring.recordBits;
          for (let zp = pp; zp < op;) {
            const pp = Math.floor(zp / Sp),
              gp = Math.min(op, (pp + 1) * Sp);
            Zp.texSubImage2D(Zp.TEXTURE_2D, 0, zp % Sp * 4, pp, 4 * (gp - zp), 1, Zp.RGBA_INTEGER, Zp.UNSIGNED_INT, Tp, 16 * zp), zp = gp
          }
          gp._bindTextureDirectly(Zp.TEXTURE_2D, null)
        }, this.id = pp;
        const Tp = Zp.kU();
        this.engine = Tp;
        const zp = Math.max(1, op),
          Op = Math.min(zp, Sp);
        this.records = Tp.createRawTexture(null, 4 * Op, Math.ceil(zp / Op), Ip.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Ip.d.TEXTURE_NEAREST_SAMPLINGMODE, null, Ip.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.ip.getAnimationRatio() || 1;
        const op = this.ip.getFrameId();
        if (op === this.animatedFrame) return !1;
        const gp = super.animate(pp);
        return gp && (this.animatedFrame = op, this.ring.takeUploads(this.uploadSlots)), gp
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(pp) {
        Kp(this, this.uniforms, this.uniformBits, pp);
        for (const gp of Fp) this.uniforms[gp] = this.uniformBits[gp];
        var op;
        po(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (op = this.ramp) || void 0 === op || op.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = lp.c.CreateRGBATexture(this.rampTexels.texels, Vp, 1, this.ip, !1, !1, Ip.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var pp;
        this.records.dispose(), null === (pp = this.ramp) || void 0 === pp || pp.dispose(), this.ramp = null
      }
    }
    const Bo = "the context was lost before the programs linked";
    class Io {
      constructor(pp, op) {
        this.ip = pp, this.reportFailure = op, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Ap, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const op = new Set;
          return (gp, Zp) => {
            op.has(gp) || (op.add(gp), console.warn(pp + Zp))
          }
        }(), this.engine = pp.kU(), this.whiteRamp = lp.c.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, pp, !1, !1, Ip.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const gp = this.linkPair(Ap),
          Zp = null !== gp && gp !== Bo ? this.linkPair(yp) : gp;
        null === Zp && null !== gp ? (console.warn(`GPU particles link their fallback here: ${gp}`), this.reportFailure(gp, !0)) : null !== Zp && this.fail(Zp === Bo ? Bo : null !== gp && void 0 !== gp ? gp : Zp)
      }
      Nx(pp, op) {
        const gp = Sp * this.engine.getCaps().maxTextureSize;
        op > gp && this.warnOnce(`capacity:${pp}`, `particle system ${pp} holds ${gp} particles, not ${op}: its records texture's limit`);
        const Zp = new ao(pp, Math.min(op, gp), this, this.ip);
        return this.ip.addParticleSystem(Zp), Zp
      }
      canDraw(pp) {
        var op, gp;
        if (this.failed || null === (op = pp.texture) || void 0 === op || null === (gp = op.mirror) || void 0 === gp || !gp.isReady()) return !1;
        for (const Zp of Up(pp.blendMode))
          if (!this.effectFor(Zp).isReady()) return !1;
        return !0
      }
      disposeStopped(pp) {
        this.ip._toBeDisposed.push(pp)
      }
      remove(pp) {
        this.ip.removeParticleSystem(pp), pp.releaseGl()
      }
      render(pp) {
        var op;
        if (!pp.isReady() || !pp.hasLiveParticles()) return 0;
        const {
          engine: gp,
          ip: Zp,
          frame: Tp
        } = this;
        pp.prepareDraw(this.warnOnce), pp.drawOffset(Tp, 0), Tp[3] = pp.drawTime();
        const zp = pp.ring.drawStart(),
          Op = pp.ring.drawCount(),
          Dp = null !== (op = pp.ramp) && void 0 !== op ? op : this.whiteRamp;
        gp.setState(!1);
        for (const ap of Up(pp.blendMode)) {
          const op = this.effectFor(ap);
          gp.enableEffect(op), op.setTexture("gpuParticleTexture", pp.texture.mirror), op.setTexture("gpuParticleRampTexture", Dp), op._bindTexture("gpuParticleRecords", pp.records), op.setMatrix("gpuParticleView", Zp.getViewMatrix()), op.setMatrix("gpuParticleProjection", Zp.getProjectionMatrix()), op.setFloatArray4("gpuParticleSystem", pp.uniforms), op.setFloat4("gpuParticleFrame", Tp[0], Tp[1], Tp[2], Tp[3]), op.setFloat2("gpuParticleRange", zp, Op), op.setFloat("gpuParticleRamp", pp.uniforms[Rp.ramp]), gp.bindBuffers(this.vertexBuffers, null, op), gp.setAlphaMode(qp(ap)), gp.drawArraysType(Ip.d.MATERIAL_TriangleStripDrawMode, 0, 4, Op), op._bindTexture("gpuParticleRecords", null)
        }
        return gp.setAlphaMode(Ip.d.ALPHA_DISABLE), Op
      }
      linkPair(pp) {
        this.shader = pp, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(pp, ""), this.multiplyEffect = this.createEffect(pp, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(pp) {
        const op = pp.getPipelineContext(),
          gp = this.gl();
        gp && null === this.pairFailure && (!op || op.isParallelCompiled && !op.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : op.isParallelCompiled && op.program && (gp.getProgramParameter(op.program, gp.LINK_STATUS) || this.programFailed(function(pp, op, gp) {
          if (pp.isContextLost()) return Bo;
          for (const [Zp, Tp] of [
              ["VERTEX SHADER", op.vertexShader],
              ["FRAGMENT SHADER", op.fragmentShader]
            ]) {
            const op = Tp && !pp.getShaderParameter(Tp, pp.COMPILE_STATUS) ? pp.getShaderInfoLog(Tp) : null;
            if (op) return `${Zp} ${op}`
          }
          return pp.getProgramInfoLog(gp) || "a program did not link"
        }(gp, op, op.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(pp) {
        return 3 === pp ? this.multiplyEffect : this.effect
      }
      createEffect(pp, op) {
        return this.engine.createEffect(pp, [], cp, Gp, op, void 0, void 0, ((op, gp) => {
          var Zp;
          pp === this.shader && this.programFailed(null !== (Zp = this.gl()) && void 0 !== Zp && Zp.isContextLost() ? Bo : function(pp) {
            const op = pp.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(op) ? "a program failed, its log not in this browser's stack" : op.replace(/^Error: /, "")
          }(gp))
        }))
      }
      programFailed(pp) {
        this.linkingPair ? this.pairFailure ??= pp : this.fail(pp)
      }
      fail(pp) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${pp}`), this.reportFailure(pp, !1);
          for (const pp of this.ip.gJ.slice()) pp instanceof ao && pp.disposeOnStop && pp.dispose()
        }
      }
    }
    var bo = gp(42133);
    class jo extends bo.c {
      createEffect() {
        const pp = super.createEffect(...arguments);
        return Co(pp), qo.has(pp) || (qo.add(pp), pp.onCompileObservable.add((() => {
          Co(pp)
        }))), pp
      }
    }
    const qo = new WeakSet;

    function Co(pp) {
      pp._vertexSourceCodeBeforeMigration = "", pp._fragmentSourceCodeBeforeMigration = ""
    }
    var io = gp(42560),
      Uo = gp(43565),
      ro = gp(42274),
      Vo = gp(42509),
      vo = gp(42505),
      So = gp(42425),
      Ro = gp(44529),
      Fo = gp(43893),
      Ao = gp(65243),
      yo = gp(65251),
      so = gp(65253),
      Jo = gp(42451),
      Lo = gp(43849),
      ko = gp(43843),
      Mo = gp(42678);
    new Uint8Array(0), new Uint8Array(0);
    const no = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function Xo(pp) {
      if (pp.visibility < 1 || !pp.isVisible || !pp.isEnabled() || pp.metadata[no] || !pp.isReady()) return !0;
      const op = pp.Ey;
      if (!op || 0 === op.length) return !0;
      for (let gp = 0; gp < op.length; gp++) {
        const Zp = op[gp],
          Tp = Zp.Mgp();
        if (!Tp || !Tp.isReadyForSubMesh(pp, Zp, !1)) return !0
      }
      return !1
    }
    class mo {
      constructor(pp, op) {
        this.sb = pp, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, op.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      vl(pp) {
        var op;
        const gp = this.armed;
        if (this.armed = !1, this.vis = null, !gp) return !1;
        this.culled = 0;
        const {
          sb: Zp
        } = this, Tp = null === (op = Zp.PJ) || void 0 === op ? void 0 : op.visibility;
        if (!Tp || !pp || Zp.sl.pL) return !1;
        if (!(Zp.Xl.Xgp[0] >= 4)) return !1;
        const zp = pp.getProjectionMatrix().m;
        if (0 !== zp[15]) return !1;
        const Op = Zp.Cq,
          Dp = pp.globalPosition,
          ap = this.eye;
        return ap[0] = Dp.x + Op[0], ap[1] = Dp.y + Op[1], ap[2] = Dp.z + Op[2], !!Tp.eyeClear(ap[0], ap[1], ap[2], pp.minZ, zp, Zp.Xl) && (this.vis = Tp, this.passable.clear(), this.count = 0, !0)
      }
      see(pp, op) {
        const gp = this.count++;
        if (gp === this.cellSlots.length) {
          const pp = new Int32Array(2 * gp);
          pp.set(this.cellSlots), this.cellSlots = pp
        }
        this.cellSlots[gp] = op, this.meshes[gp] = pp
      }
      seeThrough(pp) {
        this.passable.add(pp)
      }
      finish(pp, op) {
        const {
          vis: gp,
          eye: Zp,
          meshes: Tp,
          count: zp,
          cellSlots: Op
        } = this, {
          Xl: Dp
        } = this.sb, [ap, Bp] = Dp.Xgp, Ip = null !== gp && gp.update(Zp[0], Zp[1], Zp[2], Dp.Vl, ap, Bp, this.passable);
        let lp = 0;
        for (let bp = 0; bp < zp; bp++) {
          const Zp = Tp[bp];
          if (Ip) {
            const pp = 3 * Op[bp];
            if (pp >= 0 && !gp.isDrawn(op[pp], op[pp + 1], op[pp + 2])) {
              lp++;
              continue
            }
          }
          Jo.e.prototype.push.call(pp, Zp)
        }
        Tp.fill(null, 0, zp), this.count = 0, this.vis = null, this.culled = lp
      }
    }
    const Wo = [0, 2, 4, 1, 3, 5, 0, 2],
      co = [1, 0, 3, 2, 5, 4];
    for (let dg = 6; dg < Wo.length; dg++)
      if (Wo[dg] !== Wo[dg - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Go = Wo.length + 1;
    (() => {
      const pp = [];
      for (let op = 0; op < 6; op++) pp[Wo[op]] = op
    })();

    function wo(pp, op) {
      return .0625 + .015625 * pp * pp / op
    }

    function Po(pp, op, gp, Zp, Tp) {
      const zp = Go;
      return function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp) {
        return (Op <= pp - Bp ? 0 : 1) | (Op >= op + Bp ? 0 : 2) | (Dp <= gp - Bp ? 0 : 4) | (Dp >= Zp + Bp ? 0 : 8) | (ap <= Tp - Bp ? 0 : 16) | (ap >= zp + Bp ? 0 : 32)
      }(pp[zp], pp[zp + 1], pp[zp + 2], pp[zp + 3], pp[zp + 4], pp[zp + 5], op, gp, Zp, Tp)
    }(() => {
      const pp = [];
      for (let op = 0; op < Wo.length; op++) {
        let gp = 0;
        for (let Zp = op + 1; Zp <= Wo.length; Zp++) {
          const Tp = 1 << Wo[Zp - 1];
          if (gp & Tp) break;
          gp |= Tp, pp.push({
            start: op,
            end: Zp,
            kp: gp
          })
        }
      }
    })();
    let Ho = 0;

    function uo(pp, op, gp) {
      let Zp = -1,
        Tp = 0;
      for (let zp = 0; zp < 6; zp++) {
        const gp = pp[zp],
          Op = pp[zp + 1];
        Op > gp && op & 1 << co[zp] && (Zp < 0 && (Zp = gp), Tp = Op)
      }
      return Zp < 0 ? (gp[0] = 0, gp[1] = 0, 0) : (gp[0] = Zp, gp[1] = Tp - Zp, Tp - Zp)
    }
    class Yo {
      constructor(pp, op) {
        this.dl = pp, this.engine = op, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(pp, op) {
        if (!op) return;
        const gp = op.getProjectionMatrix().m,
          Zp = 0 === Ho && 0 === gp[15],
          Tp = op.globalPosition,
          {
            engine: zp
          } = this,
          Op = Zp ? function(pp, op, gp) {
            return Math.min(Math.abs(pp[0] * op), Math.abs(pp[5] * gp)) / 2
          }(gp, zp.getRenderWidth(), zp.getRenderHeight()) : 0;
        Tp.x === this.eyeX && Tp.y === this.eyeY && Tp.z === this.eyeZ && Op === this.focalPx && Zp === this.culling || (this.epoch++, this.eyeX = Tp.x, this.eyeY = Tp.y, this.eyeZ = Tp.z, this.focalPx = Op, this.culling = Zp);
        const {
          epoch: Dp,
          range: ap
        } = this, Bp = this.dl / 2, Ip = Bp * Math.sqrt(3), lp = pp.data, bp = pp.length;
        let jp = 0;
        for (let Cp = 0; Cp < bp; Cp++) {
          const pp = lp[Cp],
            op = pp._noaFaceGroups;
          if (op && (pp._noaFaceEpoch !== Dp || pp._noaFaceMaterial !== pp.material)) {
            pp._noaFaceEpoch = Dp, pp._noaFaceMaterial = pp.material;
            const gp = pp.Ey,
              zp = gp && 1 === gp.length ? gp[0] : null;
            let lp = -1;
            if (Zp && zp && ((qp = pp.material) && qp.backFaceCulling && (0 === qp.transparencyMode || 1 === qp.transparencyMode))) {
              const gp = pp.position,
                Zp = Tp.x - gp.x,
                zp = Tp.y - gp.y,
                Dp = Tp.z - gp.z,
                ap = Zp - Bp,
                bp = zp - Bp,
                jp = Dp - Bp;
              lp = Po(op, Zp, zp, Dp, wo(Math.sqrt(ap * ap + bp * bp + jp * jp) + Ip, Op))
            }
            if (zp && lp !== pp._noaFaceMask) {
              pp._noaFaceMask = lp;
              let gp = 0,
                Zp = op[6]; - 1 !== lp && (Zp = uo(op, lp, ap), gp = ap[0]), pp._noaFaceCount = Zp, zp.indexStart = 6 * gp, zp.indexCount = 6 * Zp, zp.setBoundingInfo(pp.sK())
            }
          }
          op && 0 === pp._noaFaceCount || (lp[jp++] = pp)
        }
        var qp;
        pp.length = jp
      }
    }
    var xo = gp(43862),
      Qo = gp(42649),
      Eo = gp(65257),
      ho = gp(42655),
      to = gp(42581);
    let eo = 1;
    const fo = new WeakSet;

    function Ko() {
      return eo
    }

    function No() {
      eo = eo >= 1073741823 ? 1 : eo + 1
    }

    function pg(pp) {
      const op = pp.metadata;
      if (!op || !0 !== op[ko.i]) return;
      const gp = op[ko.l],
        Zp = null === gp || void 0 === gp ? void 0 : gp._noaStamps;
      if (!gp || !Zp) return;
      const Tp = gp.entries.indexOf(pp);
      Tp >= 0 && (Zp[Tp] = 0)
    }

    function og(pp) {
      const op = pp.Ey;
      for (let gp = 0; gp < op.length; gp++) {
        const pp = op[gp].Mgp();
        if (pp && !pp.isFrozen) return !1
      }
      for (let gp = 0; gp < op.length; gp++) {
        const pp = op[gp].Mgp();
        pp && fo.add(pp)
      }
      return !0
    }
    let gg = !1;
    const Zg = new WeakSet;

    function Tg(pp, op) {
      const gp = pp[op];
      if ("function" !== typeof gp) throw new Error(`terrainDrawState: Babylon has no ${op} to hook`);
      return gp
    }

    function zg(pp, op, gp, Zp, Tp) {
      const zp = gp.Xl.Vl,
        Op = new Map;
      let Dp = 0;
      const ap = new mo(gp, pp),
        Bp = new Yo(zp, pp.kU());
      ! function(pp) {
        if (Zg.has(pp) || (Zg.add(pp), pp.onContextLostObservable.add(No), pp.Ugp.add(No)), gg) return;
        gg = !0;
        const op = Eo.d.prototype,
          gp = Tg(op, "_markSubMeshesAsDirty");
        Object.assign(op, {
          _markSubMeshesAsDirty(pp) {
            gp.call(this, pp), pg(this)
          }
        });
        const Zp = Tg(to.e.prototype, "_syncParentEnabledState");
        Object.assign(to.e.prototype, {
          _syncParentEnabledState() {
            Zp.call(this), pg(this)
          }
        });
        const Tp = Tg(ho.c.prototype, "resetDrawCache");
        ho.c.prototype.resetDrawCache = function(pp, op) {
          Tp.call(this, pp, op), pg(this.getMesh())
        };
        const zp = Qo.b.prototype,
          Op = Tg(zp, "markDirty");
        zp.markDirty = function(pp) {
          Op.call(this, pp), fo.has(this) && No()
        };
        const Dp = Tg(zp, "_markAllSubMeshesAsDirty");
        Object.assign(zp, {
          _markAllSubMeshesAsDirty(pp) {
            Dp.call(this, pp), fo.has(this) && No()
          }
        })
      }(pp.kU());
      let Ip = new Float64Array(384),
        lp = new Int32Array(64),
        bp = new Uint8Array(64),
        jp = new Float64Array(64),
        qp = new Int32Array(192),
        Cp = 0;
      const ip = [],
        Up = new Float64Array(24),
        rp = () => {
          const pp = ip.pop();
          return void 0 !== pp ? (lp[pp] = 0, pp) : (Cp === lp.length && (Ip = Og(Ip, new Float64Array(2 * Ip.length)), lp = Og(lp, new Int32Array(2 * lp.length)), bp = Og(bp, new Uint8Array(2 * bp.length)), jp = Og(jp, new Float64Array(2 * jp.length)), qp = Og(qp, new Int32Array(2 * qp.length))), Cp++)
        },
        dp = pp => {
          const op = 6 * pp._noaSlot,
            gp = pp.Ygp[0],
            Zp = pp.Ygp[1];
          Ip[op] = gp.x, Ip[op + 1] = gp.y, Ip[op + 2] = gp.z, Ip[op + 3] = Zp.x, Ip[op + 4] = Zp.y, Ip[op + 5] = Zp.z
        },
        Vp = (pp, op, gp) => {
          if (!gp) return ap.see(pp, -1), !1;
          const Zp = Xo(pp);
          return Zp && ap.seeThrough(jp[op]), ap.see(pp, op), !Zp
        };
      let vp = -1;
      return pp.getActiveMeshCandidates = () => {
        const gp = pp.frustumPlanes,
          Zp = op._selectionContent;
        Zp.reset(), (gp => {
          const Zp = pp.frustumPlanes;
          Dp = Dp + 1 | 0 || 1;
          const Tp = op.blocks,
            zp = ap.vl(pp.activeCamera),
            Op = zp && !0;
          if (Op) {
            const op = pp.kU().currentRenderPassId;
            op !== vp && (vp = op, No())
          }
          const Bp = Ko(),
            jp = Op && !1;
          Tp.length > 0 && function(pp, op) {
            for (let gp = 0; gp < 6; gp++) {
              const Zp = pp[gp],
                Tp = Zp.normal;
              op[4 * gp] = Tp.x, op[4 * gp + 1] = Tp.y, op[4 * gp + 2] = Tp.z, op[4 * gp + 3] = Zp.d
            }
          }(Zp, Up);
          const Cp = Ip,
            ip = lp,
            rp = bp;
          for (let pp = 0; pp < Tp.length; pp++) {
            const op = Tp[pp];
            if (!Mo.c.IsInFrustum(op.Ygp, Zp)) continue;
            const Ip = op.entries;
            {
              const pp = op._noaSlots,
                Zp = op._noaStamps,
                Tp = op._noaTerrain;
              for (let op = 0; op < Ip.length; op++) {
                const lp = pp[op];
                if (ip[lp] !== Dp && (ip[lp] = Dp, rp[lp] = Dg(Cp, 6 * lp, Up) ? 1 : 0), 0 === rp[lp]) continue;
                const bp = Ip[op];
                if (Op && Zp[op] === Bp) jp && 1 === Tp[op] && Xo(bp) && 0, ap.see(bp, 1 === Tp[op] ? lp : -1);
                else if (Op) {
                  Zp[op] = Bp;
                  const pp = !0 === bp.metadata[xo.c];
                  Tp[op] = pp ? 1 : 0;
                  const gp = Vp(bp, lp, pp);
                  !pp || gp && og(bp) || (Zp[op] = 0)
                } else zp ? Vp(bp, lp, !0 === bp.metadata[xo.c]) : Jo.e.prototype.push.call(gp, bp)
              }
              continue
            }
          }
          zp && ap.finish(gp, qp)
        })(Zp), Bp.apply(Zp, pp.activeCamera);
        const zp = op.ugp;
        for (let pp = 0; pp < zp.length; pp++) {
          const op = zp[pp];
          op.isEnabled() && Jo.e.prototype.push.call(Zp, op)
        }
        return Tp(Zp, gp), Zp
      }, {
        Qgp: () => ap.culled,
        Vgp: (pp, op) => {
          const Tp = Math.floor(op[0] / zp),
            Dp = Math.floor(op[1] / zp),
            ap = Math.floor(op[2] / zp),
            Bp = `${Tp}|${Dp}|${ap}`;
          let Ip = Op.get(Bp);
          if (!Ip) {
            const pp = [0, 0, 0];
            gp.Egp([Tp * zp - 1, Dp * zp - 1, ap * zp - 1], null, pp), Ip = Object.assign(Zp(pp, zp + 2), {
              hgp: Bp,
              tgp: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: rp()
            }), dp(Ip), jp[Ip._noaSlot] = (0, Lo.h)(Tp, Dp, ap), qp[3 * Ip._noaSlot] = Tp, qp[3 * Ip._noaSlot + 1] = Dp, qp[3 * Ip._noaSlot + 2] = ap, Op.set(Bp, Ip)
          }
          Ip.tgp++, pp.metadata[ko.n] = Ip
        },
        fgp: pp => {
          const op = pp.metadata[ko.n];
          op && (op.tgp--, op.tgp <= 0 && (Op.delete(op.hgp), ip.push(op._noaSlot)), pp.metadata[ko.n] = null)
        },
        Hgp: (pp, op) => {
          const gp = pp,
            Zp = op.metadata[ko.n];
          (gp._noaSlots ??= []).push(Zp._noaSlot), (gp._noaStamps ??= []).push(0), (gp._noaTerrain ??= []).push(0), gp.entries.push(op)
        },
        removeEntry: (pp, op) => {
          const gp = pp,
            Zp = gp.entries,
            Tp = Zp.indexOf(op);
          if (Tp < 0) return;
          const zp = gp._noaSlots,
            Op = gp._noaStamps,
            Dp = gp._noaTerrain,
            ap = Zp.length - 1;
          Zp[Tp] = Zp[ap], zp[Tp] = zp[ap], Op[Tp] = Op[ap], Dp[Tp] = Dp[ap], Zp.pop(), zp.pop(), Op.pop(), Dp.pop()
        },
        Sgp: pp => {
          for (const op of Op.values()) {
            op.Bgp.Ngp(pp), op.agp.Ngp(pp);
            for (const gp of op.Ygp) gp.Ngp(pp);
            dp(op)
          }
        }
      }
    }

    function Og(pp, op) {
      return op.set(pp), op
    }

    function Dg(pp, op, gp) {
      const Zp = pp[op],
        Tp = pp[op + 1],
        zp = pp[op + 2],
        Op = pp[op + 3],
        Dp = pp[op + 4],
        ap = pp[op + 5];
      for (let Bp = 0; Bp < 24; Bp += 4) {
        const pp = gp[Bp],
          op = gp[Bp + 1],
          Ip = gp[Bp + 2];
        if (!(pp * (pp >= 0 ? Op : Zp) + op * (op >= 0 ? Dp : Tp) + Ip * (Ip >= 0 ? ap : zp) + gp[Bp + 3] >= 0)) return !1
      }
      return !0
    }

    function ag(pp, op) {
      const gp = pp.Al,
        Zp = pp.metadata[ko.v] * Math.max(Math.abs(gp.x), Math.abs(gp.y), Math.abs(gp.z)),
        Tp = pp.position;
      for (let zp = 0; zp < 6; zp++) {
        const pp = op[zp],
          gp = pp.normal;
        if (gp.x * Tp.x + gp.y * Tp.y + gp.z * Tp.z + pp.d <= -Zp) return !1
      }
      return !0
    }
    class Bg {
      constructor(pp, op) {
        var gp = pp.ip;
        gp.RP(new so.d(gp));
        var Zp = new Ao.d(ap);
        gp.gZp = Zp, Zp.blocks = [];
        var Tp, zp = {},
          Dp = [];
        this.textPlanes = Dp, this.Qgp = () => Tp.Qgp(), this.Sgp = pp => {
          Ip(Zp, pp), Tp.Sgp(pp)
        }, this.Vgp = (op, gp, Op) => {
          if (!op.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!op.metadata[ko.l] && !op.metadata[ko.f]) {
            if (!gp) {
              var ap = Zp.ugp;
              if (op.metadata[ko.u] && !op.parent) {
                ap = Dp;
                var Ip = op.sK().zZp;
                op.metadata[ko.v] = Ip.center.length() + Ip.radius, op.sG = !0
              }
              return ap.push(op), op.metadata[ko.c] = ap, void(op.metadata[ko.f] = !0)
            }
            var bp = Math.floor(Op[0] / Bp),
              jp = Math.floor(Op[1] / Bp),
              qp = Math.floor(Op[2] / Bp),
              Cp = bp + "|" + jp + "|" + qp,
              ip = zp[Cp];
            if (!ip) {
              var Up = [bp * Bp, jp * Bp, qp * Bp],
                rp = [0, 0, 0];
              pp.sb.Egp(Up, null, rp), ip = lp(rp, Bp), Zp.blocks.push(ip), zp[Cp] = ip, ip.hgp = Cp
            }
            Tp.Vgp(op, Op), Tp.Hgp(ip, op), ip.tgp = (ip.tgp || 0) + 1, op.metadata[ko.l] = ip, op.metadata[ko.i] = !0, op.sG = !0
          }
        }, this.fgp = pp => {
          if (pp.metadata) {
            pp.metadata[ko.f] && ((0, Lo.m)(pp.metadata[ko.c], pp), pp.metadata[ko.f] = !1), pp.metadata[ko.c] === Dp && (pp.sG = !1), pp.metadata[ko.c] = void 0, pp.metadata[ko.v] = void 0;
            var op = pp.metadata[ko.l];
            op && op.entries && (pp.metadata[ko.i] && Tp.removeEntry(op, pp), op.tgp--, op.tgp <= 0 && (delete zp[op.hgp], (0, Lo.m)(Zp.blocks, op))), Tp.fgp(pp), pp.metadata[ko.l] = null, pp.metadata[ko.i] = !1
          }
        }, this.ZZp = function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (pp.metadata[ko.l]) {
            if (pp.metadata[ko.i] === op) return;
            var gp = pp.metadata[ko.l];
            gp && gp.entries && (op ? Tp.Hgp(gp, pp) : Tp.removeEntry(gp, pp)), pp.metadata[ko.i] = op
          } else {
            if (pp.metadata[ko.f] === op) return;
            var zp = pp.metadata[ko.c] || Zp.ugp;
            op ? zp.push(pp) : (0, Lo.m)(zp, pp), pp.metadata[ko.f] = op
          }
        };
        var ap = () => {},
          Bp = op * pp.sb.Xl.Vl,
          Ip = (pp, op) => {
            pp.blocks.forEach((pp => {
              pp.Bgp.Ngp(op), pp.agp.Ngp(op), pp.Ygp.forEach((pp => pp.Ngp(op))), pp.blocks && Ip(pp, op)
            }))
          },
          lp = (pp, op) => {
            var gp = new Op.j(pp[0], pp[1], pp[2]),
              Zp = new Op.j(pp[0] + op, pp[1] + op, pp[2] + op);
            return new yo.d(gp, Zp, void 0, void 0, void 0, ap)
          };
        Tp = zg(gp, Zp, pp.sb, lp, ((pp, op) => {
          for (var gp = 0; gp < Dp.length; gp++) {
            var Zp = Dp[gp];
            Zp.isEnabled(!1) && (ag(Zp, op) && Jo.e.prototype.push.call(pp, Zp))
          }
        }))
      }
    }

    function Ig(pp) {
      const {
        holderPosition: op,
        holderRotation: gp,
        aK: Zp,
        fov: Tp,
        near: zp,
        far: Op
      } = pp.model.zK, Dp = pp.lZp;
      Dp.position.lgp(op[0], op[1], op[2]), Dp.rotation.lgp(gp[0], gp[1], gp[2]);
      const ap = pp.camera;
      ap.position.lgp(Zp[0], Zp[1], Zp[2]), ap.fov = Tp, ap.minZ = zp, ap.maxZ = Op
    }

    function lg(pp) {
      const op = pp.kU(),
        gp = op,
        Zp = gp._gl;
      if (!Zp || gp.qJ < 2 || op.Bx || Zp.getParameter(Zp.DEPTH_BITS) < 24) return !1;
      const Tp = pp._renderingManager,
        zp = Tp.getRenderingGroup(-1),
        Op = Tp.getRenderingGroup(0),
        Dp = Vo.e.prototype.render;
      return zp.render = function(pp, op, gp, Zp, Tp, zp, ap, Bp, Ip) {
        (pp || Op._empty) && Dp.call(this, pp, op, gp, Zp, Tp, zp, ap, Bp, Ip)
      }, Op.render = function(pp, gp, Tp, Op) {
        let ap = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Bp = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          lp = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          bp = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          jp = arguments.length > 8 ? arguments[8] : void 0;
        pp ? Dp.call(this, pp, gp, Tp, Op, ap, Bp, lp, bp, jp) : (op.setAlphaMode(Ip.d.ALPHA_DISABLE), Dp.call(this, null, !1, !1, Op, ap, Bp, lp, !1), zp._empty || (Zp.depthRange(1, 1), Dp.call(zp, null, gp, Tp, Op, ap, Bp, lp, bp, jp), Zp.depthRange(0, 1)), Dp.call(this, null, gp, Tp, Op, !1, !1, !1, bp, jp))
      }, !0
    }

    function bg(pp, op) {
      return [op, Fo.g].map(((op, gp) => {
        const Zp = new Tp.d("light", Op.j.FromArray(op), pp);
        return Zp.diffuse = zp.c.FromArray([1, 1, 1]), Zp.specular = zp.c.FromArray([1, 1, 1]), Zp.intensity = Fo.c[gp], Zp
      }))
    }
    class jg extends ap.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(pp) {
        var op;
        this.heldTexture = pp, this.particleTexture = null !== (op = null === pp || void 0 === pp ? void 0 : pp.mirror) && void 0 !== op ? op : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        pp && (this.particleTexture = null, (0, Bp.v)(this.heldTexture), this.heldTexture = null), super.dispose(pp, op, gp)
      }
    }

    function qg(pp, op, gp, Zp) {
      return op && !op.failed ? op.Nx(gp, Zp) : new jg(gp, Zp, pp)
    }
    const Cg = new WeakMap;

    function ig(pp, op, gp) {
      var Zp;
      let Tp = null !== (Zp = Cg.get(pp)) && void 0 !== Zp ? Zp : null;
      return !Tp && pp.kU().qJ >= 2 && (Tp = new Io(pp, (op => {
        console.error(`Particle programs failed in scene ${pp.uid}: ${op}`)
      })), Cg.set(pp, Tp)), qg(pp, Tp, op, gp)
    }
    const Ug = Zp.b.Zero();
    const rg = {
      UZp: function(pp, op) {
        return new jo(pp, op.fW, {
          preserveDrawingBuffer: op.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      CZp: function(pp, op) {
        ! function(pp, op, gp) {
          const Zp = new So.e(pp.engine);
          pp.ip = Zp, Zp.detachControl(), Zp.autoClear = !1, vo.e.MIN_RENDERINGGROUPS = -1;
          for (let zp = vo.e.MIN_RENDERINGGROUPS; zp <= 1; zp++) Zp.setRenderingOrder(zp, Vo.e.PainterSortCompare, Vo.e.PainterSortCompare, Vo.e.PainterSortCompare);
          Zp.setRenderingAutoClearDepthStencil(0, !1), ro.e.Enabled = !1, pp.aZp = new Bg(pp, Math.round(op.BZp)), pp.lZp = new Uo.d("camHolder", Zp), pp.camera = new io.e("camera", new Op.j(0, 0, 0), Zp), pp.camera.parent = pp.lZp, Ig(pp), (0, Fo.i)(pp, ((pp, op, gp) => (0, Ro.f)(op, gp, pp.ip))), Zp.clearColor = zp.e.FromArray(op.clearColor), Zp.ambientColor = zp.c.FromArray(op.ambientColor);
          const Tp = gp(Zp, op.qZp);
          Zp.onNewLightAddedObservable.add((pp => {
            Tp.some((op => op === pp)) || console.error(`Light "${pp.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Zp.skipPointerMovePicking = !0
        }(pp, op, bg), lg(pp.ip)
      },
      IZp: Ig,
      setBabylonFog: function(pp, op, gp, Zp) {
        const Tp = pp.ip;
        Tp.fogMode = 3, Tp.fogStart = op, Tp.fogEnd = gp, Tp.fogColor.set(Zp[0], Zp[1], Zp[2])
      },
      rZp: function(pp, op, gp) {
        return pp.engine.qJ >= 2 && !pp.dZp && (pp.dZp = new Io(pp.ip, pp.VZp)), qg(pp.ip, pp.dZp, op, gp)
      },
      SZp: function(pp, op) {
        pp.ip.gJ.forEach((gp => {
          if (gp instanceof ao) return void gp.Sgp(op, pp.sb.Cq);
          const Zp = gp;
          if (Zp.emitter.getConnectedParticleSystems)
            for (const pp of Zp._particles) pp.position.set(pp.position.x - op[0], pp.position.y - op[1], pp.position.z - op[2]);
          else {
            if (!Zp.worldOffset) throw new Error("Particle system has no world offset");
            Zp.worldOffset.x = -pp.sb.Cq[0], Zp.worldOffset.y = -pp.sb.Cq[1], Zp.worldOffset.z = -pp.sb.Cq[2]
          }
        }))
      },
      linesFromArrays: function(pp, op, gp) {
        const Zp = new Dp.d(op, pp.ip, null, void 0, void 0, !1);
        return (0, Ro.c)(op, gp, pp.ip, Zp), Zp
      },
      Ggp: pg,
      vZp: function(pp, op) {
        return Ug.origin.Ix(op.origin), Ug.direction.Ix(op.direction), Ug.length = op.length, Ug.epsilon = op.epsilon, Ug.vZp(pp, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);