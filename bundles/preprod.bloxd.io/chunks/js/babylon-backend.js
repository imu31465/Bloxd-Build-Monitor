export const id = 0;
export const ids = [0];
export const modules = {
  64045: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      addBabylonLights: () => cH,
      createSceneParticleSystem: () => PH,
      default: () => jH
    });
    var Kx = Hx(64048),
      rx = (Hx(41514), Hx(43548), Hx(41986), Hx(64056)),
      vx = Hx(41937),
      Bx = Hx(41945),
      ox = Hx(64064),
      fx = Hx(64073),
      cx = Hx(42783),
      Tx = (Hx(43560), Hx(64091)),
      px = Hx(64083),
      hx = Hx(42729);
    const Px = new Map([
      [0, hx.b.ALPHA_ONEONE],
      [1, hx.b.ALPHA_COMBINE],
      [2, hx.b.ALPHA_ADD],
      [3, hx.b.ALPHA_MULTIPLY],
      [-1, hx.b.ALPHA_SUBTRACT]
    ]);

    function Zx(xx) {
      var Ex;
      return null !== (Ex = Px.get(xx)) && void 0 !== Ex ? Ex : xx
    }
    const jx = [3, 2],
      Yx = new Map;

    function Sx(xx) {
      if (4 === xx) return jx;
      let Ex = Yx.get(xx);
      return Ex || (Ex = [xx], Yx.set(xx, Ex)), Ex
    }
    var dx = Hx(41401);
    const Gx = 16,
      ux = 256,
      ax = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Rx = 256,
      tx = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        KY: 156,
        remap: 220
      },
      Ax = [tx.colorCount, tx.velocityCount, tx.remapCount, tx.ramp],
      bx = "gpuParticles",
      Qx = "gpuParticlesSummed",
      nx = tx,
      wx = xx => xx / 4,
      Dx = (xx, Ex, Hx, Kx) => Array.from({
        length: Ex
      }, ((rx, vx) => `(${((xx,Ex,Hx)=>0===Ex?`${xx} < 1`:Ex===Hx-1?`${xx} >= ${Ex}`:`${xx} == ${Ex}`)(xx,vx,Ex)} ? ${Hx(vx)} : ${Kx})`)).join("\n\t\t+ "),
      Fx = (xx, Ex, Hx) => `vec4 ${xx}(int i) {\n\treturn ${Dx("i",Hx,(xx=>`gpuParticleSystem[${Ex+xx}]`),"vec4(0.0)")};\n}\n`,
      Xx = `\n${Fx("colorPositionsAt",wx(nx.colorPositions),4)}\n${Fx("color1At",wx(nx.color1),Gx)}\n${Fx("color2At",wx(nx.color2),Gx)}\n${Fx("velocityAt",wx(nx.KY),Gx)}\n${Fx("remapStopAt",wx(nx.remap),Gx)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Dx("j",4,(xx=>`v[${xx}]`),"0.0")};\n}\n`,
      qx = (xx, Ex, Hx, Kx) => xx ? `${Hx}(${Kx})` : `gpuParticleSystem[${Ex} + ${Kx}]`,
      gx = xx => `gpuParticleSystem[${xx>>2}].${"xyzw"[3&xx]}`,
      Vx = xx => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${wx(nx.colorPositions)}\n#define COLOR1 ${wx(nx.color1)}\n#define COLOR2 ${wx(nx.color2)}\n#define VELOCITY ${wx(nx.KY)}\n#define REMAP ${wx(nx.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${gx(nx.gravity)}, ${gx(nx.gravity+1)}, ${gx(nx.gravity+2)}); }\nint colorCount() { return int(${gx(nx.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${wx(nx.colorDead)}]; }\nint velocityCount() { return int(${gx(nx.velocityCount)}); }\nint remapCount() { return int(${gx(nx.remapCount)}); }\n${xx?Xx:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${xx?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${qx(xx,"COLOR1","color1At","i")}, ${qx(xx,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${qx(xx,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${qx(xx,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${qx(xx,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${qx(xx,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${qx(xx,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${qx(xx,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${qx(xx,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Ix = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    dx.d.ShadersStore[`${bx}VertexShader`] = Vx(!1), dx.d.ShadersStore[`${bx}PixelShader`] = Ix, dx.d.ShadersStore[`${Qx}VertexShader`] = Vx(!0), dx.d.ShadersStore[`${Qx}PixelShader`] = Ix;
    const lx = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      yx = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Ux = Hx(41544);
    class kx {
      constructor(xx) {
        this.capacity = xx, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Ex = Math.max(1, xx);
        this.records = new Float32Array(16 * Ex), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Ex).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(xx) {
        const Ex = this.capacity;
        for (let Hx = 0; Hx < Ex; Hx++) {
          const Hx = this.cursor;
          if (this.cursor = Hx + 1 === Ex ? 0 : Hx + 1, this.deaths[Hx] <= xx) return Hx
        }
        return -1
      }
      written(xx, Ex) {
        this.deaths[xx] = Ex, xx >= this.highWater && (this.highWater = xx + 1), this.uploadFrom < 0 ? (this.uploadFrom = xx, this.uploadTo = xx + 1) : xx >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, xx + 1) : this.wrapTo = Math.max(this.wrapTo, xx + 1)
      }
      shiftTimes(xx) {
        const Ex = this.records,
          Hx = 16 * this.highWater;
        for (let Kx = ax.time; Kx < Hx; Kx += 16) Ex[Kx] -= xx;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(xx) {
        this.uploadFrom >= 0 && (xx(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && xx(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(xx) {
        let Ex = 0;
        for (let Hx = 0; Hx < this.highWater; Hx++) this.deaths[Hx] > xx && Ex++;
        return Ex
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Mx = Hx(64079),
      Jx = Hx(64085);
    class ex {
      constructor() {
        this.particleEmitterType = new Jx.e, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Bx.l.Zero(), this.worldOffset = new Bx.l(0, 0, 0), this.color1 = new vx.h(1, 1, 1, 1), this.color2 = new vx.h(1, 1, 1, 1), this.colorDead = new vx.h(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var xx;
        return null !== (xx = mx(this).direction1) && void 0 !== xx ? xx : Bx.l.Zero()
      }
      set direction1(xx) {
        const Ex = mx(this);
        Ex.direction1 && (Ex.direction1 = xx)
      }
      get direction2() {
        var xx;
        return null !== (xx = mx(this).direction2) && void 0 !== xx ? xx : Bx.l.Zero()
      }
      set direction2(xx) {
        const Ex = mx(this);
        Ex.direction2 && (Ex.direction2 = xx)
      }
      get minEmitBox() {
        var xx;
        return null !== (xx = mx(this).minEmitBox) && void 0 !== xx ? xx : Bx.l.Zero()
      }
      set minEmitBox(xx) {
        const Ex = mx(this);
        Ex.minEmitBox && (Ex.minEmitBox = xx)
      }
      get maxEmitBox() {
        var xx;
        return null !== (xx = mx(this).maxEmitBox) && void 0 !== xx ? xx : Bx.l.Zero()
      }
      set maxEmitBox(xx) {
        const Ex = mx(this);
        Ex.maxEmitBox && (Ex.maxEmitBox = xx)
      }
      createBoxEmitter(xx, Ex, Hx, Kx) {
        const rx = new Jx.e;
        return this.particleEmitterType = rx, rx.direction1 = xx, rx.direction2 = Ex, rx.minEmitBox = Hx, rx.maxEmitBox = Kx, rx
      }
      addColorGradient(xx, Ex, Hx) {
        return this.colorGradients ??= [], this.colorGradients.push(new Mx.d(xx, Ex, Hx)), this.colorGradients.sort(Lx), this
      }
      removeColorGradient(xx) {
        return Ox(this.colorGradients, xx), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(xx, Ex, Hx) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Mx.h(xx, Ex, Hx)), this.velocityGradients.sort(Lx), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(xx, Ex, Hx) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Mx.h(xx, Ex, Hx)), this.colorRemapGradients.sort(Lx), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(xx, Ex) {
        return this.rampGradients ??= [], this.rampGradients.push(new Mx.e(xx, Ex)), this.rampGradients.sort(Lx), this
      }
      removeRampGradient(xx) {
        return Ox(this.rampGradients, xx), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function mx(xx) {
      return xx.particleEmitterType
    }

    function Lx(xx, Ex) {
      return xx.gradient < Ex.gradient ? -1 : xx.gradient > Ex.gradient ? 1 : 0
    }

    function Ox(xx, Ex) {
      const Hx = xx ? xx.findIndex((xx => xx.gradient === Ex)) : -1;
      Hx >= 0 && xx.splice(Hx, 1)
    }
    class Wx extends ex {
      constructor(xx, Ex, Hx) {
        super(), this.name = xx, this.host = Hx, this.onDispose = ix, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Bx.l.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.hP = !1, this.emitterMatrix = new Bx.d, this.inverseEmitterMatrix = new Bx.d, this.spawned = {
          position: new Bx.l,
          direction: new Bx.l
        }, this.ring = new kx(Ex)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(xx) {
        var Ex;
        null === (Ex = this.emitterDisposed) || void 0 === Ex || Ex.remove(), this.emitterDisposed = null, this.emitterValue = xx, xx && zx(xx) && (this.emitterDisposed = xx.h_.add((() => {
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
        return !this.hP && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var xx;
        let Ex = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.hP || (this.hP = !0, null === (xx = this.emitterDisposed) || void 0 === xx || xx.remove(), this.emitterDisposed = null, Ex && ((0, cx.t)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(xx) {
        const Ex = this.emitter;
        return !!Ex && !(zx(Ex) && !Ex.isEnabled()) && this.animate(xx)
      }
      animate(xx) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Ex = this.updateSpeed * xx;
        let Hx;
        return this.manualEmitCount > -1 ? (Hx = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (Hx = this.emitRate * Ex | 0, this.newPartsExcess += this.emitRate * Ex - Hx), this.newPartsExcess > 1 && (Hx += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (Hx = 0), this.alive = this.liveUntil > this.time, this.time += Ex, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), Hx > 0 && this.spawn(Hx), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.hP && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var xx;
        return this.started = !1, null === (xx = this.onAnimationEnd) || void 0 === xx || xx.call(this), !!this.hP || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(xx, Ex) {
        xx[Ex] = this.anchor[0] + this.shift[0] + this.worldOffset.x, xx[Ex + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, xx[Ex + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      bHx(xx, Ex) {
        this.emitterValue && zx(this.emitterValue) ? (this.shift[0] -= xx[0], this.shift[1] -= xx[1], this.shift[2] -= xx[2]) : this.worldOffset.set(-Ex[0], -Ex[1], -Ex[2])
      }
      spawn(xx) {
        var Ex, Hx;
        const Kx = this.emitterValue,
          rx = zx(Kx) ? Kx.getWorldMatrix() : Bx.d.TranslationToRef(Kx.x, Kx.y, Kx.z, this.emitterMatrix);
        rx.invertToRef(this.inverseEmitterMatrix);
        const {
          position: vx,
          direction: ox
        } = this.spawned, fx = this.spawned, cx = this.ring, Tx = this.liveUntil <= this.time;
        Tx && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, cx.restart());
        const {
          records: px,
          recordBits: hx
        } = cx, Px = ax, Zx = null === (Ex = this.getColorGradients()) || void 0 === Ex ? void 0 : Ex[0], jx = Zx ? Zx.color1 : this.color1, Yx = Zx ? null !== (Hx = Zx.color2) && void 0 !== Hx ? Hx : Zx.color1 : this.color2;
        for (let Bx = 0; Bx < xx; Bx++) {
          const xx = cx.freeSlot(this.time);
          if (xx < 0) break;
          const Ex = (0, Ux.p)(this.minLifeTime, this.maxLifeTime),
            Hx = (0, Ux.p)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(rx, vx, fx, !1), this.particleEmitterType.startDirectionFunction(rx, ox, fx, !1, this.inverseEmitterMatrix), 0 === Hx ? ox.set(0, 0, 0) : ox.scaleInPlace(Hx);
          const Kx = (0, Ux.p)(this.minSize, this.maxSize);
          Tx && 0 === Bx && (this.anchor[0] = vx.x, this.anchor[1] = vx.y, this.anchor[2] = vx.z);
          const Zx = 16 * xx;
          px[Zx + Px.position] = vx.x - this.anchor[0] - this.shift[0], px[Zx + Px.position + 1] = vx.y - this.anchor[1] - this.shift[1], px[Zx + Px.position + 2] = vx.z - this.anchor[2] - this.shift[2], px[Zx + Px.time] = this.time - this.epoch, px[Zx + Px.direction] = ox.x, px[Zx + Px.direction + 1] = ox.y, px[Zx + Px.direction + 2] = ox.z, px[Zx + Px.lifeTime] = Ex, px[Zx + Px.size] = Kx, hx[Zx + Px.seed] = 4294967296 * Math.random() >>> 0;
          const Sx = Math.random();
          px[Zx + Px.colour] = jx.r + (Yx.r - jx.r) * Sx, px[Zx + Px.colour + 1] = jx.g + (Yx.g - jx.g) * Sx, px[Zx + Px.colour + 2] = jx.b + (Yx.b - jx.b) * Sx, px[Zx + Px.colour + 3] = jx.a + (Yx.a - jx.a) * Sx;
          const dx = this.time + Ex;
          dx > this.liveUntil && (this.liveUntil = dx), cx.written(xx, dx)
        }
      }
    }

    function ix() {}

    function zx(xx) {
      return void 0 !== xx.position
    }

    function Nx(xx, Ex, Hx, Kx) {
      const rx = tx;
      Ex.fill(0), xx.gravity.toArray(Ex, rx.gravity), xx.colorDead.toArray(Ex, rx.colorDead), Hx[rx.ramp] = xx.useRampGradients ? 1 : 0;
      const vx = xx.getColorGradients(),
        Bx = HE(xx, vx, "colour", Kx);
      Hx[rx.colorCount] = Bx;
      for (let hx = 0; hx < Bx; hx++) {
        var ox;
        const xx = vx[KE(vx, hx)];
        Ex[rx.colorPositions + hx] = xx.gradient, xx.color1.toArray(Ex, rx.color1 + 4 * hx), (null !== (ox = xx.color2) && void 0 !== ox ? ox : xx.color1).toArray(Ex, rx.color2 + 4 * hx)
      }
      const fx = xx.getVelocityGradients(),
        cx = HE(xx, fx, "KY", Kx);
      Hx[rx.velocityCount] = cx;
      for (let hx = 0; hx < cx; hx++) BE(Ex, rx.KY + 4 * hx, fx[KE(fx, hx)]);
      const Tx = xx.useRampGradients ? xx.getColorRemapGradients() : null,
        px = HE(xx, Tx, "colour remap", Kx);
      Hx[rx.remapCount] = px;
      for (let hx = 0; hx < px; hx++) BE(Ex, rx.remap + 4 * hx, Tx[KE(Tx, hx)])
    }
    const Cx = [];

    function sx(xx, Ex) {
      return xE(xx, Cx), !vE(Cx, Ex.key) && (Ex.key.length = 0, Ex.key.push(...Cx), Ex.key.length > 0 && function(xx, Ex) {
        for (let Hx = 0; Hx < ux; Hx++) Mx.i.GetCurrentGradient(Hx / ux, xx, ((xx, Ex, Hx) => {
          vx.e.LerpToRef(xx.color, Ex.color, Hx, EE)
        })), Ex[4 * Hx] = 255 * EE.r, Ex[4 * Hx + 1] = 255 * EE.g, Ex[4 * Hx + 2] = 255 * EE.b, Ex[4 * Hx + 3] = 255
      }(xx.getRampGradients(), Ex.texels), !0)
    }

    function xE(xx, Ex) {
      Ex.length = 0;
      const Hx = xx.useRampGradients ? xx.getRampGradients() : null;
      if (null !== Hx && void 0 !== Hx && Hx.length) {
        Ex.push(Hx.length);
        for (const xx of Hx) Ex.push(xx.gradient, xx.color.r, xx.color.g, xx.color.b)
      }
    }
    const EE = new vx.e;

    function HE(xx, Ex, Hx, Kx) {
      return Ex ? Ex.length > Gx ? (Kx(`particleStops:${Hx}`, `GPU particles use the first 2 and last 14 of more than 16 ${Hx} gradient stops (${xx.name})`), Gx) : Ex.length : 0
    }

    function KE(xx, Ex) {
      return Ex < 2 || xx.length <= Gx ? Ex : xx.length - Gx + Ex
    }
    const rE = new Float32Array(284);
    new Uint32Array(rE.buffer);

    function vE(xx, Ex) {
      if (xx.length !== Ex.length) return !1;
      for (let Hx = 0; Hx < xx.length; Hx++)
        if (xx[Hx] !== Ex[Hx]) return !1;
      return !0
    }

    function BE(xx, Ex, Hx) {
      var Kx;
      xx[Ex] = Hx.gradient, xx[Ex + 1] = Hx.factor1, xx[Ex + 2] = null !== (Kx = Hx.factor2) && void 0 !== Kx ? Kx : Hx.factor1
    }
    class oE extends Wx {
      constructor(xx, Ex, Hx, Kx) {
        super(xx, Ex, Hx), this.renderer = Hx, this.xx = Kx, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (xx, Ex) => {
          const {
            engine: Hx
          } = this, Kx = Hx._gl;
          Hx._bindTextureDirectly(Kx.TEXTURE_2D, this.records, !0), Hx._unpackFlipY(!1);
          const rx = this.ring.recordBits;
          for (let vx = xx; vx < Ex;) {
            const xx = Math.floor(vx / Rx),
              Hx = Math.min(Ex, (xx + 1) * Rx);
            Kx.texSubImage2D(Kx.TEXTURE_2D, 0, vx % Rx * 4, xx, 4 * (Hx - vx), 1, Kx.RGBA_INTEGER, Kx.UNSIGNED_INT, rx, 16 * vx), vx = Hx
          }
          Hx._bindTextureDirectly(Kx.TEXTURE_2D, null)
        }, this.id = xx;
        const rx = Kx.bS();
        this.engine = rx;
        const vx = Math.max(1, Ex),
          Bx = Math.min(vx, Rx);
        this.records = rx.createRawTexture(null, 4 * Bx, Math.ceil(vx / Bx), Tx.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Tx.d.TEXTURE_NEAREST_SAMPLINGMODE, null, Tx.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.xx.getAnimationRatio() || 1;
        const Ex = this.xx.getFrameId();
        if (Ex === this.animatedFrame) return !1;
        const Hx = super.animate(xx);
        return Hx && (this.animatedFrame = Ex, this.ring.takeUploads(this.uploadSlots)), Hx
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(xx) {
        Nx(this, this.uniforms, this.uniformBits, xx);
        for (const Hx of Ax) this.uniforms[Hx] = this.uniformBits[Hx];
        var Ex;
        sx(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Ex = this.ramp) || void 0 === Ex || Ex.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = px.c.CreateRGBATexture(this.rampTexels.texels, ux, 1, this.xx, !1, !1, Tx.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var xx;
        this.records.dispose(), null === (xx = this.ramp) || void 0 === xx || xx.dispose(), this.ramp = null
      }
    }
    const fE = "the context was lost before the programs linked";
    class cE {
      constructor(xx, Ex) {
        this.xx = xx, this.reportFailure = Ex, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = bx, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Ex = new Set;
          return (Hx, Kx) => {
            Ex.has(Hx) || (Ex.add(Hx), console.warn(xx + Kx))
          }
        }(), this.engine = xx.bS(), this.whiteRamp = px.c.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, xx, !1, !1, Tx.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const Hx = this.linkPair(bx),
          Kx = null !== Hx && Hx !== fE ? this.linkPair(Qx) : Hx;
        null === Kx && null !== Hx ? (console.warn(`GPU particles link their fallback here: ${Hx}`), this.reportFailure(Hx, !0)) : null !== Kx && this.fail(Kx === fE ? fE : null !== Hx && void 0 !== Hx ? Hx : Kx)
      }
      eC(xx, Ex) {
        const Hx = Rx * this.engine.getCaps().maxTextureSize;
        Ex > Hx && this.warnOnce(`capacity:${xx}`, `particle system ${xx} holds ${Hx} particles, not ${Ex}: its records texture's limit`);
        const Kx = new oE(xx, Math.min(Ex, Hx), this, this.xx);
        return this.xx.addParticleSystem(Kx), Kx
      }
      canDraw(xx) {
        var Ex, Hx;
        if (this.failed || null === (Ex = xx.texture) || void 0 === Ex || null === (Hx = Ex.mirror) || void 0 === Hx || !Hx.isReady()) return !1;
        for (const Kx of Sx(xx.blendMode))
          if (!this.effectFor(Kx).isReady()) return !1;
        return !0
      }
      disposeStopped(xx) {
        this.xx._toBeDisposed.push(xx)
      }
      remove(xx) {
        this.xx.removeParticleSystem(xx), xx.releaseGl()
      }
      render(xx) {
        var Ex;
        if (!xx.isReady() || !xx.hasLiveParticles()) return 0;
        const {
          engine: Hx,
          xx: Kx,
          frame: rx
        } = this;
        xx.prepareDraw(this.warnOnce), xx.drawOffset(rx, 0), rx[3] = xx.drawTime();
        const vx = xx.ring.drawStart(),
          Bx = xx.ring.drawCount(),
          ox = null !== (Ex = xx.ramp) && void 0 !== Ex ? Ex : this.whiteRamp;
        Hx.setState(!1);
        for (const fx of Sx(xx.blendMode)) {
          const Ex = this.effectFor(fx);
          Hx.enableEffect(Ex), Ex.setTexture("gpuParticleTexture", xx.texture.mirror), Ex.setTexture("gpuParticleRampTexture", ox), Ex._bindTexture("gpuParticleRecords", xx.records), Ex.setMatrix("gpuParticleView", Kx.getViewMatrix()), Ex.setMatrix("gpuParticleProjection", Kx.getProjectionMatrix()), Ex.setFloatArray4("gpuParticleSystem", xx.uniforms), Ex.setFloat4("gpuParticleFrame", rx[0], rx[1], rx[2], rx[3]), Ex.setFloat2("gpuParticleRange", vx, Bx), Ex.setFloat("gpuParticleRamp", xx.uniforms[tx.ramp]), Hx.bindBuffers(this.vertexBuffers, null, Ex), Hx.setAlphaMode(Zx(fx)), Hx.drawArraysType(Tx.d.MATERIAL_TriangleStripDrawMode, 0, 4, Bx), Ex._bindTexture("gpuParticleRecords", null)
        }
        return Hx.setAlphaMode(Tx.d.ALPHA_DISABLE), Bx
      }
      linkPair(xx) {
        this.shader = xx, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(xx, ""), this.multiplyEffect = this.createEffect(xx, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(xx) {
        const Ex = xx.getPipelineContext(),
          Hx = this.gl();
        Hx && null === this.pairFailure && (!Ex || Ex.isParallelCompiled && !Ex.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Ex.isParallelCompiled && Ex.program && (Hx.getProgramParameter(Ex.program, Hx.LINK_STATUS) || this.programFailed(function(xx, Ex, Hx) {
          if (xx.isContextLost()) return fE;
          for (const [Kx, rx] of [
              ["VERTEX SHADER", Ex.vertexShader],
              ["FRAGMENT SHADER", Ex.fragmentShader]
            ]) {
            const Ex = rx && !xx.getShaderParameter(rx, xx.COMPILE_STATUS) ? xx.getShaderInfoLog(rx) : null;
            if (Ex) return `${Kx} ${Ex}`
          }
          return xx.getProgramInfoLog(Hx) || "a program did not link"
        }(Hx, Ex, Ex.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(xx) {
        return 3 === xx ? this.multiplyEffect : this.effect
      }
      createEffect(xx, Ex) {
        return this.engine.createEffect(xx, [], lx, yx, Ex, void 0, void 0, ((Ex, Hx) => {
          var Kx;
          xx === this.shader && this.programFailed(null !== (Kx = this.gl()) && void 0 !== Kx && Kx.isContextLost() ? fE : function(xx) {
            const Ex = xx.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Ex) ? "a program failed, its log not in this browser's stack" : Ex.replace(/^Error: /, "")
          }(Hx))
        }))
      }
      programFailed(xx) {
        this.linkingPair ? this.pairFailure ??= xx : this.fail(xx)
      }
      fail(xx) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${xx}`), this.reportFailure(xx, !1);
          for (const xx of this.xx.mD.slice()) xx instanceof oE && xx.disposeOnStop && xx.dispose()
        }
      }
    }
    var TE = Hx(41346);
    class pE extends TE.d {
      createEffect() {
        const xx = super.createEffect(...arguments);
        return PE(xx), hE.has(xx) || (hE.add(xx), xx.onCompileObservable.add((() => {
          PE(xx)
        }))), xx
      }
    }
    const hE = new WeakSet;

    function PE(xx) {
      xx._vertexSourceCodeBeforeMigration = "", xx._fragmentSourceCodeBeforeMigration = ""
    }
    var ZE = Hx(41770),
      jE = Hx(42647),
      YE = Hx(41492),
      SE = Hx(41715),
      dE = Hx(41708),
      GE = Hx(41626),
      uE = Hx(43608),
      aE = Hx(42967),
      RE = Hx(64095),
      tE = Hx(64100),
      AE = Hx(64105),
      bE = Hx(41657),
      QE = Hx(42932),
      nE = Hx(42928),
      wE = Hx(41870);
    new Uint8Array(0), new Uint8Array(0);
    const DE = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function FE(xx) {
      if (xx.visibility < 1 || !xx.isVisible || !xx.isEnabled() || xx.metadata[DE] || !xx.isReady()) return !0;
      const Ex = xx.lD;
      if (!Ex || 0 === Ex.length) return !0;
      for (let Hx = 0; Hx < Ex.length; Hx++) {
        const Kx = Ex[Hx],
          rx = Kx.VHx();
        if (!rx || !rx.isReadyForSubMesh(xx, Kx, !1)) return !0
      }
      return !1
    }
    class XE {
      constructor(xx, Ex) {
        this.Oh = xx, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Ex.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Up(xx) {
        var Ex;
        const Hx = this.armed;
        if (this.armed = !1, this.vis = null, !Hx) return !1;
        this.culled = 0;
        const {
          Oh: Kx
        } = this, rx = null === (Ex = Kx.mF) || void 0 === Ex ? void 0 : Ex.visibility;
        if (!rx || !xx || Kx.Op.oq) return !1;
        if (!(Kx.xh.lHx[0] >= 4)) return !1;
        const vx = xx.getProjectionMatrix().m;
        if (0 !== vx[15]) return !1;
        const Bx = Kx.gZ,
          ox = xx.globalPosition,
          fx = this.eye;
        return fx[0] = ox.x + Bx[0], fx[1] = ox.y + Bx[1], fx[2] = ox.z + Bx[2], !!rx.eyeClear(fx[0], fx[1], fx[2], xx.minZ, vx, Kx.xh) && (this.vis = rx, this.passable.clear(), this.count = 0, !0)
      }
      see(xx, Ex) {
        const Hx = this.count++;
        if (Hx === this.cellSlots.length) {
          const xx = new Int32Array(2 * Hx);
          xx.set(this.cellSlots), this.cellSlots = xx
        }
        this.cellSlots[Hx] = Ex, this.meshes[Hx] = xx
      }
      seeThrough(xx) {
        this.passable.add(xx)
      }
      finish(xx, Ex) {
        const {
          vis: Hx,
          eye: Kx,
          meshes: rx,
          count: vx,
          cellSlots: Bx
        } = this, {
          xh: ox
        } = this.Oh, [fx, cx] = ox.lHx, Tx = null !== Hx && Hx.update(Kx[0], Kx[1], Kx[2], ox.yp, fx, cx, this.passable);
        let px = 0;
        for (let hx = 0; hx < vx; hx++) {
          const Kx = rx[hx];
          if (Tx) {
            const xx = 3 * Bx[hx];
            if (xx >= 0 && !Hx.isDrawn(Ex[xx], Ex[xx + 1], Ex[xx + 2])) {
              px++;
              continue
            }
          }
          bE.e.prototype.push.call(xx, Kx)
        }
        rx.fill(null, 0, vx), this.count = 0, this.vis = null, this.culled = px
      }
    }
    const qE = [0, 2, 4, 1, 3, 5, 0, 2],
      gE = [1, 0, 3, 2, 5, 4];
    for (let YH = 6; YH < qE.length; YH++)
      if (qE[YH] !== qE[YH - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const VE = qE.length + 1;
    (() => {
      const xx = [];
      for (let Ex = 0; Ex < 6; Ex++) xx[qE[Ex]] = Ex
    })();

    function IE(xx, Ex) {
      return .0625 + .015625 * xx * xx / Ex
    }

    function lE(xx, Ex, Hx, Kx, rx) {
      const vx = VE;
      return function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx) {
        return (Bx <= xx - cx ? 0 : 1) | (Bx >= Ex + cx ? 0 : 2) | (ox <= Hx - cx ? 0 : 4) | (ox >= Kx + cx ? 0 : 8) | (fx <= rx - cx ? 0 : 16) | (fx >= vx + cx ? 0 : 32)
      }(xx[vx], xx[vx + 1], xx[vx + 2], xx[vx + 3], xx[vx + 4], xx[vx + 5], Ex, Hx, Kx, rx)
    }(() => {
      const xx = [];
      for (let Ex = 0; Ex < qE.length; Ex++) {
        let Hx = 0;
        for (let Kx = Ex + 1; Kx <= qE.length; Kx++) {
          const rx = 1 << qE[Kx - 1];
          if (Hx & rx) break;
          Hx |= rx, xx.push({
            start: Ex,
            end: Kx,
            XH: Hx
          })
        }
      }
    })();
    let yE = 0;

    function UE(xx, Ex, Hx) {
      let Kx = -1,
        rx = 0;
      for (let vx = 0; vx < 6; vx++) {
        const Hx = xx[vx],
          Bx = xx[vx + 1];
        Bx > Hx && Ex & 1 << gE[vx] && (Kx < 0 && (Kx = Hx), rx = Bx)
      }
      return Kx < 0 ? (Hx[0] = 0, Hx[1] = 0, 0) : (Hx[0] = Kx, Hx[1] = rx - Kx, rx - Kx)
    }
    class kE {
      constructor(xx, Ex) {
        this.lp = xx, this.engine = Ex, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(xx, Ex) {
        if (!Ex) return;
        const Hx = Ex.getProjectionMatrix().m,
          Kx = 0 === yE && 0 === Hx[15],
          rx = Ex.globalPosition,
          {
            engine: vx
          } = this,
          Bx = Kx ? function(xx, Ex, Hx) {
            return Math.min(Math.abs(xx[0] * Ex), Math.abs(xx[5] * Hx)) / 2
          }(Hx, vx.getRenderWidth(), vx.getRenderHeight()) : 0;
        rx.x === this.eyeX && rx.y === this.eyeY && rx.z === this.eyeZ && Bx === this.focalPx && Kx === this.culling || (this.epoch++, this.eyeX = rx.x, this.eyeY = rx.y, this.eyeZ = rx.z, this.focalPx = Bx, this.culling = Kx);
        const {
          epoch: ox,
          range: fx
        } = this, cx = this.lp / 2, Tx = cx * Math.sqrt(3), px = xx.data, hx = xx.length;
        let Px = 0;
        for (let jx = 0; jx < hx; jx++) {
          const xx = px[jx],
            Ex = xx._noaFaceGroups;
          if (Ex && (xx._noaFaceEpoch !== ox || xx._noaFaceMaterial !== xx.material)) {
            xx._noaFaceEpoch = ox, xx._noaFaceMaterial = xx.material;
            const Hx = xx.lD,
              vx = Hx && 1 === Hx.length ? Hx[0] : null;
            let px = -1;
            if (Kx && vx && ((Zx = xx.material) && Zx.backFaceCulling && (0 === Zx.transparencyMode || 1 === Zx.transparencyMode))) {
              const Hx = xx.position,
                Kx = rx.x - Hx.x,
                vx = rx.y - Hx.y,
                ox = rx.z - Hx.z,
                fx = Kx - cx,
                hx = vx - cx,
                Px = ox - cx;
              px = lE(Ex, Kx, vx, ox, IE(Math.sqrt(fx * fx + hx * hx + Px * Px) + Tx, Bx))
            }
            if (vx && px !== xx._noaFaceMask) {
              xx._noaFaceMask = px;
              let Hx = 0,
                Kx = Ex[6]; - 1 !== px && (Kx = UE(Ex, px, fx), Hx = fx[0]), xx._noaFaceCount = Kx, vx.indexStart = 6 * Hx, vx.indexCount = 6 * Kx, vx.setBoundingInfo(xx.v_())
            }
          }
          Ex && 0 === xx._noaFaceCount || (px[Px++] = xx)
        }
        var Zx;
        xx.length = Px
      }
    }
    var ME = Hx(42941),
      JE = Hx(41850),
      eE = Hx(64113),
      mE = Hx(41856),
      LE = Hx(41790);
    let OE = 1;
    const WE = new WeakSet;

    function iE() {
      return OE
    }

    function zE() {
      OE = OE >= 1073741823 ? 1 : OE + 1
    }

    function NE(xx) {
      const Ex = xx.metadata;
      if (!Ex || !0 !== Ex[nE.k]) return;
      const Hx = Ex[nE.n],
        Kx = null === Hx || void 0 === Hx ? void 0 : Hx._noaStamps;
      if (!Hx || !Kx) return;
      const rx = Hx.entries.indexOf(xx);
      rx >= 0 && (Kx[rx] = 0)
    }

    function CE(xx) {
      const Ex = xx.lD;
      for (let Hx = 0; Hx < Ex.length; Hx++) {
        const xx = Ex[Hx].VHx();
        if (xx && !xx.isFrozen) return !1
      }
      for (let Hx = 0; Hx < Ex.length; Hx++) {
        const xx = Ex[Hx].VHx();
        xx && WE.add(xx)
      }
      return !0
    }
    let sE = !1;
    const xH = new WeakSet;

    function EH(xx, Ex) {
      const Hx = xx[Ex];
      if ("function" !== typeof Hx) throw new Error(`terrainDrawState: Babylon has no ${Ex} to hook`);
      return Hx
    }

    function HH(xx, Ex, Hx, Kx, rx) {
      const vx = Hx.xh.yp,
        Bx = new Map;
      let ox = 0;
      const fx = new XE(Hx, xx),
        cx = new kE(vx, xx.bS());
      ! function(xx) {
        if (xH.has(xx) || (xH.add(xx), xx.onContextLostObservable.add(zE), xx.uHx.add(zE)), sE) return;
        sE = !0;
        const Ex = eE.c.prototype,
          Hx = EH(Ex, "_markSubMeshesAsDirty");
        Object.assign(Ex, {
          _markSubMeshesAsDirty(xx) {
            Hx.call(this, xx), NE(this)
          }
        });
        const Kx = EH(LE.b.prototype, "_syncParentEnabledState");
        Object.assign(LE.b.prototype, {
          _syncParentEnabledState() {
            Kx.call(this), NE(this)
          }
        });
        const rx = EH(mE.d.prototype, "resetDrawCache");
        mE.d.prototype.resetDrawCache = function(xx, Ex) {
          rx.call(this, xx, Ex), NE(this.getMesh())
        };
        const vx = JE.e.prototype,
          Bx = EH(vx, "markDirty");
        vx.markDirty = function(xx) {
          Bx.call(this, xx), WE.has(this) && zE()
        };
        const ox = EH(vx, "_markAllSubMeshesAsDirty");
        Object.assign(vx, {
          _markAllSubMeshesAsDirty(xx) {
            ox.call(this, xx), WE.has(this) && zE()
          }
        })
      }(xx.bS());
      let Tx = new Float64Array(384),
        px = new Int32Array(64),
        hx = new Uint8Array(64),
        Px = new Float64Array(64),
        Zx = new Int32Array(192),
        jx = 0;
      const Yx = [],
        Sx = new Float64Array(24),
        dx = () => {
          const xx = Yx.pop();
          return void 0 !== xx ? (px[xx] = 0, xx) : (jx === px.length && (Tx = KH(Tx, new Float64Array(2 * Tx.length)), px = KH(px, new Int32Array(2 * px.length)), hx = KH(hx, new Uint8Array(2 * hx.length)), Px = KH(Px, new Float64Array(2 * Px.length)), Zx = KH(Zx, new Int32Array(2 * Zx.length))), jx++)
        },
        Gx = xx => {
          const Ex = 6 * xx._noaSlot,
            Hx = xx.LHx[0],
            Kx = xx.LHx[1];
          Tx[Ex] = Hx.x, Tx[Ex + 1] = Hx.y, Tx[Ex + 2] = Hx.z, Tx[Ex + 3] = Kx.x, Tx[Ex + 4] = Kx.y, Tx[Ex + 5] = Kx.z
        },
        ux = (xx, Ex, Hx) => {
          if (!Hx) return fx.see(xx, -1), !1;
          const Kx = FE(xx);
          return Kx && fx.seeThrough(Px[Ex]), fx.see(xx, Ex), !Kx
        };
      let ax = -1;
      return xx.getActiveMeshCandidates = () => {
        const Hx = xx.frustumPlanes,
          Kx = Ex._selectionContent;
        Kx.reset(), (Hx => {
          const Kx = xx.frustumPlanes;
          ox = ox + 1 | 0 || 1;
          const rx = Ex.blocks,
            vx = fx.Up(xx.activeCamera),
            Bx = vx && !0;
          if (Bx) {
            const Ex = xx.bS().currentRenderPassId;
            Ex !== ax && (ax = Ex, zE())
          }
          const cx = iE(),
            Px = Bx && !1;
          rx.length > 0 && function(xx, Ex) {
            for (let Hx = 0; Hx < 6; Hx++) {
              const Kx = xx[Hx],
                rx = Kx.normal;
              Ex[4 * Hx] = rx.x, Ex[4 * Hx + 1] = rx.y, Ex[4 * Hx + 2] = rx.z, Ex[4 * Hx + 3] = Kx.d
            }
          }(Kx, Sx);
          const jx = Tx,
            Yx = px,
            dx = hx;
          for (let xx = 0; xx < rx.length; xx++) {
            const Ex = rx[xx];
            if (!wE.e.IsInFrustum(Ex.LHx, Kx)) continue;
            const Tx = Ex.entries;
            {
              const xx = Ex._noaSlots,
                Kx = Ex._noaStamps,
                rx = Ex._noaTerrain;
              for (let Ex = 0; Ex < Tx.length; Ex++) {
                const px = xx[Ex];
                if (Yx[px] !== ox && (Yx[px] = ox, dx[px] = rH(jx, 6 * px, Sx) ? 1 : 0), 0 === dx[px]) continue;
                const hx = Tx[Ex];
                if (Bx && Kx[Ex] === cx) Px && 1 === rx[Ex] && FE(hx) && 0, fx.see(hx, 1 === rx[Ex] ? px : -1);
                else if (Bx) {
                  Kx[Ex] = cx;
                  const xx = !0 === hx.metadata[ME.d];
                  rx[Ex] = xx ? 1 : 0;
                  const Hx = ux(hx, px, xx);
                  !xx || Hx && CE(hx) || (Kx[Ex] = 0)
                } else vx ? ux(hx, px, !0 === hx.metadata[ME.d]) : bE.e.prototype.push.call(Hx, hx)
              }
              continue
            }
          }
          vx && fx.finish(Hx, Zx)
        })(Kx), cx.apply(Kx, xx.activeCamera);
        const vx = Ex.mHx;
        for (let xx = 0; xx < vx.length; xx++) {
          const Ex = vx[xx];
          Ex.isEnabled() && bE.e.prototype.push.call(Kx, Ex)
        }
        return rx(Kx, Hx), Kx
      }, {
        WHx: () => fx.culled,
        tHx: (xx, Ex) => {
          const rx = Math.floor(Ex[0] / vx),
            ox = Math.floor(Ex[1] / vx),
            fx = Math.floor(Ex[2] / vx),
            cx = `${rx}|${ox}|${fx}`;
          let Tx = Bx.get(cx);
          if (!Tx) {
            const xx = [0, 0, 0];
            Hx.iHx([rx * vx - 1, ox * vx - 1, fx * vx - 1], null, xx), Tx = Object.assign(Kx(xx, vx + 2), {
              zHx: cx,
              NHx: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: dx()
            }), Gx(Tx), Px[Tx._noaSlot] = (0, QE.g)(rx, ox, fx), Zx[3 * Tx._noaSlot] = rx, Zx[3 * Tx._noaSlot + 1] = ox, Zx[3 * Tx._noaSlot + 2] = fx, Bx.set(cx, Tx)
          }
          Tx.NHx++, xx.metadata[nE.r] = Tx
        },
        CHx: xx => {
          const Ex = xx.metadata[nE.r];
          Ex && (Ex.NHx--, Ex.NHx <= 0 && (Bx.delete(Ex.zHx), Yx.push(Ex._noaSlot)), xx.metadata[nE.r] = null)
        },
        eHx: (xx, Ex) => {
          const Hx = xx,
            Kx = Ex.metadata[nE.r];
          (Hx._noaSlots ??= []).push(Kx._noaSlot), (Hx._noaStamps ??= []).push(0), (Hx._noaTerrain ??= []).push(0), Hx.entries.push(Ex)
        },
        removeEntry: (xx, Ex) => {
          const Hx = xx,
            Kx = Hx.entries,
            rx = Kx.indexOf(Ex);
          if (rx < 0) return;
          const vx = Hx._noaSlots,
            Bx = Hx._noaStamps,
            ox = Hx._noaTerrain,
            fx = Kx.length - 1;
          Kx[rx] = Kx[fx], vx[rx] = vx[fx], Bx[rx] = Bx[fx], ox[rx] = ox[fx], Kx.pop(), vx.pop(), Bx.pop(), ox.pop()
        },
        bHx: xx => {
          for (const Ex of Bx.values()) {
            Ex.hHx.xKx(xx), Ex.pHx.xKx(xx);
            for (const Hx of Ex.LHx) Hx.xKx(xx);
            Gx(Ex)
          }
        }
      }
    }

    function KH(xx, Ex) {
      return Ex.set(xx), Ex
    }

    function rH(xx, Ex, Hx) {
      const Kx = xx[Ex],
        rx = xx[Ex + 1],
        vx = xx[Ex + 2],
        Bx = xx[Ex + 3],
        ox = xx[Ex + 4],
        fx = xx[Ex + 5];
      for (let cx = 0; cx < 24; cx += 4) {
        const xx = Hx[cx],
          Ex = Hx[cx + 1],
          Tx = Hx[cx + 2];
        if (!(xx * (xx >= 0 ? Bx : Kx) + Ex * (Ex >= 0 ? ox : rx) + Tx * (Tx >= 0 ? fx : vx) + Hx[cx + 3] >= 0)) return !1
      }
      return !0
    }

    function vH(xx, Ex) {
      const Hx = xx.mp,
        Kx = xx.metadata[nE.A] * Math.max(Math.abs(Hx.x), Math.abs(Hx.y), Math.abs(Hx.z)),
        rx = xx.position;
      for (let vx = 0; vx < 6; vx++) {
        const xx = Ex[vx],
          Hx = xx.normal;
        if (Hx.x * rx.x + Hx.y * rx.y + Hx.z * rx.z + xx.d <= -Kx) return !1
      }
      return !0
    }
    class BH {
      constructor(xx, Ex) {
        var Hx = xx.xx;
        Hx.lL(new AE.d(Hx));
        var Kx = new RE.e(fx);
        Hx.KKx = Kx, Kx.blocks = [];
        var rx, vx = {},
          ox = [];
        this.textPlanes = ox, this.WHx = () => rx.WHx(), this.bHx = xx => {
          Tx(Kx, xx), rx.bHx(xx)
        }, this.tHx = (Ex, Hx, Bx) => {
          if (!Ex.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Ex.metadata[nE.n] && !Ex.metadata[nE.g]) {
            if (!Hx) {
              var fx = Kx.mHx;
              if (Ex.metadata[nE.w] && !Ex.parent) {
                fx = ox;
                var Tx = Ex.v_().BKx;
                Ex.metadata[nE.A] = Tx.center.length() + Tx.radius, Ex.PJ = !0
              }
              return fx.push(Ex), Ex.metadata[nE.e] = fx, void(Ex.metadata[nE.g] = !0)
            }
            var hx = Math.floor(Bx[0] / cx),
              Px = Math.floor(Bx[1] / cx),
              Zx = Math.floor(Bx[2] / cx),
              jx = hx + "|" + Px + "|" + Zx,
              Yx = vx[jx];
            if (!Yx) {
              var Sx = [hx * cx, Px * cx, Zx * cx],
                dx = [0, 0, 0];
              xx.Oh.iHx(Sx, null, dx), Yx = px(dx, cx), Kx.blocks.push(Yx), vx[jx] = Yx, Yx.zHx = jx
            }
            rx.tHx(Ex, Bx), rx.eHx(Yx, Ex), Yx.NHx = (Yx.NHx || 0) + 1, Ex.metadata[nE.n] = Yx, Ex.metadata[nE.k] = !0, Ex.PJ = !0
          }
        }, this.CHx = xx => {
          if (xx.metadata) {
            xx.metadata[nE.g] && ((0, QE.k)(xx.metadata[nE.e], xx), xx.metadata[nE.g] = !1), xx.metadata[nE.e] === ox && (xx.PJ = !1), xx.metadata[nE.e] = void 0, xx.metadata[nE.A] = void 0;
            var Ex = xx.metadata[nE.n];
            Ex && Ex.entries && (xx.metadata[nE.k] && rx.removeEntry(Ex, xx), Ex.NHx--, Ex.NHx <= 0 && (delete vx[Ex.zHx], (0, QE.k)(Kx.blocks, Ex))), rx.CHx(xx), xx.metadata[nE.n] = null, xx.metadata[nE.k] = !1
          }
        }, this.rKx = function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (xx.metadata[nE.n]) {
            if (xx.metadata[nE.k] === Ex) return;
            var Hx = xx.metadata[nE.n];
            Hx && Hx.entries && (Ex ? rx.eHx(Hx, xx) : rx.removeEntry(Hx, xx)), xx.metadata[nE.k] = Ex
          } else {
            if (xx.metadata[nE.g] === Ex) return;
            var vx = xx.metadata[nE.e] || Kx.mHx;
            Ex ? vx.push(xx) : (0, QE.k)(vx, xx), xx.metadata[nE.g] = Ex
          }
        };
        var fx = () => {},
          cx = Ex * xx.Oh.xh.yp,
          Tx = (xx, Ex) => {
            xx.blocks.forEach((xx => {
              xx.hHx.xKx(Ex), xx.pHx.xKx(Ex), xx.LHx.forEach((xx => xx.xKx(Ex))), xx.blocks && Tx(xx, Ex)
            }))
          },
          px = (xx, Ex) => {
            var Hx = new Bx.l(xx[0], xx[1], xx[2]),
              Kx = new Bx.l(xx[0] + Ex, xx[1] + Ex, xx[2] + Ex);
            return new tE.b(Hx, Kx, void 0, void 0, void 0, fx)
          };
        rx = HH(Hx, Kx, xx.Oh, px, ((xx, Ex) => {
          for (var Hx = 0; Hx < ox.length; Hx++) {
            var Kx = ox[Hx];
            Kx.isEnabled(!1) && (vH(Kx, Ex) && bE.e.prototype.push.call(xx, Kx))
          }
        }))
      }
    }

    function oH(xx) {
      const {
        holderPosition: Ex,
        holderRotation: Hx,
        B5: Kx,
        fov: rx,
        near: vx,
        far: Bx
      } = xx.model.Z2, ox = xx.hKx;
      ox.position.jHx(Ex[0], Ex[1], Ex[2]), ox.rotation.jHx(Hx[0], Hx[1], Hx[2]);
      const fx = xx.camera;
      fx.position.jHx(Kx[0], Kx[1], Kx[2]), fx.fov = rx, fx.minZ = vx, fx.maxZ = Bx
    }

    function fH(xx) {
      const Ex = xx.bS(),
        Hx = Ex,
        Kx = Hx._gl;
      if (!Kx || Hx.dF < 2 || Ex.uC || Kx.getParameter(Kx.DEPTH_BITS) < 24) return !1;
      const rx = xx._renderingManager,
        vx = rx.getRenderingGroup(-1),
        Bx = rx.getRenderingGroup(0),
        ox = SE.b.prototype.render;
      return vx.render = function(xx, Ex, Hx, Kx, rx, vx, fx, cx, Tx) {
        (xx || Bx._empty) && ox.call(this, xx, Ex, Hx, Kx, rx, vx, fx, cx, Tx)
      }, Bx.render = function(xx, Hx, rx, Bx) {
        let fx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          px = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          hx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Px = arguments.length > 8 ? arguments[8] : void 0;
        xx ? ox.call(this, xx, Hx, rx, Bx, fx, cx, px, hx, Px) : (Ex.setAlphaMode(Tx.d.ALPHA_DISABLE), ox.call(this, null, !1, !1, Bx, fx, cx, px, !1), vx._empty || (Kx.depthRange(1, 1), ox.call(vx, null, Hx, rx, Bx, fx, cx, px, hx, Px), Kx.depthRange(0, 1)), ox.call(this, null, Hx, rx, Bx, !1, !1, !1, hx, Px))
      }, !0
    }

    function cH(xx, Ex) {
      return [Ex, aE.d].map(((Ex, Hx) => {
        const Kx = new rx.b("light", Bx.l.FromArray(Ex), xx);
        return Kx.diffuse = vx.e.FromArray([1, 1, 1]), Kx.specular = vx.e.FromArray([1, 1, 1]), Kx.intensity = aE.c[Hx], Kx
      }))
    }
    class TH extends fx.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(xx) {
        var Ex;
        this.heldTexture = xx, this.particleTexture = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.mirror) && void 0 !== Ex ? Ex : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        xx && (this.particleTexture = null, (0, cx.t)(this.heldTexture), this.heldTexture = null), super.dispose(xx, Ex, Hx)
      }
    }

    function pH(xx, Ex, Hx, Kx) {
      return Ex && !Ex.failed ? Ex.eC(Hx, Kx) : new TH(Hx, Kx, xx)
    }
    const hH = new WeakMap;

    function PH(xx, Ex, Hx) {
      var Kx;
      let rx = null !== (Kx = hH.get(xx)) && void 0 !== Kx ? Kx : null;
      return !rx && xx.bS().dF >= 2 && (rx = new cE(xx, (Ex => {
        console.error(`Particle programs failed in scene ${xx.uid}: ${Ex}`)
      })), hH.set(xx, rx)), pH(xx, rx, Ex, Hx)
    }
    const ZH = Kx.e.Zero();
    const jH = {
      SKx: function(xx, Ex) {
        return new pE(xx, Ex.Vk, {
          preserveDrawingBuffer: Ex.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      jKx: function(xx, Ex) {
        ! function(xx, Ex, Hx) {
          const Kx = new GE.c(xx.engine);
          xx.xx = Kx, Kx.detachControl(), Kx.autoClear = !1, dE.b.MIN_RENDERINGGROUPS = -1;
          for (let vx = dE.b.MIN_RENDERINGGROUPS; vx <= 1; vx++) Kx.setRenderingOrder(vx, SE.b.PainterSortCompare, SE.b.PainterSortCompare, SE.b.PainterSortCompare);
          Kx.setRenderingAutoClearDepthStencil(0, !1), YE.b.Enabled = !1, xx.cKx = new BH(xx, Math.round(Ex.TKx)), xx.hKx = new jE.e("camHolder", Kx), xx.camera = new ZE.b("camera", new Bx.l(0, 0, 0), Kx), xx.camera.parent = xx.hKx, oH(xx), (0, aE.g)(xx, ((xx, Ex, Hx) => (0, uE.g)(Ex, Hx, xx.xx))), Kx.clearColor = vx.h.FromArray(Ex.clearColor), Kx.ambientColor = vx.e.FromArray(Ex.ambientColor);
          const rx = Hx(Kx, Ex.ZKx);
          Kx.onNewLightAddedObservable.add((xx => {
            rx.some((Ex => Ex === xx)) || console.error(`Light "${xx.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Kx.skipPointerMovePicking = !0
        }(xx, Ex, cH), fH(xx.xx)
      },
      pKx: oH,
      setBabylonFog: function(xx, Ex, Hx, Kx) {
        const rx = xx.xx;
        rx.fogMode = 3, rx.fogStart = Ex, rx.fogEnd = Hx, rx.fogColor.set(Kx[0], Kx[1], Kx[2])
      },
      dKx: function(xx, Ex, Hx) {
        return xx.engine.dF >= 2 && !xx.GKx && (xx.GKx = new cE(xx.xx, xx.uKx)), pH(xx.xx, xx.GKx, Ex, Hx)
      },
      RKx: function(xx, Ex) {
        xx.xx.mD.forEach((Hx => {
          if (Hx instanceof oE) return void Hx.bHx(Ex, xx.Oh.gZ);
          const Kx = Hx;
          if (Kx.emitter.getConnectedParticleSystems)
            for (const xx of Kx._particles) xx.position.set(xx.position.x - Ex[0], xx.position.y - Ex[1], xx.position.z - Ex[2]);
          else {
            if (!Kx.worldOffset) throw new Error("Particle system has no world offset");
            Kx.worldOffset.x = -xx.Oh.gZ[0], Kx.worldOffset.y = -xx.Oh.gZ[1], Kx.worldOffset.z = -xx.Oh.gZ[2]
          }
        }))
      },
      linesFromArrays: function(xx, Ex, Hx) {
        const Kx = new ox.e(Ex, xx.xx, null, void 0, void 0, !1);
        return (0, uE.d)(Ex, Hx, xx.xx, Kx), Kx
      },
      kHx: NE,
      aKx: function(xx, Ex) {
        return ZH.origin.bC(Ex.origin), ZH.direction.bC(Ex.direction), ZH.length = Ex.length, ZH.epsilon = Ex.epsilon, ZH.aKx(xx, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);