export const id = 0;
export const ids = [0];
export const modules = {
  66100: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      addBabylonLights: () => KU,
      createSceneParticleSystem: () => hU,
      default: () => ZU
    });
    var Fw = Uw(66109),
      Dw = (Uw(43069), Uw(45584), Uw(43580), Uw(66120)),
      uw = Uw(43503),
      jw = Uw(43508),
      pw = Uw(66129),
      ow = Uw(66136),
      Lw = Uw(44828),
      Kw = (Uw(45597), Uw(66165)),
      tw = Uw(66151),
      ew = Uw(44767);
    const Qw = new Map([
      [0, ew.c.ALPHA_ONEONE],
      [1, ew.c.ALPHA_COMBINE],
      [2, ew.c.ALPHA_ADD],
      [3, ew.c.ALPHA_MULTIPLY],
      [-1, ew.c.ALPHA_SUBTRACT]
    ]);

    function hw(ww) {
      var Pw;
      return null !== (Pw = Qw.get(ww)) && void 0 !== Pw ? Pw : ww
    }
    const Ew = [3, 2],
      Zw = new Map;

    function gw(ww) {
      if (4 === ww) return Ew;
      let Pw = Zw.get(ww);
      return Pw || (Pw = [ww], Zw.set(ww, Pw)), Pw
    }
    var Ww = Uw(42936);
    const nw = 16,
      sw = 256,
      aw = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Aw = 256,
      lw = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        jZ: 156,
        remap: 220
      },
      dw = [lw.colorCount, lw.velocityCount, lw.remapCount, lw.ramp],
      Hw = "gpuParticles",
      qw = "gpuParticlesSummed",
      Mw = lw,
      mw = ww => ww / 4,
      fw = (ww, Pw, Uw, Fw) => Array.from({
        length: Pw
      }, ((Dw, uw) => `(${((ww,Pw,Uw)=>0===Pw?`${ww} < 1`:Pw===Uw-1?`${ww} >= ${Pw}`:`${ww} == ${Pw}`)(ww,uw,Pw)} ? ${Uw(uw)} : ${Fw})`)).join("\n\t\t+ "),
      Bw = (ww, Pw, Uw) => `vec4 ${ww}(int i) {\n\treturn ${fw("i",Uw,(ww=>`gpuParticleSystem[${Pw+ww}]`),"vec4(0.0)")};\n}\n`,
      zw = `\n${Bw("colorPositionsAt",mw(Mw.colorPositions),4)}\n${Bw("color1At",mw(Mw.color1),nw)}\n${Bw("color2At",mw(Mw.color2),nw)}\n${Bw("velocityAt",mw(Mw.jZ),nw)}\n${Bw("remapStopAt",mw(Mw.remap),nw)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${fw("j",4,(ww=>`v[${ww}]`),"0.0")};\n}\n`,
      Yw = (ww, Pw, Uw, Fw) => ww ? `${Uw}(${Fw})` : `gpuParticleSystem[${Pw} + ${Fw}]`,
      Sw = ww => `gpuParticleSystem[${ww>>2}].${"xyzw"[3&ww]}`,
      iw = ww => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${mw(Mw.colorPositions)}\n#define COLOR1 ${mw(Mw.color1)}\n#define COLOR2 ${mw(Mw.color2)}\n#define VELOCITY ${mw(Mw.jZ)}\n#define REMAP ${mw(Mw.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Sw(Mw.gravity)}, ${Sw(Mw.gravity+1)}, ${Sw(Mw.gravity+2)}); }\nint colorCount() { return int(${Sw(Mw.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${mw(Mw.colorDead)}]; }\nint velocityCount() { return int(${Sw(Mw.velocityCount)}); }\nint remapCount() { return int(${Sw(Mw.remapCount)}); }\n${ww?zw:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ww?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${Yw(ww,"COLOR1","color1At","i")}, ${Yw(ww,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${Yw(ww,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${Yw(ww,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${Yw(ww,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${Yw(ww,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${Yw(ww,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${Yw(ww,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${Yw(ww,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      kw = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Ww.d.ShadersStore[`${Hw}VertexShader`] = iw(!1), Ww.d.ShadersStore[`${Hw}PixelShader`] = kw, Ww.d.ShadersStore[`${qw}VertexShader`] = iw(!0), Ww.d.ShadersStore[`${qw}PixelShader`] = kw;
    const xw = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Gw = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var vw = Uw(43094);
    class Cw {
      constructor(ww) {
        this.capacity = ww, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Pw = Math.max(1, ww);
        this.records = new Float32Array(16 * Pw), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Pw).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ww) {
        const Pw = this.capacity;
        for (let Uw = 0; Uw < Pw; Uw++) {
          const Uw = this.cursor;
          if (this.cursor = Uw + 1 === Pw ? 0 : Uw + 1, this.deaths[Uw] <= ww) return Uw
        }
        return -1
      }
      written(ww, Pw) {
        this.deaths[ww] = Pw, ww >= this.highWater && (this.highWater = ww + 1), this.uploadFrom < 0 ? (this.uploadFrom = ww, this.uploadTo = ww + 1) : ww >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ww + 1) : this.wrapTo = Math.max(this.wrapTo, ww + 1)
      }
      shiftTimes(ww) {
        const Pw = this.records,
          Uw = 16 * this.highWater;
        for (let Fw = aw.time; Fw < Uw; Fw += 16) Pw[Fw] -= ww;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ww) {
        this.uploadFrom >= 0 && (ww(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ww(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ww) {
        let Pw = 0;
        for (let Uw = 0; Uw < this.highWater; Uw++) this.deaths[Uw] > ww && Pw++;
        return Pw
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var yw = Uw(66145),
      Rw = Uw(66158);
    class Ow {
      constructor() {
        this.particleEmitterType = new Rw.d, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = jw.m.Zero(), this.worldOffset = new jw.m(0, 0, 0), this.color1 = new uw.i(1, 1, 1, 1), this.color2 = new uw.i(1, 1, 1, 1), this.colorDead = new uw.i(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ww;
        return null !== (ww = Tw(this).direction1) && void 0 !== ww ? ww : jw.m.Zero()
      }
      set direction1(ww) {
        const Pw = Tw(this);
        Pw.direction1 && (Pw.direction1 = ww)
      }
      get direction2() {
        var ww;
        return null !== (ww = Tw(this).direction2) && void 0 !== ww ? ww : jw.m.Zero()
      }
      set direction2(ww) {
        const Pw = Tw(this);
        Pw.direction2 && (Pw.direction2 = ww)
      }
      get minEmitBox() {
        var ww;
        return null !== (ww = Tw(this).minEmitBox) && void 0 !== ww ? ww : jw.m.Zero()
      }
      set minEmitBox(ww) {
        const Pw = Tw(this);
        Pw.minEmitBox && (Pw.minEmitBox = ww)
      }
      get maxEmitBox() {
        var ww;
        return null !== (ww = Tw(this).maxEmitBox) && void 0 !== ww ? ww : jw.m.Zero()
      }
      set maxEmitBox(ww) {
        const Pw = Tw(this);
        Pw.maxEmitBox && (Pw.maxEmitBox = ww)
      }
      createBoxEmitter(ww, Pw, Uw, Fw) {
        const Dw = new Rw.d;
        return this.particleEmitterType = Dw, Dw.direction1 = ww, Dw.direction2 = Pw, Dw.minEmitBox = Uw, Dw.maxEmitBox = Fw, Dw
      }
      addColorGradient(ww, Pw, Uw) {
        return this.colorGradients ??= [], this.colorGradients.push(new yw.b(ww, Pw, Uw)), this.colorGradients.sort(Jw), this
      }
      removeColorGradient(ww) {
        return Vw(this.colorGradients, ww), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ww, Pw, Uw) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new yw.i(ww, Pw, Uw)), this.velocityGradients.sort(Jw), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ww, Pw, Uw) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new yw.i(ww, Pw, Uw)), this.colorRemapGradients.sort(Jw), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ww, Pw) {
        return this.rampGradients ??= [], this.rampGradients.push(new yw.e(ww, Pw)), this.rampGradients.sort(Jw), this
      }
      removeRampGradient(ww) {
        return Vw(this.rampGradients, ww), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Tw(ww) {
      return ww.particleEmitterType
    }

    function Jw(ww, Pw) {
      return ww.gradient < Pw.gradient ? -1 : ww.gradient > Pw.gradient ? 1 : 0
    }

    function Vw(ww, Pw) {
      const Uw = ww ? ww.findIndex((ww => ww.gradient === Pw)) : -1;
      Uw >= 0 && ww.splice(Uw, 1)
    }
    class rw extends Ow {
      constructor(ww, Pw, Uw) {
        super(), this.name = ww, this.host = Uw, this.onDispose = Iw, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = jw.m.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.oQ = !1, this.emitterMatrix = new jw.b, this.inverseEmitterMatrix = new jw.b, this.spawned = {
          position: new jw.m,
          direction: new jw.m
        }, this.ring = new Cw(Pw)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ww) {
        var Pw;
        null === (Pw = this.emitterDisposed) || void 0 === Pw || Pw.remove(), this.emitterDisposed = null, this.emitterValue = ww, ww && Xw(ww) && (this.emitterDisposed = ww.u6.add((() => {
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
        return !this.oQ && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ww;
        let Pw = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.oQ || (this.oQ = !0, null === (ww = this.emitterDisposed) || void 0 === ww || ww.remove(), this.emitterDisposed = null, Pw && ((0, Lw.y)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ww) {
        const Pw = this.emitter;
        return !!Pw && !(Xw(Pw) && !Pw.isEnabled()) && this.animate(ww)
      }
      animate(ww) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Pw = this.updateSpeed * ww;
        let Uw;
        return this.manualEmitCount > -1 ? (Uw = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (Uw = this.emitRate * Pw | 0, this.newPartsExcess += this.emitRate * Pw - Uw), this.newPartsExcess > 1 && (Uw += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (Uw = 0), this.alive = this.liveUntil > this.time, this.time += Pw, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), Uw > 0 && this.spawn(Uw), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.oQ && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ww;
        return this.started = !1, null === (ww = this.onAnimationEnd) || void 0 === ww || ww.call(this), !!this.oQ || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ww, Pw) {
        ww[Pw] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ww[Pw + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ww[Pw + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      iUw(ww, Pw) {
        this.emitterValue && Xw(this.emitterValue) ? (this.shift[0] -= ww[0], this.shift[1] -= ww[1], this.shift[2] -= ww[2]) : this.worldOffset.set(-Pw[0], -Pw[1], -Pw[2])
      }
      spawn(ww) {
        var Pw, Uw;
        const Fw = this.emitterValue,
          Dw = Xw(Fw) ? Fw.getWorldMatrix() : jw.b.TranslationToRef(Fw.x, Fw.y, Fw.z, this.emitterMatrix);
        Dw.invertToRef(this.inverseEmitterMatrix);
        const {
          position: uw,
          direction: pw
        } = this.spawned, ow = this.spawned, Lw = this.ring, Kw = this.liveUntil <= this.time;
        Kw && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Lw.restart());
        const {
          records: tw,
          recordBits: ew
        } = Lw, Qw = aw, hw = null === (Pw = this.getColorGradients()) || void 0 === Pw ? void 0 : Pw[0], Ew = hw ? hw.color1 : this.color1, Zw = hw ? null !== (Uw = hw.color2) && void 0 !== Uw ? Uw : hw.color1 : this.color2;
        for (let jw = 0; jw < ww; jw++) {
          const ww = Lw.freeSlot(this.time);
          if (ww < 0) break;
          const Pw = (0, vw.x)(this.minLifeTime, this.maxLifeTime),
            Uw = (0, vw.x)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Dw, uw, ow, !1), this.particleEmitterType.startDirectionFunction(Dw, pw, ow, !1, this.inverseEmitterMatrix), 0 === Uw ? pw.set(0, 0, 0) : pw.scaleInPlace(Uw);
          const Fw = (0, vw.x)(this.minSize, this.maxSize);
          Kw && 0 === jw && (this.anchor[0] = uw.x, this.anchor[1] = uw.y, this.anchor[2] = uw.z);
          const hw = 16 * ww;
          tw[hw + Qw.position] = uw.x - this.anchor[0] - this.shift[0], tw[hw + Qw.position + 1] = uw.y - this.anchor[1] - this.shift[1], tw[hw + Qw.position + 2] = uw.z - this.anchor[2] - this.shift[2], tw[hw + Qw.time] = this.time - this.epoch, tw[hw + Qw.direction] = pw.x, tw[hw + Qw.direction + 1] = pw.y, tw[hw + Qw.direction + 2] = pw.z, tw[hw + Qw.lifeTime] = Pw, tw[hw + Qw.size] = Fw, ew[hw + Qw.seed] = 4294967296 * Math.random() >>> 0;
          const gw = Math.random();
          tw[hw + Qw.colour] = Ew.r + (Zw.r - Ew.r) * gw, tw[hw + Qw.colour + 1] = Ew.g + (Zw.g - Ew.g) * gw, tw[hw + Qw.colour + 2] = Ew.b + (Zw.b - Ew.b) * gw, tw[hw + Qw.colour + 3] = Ew.a + (Zw.a - Ew.a) * gw;
          const Ww = this.time + Pw;
          Ww > this.liveUntil && (this.liveUntil = Ww), Lw.written(ww, Ww)
        }
      }
    }

    function Iw() {}

    function Xw(ww) {
      return void 0 !== ww.position
    }

    function Nw(ww, Pw, Uw, Fw) {
      const Dw = lw;
      Pw.fill(0), ww.gravity.toArray(Pw, Dw.gravity), ww.colorDead.toArray(Pw, Dw.colorDead), Uw[Dw.ramp] = ww.useRampGradients ? 1 : 0;
      const uw = ww.getColorGradients(),
        jw = FP(ww, uw, "colour", Fw);
      Uw[Dw.colorCount] = jw;
      for (let ew = 0; ew < jw; ew++) {
        var pw;
        const ww = uw[DP(uw, ew)];
        Pw[Dw.colorPositions + ew] = ww.gradient, ww.color1.toArray(Pw, Dw.color1 + 4 * ew), (null !== (pw = ww.color2) && void 0 !== pw ? pw : ww.color1).toArray(Pw, Dw.color2 + 4 * ew)
      }
      const ow = ww.getVelocityGradients(),
        Lw = FP(ww, ow, "jZ", Fw);
      Uw[Dw.velocityCount] = Lw;
      for (let ew = 0; ew < Lw; ew++) pP(Pw, Dw.jZ + 4 * ew, ow[DP(ow, ew)]);
      const Kw = ww.useRampGradients ? ww.getColorRemapGradients() : null,
        tw = FP(ww, Kw, "colour remap", Fw);
      Uw[Dw.remapCount] = tw;
      for (let ew = 0; ew < tw; ew++) pP(Pw, Dw.remap + 4 * ew, Kw[DP(Kw, ew)])
    }
    const bw = [];

    function wP(ww, Pw) {
      return PP(ww, bw), !jP(bw, Pw.key) && (Pw.key.length = 0, Pw.key.push(...bw), Pw.key.length > 0 && function(ww, Pw) {
        for (let Uw = 0; Uw < sw; Uw++) yw.l.GetCurrentGradient(Uw / sw, ww, ((ww, Pw, Uw) => {
          uw.e.LerpToRef(ww.color, Pw.color, Uw, UP)
        })), Pw[4 * Uw] = 255 * UP.r, Pw[4 * Uw + 1] = 255 * UP.g, Pw[4 * Uw + 2] = 255 * UP.b, Pw[4 * Uw + 3] = 255
      }(ww.getRampGradients(), Pw.texels), !0)
    }

    function PP(ww, Pw) {
      Pw.length = 0;
      const Uw = ww.useRampGradients ? ww.getRampGradients() : null;
      if (null !== Uw && void 0 !== Uw && Uw.length) {
        Pw.push(Uw.length);
        for (const ww of Uw) Pw.push(ww.gradient, ww.color.r, ww.color.g, ww.color.b)
      }
    }
    const UP = new uw.e;

    function FP(ww, Pw, Uw, Fw) {
      return Pw ? Pw.length > nw ? (Fw(`particleStops:${Uw}`, `GPU particles use the first 2 and last 14 of more than 16 ${Uw} gradient stops (${ww.name})`), nw) : Pw.length : 0
    }

    function DP(ww, Pw) {
      return Pw < 2 || ww.length <= nw ? Pw : ww.length - nw + Pw
    }
    const uP = new Float32Array(284);
    new Uint32Array(uP.buffer);

    function jP(ww, Pw) {
      if (ww.length !== Pw.length) return !1;
      for (let Uw = 0; Uw < ww.length; Uw++)
        if (ww[Uw] !== Pw[Uw]) return !1;
      return !0
    }

    function pP(ww, Pw, Uw) {
      var Fw;
      ww[Pw] = Uw.gradient, ww[Pw + 1] = Uw.factor1, ww[Pw + 2] = null !== (Fw = Uw.factor2) && void 0 !== Fw ? Fw : Uw.factor1
    }
    class oP extends rw {
      constructor(ww, Pw, Uw, Fw) {
        super(ww, Pw, Uw), this.renderer = Uw, this.OF = Fw, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ww, Pw) => {
          const {
            engine: Uw
          } = this, Fw = Uw._gl;
          Uw._bindTextureDirectly(Fw.TEXTURE_2D, this.records, !0), Uw._unpackFlipY(!1);
          const Dw = this.ring.recordBits;
          for (let uw = ww; uw < Pw;) {
            const ww = Math.floor(uw / Aw),
              Uw = Math.min(Pw, (ww + 1) * Aw);
            Fw.texSubImage2D(Fw.TEXTURE_2D, 0, uw % Aw * 4, ww, 4 * (Uw - uw), 1, Fw.RGBA_INTEGER, Fw.UNSIGNED_INT, Dw, 16 * uw), uw = Uw
          }
          Uw._bindTextureDirectly(Fw.TEXTURE_2D, null)
        }, this.id = ww;
        const Dw = Fw.jW();
        this.engine = Dw;
        const uw = Math.max(1, Pw),
          jw = Math.min(uw, Aw);
        this.records = Dw.createRawTexture(null, 4 * jw, Math.ceil(uw / jw), Kw.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Kw.b.TEXTURE_NEAREST_SAMPLINGMODE, null, Kw.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.OF.getAnimationRatio() || 1;
        const Pw = this.OF.getFrameId();
        if (Pw === this.animatedFrame) return !1;
        const Uw = super.animate(ww);
        return Uw && (this.animatedFrame = Pw, this.ring.takeUploads(this.uploadSlots)), Uw
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ww) {
        Nw(this, this.uniforms, this.uniformBits, ww);
        for (const Uw of dw) this.uniforms[Uw] = this.uniformBits[Uw];
        var Pw;
        wP(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Pw = this.ramp) || void 0 === Pw || Pw.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = tw.d.CreateRGBATexture(this.rampTexels.texels, sw, 1, this.OF, !1, !1, Kw.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ww;
        this.records.dispose(), null === (ww = this.ramp) || void 0 === ww || ww.dispose(), this.ramp = null
      }
    }
    const LP = "the context was lost before the programs linked";
    class KP {
      constructor(ww, Pw) {
        this.OF = ww, this.reportFailure = Pw, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Hw, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Pw = new Set;
          return (Uw, Fw) => {
            Pw.has(Uw) || (Pw.add(Uw), console.warn(ww + Fw))
          }
        }(), this.engine = ww.jW(), this.whiteRamp = tw.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ww, !1, !1, Kw.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const Uw = this.linkPair(Hw),
          Fw = null !== Uw && Uw !== LP ? this.linkPair(qw) : Uw;
        null === Fw && null !== Uw ? (console.warn(`GPU particles link their fallback here: ${Uw}`), this.reportFailure(Uw, !0)) : null !== Fw && this.fail(Fw === LP ? LP : null !== Uw && void 0 !== Uw ? Uw : Fw)
      }
      FX(ww, Pw) {
        const Uw = Aw * this.engine.getCaps().maxTextureSize;
        Pw > Uw && this.warnOnce(`capacity:${ww}`, `particle system ${ww} holds ${Uw} particles, not ${Pw}: its records texture's limit`);
        const Fw = new oP(ww, Math.min(Pw, Uw), this, this.OF);
        return this.OF.addParticleSystem(Fw), Fw
      }
      canDraw(ww) {
        var Pw, Uw;
        if (this.failed || null === (Pw = ww.texture) || void 0 === Pw || null === (Uw = Pw.mirror) || void 0 === Uw || !Uw.isReady()) return !1;
        for (const Fw of gw(ww.blendMode))
          if (!this.effectFor(Fw).isReady()) return !1;
        return !0
      }
      disposeStopped(ww) {
        this.OF._toBeDisposed.push(ww)
      }
      remove(ww) {
        this.OF.removeParticleSystem(ww), ww.releaseGl()
      }
      render(ww) {
        var Pw;
        if (!ww.isReady() || !ww.hasLiveParticles()) return 0;
        const {
          engine: Uw,
          OF: Fw,
          frame: Dw
        } = this;
        ww.prepareDraw(this.warnOnce), ww.drawOffset(Dw, 0), Dw[3] = ww.drawTime();
        const uw = ww.ring.drawStart(),
          jw = ww.ring.drawCount(),
          pw = null !== (Pw = ww.ramp) && void 0 !== Pw ? Pw : this.whiteRamp;
        Uw.setState(!1);
        for (const ow of gw(ww.blendMode)) {
          const Pw = this.effectFor(ow);
          Uw.enableEffect(Pw), Pw.setTexture("gpuParticleTexture", ww.texture.mirror), Pw.setTexture("gpuParticleRampTexture", pw), Pw._bindTexture("gpuParticleRecords", ww.records), Pw.setMatrix("gpuParticleView", Fw.getViewMatrix()), Pw.setMatrix("gpuParticleProjection", Fw.getProjectionMatrix()), Pw.setFloatArray4("gpuParticleSystem", ww.uniforms), Pw.setFloat4("gpuParticleFrame", Dw[0], Dw[1], Dw[2], Dw[3]), Pw.setFloat2("gpuParticleRange", uw, jw), Pw.setFloat("gpuParticleRamp", ww.uniforms[lw.ramp]), Uw.bindBuffers(this.vertexBuffers, null, Pw), Uw.setAlphaMode(hw(ow)), Uw.drawArraysType(Kw.b.MATERIAL_TriangleStripDrawMode, 0, 4, jw), Pw._bindTexture("gpuParticleRecords", null)
        }
        return Uw.setAlphaMode(Kw.b.ALPHA_DISABLE), jw
      }
      linkPair(ww) {
        this.shader = ww, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(ww, ""), this.multiplyEffect = this.createEffect(ww, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(ww) {
        const Pw = ww.getPipelineContext(),
          Uw = this.gl();
        Uw && null === this.pairFailure && (!Pw || Pw.isParallelCompiled && !Pw.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Pw.isParallelCompiled && Pw.program && (Uw.getProgramParameter(Pw.program, Uw.LINK_STATUS) || this.programFailed(function(ww, Pw, Uw) {
          if (ww.isContextLost()) return LP;
          for (const [Fw, Dw] of [
              ["VERTEX SHADER", Pw.vertexShader],
              ["FRAGMENT SHADER", Pw.fragmentShader]
            ]) {
            const Pw = Dw && !ww.getShaderParameter(Dw, ww.COMPILE_STATUS) ? ww.getShaderInfoLog(Dw) : null;
            if (Pw) return `${Fw} ${Pw}`
          }
          return ww.getProgramInfoLog(Uw) || "a program did not link"
        }(Uw, Pw, Pw.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ww) {
        return 3 === ww ? this.multiplyEffect : this.effect
      }
      createEffect(ww, Pw) {
        return this.engine.createEffect(ww, [], xw, Gw, Pw, void 0, void 0, ((Pw, Uw) => {
          var Fw;
          ww === this.shader && this.programFailed(null !== (Fw = this.gl()) && void 0 !== Fw && Fw.isContextLost() ? LP : function(ww) {
            const Pw = ww.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Pw) ? "a program failed, its log not in this browser's stack" : Pw.replace(/^Error: /, "")
          }(Uw))
        }))
      }
      programFailed(ww) {
        this.linkingPair ? this.pairFailure ??= ww : this.fail(ww)
      }
      fail(ww) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ww}`), this.reportFailure(ww, !1);
          for (const ww of this.OF.aY.slice()) ww instanceof oP && ww.disposeOnStop && ww.dispose()
        }
      }
    }
    var tP = Uw(42901);
    class eP extends tP.d {
      createEffect() {
        const ww = super.createEffect(...arguments);
        return hP(ww), QP.has(ww) || (QP.add(ww), ww.onCompileObservable.add((() => {
          hP(ww)
        }))), ww
      }
    }
    const QP = new WeakSet;

    function hP(ww) {
      ww._vertexSourceCodeBeforeMigration = "", ww._fragmentSourceCodeBeforeMigration = ""
    }
    var EP = Uw(43328),
      ZP = Uw(44694),
      gP = Uw(43044),
      WP = Uw(43277),
      nP = Uw(43272),
      sP = Uw(43190),
      aP = Uw(45649),
      AP = Uw(45026),
      lP = Uw(66167),
      dP = Uw(66171),
      HP = Uw(66179),
      qP = Uw(43224),
      MP = Uw(44998),
      mP = Uw(44991),
      fP = Uw(43424);
    new Uint8Array(0), new Uint8Array(0);
    const BP = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function zP(ww) {
      if (ww.visibility < 1 || !ww.isVisible || !ww.isEnabled() || ww.metadata[BP] || !ww.isReady()) return !0;
      const Pw = ww.ZY;
      if (!Pw || 0 === Pw.length) return !0;
      for (let Uw = 0; Uw < Pw.length; Uw++) {
        const Fw = Pw[Uw],
          Dw = Fw.OUw();
        if (!Dw || !Dw.isReadyForSubMesh(ww, Fw, !1)) return !0
      }
      return !1
    }
    class YP {
      constructor(ww, Pw) {
        this.ye = ww, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Pw.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      zt(ww) {
        var Pw;
        const Uw = this.armed;
        if (this.armed = !1, this.vis = null, !Uw) return !1;
        this.culled = 0;
        const {
          ye: Fw
        } = this, Dw = null === (Pw = Fw.rY) || void 0 === Pw ? void 0 : Pw.visibility;
        if (!Dw || !ww || Fw.vt.Qk) return !1;
        if (!(Fw.Tt.TUw[0] >= 4)) return !1;
        const uw = ww.getProjectionMatrix().m;
        if (0 !== uw[15]) return !1;
        const jw = Fw.Sh,
          pw = ww.globalPosition,
          ow = this.eye;
        return ow[0] = pw.x + jw[0], ow[1] = pw.y + jw[1], ow[2] = pw.z + jw[2], !!Dw.eyeClear(ow[0], ow[1], ow[2], ww.minZ, uw, Fw.Tt) && (this.vis = Dw, this.passable.clear(), this.count = 0, !0)
      }
      see(ww, Pw) {
        const Uw = this.count++;
        if (Uw === this.cellSlots.length) {
          const ww = new Int32Array(2 * Uw);
          ww.set(this.cellSlots), this.cellSlots = ww
        }
        this.cellSlots[Uw] = Pw, this.meshes[Uw] = ww
      }
      seeThrough(ww) {
        this.passable.add(ww)
      }
      finish(ww, Pw) {
        const {
          vis: Uw,
          eye: Fw,
          meshes: Dw,
          count: uw,
          cellSlots: jw
        } = this, {
          Tt: pw
        } = this.ye, [ow, Lw] = pw.TUw, Kw = null !== Uw && Uw.update(Fw[0], Fw[1], Fw[2], pw.Bt, ow, Lw, this.passable);
        let tw = 0;
        for (let ew = 0; ew < uw; ew++) {
          const Fw = Dw[ew];
          if (Kw) {
            const ww = 3 * jw[ew];
            if (ww >= 0 && !Uw.isDrawn(Pw[ww], Pw[ww + 1], Pw[ww + 2])) {
              tw++;
              continue
            }
          }
          qP.e.prototype.push.call(ww, Fw)
        }
        Dw.fill(null, 0, uw), this.count = 0, this.vis = null, this.culled = tw
      }
    }
    const SP = [0, 2, 4, 1, 3, 5, 0, 2],
      iP = [1, 0, 3, 2, 5, 4];
    for (let gU = 6; gU < SP.length; gU++)
      if (SP[gU] !== SP[gU - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const kP = SP.length + 1;
    (() => {
      const ww = [];
      for (let Pw = 0; Pw < 6; Pw++) ww[SP[Pw]] = Pw
    })();

    function xP(ww, Pw) {
      return .0625 + .015625 * ww * ww / Pw
    }

    function GP(ww, Pw, Uw, Fw, Dw) {
      const uw = kP;
      return function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw) {
        return (jw <= ww - Lw ? 0 : 1) | (jw >= Pw + Lw ? 0 : 2) | (pw <= Uw - Lw ? 0 : 4) | (pw >= Fw + Lw ? 0 : 8) | (ow <= Dw - Lw ? 0 : 16) | (ow >= uw + Lw ? 0 : 32)
      }(ww[uw], ww[uw + 1], ww[uw + 2], ww[uw + 3], ww[uw + 4], ww[uw + 5], Pw, Uw, Fw, Dw)
    }(() => {
      const ww = [];
      for (let Pw = 0; Pw < SP.length; Pw++) {
        let Uw = 0;
        for (let Fw = Pw + 1; Fw <= SP.length; Fw++) {
          const Dw = 1 << SP[Fw - 1];
          if (Uw & Dw) break;
          Uw |= Dw, ww.push({
            start: Pw,
            end: Fw,
            pU: Uw
          })
        }
      }
    })();
    let vP = 0;

    function CP(ww, Pw, Uw) {
      let Fw = -1,
        Dw = 0;
      for (let uw = 0; uw < 6; uw++) {
        const Uw = ww[uw],
          jw = ww[uw + 1];
        jw > Uw && Pw & 1 << iP[uw] && (Fw < 0 && (Fw = Uw), Dw = jw)
      }
      return Fw < 0 ? (Uw[0] = 0, Uw[1] = 0, 0) : (Uw[0] = Fw, Uw[1] = Dw - Fw, Dw - Fw)
    }
    class yP {
      constructor(ww, Pw) {
        this.ft = ww, this.engine = Pw, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ww, Pw) {
        if (!Pw) return;
        const Uw = Pw.getProjectionMatrix().m,
          Fw = 0 === vP && 0 === Uw[15],
          Dw = Pw.globalPosition,
          {
            engine: uw
          } = this,
          jw = Fw ? function(ww, Pw, Uw) {
            return Math.min(Math.abs(ww[0] * Pw), Math.abs(ww[5] * Uw)) / 2
          }(Uw, uw.getRenderWidth(), uw.getRenderHeight()) : 0;
        Dw.x === this.eyeX && Dw.y === this.eyeY && Dw.z === this.eyeZ && jw === this.focalPx && Fw === this.culling || (this.epoch++, this.eyeX = Dw.x, this.eyeY = Dw.y, this.eyeZ = Dw.z, this.focalPx = jw, this.culling = Fw);
        const {
          epoch: pw,
          range: ow
        } = this, Lw = this.ft / 2, Kw = Lw * Math.sqrt(3), tw = ww.data, ew = ww.length;
        let Qw = 0;
        for (let Ew = 0; Ew < ew; Ew++) {
          const ww = tw[Ew],
            Pw = ww._noaFaceGroups;
          if (Pw && (ww._noaFaceEpoch !== pw || ww._noaFaceMaterial !== ww.material)) {
            ww._noaFaceEpoch = pw, ww._noaFaceMaterial = ww.material;
            const Uw = ww.ZY,
              uw = Uw && 1 === Uw.length ? Uw[0] : null;
            let tw = -1;
            if (Fw && uw && ((hw = ww.material) && hw.backFaceCulling && (0 === hw.transparencyMode || 1 === hw.transparencyMode))) {
              const Uw = ww.position,
                Fw = Dw.x - Uw.x,
                uw = Dw.y - Uw.y,
                pw = Dw.z - Uw.z,
                ow = Fw - Lw,
                ew = uw - Lw,
                Qw = pw - Lw;
              tw = GP(Pw, Fw, uw, pw, xP(Math.sqrt(ow * ow + ew * ew + Qw * Qw) + Kw, jw))
            }
            if (uw && tw !== ww._noaFaceMask) {
              ww._noaFaceMask = tw;
              let Uw = 0,
                Fw = Pw[6]; - 1 !== tw && (Fw = CP(Pw, tw, ow), Uw = ow[0]), ww._noaFaceCount = Fw, uw.indexStart = 6 * Uw, uw.indexCount = 6 * Fw, uw.setBoundingInfo(ww.W4())
            }
          }
          Pw && 0 === ww._noaFaceCount || (tw[Qw++] = ww)
        }
        var hw;
        ww.length = Qw
      }
    }
    var RP = Uw(45003),
      OP = Uw(43405),
      cP = Uw(66186),
      TP = Uw(43409),
      JP = Uw(43349);
    let VP = 1;
    const rP = new WeakSet;

    function IP() {
      return VP
    }

    function XP() {
      VP = VP >= 1073741823 ? 1 : VP + 1
    }

    function NP(ww) {
      const Pw = ww.metadata;
      if (!Pw || !0 !== Pw[mP.i]) return;
      const Uw = Pw[mP.k],
        Fw = null === Uw || void 0 === Uw ? void 0 : Uw._noaStamps;
      if (!Uw || !Fw) return;
      const Dw = Uw.entries.indexOf(ww);
      Dw >= 0 && (Fw[Dw] = 0)
    }

    function bP(ww) {
      const Pw = ww.ZY;
      for (let Uw = 0; Uw < Pw.length; Uw++) {
        const ww = Pw[Uw].OUw();
        if (ww && !ww.isFrozen) return !1
      }
      for (let Uw = 0; Uw < Pw.length; Uw++) {
        const ww = Pw[Uw].OUw();
        ww && rP.add(ww)
      }
      return !0
    }
    let wU = !1;
    const PU = new WeakSet;

    function UU(ww, Pw) {
      const Uw = ww[Pw];
      if ("function" !== typeof Uw) throw new Error(`terrainDrawState: Babylon has no ${Pw} to hook`);
      return Uw
    }

    function FU(ww, Pw, Uw, Fw, Dw) {
      const uw = Uw.Tt.Bt,
        jw = new Map;
      let pw = 0;
      const ow = new YP(Uw, ww),
        Lw = new yP(uw, ww.jW());
      ! function(ww) {
        if (PU.has(ww) || (PU.add(ww), ww.onContextLostObservable.add(XP), ww.fUw.add(XP)), wU) return;
        wU = !0;
        const Pw = cP.d.prototype,
          Uw = UU(Pw, "_markSubMeshesAsDirty");
        Object.assign(Pw, {
          _markSubMeshesAsDirty(ww) {
            Uw.call(this, ww), NP(this)
          }
        });
        const Fw = UU(JP.d.prototype, "_syncParentEnabledState");
        Object.assign(JP.d.prototype, {
          _syncParentEnabledState() {
            Fw.call(this), NP(this)
          }
        });
        const Dw = UU(TP.b.prototype, "resetDrawCache");
        TP.b.prototype.resetDrawCache = function(ww, Pw) {
          Dw.call(this, ww, Pw), NP(this.getMesh())
        };
        const uw = OP.e.prototype,
          jw = UU(uw, "markDirty");
        uw.markDirty = function(ww) {
          jw.call(this, ww), rP.has(this) && XP()
        };
        const pw = UU(uw, "_markAllSubMeshesAsDirty");
        Object.assign(uw, {
          _markAllSubMeshesAsDirty(ww) {
            pw.call(this, ww), rP.has(this) && XP()
          }
        })
      }(ww.jW());
      let Kw = new Float64Array(384),
        tw = new Int32Array(64),
        ew = new Uint8Array(64),
        Qw = new Float64Array(64),
        hw = new Int32Array(192),
        Ew = 0;
      const Zw = [],
        gw = new Float64Array(24),
        Ww = () => {
          const ww = Zw.pop();
          return void 0 !== ww ? (tw[ww] = 0, ww) : (Ew === tw.length && (Kw = DU(Kw, new Float64Array(2 * Kw.length)), tw = DU(tw, new Int32Array(2 * tw.length)), ew = DU(ew, new Uint8Array(2 * ew.length)), Qw = DU(Qw, new Float64Array(2 * Qw.length)), hw = DU(hw, new Int32Array(2 * hw.length))), Ew++)
        },
        nw = ww => {
          const Pw = 6 * ww._noaSlot,
            Uw = ww.wFw[0],
            Fw = ww.wFw[1];
          Kw[Pw] = Uw.x, Kw[Pw + 1] = Uw.y, Kw[Pw + 2] = Uw.z, Kw[Pw + 3] = Fw.x, Kw[Pw + 4] = Fw.y, Kw[Pw + 5] = Fw.z
        },
        sw = (ww, Pw, Uw) => {
          if (!Uw) return ow.see(ww, -1), !1;
          const Fw = zP(ww);
          return Fw && ow.seeThrough(Qw[Pw]), ow.see(ww, Pw), !Fw
        };
      let aw = -1;
      return ww.getActiveMeshCandidates = () => {
        const Uw = ww.frustumPlanes,
          Fw = Pw._selectionContent;
        Fw.reset(), (Uw => {
          const Fw = ww.frustumPlanes;
          pw = pw + 1 | 0 || 1;
          const Dw = Pw.blocks,
            uw = ow.zt(ww.activeCamera),
            jw = uw && !0;
          if (jw) {
            const Pw = ww.jW().currentRenderPassId;
            Pw !== aw && (aw = Pw, XP())
          }
          const Lw = IP(),
            Qw = jw && !1;
          Dw.length > 0 && function(ww, Pw) {
            for (let Uw = 0; Uw < 6; Uw++) {
              const Fw = ww[Uw],
                Dw = Fw.normal;
              Pw[4 * Uw] = Dw.x, Pw[4 * Uw + 1] = Dw.y, Pw[4 * Uw + 2] = Dw.z, Pw[4 * Uw + 3] = Fw.d
            }
          }(Fw, gw);
          const Ew = Kw,
            Zw = tw,
            Ww = ew;
          for (let ww = 0; ww < Dw.length; ww++) {
            const Pw = Dw[ww];
            if (!fP.e.IsInFrustum(Pw.wFw, Fw)) continue;
            const Kw = Pw.entries;
            {
              const ww = Pw._noaSlots,
                Fw = Pw._noaStamps,
                Dw = Pw._noaTerrain;
              for (let Pw = 0; Pw < Kw.length; Pw++) {
                const tw = ww[Pw];
                if (Zw[tw] !== pw && (Zw[tw] = pw, Ww[tw] = uU(Ew, 6 * tw, gw) ? 1 : 0), 0 === Ww[tw]) continue;
                const ew = Kw[Pw];
                if (jw && Fw[Pw] === Lw) Qw && 1 === Dw[Pw] && zP(ew) && 0, ow.see(ew, 1 === Dw[Pw] ? tw : -1);
                else if (jw) {
                  Fw[Pw] = Lw;
                  const ww = !0 === ew.metadata[RP.d];
                  Dw[Pw] = ww ? 1 : 0;
                  const Uw = sw(ew, tw, ww);
                  !ww || Uw && bP(ew) || (Fw[Pw] = 0)
                } else uw ? sw(ew, tw, !0 === ew.metadata[RP.d]) : qP.e.prototype.push.call(Uw, ew)
              }
              continue
            }
          }
          uw && ow.finish(Uw, hw)
        })(Fw), Lw.apply(Fw, ww.activeCamera);
        const uw = Pw.bUw;
        for (let ww = 0; ww < uw.length; ww++) {
          const Pw = uw[ww];
          Pw.isEnabled() && qP.e.prototype.push.call(Fw, Pw)
        }
        return Dw(Fw, Uw), Fw
      }, {
        UFw: () => ow.culled,
        YUw: (ww, Pw) => {
          const Dw = Math.floor(Pw[0] / uw),
            pw = Math.floor(Pw[1] / uw),
            ow = Math.floor(Pw[2] / uw),
            Lw = `${Dw}|${pw}|${ow}`;
          let Kw = jw.get(Lw);
          if (!Kw) {
            const ww = [0, 0, 0];
            Uw.FFw([Dw * uw - 1, pw * uw - 1, ow * uw - 1], null, ww), Kw = Object.assign(Fw(ww, uw + 2), {
              DFw: Lw,
              uFw: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: Ww()
            }), nw(Kw), Qw[Kw._noaSlot] = (0, MP.g)(Dw, pw, ow), hw[3 * Kw._noaSlot] = Dw, hw[3 * Kw._noaSlot + 1] = pw, hw[3 * Kw._noaSlot + 2] = ow, jw.set(Lw, Kw)
          }
          Kw.uFw++, ww.metadata[mP.m] = Kw
        },
        jFw: ww => {
          const Pw = ww.metadata[mP.m];
          Pw && (Pw.uFw--, Pw.uFw <= 0 && (jw.delete(Pw.DFw), Zw.push(Pw._noaSlot)), ww.metadata[mP.m] = null)
        },
        NUw: (ww, Pw) => {
          const Uw = ww,
            Fw = Pw.metadata[mP.m];
          (Uw._noaSlots ??= []).push(Fw._noaSlot), (Uw._noaStamps ??= []).push(0), (Uw._noaTerrain ??= []).push(0), Uw.entries.push(Pw)
        },
        removeEntry: (ww, Pw) => {
          const Uw = ww,
            Fw = Uw.entries,
            Dw = Fw.indexOf(Pw);
          if (Dw < 0) return;
          const uw = Uw._noaSlots,
            jw = Uw._noaStamps,
            pw = Uw._noaTerrain,
            ow = Fw.length - 1;
          Fw[Dw] = Fw[ow], uw[Dw] = uw[ow], jw[Dw] = jw[ow], pw[Dw] = pw[ow], Fw.pop(), uw.pop(), jw.pop(), pw.pop()
        },
        iUw: ww => {
          for (const Pw of jw.values()) {
            Pw.AUw.oFw(ww), Pw.aUw.oFw(ww);
            for (const Uw of Pw.wFw) Uw.oFw(ww);
            nw(Pw)
          }
        }
      }
    }

    function DU(ww, Pw) {
      return Pw.set(ww), Pw
    }

    function uU(ww, Pw, Uw) {
      const Fw = ww[Pw],
        Dw = ww[Pw + 1],
        uw = ww[Pw + 2],
        jw = ww[Pw + 3],
        pw = ww[Pw + 4],
        ow = ww[Pw + 5];
      for (let Lw = 0; Lw < 24; Lw += 4) {
        const ww = Uw[Lw],
          Pw = Uw[Lw + 1],
          Kw = Uw[Lw + 2];
        if (!(ww * (ww >= 0 ? jw : Fw) + Pw * (Pw >= 0 ? pw : Dw) + Kw * (Kw >= 0 ? ow : uw) + Uw[Lw + 3] >= 0)) return !1
      }
      return !0
    }

    function jU(ww, Pw) {
      const Uw = ww.xt,
        Fw = ww.metadata[mP.w] * Math.max(Math.abs(Uw.x), Math.abs(Uw.y), Math.abs(Uw.z)),
        Dw = ww.position;
      for (let uw = 0; uw < 6; uw++) {
        const ww = Pw[uw],
          Uw = ww.normal;
        if (Uw.x * Dw.x + Uw.y * Dw.y + Uw.z * Dw.z + ww.d <= -Fw) return !1
      }
      return !0
    }
    class pU {
      constructor(ww, Pw) {
        var Uw = ww.OF;
        Uw.LO(new HP.e(Uw));
        var Fw = new lP.e(ow);
        Uw.tFw = Fw, Fw.blocks = [];
        var Dw, uw = {},
          pw = [];
        this.textPlanes = pw, this.UFw = () => Dw.UFw(), this.iUw = ww => {
          Kw(Fw, ww), Dw.iUw(ww)
        }, this.YUw = (Pw, Uw, jw) => {
          if (!Pw.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Pw.metadata[mP.k] && !Pw.metadata[mP.f]) {
            if (!Uw) {
              var ow = Fw.bUw;
              if (Pw.metadata[mP.u] && !Pw.parent) {
                ow = pw;
                var Kw = Pw.W4().hFw;
                Pw.metadata[mP.w] = Kw.center.length() + Kw.radius, Pw.Gy = !0
              }
              return ow.push(Pw), Pw.metadata[mP.e] = ow, void(Pw.metadata[mP.f] = !0)
            }
            var ew = Math.floor(jw[0] / Lw),
              Qw = Math.floor(jw[1] / Lw),
              hw = Math.floor(jw[2] / Lw),
              Ew = ew + "|" + Qw + "|" + hw,
              Zw = uw[Ew];
            if (!Zw) {
              var gw = [ew * Lw, Qw * Lw, hw * Lw],
                Ww = [0, 0, 0];
              ww.ye.FFw(gw, null, Ww), Zw = tw(Ww, Lw), Fw.blocks.push(Zw), uw[Ew] = Zw, Zw.DFw = Ew
            }
            Dw.YUw(Pw, jw), Dw.NUw(Zw, Pw), Zw.uFw = (Zw.uFw || 0) + 1, Pw.metadata[mP.k] = Zw, Pw.metadata[mP.i] = !0, Pw.Gy = !0
          }
        }, this.jFw = ww => {
          if (ww.metadata) {
            ww.metadata[mP.f] && ((0, MP.m)(ww.metadata[mP.e], ww), ww.metadata[mP.f] = !1), ww.metadata[mP.e] === pw && (ww.Gy = !1), ww.metadata[mP.e] = void 0, ww.metadata[mP.w] = void 0;
            var Pw = ww.metadata[mP.k];
            Pw && Pw.entries && (ww.metadata[mP.i] && Dw.removeEntry(Pw, ww), Pw.uFw--, Pw.uFw <= 0 && (delete uw[Pw.DFw], (0, MP.m)(Fw.blocks, Pw))), Dw.jFw(ww), ww.metadata[mP.k] = null, ww.metadata[mP.i] = !1
          }
        }, this.eFw = function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ww.metadata[mP.k]) {
            if (ww.metadata[mP.i] === Pw) return;
            var Uw = ww.metadata[mP.k];
            Uw && Uw.entries && (Pw ? Dw.NUw(Uw, ww) : Dw.removeEntry(Uw, ww)), ww.metadata[mP.i] = Pw
          } else {
            if (ww.metadata[mP.f] === Pw) return;
            var uw = ww.metadata[mP.e] || Fw.bUw;
            Pw ? uw.push(ww) : (0, MP.m)(uw, ww), ww.metadata[mP.f] = Pw
          }
        };
        var ow = () => {},
          Lw = Pw * ww.ye.Tt.Bt,
          Kw = (ww, Pw) => {
            ww.blocks.forEach((ww => {
              ww.AUw.oFw(Pw), ww.aUw.oFw(Pw), ww.wFw.forEach((ww => ww.oFw(Pw))), ww.blocks && Kw(ww, Pw)
            }))
          },
          tw = (ww, Pw) => {
            var Uw = new jw.m(ww[0], ww[1], ww[2]),
              Fw = new jw.m(ww[0] + Pw, ww[1] + Pw, ww[2] + Pw);
            return new dP.b(Uw, Fw, void 0, void 0, void 0, ow)
          };
        Dw = FU(Uw, Fw, ww.ye, tw, ((ww, Pw) => {
          for (var Uw = 0; Uw < pw.length; Uw++) {
            var Fw = pw[Uw];
            Fw.isEnabled(!1) && (jU(Fw, Pw) && qP.e.prototype.push.call(ww, Fw))
          }
        }))
      }
    }

    function oU(ww) {
      const {
        holderPosition: Pw,
        holderRotation: Uw,
        yN: Fw,
        fov: Dw,
        near: uw,
        far: jw
      } = ww.model.kN, pw = ww.aFw;
      pw.position.dUw(Pw[0], Pw[1], Pw[2]), pw.rotation.dUw(Uw[0], Uw[1], Uw[2]);
      const ow = ww.camera;
      ow.position.dUw(Fw[0], Fw[1], Fw[2]), ow.fov = Dw, ow.minZ = uw, ow.maxZ = jw
    }

    function LU(ww) {
      const Pw = ww.jW(),
        Uw = Pw,
        Fw = Uw._gl;
      if (!Fw || Uw.fY < 2 || Pw.RV || Fw.getParameter(Fw.DEPTH_BITS) < 24) return !1;
      const Dw = ww._renderingManager,
        uw = Dw.getRenderingGroup(-1),
        jw = Dw.getRenderingGroup(0),
        pw = WP.b.prototype.render;
      return uw.render = function(ww, Pw, Uw, Fw, Dw, uw, ow, Lw, Kw) {
        (ww || jw._empty) && pw.call(this, ww, Pw, Uw, Fw, Dw, uw, ow, Lw, Kw)
      }, jw.render = function(ww, Uw, Dw, jw) {
        let ow = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Lw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          tw = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ew = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Qw = arguments.length > 8 ? arguments[8] : void 0;
        ww ? pw.call(this, ww, Uw, Dw, jw, ow, Lw, tw, ew, Qw) : (Pw.setAlphaMode(Kw.b.ALPHA_DISABLE), pw.call(this, null, !1, !1, jw, ow, Lw, tw, !1), uw._empty || (Fw.depthRange(1, 1), pw.call(uw, null, Uw, Dw, jw, ow, Lw, tw, ew, Qw), Fw.depthRange(0, 1)), pw.call(this, null, Uw, Dw, jw, !1, !1, !1, ew, Qw))
      }, !0
    }

    function KU(ww, Pw) {
      return [Pw, AP.e].map(((Pw, Uw) => {
        const Fw = new Dw.b("light", jw.m.FromArray(Pw), ww);
        return Fw.diffuse = uw.e.FromArray([1, 1, 1]), Fw.specular = uw.e.FromArray([1, 1, 1]), Fw.intensity = AP.d[Uw], Fw
      }))
    }
    class tU extends ow.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ww) {
        var Pw;
        this.heldTexture = ww, this.particleTexture = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.mirror) && void 0 !== Pw ? Pw : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ww && (this.particleTexture = null, (0, Lw.y)(this.heldTexture), this.heldTexture = null), super.dispose(ww, Pw, Uw)
      }
    }

    function eU(ww, Pw, Uw, Fw) {
      return Pw && !Pw.failed ? Pw.FX(Uw, Fw) : new tU(Uw, Fw, ww)
    }
    const QU = new WeakMap;

    function hU(ww, Pw, Uw) {
      var Fw;
      let Dw = null !== (Fw = QU.get(ww)) && void 0 !== Fw ? Fw : null;
      return !Dw && ww.jW().fY >= 2 && (Dw = new KP(ww, (Pw => {
        console.error(`Particle programs failed in scene ${ww.uid}: ${Pw}`)
      })), QU.set(ww, Dw)), eU(ww, Dw, Pw, Uw)
    }
    const EU = Fw.b.Zero();
    const ZU = {
      qFw: function(ww, Pw) {
        return new eP(ww, Pw.Py, {
          preserveDrawingBuffer: Pw.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      dFw: function(ww, Pw) {
        ! function(ww, Pw, Uw) {
          const Fw = new sP.c(ww.engine);
          ww.OF = Fw, Fw.detachControl(), Fw.autoClear = !1, nP.c.MIN_RENDERINGGROUPS = -1;
          for (let uw = nP.c.MIN_RENDERINGGROUPS; uw <= 1; uw++) Fw.setRenderingOrder(uw, WP.b.PainterSortCompare, WP.b.PainterSortCompare, WP.b.PainterSortCompare);
          Fw.setRenderingAutoClearDepthStencil(0, !1), gP.c.Enabled = !1, ww.WFw = new pU(ww, Math.round(Pw.nFw)), ww.aFw = new ZP.e("camHolder", Fw), ww.camera = new EP.c("camera", new jw.m(0, 0, 0), Fw), ww.camera.parent = ww.aFw, oU(ww), (0, AP.h)(ww, ((ww, Pw, Uw) => (0, aP.k)(Pw, Uw, ww.OF))), Fw.clearColor = uw.i.FromArray(Pw.clearColor), Fw.ambientColor = uw.e.FromArray(Pw.ambientColor);
          const Dw = Uw(Fw, Pw.lFw);
          Fw.onNewLightAddedObservable.add((ww => {
            Dw.some((Pw => Pw === ww)) || console.error(`Light "${ww.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Fw.skipPointerMovePicking = !0
        }(ww, Pw, KU), LU(ww.OF)
      },
      sFw: oU,
      setBabylonFog: function(ww, Pw, Uw, Fw) {
        const Dw = ww.OF;
        Dw.fogMode = 3, Dw.fogStart = Pw, Dw.fogEnd = Uw, Dw.fogColor.set(Fw[0], Fw[1], Fw[2])
      },
      MFw: function(ww, Pw, Uw) {
        return ww.engine.fY >= 2 && !ww.mFw && (ww.mFw = new KP(ww.OF, ww.fFw)), eU(ww.OF, ww.mFw, Pw, Uw)
      },
      zFw: function(ww, Pw) {
        ww.OF.aY.forEach((Uw => {
          if (Uw instanceof oP) return void Uw.iUw(Pw, ww.ye.Sh);
          const Fw = Uw;
          if (Fw.emitter.getConnectedParticleSystems)
            for (const ww of Fw._particles) ww.position.set(ww.position.x - Pw[0], ww.position.y - Pw[1], ww.position.z - Pw[2]);
          else {
            if (!Fw.worldOffset) throw new Error("Particle system has no world offset");
            Fw.worldOffset.x = -ww.ye.Sh[0], Fw.worldOffset.y = -ww.ye.Sh[1], Fw.worldOffset.z = -ww.ye.Sh[2]
          }
        }))
      },
      linesFromArrays: function(ww, Pw, Uw) {
        const Fw = new pw.e(Pw, ww.OF, null, void 0, void 0, !1);
        return (0, aP.g)(Pw, Uw, ww.OF, Fw), Fw
      },
      rUw: NP,
      BFw: function(ww, Pw) {
        return EU.origin.cV(Pw.origin), EU.direction.cV(Pw.direction), EU.length = Pw.length, EU.epsilon = Pw.epsilon, EU.BFw(ww, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);