export const id = 290;
export const ids = [290];
export const modules = {
  40093: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF
    });
    var KF = IF(40097);
    class sF {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    sF.Instances = [], sF.OnEnginesDisposedObservable = new KF.c, sF._LastCreatedScene = null, sF.UseFallbackTexture = !0, sF.FallbackTexture = ""
  },
  40085: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      static SetMatrixPrecision(FF) {
        if (KF.MatrixTrackPrecisionChange = !1, FF && !KF.MatrixUse64Bits && KF.MatrixTrackedMatrices)
          for (let cF = 0; cF < KF.MatrixTrackedMatrices.length; ++cF) {
            const FF = KF.MatrixTrackedMatrices[cF],
              IF = FF._m;
            FF._m = new Array(16);
            for (let cF = 0; cF < 16; ++cF) FF._m[cF] = IF[cF]
          }
        KF.MatrixUse64Bits = FF, KF.MatrixCurrentType = KF.MatrixUse64Bits ? Array : Float32Array, KF.MatrixTrackedMatrices = null
      }
    }
    KF.MatrixUse64Bits = !1, KF.MatrixTrackPrecisionChange = !0, KF.MatrixCurrentType = Float32Array, KF.MatrixTrackedMatrices = []
  },
  40106: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF,
      f: () => oF,
      j: () => bF,
      m: () => KF,
      o: () => AF,
      r: () => uF
    });
    class KF {}

    function sF(FF) {
      FF.updateFlag = KF._UpdateFlagSeed++
    }

    function AF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const sF = FF.fuF(),
        AF = cF.fuF(),
        uF = sF[0],
        iF = sF[1],
        bF = sF[2],
        oF = sF[3],
        rF = sF[4],
        GF = sF[5],
        kF = sF[6],
        QF = sF[7],
        YF = sF[8],
        zF = sF[9],
        BF = sF[10],
        JF = sF[11],
        SF = sF[12],
        VF = sF[13],
        tF = sF[14],
        RF = sF[15],
        pF = AF[0],
        fF = AF[1],
        MF = AF[2],
        eF = AF[3],
        DF = AF[4],
        LF = AF[5],
        CF = AF[6],
        xF = AF[7],
        aF = AF[8],
        qF = AF[9],
        PF = AF[10],
        TF = AF[11],
        dF = AF[12],
        XF = AF[13],
        yF = AF[14],
        lF = AF[15];
      IF[KF] = uF * pF + iF * DF + bF * aF + oF * dF, IF[KF + 1] = uF * fF + iF * LF + bF * qF + oF * XF, IF[KF + 2] = uF * MF + iF * CF + bF * PF + oF * yF, IF[KF + 3] = uF * eF + iF * xF + bF * TF + oF * lF, IF[KF + 4] = rF * pF + GF * DF + kF * aF + QF * dF, IF[KF + 5] = rF * fF + GF * LF + kF * qF + QF * XF, IF[KF + 6] = rF * MF + GF * CF + kF * PF + QF * yF, IF[KF + 7] = rF * eF + GF * xF + kF * TF + QF * lF, IF[KF + 8] = YF * pF + zF * DF + BF * aF + JF * dF, IF[KF + 9] = YF * fF + zF * LF + BF * qF + JF * XF, IF[KF + 10] = YF * MF + zF * CF + BF * PF + JF * yF, IF[KF + 11] = YF * eF + zF * xF + BF * TF + JF * lF, IF[KF + 12] = SF * pF + VF * DF + tF * aF + RF * dF, IF[KF + 13] = SF * fF + VF * LF + tF * qF + RF * XF, IF[KF + 14] = SF * MF + VF * CF + tF * PF + RF * yF, IF[KF + 15] = SF * eF + VF * xF + tF * TF + RF * lF
    }

    function uF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      AF(FF, cF, IF.fuF(), KF), sF(IF)
    }

    function iF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const KF = FF.fuF();
      cF[IF] = KF[0], cF[IF + 1] = KF[1], cF[IF + 2] = KF[2], cF[IF + 3] = KF[3], cF[IF + 4] = KF[4], cF[IF + 5] = KF[5], cF[IF + 6] = KF[6], cF[IF + 7] = KF[7], cF[IF + 8] = KF[8], cF[IF + 9] = KF[9], cF[IF + 10] = KF[10], cF[IF + 11] = KF[11], cF[IF + 12] = KF[12], cF[IF + 13] = KF[13], cF[IF + 14] = KF[14], cF[IF + 15] = KF[15]
    }

    function bF(FF, cF) {
      const IF = oF(FF, cF.fuF());
      return IF && sF(cF), IF
    }

    function oF(FF, cF) {
      const IF = FF.fuF(),
        KF = IF[0],
        sF = IF[1],
        AF = IF[2],
        uF = IF[3],
        iF = IF[4],
        bF = IF[5],
        oF = IF[6],
        rF = IF[7],
        GF = IF[8],
        kF = IF[9],
        QF = IF[10],
        YF = IF[11],
        zF = IF[12],
        BF = IF[13],
        JF = IF[14],
        SF = IF[15],
        VF = QF * SF - JF * YF,
        tF = kF * SF - BF * YF,
        RF = kF * JF - BF * QF,
        pF = GF * SF - zF * YF,
        fF = GF * JF - QF * zF,
        MF = GF * BF - zF * kF,
        eF = +(bF * VF - oF * tF + rF * RF),
        DF = -(iF * VF - oF * pF + rF * fF),
        LF = +(iF * tF - bF * pF + rF * MF),
        CF = -(iF * RF - bF * fF + oF * MF),
        xF = KF * eF + sF * DF + AF * LF + uF * CF;
      if (0 === xF) return !1;
      const aF = 1 / xF,
        qF = oF * SF - JF * rF,
        PF = bF * SF - BF * rF,
        TF = bF * JF - BF * oF,
        dF = iF * SF - zF * rF,
        XF = iF * JF - zF * oF,
        yF = iF * BF - zF * bF,
        lF = oF * YF - QF * rF,
        HF = bF * YF - kF * rF,
        OF = bF * QF - kF * oF,
        UF = iF * YF - GF * rF,
        hF = iF * QF - GF * oF,
        mF = iF * kF - GF * bF,
        nF = -(sF * VF - AF * tF + uF * RF),
        ZF = +(KF * VF - AF * pF + uF * fF),
        jF = -(KF * tF - sF * pF + uF * MF),
        NF = +(KF * RF - sF * fF + AF * MF),
        wF = +(sF * qF - AF * PF + uF * TF),
        EF = -(KF * qF - AF * dF + uF * XF),
        gF = +(KF * PF - sF * dF + uF * yF),
        WF = -(KF * TF - sF * XF + AF * yF),
        vF = -(sF * lF - AF * HF + uF * OF),
        Fc = +(KF * lF - AF * UF + uF * hF),
        cc = -(KF * HF - sF * UF + uF * mF),
        Ic = +(KF * OF - sF * hF + AF * mF);
      return cF[0] = eF * aF, cF[1] = nF * aF, cF[2] = wF * aF, cF[3] = vF * aF, cF[4] = DF * aF, cF[5] = ZF * aF, cF[6] = EF * aF, cF[7] = Fc * aF, cF[8] = LF * aF, cF[9] = jF * aF, cF[10] = gF * aF, cF[11] = cc * aF, cF[12] = CF * aF, cF[13] = NF * aF, cF[14] = WF * aF, cF[15] = Ic * aF, !0
    }
    KF._UpdateFlagSeed = 0
  },
  40071: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => zF,
      h: () => YF,
      i: () => tF,
      l: () => JF,
      n: () => GF,
      o: () => kF,
      r: () => QF
    });
    var KF = IF(40076),
      sF = IF(40083),
      AF = IF(40085),
      uF = IF(40093),
      iF = IF(40104),
      bF = IF(40106),
      oF = IF(40111);
    const rF = FF => parseInt(FF.toString().replace(/\W/g, ""));
    class GF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = FF, this.y = cF
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let FF = rF(this.x);
        return FF = 397 * FF ^ rF(this.y), FF
      }
      toArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[cF] = this.x, FF[cF + 1] = this.y, this
      }
      JG(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return GF.FromArrayToRef(FF, cF, this), this
      }
      fuF() {
        return [this.x, this.y]
      }
      vy(FF) {
        return this.x = FF.x, this.y = FF.y, this
      }
      gIF(FF, cF) {
        return this.x = FF, this.y = cF, this
      }
      set(FF, cF) {
        return this.gIF(FF, cF)
      }
      RIF(FF) {
        return this.gIF(FF, FF)
      }
      add(FF) {
        return new GF(this.x + FF.x, this.y + FF.y)
      }
      addToRef(FF, cF) {
        return cF.x = this.x + FF.x, cF.y = this.y + FF.y, cF
      }
      addInPlace(FF) {
        return this.x += FF.x, this.y += FF.y, this
      }
      addInPlaceFromFloats(FF, cF) {
        return this.x += FF, this.y += cF, this
      }
      addVector3(FF) {
        return new GF(this.x + FF.x, this.y + FF.y)
      }
      subtract(FF) {
        return new GF(this.x - FF.x, this.y - FF.y)
      }
      subtractToRef(FF, cF) {
        return cF.x = this.x - FF.x, cF.y = this.y - FF.y, cF
      }
      VoF(FF) {
        return this.x -= FF.x, this.y -= FF.y, this
      }
      multiplyInPlace(FF) {
        return this.x *= FF.x, this.y *= FF.y, this
      }
      multiply(FF) {
        return new GF(this.x * FF.x, this.y * FF.y)
      }
      multiplyToRef(FF, cF) {
        return cF.x = this.x * FF.x, cF.y = this.y * FF.y, cF
      }
      multiplyByFloats(FF, cF) {
        return new GF(this.x * FF, this.y * cF)
      }
      divide(FF) {
        return new GF(this.x / FF.x, this.y / FF.y)
      }
      divideToRef(FF, cF) {
        return cF.x = this.x / FF.x, cF.y = this.y / FF.y, cF
      }
      divideInPlace(FF) {
        return this.x = this.x / FF.x, this.y = this.y / FF.y, this
      }
      minimizeInPlace(FF) {
        return this.minimizeInPlaceFromFloats(FF.x, FF.y)
      }
      maximizeInPlace(FF) {
        return this.maximizeInPlaceFromFloats(FF.x, FF.y)
      }
      minimizeInPlaceFromFloats(FF, cF) {
        return this.x = Math.min(FF, this.x), this.y = Math.min(cF, this.y), this
      }
      maximizeInPlaceFromFloats(FF, cF) {
        return this.x = Math.max(FF, this.x), this.y = Math.max(cF, this.y), this
      }
      subtractFromFloats(FF, cF) {
        return new GF(this.x - FF, this.y - cF)
      }
      subtractFromFloatsToRef(FF, cF, IF) {
        return IF.x = this.x - FF, IF.y = this.y - cF, IF
      }
      nY() {
        return new GF(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(FF) {
        return FF.x = -this.x, FF.y = -this.y, FF
      }
      scaleInPlace(FF) {
        return this.x *= FF, this.y *= FF, this
      }
      scale(FF) {
        return new GF(this.x * FF, this.y * FF)
      }
      scaleToRef(FF, cF) {
        return cF.x = this.x * FF, cF.y = this.y * FF, cF
      }
      scaleAndAddToRef(FF, cF) {
        return cF.x += this.x * FF, cF.y += this.y * FF, cF
      }
      equals(FF) {
        return FF && this.x === FF.x && this.y === FF.y
      }
      equalsWithEpsilon(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
        return FF && (0, iF.WithinEpsilon)(this.x, FF.x, cF) && (0, iF.WithinEpsilon)(this.y, FF.y, cF)
      }
      goF(FF, cF) {
        return this.x === FF && this.y === cF
      }
      floor() {
        return new GF(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(FF) {
        return FF.x = Math.floor(this.x), FF.y = Math.floor(this.y), FF
      }
      fract() {
        return new GF(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(FF) {
        return FF.x = this.x - Math.floor(this.x), FF.y = this.y - Math.floor(this.y), FF
      }
      rotate(FF) {
        return this.rotateToRef(FF, new GF)
      }
      rotateToRef(FF, cF) {
        const IF = Math.cos(FF),
          KF = Math.sin(FF);
        return cF.x = IF * this.x - KF * this.y, cF.y = KF * this.x + IF * this.y, cF
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y)
      }
      lengthSquared() {
        return this.x * this.x + this.y * this.y
      }
      normalize() {
        return this.normalizeFromLength(this.length())
      }
      normalizeFromLength(FF) {
        return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
      }
      normalizeToNew() {
        const FF = new GF;
        return this.normalizeToRef(FF), FF
      }
      normalizeToRef(FF) {
        const cF = this.length();
        return 0 === cF || 1 === cF ? (FF.x = this.x, FF.y = this.y, FF) : this.scaleToRef(1 / cF, FF)
      }
      clone() {
        return new GF(this.x, this.y)
      }
      dot(FF) {
        return this.x * FF.x + this.y * FF.y
      }
      static Zero() {
        return new GF(0, 0)
      }
      static One() {
        return new GF(1, 1)
      }
      static Random() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new GF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
      }
      static RandomToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).gIF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
      }
      static get ZeroReadOnly() {
        return GF._ZeroReadOnly
      }
      static FromArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new GF(FF[cF], FF[cF + 1])
      }
      static FromArrayToRef(FF, cF, IF) {
        return IF.x = FF[cF], IF.y = FF[cF + 1], IF
      }
      static FromFloatsToRef(FF, cF, IF) {
        return IF.gIF(FF, cF), IF
      }
      static CatmullRom(FF, cF, IF, KF, sF) {
        const AF = sF * sF,
          uF = sF * AF,
          iF = .5 * (2 * cF.x + (-FF.x + IF.x) * sF + (2 * FF.x - 5 * cF.x + 4 * IF.x - KF.x) * AF + (-FF.x + 3 * cF.x - 3 * IF.x + KF.x) * uF),
          bF = .5 * (2 * cF.y + (-FF.y + IF.y) * sF + (2 * FF.y - 5 * cF.y + 4 * IF.y - KF.y) * AF + (-FF.y + 3 * cF.y - 3 * IF.y + KF.y) * uF);
        return new GF(iF, bF)
      }
      static ClampToRef(FF, cF, IF, KF) {
        return KF.x = (0, iF.Clamp)(FF.x, cF.x, IF.x), KF.y = (0, iF.Clamp)(FF.y, cF.y, IF.y), KF
      }
      static Clamp(FF, cF, IF) {
        const KF = (0, iF.Clamp)(FF.x, cF.x, IF.x),
          sF = (0, iF.Clamp)(FF.y, cF.y, IF.y);
        return new GF(KF, sF)
      }
      static Hermite(FF, cF, IF, KF, sF) {
        const AF = sF * sF,
          uF = sF * AF,
          iF = 2 * uF - 3 * AF + 1,
          bF = -2 * uF + 3 * AF,
          oF = uF - 2 * AF + sF,
          rF = uF - AF,
          kF = FF.x * iF + IF.x * bF + cF.x * oF + KF.x * rF,
          QF = FF.y * iF + IF.y * bF + cF.y * oF + KF.y * rF;
        return new GF(kF, QF)
      }
      static Hermite1stDerivative(FF, cF, IF, KF, sF) {
        return this.Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, new GF)
      }
      static Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF) {
        const uF = sF * sF;
        return AF.x = 6 * (uF - sF) * FF.x + (3 * uF - 4 * sF + 1) * cF.x + 6 * (-uF + sF) * IF.x + (3 * uF - 2 * sF) * KF.x, AF.y = 6 * (uF - sF) * FF.y + (3 * uF - 4 * sF + 1) * cF.y + 6 * (-uF + sF) * IF.y + (3 * uF - 2 * sF) * KF.y, AF
      }
      static Lerp(FF, cF, IF) {
        return GF.LerpToRef(FF, cF, IF, new GF)
      }
      static LerpToRef(FF, cF, IF, KF) {
        return KF.x = FF.x + (cF.x - FF.x) * IF, KF.y = FF.y + (cF.y - FF.y) * IF, KF
      }
      static Dot(FF, cF) {
        return FF.x * cF.x + FF.y * cF.y
      }
      static Normalize(FF) {
        return GF.NormalizeToRef(FF, new GF)
      }
      static NormalizeToRef(FF, cF) {
        return FF.normalizeToRef(cF), cF
      }
      static Minimize(FF, cF) {
        const IF = FF.x < cF.x ? FF.x : cF.x,
          KF = FF.y < cF.y ? FF.y : cF.y;
        return new GF(IF, KF)
      }
      static Maximize(FF, cF) {
        const IF = FF.x > cF.x ? FF.x : cF.x,
          KF = FF.y > cF.y ? FF.y : cF.y;
        return new GF(IF, KF)
      }
      static Transform(FF, cF) {
        return GF.TransformToRef(FF, cF, new GF)
      }
      static TransformToRef(FF, cF, IF) {
        const KF = cF.m,
          sF = FF.x * KF[0] + FF.y * KF[4] + KF[12],
          AF = FF.x * KF[1] + FF.y * KF[5] + KF[13];
        return IF.x = sF, IF.y = AF, IF
      }
      static PointInTriangle(FF, cF, IF, KF) {
        const sF = .5 * (-IF.y * KF.x + cF.y * (-IF.x + KF.x) + cF.x * (IF.y - KF.y) + IF.x * KF.y),
          AF = sF < 0 ? -1 : 1,
          uF = (cF.y * KF.x - cF.x * KF.y + (KF.y - cF.y) * FF.x + (cF.x - KF.x) * FF.y) * AF,
          iF = (cF.x * IF.y - cF.y * IF.x + (cF.y - IF.y) * FF.x + (IF.x - cF.x) * FF.y) * AF;
        return uF > 0 && iF > 0 && uF + iF < 2 * sF * AF
      }
      static Distance(FF, cF) {
        return Math.sqrt(GF.DistanceSquared(FF, cF))
      }
      static DistanceSquared(FF, cF) {
        const IF = FF.x - cF.x,
          KF = FF.y - cF.y;
        return IF * IF + KF * KF
      }
      static Center(FF, cF) {
        return GF.CenterToRef(FF, cF, new GF)
      }
      static CenterToRef(FF, cF, IF) {
        return IF.gIF((FF.x + cF.x) / 2, (FF.y + cF.y) / 2)
      }
      static DistanceOfPointFromSegment(FF, cF, IF) {
        const KF = GF.DistanceSquared(cF, IF);
        if (0 === KF) return GF.Distance(FF, cF);
        const sF = IF.subtract(cF),
          AF = Math.max(0, Math.min(1, GF.Dot(FF.subtract(cF), sF) / KF)),
          uF = cF.add(sF.multiplyByFloats(AF, AF));
        return GF.Distance(FF, uF)
      }
    }
    GF._V8PerformanceHack = new GF(.5, .5), GF._ZeroReadOnly = GF.Zero();
    class kF {
      get x() {
        return this._x
      }
      set x(FF) {
        this._x = FF, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(FF) {
        this._y = FF, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(FF) {
        this._z = FF, this._isDirty = !0
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = FF, this._y = cF, this._z = IF
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "vY"
      }
      getHashCode() {
        let FF = rF(this._x);
        return FF = 397 * FF ^ rF(this._y), FF = 397 * FF ^ rF(this._z), FF
      }
      fuF() {
        return [this._x, this._y, this._z]
      }
      toArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[cF] = this._x, FF[cF + 1] = this._y, FF[cF + 2] = this._z, this
      }
      JG(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return kF.FromArrayToRef(FF, cF, this), this
      }
      toQuaternion() {
        return YF.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(FF) {
        return this._x += FF._x, this._y += FF._y, this._z += FF._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(FF, cF, IF) {
        return this._x += FF, this._y += cF, this._z += IF, this._isDirty = !0, this
      }
      add(FF) {
        return new kF(this._x + FF._x, this._y + FF._y, this._z + FF._z)
      }
      addToRef(FF, cF) {
        return cF._x = this._x + FF._x, cF._y = this._y + FF._y, cF._z = this._z + FF._z, cF._isDirty = !0, cF
      }
      VoF(FF) {
        return this._x -= FF._x, this._y -= FF._y, this._z -= FF._z, this._isDirty = !0, this
      }
      subtract(FF) {
        return new kF(this._x - FF._x, this._y - FF._y, this._z - FF._z)
      }
      subtractToRef(FF, cF) {
        return this.subtractFromFloatsToRef(FF._x, FF._y, FF._z, cF)
      }
      subtractFromFloats(FF, cF, IF) {
        return new kF(this._x - FF, this._y - cF, this._z - IF)
      }
      subtractFromFloatsToRef(FF, cF, IF, KF) {
        return KF._x = this._x - FF, KF._y = this._y - cF, KF._z = this._z - IF, KF._isDirty = !0, KF
      }
      nY() {
        return new kF(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(FF) {
        return FF._x = -1 * this._x, FF._y = -1 * this._y, FF._z = -1 * this._z, FF._isDirty = !0, FF
      }
      scaleInPlace(FF) {
        return this._x *= FF, this._y *= FF, this._z *= FF, this._isDirty = !0, this
      }
      scale(FF) {
        return new kF(this._x * FF, this._y * FF, this._z * FF)
      }
      scaleToRef(FF, cF) {
        return cF._x = this._x * FF, cF._y = this._y * FF, cF._z = this._z * FF, cF._isDirty = !0, cF
      }
      getNormalToRef(FF) {
        const cF = this.length();
        let IF = Math.acos(this._y / cF);
        const KF = Math.atan2(this._z, this._x);
        IF > Math.PI / 2 ? IF -= Math.PI / 2 : IF += Math.PI / 2;
        const sF = cF * Math.sin(IF) * Math.cos(KF),
          AF = cF * Math.cos(IF),
          uF = cF * Math.sin(IF) * Math.sin(KF);
        return FF.set(sF, AF, uF), FF
      }
      applyRotationQuaternionToRef(FF, cF) {
        const IF = this._x,
          KF = this._y,
          sF = this._z,
          AF = FF._x,
          uF = FF._y,
          iF = FF._z,
          bF = FF._w,
          oF = 2 * (uF * sF - iF * KF),
          rF = 2 * (iF * IF - AF * sF),
          GF = 2 * (AF * KF - uF * IF);
        return cF._x = IF + bF * oF + uF * GF - iF * rF, cF._y = KF + bF * rF + iF * oF - AF * GF, cF._z = sF + bF * GF + AF * rF - uF * oF, cF._isDirty = !0, cF
      }
      applyRotationQuaternionInPlace(FF) {
        return this.applyRotationQuaternionToRef(FF, this)
      }
      applyRotationQuaternion(FF) {
        return this.applyRotationQuaternionToRef(FF, new kF)
      }
      scaleAndAddToRef(FF, cF) {
        return cF._x += this._x * FF, cF._y += this._y * FF, cF._z += this._z * FF, cF._isDirty = !0, cF
      }
      projectOnPlane(FF, cF) {
        return this.projectOnPlaneToRef(FF, cF, new kF)
      }
      projectOnPlaneToRef(FF, cF, IF) {
        const KF = FF.normal,
          sF = FF.d,
          AF = BF.vY[0];
        this.subtractToRef(cF, AF), AF.normalize();
        const uF = kF.Dot(AF, KF);
        if (Math.abs(uF) < 1e-10) IF.RIF(1 / 0);
        else {
          const FF = -(kF.Dot(cF, KF) + sF) / uF,
            iF = AF.scaleInPlace(FF);
          cF.addToRef(iF, IF)
        }
        return IF
      }
      equals(FF) {
        return FF && this._x === FF._x && this._y === FF._y && this._z === FF._z
      }
      equalsWithEpsilon(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
        return FF && (0, iF.WithinEpsilon)(this._x, FF._x, cF) && (0, iF.WithinEpsilon)(this._y, FF._y, cF) && (0, iF.WithinEpsilon)(this._z, FF._z, cF)
      }
      goF(FF, cF, IF) {
        return this._x === FF && this._y === cF && this._z === IF
      }
      multiplyInPlace(FF) {
        return this._x *= FF._x, this._y *= FF._y, this._z *= FF._z, this._isDirty = !0, this
      }
      multiply(FF) {
        return this.multiplyByFloats(FF._x, FF._y, FF._z)
      }
      multiplyToRef(FF, cF) {
        return cF._x = this._x * FF._x, cF._y = this._y * FF._y, cF._z = this._z * FF._z, cF._isDirty = !0, cF
      }
      multiplyByFloats(FF, cF, IF) {
        return new kF(this._x * FF, this._y * cF, this._z * IF)
      }
      divide(FF) {
        return new kF(this._x / FF._x, this._y / FF._y, this._z / FF._z)
      }
      divideToRef(FF, cF) {
        return cF._x = this._x / FF._x, cF._y = this._y / FF._y, cF._z = this._z / FF._z, cF._isDirty = !0, cF
      }
      divideInPlace(FF) {
        return this._x = this._x / FF._x, this._y = this._y / FF._y, this._z = this._z / FF._z, this._isDirty = !0, this
      }
      minimizeInPlace(FF) {
        return this.minimizeInPlaceFromFloats(FF._x, FF._y, FF._z)
      }
      maximizeInPlace(FF) {
        return this.maximizeInPlaceFromFloats(FF._x, FF._y, FF._z)
      }
      minimizeInPlaceFromFloats(FF, cF, IF) {
        return FF < this._x && (this.x = FF), cF < this._y && (this.y = cF), IF < this._z && (this.z = IF), this
      }
      maximizeInPlaceFromFloats(FF, cF, IF) {
        return FF > this._x && (this.x = FF), cF > this._y && (this.y = cF), IF > this._z && (this.z = IF), this
      }
      isNonUniformWithinEpsilon(FF) {
        const cF = Math.abs(this._x),
          IF = Math.abs(this._y);
        if (!(0, iF.WithinEpsilon)(cF, IF, FF)) return !0;
        const KF = Math.abs(this._z);
        return !(0, iF.WithinEpsilon)(cF, KF, FF) || !(0, iF.WithinEpsilon)(IF, KF, FF)
      }
      get isNonUniform() {
        const FF = Math.abs(this._x);
        if (FF !== Math.abs(this._y)) return !0;
        return FF !== Math.abs(this._z)
      }
      floorToRef(FF) {
        return FF._x = Math.floor(this._x), FF._y = Math.floor(this._y), FF._z = Math.floor(this._z), FF._isDirty = !0, FF
      }
      floor() {
        return new kF(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(FF) {
        return FF._x = this._x - Math.floor(this._x), FF._y = this._y - Math.floor(this._y), FF._z = this._z - Math.floor(this._z), FF._isDirty = !0, FF
      }
      fract() {
        return new kF(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
      }
      length() {
        return Math.sqrt(this.lengthSquared())
      }
      lengthSquared() {
        return this._x * this._x + this._y * this._y + this._z * this._z
      }
      get hasAZeroComponent() {
        return this._x * this._y * this._z === 0
      }
      normalize() {
        return this.normalizeFromLength(this.length())
      }
      reorderInPlace(FF) {
        if ("xyz" === (FF = FF.toLowerCase())) return this;
        const cF = BF.vY[0].vy(this);
        return this.x = cF[FF[0]], this.y = cF[FF[1]], this.z = cF[FF[2]], this
      }
      rotateByQuaternionToRef(FF, cF) {
        return FF.toRotationMatrix(BF.Matrix[0]), kF.TransformCoordinatesToRef(this, BF.Matrix[0], cF), cF
      }
      rotateByQuaternionAroundPointToRef(FF, cF, IF) {
        return this.subtractToRef(cF, BF.vY[0]), BF.vY[0].rotateByQuaternionToRef(FF, BF.vY[0]), cF.addToRef(BF.vY[0], IF), IF
      }
      cross(FF) {
        return kF.CrossToRef(this, FF, new kF)
      }
      normalizeFromLength(FF) {
        return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
      }
      normalizeToNew() {
        return this.normalizeToRef(new kF)
      }
      normalizeToRef(FF) {
        const cF = this.length();
        return 0 === cF || 1 === cF ? (FF._x = this._x, FF._y = this._y, FF._z = this._z, FF._isDirty = !0, FF) : this.scaleToRef(1 / cF, FF)
      }
      clone() {
        return new kF(this._x, this._y, this._z)
      }
      vy(FF) {
        return this.gIF(FF._x, FF._y, FF._z)
      }
      gIF(FF, cF, IF) {
        return this._x = FF, this._y = cF, this._z = IF, this._isDirty = !0, this
      }
      set(FF, cF, IF) {
        return this.gIF(FF, cF, IF)
      }
      RIF(FF) {
        return this._x = this._y = this._z = FF, this._isDirty = !0, this
      }
      static GetClipFactor(FF, cF, IF, KF) {
        const sF = kF.Dot(FF, IF);
        return (sF - KF) / (sF - kF.Dot(cF, IF))
      }
      static GetAngleBetweenVectors(FF, cF, IF) {
        const KF = FF.normalizeToRef(BF.vY[1]),
          sF = cF.normalizeToRef(BF.vY[2]);
        let AF = kF.Dot(KF, sF);
        AF = (0, iF.Clamp)(AF, -1, 1);
        const uF = Math.acos(AF),
          bF = BF.vY[3];
        return kF.CrossToRef(KF, sF, bF), kF.Dot(bF, IF) > 0 ? isNaN(uF) ? 0 : uF : isNaN(uF) ? -Math.PI : -Math.acos(AF)
      }
      static GetAngleBetweenVectorsOnPlane(FF, cF, IF) {
        BF.vY[0].vy(FF);
        const KF = BF.vY[0];
        BF.vY[1].vy(cF);
        const sF = BF.vY[1];
        BF.vY[2].vy(IF);
        const AF = BF.vY[2],
          uF = BF.vY[3],
          bF = BF.vY[4];
        KF.normalize(), sF.normalize(), AF.normalize(), kF.CrossToRef(AF, KF, uF), kF.CrossToRef(uF, AF, bF);
        const oF = Math.atan2(kF.Dot(sF, uF), kF.Dot(sF, bF));
        return (0, iF.NormalizeRadians)(oF)
      }
      static PitchYawRollToMoveBetweenPointsToRef(FF, cF, IF) {
        const KF = JF.vY[0];
        return cF.subtractToRef(FF, KF), IF._y = Math.atan2(KF.x, KF.z) || 0, IF._x = Math.atan2(Math.sqrt(KF.x ** 2 + KF.z ** 2), KF.y) || 0, IF._z = 0, IF._isDirty = !0, IF
      }
      static PitchYawRollToMoveBetweenPoints(FF, cF) {
        const IF = kF.Zero();
        return kF.PitchYawRollToMoveBetweenPointsToRef(FF, cF, IF)
      }
      static SlerpToRef(FF, cF, IF, sF) {
        IF = (0, iF.Clamp)(IF, 0, 1);
        const AF = BF.vY[0],
          uF = BF.vY[1];
        AF.vy(FF);
        const bF = AF.length();
        AF.normalizeFromLength(bF), uF.vy(cF);
        const oF = uF.length();
        uF.normalizeFromLength(oF);
        const rF = kF.Dot(AF, uF);
        let GF, QF;
        if (rF < 1 - KF.b) {
          const FF = Math.acos(rF),
            cF = 1 / Math.sin(FF);
          GF = Math.sin((1 - IF) * FF) * cF, QF = Math.sin(IF * FF) * cF
        } else GF = 1 - IF, QF = IF;
        return AF.scaleInPlace(GF), uF.scaleInPlace(QF), sF.vy(AF).addInPlace(uF), sF.scaleInPlace((0, iF.Lerp)(bF, oF, IF)), sF
      }
      static SmoothToRef(FF, cF, IF, KF, sF) {
        return kF.SlerpToRef(FF, cF, 0 === KF ? 1 : IF / KF, sF), sF
      }
      static FromArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new kF(FF[cF], FF[cF + 1], FF[cF + 2])
      }
      static FromFloatArray(FF, cF) {
        return kF.FromArray(FF, cF)
      }
      static FromArrayToRef(FF, cF, IF) {
        return IF._x = FF[cF], IF._y = FF[cF + 1], IF._z = FF[cF + 2], IF._isDirty = !0, IF
      }
      static FromFloatArrayToRef(FF, cF, IF) {
        return kF.FromArrayToRef(FF, cF, IF)
      }
      static FromFloatsToRef(FF, cF, IF, KF) {
        return KF.gIF(FF, cF, IF), KF
      }
      static Zero() {
        return new kF(0, 0, 0)
      }
      static One() {
        return new kF(1, 1, 1)
      }
      static Up() {
        return new kF(0, 1, 0)
      }
      static get UpReadOnly() {
        return kF._UpReadOnly
      }
      static get DownReadOnly() {
        return kF._DownReadOnly
      }
      static get RightReadOnly() {
        return kF._RightReadOnly
      }
      static get LeftReadOnly() {
        return kF._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return kF._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return kF._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return kF._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return kF._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return kF._ZeroReadOnly
      }
      static get OneReadOnly() {
        return kF._OneReadOnly
      }
      static Down() {
        return new kF(0, -1, 0)
      }
      static Forward() {
        return new kF(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new kF(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new kF(1, 0, 0)
      }
      static Left() {
        return new kF(-1, 0, 0)
      }
      static Random() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new kF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
      }
      static RandomToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).gIF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
      }
      static TransformCoordinates(FF, cF) {
        const IF = kF.Zero();
        return kF.TransformCoordinatesToRef(FF, cF, IF), IF
      }
      static TransformCoordinatesToRef(FF, cF, IF) {
        return kF.TransformCoordinatesFromFloatsToRef(FF._x, FF._y, FF._z, cF, IF), IF
      }
      static TransformCoordinatesFromFloatsToRef(FF, cF, IF, KF, sF) {
        const AF = KF.m,
          uF = FF * AF[0] + cF * AF[4] + IF * AF[8] + AF[12],
          iF = FF * AF[1] + cF * AF[5] + IF * AF[9] + AF[13],
          bF = FF * AF[2] + cF * AF[6] + IF * AF[10] + AF[14],
          oF = 1 / (FF * AF[3] + cF * AF[7] + IF * AF[11] + AF[15]);
        return sF._x = uF * oF, sF._y = iF * oF, sF._z = bF * oF, sF._isDirty = !0, sF
      }
      static TransformNormal(FF, cF) {
        const IF = kF.Zero();
        return kF.TransformNormalToRef(FF, cF, IF), IF
      }
      static TransformNormalToRef(FF, cF, IF) {
        return this.TransformNormalFromFloatsToRef(FF._x, FF._y, FF._z, cF, IF), IF
      }
      static TransformNormalFromFloatsToRef(FF, cF, IF, KF, sF) {
        const AF = KF.m;
        return sF._x = FF * AF[0] + cF * AF[4] + IF * AF[8], sF._y = FF * AF[1] + cF * AF[5] + IF * AF[9], sF._z = FF * AF[2] + cF * AF[6] + IF * AF[10], sF._isDirty = !0, sF
      }
      static CatmullRom(FF, cF, IF, KF, sF) {
        const AF = sF * sF,
          uF = sF * AF,
          iF = .5 * (2 * cF._x + (-FF._x + IF._x) * sF + (2 * FF._x - 5 * cF._x + 4 * IF._x - KF._x) * AF + (-FF._x + 3 * cF._x - 3 * IF._x + KF._x) * uF),
          bF = .5 * (2 * cF._y + (-FF._y + IF._y) * sF + (2 * FF._y - 5 * cF._y + 4 * IF._y - KF._y) * AF + (-FF._y + 3 * cF._y - 3 * IF._y + KF._y) * uF),
          oF = .5 * (2 * cF._z + (-FF._z + IF._z) * sF + (2 * FF._z - 5 * cF._z + 4 * IF._z - KF._z) * AF + (-FF._z + 3 * cF._z - 3 * IF._z + KF._z) * uF);
        return new kF(iF, bF, oF)
      }
      static Clamp(FF, cF, IF) {
        const KF = new kF;
        return kF.ClampToRef(FF, cF, IF, KF), KF
      }
      static ClampToRef(FF, cF, IF, KF) {
        let sF = FF._x;
        sF = sF > IF._x ? IF._x : sF, sF = sF < cF._x ? cF._x : sF;
        let AF = FF._y;
        AF = AF > IF._y ? IF._y : AF, AF = AF < cF._y ? cF._y : AF;
        let uF = FF._z;
        return uF = uF > IF._z ? IF._z : uF, uF = uF < cF._z ? cF._z : uF, KF.gIF(sF, AF, uF), KF
      }
      static CheckExtends(FF, cF, IF) {
        cF.minimizeInPlace(FF), IF.maximizeInPlace(FF)
      }
      static Hermite(FF, cF, IF, KF, sF) {
        const AF = sF * sF,
          uF = sF * AF,
          iF = 2 * uF - 3 * AF + 1,
          bF = -2 * uF + 3 * AF,
          oF = uF - 2 * AF + sF,
          rF = uF - AF,
          GF = FF._x * iF + IF._x * bF + cF._x * oF + KF._x * rF,
          QF = FF._y * iF + IF._y * bF + cF._y * oF + KF._y * rF,
          YF = FF._z * iF + IF._z * bF + cF._z * oF + KF._z * rF;
        return new kF(GF, QF, YF)
      }
      static Hermite1stDerivative(FF, cF, IF, KF, sF) {
        const AF = new kF;
        return this.Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF), AF
      }
      static Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF) {
        const uF = sF * sF;
        return AF._x = 6 * (uF - sF) * FF._x + (3 * uF - 4 * sF + 1) * cF._x + 6 * (-uF + sF) * IF._x + (3 * uF - 2 * sF) * KF._x, AF._y = 6 * (uF - sF) * FF._y + (3 * uF - 4 * sF + 1) * cF._y + 6 * (-uF + sF) * IF._y + (3 * uF - 2 * sF) * KF._y, AF._z = 6 * (uF - sF) * FF._z + (3 * uF - 4 * sF + 1) * cF._z + 6 * (-uF + sF) * IF._z + (3 * uF - 2 * sF) * KF._z, AF._isDirty = !0, AF
      }
      static Lerp(FF, cF, IF) {
        const KF = new kF(0, 0, 0);
        return kF.LerpToRef(FF, cF, IF, KF), KF
      }
      static LerpToRef(FF, cF, IF, KF) {
        return KF._x = FF._x + (cF._x - FF._x) * IF, KF._y = FF._y + (cF._y - FF._y) * IF, KF._z = FF._z + (cF._z - FF._z) * IF, KF._isDirty = !0, KF
      }
      static Dot(FF, cF) {
        return FF._x * cF._x + FF._y * cF._y + FF._z * cF._z
      }
      dot(FF) {
        return this._x * FF._x + this._y * FF._y + this._z * FF._z
      }
      static Cross(FF, cF) {
        const IF = new kF;
        return kF.CrossToRef(FF, cF, IF), IF
      }
      static CrossToRef(FF, cF, IF) {
        const KF = FF._y * cF._z - FF._z * cF._y,
          sF = FF._z * cF._x - FF._x * cF._z,
          AF = FF._x * cF._y - FF._y * cF._x;
        return IF.gIF(KF, sF, AF), IF
      }
      static Normalize(FF) {
        const cF = kF.Zero();
        return kF.NormalizeToRef(FF, cF), cF
      }
      static NormalizeToRef(FF, cF) {
        return FF.normalizeToRef(cF), cF
      }
      static Project(FF, cF, IF, KF) {
        const sF = new kF;
        return kF.ProjectToRef(FF, cF, IF, KF, sF), sF
      }
      static ProjectToRef(FF, cF, IF, KF, sF) {
        const AF = KF.width,
          iF = KF.height,
          bF = KF.x,
          oF = KF.y,
          rF = BF.Matrix[1],
          GF = uF.e.LastCreatedEngine?.isNDCHalfZRange,
          QF = GF ? 1 : .5,
          YF = GF ? 0 : .5;
        zF.FromValuesToRef(AF / 2, 0, 0, 0, 0, -iF / 2, 0, 0, 0, 0, QF, 0, bF + AF / 2, iF / 2 + oF, YF, 1, rF);
        const JF = BF.Matrix[0];
        return cF.multiplyToRef(IF, JF), JF.multiplyToRef(rF, JF), kF.TransformCoordinatesToRef(FF, JF, sF), sF
      }
      static Reflect(FF, cF) {
        return this.ReflectToRef(FF, cF, new kF)
      }
      static ReflectToRef(FF, cF, IF) {
        const KF = JF.vY[0];
        return KF.vy(cF).scaleInPlace(2 * kF.Dot(FF, cF)), IF.vy(FF).VoF(KF)
      }
      static UnprojectFromTransform(FF, cF, IF, KF, sF) {
        return this.Unproject(FF, cF, IF, KF, sF, zF.IdentityReadOnly)
      }
      static Unproject(FF, cF, IF, KF, sF, AF) {
        const uF = new kF;
        return kF.UnprojectToRef(FF, cF, IF, KF, sF, AF, uF), uF
      }
      static UnprojectToRef(FF, cF, IF, KF, sF, AF, uF) {
        return kF.UnprojectFloatsToRef(FF._x, FF._y, FF._z, cF, IF, KF, sF, AF, uF), uF
      }
      static UnprojectFloatsToRef(FF, cF, IF, KF, sF, AF, iF, bF, oF) {
        const rF = BF.Matrix[0];
        AF.multiplyToRef(iF, rF), rF.multiplyToRef(bF, rF), rF.invert();
        const GF = BF.vY[0];
        return GF.x = FF / KF * 2 - 1, GF.y = -(cF / sF * 2 - 1), uF.e.LastCreatedEngine?.isNDCHalfZRange ? GF.z = IF : GF.z = 2 * IF - 1, kF.TransformCoordinatesToRef(GF, rF, oF), oF
      }
      static Minimize(FF, cF) {
        const IF = new kF;
        return IF.vy(FF), IF.minimizeInPlace(cF), IF
      }
      static Maximize(FF, cF) {
        const IF = new kF;
        return IF.vy(FF), IF.maximizeInPlace(cF), IF
      }
      static Distance(FF, cF) {
        return Math.sqrt(kF.DistanceSquared(FF, cF))
      }
      static DistanceSquared(FF, cF) {
        const IF = FF._x - cF._x,
          KF = FF._y - cF._y,
          sF = FF._z - cF._z;
        return IF * IF + KF * KF + sF * sF
      }
      static ProjectOnTriangleToRef(FF, cF, IF, sF, AF) {
        const uF = BF.vY[0],
          bF = BF.vY[1],
          oF = BF.vY[2],
          rF = BF.vY[3],
          GF = BF.vY[4];
        IF.subtractToRef(cF, uF), sF.subtractToRef(cF, bF), sF.subtractToRef(IF, oF);
        const QF = uF.length(),
          YF = bF.length(),
          zF = oF.length();
        if (QF < KF.b || YF < KF.b || zF < KF.b) return AF.vy(cF), kF.Distance(FF, cF);
        FF.subtractToRef(cF, GF), kF.CrossToRef(uF, bF, rF);
        const JF = rF.length();
        if (JF < KF.b) return AF.vy(cF), kF.Distance(FF, cF);
        rF.normalizeFromLength(JF);
        let SF = GF.length();
        if (SF < KF.b) return AF.vy(cF), 0;
        GF.normalizeFromLength(SF);
        const VF = kF.Dot(rF, GF),
          tF = BF.vY[5],
          RF = BF.vY[6];
        tF.vy(rF).scaleInPlace(-SF * VF), RF.vy(FF).addInPlace(tF);
        const pF = BF.vY[4],
          fF = BF.vY[5],
          MF = BF.vY[7],
          eF = BF.vY[8];
        pF.vy(uF).scaleInPlace(1 / QF), eF.vy(bF).scaleInPlace(1 / YF), pF.addInPlace(eF).scaleInPlace(-1), fF.vy(uF).scaleInPlace(-1 / QF), eF.vy(oF).scaleInPlace(1 / zF), fF.addInPlace(eF).scaleInPlace(-1), MF.vy(oF).scaleInPlace(-1 / zF), eF.vy(bF).scaleInPlace(-1 / YF), MF.addInPlace(eF).scaleInPlace(-1);
        const DF = BF.vY[9];
        let LF;
        DF.vy(RF).VoF(cF), kF.CrossToRef(pF, DF, eF), LF = kF.Dot(eF, rF);
        const CF = LF;
        DF.vy(RF).VoF(IF), kF.CrossToRef(fF, DF, eF), LF = kF.Dot(eF, rF);
        const xF = LF;
        DF.vy(RF).VoF(sF), kF.CrossToRef(MF, DF, eF), LF = kF.Dot(eF, rF);
        const aF = LF,
          qF = BF.vY[10];
        let PF, TF;
        CF > 0 && xF < 0 ? (qF.vy(uF), PF = cF, TF = IF) : xF > 0 && aF < 0 ? (qF.vy(oF), PF = IF, TF = sF) : (qF.vy(bF).scaleInPlace(-1), PF = sF, TF = cF);
        const dF = BF.vY[9],
          XF = BF.vY[4];
        PF.subtractToRef(RF, eF), TF.subtractToRef(RF, dF), kF.CrossToRef(eF, dF, XF);
        if (!(kF.Dot(XF, rF) < 0)) return AF.vy(RF), Math.abs(SF * VF);
        const yF = BF.vY[5];
        kF.CrossToRef(qF, XF, yF), yF.normalize();
        const lF = BF.vY[9];
        lF.vy(PF).VoF(RF);
        const HF = lF.length();
        if (HF < KF.b) return AF.vy(PF), kF.Distance(FF, PF);
        lF.normalizeFromLength(HF);
        const OF = kF.Dot(yF, lF),
          UF = BF.vY[7];
        UF.vy(RF).addInPlace(yF.scaleInPlace(HF * OF)), eF.vy(UF).VoF(PF), SF = qF.length(), qF.normalizeFromLength(SF);
        let hF = kF.Dot(eF, qF) / Math.max(SF, KF.b);
        return hF = (0, iF.Clamp)(hF, 0, 1), UF.vy(PF).addInPlace(qF.scaleInPlace(hF * SF)), AF.vy(UF), kF.Distance(FF, UF)
      }
      static Center(FF, cF) {
        return kF.CenterToRef(FF, cF, kF.Zero())
      }
      static CenterToRef(FF, cF, IF) {
        return IF.gIF((FF._x + cF._x) / 2, (FF._y + cF._y) / 2, (FF._z + cF._z) / 2)
      }
      static RotationFromAxis(FF, cF, IF) {
        const KF = new kF;
        return kF.RotationFromAxisToRef(FF, cF, IF, KF), KF
      }
      static RotationFromAxisToRef(FF, cF, IF, KF) {
        const sF = BF.Quaternion[0];
        return YF.RotationQuaternionFromAxisToRef(FF, cF, IF, sF), sF.toEulerAnglesToRef(KF), KF
      }
    }
    kF._V8PerformanceHack = new kF(.5, .5, .5), kF._UpReadOnly = kF.Up(), kF._DownReadOnly = kF.Down(), kF._LeftHandedForwardReadOnly = kF.Forward(!1), kF._RightHandedForwardReadOnly = kF.Forward(!0), kF._LeftHandedBackwardReadOnly = kF.Backward(!1), kF._RightHandedBackwardReadOnly = kF.Backward(!0), kF._RightReadOnly = kF.Right(), kF._LeftReadOnly = kF.Left(), kF._ZeroReadOnly = kF.Zero(), kF._OneReadOnly = kF.One();
    class QF {
      get x() {
        return this._x
      }
      set x(FF) {
        this._x = FF, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(FF) {
        this._y = FF, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(FF) {
        this._z = FF, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(FF) {
        this._w = FF, this._isDirty = !0
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = FF, this._y = cF, this._z = IF, this._w = KF
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let FF = rF(this._x);
        return FF = 397 * FF ^ rF(this._y), FF = 397 * FF ^ rF(this._z), FF = 397 * FF ^ rF(this._w), FF
      }
      fuF() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(FF, cF) {
        return void 0 === cF && (cF = 0), FF[cF] = this._x, FF[cF + 1] = this._y, FF[cF + 2] = this._z, FF[cF + 3] = this._w, this
      }
      JG(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return QF.FromArrayToRef(FF, cF, this), this
      }
      addInPlace(FF) {
        return this.x += FF._x, this.y += FF._y, this.z += FF._z, this.w += FF._w, this
      }
      addInPlaceFromFloats(FF, cF, IF, KF) {
        return this.x += FF, this.y += cF, this.z += IF, this.w += KF, this
      }
      add(FF) {
        return new QF(this._x + FF.x, this._y + FF.y, this._z + FF.z, this._w + FF.w)
      }
      addToRef(FF, cF) {
        return cF.x = this._x + FF.x, cF.y = this._y + FF.y, cF.z = this._z + FF.z, cF.w = this._w + FF.w, cF
      }
      VoF(FF) {
        return this.x -= FF.x, this.y -= FF.y, this.z -= FF.z, this.w -= FF.w, this
      }
      subtract(FF) {
        return new QF(this._x - FF.x, this._y - FF.y, this._z - FF.z, this._w - FF.w)
      }
      subtractToRef(FF, cF) {
        return cF.x = this._x - FF.x, cF.y = this._y - FF.y, cF.z = this._z - FF.z, cF.w = this._w - FF.w, cF
      }
      subtractFromFloats(FF, cF, IF, KF) {
        return new QF(this._x - FF, this._y - cF, this._z - IF, this._w - KF)
      }
      subtractFromFloatsToRef(FF, cF, IF, KF, sF) {
        return sF.x = this._x - FF, sF.y = this._y - cF, sF.z = this._z - IF, sF.w = this._w - KF, sF
      }
      nY() {
        return new QF(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(FF) {
        return FF.x = -this._x, FF.y = -this._y, FF.z = -this._z, FF.w = -this._w, FF
      }
      scaleInPlace(FF) {
        return this.x *= FF, this.y *= FF, this.z *= FF, this.w *= FF, this
      }
      scale(FF) {
        return new QF(this._x * FF, this._y * FF, this._z * FF, this._w * FF)
      }
      scaleToRef(FF, cF) {
        return cF.x = this._x * FF, cF.y = this._y * FF, cF.z = this._z * FF, cF.w = this._w * FF, cF
      }
      scaleAndAddToRef(FF, cF) {
        return cF.x += this._x * FF, cF.y += this._y * FF, cF.z += this._z * FF, cF.w += this._w * FF, cF
      }
      equals(FF) {
        return FF && this._x === FF.x && this._y === FF.y && this._z === FF.z && this._w === FF.w
      }
      equalsWithEpsilon(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
        return FF && (0, iF.WithinEpsilon)(this._x, FF.x, cF) && (0, iF.WithinEpsilon)(this._y, FF.y, cF) && (0, iF.WithinEpsilon)(this._z, FF.z, cF) && (0, iF.WithinEpsilon)(this._w, FF.w, cF)
      }
      goF(FF, cF, IF, KF) {
        return this._x === FF && this._y === cF && this._z === IF && this._w === KF
      }
      multiplyInPlace(FF) {
        return this.x *= FF.x, this.y *= FF.y, this.z *= FF.z, this.w *= FF.w, this
      }
      multiply(FF) {
        return new QF(this._x * FF.x, this._y * FF.y, this._z * FF.z, this._w * FF.w)
      }
      multiplyToRef(FF, cF) {
        return cF.x = this._x * FF.x, cF.y = this._y * FF.y, cF.z = this._z * FF.z, cF.w = this._w * FF.w, cF
      }
      multiplyByFloats(FF, cF, IF, KF) {
        return new QF(this._x * FF, this._y * cF, this._z * IF, this._w * KF)
      }
      divide(FF) {
        return new QF(this._x / FF.x, this._y / FF.y, this._z / FF.z, this._w / FF.w)
      }
      divideToRef(FF, cF) {
        return cF.x = this._x / FF.x, cF.y = this._y / FF.y, cF.z = this._z / FF.z, cF.w = this._w / FF.w, cF
      }
      divideInPlace(FF) {
        return this.divideToRef(FF, this)
      }
      minimizeInPlace(FF) {
        return FF.x < this._x && (this.x = FF.x), FF.y < this._y && (this.y = FF.y), FF.z < this._z && (this.z = FF.z), FF.w < this._w && (this.w = FF.w), this
      }
      maximizeInPlace(FF) {
        return FF.x > this._x && (this.x = FF.x), FF.y > this._y && (this.y = FF.y), FF.z > this._z && (this.z = FF.z), FF.w > this._w && (this.w = FF.w), this
      }
      minimizeInPlaceFromFloats(FF, cF, IF, KF) {
        return this.x = Math.min(FF, this._x), this.y = Math.min(cF, this._y), this.z = Math.min(IF, this._z), this.w = Math.min(KF, this._w), this
      }
      maximizeInPlaceFromFloats(FF, cF, IF, KF) {
        return this.x = Math.max(FF, this._x), this.y = Math.max(cF, this._y), this.z = Math.max(IF, this._z), this.w = Math.max(KF, this._w), this
      }
      floorToRef(FF) {
        return FF.x = Math.floor(this._x), FF.y = Math.floor(this._y), FF.z = Math.floor(this._z), FF.w = Math.floor(this._w), FF
      }
      floor() {
        return new QF(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(FF) {
        return FF.x = this._x - Math.floor(this._x), FF.y = this._y - Math.floor(this._y), FF.z = this._z - Math.floor(this._z), FF.w = this._w - Math.floor(this._w), FF
      }
      fract() {
        return new QF(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
      }
      length() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
      }
      lengthSquared() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
      }
      normalize() {
        return this.normalizeFromLength(this.length())
      }
      normalizeFromLength(FF) {
        return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
      }
      normalizeToNew() {
        return this.normalizeToRef(new QF)
      }
      normalizeToRef(FF) {
        const cF = this.length();
        return 0 === cF || 1 === cF ? (FF.x = this._x, FF.y = this._y, FF.z = this._z, FF.w = this._w, FF) : this.scaleToRef(1 / cF, FF)
      }
      toVector3() {
        return new kF(this._x, this._y, this._z)
      }
      clone() {
        return new QF(this._x, this._y, this._z, this._w)
      }
      vy(FF) {
        return this.x = FF.x, this.y = FF.y, this.z = FF.z, this.w = FF.w, this
      }
      gIF(FF, cF, IF, KF) {
        return this.x = FF, this.y = cF, this.z = IF, this.w = KF, this
      }
      set(FF, cF, IF, KF) {
        return this.gIF(FF, cF, IF, KF)
      }
      RIF(FF) {
        return this.x = this.y = this.z = this.w = FF, this
      }
      dot(FF) {
        return this._x * FF.x + this._y * FF.y + this._z * FF.z + this._w * FF.w
      }
      static FromArray(FF, cF) {
        return cF || (cF = 0), new QF(FF[cF], FF[cF + 1], FF[cF + 2], FF[cF + 3])
      }
      static FromArrayToRef(FF, cF, IF) {
        return IF.x = FF[cF], IF.y = FF[cF + 1], IF.z = FF[cF + 2], IF.w = FF[cF + 3], IF
      }
      static FromFloatArrayToRef(FF, cF, IF) {
        return QF.FromArrayToRef(FF, cF, IF), IF
      }
      static FromFloatsToRef(FF, cF, IF, KF, sF) {
        return sF.x = FF, sF.y = cF, sF.z = IF, sF.w = KF, sF
      }
      static Zero() {
        return new QF(0, 0, 0, 0)
      }
      static One() {
        return new QF(1, 1, 1, 1)
      }
      static Random() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new QF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
      }
      static RandomToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        return IF.x = (0, iF.RandomRange)(FF, cF), IF.y = (0, iF.RandomRange)(FF, cF), IF.z = (0, iF.RandomRange)(FF, cF), IF.w = (0, iF.RandomRange)(FF, cF), IF
      }
      static Clamp(FF, cF, IF) {
        return QF.ClampToRef(FF, cF, IF, new QF)
      }
      static ClampToRef(FF, cF, IF, KF) {
        return KF.x = (0, iF.Clamp)(FF.x, cF.x, IF.x), KF.y = (0, iF.Clamp)(FF.y, cF.y, IF.y), KF.z = (0, iF.Clamp)(FF.z, cF.z, IF.z), KF.w = (0, iF.Clamp)(FF.w, cF.w, IF.w), KF
      }
      static CheckExtends(FF, cF, IF) {
        cF.minimizeInPlace(FF), IF.maximizeInPlace(FF)
      }
      static get ZeroReadOnly() {
        return QF._ZeroReadOnly
      }
      static Normalize(FF) {
        return QF.NormalizeToRef(FF, new QF)
      }
      static NormalizeToRef(FF, cF) {
        return FF.normalizeToRef(cF), cF
      }
      static Minimize(FF, cF) {
        const IF = new QF;
        return IF.vy(FF), IF.minimizeInPlace(cF), IF
      }
      static Maximize(FF, cF) {
        const IF = new QF;
        return IF.vy(FF), IF.maximizeInPlace(cF), IF
      }
      static Distance(FF, cF) {
        return Math.sqrt(QF.DistanceSquared(FF, cF))
      }
      static DistanceSquared(FF, cF) {
        const IF = FF.x - cF.x,
          KF = FF.y - cF.y,
          sF = FF.z - cF.z,
          AF = FF.w - cF.w;
        return IF * IF + KF * KF + sF * sF + AF * AF
      }
      static Center(FF, cF) {
        return QF.CenterToRef(FF, cF, new QF)
      }
      static CenterToRef(FF, cF, IF) {
        return IF.x = (FF.x + cF.x) / 2, IF.y = (FF.y + cF.y) / 2, IF.z = (FF.z + cF.z) / 2, IF.w = (FF.w + cF.w) / 2, IF
      }
      static TransformCoordinates(FF, cF) {
        return QF.TransformCoordinatesToRef(FF, cF, new QF)
      }
      static TransformCoordinatesToRef(FF, cF, IF) {
        return QF.TransformCoordinatesFromFloatsToRef(FF._x, FF._y, FF._z, cF, IF), IF
      }
      static TransformCoordinatesFromFloatsToRef(FF, cF, IF, KF, sF) {
        const AF = KF.m,
          uF = FF * AF[0] + cF * AF[4] + IF * AF[8] + AF[12],
          iF = FF * AF[1] + cF * AF[5] + IF * AF[9] + AF[13],
          bF = FF * AF[2] + cF * AF[6] + IF * AF[10] + AF[14],
          oF = FF * AF[3] + cF * AF[7] + IF * AF[11] + AF[15];
        return sF.x = uF, sF.y = iF, sF.z = bF, sF.w = oF, sF
      }
      static TransformNormal(FF, cF) {
        return QF.TransformNormalToRef(FF, cF, new QF)
      }
      static TransformNormalToRef(FF, cF, IF) {
        const KF = cF.m,
          sF = FF.x * KF[0] + FF.y * KF[4] + FF.z * KF[8],
          AF = FF.x * KF[1] + FF.y * KF[5] + FF.z * KF[9],
          uF = FF.x * KF[2] + FF.y * KF[6] + FF.z * KF[10];
        return IF.x = sF, IF.y = AF, IF.z = uF, IF.w = FF.w, IF
      }
      static TransformNormalFromFloatsToRef(FF, cF, IF, KF, sF, AF) {
        const uF = sF.m;
        return AF.x = FF * uF[0] + cF * uF[4] + IF * uF[8], AF.y = FF * uF[1] + cF * uF[5] + IF * uF[9], AF.z = FF * uF[2] + cF * uF[6] + IF * uF[10], AF.w = KF, AF
      }
      static FromVector3(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new QF(FF._x, FF._y, FF._z, cF)
      }
      static Dot(FF, cF) {
        return FF.x * cF.x + FF.y * cF.y + FF.z * cF.z + FF.w * cF.w
      }
    }
    QF._V8PerformanceHack = new QF(.5, .5, .5, .5), QF._ZeroReadOnly = QF.Zero();
    class YF {
      get x() {
        return this._x
      }
      set x(FF) {
        this._x = FF, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(FF) {
        this._y = FF, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(FF) {
        this._z = FF, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(FF) {
        this._w = FF, this._isDirty = !0
      }
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = FF, this._y = cF, this._z = IF, this._w = KF
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let FF = rF(this._x);
        return FF = 397 * FF ^ rF(this._y), FF = 397 * FF ^ rF(this._z), FF = 397 * FF ^ rF(this._w), FF
      }
      fuF() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[cF] = this._x, FF[cF + 1] = this._y, FF[cF + 2] = this._z, FF[cF + 3] = this._w, this
      }
      JG(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return YF.FromArrayToRef(FF, cF, this)
      }
      equals(FF) {
        return FF && this._x === FF._x && this._y === FF._y && this._z === FF._z && this._w === FF._w
      }
      equalsWithEpsilon(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
        return FF && (0, iF.WithinEpsilon)(this._x, FF._x, cF) && (0, iF.WithinEpsilon)(this._y, FF._y, cF) && (0, iF.WithinEpsilon)(this._z, FF._z, cF) && (0, iF.WithinEpsilon)(this._w, FF._w, cF)
      }
      isApprox(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.b;
        return FF && ((0, iF.WithinEpsilon)(this._x, FF._x, cF) && (0, iF.WithinEpsilon)(this._y, FF._y, cF) && (0, iF.WithinEpsilon)(this._z, FF._z, cF) && (0, iF.WithinEpsilon)(this._w, FF._w, cF) || (0, iF.WithinEpsilon)(this._x, -FF._x, cF) && (0, iF.WithinEpsilon)(this._y, -FF._y, cF) && (0, iF.WithinEpsilon)(this._z, -FF._z, cF) && (0, iF.WithinEpsilon)(this._w, -FF._w, cF))
      }
      clone() {
        return new YF(this._x, this._y, this._z, this._w)
      }
      vy(FF) {
        return this._x = FF._x, this._y = FF._y, this._z = FF._z, this._w = FF._w, this._isDirty = !0, this
      }
      gIF(FF, cF, IF, KF) {
        return this._x = FF, this._y = cF, this._z = IF, this._w = KF, this._isDirty = !0, this
      }
      set(FF, cF, IF, KF) {
        return this.gIF(FF, cF, IF, KF)
      }
      RIF(FF) {
        return this.gIF(FF, FF, FF, FF)
      }
      add(FF) {
        return new YF(this._x + FF._x, this._y + FF._y, this._z + FF._z, this._w + FF._w)
      }
      addInPlace(FF) {
        return this._x += FF._x, this._y += FF._y, this._z += FF._z, this._w += FF._w, this._isDirty = !0, this
      }
      addToRef(FF, cF) {
        return cF._x = this._x + FF._x, cF._y = this._y + FF._y, cF._z = this._z + FF._z, cF._w = this._w + FF._w, cF._isDirty = !0, cF
      }
      addInPlaceFromFloats(FF, cF, IF, KF) {
        return this._x += FF, this._y += cF, this._z += IF, this._w += KF, this._isDirty = !0, this
      }
      subtractToRef(FF, cF) {
        return cF._x = this._x - FF._x, cF._y = this._y - FF._y, cF._z = this._z - FF._z, cF._w = this._w - FF._w, cF._isDirty = !0, cF
      }
      subtractFromFloats(FF, cF, IF, KF) {
        return this.subtractFromFloatsToRef(FF, cF, IF, KF, new YF)
      }
      subtractFromFloatsToRef(FF, cF, IF, KF, sF) {
        return sF._x = this._x - FF, sF._y = this._y - cF, sF._z = this._z - IF, sF._w = this._w - KF, sF._isDirty = !0, sF
      }
      subtract(FF) {
        return new YF(this._x - FF._x, this._y - FF._y, this._z - FF._z, this._w - FF._w)
      }
      VoF(FF) {
        return this._x -= FF._x, this._y -= FF._y, this._z -= FF._z, this._w -= FF._w, this._isDirty = !0, this
      }
      scale(FF) {
        return new YF(this._x * FF, this._y * FF, this._z * FF, this._w * FF)
      }
      scaleToRef(FF, cF) {
        return cF._x = this._x * FF, cF._y = this._y * FF, cF._z = this._z * FF, cF._w = this._w * FF, cF._isDirty = !0, cF
      }
      scaleInPlace(FF) {
        return this._x *= FF, this._y *= FF, this._z *= FF, this._w *= FF, this._isDirty = !0, this
      }
      scaleAndAddToRef(FF, cF) {
        return cF._x += this._x * FF, cF._y += this._y * FF, cF._z += this._z * FF, cF._w += this._w * FF, cF._isDirty = !0, cF
      }
      multiply(FF) {
        const cF = new YF(0, 0, 0, 1);
        return this.multiplyToRef(FF, cF), cF
      }
      multiplyToRef(FF, cF) {
        const IF = this._x * FF._w + this._y * FF._z - this._z * FF._y + this._w * FF._x,
          KF = -this._x * FF._z + this._y * FF._w + this._z * FF._x + this._w * FF._y,
          sF = this._x * FF._y - this._y * FF._x + this._z * FF._w + this._w * FF._z,
          AF = -this._x * FF._x - this._y * FF._y - this._z * FF._z + this._w * FF._w;
        return cF.gIF(IF, KF, sF, AF), cF
      }
      multiplyInPlace(FF) {
        return this.multiplyToRef(FF, this)
      }
      multiplyByFloats(FF, cF, IF, KF) {
        return this._x *= FF, this._y *= cF, this._z *= IF, this._w *= KF, this._isDirty = !0, this
      }
      divide(FF) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(FF, cF) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(FF) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      minimizeInPlace() {
        throw new ReferenceError("Can not minimize a quaternion")
      }
      minimizeInPlaceFromFloats() {
        throw new ReferenceError("Can not minimize a quaternion")
      }
      maximizeInPlace() {
        throw new ReferenceError("Can not maximize a quaternion")
      }
      maximizeInPlaceFromFloats() {
        throw new ReferenceError("Can not maximize a quaternion")
      }
      nY() {
        return this.negateToRef(new YF)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(FF) {
        return FF._x = -this._x, FF._y = -this._y, FF._z = -this._z, FF._w = -this._w, FF._isDirty = !0, FF
      }
      goF(FF, cF, IF, KF) {
        return this._x === FF && this._y === cF && this._z === IF && this._w === KF
      }
      floorToRef(FF) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(FF) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(FF) {
        return FF.gIF(-this._x, -this._y, -this._z, this._w), FF
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new YF(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const FF = this.conjugate(),
          cF = this.lengthSquared();
        return 0 == cF || 1 == cF || FF.scaleInPlace(1 / cF), FF
      }
      invertInPlace() {
        this.conjugateInPlace();
        const FF = this.lengthSquared();
        return 0 == FF || 1 == FF || this.scaleInPlace(1 / FF), this
      }
      lengthSquared() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
      }
      length() {
        return Math.sqrt(this.lengthSquared())
      }
      normalize() {
        return this.normalizeFromLength(this.length())
      }
      normalizeFromLength(FF) {
        return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
      }
      normalizeToNew() {
        const FF = new YF(0, 0, 0, 1);
        return this.normalizeToRef(FF), FF
      }
      normalizeToRef(FF) {
        const cF = this.length();
        return 0 === cF || 1 === cF ? FF.gIF(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / cF, FF)
      }
      toEulerAngles() {
        const FF = kF.Zero();
        return this.toEulerAnglesToRef(FF), FF
      }
      toEulerAnglesToRef(FF) {
        const cF = this._z,
          IF = this._x,
          KF = this._y,
          sF = this._w,
          AF = KF * cF - IF * sF,
          uF = .4999999;
        if (AF < -uF) FF._y = 2 * Math.atan2(KF, sF), FF._x = Math.PI / 2, FF._z = 0, FF._isDirty = !0;
        else if (AF > uF) FF._y = 2 * Math.atan2(KF, sF), FF._x = -Math.PI / 2, FF._z = 0, FF._isDirty = !0;
        else {
          const uF = sF * sF,
            iF = cF * cF,
            bF = IF * IF,
            oF = KF * KF;
          FF._z = Math.atan2(2 * (IF * KF + cF * sF), -iF - bF + oF + uF), FF._x = Math.asin(-2 * AF), FF._y = Math.atan2(2 * (cF * IF + KF * sF), iF - bF - oF + uF), FF._isDirty = !0
        }
        return FF
      }
      toAlphaBetaGammaToRef(FF) {
        const cF = this._z,
          IF = this._x,
          KF = this._y,
          sF = this._w,
          AF = Math.sqrt(IF * IF + KF * KF),
          uF = Math.sqrt(cF * cF + sF * sF),
          iF = 2 * Math.atan2(AF, uF),
          bF = 2 * Math.atan2(cF, sF),
          oF = 2 * Math.atan2(KF, IF),
          rF = (bF + oF) / 2,
          GF = (bF - oF) / 2;
        return FF.set(GF, iF, rF), FF
      }
      toRotationMatrix(FF) {
        return zF.FromQuaternionToRef(this, FF), FF
      }
      fromRotationMatrix(FF) {
        return YF.FromRotationMatrixToRef(FF, this), this
      }
      dot(FF) {
        return this._x * FF._x + this._y * FF._y + this._z * FF._z + this._w * FF._w
      }
      toAxisAngle() {
        const FF = kF.Zero();
        return {
          axis: FF,
          angle: this.toAxisAngleToRef(FF)
        }
      }
      toAxisAngleToRef(FF) {
        let cF;
        const IF = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          KF = this._w;
        return IF > 0 ? (cF = 2 * Math.atan2(IF, KF), FF.set(this._x / IF, this._y / IF, this._z / IF)) : (cF = 0, FF.set(1, 0, 0)), cF
      }
      static FromRotationMatrix(FF) {
        const cF = new YF;
        return YF.FromRotationMatrixToRef(FF, cF), cF
      }
      static FromRotationMatrixToRef(FF, cF) {
        const IF = FF.m,
          KF = IF[0],
          sF = IF[4],
          AF = IF[8],
          uF = IF[1],
          iF = IF[5],
          bF = IF[9],
          oF = IF[2],
          rF = IF[6],
          GF = IF[10],
          kF = KF + iF + GF;
        let QF;
        return kF > 0 ? (QF = .5 / Math.sqrt(kF + 1), cF._w = .25 / QF, cF._x = (rF - bF) * QF, cF._y = (AF - oF) * QF, cF._z = (uF - sF) * QF, cF._isDirty = !0) : KF > iF && KF > GF ? (QF = 2 * Math.sqrt(1 + KF - iF - GF), cF._w = (rF - bF) / QF, cF._x = .25 * QF, cF._y = (sF + uF) / QF, cF._z = (AF + oF) / QF, cF._isDirty = !0) : iF > GF ? (QF = 2 * Math.sqrt(1 + iF - KF - GF), cF._w = (AF - oF) / QF, cF._x = (sF + uF) / QF, cF._y = .25 * QF, cF._z = (bF + rF) / QF, cF._isDirty = !0) : (QF = 2 * Math.sqrt(1 + GF - KF - iF), cF._w = (uF - sF) / QF, cF._x = (AF + oF) / QF, cF._y = (bF + rF) / QF, cF._z = .25 * QF, cF._isDirty = !0), cF
      }
      static Dot(FF, cF) {
        return FF._x * cF._x + FF._y * cF._y + FF._z * cF._z + FF._w * cF._w
      }
      static AreClose(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const KF = YF.Dot(FF, cF);
        return 1 - KF * KF <= IF
      }
      static SmoothToRef(FF, cF, IF, KF, sF) {
        let AF = 0 === KF ? 1 : IF / KF;
        return AF = (0, iF.Clamp)(AF, 0, 1), YF.SlerpToRef(FF, cF, AF, sF), sF
      }
      static Zero() {
        return new YF(0, 0, 0, 0)
      }
      static Inverse(FF) {
        return new YF(-FF._x, -FF._y, -FF._z, FF._w)
      }
      static InverseToRef(FF, cF) {
        return cF.set(-FF._x, -FF._y, -FF._z, FF._w), cF
      }
      static Identity() {
        return new YF(0, 0, 0, 1)
      }
      static IsIdentity(FF) {
        return FF && 0 === FF._x && 0 === FF._y && 0 === FF._z && 1 === FF._w
      }
      static RotationAxis(FF, cF) {
        return YF.RotationAxisToRef(FF, cF, new YF)
      }
      static RotationAxisToRef(FF, cF, IF) {
        IF._w = Math.cos(cF / 2);
        const KF = Math.sin(cF / 2) / FF.length();
        return IF._x = FF._x * KF, IF._y = FF._y * KF, IF._z = FF._z * KF, IF._isDirty = !0, IF
      }
      static FromArray(FF, cF) {
        return cF || (cF = 0), new YF(FF[cF], FF[cF + 1], FF[cF + 2], FF[cF + 3])
      }
      static FromArrayToRef(FF, cF, IF) {
        return IF._x = FF[cF], IF._y = FF[cF + 1], IF._z = FF[cF + 2], IF._w = FF[cF + 3], IF._isDirty = !0, IF
      }
      static FromFloatsToRef(FF, cF, IF, KF, sF) {
        return sF.gIF(FF, cF, IF, KF), sF
      }
      static FromEulerAngles(FF, cF, IF) {
        const KF = new YF;
        return YF.RotationYawPitchRollToRef(cF, FF, IF, KF), KF
      }
      static FromEulerAnglesToRef(FF, cF, IF, KF) {
        return YF.RotationYawPitchRollToRef(cF, FF, IF, KF), KF
      }
      static FromEulerVector(FF) {
        const cF = new YF;
        return YF.RotationYawPitchRollToRef(FF._y, FF._x, FF._z, cF), cF
      }
      static FromEulerVectorToRef(FF, cF) {
        return YF.RotationYawPitchRollToRef(FF._y, FF._x, FF._z, cF), cF
      }
      static FromUnitVectorsToRef(FF, cF, IF) {
        let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KF.b;
        const AF = kF.Dot(FF, cF) + 1;
        return AF < sF ? Math.abs(FF.x) > Math.abs(FF.z) ? IF.set(-FF.y, FF.x, 0, 0) : IF.set(0, -FF.z, FF.y, 0) : (kF.CrossToRef(FF, cF, JF.vY[0]), IF.set(JF.vY[0].x, JF.vY[0].y, JF.vY[0].z, AF)), IF.normalize()
      }
      static RotationYawPitchRoll(FF, cF, IF) {
        const KF = new YF;
        return YF.RotationYawPitchRollToRef(FF, cF, IF, KF), KF
      }
      static RotationYawPitchRollToRef(FF, cF, IF, KF) {
        const sF = .5 * IF,
          AF = .5 * cF,
          uF = .5 * FF,
          iF = Math.sin(sF),
          bF = Math.cos(sF),
          oF = Math.sin(AF),
          rF = Math.cos(AF),
          GF = Math.sin(uF),
          kF = Math.cos(uF);
        return KF._x = kF * oF * bF + GF * rF * iF, KF._y = GF * rF * bF - kF * oF * iF, KF._z = kF * rF * iF - GF * oF * bF, KF._w = kF * rF * bF + GF * oF * iF, KF._isDirty = !0, KF
      }
      static RotationAlphaBetaGamma(FF, cF, IF) {
        const KF = new YF;
        return YF.RotationAlphaBetaGammaToRef(FF, cF, IF, KF), KF
      }
      static RotationAlphaBetaGammaToRef(FF, cF, IF, KF) {
        const sF = .5 * (IF + FF),
          AF = .5 * (IF - FF),
          uF = .5 * cF;
        return KF._x = Math.cos(AF) * Math.sin(uF), KF._y = Math.sin(AF) * Math.sin(uF), KF._z = Math.sin(sF) * Math.cos(uF), KF._w = Math.cos(sF) * Math.cos(uF), KF._isDirty = !0, KF
      }
      static RotationQuaternionFromAxis(FF, cF, IF) {
        const KF = new YF(0, 0, 0, 0);
        return YF.RotationQuaternionFromAxisToRef(FF, cF, IF, KF), KF
      }
      static RotationQuaternionFromAxisToRef(FF, cF, IF, KF) {
        const sF = BF.Matrix[0];
        return FF = FF.normalizeToRef(BF.vY[0]), cF = cF.normalizeToRef(BF.vY[1]), IF = IF.normalizeToRef(BF.vY[2]), zF.FromXYZAxesToRef(FF, cF, IF, sF), YF.FromRotationMatrixToRef(sF, KF), KF
      }
      static FromLookDirectionLH(FF, cF) {
        const IF = new YF;
        return YF.FromLookDirectionLHToRef(FF, cF, IF), IF
      }
      static FromLookDirectionLHToRef(FF, cF, IF) {
        const KF = BF.Matrix[0];
        return zF.LookDirectionLHToRef(FF, cF, KF), YF.FromRotationMatrixToRef(KF, IF), IF
      }
      static FromLookDirectionRH(FF, cF) {
        const IF = new YF;
        return YF.FromLookDirectionRHToRef(FF, cF, IF), IF
      }
      static FromLookDirectionRHToRef(FF, cF, IF) {
        const KF = BF.Matrix[0];
        return zF.LookDirectionRHToRef(FF, cF, KF), YF.FromRotationMatrixToRef(KF, IF)
      }
      static Slerp(FF, cF, IF) {
        const KF = YF.Identity();
        return YF.SlerpToRef(FF, cF, IF, KF), KF
      }
      static SlerpToRef(FF, cF, IF, KF) {
        let sF, AF, uF = FF._x * cF._x + FF._y * cF._y + FF._z * cF._z + FF._w * cF._w,
          iF = !1;
        if (uF < 0 && (iF = !0, uF = -uF), uF > .999999) AF = 1 - IF, sF = iF ? -IF : IF;
        else {
          const FF = Math.acos(uF),
            cF = 1 / Math.sin(FF);
          AF = Math.sin((1 - IF) * FF) * cF, sF = iF ? -Math.sin(IF * FF) * cF : Math.sin(IF * FF) * cF
        }
        return KF._x = AF * FF._x + sF * cF._x, KF._y = AF * FF._y + sF * cF._y, KF._z = AF * FF._z + sF * cF._z, KF._w = AF * FF._w + sF * cF._w, KF._isDirty = !0, KF
      }
      static Hermite(FF, cF, IF, KF, sF) {
        const AF = sF * sF,
          uF = sF * AF,
          iF = 2 * uF - 3 * AF + 1,
          bF = -2 * uF + 3 * AF,
          oF = uF - 2 * AF + sF,
          rF = uF - AF,
          GF = FF._x * iF + IF._x * bF + cF._x * oF + KF._x * rF,
          kF = FF._y * iF + IF._y * bF + cF._y * oF + KF._y * rF,
          QF = FF._z * iF + IF._z * bF + cF._z * oF + KF._z * rF,
          zF = FF._w * iF + IF._w * bF + cF._w * oF + KF._w * rF;
        return new YF(GF, kF, QF, zF)
      }
      static Hermite1stDerivative(FF, cF, IF, KF, sF) {
        const AF = new YF;
        return this.Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF), AF
      }
      static Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF) {
        const uF = sF * sF;
        return AF._x = 6 * (uF - sF) * FF._x + (3 * uF - 4 * sF + 1) * cF._x + 6 * (-uF + sF) * IF._x + (3 * uF - 2 * sF) * KF._x, AF._y = 6 * (uF - sF) * FF._y + (3 * uF - 4 * sF + 1) * cF._y + 6 * (-uF + sF) * IF._y + (3 * uF - 2 * sF) * KF._y, AF._z = 6 * (uF - sF) * FF._z + (3 * uF - 4 * sF + 1) * cF._z + 6 * (-uF + sF) * IF._z + (3 * uF - 2 * sF) * KF._z, AF._w = 6 * (uF - sF) * FF._w + (3 * uF - 4 * sF + 1) * cF._w + 6 * (-uF + sF) * IF._w + (3 * uF - 2 * sF) * KF._w, AF._isDirty = !0, AF
      }
      static Normalize(FF) {
        const cF = YF.Zero();
        return YF.NormalizeToRef(FF, cF), cF
      }
      static NormalizeToRef(FF, cF) {
        return FF.normalizeToRef(cF), cF
      }
      static Clamp(FF, cF, IF) {
        const KF = new YF;
        return YF.ClampToRef(FF, cF, IF, KF), KF
      }
      static ClampToRef(FF, cF, IF, KF) {
        return KF.gIF((0, iF.Clamp)(FF.x, cF.x, IF.x), (0, iF.Clamp)(FF.y, cF.y, IF.y), (0, iF.Clamp)(FF.z, cF.z, IF.z), (0, iF.Clamp)(FF.w, cF.w, IF.w))
      }
      static Random() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new YF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
      }
      static RandomToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).gIF((0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF), (0, iF.RandomRange)(FF, cF))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(FF, cF) {
        return Math.sqrt(YF.DistanceSquared(FF, cF))
      }
      static DistanceSquared(FF, cF) {
        const IF = FF.x - cF.x,
          KF = FF.y - cF.y,
          sF = FF.z - cF.z,
          AF = FF.w - cF.w;
        return IF * IF + KF * KF + sF * sF + AF * AF
      }
      static Center(FF, cF) {
        return YF.CenterToRef(FF, cF, YF.Zero())
      }
      static CenterToRef(FF, cF, IF) {
        return IF.gIF((FF.x + cF.x) / 2, (FF.y + cF.y) / 2, (FF.z + cF.z) / 2, (FF.w + cF.w) / 2)
      }
    }
    YF._V8PerformanceHack = new YF(.5, .5, .5, .5);
    class zF {
      static get Use64Bits() {
        return AF.b.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = bF.m._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = FF, this._isIdentity3x2 = FF || IF, this._isIdentityDirty = !this._isIdentity && cF, this._isIdentity3x2Dirty = !this._isIdentity3x2 && KF
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, AF.b.MatrixTrackPrecisionChange && AF.b.MatrixTrackedMatrices.push(this), this._m = new AF.b.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const FF = this._m;
          this._isIdentity = 1 === FF[0] && 0 === FF[1] && 0 === FF[2] && 0 === FF[3] && 0 === FF[4] && 1 === FF[5] && 0 === FF[6] && 0 === FF[7] && 0 === FF[8] && 0 === FF[9] && 1 === FF[10] && 0 === FF[11] && 0 === FF[12] && 0 === FF[13] && 0 === FF[14] && 1 === FF[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const FF = this._m,
          cF = FF[0],
          IF = FF[1],
          KF = FF[2],
          sF = FF[3],
          AF = FF[4],
          uF = FF[5],
          iF = FF[6],
          bF = FF[7],
          oF = FF[8],
          rF = FF[9],
          GF = FF[10],
          kF = FF[11],
          QF = FF[12],
          YF = FF[13],
          zF = FF[14],
          BF = FF[15],
          JF = GF * BF - zF * kF,
          SF = rF * BF - YF * kF,
          VF = rF * zF - YF * GF,
          tF = oF * BF - QF * kF,
          RF = oF * zF - GF * QF,
          pF = oF * YF - QF * rF;
        return cF * +(uF * JF - iF * SF + bF * VF) + IF * -(AF * JF - iF * tF + bF * RF) + KF * +(AF * SF - uF * tF + bF * pF) + sF * -(AF * VF - uF * RF + iF * pF)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!FF) return this._m;
        const IF = this._m;
        for (let KF = 0; KF < 16; KF++) FF[cF + KF] = IF[KF];
        return this
      }
      fuF() {
        return this._m
      }
      JG(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return zF.FromArrayToRef(FF, cF, this)
      }
      gIF() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return zF.FromArrayToRef(cF, 0, this)
      }
      set() {
        const FF = this._m;
        for (let cF = 0; cF < 16; cF++) FF[cF] = cF < 0 || arguments.length <= cF ? void 0 : arguments[cF];
        return this.markAsUpdated(), this
      }
      RIF(FF) {
        const cF = this._m;
        for (let IF = 0; IF < 16; IF++) cF[IF] = FF;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return zF.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(FF) {
        const cF = new zF;
        return this.addToRef(FF, cF), cF
      }
      addToRef(FF, cF) {
        const IF = this._m,
          KF = cF._m,
          sF = FF.m;
        for (let AF = 0; AF < 16; AF++) KF[AF] = IF[AF] + sF[AF];
        return cF.markAsUpdated(), cF
      }
      addToSelf(FF) {
        const cF = this._m,
          IF = FF.m;
        return cF[0] += IF[0], cF[1] += IF[1], cF[2] += IF[2], cF[3] += IF[3], cF[4] += IF[4], cF[5] += IF[5], cF[6] += IF[6], cF[7] += IF[7], cF[8] += IF[8], cF[9] += IF[9], cF[10] += IF[10], cF[11] += IF[11], cF[12] += IF[12], cF[13] += IF[13], cF[14] += IF[14], cF[15] += IF[15], this.markAsUpdated(), this
      }
      addInPlace(FF) {
        const cF = this._m,
          IF = FF.m;
        for (let KF = 0; KF < 16; KF++) cF[KF] += IF[KF];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const FF = this._m;
        for (let cF = 0; cF < 16; cF++) FF[cF] += cF < 0 || arguments.length <= cF ? void 0 : arguments[cF];
        return this.markAsUpdated(), this
      }
      subtract(FF) {
        const cF = this._m,
          IF = FF.m;
        for (let KF = 0; KF < 16; KF++) cF[KF] -= IF[KF];
        return this.markAsUpdated(), this
      }
      subtractToRef(FF, cF) {
        const IF = this._m,
          KF = FF.m,
          sF = cF._m;
        for (let AF = 0; AF < 16; AF++) sF[AF] = IF[AF] - KF[AF];
        return cF.markAsUpdated(), cF
      }
      VoF(FF) {
        const cF = this._m,
          IF = FF.m;
        for (let KF = 0; KF < 16; KF++) cF[KF] -= IF[KF];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return this.subtractFromFloatsToRef(...cF, new zF)
      }
      subtractFromFloatsToRef() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        const KF = cF.pop(),
          sF = this._m,
          AF = KF._m,
          uF = cF;
        for (let iF = 0; iF < 16; iF++) AF[iF] = sF[iF] - uF[iF];
        return KF.markAsUpdated(), KF
      }
      invertToRef(FF) {
        return !0 === this._isIdentity ? (zF.IdentityToRef(FF), FF) : ((0, bF.f)(this, FF.fuF()) ? FF.markAsUpdated() : FF.vy(this), FF)
      }
      addAtIndex(FF, cF) {
        return this._m[FF] += cF, this.markAsUpdated(), this
      }
      multiplyAtIndex(FF, cF) {
        return this._m[FF] *= cF, this.markAsUpdated(), this
      }
      setTranslationFromFloats(FF, cF, IF) {
        return this._m[12] = FF, this._m[13] = cF, this._m[14] = IF, this.markAsUpdated(), this
      }
      addTranslationFromFloats(FF, cF, IF) {
        return this._m[12] += FF, this._m[13] += cF, this._m[14] += IF, this.markAsUpdated(), this
      }
      setTranslation(FF) {
        return this.setTranslationFromFloats(FF._x, FF._y, FF._z)
      }
      getTranslation() {
        return new kF(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(FF) {
        return FF.x = this._m[12], FF.y = this._m[13], FF.z = this._m[14], FF
      }
      removeRotationAndScaling() {
        const FF = this.m;
        return zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF[12], FF[13], FF[14], FF[15], this), this._updateIdentityStatus(0 === FF[12] && 0 === FF[13] && 0 === FF[14] && 1 === FF[15]), this
      }
      vy(FF) {
        FF.copyToArray(this._m);
        const cF = FF;
        return this.updateFlag = cF.updateFlag, this._updateIdentityStatus(cF._isIdentity, cF._isIdentityDirty, cF._isIdentity3x2, cF._isIdentity3x2Dirty), this
      }
      copyToArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, bF.b)(this, FF, cF), this
      }
      multiply(FF) {
        const cF = new zF;
        return this.multiplyToRef(FF, cF), cF
      }
      multiplyInPlace(FF) {
        const cF = this._m,
          IF = FF.m;
        for (let KF = 0; KF < 16; KF++) cF[KF] *= IF[KF];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const FF = this._m;
        for (let cF = 0; cF < 16; cF++) FF[cF] *= cF < 0 || arguments.length <= cF ? void 0 : arguments[cF];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        const KF = cF.pop(),
          sF = this._m,
          AF = KF._m,
          uF = cF;
        for (let iF = 0; iF < 16; iF++) AF[iF] = sF[iF] * uF[iF];
        return KF.markAsUpdated(), KF
      }
      multiplyToRef(FF, cF) {
        return this._isIdentity ? (cF.vy(FF), cF) : FF._isIdentity ? (cF.vy(this), cF) : (this.multiplyToArray(FF, cF._m, 0), cF.markAsUpdated(), cF)
      }
      multiplyToArray(FF, cF, IF) {
        return (0, bF.o)(this, FF, cF, IF), this
      }
      divide(FF) {
        return this.divideToRef(FF, new zF)
      }
      divideToRef(FF, cF) {
        const IF = this._m,
          KF = FF.m,
          sF = cF._m;
        for (let AF = 0; AF < 16; AF++) sF[AF] = IF[AF] / KF[AF];
        return cF.markAsUpdated(), cF
      }
      divideInPlace(FF) {
        const cF = this._m,
          IF = FF.m;
        for (let KF = 0; KF < 16; KF++) cF[KF] /= IF[KF];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(FF) {
        const cF = this._m,
          IF = FF.m;
        for (let KF = 0; KF < 16; KF++) cF[KF] = Math.min(cF[KF], IF[KF]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const FF = this._m;
        for (let cF = 0; cF < 16; cF++) FF[cF] = Math.min(FF[cF], cF < 0 || arguments.length <= cF ? void 0 : arguments[cF]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(FF) {
        const cF = this._m,
          IF = FF.m;
        for (let KF = 0; KF < 16; KF++) cF[KF] = Math.max(cF[KF], IF[KF]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const FF = this._m;
        for (let cF = 0; cF < 16; cF++) FF[cF] = Math.max(FF[cF], cF < 0 || arguments.length <= cF ? void 0 : arguments[cF]);
        return this.markAsUpdated(), this
      }
      nY() {
        return this.negateToRef(new zF)
      }
      negateInPlace() {
        const FF = this._m;
        for (let cF = 0; cF < 16; cF++) FF[cF] = -FF[cF];
        return this.markAsUpdated(), this
      }
      negateToRef(FF) {
        const cF = this._m,
          IF = FF._m;
        for (let KF = 0; KF < 16; KF++) IF[KF] = -cF[KF];
        return FF.markAsUpdated(), FF
      }
      equals(FF) {
        const cF = FF;
        if (!cF) return !1;
        if ((this._isIdentity || cF._isIdentity) && !this._isIdentityDirty && !cF._isIdentityDirty) return this._isIdentity && cF._isIdentity;
        const IF = this.m,
          KF = cF.m;
        return IF[0] === KF[0] && IF[1] === KF[1] && IF[2] === KF[2] && IF[3] === KF[3] && IF[4] === KF[4] && IF[5] === KF[5] && IF[6] === KF[6] && IF[7] === KF[7] && IF[8] === KF[8] && IF[9] === KF[9] && IF[10] === KF[10] && IF[11] === KF[11] && IF[12] === KF[12] && IF[13] === KF[13] && IF[14] === KF[14] && IF[15] === KF[15]
      }
      equalsWithEpsilon(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = this._m,
          KF = FF.m;
        for (let sF = 0; sF < 16; sF++)
          if (!(0, iF.WithinEpsilon)(IF[sF], KF[sF], cF)) return !1;
        return !0
      }
      goF() {
        const FF = this._m;
        for (let cF = 0; cF < 16; cF++)
          if (FF[cF] != (cF < 0 || arguments.length <= cF ? void 0 : arguments[cF])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new zF)
      }
      floorToRef(FF) {
        const cF = this._m,
          IF = FF._m;
        for (let KF = 0; KF < 16; KF++) IF[KF] = Math.floor(cF[KF]);
        return FF.markAsUpdated(), FF
      }
      fract() {
        return this.fractToRef(new zF)
      }
      fractToRef(FF) {
        const cF = this._m,
          IF = FF._m;
        for (let KF = 0; KF < 16; KF++) IF[KF] = cF[KF] - Math.floor(cF[KF]);
        return FF.markAsUpdated(), FF
      }
      clone() {
        const FF = new zF;
        return FF.vy(this), FF
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let FF = rF(this._m[0]);
        for (let cF = 1; cF < 16; cF++) FF = 397 * FF ^ rF(this._m[cF]);
        return FF
      }
      decomposeToTransformNode(FF) {
        return FF.rotationQuaternion = FF.rotationQuaternion || new YF, this.decompose(FF.HG, FF.rotationQuaternion, FF.position)
      }
      decompose(FF, cF, IF, KF) {
        let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return IF && IF.RIF(0), FF && FF.RIF(1), cF && cF.gIF(0, 0, 0, 1), !0;
        const AF = this._m;
        if (IF && IF.gIF(AF[12], AF[13], AF[14]), (FF = FF || BF.vY[0]).x = Math.sqrt(AF[0] * AF[0] + AF[1] * AF[1] + AF[2] * AF[2]), FF.y = Math.sqrt(AF[4] * AF[4] + AF[5] * AF[5] + AF[6] * AF[6]), FF.z = Math.sqrt(AF[8] * AF[8] + AF[9] * AF[9] + AF[10] * AF[10]), KF) {
          const cF = (sF ? KF.absoluteScaling.x : KF.HG.x) < 0 ? -1 : 1,
            IF = (sF ? KF.absoluteScaling.y : KF.HG.y) < 0 ? -1 : 1,
            AF = (sF ? KF.absoluteScaling.z : KF.HG.z) < 0 ? -1 : 1;
          FF.x *= cF, FF.y *= IF, FF.z *= AF
        } else this.determinant() <= 0 && (FF.y *= -1);
        if (0 === FF._x || 0 === FF._y || 0 === FF._z) return cF && cF.gIF(0, 0, 0, 1), !1;
        if (cF) {
          const IF = 1 / FF._x,
            KF = 1 / FF._y,
            sF = 1 / FF._z;
          zF.FromValuesToRef(AF[0] * IF, AF[1] * IF, AF[2] * IF, 0, AF[4] * KF, AF[5] * KF, AF[6] * KF, 0, AF[8] * sF, AF[9] * sF, AF[10] * sF, 0, 0, 0, 0, 1, BF.Matrix[0]), YF.FromRotationMatrixToRef(BF.Matrix[0], cF)
        }
        return !0
      }
      getRow(FF) {
        if (FF < 0 || FF > 3) return null;
        const cF = 4 * FF;
        return new QF(this._m[cF + 0], this._m[cF + 1], this._m[cF + 2], this._m[cF + 3])
      }
      getRowToRef(FF, cF) {
        if (FF >= 0 && FF <= 3) {
          const IF = 4 * FF;
          cF.x = this._m[IF + 0], cF.y = this._m[IF + 1], cF.z = this._m[IF + 2], cF.w = this._m[IF + 3]
        }
        return cF
      }
      setRow(FF, cF) {
        return this.setRowFromFloats(FF, cF.x, cF.y, cF.z, cF.w)
      }
      transpose() {
        const FF = new zF;
        return zF.TransposeToRef(this, FF), FF
      }
      transposeToRef(FF) {
        return zF.TransposeToRef(this, FF), FF
      }
      setRowFromFloats(FF, cF, IF, KF, sF) {
        if (FF < 0 || FF > 3) return this;
        const AF = 4 * FF;
        return this._m[AF + 0] = cF, this._m[AF + 1] = IF, this._m[AF + 2] = KF, this._m[AF + 3] = sF, this.markAsUpdated(), this
      }
      scale(FF) {
        const cF = new zF;
        return this.scaleToRef(FF, cF), cF
      }
      scaleToRef(FF, cF) {
        for (let IF = 0; IF < 16; IF++) cF._m[IF] = this._m[IF] * FF;
        return cF.markAsUpdated(), cF
      }
      scaleAndAddToRef(FF, cF) {
        for (let IF = 0; IF < 16; IF++) cF._m[IF] += this._m[IF] * FF;
        return cF.markAsUpdated(), cF
      }
      scaleInPlace(FF) {
        const cF = this._m;
        for (let IF = 0; IF < 16; IF++) cF[IF] *= FF;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(FF) {
        const cF = BF.Matrix[0];
        this.invertToRef(cF), cF.transposeToRef(FF);
        const IF = FF._m;
        return zF.FromValuesToRef(IF[0], IF[1], IF[2], 0, IF[4], IF[5], IF[6], 0, IF[8], IF[9], IF[10], 0, 0, 0, 0, 1, FF), FF
      }
      getRotationMatrix() {
        const FF = new zF;
        return this.getRotationMatrixToRef(FF), FF
      }
      getRotationMatrixToRef(FF) {
        const cF = BF.vY[0];
        if (!this.decompose(cF)) return zF.IdentityToRef(FF), FF;
        const IF = this._m,
          KF = 1 / cF._x,
          sF = 1 / cF._y,
          AF = 1 / cF._z;
        return zF.FromValuesToRef(IF[0] * KF, IF[1] * KF, IF[2] * KF, 0, IF[4] * sF, IF[5] * sF, IF[6] * sF, 0, IF[8] * AF, IF[9] * AF, IF[10] * AF, 0, 0, 0, 0, 1, FF), FF
      }
      toggleModelMatrixHandInPlace() {
        const FF = this._m;
        return FF[2] *= -1, FF[6] *= -1, FF[8] *= -1, FF[9] *= -1, FF[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const FF = this._m;
        return FF[8] *= -1, FF[9] *= -1, FF[10] *= -1, FF[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(SF, this), this
      }
      static FromArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = new zF;
        return zF.FromArrayToRef(FF, cF, IF), IF
      }
      static FromArrayToRef(FF, cF, IF) {
        for (let KF = 0; KF < 16; KF++) IF._m[KF] = FF[KF + cF];
        return IF.markAsUpdated(), IF
      }
      static FromFloat32ArrayToRefScaled(FF, cF, IF, KF) {
        return KF._m[0] = FF[0 + cF] * IF, KF._m[1] = FF[1 + cF] * IF, KF._m[2] = FF[2 + cF] * IF, KF._m[3] = FF[3 + cF] * IF, KF._m[4] = FF[4 + cF] * IF, KF._m[5] = FF[5 + cF] * IF, KF._m[6] = FF[6 + cF] * IF, KF._m[7] = FF[7 + cF] * IF, KF._m[8] = FF[8 + cF] * IF, KF._m[9] = FF[9 + cF] * IF, KF._m[10] = FF[10 + cF] * IF, KF._m[11] = FF[11 + cF] * IF, KF._m[12] = FF[12 + cF] * IF, KF._m[13] = FF[13 + cF] * IF, KF._m[14] = FF[14 + cF] * IF, KF._m[15] = FF[15 + cF] * IF, KF.markAsUpdated(), KF
      }
      static get IdentityReadOnly() {
        return zF._IdentityReadOnly
      }
      static FromValuesToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF) {
        const JF = BF._m;
        JF[0] = FF, JF[1] = cF, JF[2] = IF, JF[3] = KF, JF[4] = sF, JF[5] = AF, JF[6] = uF, JF[7] = iF, JF[8] = bF, JF[9] = oF, JF[10] = rF, JF[11] = GF, JF[12] = kF, JF[13] = QF, JF[14] = YF, JF[15] = zF, BF.markAsUpdated()
      }
      static FromValues(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, BF) {
        const JF = new zF,
          SF = JF._m;
        return SF[0] = FF, SF[1] = cF, SF[2] = IF, SF[3] = KF, SF[4] = sF, SF[5] = AF, SF[6] = uF, SF[7] = iF, SF[8] = bF, SF[9] = oF, SF[10] = rF, SF[11] = GF, SF[12] = kF, SF[13] = QF, SF[14] = YF, SF[15] = BF, JF.markAsUpdated(), JF
      }
      static Compose(FF, cF, IF) {
        const KF = new zF;
        return zF.ComposeToRef(FF, cF, IF, KF), KF
      }
      static ComposeToRef(FF, cF, IF, KF) {
        const sF = KF._m,
          AF = cF._x,
          uF = cF._y,
          iF = cF._z,
          bF = cF._w,
          oF = AF + AF,
          rF = uF + uF,
          GF = iF + iF,
          kF = AF * oF,
          QF = AF * rF,
          YF = AF * GF,
          zF = uF * rF,
          BF = uF * GF,
          JF = iF * GF,
          SF = bF * oF,
          VF = bF * rF,
          tF = bF * GF,
          RF = FF._x,
          pF = FF._y,
          fF = FF._z;
        return sF[0] = (1 - (zF + JF)) * RF, sF[1] = (QF + tF) * RF, sF[2] = (YF - VF) * RF, sF[3] = 0, sF[4] = (QF - tF) * pF, sF[5] = (1 - (kF + JF)) * pF, sF[6] = (BF + SF) * pF, sF[7] = 0, sF[8] = (YF + VF) * fF, sF[9] = (BF - SF) * fF, sF[10] = (1 - (kF + zF)) * fF, sF[11] = 0, sF[12] = IF._x, sF[13] = IF._y, sF[14] = IF._z, sF[15] = 1, KF.markAsUpdated(), KF
      }
      static Identity() {
        const FF = zF.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return FF._updateIdentityStatus(!0), FF
      }
      static IdentityToRef(FF) {
        return zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, FF), FF._updateIdentityStatus(!0), FF
      }
      static Zero() {
        const FF = zF.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return FF._updateIdentityStatus(!1), FF
      }
      static RotationX(FF) {
        const cF = new zF;
        return zF.RotationXToRef(FF, cF), cF
      }
      static Invert(FF) {
        const cF = new zF;
        return FF.invertToRef(cF), cF
      }
      static RotationXToRef(FF, cF) {
        const IF = Math.sin(FF),
          KF = Math.cos(FF);
        return zF.FromValuesToRef(1, 0, 0, 0, 0, KF, IF, 0, 0, -IF, KF, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
      }
      static RotationY(FF) {
        const cF = new zF;
        return zF.RotationYToRef(FF, cF), cF
      }
      static RotationYToRef(FF, cF) {
        const IF = Math.sin(FF),
          KF = Math.cos(FF);
        return zF.FromValuesToRef(KF, 0, -IF, 0, 0, 1, 0, 0, IF, 0, KF, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
      }
      static RotationZ(FF) {
        const cF = new zF;
        return zF.RotationZToRef(FF, cF), cF
      }
      static RotationZToRef(FF, cF) {
        const IF = Math.sin(FF),
          KF = Math.cos(FF);
        return zF.FromValuesToRef(KF, IF, 0, 0, -IF, KF, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, cF), cF._updateIdentityStatus(1 === KF && 0 === IF), cF
      }
      static RotationAxis(FF, cF) {
        const IF = new zF;
        return zF.RotationAxisToRef(FF, cF, IF), IF
      }
      static RotationAxisToRef(FF, cF, IF) {
        const KF = Math.sin(-cF),
          sF = Math.cos(-cF),
          AF = 1 - sF;
        FF = FF.normalizeToRef(BF.vY[0]);
        const uF = IF._m;
        return uF[0] = FF._x * FF._x * AF + sF, uF[1] = FF._x * FF._y * AF - FF._z * KF, uF[2] = FF._x * FF._z * AF + FF._y * KF, uF[3] = 0, uF[4] = FF._y * FF._x * AF + FF._z * KF, uF[5] = FF._y * FF._y * AF + sF, uF[6] = FF._y * FF._z * AF - FF._x * KF, uF[7] = 0, uF[8] = FF._z * FF._x * AF - FF._y * KF, uF[9] = FF._z * FF._y * AF + FF._x * KF, uF[10] = FF._z * FF._z * AF + sF, uF[11] = 0, uF[12] = 0, uF[13] = 0, uF[14] = 0, uF[15] = 1, IF.markAsUpdated(), IF
      }
      static RotationAlignToRef(FF, cF, IF) {
        let sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const AF = kF.Dot(cF, FF),
          uF = IF._m;
        if (AF < -1 + KF.b) uF[0] = -1, uF[1] = 0, uF[2] = 0, uF[3] = 0, uF[4] = 0, uF[5] = sF ? 1 : -1, uF[6] = 0, uF[7] = 0, uF[8] = 0, uF[9] = 0, uF[10] = sF ? -1 : 1, uF[11] = 0;
        else {
          const IF = kF.Cross(cF, FF),
            KF = 1 / (1 + AF);
          uF[0] = IF._x * IF._x * KF + AF, uF[1] = IF._y * IF._x * KF - IF._z, uF[2] = IF._z * IF._x * KF + IF._y, uF[3] = 0, uF[4] = IF._x * IF._y * KF + IF._z, uF[5] = IF._y * IF._y * KF + AF, uF[6] = IF._z * IF._y * KF - IF._x, uF[7] = 0, uF[8] = IF._x * IF._z * KF - IF._y, uF[9] = IF._y * IF._z * KF + IF._x, uF[10] = IF._z * IF._z * KF + AF, uF[11] = 0
        }
        return uF[12] = 0, uF[13] = 0, uF[14] = 0, uF[15] = 1, IF.markAsUpdated(), IF
      }
      static RotationYawPitchRoll(FF, cF, IF) {
        const KF = new zF;
        return zF.RotationYawPitchRollToRef(FF, cF, IF, KF), KF
      }
      static RotationYawPitchRollToRef(FF, cF, IF, KF) {
        return YF.RotationYawPitchRollToRef(FF, cF, IF, BF.Quaternion[0]), BF.Quaternion[0].toRotationMatrix(KF), KF
      }
      static Scaling(FF, cF, IF) {
        const KF = new zF;
        return zF.ScalingToRef(FF, cF, IF, KF), KF
      }
      static ScalingToRef(FF, cF, IF, KF) {
        return zF.FromValuesToRef(FF, 0, 0, 0, 0, cF, 0, 0, 0, 0, IF, 0, 0, 0, 0, 1, KF), KF._updateIdentityStatus(1 === FF && 1 === cF && 1 === IF), KF
      }
      static Translation(FF, cF, IF) {
        const KF = new zF;
        return zF.TranslationToRef(FF, cF, IF, KF), KF
      }
      static TranslationToRef(FF, cF, IF, KF) {
        return zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF, cF, IF, 1, KF), KF._updateIdentityStatus(0 === FF && 0 === cF && 0 === IF), KF
      }
      static Lerp(FF, cF, IF) {
        const KF = new zF;
        return zF.LerpToRef(FF, cF, IF, KF), KF
      }
      static LerpToRef(FF, cF, IF, KF) {
        const sF = KF._m,
          AF = FF.m,
          uF = cF.m;
        for (let iF = 0; iF < 16; iF++) sF[iF] = AF[iF] * (1 - IF) + uF[iF] * IF;
        return KF.markAsUpdated(), KF
      }
      static DecomposeLerp(FF, cF, IF) {
        const KF = new zF;
        return zF.DecomposeLerpToRef(FF, cF, IF, KF), KF
      }
      static DecomposeLerpToRef(FF, cF, IF, KF) {
        const sF = BF.vY[0],
          AF = BF.Quaternion[0],
          uF = BF.vY[1];
        FF.decompose(sF, AF, uF);
        const iF = BF.vY[2],
          bF = BF.Quaternion[1],
          oF = BF.vY[3];
        cF.decompose(iF, bF, oF);
        const rF = BF.vY[4];
        kF.LerpToRef(sF, iF, IF, rF);
        const GF = BF.Quaternion[2];
        YF.SlerpToRef(AF, bF, IF, GF);
        const QF = BF.vY[5];
        return kF.LerpToRef(uF, oF, IF, QF), zF.ComposeToRef(rF, GF, QF, KF), KF
      }
      static LookAtLH(FF, cF, IF) {
        const KF = new zF;
        return zF.LookAtLHToRef(FF, cF, IF, KF), KF
      }
      static LookAtLHToRef(FF, cF, IF, KF) {
        const sF = BF.vY[0],
          AF = BF.vY[1],
          uF = BF.vY[2];
        cF.subtractToRef(FF, uF), uF.normalize(), kF.CrossToRef(IF, uF, sF);
        const iF = sF.lengthSquared();
        0 === iF ? sF.x = 1 : sF.normalizeFromLength(Math.sqrt(iF)), kF.CrossToRef(uF, sF, AF), AF.normalize();
        const bF = -kF.Dot(sF, FF),
          oF = -kF.Dot(AF, FF),
          rF = -kF.Dot(uF, FF);
        return zF.FromValuesToRef(sF._x, AF._x, uF._x, 0, sF._y, AF._y, uF._y, 0, sF._z, AF._z, uF._z, 0, bF, oF, rF, 1, KF), KF
      }
      static LookAtRH(FF, cF, IF) {
        const KF = new zF;
        return zF.LookAtRHToRef(FF, cF, IF, KF), KF
      }
      static LookAtRHToRef(FF, cF, IF, KF) {
        const sF = BF.vY[0],
          AF = BF.vY[1],
          uF = BF.vY[2];
        FF.subtractToRef(cF, uF), uF.normalize(), kF.CrossToRef(IF, uF, sF);
        const iF = sF.lengthSquared();
        0 === iF ? sF.x = 1 : sF.normalizeFromLength(Math.sqrt(iF)), kF.CrossToRef(uF, sF, AF), AF.normalize();
        const bF = -kF.Dot(sF, FF),
          oF = -kF.Dot(AF, FF),
          rF = -kF.Dot(uF, FF);
        return zF.FromValuesToRef(sF._x, AF._x, uF._x, 0, sF._y, AF._y, uF._y, 0, sF._z, AF._z, uF._z, 0, bF, oF, rF, 1, KF), KF
      }
      static LookDirectionLH(FF, cF) {
        const IF = new zF;
        return zF.LookDirectionLHToRef(FF, cF, IF), IF
      }
      static LookDirectionLHToRef(FF, cF, IF) {
        const KF = BF.vY[0];
        KF.vy(FF), KF.scaleInPlace(-1);
        const sF = BF.vY[1];
        return kF.CrossToRef(cF, KF, sF), zF.FromValuesToRef(sF._x, sF._y, sF._z, 0, cF._x, cF._y, cF._z, 0, KF._x, KF._y, KF._z, 0, 0, 0, 0, 1, IF), IF
      }
      static LookDirectionRH(FF, cF) {
        const IF = new zF;
        return zF.LookDirectionRHToRef(FF, cF, IF), IF
      }
      static LookDirectionRHToRef(FF, cF, IF) {
        const KF = BF.vY[2];
        return kF.CrossToRef(cF, FF, KF), zF.FromValuesToRef(KF._x, KF._y, KF._z, 0, cF._x, cF._y, cF._z, 0, FF._x, FF._y, FF._z, 0, 0, 0, 0, 1, IF), IF
      }
      static OrthoLH(FF, cF, IF, KF, sF) {
        const AF = new zF;
        return zF.OrthoLHToRef(FF, cF, IF, KF, AF, sF), AF
      }
      static OrthoLHToRef(FF, cF, IF, KF, sF, AF) {
        const uF = 2 / FF,
          iF = 2 / cF,
          bF = 2 / (KF - IF),
          oF = -(KF + IF) / (KF - IF);
        return zF.FromValuesToRef(uF, 0, 0, 0, 0, iF, 0, 0, 0, 0, bF, 0, 0, 0, oF, 1, sF), AF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(1 === uF && 1 === iF && 1 === bF && 0 === oF), sF
      }
      static OrthoOffCenterLH(FF, cF, IF, KF, sF, AF, uF) {
        const iF = new zF;
        return zF.OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, iF, uF), iF
      }
      static OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF) {
        const bF = 2 / (cF - FF),
          oF = 2 / (KF - IF),
          rF = 2 / (AF - sF),
          GF = -(AF + sF) / (AF - sF),
          kF = (FF + cF) / (FF - cF),
          QF = (KF + IF) / (IF - KF);
        return zF.FromValuesToRef(bF, 0, 0, 0, 0, oF, 0, 0, 0, 0, rF, 0, kF, QF, GF, 1, uF), iF && uF.multiplyToRef(SF, uF), uF.markAsUpdated(), uF
      }
      static ObliqueOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
        const GF = -uF * Math.cos(iF),
          kF = -uF * Math.sin(iF);
        return zF.TranslationToRef(0, 0, -bF, BF.Matrix[1]), zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, GF, kF, 1, 0, 0, 0, 0, 1, BF.Matrix[0]), BF.Matrix[1].multiplyToRef(BF.Matrix[0], BF.Matrix[0]), zF.TranslationToRef(0, 0, bF, BF.Matrix[1]), BF.Matrix[0].multiplyToRef(BF.Matrix[1], BF.Matrix[0]), zF.OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, oF, rF), BF.Matrix[0].multiplyToRef(oF, oF), oF
      }
      static OrthoOffCenterRH(FF, cF, IF, KF, sF, AF, uF) {
        const iF = new zF;
        return zF.OrthoOffCenterRHToRef(FF, cF, IF, KF, sF, AF, iF, uF), iF
      }
      static OrthoOffCenterRHToRef(FF, cF, IF, KF, sF, AF, uF, iF) {
        return zF.OrthoOffCenterLHToRef(FF, cF, IF, KF, sF, AF, uF, iF), uF._m[10] *= -1, uF
      }
      static ObliqueOffCenterRHToRef(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
        const GF = uF * Math.cos(iF),
          kF = uF * Math.sin(iF);
        return zF.TranslationToRef(0, 0, bF, BF.Matrix[1]), zF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, GF, kF, 1, 0, 0, 0, 0, 1, BF.Matrix[0]), BF.Matrix[1].multiplyToRef(BF.Matrix[0], BF.Matrix[0]), zF.TranslationToRef(0, 0, -bF, BF.Matrix[1]), BF.Matrix[0].multiplyToRef(BF.Matrix[1], BF.Matrix[0]), zF.OrthoOffCenterRHToRef(FF, cF, IF, KF, sF, AF, oF, rF), BF.Matrix[0].multiplyToRef(oF, oF), oF
      }
      static PerspectiveLH(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const uF = new zF,
          iF = 2 * IF / FF,
          bF = 2 * IF / cF,
          oF = (KF + IF) / (KF - IF),
          rF = -2 * KF * IF / (KF - IF),
          GF = Math.tan(AF);
        return zF.FromValuesToRef(iF, 0, 0, 0, 0, bF, 0, GF, 0, 0, oF, 1, 0, 0, rF, 0, uF), sF && uF.multiplyToRef(SF, uF), uF._updateIdentityStatus(!1), uF
      }
      static PerspectiveFovLH(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const iF = new zF;
        return zF.PerspectiveFovLHToRef(FF, cF, IF, KF, iF, !0, sF, AF, uF), iF
      }
      static PerspectiveFovLHToRef(FF, cF, IF, KF, sF) {
        let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const oF = IF,
          rF = KF,
          GF = 1 / Math.tan(.5 * FF),
          kF = AF ? GF / cF : GF,
          QF = AF ? GF : GF * cF,
          YF = bF && 0 === oF ? -1 : 0 !== rF ? (rF + oF) / (rF - oF) : 1,
          BF = bF && 0 === oF ? 2 * rF : 0 !== rF ? -2 * rF * oF / (rF - oF) : -2 * oF,
          JF = Math.tan(iF);
        return zF.FromValuesToRef(kF, 0, 0, 0, 0, QF, 0, JF, 0, 0, YF, 1, 0, 0, BF, 0, sF), uF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(!1), sF
      }
      static PerspectiveFovReverseLHToRef(FF, cF, IF, KF, sF) {
        let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const bF = 1 / Math.tan(.5 * FF),
          oF = AF ? bF / cF : bF,
          rF = AF ? bF : bF * cF,
          GF = Math.tan(iF);
        return zF.FromValuesToRef(oF, 0, 0, 0, 0, rF, 0, GF, 0, 0, -IF, 1, 0, 0, 1, 0, sF), uF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(!1), sF
      }
      static PerspectiveFovRH(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const iF = new zF;
        return zF.PerspectiveFovRHToRef(FF, cF, IF, KF, iF, !0, sF, AF, uF), iF
      }
      static PerspectiveFovRHToRef(FF, cF, IF, KF, sF) {
        let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const oF = IF,
          rF = KF,
          GF = 1 / Math.tan(.5 * FF),
          kF = AF ? GF / cF : GF,
          QF = AF ? GF : GF * cF,
          YF = bF && 0 === oF ? 1 : 0 !== rF ? -(rF + oF) / (rF - oF) : -1,
          BF = bF && 0 === oF ? 2 * rF : 0 !== rF ? -2 * rF * oF / (rF - oF) : -2 * oF,
          JF = Math.tan(iF);
        return zF.FromValuesToRef(kF, 0, 0, 0, 0, QF, 0, JF, 0, 0, YF, -1, 0, 0, BF, 0, sF), uF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(!1), sF
      }
      static PerspectiveFovReverseRHToRef(FF, cF, IF, KF, sF) {
        let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uF = arguments.length > 6 ? arguments[6] : void 0,
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const bF = 1 / Math.tan(.5 * FF),
          oF = AF ? bF / cF : bF,
          rF = AF ? bF : bF * cF,
          GF = Math.tan(iF);
        return zF.FromValuesToRef(oF, 0, 0, 0, 0, rF, 0, GF, 0, 0, -IF, -1, 0, 0, -1, 0, sF), uF && sF.multiplyToRef(SF, sF), sF._updateIdentityStatus(!1), sF
      }
      static GetFinalMatrix(FF, cF, IF, KF, sF, AF) {
        const uF = FF.width,
          iF = FF.height,
          bF = FF.x,
          oF = FF.y,
          rF = zF.FromValues(uF / 2, 0, 0, 0, 0, -iF / 2, 0, 0, 0, 0, AF - sF, 0, bF + uF / 2, iF / 2 + oF, sF, 1),
          GF = new zF;
        return cF.multiplyToRef(IF, GF), GF.multiplyToRef(KF, GF), GF.multiplyToRef(rF, GF)
      }
      static GetAsMatrix2x2(FF) {
        const cF = FF.m,
          IF = [cF[0], cF[1], cF[4], cF[5]];
        return AF.b.MatrixUse64Bits ? IF : new Float32Array(IF)
      }
      static GetAsMatrix3x3(FF) {
        const cF = FF.m,
          IF = [cF[0], cF[1], cF[2], cF[4], cF[5], cF[6], cF[8], cF[9], cF[10]];
        return AF.b.MatrixUse64Bits ? IF : new Float32Array(IF)
      }
      static Transpose(FF) {
        const cF = new zF;
        return zF.TransposeToRef(FF, cF), cF
      }
      static TransposeToRef(FF, cF) {
        const IF = FF.m,
          KF = IF[0],
          sF = IF[4],
          AF = IF[8],
          uF = IF[12],
          iF = IF[1],
          bF = IF[5],
          oF = IF[9],
          rF = IF[13],
          GF = IF[2],
          kF = IF[6],
          QF = IF[10],
          YF = IF[14],
          zF = IF[3],
          BF = IF[7],
          JF = IF[11],
          SF = IF[15],
          VF = cF._m;
        return VF[0] = KF, VF[1] = sF, VF[2] = AF, VF[3] = uF, VF[4] = iF, VF[5] = bF, VF[6] = oF, VF[7] = rF, VF[8] = GF, VF[9] = kF, VF[10] = QF, VF[11] = YF, VF[12] = zF, VF[13] = BF, VF[14] = JF, VF[15] = SF, cF.markAsUpdated(), cF._updateIdentityStatus(FF._isIdentity, FF._isIdentityDirty), cF
      }
      static Reflection(FF) {
        const cF = new zF;
        return zF.ReflectionToRef(FF, cF), cF
      }
      static ReflectionToRef(FF, cF) {
        FF.normalize();
        const IF = FF.normal.x,
          KF = FF.normal.y,
          sF = FF.normal.z,
          AF = -2 * IF,
          uF = -2 * KF,
          iF = -2 * sF;
        return zF.FromValuesToRef(AF * IF + 1, uF * IF, iF * IF, 0, AF * KF, uF * KF + 1, iF * KF, 0, AF * sF, uF * sF, iF * sF + 1, 0, AF * FF.d, uF * FF.d, iF * FF.d, 1, cF), cF
      }
      static FromXYZAxesToRef(FF, cF, IF, KF) {
        return zF.FromValuesToRef(FF._x, FF._y, FF._z, 0, cF._x, cF._y, cF._z, 0, IF._x, IF._y, IF._z, 0, 0, 0, 0, 1, KF), KF
      }
      static FromQuaternionToRef(FF, cF) {
        const IF = FF._x * FF._x,
          KF = FF._y * FF._y,
          sF = FF._z * FF._z,
          AF = FF._x * FF._y,
          uF = FF._z * FF._w,
          iF = FF._z * FF._x,
          bF = FF._y * FF._w,
          oF = FF._y * FF._z,
          rF = FF._x * FF._w;
        return cF._m[0] = 1 - 2 * (KF + sF), cF._m[1] = 2 * (AF + uF), cF._m[2] = 2 * (iF - bF), cF._m[3] = 0, cF._m[4] = 2 * (AF - uF), cF._m[5] = 1 - 2 * (sF + IF), cF._m[6] = 2 * (oF + rF), cF._m[7] = 0, cF._m[8] = 2 * (iF + bF), cF._m[9] = 2 * (oF - rF), cF._m[10] = 1 - 2 * (KF + IF), cF._m[11] = 0, cF._m[12] = 0, cF._m[13] = 0, cF._m[14] = 0, cF._m[15] = 1, cF.markAsUpdated(), cF
      }
    }
    zF._IdentityReadOnly = zF.Identity();
    class BF {}
    BF.vY = (0, sF.c)(11, kF.Zero), BF.Matrix = (0, sF.c)(2, zF.Identity), BF.Quaternion = (0, sF.c)(3, YF.Zero);
    class JF {}
    JF.Vector2 = (0, sF.c)(3, GF.Zero), JF.vY = (0, sF.c)(13, kF.Zero), JF.Vector4 = (0, sF.c)(3, QF.Zero), JF.Quaternion = (0, sF.c)(3, YF.Zero), JF.Matrix = (0, sF.c)(8, zF.Identity);
    const SF = zF.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let VF = !1;

    function tF() {
      VF || (VF = !0, Object.defineProperties(GF.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(kF.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(QF.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(YF.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(zF.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, oF.i)("BABYLON.Vector2", GF), (0, oF.i)("BABYLON.Vector3", kF), (0, oF.i)("BABYLON.Vector4", QF), (0, oF.i)("BABYLON.Matrix", zF))
    }
  },
  40097: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    const KF = "undefined" !== typeof WeakRef;
    class sF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(FF, cF, IF, KF)
      }
      initialize(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = FF, this.skipNextObservers = cF, this.target = IF, this.currentTarget = KF, this
      }
    }
    class AF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = FF, this.mask = cF, this.scope = IF, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(FF)
      }
    }
    class uF {
      static FromPromise(FF, cF) {
        const IF = new uF;
        return FF.then((FF => {
          IF.notifyObservers(FF)
        })).catch((FF => {
          if (!cF) throw FF;
          cF.notifyObservers(FF)
        })), IF
      }
      get observers() {
        return this._observers
      }
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = cF, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sF(0), FF && (this._onObserverAdded = FF)
      }
      add(FF) {
        let cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          IF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!FF) return null;
        const sF = new AF(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        sF.unregisterOnNextCall = IF, cF ? this._observers.unshift(sF) : this._observers.push(sF), this._onObserverAdded && this._onObserverAdded(sF), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(sF, this._lastNotifiedValue);
        const uF = KF ? new WeakRef(this) : {
          deref: () => this
        };
        return sF._remove = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const cF = uF.deref();
          cF && (FF ? cF.remove(sF) : cF._remove(sF))
        }, sF
      }
      addOnce(FF) {
        return this.add(FF, void 0, void 0, void 0, !0)
      }
      remove(FF) {
        if (!FF) return !1;
        FF._remove = null;
        return -1 !== this._observers.indexOf(FF) && (this._deferUnregister(FF), !0)
      }
      removeCallback(FF, cF) {
        for (let IF = 0; IF < this._observers.length; IF++) {
          const KF = this._observers[IF];
          if (!KF._willBeUnregistered && (KF.callback === FF && (!cF || cF === KF.scope))) return this._deferUnregister(KF), !0
        }
        return !1
      }
      _deferUnregister(FF) {
        FF._willBeUnregistered || (this._numObserversMarkedAsDeleted++, FF.unregisterOnNextCall = !1, FF._willBeUnregistered = !0, setTimeout((() => {
          this._remove(FF)
        }), 0))
      }
      _remove(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!FF) return !1;
        const IF = this._observers.indexOf(FF);
        return -1 !== IF && (cF && this._numObserversMarkedAsDeleted--, this._observers.splice(IF, 1), !0)
      }
      makeObserverTopPriority(FF) {
        this._remove(FF, !1), this._observers.unshift(FF)
      }
      makeObserverBottomPriority(FF) {
        this._remove(FF, !1), this._observers.push(FF)
      }
      notifyObservers(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = FF), !this._observers.length) return !0;
        const AF = this._eventState;
        AF.mask = cF, AF.target = IF, AF.currentTarget = KF, AF.skipNextObservers = !1, AF.lastReturnValue = FF, AF.userInfo = sF;
        for (const uF of this._observers)
          if (!uF._willBeUnregistered && (uF.mask & cF && (uF.unregisterOnNextCall && this._deferUnregister(uF), uF.scope ? AF.lastReturnValue = uF.callback.apply(uF.scope, [FF, AF]) : AF.lastReturnValue = uF.callback(FF, AF)), AF.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = cF), FF._willBeUnregistered) return;
        const KF = this._eventState;
        KF.mask = IF, KF.skipNextObservers = !1, FF.unregisterOnNextCall && this._deferUnregister(FF), FF.callback(cF, KF)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const FF = this._observers.pop();
          FF && (FF._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const FF = new uF;
        return FF._observers = this._observers.slice(0), FF
      }
      hasSpecificMask() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const cF of this._observers)
          if (cF.mask & FF || cF.mask === FF) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);