export const id = 0;
export const ids = [0];
export const modules = {
  65494: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      addBabylonLights: () => yb,
      createSceneParticleSystem: () => Cb,
      default: () => Fb
    });
    var lY = bY(65498),
      HY = (bY(42570), bY(44719), bY(43059), bY(65504)),
      vY = bY(42991),
      qY = bY(42996),
      BY = bY(65511),
      VY = bY(65519),
      yY = bY(43940),
      pY = (bY(44735), bY(65536)),
      ZY = bY(65525),
      fY = bY(43893);
    const CY = new Map([
      [0, fY.e.ALPHA_ONEONE],
      [1, fY.e.ALPHA_COMBINE],
      [2, fY.e.ALPHA_ADD],
      [3, fY.e.ALPHA_MULTIPLY],
      [-1, fY.e.ALPHA_SUBTRACT]
    ]);

    function oY(YY) {
      var QY;
      return null !== (QY = CY.get(YY)) && void 0 !== QY ? QY : YY
    }
    const FY = [3, 2],
      xY = new Map;

    function KY(YY) {
      if (4 === YY) return FY;
      let QY = xY.get(YY);
      return QY || (QY = [YY], xY.set(YY, QY)), QY
    }
    var eY = bY(42448);
    const DY = 16,
      GY = 256,
      AY = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      LY = 256,
      mY = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 28,
        color2: 92,
        kF: 156,
        remap: 220
      },
      PY = [mY.colorCount, mY.velocityCount, mY.remapCount, mY.ramp],
      rY = "gpuParticles",
      jY = "gpuParticlesSummed",
      cY = mY,
      hY = YY => YY / 4,
      wY = (YY, QY, bY, lY) => Array.from({
        length: QY
      }, ((HY, vY) => `(${((YY,QY,bY)=>0===QY?`${YY} < 1`:QY===bY-1?`${YY} >= ${QY}`:`${YY} == ${QY}`)(YY,vY,QY)} ? ${bY(vY)} : ${lY})`)).join("\n\t\t+ "),
      dY = (YY, QY, bY) => `vec4 ${YY}(int i) {\n\treturn ${wY("i",bY,(YY=>`gpuParticleSystem[${QY+YY}]`),"vec4(0.0)")};\n}\n`,
      gY = `\n${dY("colorPositionsAt",hY(cY.colorPositions),4)}\n${dY("color1At",hY(cY.color1),DY)}\n${dY("color2At",hY(cY.color2),DY)}\n${dY("velocityAt",hY(cY.kF),DY)}\n${dY("remapStopAt",hY(cY.remap),DY)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${wY("j",4,(YY=>`v[${YY}]`),"0.0")};\n}\n`,
      zY = (YY, QY, bY, lY) => YY ? `${bY}(${lY})` : `gpuParticleSystem[${QY} + ${lY}]`,
      iY = YY => `gpuParticleSystem[${YY>>2}].${"xyzw"[3&YY]}`,
      uY = YY => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS 16\n#define COLOR_POSITIONS ${hY(cY.colorPositions)}\n#define COLOR1 ${hY(cY.color1)}\n#define COLOR2 ${hY(cY.color2)}\n#define VELOCITY ${hY(cY.kF)}\n#define REMAP ${hY(cY.remap)}\n#define RECORDS_PER_ROW 256\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[71];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${iY(cY.gravity)}, ${iY(cY.gravity+1)}, ${iY(cY.gravity+2)}); }\nint colorCount() { return int(${iY(cY.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${hY(cY.colorDead)}]; }\nint velocityCount() { return int(${iY(cY.velocityCount)}); }\nint remapCount() { return int(${iY(cY.remapCount)}); }\n${YY?gY:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${YY?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${zY(YY,"COLOR1","color1At","i")}, ${zY(YY,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${zY(YY,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${zY(YY,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${zY(YY,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${zY(YY,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${zY(YY,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${zY(YY,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${zY(YY,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      OY = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    eY.c.ShadersStore[`${rY}VertexShader`] = uY(!1), eY.c.ShadersStore[`${rY}PixelShader`] = OY, eY.c.ShadersStore[`${jY}VertexShader`] = uY(!0), eY.c.ShadersStore[`${jY}PixelShader`] = OY;
    const WY = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      tY = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var EY = bY(42597);
    class UY {
      constructor(YY) {
        this.capacity = YY, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const QY = Math.max(1, YY);
        this.records = new Float32Array(16 * QY), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(QY).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(YY) {
        const QY = this.capacity;
        for (let bY = 0; bY < QY; bY++) {
          const bY = this.cursor;
          if (this.cursor = bY + 1 === QY ? 0 : bY + 1, this.deaths[bY] <= YY) return bY
        }
        return -1
      }
      written(YY, QY) {
        this.deaths[YY] = QY, YY >= this.highWater && (this.highWater = YY + 1), this.uploadFrom < 0 ? (this.uploadFrom = YY, this.uploadTo = YY + 1) : YY >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, YY + 1) : this.wrapTo = Math.max(this.wrapTo, YY + 1)
      }
      shiftTimes(YY) {
        const QY = this.records,
          bY = 16 * this.highWater;
        for (let lY = AY.time; lY < bY; lY += 16) QY[lY] -= YY;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(YY) {
        this.uploadFrom >= 0 && (YY(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && YY(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(YY) {
        let QY = 0;
        for (let bY = 0; bY < this.highWater; bY++) this.deaths[bY] > YY && QY++;
        return QY
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var NY = bY(65522),
      IY = bY(65528);
    class sY {
      constructor() {
        this.particleEmitterType = new IY.b, this.texture = null, this.blendMode = 0, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = qY.l.Zero(), this.worldOffset = new qY.l(0, 0, 0), this.color1 = new vY.g(1, 1, 1, 1), this.color2 = new vY.g(1, 1, 1, 1), this.colorDead = new vY.g(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var YY;
        return null !== (YY = nY(this).direction1) && void 0 !== YY ? YY : qY.l.Zero()
      }
      set direction1(YY) {
        const QY = nY(this);
        QY.direction1 && (QY.direction1 = YY)
      }
      get direction2() {
        var YY;
        return null !== (YY = nY(this).direction2) && void 0 !== YY ? YY : qY.l.Zero()
      }
      set direction2(YY) {
        const QY = nY(this);
        QY.direction2 && (QY.direction2 = YY)
      }
      get minEmitBox() {
        var YY;
        return null !== (YY = nY(this).minEmitBox) && void 0 !== YY ? YY : qY.l.Zero()
      }
      set minEmitBox(YY) {
        const QY = nY(this);
        QY.minEmitBox && (QY.minEmitBox = YY)
      }
      get maxEmitBox() {
        var YY;
        return null !== (YY = nY(this).maxEmitBox) && void 0 !== YY ? YY : qY.l.Zero()
      }
      set maxEmitBox(YY) {
        const QY = nY(this);
        QY.maxEmitBox && (QY.maxEmitBox = YY)
      }
      createBoxEmitter(YY, QY, bY, lY) {
        const HY = new IY.b;
        return this.particleEmitterType = HY, HY.direction1 = YY, HY.direction2 = QY, HY.minEmitBox = bY, HY.maxEmitBox = lY, HY
      }
      addColorGradient(YY, QY, bY) {
        return this.colorGradients ??= [], this.colorGradients.push(new NY.b(YY, QY, bY)), this.colorGradients.sort(MY), this
      }
      removeColorGradient(YY) {
        return aY(this.colorGradients, YY), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(YY, QY, bY) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new NY.i(YY, QY, bY)), this.velocityGradients.sort(MY), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(YY, QY, bY) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new NY.i(YY, QY, bY)), this.colorRemapGradients.sort(MY), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(YY, QY) {
        return this.rampGradients ??= [], this.rampGradients.push(new NY.e(YY, QY)), this.rampGradients.sort(MY), this
      }
      removeRampGradient(YY) {
        return aY(this.rampGradients, YY), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function nY(YY) {
      return YY.particleEmitterType
    }

    function MY(YY, QY) {
      return YY.gradient < QY.gradient ? -1 : YY.gradient > QY.gradient ? 1 : 0
    }

    function aY(YY, QY) {
      const bY = YY ? YY.findIndex((YY => YY.gradient === QY)) : -1;
      bY >= 0 && YY.splice(bY, 1)
    }
    class XY extends sY {
      constructor(YY, QY, bY) {
        super(), this.name = YY, this.host = bY, this.onDispose = TY, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = qY.l.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Sf = !1, this.emitterMatrix = new qY.e, this.inverseEmitterMatrix = new qY.e, this.spawned = {
          position: new qY.l,
          direction: new qY.l
        }, this.ring = new UY(QY)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(YY) {
        var QY;
        null === (QY = this.emitterDisposed) || void 0 === QY || QY.remove(), this.emitterDisposed = null, this.emitterValue = YY, YY && RY(YY) && (this.emitterDisposed = YY.h_.add((() => {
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
        return !this.Sf && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var YY;
        let QY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Sf || (this.Sf = !0, null === (YY = this.emitterDisposed) || void 0 === YY || YY.remove(), this.emitterDisposed = null, QY && ((0, yY.o)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(YY) {
        const QY = this.emitter;
        return !!QY && !(RY(QY) && !QY.isEnabled()) && this.animate(YY)
      }
      animate(YY) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const QY = this.updateSpeed * YY;
        let bY;
        return this.manualEmitCount > -1 ? (bY = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (bY = this.emitRate * QY | 0, this.newPartsExcess += this.emitRate * QY - bY), this.newPartsExcess > 1 && (bY += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (bY = 0), this.alive = this.liveUntil > this.time, this.time += QY, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), bY > 0 && this.spawn(bY), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Sf && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var YY;
        return this.started = !1, null === (YY = this.onAnimationEnd) || void 0 === YY || YY.call(this), !!this.Sf || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(YY, QY) {
        YY[QY] = this.anchor[0] + this.shift[0] + this.worldOffset.x, YY[QY + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, YY[QY + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      vlY(YY, QY) {
        this.emitterValue && RY(this.emitterValue) ? (this.shift[0] -= YY[0], this.shift[1] -= YY[1], this.shift[2] -= YY[2]) : this.worldOffset.set(-QY[0], -QY[1], -QY[2])
      }
      spawn(YY) {
        var QY, bY;
        const lY = this.emitterValue,
          HY = RY(lY) ? lY.getWorldMatrix() : qY.e.TranslationToRef(lY.x, lY.y, lY.z, this.emitterMatrix);
        HY.invertToRef(this.inverseEmitterMatrix);
        const {
          position: vY,
          direction: BY
        } = this.spawned, VY = this.spawned, yY = this.ring, pY = this.liveUntil <= this.time;
        pY && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, yY.restart());
        const {
          records: ZY,
          recordBits: fY
        } = yY, CY = AY, oY = null === (QY = this.getColorGradients()) || void 0 === QY ? void 0 : QY[0], FY = oY ? oY.color1 : this.color1, xY = oY ? null !== (bY = oY.color2) && void 0 !== bY ? bY : oY.color1 : this.color2;
        for (let qY = 0; qY < YY; qY++) {
          const YY = yY.freeSlot(this.time);
          if (YY < 0) break;
          const QY = (0, EY.r)(this.minLifeTime, this.maxLifeTime),
            bY = (0, EY.r)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(HY, vY, VY, !1), this.particleEmitterType.startDirectionFunction(HY, BY, VY, !1, this.inverseEmitterMatrix), 0 === bY ? BY.set(0, 0, 0) : BY.scaleInPlace(bY);
          const lY = (0, EY.r)(this.minSize, this.maxSize);
          pY && 0 === qY && (this.anchor[0] = vY.x, this.anchor[1] = vY.y, this.anchor[2] = vY.z);
          const oY = 16 * YY;
          ZY[oY + CY.position] = vY.x - this.anchor[0] - this.shift[0], ZY[oY + CY.position + 1] = vY.y - this.anchor[1] - this.shift[1], ZY[oY + CY.position + 2] = vY.z - this.anchor[2] - this.shift[2], ZY[oY + CY.time] = this.time - this.epoch, ZY[oY + CY.direction] = BY.x, ZY[oY + CY.direction + 1] = BY.y, ZY[oY + CY.direction + 2] = BY.z, ZY[oY + CY.lifeTime] = QY, ZY[oY + CY.size] = lY, fY[oY + CY.seed] = 4294967296 * Math.random() >>> 0;
          const KY = Math.random();
          ZY[oY + CY.colour] = FY.r + (xY.r - FY.r) * KY, ZY[oY + CY.colour + 1] = FY.g + (xY.g - FY.g) * KY, ZY[oY + CY.colour + 2] = FY.b + (xY.b - FY.b) * KY, ZY[oY + CY.colour + 3] = FY.a + (xY.a - FY.a) * KY;
          const eY = this.time + QY;
          eY > this.liveUntil && (this.liveUntil = eY), yY.written(YY, eY)
        }
      }
    }

    function TY() {}

    function RY(YY) {
      return void 0 !== YY.position
    }

    function SY(YY, QY, bY, lY) {
      const HY = mY;
      QY.fill(0), YY.gravity.toArray(QY, HY.gravity), YY.colorDead.toArray(QY, HY.colorDead), bY[HY.ramp] = YY.useRampGradients ? 1 : 0;
      const vY = YY.getColorGradients(),
        qY = bQ(YY, vY, "colour", lY);
      bY[HY.colorCount] = qY;
      for (let fY = 0; fY < qY; fY++) {
        var BY;
        const YY = vY[lQ(vY, fY)];
        QY[HY.colorPositions + fY] = YY.gradient, YY.color1.toArray(QY, HY.color1 + 4 * fY), (null !== (BY = YY.color2) && void 0 !== BY ? BY : YY.color1).toArray(QY, HY.color2 + 4 * fY)
      }
      const VY = YY.getVelocityGradients(),
        yY = bQ(YY, VY, "kF", lY);
      bY[HY.velocityCount] = yY;
      for (let fY = 0; fY < yY; fY++) qQ(QY, HY.kF + 4 * fY, VY[lQ(VY, fY)]);
      const pY = YY.useRampGradients ? YY.getColorRemapGradients() : null,
        ZY = bQ(YY, pY, "colour remap", lY);
      bY[HY.remapCount] = ZY;
      for (let fY = 0; fY < ZY; fY++) qQ(QY, HY.remap + 4 * fY, pY[lQ(pY, fY)])
    }
    const JY = [];

    function kY(YY, QY) {
      return YQ(YY, JY), !vQ(JY, QY.key) && (QY.key.length = 0, QY.key.push(...JY), QY.key.length > 0 && function(YY, QY) {
        for (let bY = 0; bY < GY; bY++) NY.k.GetCurrentGradient(bY / GY, YY, ((YY, QY, bY) => {
          vY.d.LerpToRef(YY.color, QY.color, bY, QQ)
        })), QY[4 * bY] = 255 * QQ.r, QY[4 * bY + 1] = 255 * QQ.g, QY[4 * bY + 2] = 255 * QQ.b, QY[4 * bY + 3] = 255
      }(YY.getRampGradients(), QY.texels), !0)
    }

    function YQ(YY, QY) {
      QY.length = 0;
      const bY = YY.useRampGradients ? YY.getRampGradients() : null;
      if (null !== bY && void 0 !== bY && bY.length) {
        QY.push(bY.length);
        for (const YY of bY) QY.push(YY.gradient, YY.color.r, YY.color.g, YY.color.b)
      }
    }
    const QQ = new vY.d;

    function bQ(YY, QY, bY, lY) {
      return QY ? QY.length > DY ? (lY(`particleStops:${bY}`, `GPU particles use the first 2 and last 14 of more than 16 ${bY} gradient stops (${YY.name})`), DY) : QY.length : 0
    }

    function lQ(YY, QY) {
      return QY < 2 || YY.length <= DY ? QY : YY.length - DY + QY
    }
    const HQ = new Float32Array(284);
    new Uint32Array(HQ.buffer);

    function vQ(YY, QY) {
      if (YY.length !== QY.length) return !1;
      for (let bY = 0; bY < YY.length; bY++)
        if (YY[bY] !== QY[bY]) return !1;
      return !0
    }

    function qQ(YY, QY, bY) {
      var lY;
      YY[QY] = bY.gradient, YY[QY + 1] = bY.factor1, YY[QY + 2] = null !== (lY = bY.factor2) && void 0 !== lY ? lY : bY.factor1
    }
    class BQ extends XY {
      constructor(YY, QY, bY, lY) {
        super(YY, QY, bY), this.renderer = bY, this.KB = lY, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(284), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = {
          key: [],
          texels: new Uint8Array(1024)
        }, this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (YY, QY) => {
          const {
            engine: bY
          } = this, lY = bY._gl;
          bY._bindTextureDirectly(lY.TEXTURE_2D, this.records, !0), bY._unpackFlipY(!1);
          const HY = this.ring.recordBits;
          for (let vY = YY; vY < QY;) {
            const YY = Math.floor(vY / LY),
              bY = Math.min(QY, (YY + 1) * LY);
            lY.texSubImage2D(lY.TEXTURE_2D, 0, vY % LY * 4, YY, 4 * (bY - vY), 1, lY.RGBA_INTEGER, lY.UNSIGNED_INT, HY, 16 * vY), vY = bY
          }
          bY._bindTextureDirectly(lY.TEXTURE_2D, null)
        }, this.id = YY;
        const HY = lY.GK();
        this.engine = HY;
        const vY = Math.max(1, QY),
          qY = Math.min(vY, LY);
        this.records = HY.createRawTexture(null, 4 * qY, Math.ceil(vY / qY), pY.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, pY.e.TEXTURE_NEAREST_SAMPLINGMODE, null, pY.e.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.KB.getAnimationRatio() || 1;
        const QY = this.KB.getFrameId();
        if (QY === this.animatedFrame) return !1;
        const bY = super.animate(YY);
        return bY && (this.animatedFrame = QY, this.ring.takeUploads(this.uploadSlots)), bY
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(YY) {
        SY(this, this.uniforms, this.uniformBits, YY);
        for (const bY of PY) this.uniforms[bY] = this.uniformBits[bY];
        var QY;
        kY(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (QY = this.ramp) || void 0 === QY || QY.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = ZY.e.CreateRGBATexture(this.rampTexels.texels, GY, 1, this.KB, !1, !1, pY.e.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var YY;
        this.records.dispose(), null === (YY = this.ramp) || void 0 === YY || YY.dispose(), this.ramp = null
      }
    }
    const VQ = "the context was lost before the programs linked";
    class yQ {
      constructor(YY, QY) {
        this.KB = YY, this.reportFailure = QY, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = rY, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const QY = new Set;
          return (bY, lY) => {
            QY.has(bY) || (QY.add(bY), console.warn(YY + lY))
          }
        }(), this.engine = YY.GK(), this.whiteRamp = ZY.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, YY, !1, !1, pY.e.TEXTURE_NEAREST_SAMPLINGMODE);
        const bY = this.linkPair(rY),
          lY = null !== bY && bY !== VQ ? this.linkPair(jY) : bY;
        null === lY && null !== bY ? (console.warn(`GPU particles link their fallback here: ${bY}`), this.reportFailure(bY, !0)) : null !== lY && this.fail(lY === VQ ? VQ : null !== bY && void 0 !== bY ? bY : lY)
      }
      K8(YY, QY) {
        const bY = LY * this.engine.getCaps().maxTextureSize;
        QY > bY && this.warnOnce(`capacity:${YY}`, `particle system ${YY} holds ${bY} particles, not ${QY}: its records texture's limit`);
        const lY = new BQ(YY, Math.min(QY, bY), this, this.KB);
        return this.KB.addParticleSystem(lY), lY
      }
      canDraw(YY) {
        var QY, bY;
        if (this.failed || null === (QY = YY.texture) || void 0 === QY || null === (bY = QY.mirror) || void 0 === bY || !bY.isReady()) return !1;
        for (const lY of KY(YY.blendMode))
          if (!this.effectFor(lY).isReady()) return !1;
        return !0
      }
      disposeStopped(YY) {
        this.KB._toBeDisposed.push(YY)
      }
      remove(YY) {
        this.KB.removeParticleSystem(YY), YY.releaseGl()
      }
      render(YY) {
        var QY;
        if (!YY.isReady() || !YY.hasLiveParticles()) return 0;
        const {
          engine: bY,
          KB: lY,
          frame: HY
        } = this;
        YY.prepareDraw(this.warnOnce), YY.drawOffset(HY, 0), HY[3] = YY.drawTime();
        const vY = YY.ring.drawStart(),
          qY = YY.ring.drawCount(),
          BY = null !== (QY = YY.ramp) && void 0 !== QY ? QY : this.whiteRamp;
        bY.setState(!1);
        for (const VY of KY(YY.blendMode)) {
          const QY = this.effectFor(VY);
          bY.enableEffect(QY), QY.setTexture("gpuParticleTexture", YY.texture.mirror), QY.setTexture("gpuParticleRampTexture", BY), QY._bindTexture("gpuParticleRecords", YY.records), QY.setMatrix("gpuParticleView", lY.getViewMatrix()), QY.setMatrix("gpuParticleProjection", lY.getProjectionMatrix()), QY.setFloatArray4("gpuParticleSystem", YY.uniforms), QY.setFloat4("gpuParticleFrame", HY[0], HY[1], HY[2], HY[3]), QY.setFloat2("gpuParticleRange", vY, qY), QY.setFloat("gpuParticleRamp", YY.uniforms[mY.ramp]), bY.bindBuffers(this.vertexBuffers, null, QY), bY.setAlphaMode(oY(VY)), bY.drawArraysType(pY.e.MATERIAL_TriangleStripDrawMode, 0, 4, qY), QY._bindTexture("gpuParticleRecords", null)
        }
        return bY.setAlphaMode(pY.e.ALPHA_DISABLE), qY
      }
      linkPair(YY) {
        this.shader = YY, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(YY, ""), this.multiplyEffect = this.createEffect(YY, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(YY) {
        const QY = YY.getPipelineContext(),
          bY = this.gl();
        bY && null === this.pairFailure && (!QY || QY.isParallelCompiled && !QY.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : QY.isParallelCompiled && QY.program && (bY.getProgramParameter(QY.program, bY.LINK_STATUS) || this.programFailed(function(YY, QY, bY) {
          if (YY.isContextLost()) return VQ;
          for (const [lY, HY] of [
              ["VERTEX SHADER", QY.vertexShader],
              ["FRAGMENT SHADER", QY.fragmentShader]
            ]) {
            const QY = HY && !YY.getShaderParameter(HY, YY.COMPILE_STATUS) ? YY.getShaderInfoLog(HY) : null;
            if (QY) return `${lY} ${QY}`
          }
          return YY.getProgramInfoLog(bY) || "a program did not link"
        }(bY, QY, QY.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(YY) {
        return 3 === YY ? this.multiplyEffect : this.effect
      }
      createEffect(YY, QY) {
        return this.engine.createEffect(YY, [], WY, tY, QY, void 0, void 0, ((QY, bY) => {
          var lY;
          YY === this.shader && this.programFailed(null !== (lY = this.gl()) && void 0 !== lY && lY.isContextLost() ? VQ : function(YY) {
            const QY = YY.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(QY) ? "a program failed, its log not in this browser's stack" : QY.replace(/^Error: /, "")
          }(bY))
        }))
      }
      programFailed(YY) {
        this.linkingPair ? this.pairFailure ??= YY : this.fail(YY)
      }
      fail(YY) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${YY}`), this.reportFailure(YY, !1);
          for (const YY of this.KB.mw.slice()) YY instanceof BQ && YY.disposeOnStop && YY.dispose()
        }
      }
    }
    var pQ = bY(42412);
    class ZQ extends pQ.c {
      createEffect() {
        const YY = super.createEffect(...arguments);
        return CQ(YY), fQ.has(YY) || (fQ.add(YY), YY.onCompileObservable.add((() => {
          CQ(YY)
        }))), YY
      }
    }
    const fQ = new WeakSet;

    function CQ(YY) {
      YY._vertexSourceCodeBeforeMigration = "", YY._fragmentSourceCodeBeforeMigration = ""
    }
    var oQ = bY(42832),
      FQ = bY(43822),
      xQ = bY(42544),
      KQ = bY(42777),
      eQ = bY(42773),
      DQ = bY(42690),
      GQ = bY(44775),
      AQ = bY(44118),
      LQ = bY(65540),
      mQ = bY(65544),
      PQ = bY(65549),
      rQ = bY(42718),
      jQ = bY(44077),
      cQ = bY(44071),
      hQ = bY(42931);
    new Uint8Array(0), new Uint8Array(0);
    const wQ = "noa_terrain_material_override";
    new WeakMap, new WeakMap;
    new Uint32Array(0);

    function dQ(YY) {
      if (YY.visibility < 1 || !YY.isVisible || !YY.isEnabled() || YY.metadata[wQ] || !YY.isReady()) return !0;
      const QY = YY.Gw;
      if (!QY || 0 === QY.length) return !0;
      for (let bY = 0; bY < QY.length; bY++) {
        const lY = QY[bY],
          HY = lY.olY();
        if (!HY || !HY.isReadyForSubMesh(YY, lY, !1)) return !0
      }
      return !1
    }
    class gQ {
      constructor(YY, QY) {
        this.hf = YY, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, QY.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      CZ(YY) {
        var QY;
        const bY = this.armed;
        if (this.armed = !1, this.vis = null, !bY) return !1;
        this.culled = 0;
        const {
          hf: lY
        } = this, HY = null === (QY = lY.eW) || void 0 === QY ? void 0 : QY.visibility;
        if (!HY || !YY || lY.DZ.zW) return !1;
        if (!(lY.rZ.xlY[0] >= 4)) return !1;
        const vY = YY.getProjectionMatrix().m;
        if (0 !== vY[15]) return !1;
        const qY = lY.eo,
          BY = YY.globalPosition,
          VY = this.eye;
        return VY[0] = BY.x + qY[0], VY[1] = BY.y + qY[1], VY[2] = BY.z + qY[2], !!HY.eyeClear(VY[0], VY[1], VY[2], YY.minZ, vY, lY.rZ) && (this.vis = HY, this.passable.clear(), this.count = 0, !0)
      }
      see(YY, QY) {
        const bY = this.count++;
        if (bY === this.cellSlots.length) {
          const YY = new Int32Array(2 * bY);
          YY.set(this.cellSlots), this.cellSlots = YY
        }
        this.cellSlots[bY] = QY, this.meshes[bY] = YY
      }
      seeThrough(YY) {
        this.passable.add(YY)
      }
      finish(YY, QY) {
        const {
          vis: bY,
          eye: lY,
          meshes: HY,
          count: vY,
          cellSlots: qY
        } = this, {
          rZ: BY
        } = this.hf, [VY, yY] = BY.xlY, pY = null !== bY && bY.update(lY[0], lY[1], lY[2], BY.fZ, VY, yY, this.passable);
        let ZY = 0;
        for (let fY = 0; fY < vY; fY++) {
          const lY = HY[fY];
          if (pY) {
            const YY = 3 * qY[fY];
            if (YY >= 0 && !bY.isDrawn(QY[YY], QY[YY + 1], QY[YY + 2])) {
              ZY++;
              continue
            }
          }
          rQ.h.prototype.push.call(YY, lY)
        }
        HY.fill(null, 0, vY), this.count = 0, this.vis = null, this.culled = ZY
      }
    }
    const zQ = [0, 2, 4, 1, 3, 5, 0, 2],
      iQ = [1, 0, 3, 2, 5, 4];
    for (let xb = 6; xb < zQ.length; xb++)
      if (zQ[xb] !== zQ[xb - 6]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const uQ = zQ.length + 1;
    (() => {
      const YY = [];
      for (let QY = 0; QY < 6; QY++) YY[zQ[QY]] = QY
    })();

    function OQ(YY, QY) {
      return .0625 + .015625 * YY * YY / QY
    }

    function WQ(YY, QY, bY, lY, HY) {
      const vY = uQ;
      return function(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY) {
        return (qY <= YY - yY ? 0 : 1) | (qY >= QY + yY ? 0 : 2) | (BY <= bY - yY ? 0 : 4) | (BY >= lY + yY ? 0 : 8) | (VY <= HY - yY ? 0 : 16) | (VY >= vY + yY ? 0 : 32)
      }(YY[vY], YY[vY + 1], YY[vY + 2], YY[vY + 3], YY[vY + 4], YY[vY + 5], QY, bY, lY, HY)
    }(() => {
      const YY = [];
      for (let QY = 0; QY < zQ.length; QY++) {
        let bY = 0;
        for (let lY = QY + 1; lY <= zQ.length; lY++) {
          const HY = 1 << zQ[lY - 1];
          if (bY & HY) break;
          bY |= HY, YY.push({
            start: QY,
            end: lY,
            hY: bY
          })
        }
      }
    })();
    let tQ = 0;

    function EQ(YY, QY, bY) {
      let lY = -1,
        HY = 0;
      for (let vY = 0; vY < 6; vY++) {
        const bY = YY[vY],
          qY = YY[vY + 1];
        qY > bY && QY & 1 << iQ[vY] && (lY < 0 && (lY = bY), HY = qY)
      }
      return lY < 0 ? (bY[0] = 0, bY[1] = 0, 0) : (bY[0] = lY, bY[1] = HY - lY, HY - lY)
    }
    class UQ {
      constructor(YY, QY) {
        this.ZZ = YY, this.engine = QY, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(YY, QY) {
        if (!QY) return;
        const bY = QY.getProjectionMatrix().m,
          lY = 0 === tQ && 0 === bY[15],
          HY = QY.globalPosition,
          {
            engine: vY
          } = this,
          qY = lY ? function(YY, QY, bY) {
            return Math.min(Math.abs(YY[0] * QY), Math.abs(YY[5] * bY)) / 2
          }(bY, vY.getRenderWidth(), vY.getRenderHeight()) : 0;
        HY.x === this.eyeX && HY.y === this.eyeY && HY.z === this.eyeZ && qY === this.focalPx && lY === this.culling || (this.epoch++, this.eyeX = HY.x, this.eyeY = HY.y, this.eyeZ = HY.z, this.focalPx = qY, this.culling = lY);
        const {
          epoch: BY,
          range: VY
        } = this, yY = this.ZZ / 2, pY = yY * Math.sqrt(3), ZY = YY.data, fY = YY.length;
        let CY = 0;
        for (let FY = 0; FY < fY; FY++) {
          const YY = ZY[FY],
            QY = YY._noaFaceGroups;
          if (QY && (YY._noaFaceEpoch !== BY || YY._noaFaceMaterial !== YY.material)) {
            YY._noaFaceEpoch = BY, YY._noaFaceMaterial = YY.material;
            const bY = YY.Gw,
              vY = bY && 1 === bY.length ? bY[0] : null;
            let ZY = -1;
            if (lY && vY && ((oY = YY.material) && oY.backFaceCulling && (0 === oY.transparencyMode || 1 === oY.transparencyMode))) {
              const bY = YY.position,
                lY = HY.x - bY.x,
                vY = HY.y - bY.y,
                BY = HY.z - bY.z,
                VY = lY - yY,
                fY = vY - yY,
                CY = BY - yY;
              ZY = WQ(QY, lY, vY, BY, OQ(Math.sqrt(VY * VY + fY * fY + CY * CY) + pY, qY))
            }
            if (vY && ZY !== YY._noaFaceMask) {
              YY._noaFaceMask = ZY;
              let bY = 0,
                lY = QY[6]; - 1 !== ZY && (lY = EQ(QY, ZY, VY), bY = VY[0]), YY._noaFaceCount = lY, vY.indexStart = 6 * bY, vY.indexCount = 6 * lY, vY.setBoundingInfo(YY.x_())
            }
          }
          QY && 0 === YY._noaFaceCount || (ZY[CY++] = YY)
        }
        var oY;
        YY.length = CY
      }
    }
    var NQ = bY(44088),
      IQ = bY(42907),
      sQ = bY(65557),
      nQ = bY(42913),
      MQ = bY(42849);
    let aQ = 1;
    const XQ = new WeakSet;

    function TQ() {
      return aQ
    }

    function RQ() {
      aQ = aQ >= 1073741823 ? 1 : aQ + 1
    }

    function SQ(YY) {
      const QY = YY.metadata;
      if (!QY || !0 !== QY[cQ.f]) return;
      const bY = QY[cQ.j],
        lY = null === bY || void 0 === bY ? void 0 : bY._noaStamps;
      if (!bY || !lY) return;
      const HY = bY.entries.indexOf(YY);
      HY >= 0 && (lY[HY] = 0)
    }

    function JQ(YY) {
      const QY = YY.Gw;
      for (let bY = 0; bY < QY.length; bY++) {
        const YY = QY[bY].olY();
        if (YY && !YY.isFrozen) return !1
      }
      for (let bY = 0; bY < QY.length; bY++) {
        const YY = QY[bY].olY();
        YY && XQ.add(YY)
      }
      return !0
    }
    let kQ = !1;
    const Yb = new WeakSet;

    function Qb(YY, QY) {
      const bY = YY[QY];
      if ("function" !== typeof bY) throw new Error(`terrainDrawState: Babylon has no ${QY} to hook`);
      return bY
    }

    function bb(YY, QY, bY, lY, HY) {
      const vY = bY.rZ.fZ,
        qY = new Map;
      let BY = 0;
      const VY = new gQ(bY, YY),
        yY = new UQ(vY, YY.GK());
      ! function(YY) {
        if (Yb.has(YY) || (Yb.add(YY), YY.onContextLostObservable.add(RQ), YY.YlY.add(RQ)), kQ) return;
        kQ = !0;
        const QY = sQ.e.prototype,
          bY = Qb(QY, "_markSubMeshesAsDirty");
        Object.assign(QY, {
          _markSubMeshesAsDirty(YY) {
            bY.call(this, YY), SQ(this)
          }
        });
        const lY = Qb(MQ.e.prototype, "_syncParentEnabledState");
        Object.assign(MQ.e.prototype, {
          _syncParentEnabledState() {
            lY.call(this), SQ(this)
          }
        });
        const HY = Qb(nQ.e.prototype, "resetDrawCache");
        nQ.e.prototype.resetDrawCache = function(YY, QY) {
          HY.call(this, YY, QY), SQ(this.getMesh())
        };
        const vY = IQ.e.prototype,
          qY = Qb(vY, "markDirty");
        vY.markDirty = function(YY) {
          qY.call(this, YY), XQ.has(this) && RQ()
        };
        const BY = Qb(vY, "_markAllSubMeshesAsDirty");
        Object.assign(vY, {
          _markAllSubMeshesAsDirty(YY) {
            BY.call(this, YY), XQ.has(this) && RQ()
          }
        })
      }(YY.GK());
      let pY = new Float64Array(384),
        ZY = new Int32Array(64),
        fY = new Uint8Array(64),
        CY = new Float64Array(64),
        oY = new Int32Array(192),
        FY = 0;
      const xY = [],
        KY = new Float64Array(24),
        eY = () => {
          const YY = xY.pop();
          return void 0 !== YY ? (ZY[YY] = 0, YY) : (FY === ZY.length && (pY = lb(pY, new Float64Array(2 * pY.length)), ZY = lb(ZY, new Int32Array(2 * ZY.length)), fY = lb(fY, new Uint8Array(2 * fY.length)), CY = lb(CY, new Float64Array(2 * CY.length)), oY = lb(oY, new Int32Array(2 * oY.length))), FY++)
        },
        DY = YY => {
          const QY = 6 * YY._noaSlot,
            bY = YY.rlY[0],
            lY = YY.rlY[1];
          pY[QY] = bY.x, pY[QY + 1] = bY.y, pY[QY + 2] = bY.z, pY[QY + 3] = lY.x, pY[QY + 4] = lY.y, pY[QY + 5] = lY.z
        },
        GY = (YY, QY, bY) => {
          if (!bY) return VY.see(YY, -1), !1;
          const lY = dQ(YY);
          return lY && VY.seeThrough(CY[QY]), VY.see(YY, QY), !lY
        };
      let AY = -1;
      return YY.getActiveMeshCandidates = () => {
        const bY = YY.frustumPlanes,
          lY = QY._selectionContent;
        lY.reset(), (bY => {
          const lY = YY.frustumPlanes;
          BY = BY + 1 | 0 || 1;
          const HY = QY.blocks,
            vY = VY.CZ(YY.activeCamera),
            qY = vY && !0;
          if (qY) {
            const QY = YY.GK().currentRenderPassId;
            QY !== AY && (AY = QY, RQ())
          }
          const yY = TQ(),
            CY = qY && !1;
          HY.length > 0 && function(YY, QY) {
            for (let bY = 0; bY < 6; bY++) {
              const lY = YY[bY],
                HY = lY.normal;
              QY[4 * bY] = HY.x, QY[4 * bY + 1] = HY.y, QY[4 * bY + 2] = HY.z, QY[4 * bY + 3] = lY.d
            }
          }(lY, KY);
          const FY = pY,
            xY = ZY,
            eY = fY;
          for (let YY = 0; YY < HY.length; YY++) {
            const QY = HY[YY];
            if (!hQ.c.IsInFrustum(QY.rlY, lY)) continue;
            const pY = QY.entries;
            {
              const YY = QY._noaSlots,
                lY = QY._noaStamps,
                HY = QY._noaTerrain;
              for (let QY = 0; QY < pY.length; QY++) {
                const ZY = YY[QY];
                if (xY[ZY] !== BY && (xY[ZY] = BY, eY[ZY] = Hb(FY, 6 * ZY, KY) ? 1 : 0), 0 === eY[ZY]) continue;
                const fY = pY[QY];
                if (qY && lY[QY] === yY) CY && 1 === HY[QY] && dQ(fY) && 0, VY.see(fY, 1 === HY[QY] ? ZY : -1);
                else if (qY) {
                  lY[QY] = yY;
                  const YY = !0 === fY.metadata[NQ.b];
                  HY[QY] = YY ? 1 : 0;
                  const bY = GY(fY, ZY, YY);
                  !YY || bY && JQ(fY) || (lY[QY] = 0)
                } else vY ? GY(fY, ZY, !0 === fY.metadata[NQ.b]) : rQ.h.prototype.push.call(bY, fY)
              }
              continue
            }
          }
          vY && VY.finish(bY, oY)
        })(lY), yY.apply(lY, YY.activeCamera);
        const vY = QY.PlY;
        for (let YY = 0; YY < vY.length; YY++) {
          const QY = vY[YY];
          QY.isEnabled() && rQ.h.prototype.push.call(lY, QY)
        }
        return HY(lY, bY), lY
      }, {
        clY: () => VY.culled,
        llY: (YY, QY) => {
          const HY = Math.floor(QY[0] / vY),
            BY = Math.floor(QY[1] / vY),
            VY = Math.floor(QY[2] / vY),
            yY = `${HY}|${BY}|${VY}`;
          let pY = qY.get(yY);
          if (!pY) {
            const YY = [0, 0, 0];
            bY.hlY([HY * vY - 1, BY * vY - 1, VY * vY - 1], null, YY), pY = Object.assign(lY(YY, vY + 2), {
              wlY: yY,
              dlY: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: eY()
            }), DY(pY), CY[pY._noaSlot] = (0, jQ.i)(HY, BY, VY), oY[3 * pY._noaSlot] = HY, oY[3 * pY._noaSlot + 1] = BY, oY[3 * pY._noaSlot + 2] = VY, qY.set(yY, pY)
          }
          pY.dlY++, YY.metadata[cQ.n] = pY
        },
        glY: YY => {
          const QY = YY.metadata[cQ.n];
          QY && (QY.dlY--, QY.dlY <= 0 && (qY.delete(QY.wlY), xY.push(QY._noaSlot)), YY.metadata[cQ.n] = null)
        },
        mlY: (YY, QY) => {
          const bY = YY,
            lY = QY.metadata[cQ.n];
          (bY._noaSlots ??= []).push(lY._noaSlot), (bY._noaStamps ??= []).push(0), (bY._noaTerrain ??= []).push(0), bY.entries.push(QY)
        },
        removeEntry: (YY, QY) => {
          const bY = YY,
            lY = bY.entries,
            HY = lY.indexOf(QY);
          if (HY < 0) return;
          const vY = bY._noaSlots,
            qY = bY._noaStamps,
            BY = bY._noaTerrain,
            VY = lY.length - 1;
          lY[HY] = lY[VY], vY[HY] = vY[VY], qY[HY] = qY[VY], BY[HY] = BY[VY], lY.pop(), vY.pop(), qY.pop(), BY.pop()
        },
        vlY: YY => {
          for (const QY of qY.values()) {
            QY.abY.ilY(YY), QY.MbY.ilY(YY);
            for (const bY of QY.rlY) bY.ilY(YY);
            DY(QY)
          }
        }
      }
    }

    function lb(YY, QY) {
      return QY.set(YY), QY
    }

    function Hb(YY, QY, bY) {
      const lY = YY[QY],
        HY = YY[QY + 1],
        vY = YY[QY + 2],
        qY = YY[QY + 3],
        BY = YY[QY + 4],
        VY = YY[QY + 5];
      for (let yY = 0; yY < 24; yY += 4) {
        const YY = bY[yY],
          QY = bY[yY + 1],
          pY = bY[yY + 2];
        if (!(YY * (YY >= 0 ? qY : lY) + QY * (QY >= 0 ? BY : HY) + pY * (pY >= 0 ? VY : vY) + bY[yY + 3] >= 0)) return !1
      }
      return !0
    }

    function vb(YY, QY) {
      const bY = YY.KZ,
        lY = YY.metadata[cQ.t] * Math.max(Math.abs(bY.x), Math.abs(bY.y), Math.abs(bY.z)),
        HY = YY.position;
      for (let vY = 0; vY < 6; vY++) {
        const YY = QY[vY],
          bY = YY.normal;
        if (bY.x * HY.x + bY.y * HY.y + bY.z * HY.z + YY.d <= -lY) return !1
      }
      return !0
    }
    class qb {
      constructor(YY, QY) {
        var bY = YY.KB;
        bY.qJ(new PQ.d(bY));
        var lY = new LQ.d(VY);
        bY.WlY = lY, lY.blocks = [];
        var HY, vY = {},
          BY = [];
        this.textPlanes = BY, this.clY = () => HY.clY(), this.vlY = YY => {
          pY(lY, YY), HY.vlY(YY)
        }, this.llY = (QY, bY, qY) => {
          if (!QY.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!QY.metadata[cQ.j] && !QY.metadata[cQ.d]) {
            if (!bY) {
              var VY = lY.PlY;
              if (QY.metadata[cQ.r] && !QY.parent) {
                VY = BY;
                var pY = QY.x_().UlY;
                QY.metadata[cQ.t] = pY.center.length() + pY.radius, QY.jT = !0
              }
              return VY.push(QY), QY.metadata[cQ.b] = VY, void(QY.metadata[cQ.d] = !0)
            }
            var fY = Math.floor(qY[0] / yY),
              CY = Math.floor(qY[1] / yY),
              oY = Math.floor(qY[2] / yY),
              FY = fY + "|" + CY + "|" + oY,
              xY = vY[FY];
            if (!xY) {
              var KY = [fY * yY, CY * yY, oY * yY],
                eY = [0, 0, 0];
              YY.hf.hlY(KY, null, eY), xY = ZY(eY, yY), lY.blocks.push(xY), vY[FY] = xY, xY.wlY = FY
            }
            HY.llY(QY, qY), HY.mlY(xY, QY), xY.dlY = (xY.dlY || 0) + 1, QY.metadata[cQ.j] = xY, QY.metadata[cQ.f] = !0, QY.jT = !0
          }
        }, this.glY = YY => {
          if (YY.metadata) {
            YY.metadata[cQ.d] && ((0, jQ.n)(YY.metadata[cQ.b], YY), YY.metadata[cQ.d] = !1), YY.metadata[cQ.b] === BY && (YY.jT = !1), YY.metadata[cQ.b] = void 0, YY.metadata[cQ.t] = void 0;
            var QY = YY.metadata[cQ.j];
            QY && QY.entries && (YY.metadata[cQ.f] && HY.removeEntry(QY, YY), QY.dlY--, QY.dlY <= 0 && (delete vY[QY.wlY], (0, jQ.n)(lY.blocks, QY))), HY.glY(YY), YY.metadata[cQ.j] = null, YY.metadata[cQ.f] = !1
          }
        }, this.tlY = function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (YY.metadata[cQ.j]) {
            if (YY.metadata[cQ.f] === QY) return;
            var bY = YY.metadata[cQ.j];
            bY && bY.entries && (QY ? HY.mlY(bY, YY) : HY.removeEntry(bY, YY)), YY.metadata[cQ.f] = QY
          } else {
            if (YY.metadata[cQ.d] === QY) return;
            var vY = YY.metadata[cQ.b] || lY.PlY;
            QY ? vY.push(YY) : (0, jQ.n)(vY, YY), YY.metadata[cQ.d] = QY
          }
        };
        var VY = () => {},
          yY = QY * YY.hf.rZ.fZ,
          pY = (YY, QY) => {
            YY.blocks.forEach((YY => {
              YY.abY.ilY(QY), YY.MbY.ilY(QY), YY.rlY.forEach((YY => YY.ilY(QY))), YY.blocks && pY(YY, QY)
            }))
          },
          ZY = (YY, QY) => {
            var bY = new qY.l(YY[0], YY[1], YY[2]),
              lY = new qY.l(YY[0] + QY, YY[1] + QY, YY[2] + QY);
            return new mQ.d(bY, lY, void 0, void 0, void 0, VY)
          };
        HY = bb(bY, lY, YY.hf, ZY, ((YY, QY) => {
          for (var bY = 0; bY < BY.length; bY++) {
            var lY = BY[bY];
            lY.isEnabled(!1) && (vb(lY, QY) && rQ.h.prototype.push.call(YY, lY))
          }
        }))
      }
    }

    function Bb(YY) {
      const {
        holderPosition: QY,
        holderRotation: bY,
        p_: lY,
        fov: HY,
        near: vY,
        far: qY
      } = YY.model.y_, BY = YY.alY;
      BY.position.TbY(QY[0], QY[1], QY[2]), BY.rotation.TbY(bY[0], bY[1], bY[2]);
      const VY = YY.camera;
      VY.position.TbY(lY[0], lY[1], lY[2]), VY.fov = HY, VY.minZ = vY, VY.maxZ = qY
    }

    function Vb(YY) {
      const QY = YY.GK(),
        bY = QY,
        lY = bY._gl;
      if (!lY || bY.Mw < 2 || QY.B3 || lY.getParameter(lY.DEPTH_BITS) < 24) return !1;
      const HY = YY._renderingManager,
        vY = HY.getRenderingGroup(-1),
        qY = HY.getRenderingGroup(0),
        BY = KQ.c.prototype.render;
      return vY.render = function(YY, QY, bY, lY, HY, vY, VY, yY, pY) {
        (YY || qY._empty) && BY.call(this, YY, QY, bY, lY, HY, vY, VY, yY, pY)
      }, qY.render = function(YY, bY, HY, qY) {
        let VY = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          yY = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          ZY = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          fY = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          CY = arguments.length > 8 ? arguments[8] : void 0;
        YY ? BY.call(this, YY, bY, HY, qY, VY, yY, ZY, fY, CY) : (QY.setAlphaMode(pY.e.ALPHA_DISABLE), BY.call(this, null, !1, !1, qY, VY, yY, ZY, !1), vY._empty || (lY.depthRange(1, 1), BY.call(vY, null, bY, HY, qY, VY, yY, ZY, fY, CY), lY.depthRange(0, 1)), BY.call(this, null, bY, HY, qY, !1, !1, !1, fY, CY))
      }, !0
    }

    function yb(YY, QY) {
      return [QY, AQ.i].map(((QY, bY) => {
        const lY = new HY.b("light", qY.l.FromArray(QY), YY);
        return lY.diffuse = vY.d.FromArray([1, 1, 1]), lY.specular = vY.d.FromArray([1, 1, 1]), lY.intensity = AQ.e[bY], lY
      }))
    }
    class pb extends VY.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(YY) {
        var QY;
        this.heldTexture = YY, this.particleTexture = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.mirror) && void 0 !== QY ? QY : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        YY && (this.particleTexture = null, (0, yY.o)(this.heldTexture), this.heldTexture = null), super.dispose(YY, QY, bY)
      }
    }

    function Zb(YY, QY, bY, lY) {
      return QY && !QY.failed ? QY.K8(bY, lY) : new pb(bY, lY, YY)
    }
    const fb = new WeakMap;

    function Cb(YY, QY, bY) {
      var lY;
      let HY = null !== (lY = fb.get(YY)) && void 0 !== lY ? lY : null;
      return !HY && YY.GK().Mw >= 2 && (HY = new yQ(YY, (QY => {
        console.error(`Particle programs failed in scene ${YY.uid}: ${QY}`)
      })), fb.set(YY, HY)), Zb(YY, HY, QY, bY)
    }
    const ob = lY.b.Zero();
    const Fb = {
      klY: function(YY, QY) {
        return new ZQ(YY, QY.FX, {
          preserveDrawingBuffer: QY.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      SlY: function(YY, QY) {
        ! function(YY, QY, bY) {
          const lY = new DQ.e(YY.engine);
          YY.KB = lY, lY.detachControl(), lY.autoClear = !1, eQ.e.MIN_RENDERINGGROUPS = -1;
          for (let vY = eQ.e.MIN_RENDERINGGROUPS; vY <= 1; vY++) lY.setRenderingOrder(vY, KQ.c.PainterSortCompare, KQ.c.PainterSortCompare, KQ.c.PainterSortCompare);
          lY.setRenderingAutoClearDepthStencil(0, !1), xQ.c.Enabled = !1, YY.slY = new qb(YY, Math.round(QY.nlY)), YY.alY = new FQ.d("camHolder", lY), YY.camera = new oQ.e("camera", new qY.l(0, 0, 0), lY), YY.camera.parent = YY.alY, Bb(YY), (0, AQ.l)(YY, ((YY, QY, bY) => (0, GQ.j)(QY, bY, YY.KB))), lY.clearColor = vY.g.FromArray(QY.clearColor), lY.ambientColor = vY.d.FromArray(QY.ambientColor);
          const HY = bY(lY, QY.RlY);
          lY.onNewLightAddedObservable.add((YY => {
            HY.some((QY => QY === YY)) || console.error(`Light "${YY.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), lY.skipPointerMovePicking = !0
        }(YY, QY, yb), Vb(YY.KB)
      },
      MlY: Bb,
      setBabylonFog: function(YY, QY, bY, lY) {
        const HY = YY.KB;
        HY.fogMode = 3, HY.fogStart = QY, HY.fogEnd = bY, HY.fogColor.set(lY[0], lY[1], lY[2])
      },
      YHY: function(YY, QY, bY) {
        return YY.engine.Mw >= 2 && !YY.QHY && (YY.QHY = new yQ(YY.KB, YY.bHY)), Zb(YY.KB, YY.QHY, QY, bY)
      },
      HHY: function(YY, QY) {
        YY.KB.mw.forEach((bY => {
          if (bY instanceof BQ) return void bY.vlY(QY, YY.hf.eo);
          const lY = bY;
          if (lY.emitter.getConnectedParticleSystems)
            for (const YY of lY._particles) YY.position.set(YY.position.x - QY[0], YY.position.y - QY[1], YY.position.z - QY[2]);
          else {
            if (!lY.worldOffset) throw new Error("Particle system has no world offset");
            lY.worldOffset.x = -YY.hf.eo[0], lY.worldOffset.y = -YY.hf.eo[1], lY.worldOffset.z = -YY.hf.eo[2]
          }
        }))
      },
      linesFromArrays: function(YY, QY, bY) {
        const lY = new BY.c(QY, YY.KB, null, void 0, void 0, !1);
        return (0, GQ.f)(QY, bY, YY.KB, lY), lY
      },
      GlY: SQ,
      lHY: function(YY, QY) {
        return ob.origin.K3(QY.origin), ob.direction.K3(QY.direction), ob.length = QY.length, ob.epsilon = QY.epsilon, ob.lHY(YY, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);