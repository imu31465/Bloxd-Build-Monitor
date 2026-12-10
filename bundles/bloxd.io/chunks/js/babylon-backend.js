export const id = 0;
export const ids = [0];
export const modules = {
  63992: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      addBabylonLights: () => DI,
      createSceneParticleSystem: () => oI,
      default: () => wI
    });
    var bf = If(63998),
      ef = (If(41323), If(43376), If(41785), If(64007)),
      Lf = If(41721),
      nf = If(41730),
      Ef = If(64014),
      af = If(64023),
      df = If(42588),
      sf = (If(43388), If(64046)),
      Df = If(64033),
      zf = If(42541);
    const uf = new Map([
      [0, zf.e.ALPHA_ONEONE],
      [1, zf.e.ALPHA_COMBINE],
      [2, zf.e.ALPHA_ADD],
      [3, zf.e.ALPHA_MULTIPLY],
      [-1, zf.e.ALPHA_SUBTRACT]
    ]);

    function Xf(ff) {
      var tf;
      return null !== (tf = uf.get(ff)) && void 0 !== tf ? tf : ff
    }
    const of = [3, 2], Cf = new Map;

    function wf(ff) {
      if (4 === ff) return of;
      let tf = Cf.get(ff);
      return tf || (tf = [ff], Cf.set(ff, tf)), tf
    }
    var Uf = If(41197);
    const Jf = 16,
      rf = 256,
      Tf = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Of = 256,
      kf = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        uo: 156,
        remap: 220
      },
      Kf = [kf.colorCount, kf.velocityCount, kf.remapCount, kf.ramp],
      lf = "gpuParticles",
      Bf = "gpuParticlesSummed",
      Qf = kf,
      Yf = ff => ff / 4,
      Af = (ff, tf, If, bf) => Array.from({
        length: tf
      }, ((ef, Lf) => `(${((ff,tf,If)=>0===tf?`${ff} < 1`:tf===If-1?`${ff} >= ${tf}`:`${ff} == ${tf}`)(ff,Lf,tf)} ? ${If(Lf)} : ${bf})`)).join("\n\t\t+ "),
      Sf = (ff, tf, If) => `vec4 ${ff}(int i) {\n\treturn ${Af("i",If,(ff=>`gpuParticleSystem[${tf+ff}]`),"vec4(0.0)")};\n}\n`,
      Vf = `\n${Sf("colorPositionsAt",Yf(Qf.colorPositions),4)}\n${Sf("color1At",Yf(Qf.color1),Jf)}\n${Sf("color2At",Yf(Qf.color2),Jf)}\n${Sf("velocityAt",Yf(Qf.uo),Jf)}\n${Sf("remapStopAt",Yf(Qf.remap),Jf)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Af("j",4,(ff=>`v[${ff}]`),"0.0")};\n}\n`,
      jf = (ff, tf, If, bf) => ff ? `${If}(${bf})` : `gpuParticleSystem[${tf} + ${bf}]`,
      Rf = ff => `gpuParticleSystem[${ff>>2}].${"xyzw"[3&ff]}`,
      Pf = ff => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${Yf(Qf.colorPositions)}\n#define COLOR1 ${Yf(Qf.color1)}\n#define COLOR2 ${Yf(Qf.color2)}\n#define VELOCITY ${Yf(Qf.uo)}\n#define REMAP ${Yf(Qf.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Rf(Qf.gravity)}, ${Rf(Qf.gravity+1)}, ${Rf(Qf.gravity+2)}); }\nint colorCount() { return int(${Rf(Qf.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${Yf(Qf.colorDead)}]; }\nint velocityCount() { return int(${Rf(Qf.velocityCount)}); }\nint remapCount() { return int(${Rf(Qf.remapCount)}); }\n${ff?Vf:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ff?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${jf(ff,"COLOR1","color1At","i")}, ${jf(ff,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${jf(ff,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${jf(ff,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${jf(ff,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${jf(ff,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${jf(ff,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${jf(ff,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${jf(ff,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      yf = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Uf.b.ShadersStore[`${lf}VertexShader`] = Pf(!1), Uf.b.ShadersStore[`${lf}PixelShader`] = yf, Uf.b.ShadersStore[`${Bf}VertexShader`] = Pf(!0), Uf.b.ShadersStore[`${Bf}PixelShader`] = yf;
    const mf = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      hf = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var vf = If(41350);
    class Nf {
      constructor(ff) {
        this.capacity = ff, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const tf = Math.max(1, ff);
        this.records = new Float32Array(16 * tf), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(tf).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ff) {
        const tf = this.capacity;
        for (let If = 0; If < tf; If++) {
          const If = this.cursor;
          if (this.cursor = If + 1 === tf ? 0 : If + 1, this.deaths[If] <= ff) return If
        }
        return -1
      }
      written(ff, tf) {
        this.deaths[ff] = tf, ff >= this.highWater && (this.highWater = ff + 1), this.uploadFrom < 0 ? (this.uploadFrom = ff, this.uploadTo = ff + 1) : ff >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ff + 1) : this.wrapTo = Math.max(this.wrapTo, ff + 1)
      }
      shiftTimes(ff) {
        const tf = this.records,
          If = 16 * this.highWater;
        for (let bf = Tf.time; bf < If; bf += 16) tf[bf] -= ff;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ff) {
        this.uploadFrom >= 0 && (ff(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ff(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ff) {
        let tf = 0;
        for (let If = 0; If < this.highWater; If++) this.deaths[If] > ff && tf++;
        return tf
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Gf = If(64026),
      Zf = If(64040);
    class xf {
      constructor() {
        this.particleEmitterType = new Zf.c, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = nf.n.Zero(), this.worldOffset = new nf.n(0, 0, 0), this.color1 = new Lf.g(1, 1, 1, 1), this.color2 = new Lf.g(1, 1, 1, 1), this.colorDead = new Lf.g(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ff;
        return null !== (ff = Mf(this).direction1) && void 0 !== ff ? ff : nf.n.Zero()
      }
      set direction1(ff) {
        const tf = Mf(this);
        tf.direction1 && (tf.direction1 = ff)
      }
      get direction2() {
        var ff;
        return null !== (ff = Mf(this).direction2) && void 0 !== ff ? ff : nf.n.Zero()
      }
      set direction2(ff) {
        const tf = Mf(this);
        tf.direction2 && (tf.direction2 = ff)
      }
      get minEmitBox() {
        var ff;
        return null !== (ff = Mf(this).minEmitBox) && void 0 !== ff ? ff : nf.n.Zero()
      }
      set minEmitBox(ff) {
        const tf = Mf(this);
        tf.minEmitBox && (tf.minEmitBox = ff)
      }
      get maxEmitBox() {
        var ff;
        return null !== (ff = Mf(this).maxEmitBox) && void 0 !== ff ? ff : nf.n.Zero()
      }
      set maxEmitBox(ff) {
        const tf = Mf(this);
        tf.maxEmitBox && (tf.maxEmitBox = ff)
      }
      createBoxEmitter(ff, tf, If, bf) {
        const ef = new Zf.c;
        return this.particleEmitterType = ef, ef.direction1 = ff, ef.direction2 = tf, ef.minEmitBox = If, ef.maxEmitBox = bf, ef
      }
      addColorGradient(ff, tf, If) {
        return this.colorGradients ??= [], this.colorGradients.push(new Gf.e(ff, tf, If)), this.colorGradients.sort(Wf), this
      }
      removeColorGradient(ff) {
        return qf(this.colorGradients, ff), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ff, tf, If) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Gf.i(ff, tf, If)), this.velocityGradients.sort(Wf), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ff, tf, If) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Gf.i(ff, tf, If)), this.colorRemapGradients.sort(Wf), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ff, tf) {
        return this.rampGradients ??= [], this.rampGradients.push(new Gf.f(ff, tf)), this.rampGradients.sort(Wf), this
      }
      removeRampGradient(ff) {
        return qf(this.rampGradients, ff), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Mf(ff) {
      return ff.particleEmitterType
    }

    function Wf(ff, tf) {
      return ff.gradient < tf.gradient ? -1 : ff.gradient > tf.gradient ? 1 : 0
    }

    function qf(ff, tf) {
      const If = ff ? ff.findIndex((ff => ff.gradient === tf)) : -1;
      If >= 0 && ff.splice(If, 1)
    }
    class gf extends xf {
      constructor(ff, tf, If) {
        super(), this.name = ff, this.host = If, this.onDispose = pf, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = nf.n.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Cz = !1, this.emitterMatrix = new nf.e, this.inverseEmitterMatrix = new nf.e, this.spawned = {
          position: new nf.n,
          direction: new nf.n
        }, this.ring = new Nf(tf)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ff) {
        var tf;
        null === (tf = this.emitterDisposed) || void 0 === tf || tf.remove(), this.emitterDisposed = null, this.emitterValue = ff, ff && Ff(ff) && (this.emitterDisposed = ff.mq.add((() => {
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
        return !this.Cz && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ff;
        let tf = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Cz || (this.Cz = !0, null === (ff = this.emitterDisposed) || void 0 === ff || ff.remove(), this.emitterDisposed = null, tf && ((0, df.w)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ff) {
        const tf = this.emitter;
        return !!tf && !(Ff(tf) && !tf.isEnabled()) && this.animate(ff)
      }
      animate(ff) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const tf = this.updateSpeed * ff;
        let If;
        return this.manualEmitCount > -1 ? (If = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (If = this.emitRate * tf | 0, this.newPartsExcess += this.emitRate * tf - If), this.newPartsExcess > 1 && (If += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (If = 0), this.alive = this.liveUntil > this.time, this.time += tf, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), If > 0 && this.spawn(If), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Cz && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ff;
        return this.started = !1, null === (ff = this.onAnimationEnd) || void 0 === ff || ff.call(this), !!this.Cz || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ff, tf) {
        ff[tf] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ff[tf + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ff[tf + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      gtf(ff, tf) {
        this.emitterValue && Ff(this.emitterValue) ? (this.shift[0] -= ff[0], this.shift[1] -= ff[1], this.shift[2] -= ff[2]) : this.worldOffset.set(-tf[0], -tf[1], -tf[2])
      }
      spawn(ff) {
        var tf, If;
        const bf = this.emitterValue,
          ef = Ff(bf) ? bf.getWorldMatrix() : nf.e.TranslationToRef(bf.x, bf.y, bf.z, this.emitterMatrix);
        ef.invertToRef(this.inverseEmitterMatrix);
        const {
          position: Lf,
          direction: Ef
        } = this.spawned, af = this.spawned, df = this.ring, sf = this.liveUntil <= this.time;
        sf && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, df.restart());
        const {
          records: Df,
          recordBits: zf
        } = df, uf = Tf, Xf = null === (tf = this.getColorGradients()) || void 0 === tf ? void 0 : tf[0], of = Xf ? Xf.color1 : this.color1, Cf = Xf ? null !== (If = Xf.color2) && void 0 !== If ? If : Xf.color1 : this.color2;
        for (let nf = 0; nf < ff; nf++) {
          const ff = df.freeSlot(this.time);
          if (ff < 0) break;
          const tf = (0, vf.m)(this.minLifeTime, this.maxLifeTime),
            If = (0, vf.m)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(ef, Lf, af, !1), this.particleEmitterType.startDirectionFunction(ef, Ef, af, !1, this.inverseEmitterMatrix), 0 === If ? Ef.set(0, 0, 0) : Ef.scaleInPlace(If);
          const bf = (0, vf.m)(this.minSize, this.maxSize);
          sf && 0 === nf && (this.anchor[0] = Lf.x, this.anchor[1] = Lf.y, this.anchor[2] = Lf.z);
          const Xf = 16 * ff;
          Df[Xf + uf.position] = Lf.x - this.anchor[0] - this.shift[0], Df[Xf + uf.position + 1] = Lf.y - this.anchor[1] - this.shift[1], Df[Xf + uf.position + 2] = Lf.z - this.anchor[2] - this.shift[2], Df[Xf + uf.time] = this.time - this.epoch, Df[Xf + uf.direction] = Ef.x, Df[Xf + uf.direction + 1] = Ef.y, Df[Xf + uf.direction + 2] = Ef.z, Df[Xf + uf.lifeTime] = tf, Df[Xf + uf.size] = bf, zf[Xf + uf.seed] = 4294967296 * Math.random() >>> 0;
          const wf = Math.random();
          Df[Xf + uf.colour] = of.r + (Cf.r - of.r) * wf, Df[Xf + uf.colour + 1] = of.g + (Cf.g - of.g) * wf, Df[Xf + uf.colour + 2] = of.b + (Cf.b - of.b) * wf, Df[Xf + uf.colour + 3] = of.a + (Cf.a - of.a) * wf;
          const Uf = this.time + tf;
          Uf > this.liveUntil && (this.liveUntil = Uf), df.written(ff, Uf)
        }
      }
    }

    function pf() {}

    function Ff(ff) {
      return void 0 !== ff.position
    }

    function Hf(ff, tf, If, bf) {
      const ef = kf;
      tf.fill(0), ff.gravity.toArray(tf, ef.gravity), ff.colorDead.toArray(tf, ef.colorDead), If[ef.ramp] = ff.useRampGradients ? 1 : 0;
      const Lf = ff.getColorGradients(),
        nf = et(ff, Lf, "colour", bf);
      If[ef.colorCount] = nf;
      for (let zf = 0; zf < nf; zf++) {
        var Ef;
        const ff = Lf[Lt(Lf, zf)];
        tf[ef.colorPositions + zf] = ff.gradient, ff.color1.toArray(tf, ef.color1 + 4 * zf), (null !== (Ef = ff.color2) && void 0 !== Ef ? Ef : ff.color1).toArray(tf, ef.color2 + 4 * zf)
      }
      const af = ff.getVelocityGradients(),
        df = et(ff, af, "uo", bf);
      If[ef.velocityCount] = df;
      for (let zf = 0; zf < df; zf++) dt(tf, ef.uo + 4 * zf, af[Lt(af, zf)]);
      const sf = ff.useRampGradients ? ff.getColorRemapGradients() : null,
        Df = et(ff, sf, "colour remap", bf);
      If[ef.remapCount] = Df;
      for (let zf = 0; zf < Df; zf++) dt(tf, ef.remap + 4 * zf, sf[Lt(sf, zf)])
    }
    const ft = [];

    function tt(ff, tf) {
      return It(ff, ft), !Et(ft, tf.key) && (tf.key.length = 0, tf.key.push(...ft), tf.key.length > 0 && function(ff, tf) {
        for (let If = 0; If < rf; If++) Gf.m.GetCurrentGradient(If / rf, ff, ((ff, tf, If) => {
          Lf.e.LerpToRef(ff.color, tf.color, If, bt)
        })), tf[4 * If] = 255 * bt.r, tf[4 * If + 1] = 255 * bt.g, tf[4 * If + 2] = 255 * bt.b, tf[4 * If + 3] = 255
      }(ff.getRampGradients(), tf.texels), !0)
    }

    function It(ff, tf) {
      tf.length = 0;
      const If = ff.useRampGradients ? ff.getRampGradients() : null;
      if (null !== If && void 0 !== If && If.length) {
        tf.push(If.length);
        for (const ff of If) tf.push(ff.gradient, ff.color.r, ff.color.g, ff.color.b)
      }
    }
    const bt = new Lf.e;

    function et(ff, tf, If, bf) {
      return tf ? tf.length > Jf ? (bf(`particleStops:${If}`, `GPU particles use the first 2 and last 14 of more than 16 ${If} gradient stops (${ff.name})`), Jf) : tf.length : 0
    }

    function Lt(ff, tf) {
      return tf < 2 || ff.length <= Jf ? tf : ff.length - Jf + tf
    }
    const nt = new Float32Array(284);
    new Uint32Array(nt.buffer);

    function Et(ff, tf) {
      if (ff.length !== tf.length) return !1;
      for (let If = 0; If < ff.length; If++)
        if (ff[If] !== tf[If]) return !1;
      return !0
    }

    function dt(ff, tf, If) {
      var bf;
      ff[tf] = If.gradient, ff[tf + 1] = If.factor1, ff[tf + 2] = null !== (bf = If.factor2) && void 0 !== bf ? bf : If.factor1
    }
    class ct extends gf {
      constructor(ff, tf, If, bf) {
        super(ff, tf, If), this.renderer = If, this.ED = bf, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ff, tf) => {
          const {
            engine: If
          } = this, bf = If._gl;
          If._bindTextureDirectly(bf.TEXTURE_2D, this.records, !0), If._unpackFlipY(!1);
          const ef = this.ring.recordBits;
          for (let Lf = ff; Lf < tf;) {
            const ff = Math.floor(Lf / Of),
              If = Math.min(tf, (ff + 1) * Of);
            bf.texSubImage2D(bf.TEXTURE_2D, 0, Lf % Of * 4, ff, 4 * (If - Lf), 1, bf.RGBA_INTEGER, bf.UNSIGNED_INT, ef, 16 * Lf), Lf = If
          }
          If._bindTextureDirectly(bf.TEXTURE_2D, null)
        }, this.id = ff;
        const ef = bf.mC();
        this.engine = ef;
        const Lf = Math.max(1, tf),
          nf = Math.min(Lf, Of);
        this.records = ef.createRawTexture(null, 4 * nf, Math.ceil(Lf / nf), sf.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, sf.e.TEXTURE_NEAREST_SAMPLINGMODE, null, sf.e.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.ED.getAnimationRatio() || 1;
        const tf = this.ED.getFrameId();
        if (tf === this.animatedFrame) return !1;
        const If = super.animate(ff);
        return If && (this.animatedFrame = tf, this.ring.takeUploads(this.uploadSlots)), If
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ff) {
        Hf(this, this.uniforms, this.uniformBits, ff);
        for (const If of Kf) this.uniforms[If] = this.uniformBits[If];
        var tf;
        tt(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (tf = this.ramp) || void 0 === tf || tf.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Df.e.CreateRGBATexture(this.rampTexels.texels, rf, 1, this.ED, !1, !1, sf.e.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ff;
        this.records.dispose(), null === (ff = this.ramp) || void 0 === ff || ff.dispose(), this.ramp = null
      }
    }
    const st = "the context was lost before the programs linked";
    class Dt {
      constructor(ff, tf) {
        this.ED = ff, this.reportFailure = tf, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = lf, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const tf = new Set;
          return (If, bf) => {
            tf.has(If) || (tf.add(If), console.warn(ff + bf))
          }
        }(), this.engine = ff.mC(), this.whiteRamp = Df.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ff, !1, !1, sf.e.TEXTURE_NEAREST_SAMPLINGMODE);
        const If = this.linkPair(lf),
          bf = null !== If && If !== st ? this.linkPair(Bf) : If;
        null === bf && null !== If ? (console.warn(`GPU particles link their fallback here: ${If}`), this.reportFailure(If, !0)) : null !== bf && this.fail(bf === st ? st : null !== If && void 0 !== If ? If : bf)
      }
      rM(ff, tf) {
        const If = Of * this.engine.getCaps().maxTextureSize;
        tf > If && this.warnOnce(`capacity:${ff}`, `particle system ${ff} holds ${If} particles, not ${tf}: its records texture's limit`);
        const bf = new ct(ff, Math.min(tf, If), this, this.ED);
        return this.ED.addParticleSystem(bf), bf
      }
      canDraw(ff) {
        var tf, If;
        if (this.failed || null === (tf = ff.texture) || void 0 === tf || null === (If = tf.mirror) || void 0 === If || !If.isReady()) return !1;
        for (const bf of wf(ff.blendMode))
          if (!this.effectFor(bf).isReady()) return !1;
        return !0
      }
      disposeStopped(ff) {
        this.ED._toBeDisposed.push(ff)
      }
      remove(ff) {
        this.ED.removeParticleSystem(ff), ff.releaseGl()
      }
      render(ff) {
        var tf;
        if (!ff.isReady() || !ff.hasLiveParticles()) return 0;
        const {
          engine: If,
          ED: bf,
          frame: ef
        } = this;
        ff.prepareDraw(this.warnOnce), ff.drawOffset(ef, 0), ef[3] = ff.drawTime();
        const Lf = ff.ring.drawStart(),
          nf = ff.ring.drawCount(),
          Ef = null !== (tf = ff.ramp) && void 0 !== tf ? tf : this.whiteRamp;
        If.setState(!1);
        for (const af of wf(ff.blendMode)) {
          const tf = this.effectFor(af);
          If.enableEffect(tf), tf.setTexture("gpuParticleTexture", ff.texture.mirror), tf.setTexture("gpuParticleRampTexture", Ef), tf._bindTexture("gpuParticleRecords", ff.records), tf.setMatrix("gpuParticleView", bf.getViewMatrix()), tf.setMatrix("gpuParticleProjection", bf.getProjectionMatrix()), tf.setFloatArray4("gpuParticleSystem", ff.uniforms), tf.setFloat4("gpuParticleFrame", ef[0], ef[1], ef[2], ef[3]), tf.setFloat2("gpuParticleRange", Lf, nf), tf.setFloat("gpuParticleRamp", ff.uniforms[kf.ramp]), If.bindBuffers(this.vertexBuffers, null, tf), If.setAlphaMode(Xf(af)), If.drawArraysType(sf.e.MATERIAL_TriangleStripDrawMode, 0, 4, nf), tf._bindTexture("gpuParticleRecords", null)
        }
        return If.setAlphaMode(sf.e.ALPHA_DISABLE), nf
      }
      linkPair(ff) {
        this.shader = ff, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(ff, ""), this.multiplyEffect = this.createEffect(ff, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(ff) {
        const tf = ff.getPipelineContext(),
          If = this.gl();
        If && null === this.pairFailure && (!tf || tf.isParallelCompiled && !tf.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : tf.isParallelCompiled && tf.program && (If.getProgramParameter(tf.program, If.LINK_STATUS) || this.programFailed(function(ff, tf, If) {
          if (ff.isContextLost()) return st;
          for (const [bf, ef] of [
              ["VERTEX SHADER", tf.vertexShader],
              ["FRAGMENT SHADER", tf.fragmentShader]
            ]) {
            const tf = ef && !ff.getShaderParameter(ef, ff.COMPILE_STATUS) ? ff.getShaderInfoLog(ef) : null;
            if (tf) return `${bf} ${tf}`
          }
          return ff.getProgramInfoLog(If) || "a program did not link"
        }(If, tf, tf.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ff) {
        return 3 === ff ? this.multiplyEffect : this.effect
      }
      createEffect(ff, tf) {
        return this.engine.createEffect(ff, [], mf, hf, tf, void 0, void 0, ((tf, If) => {
          var bf;
          ff === this.shader && this.programFailed(null !== (bf = this.gl()) && void 0 !== bf && bf.isContextLost() ? st : function(ff) {
            const tf = ff.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(tf) ? "a program failed, its log not in this browser's stack" : tf.replace(/^Error: /, "")
          }(If))
        }))
      }
      programFailed(ff) {
        this.linkingPair ? this.pairFailure ??= ff : this.fail(ff)
      }
      fail(ff) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ff}`), this.reportFailure(ff, !1);
          for (const ff of this.ED.zK.slice()) ff instanceof ct && ff.disposeOnStop && ff.dispose()
        }
      }
    }
    var zt = If(41153);
    class ut extends zt.d {
      createEffect() {
        const ff = super.createEffect(...arguments);
        return ot(ff), Xt.has(ff) || (Xt.add(ff), ff.onCompileObservable.add((() => {
          ot(ff)
        }))), ff
      }
    }
    const Xt = new WeakSet;

    function ot(ff) {
      ff._vertexSourceCodeBeforeMigration = "", ff._fragmentSourceCodeBeforeMigration = ""
    }
    var Ct = If(41552),
      wt = If(42459),
      Ut = If(41299),
      Jt = If(41504),
      rt = If(41500),
      Tt = If(41432),
      Ot = If(43435),
      kt = If(42778),
      Kt = If(64055),
      lt = If(64059),
      Bt = If(64064),
      Qt = If(41452),
      Yt = If(42729),
      At = If(42720),
      St = If(41653);
    new Uint8Array(0), new Uint8Array(0);
    const Vt = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function jt(ff) {
      if (ff.visibility < 1 || !ff.isVisible || !ff.isEnabled() || ff.metadata[Vt] || !ff.isReady()) return !0;
      const tf = ff.sK;
      if (!tf || 0 === tf.length) return !0;
      for (let If = 0; If < tf.length; If++) {
        const bf = tf[If],
          ef = bf.EIf();
        if (!ef || !ef.isReadyForSubMesh(ff, bf, !1)) return !0
      }
      return !1
    }
    class Rt {
      constructor(ff, tf) {
        this.FD = ff, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, tf.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      xs(ff) {
        var tf;
        const If = this.armed;
        if (this.armed = !1, this.vis = null, !If) return !1;
        this.culled = 0;
        const {
          FD: bf
        } = this, ef = null === (tf = bf.WK) || void 0 === tf ? void 0 : tf.visibility;
        if (!ef || !ff || bf.Hs.qB) return !1;
        if (!(bf.nD.cIf[0] >= 4)) return !1;
        const Lf = ff.getProjectionMatrix().m;
        if (0 !== Lf[15]) return !1;
        const nf = bf.mu,
          Ef = ff.globalPosition,
          af = this.eye;
        return af[0] = Ef.x + nf[0], af[1] = Ef.y + nf[1], af[2] = Ef.z + nf[2], !!ef.eyeClear(af[0], af[1], af[2], ff.minZ, Lf, bf.nD) && (this.vis = ef, this.passable.clear(), this.count = 0, !0)
      }
      see(ff, tf) {
        const If = this.count++;
        if (If === this.cellSlots.length) {
          const ff = new Int32Array(2 * If);
          ff.set(this.cellSlots), this.cellSlots = ff
        }
        this.cellSlots[If] = tf, this.meshes[If] = ff
      }
      seeThrough(ff) {
        this.passable.add(ff)
      }
      finish(ff, tf) {
        const {
          vis: If,
          eye: bf,
          meshes: ef,
          count: Lf,
          cellSlots: nf
        } = this, {
          nD: Ef
        } = this.FD, [af, df] = Ef.cIf, sf = null !== If && If.update(bf[0], bf[1], bf[2], Ef.Zs, af, df, this.passable);
        let Df = 0;
        for (let zf = 0; zf < Lf; zf++) {
          const bf = ef[zf];
          if (sf) {
            const ff = 3 * nf[zf];
            if (ff >= 0 && !If.isDrawn(tf[ff], tf[ff + 1], tf[ff + 2])) {
              Df++;
              continue
            }
          }
          Qt.e.prototype.push.call(ff, bf)
        }
        ef.fill(null, 0, Lf), this.count = 0, this.vis = null, this.culled = Df
      }
    }
    const Pt = [0, 2, 4, 1, 3, 5, 0, 2],
      yt = [1, 0, 3, 2, 5, 4];
    for (let UI = 6; UI < Pt.length; UI++)
      if (Pt[UI] !== Pt[UI - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const mt = Pt.length + 1;
    (() => {
      const ff = [];
      for (let tf = 0; tf < 6; tf++) ff[Pt[tf]] = tf
    })();

    function ht(ff, tf) {
      return .0625 + .015625 * ff * ff / tf
    }

    function vt(ff, tf, If, bf, ef) {
      const Lf = mt;
      return function(ff, tf, If, bf, ef, Lf, nf, Ef, af, df) {
        return (nf <= ff - df ? 0 : 1) | (nf >= tf + df ? 0 : 2) | (Ef <= If - df ? 0 : 4) | (Ef >= bf + df ? 0 : 8) | (af <= ef - df ? 0 : 16) | (af >= Lf + df ? 0 : 32)
      }(ff[Lf], ff[Lf + 1], ff[Lf + 2], ff[Lf + 3], ff[Lf + 4], ff[Lf + 5], tf, If, bf, ef)
    }(() => {
      const ff = [];
      for (let tf = 0; tf < Pt.length; tf++) {
        let If = 0;
        for (let bf = tf + 1; bf <= Pt.length; bf++) {
          const ef = 1 << Pt[bf - 1];
          if (If & ef) break;
          If |= ef, ff.push({
            start: tf,
            end: bf,
            hb: If
          })
        }
      }
    })();
    let Nt = 0;

    function Gt(ff, tf, If) {
      let bf = -1,
        ef = 0;
      for (let Lf = 0; Lf < 6; Lf++) {
        const If = ff[Lf],
          nf = ff[Lf + 1];
        nf > If && tf & 1 << yt[Lf] && (bf < 0 && (bf = If), ef = nf)
      }
      return bf < 0 ? (If[0] = 0, If[1] = 0, 0) : (If[0] = bf, If[1] = ef - bf, ef - bf)
    }
    class Zt {
      constructor(ff, tf) {
        this.Gs = ff, this.engine = tf, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ff, tf) {
        if (!tf) return;
        const If = tf.getProjectionMatrix().m,
          bf = 0 === Nt && 0 === If[15],
          ef = tf.globalPosition,
          {
            engine: Lf
          } = this,
          nf = bf ? function(ff, tf, If) {
            return Math.min(Math.abs(ff[0] * tf), Math.abs(ff[5] * If)) / 2
          }(If, Lf.getRenderWidth(), Lf.getRenderHeight()) : 0;
        ef.x === this.eyeX && ef.y === this.eyeY && ef.z === this.eyeZ && nf === this.focalPx && bf === this.culling || (this.epoch++, this.eyeX = ef.x, this.eyeY = ef.y, this.eyeZ = ef.z, this.focalPx = nf, this.culling = bf);
        const {
          epoch: Ef,
          range: af
        } = this, df = this.Gs / 2, sf = df * Math.sqrt(3), Df = ff.data, zf = ff.length;
        let uf = 0;
        for (let of = 0; of < zf; of ++) {
          const ff = Df[of],
            tf = ff._noaFaceGroups;
          if (tf && (ff._noaFaceEpoch !== Ef || ff._noaFaceMaterial !== ff.material)) {
            ff._noaFaceEpoch = Ef, ff._noaFaceMaterial = ff.material;
            const If = ff.sK,
              Lf = If && 1 === If.length ? If[0] : null;
            let Df = -1;
            if (bf && Lf && ((Xf = ff.material) && Xf.backFaceCulling && (0 === Xf.transparencyMode || 1 === Xf.transparencyMode))) {
              const If = ff.position,
                bf = ef.x - If.x,
                Lf = ef.y - If.y,
                Ef = ef.z - If.z,
                af = bf - df,
                zf = Lf - df,
                uf = Ef - df;
              Df = vt(tf, bf, Lf, Ef, ht(Math.sqrt(af * af + zf * zf + uf * uf) + sf, nf))
            }
            if (Lf && Df !== ff._noaFaceMask) {
              ff._noaFaceMask = Df;
              let If = 0,
                bf = tf[6]; - 1 !== Df && (bf = Gt(tf, Df, af), If = af[0]), ff._noaFaceCount = bf, Lf.indexStart = 6 * If, Lf.indexCount = 6 * bf, Lf.setBoundingInfo(ff.FW())
            }
          }
          tf && 0 === ff._noaFaceCount || (Df[uf++] = ff)
        }
        var Xf;
        ff.length = uf
      }
    }
    var xt = If(42739),
      it = If(41630),
      Mt = If(64071),
      Wt = If(41638),
      qt = If(41570);
    let gt = 1;
    const pt = new WeakSet;

    function Ft() {
      return gt
    }

    function Ht() {
      gt = gt >= 1073741823 ? 1 : gt + 1
    }

    function fI(ff) {
      const tf = ff.metadata;
      if (!tf || !0 !== tf[At.f]) return;
      const If = tf[At.g],
        bf = null === If || void 0 === If ? void 0 : If._noaStamps;
      if (!If || !bf) return;
      const ef = If.entries.indexOf(ff);
      ef >= 0 && (bf[ef] = 0)
    }

    function tI(ff) {
      const tf = ff.sK;
      for (let If = 0; If < tf.length; If++) {
        const ff = tf[If].EIf();
        if (ff && !ff.isFrozen) return !1
      }
      for (let If = 0; If < tf.length; If++) {
        const ff = tf[If].EIf();
        ff && pt.add(ff)
      }
      return !0
    }
    let II = !1;
    const bI = new WeakSet;

    function eI(ff, tf) {
      const If = ff[tf];
      if ("function" !== typeof If) throw new Error(`terrainDrawState: Babylon has no ${tf} to hook`);
      return If
    }

    function LI(ff, tf, If, bf, ef) {
      const Lf = If.nD.Zs,
        nf = new Map;
      let Ef = 0;
      const af = new Rt(If, ff),
        df = new Zt(Lf, ff.mC());
      ! function(ff) {
        if (bI.has(ff) || (bI.add(ff), ff.onContextLostObservable.add(Ht), ff.Gtf.add(Ht)), II) return;
        II = !0;
        const tf = Mt.e.prototype,
          If = eI(tf, "_markSubMeshesAsDirty");
        Object.assign(tf, {
          _markSubMeshesAsDirty(ff) {
            If.call(this, ff), fI(this)
          }
        });
        const bf = eI(qt.d.prototype, "_syncParentEnabledState");
        Object.assign(qt.d.prototype, {
          _syncParentEnabledState() {
            bf.call(this), fI(this)
          }
        });
        const ef = eI(Wt.d.prototype, "resetDrawCache");
        Wt.d.prototype.resetDrawCache = function(ff, tf) {
          ef.call(this, ff, tf), fI(this.getMesh())
        };
        const Lf = it.b.prototype,
          nf = eI(Lf, "markDirty");
        Lf.markDirty = function(ff) {
          nf.call(this, ff), pt.has(this) && Ht()
        };
        const Ef = eI(Lf, "_markAllSubMeshesAsDirty");
        Object.assign(Lf, {
          _markAllSubMeshesAsDirty(ff) {
            Ef.call(this, ff), pt.has(this) && Ht()
          }
        })
      }(ff.mC());
      let sf = new Float64Array(384),
        Df = new Int32Array(64),
        zf = new Uint8Array(64),
        uf = new Float64Array(64),
        Xf = new Int32Array(192),
        of = 0;
      const Cf = [],
        wf = new Float64Array(24),
        Uf = () => {
          const ff = Cf.pop();
          return void 0 !== ff ? (Df[ff] = 0, ff) : (of === Df.length && (sf = nI(sf, new Float64Array(2 * sf.length)), Df = nI(Df, new Int32Array(2 * Df.length)), zf = nI(zf, new Uint8Array(2 * zf.length)), uf = nI(uf, new Float64Array(2 * uf.length)), Xf = nI(Xf, new Int32Array(2 * Xf.length))), of ++)
        },
        Jf = ff => {
          const tf = 6 * ff._noaSlot,
            If = ff.wIf[0],
            bf = ff.wIf[1];
          sf[tf] = If.x, sf[tf + 1] = If.y, sf[tf + 2] = If.z, sf[tf + 3] = bf.x, sf[tf + 4] = bf.y, sf[tf + 5] = bf.z
        },
        rf = (ff, tf, If) => {
          if (!If) return af.see(ff, -1), !1;
          const bf = jt(ff);
          return bf && af.seeThrough(uf[tf]), af.see(ff, tf), !bf
        };
      let Tf = -1;
      return ff.getActiveMeshCandidates = () => {
        const If = ff.frustumPlanes,
          bf = tf._selectionContent;
        bf.reset(), (If => {
          const bf = ff.frustumPlanes;
          Ef = Ef + 1 | 0 || 1;
          const ef = tf.blocks,
            Lf = af.xs(ff.activeCamera),
            nf = Lf && !0;
          if (nf) {
            const tf = ff.mC().currentRenderPassId;
            tf !== Tf && (Tf = tf, Ht())
          }
          const df = Ft(),
            uf = nf && !1;
          ef.length > 0 && function(ff, tf) {
            for (let If = 0; If < 6; If++) {
              const bf = ff[If],
                ef = bf.normal;
              tf[4 * If] = ef.x, tf[4 * If + 1] = ef.y, tf[4 * If + 2] = ef.z, tf[4 * If + 3] = bf.d
            }
          }(bf, wf);
          const of = sf, Cf = Df, Uf = zf;
          for (let ff = 0; ff < ef.length; ff++) {
            const tf = ef[ff];
            if (!St.b.IsInFrustum(tf.wIf, bf)) continue;
            const sf = tf.entries;
            {
              const ff = tf._noaSlots,
                bf = tf._noaStamps,
                ef = tf._noaTerrain;
              for (let tf = 0; tf < sf.length; tf++) {
                const Df = ff[tf];
                if (Cf[Df] !== Ef && (Cf[Df] = Ef, Uf[Df] = EI(of, 6 * Df, wf) ? 1 : 0), 0 === Uf[Df]) continue;
                const zf = sf[tf];
                if (nf && bf[tf] === df) uf && 1 === ef[tf] && jt(zf) && 0, af.see(zf, 1 === ef[tf] ? Df : -1);
                else if (nf) {
                  bf[tf] = df;
                  const ff = !0 === zf.metadata[xt.c];
                  ef[tf] = ff ? 1 : 0;
                  const If = rf(zf, Df, ff);
                  !ff || If && tI(zf) || (bf[tf] = 0)
                } else Lf ? rf(zf, Df, !0 === zf.metadata[xt.c]) : Qt.e.prototype.push.call(If, zf)
              }
              continue
            }
          }
          Lf && af.finish(If, Xf)
        })(bf), df.apply(bf, ff.activeCamera);
        const Lf = tf.CIf;
        for (let ff = 0; ff < Lf.length; ff++) {
          const tf = Lf[ff];
          tf.isEnabled() && Qt.e.prototype.push.call(bf, tf)
        }
        return ef(bf, If), bf
      }, {
        JIf: () => af.culled,
        Wtf: (ff, tf) => {
          const ef = Math.floor(tf[0] / Lf),
            Ef = Math.floor(tf[1] / Lf),
            af = Math.floor(tf[2] / Lf),
            df = `${ef}|${Ef}|${af}`;
          let sf = nf.get(df);
          if (!sf) {
            const ff = [0, 0, 0];
            If.rIf([ef * Lf - 1, Ef * Lf - 1, af * Lf - 1], null, ff), sf = Object.assign(bf(ff, Lf + 2), {
              TIf: df,
              OIf: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: Uf()
            }), Jf(sf), uf[sf._noaSlot] = (0, Yt.j)(ef, Ef, af), Xf[3 * sf._noaSlot] = ef, Xf[3 * sf._noaSlot + 1] = Ef, Xf[3 * sf._noaSlot + 2] = af, nf.set(df, sf)
          }
          sf.OIf++, ff.metadata[At.i] = sf
        },
        kIf: ff => {
          const tf = ff.metadata[At.i];
          tf && (tf.OIf--, tf.OIf <= 0 && (nf.delete(tf.TIf), Cf.push(tf._noaSlot)), ff.metadata[At.i] = null)
        },
        oIf: (ff, tf) => {
          const If = ff,
            bf = tf.metadata[At.i];
          (If._noaSlots ??= []).push(bf._noaSlot), (If._noaStamps ??= []).push(0), (If._noaTerrain ??= []).push(0), If.entries.push(tf)
        },
        removeEntry: (ff, tf) => {
          const If = ff,
            bf = If.entries,
            ef = bf.indexOf(tf);
          if (ef < 0) return;
          const Lf = If._noaSlots,
            nf = If._noaStamps,
            Ef = If._noaTerrain,
            af = bf.length - 1;
          bf[ef] = bf[af], Lf[ef] = Lf[af], nf[ef] = nf[af], Ef[ef] = Ef[af], bf.pop(), Lf.pop(), nf.pop(), Ef.pop()
        },
        gtf: ff => {
          for (const tf of nf.values()) {
            tf.jtf.lIf(ff), tf.Vtf.lIf(ff);
            for (const If of tf.wIf) If.lIf(ff);
            Jf(tf)
          }
        }
      }
    }

    function nI(ff, tf) {
      return tf.set(ff), tf
    }

    function EI(ff, tf, If) {
      const bf = ff[tf],
        ef = ff[tf + 1],
        Lf = ff[tf + 2],
        nf = ff[tf + 3],
        Ef = ff[tf + 4],
        af = ff[tf + 5];
      for (let df = 0; df < 24; df += 4) {
        const ff = If[df],
          tf = If[df + 1],
          sf = If[df + 2];
        if (!(ff * (ff >= 0 ? nf : bf) + tf * (tf >= 0 ? Ef : ef) + sf * (sf >= 0 ? af : Lf) + If[df + 3] >= 0)) return !1
      }
      return !0
    }

    function aI(ff, tf) {
      const If = ff.ps,
        bf = ff.metadata[At.o] * Math.max(Math.abs(If.x), Math.abs(If.y), Math.abs(If.z)),
        ef = ff.position;
      for (let Lf = 0; Lf < 6; Lf++) {
        const ff = tf[Lf],
          If = ff.normal;
        if (If.x * ef.x + If.y * ef.y + If.z * ef.z + ff.d <= -bf) return !1
      }
      return !0
    }
    class dI {
      constructor(ff, tf) {
        var If = ff.ED;
        If.JN(new Bt.d(If));
        var bf = new Kt.c(af);
        If.YIf = bf, bf.blocks = [];
        var ef, Lf = {},
          Ef = [];
        this.textPlanes = Ef, this.JIf = () => ef.JIf(), this.gtf = ff => {
          sf(bf, ff), ef.gtf(ff)
        }, this.Wtf = (tf, If, nf) => {
          if (!tf.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!tf.metadata[At.g] && !tf.metadata[At.e]) {
            if (!If) {
              var af = bf.CIf;
              if (tf.metadata[At.m] && !tf.parent) {
                af = Ef;
                var sf = tf.FW().VIf;
                tf.metadata[At.o] = sf.center.length() + sf.radius, tf.Qy = !0
              }
              return af.push(tf), tf.metadata[At.d] = af, void(tf.metadata[At.e] = !0)
            }
            var zf = Math.floor(nf[0] / df),
              uf = Math.floor(nf[1] / df),
              Xf = Math.floor(nf[2] / df),
              of = zf + "|" + uf + "|" + Xf,
              Cf = Lf[of];
            if (!Cf) {
              var wf = [zf * df, uf * df, Xf * df],
                Uf = [0, 0, 0];
              ff.FD.rIf(wf, null, Uf), Cf = Df(Uf, df), bf.blocks.push(Cf), Lf[of] = Cf, Cf.TIf = of
            }
            ef.Wtf(tf, nf), ef.oIf(Cf, tf), Cf.OIf = (Cf.OIf || 0) + 1, tf.metadata[At.g] = Cf, tf.metadata[At.f] = !0, tf.Qy = !0
          }
        }, this.kIf = ff => {
          if (ff.metadata) {
            ff.metadata[At.e] && ((0, Yt.n)(ff.metadata[At.d], ff), ff.metadata[At.e] = !1), ff.metadata[At.d] === Ef && (ff.Qy = !1), ff.metadata[At.d] = void 0, ff.metadata[At.o] = void 0;
            var tf = ff.metadata[At.g];
            tf && tf.entries && (ff.metadata[At.f] && ef.removeEntry(tf, ff), tf.OIf--, tf.OIf <= 0 && (delete Lf[tf.TIf], (0, Yt.n)(bf.blocks, tf))), ef.kIf(ff), ff.metadata[At.g] = null, ff.metadata[At.f] = !1
          }
        }, this.AIf = function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ff.metadata[At.g]) {
            if (ff.metadata[At.f] === tf) return;
            var If = ff.metadata[At.g];
            If && If.entries && (tf ? ef.oIf(If, ff) : ef.removeEntry(If, ff)), ff.metadata[At.f] = tf
          } else {
            if (ff.metadata[At.e] === tf) return;
            var Lf = ff.metadata[At.d] || bf.CIf;
            tf ? Lf.push(ff) : (0, Yt.n)(Lf, ff), ff.metadata[At.e] = tf
          }
        };
        var af = () => {},
          df = tf * ff.FD.nD.Zs,
          sf = (ff, tf) => {
            ff.blocks.forEach((ff => {
              ff.jtf.lIf(tf), ff.Vtf.lIf(tf), ff.wIf.forEach((ff => ff.lIf(tf))), ff.blocks && sf(ff, tf)
            }))
          },
          Df = (ff, tf) => {
            var If = new nf.n(ff[0], ff[1], ff[2]),
              bf = new nf.n(ff[0] + tf, ff[1] + tf, ff[2] + tf);
            return new lt.b(If, bf, void 0, void 0, void 0, af)
          };
        ef = LI(If, bf, ff.FD, Df, ((ff, tf) => {
          for (var If = 0; If < Ef.length; If++) {
            var bf = Ef[If];
            bf.isEnabled(!1) && (aI(bf, tf) && Qt.e.prototype.push.call(ff, bf))
          }
        }))
      }
    }

    function cI(ff) {
      const {
        holderPosition: tf,
        holderRotation: If,
        vW: bf,
        fov: ef,
        near: Lf,
        far: nf
      } = ff.model.jW, Ef = ff.hIf;
      Ef.position.Ptf(tf[0], tf[1], tf[2]), Ef.rotation.Ptf(If[0], If[1], If[2]);
      const af = ff.camera;
      af.position.Ptf(bf[0], bf[1], bf[2]), af.fov = ef, af.minZ = Lf, af.maxZ = nf
    }

    function sI(ff) {
      const tf = ff.mC(),
        If = tf,
        bf = If._gl;
      if (!bf || If.lK < 2 || tf.Kx || bf.getParameter(bf.DEPTH_BITS) < 24) return !1;
      const ef = ff._renderingManager,
        Lf = ef.getRenderingGroup(-1),
        nf = ef.getRenderingGroup(0),
        Ef = Jt.b.prototype.render;
      return Lf.render = function(ff, tf, If, bf, ef, Lf, af, df, sf) {
        (ff || nf._empty) && Ef.call(this, ff, tf, If, bf, ef, Lf, af, df, sf)
      }, nf.render = function(ff, If, ef, nf) {
        let af = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          df = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Df = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          zf = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          uf = arguments.length > 8 ? arguments[8] : void 0;
        ff ? Ef.call(this, ff, If, ef, nf, af, df, Df, zf, uf) : (tf.setAlphaMode(sf.e.ALPHA_DISABLE), Ef.call(this, null, !1, !1, nf, af, df, Df, !1), Lf._empty || (bf.depthRange(1, 1), Ef.call(Lf, null, If, ef, nf, af, df, Df, zf, uf), bf.depthRange(0, 1)), Ef.call(this, null, If, ef, nf, !1, !1, !1, zf, uf))
      }, !0
    }

    function DI(ff, tf) {
      return [tf, kt.g].map(((tf, If) => {
        const bf = new ef.c("light", nf.n.FromArray(tf), ff);
        return bf.diffuse = Lf.e.FromArray([1, 1, 1]), bf.specular = Lf.e.FromArray([1, 1, 1]), bf.intensity = kt.d[If], bf
      }))
    }
    class zI extends af.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ff) {
        var tf;
        this.heldTexture = ff, this.particleTexture = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.mirror) && void 0 !== tf ? tf : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ff && (this.particleTexture = null, (0, df.w)(this.heldTexture), this.heldTexture = null), super.dispose(ff, tf, If)
      }
    }

    function uI(ff, tf, If, bf) {
      return tf && !tf.failed ? tf.rM(If, bf) : new zI(If, bf, ff)
    }
    const XI = new WeakMap;

    function oI(ff, tf, If) {
      var bf;
      let ef = null !== (bf = XI.get(ff)) && void 0 !== bf ? bf : null;
      return !ef && ff.mC().lK >= 2 && (ef = new Dt(ff, (tf => {
        console.error(`Particle programs failed in scene ${ff.uid}: ${tf}`)
      })), XI.set(ff, ef)), uI(ff, ef, tf, If)
    }
    const CI = bf.d.Zero();
    const wI = {
      xIf: function(ff, tf) {
        return new ut(ff, tf.lR, {
          preserveDrawingBuffer: tf.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      GIf: function(ff, tf) {
        ! function(ff, tf, If) {
          const bf = new Tt.d(ff.engine);
          ff.ED = bf, bf.detachControl(), bf.autoClear = !1, rt.b.MIN_RENDERINGGROUPS = -1;
          for (let Lf = rt.b.MIN_RENDERINGGROUPS; Lf <= 1; Lf++) bf.setRenderingOrder(Lf, Jt.b.PainterSortCompare, Jt.b.PainterSortCompare, Jt.b.PainterSortCompare);
          bf.setRenderingAutoClearDepthStencil(0, !1), Ut.e.Enabled = !1, ff.PIf = new dI(ff, Math.round(tf.yIf)), ff.hIf = new wt.e("camHolder", bf), ff.camera = new Ct.b("camera", new nf.n(0, 0, 0), bf), ff.camera.parent = ff.hIf, cI(ff), (0, kt.h)(ff, ((ff, tf, If) => (0, Ot.g)(tf, If, ff.ED))), bf.clearColor = Lf.g.FromArray(tf.clearColor), bf.ambientColor = Lf.e.FromArray(tf.ambientColor);
          const ef = If(bf, tf.NIf);
          bf.onNewLightAddedObservable.add((ff => {
            ef.some((tf => tf === ff)) || console.error(`Light "${ff.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), bf.skipPointerMovePicking = !0
        }(ff, tf, DI), sI(ff.ED)
      },
      mIf: cI,
      setBabylonFog: function(ff, tf, If, bf) {
        const ef = ff.ED;
        ef.fogMode = 3, ef.fogStart = tf, ef.fogEnd = If, ef.fogColor.set(bf[0], bf[1], bf[2])
      },
      iIf: function(ff, tf, If) {
        return ff.engine.lK >= 2 && !ff.MIf && (ff.MIf = new Dt(ff.ED, ff.WIf)), uI(ff.ED, ff.MIf, tf, If)
      },
      gIf: function(ff, tf) {
        ff.ED.zK.forEach((If => {
          if (If instanceof ct) return void If.gtf(tf, ff.FD.mu);
          const bf = If;
          if (bf.emitter.getConnectedParticleSystems)
            for (const ff of bf._particles) ff.position.set(ff.position.x - tf[0], ff.position.y - tf[1], ff.position.z - tf[2]);
          else {
            if (!bf.worldOffset) throw new Error("Particle system has no world offset");
            bf.worldOffset.x = -ff.FD.mu[0], bf.worldOffset.y = -ff.FD.mu[1], bf.worldOffset.z = -ff.FD.mu[2]
          }
        }))
      },
      linesFromArrays: function(ff, tf, If) {
        const bf = new Ef.c(tf, ff.ED, null, void 0, void 0, !1);
        return (0, Ot.f)(tf, If, ff.ED, bf), bf
      },
      zIf: fI,
      qIf: function(ff, tf) {
        return CI.origin.Bx(tf.origin), CI.direction.Bx(tf.direction), CI.length = tf.length, CI.epsilon = tf.epsilon, CI.qIf(ff, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);