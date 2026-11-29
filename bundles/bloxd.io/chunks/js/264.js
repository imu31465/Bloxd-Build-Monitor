export const id = 264;
export const ids = [264];
export const modules = {
  38574: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(38580);
    class aX {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    aX.Instances = [], aX.OnEnginesDisposedObservable = new fX.d, aX._LastCreatedScene = null, aX.UseFallbackTexture = !0, aX.FallbackTexture = ""
  },
  38570: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      static SetMatrixPrecision(XX) {
        if (fX.MatrixTrackPrecisionChange = !1, XX && !fX.MatrixUse64Bits && fX.MatrixTrackedMatrices)
          for (let RX = 0; RX < fX.MatrixTrackedMatrices.length; ++RX) {
            const XX = fX.MatrixTrackedMatrices[RX],
              CX = XX._m;
            XX._m = new Array(16);
            for (let RX = 0; RX < 16; ++RX) XX._m[RX] = CX[RX]
          }
        fX.MatrixUse64Bits = XX, fX.MatrixCurrentType = fX.MatrixUse64Bits ? Array : Float32Array, fX.MatrixTrackedMatrices = null
      }
    }
    fX.MatrixUse64Bits = !1, fX.MatrixTrackPrecisionChange = !0, fX.MatrixCurrentType = Float32Array, fX.MatrixTrackedMatrices = []
  },
  38586: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      f: () => LX,
      g: () => iX,
      i: () => fX,
      l: () => nX,
      m: () => AX
    });
    class fX {}

    function aX(XX) {
      XX.updateFlag = fX._UpdateFlagSeed++
    }

    function nX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const aX = XX.CaX(),
        nX = RX.CaX(),
        AX = aX[0],
        oX = aX[1],
        iX = aX[2],
        LX = aX[3],
        cX = aX[4],
        dX = aX[5],
        hX = aX[6],
        PX = aX[7],
        GX = aX[8],
        NX = aX[9],
        eX = aX[10],
        bX = aX[11],
        QX = aX[12],
        TX = aX[13],
        uX = aX[14],
        jX = aX[15],
        SX = nX[0],
        zX = nX[1],
        WX = nX[2],
        ZX = nX[3],
        JX = nX[4],
        pX = nX[5],
        BX = nX[6],
        VX = nX[7],
        MX = nX[8],
        UX = nX[9],
        FX = nX[10],
        xX = nX[11],
        yX = nX[12],
        kX = nX[13],
        mX = nX[14],
        vX = nX[15];
      CX[fX] = AX * SX + oX * JX + iX * MX + LX * yX, CX[fX + 1] = AX * zX + oX * pX + iX * UX + LX * kX, CX[fX + 2] = AX * WX + oX * BX + iX * FX + LX * mX, CX[fX + 3] = AX * ZX + oX * VX + iX * xX + LX * vX, CX[fX + 4] = cX * SX + dX * JX + hX * MX + PX * yX, CX[fX + 5] = cX * zX + dX * pX + hX * UX + PX * kX, CX[fX + 6] = cX * WX + dX * BX + hX * FX + PX * mX, CX[fX + 7] = cX * ZX + dX * VX + hX * xX + PX * vX, CX[fX + 8] = GX * SX + NX * JX + eX * MX + bX * yX, CX[fX + 9] = GX * zX + NX * pX + eX * UX + bX * kX, CX[fX + 10] = GX * WX + NX * BX + eX * FX + bX * mX, CX[fX + 11] = GX * ZX + NX * VX + eX * xX + bX * vX, CX[fX + 12] = QX * SX + TX * JX + uX * MX + jX * yX, CX[fX + 13] = QX * zX + TX * pX + uX * UX + jX * kX, CX[fX + 14] = QX * WX + TX * BX + uX * FX + jX * mX, CX[fX + 15] = QX * ZX + TX * VX + uX * xX + jX * vX
    }

    function AX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      nX(XX, RX, CX.CaX(), fX), aX(CX)
    }

    function oX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const fX = XX.CaX();
      RX[CX] = fX[0], RX[CX + 1] = fX[1], RX[CX + 2] = fX[2], RX[CX + 3] = fX[3], RX[CX + 4] = fX[4], RX[CX + 5] = fX[5], RX[CX + 6] = fX[6], RX[CX + 7] = fX[7], RX[CX + 8] = fX[8], RX[CX + 9] = fX[9], RX[CX + 10] = fX[10], RX[CX + 11] = fX[11], RX[CX + 12] = fX[12], RX[CX + 13] = fX[13], RX[CX + 14] = fX[14], RX[CX + 15] = fX[15]
    }

    function iX(XX, RX) {
      const CX = LX(XX, RX.CaX());
      return CX && aX(RX), CX
    }

    function LX(XX, RX) {
      const CX = XX.CaX(),
        fX = CX[0],
        aX = CX[1],
        nX = CX[2],
        AX = CX[3],
        oX = CX[4],
        iX = CX[5],
        LX = CX[6],
        cX = CX[7],
        dX = CX[8],
        hX = CX[9],
        PX = CX[10],
        GX = CX[11],
        NX = CX[12],
        eX = CX[13],
        bX = CX[14],
        QX = CX[15],
        TX = PX * QX - bX * GX,
        uX = hX * QX - eX * GX,
        jX = hX * bX - eX * PX,
        SX = dX * QX - NX * GX,
        zX = dX * bX - PX * NX,
        WX = dX * eX - NX * hX,
        ZX = +(iX * TX - LX * uX + cX * jX),
        JX = -(oX * TX - LX * SX + cX * zX),
        pX = +(oX * uX - iX * SX + cX * WX),
        BX = -(oX * jX - iX * zX + LX * WX),
        VX = fX * ZX + aX * JX + nX * pX + AX * BX;
      if (0 === VX) return !1;
      const MX = 1 / VX,
        UX = LX * QX - bX * cX,
        FX = iX * QX - eX * cX,
        xX = iX * bX - eX * LX,
        yX = oX * QX - NX * cX,
        kX = oX * bX - NX * LX,
        mX = oX * eX - NX * iX,
        vX = LX * GX - PX * cX,
        KX = iX * GX - hX * cX,
        qX = iX * PX - hX * LX,
        lX = oX * GX - dX * cX,
        YX = oX * PX - dX * LX,
        DX = oX * hX - dX * iX,
        IX = -(aX * TX - nX * uX + AX * jX),
        wX = +(fX * TX - nX * SX + AX * zX),
        HX = -(fX * uX - aX * SX + AX * WX),
        sX = +(fX * jX - aX * zX + nX * WX),
        OX = +(aX * UX - nX * FX + AX * xX),
        gX = -(fX * UX - nX * yX + AX * kX),
        EX = +(fX * FX - aX * yX + AX * mX),
        tX = -(fX * xX - aX * kX + nX * mX),
        rX = -(aX * vX - nX * KX + AX * qX),
        XR = +(fX * vX - nX * lX + AX * YX),
        RR = -(fX * KX - aX * lX + AX * DX),
        CR = +(fX * qX - aX * YX + nX * DX);
      return RX[0] = ZX * MX, RX[1] = IX * MX, RX[2] = OX * MX, RX[3] = rX * MX, RX[4] = JX * MX, RX[5] = wX * MX, RX[6] = gX * MX, RX[7] = XR * MX, RX[8] = pX * MX, RX[9] = HX * MX, RX[10] = EX * MX, RX[11] = RR * MX, RX[12] = BX * MX, RX[13] = sX * MX, RX[14] = tX * MX, RX[15] = CR * MX, !0
    }
    fX._UpdateFlagSeed = 0
  },
  38547: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => NX,
      f: () => GX,
      j: () => uX,
      m: () => bX,
      n: () => dX,
      r: () => hX,
      t: () => PX
    });
    var fX = CX(38552),
      aX = CX(38561),
      nX = CX(38570),
      AX = CX(38574),
      oX = CX(38584),
      iX = CX(38586),
      LX = CX(38593);
    const cX = XX => parseInt(XX.toString().replace(/\W/g, ""));
    class dX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = XX, this.y = RX
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let XX = cX(this.x);
        return XX = 397 * XX ^ cX(this.y), XX
      }
      toArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return XX[RX] = this.x, XX[RX + 1] = this.y, this
      }
      Qd(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return dX.FromArrayToRef(XX, RX, this), this
      }
      CaX() {
        return [this.x, this.y]
      }
      YV(XX) {
        return this.x = XX.x, this.y = XX.y, this
      }
      LXX(XX, RX) {
        return this.x = XX, this.y = RX, this
      }
      set(XX, RX) {
        return this.LXX(XX, RX)
      }
      v_(XX) {
        return this.LXX(XX, XX)
      }
      add(XX) {
        return new dX(this.x + XX.x, this.y + XX.y)
      }
      addToRef(XX, RX) {
        return RX.x = this.x + XX.x, RX.y = this.y + XX.y, RX
      }
      addInPlace(XX) {
        return this.x += XX.x, this.y += XX.y, this
      }
      addInPlaceFromFloats(XX, RX) {
        return this.x += XX, this.y += RX, this
      }
      addVector3(XX) {
        return new dX(this.x + XX.x, this.y + XX.y)
      }
      subtract(XX) {
        return new dX(this.x - XX.x, this.y - XX.y)
      }
      subtractToRef(XX, RX) {
        return RX.x = this.x - XX.x, RX.y = this.y - XX.y, RX
      }
      QaX(XX) {
        return this.x -= XX.x, this.y -= XX.y, this
      }
      multiplyInPlace(XX) {
        return this.x *= XX.x, this.y *= XX.y, this
      }
      multiply(XX) {
        return new dX(this.x * XX.x, this.y * XX.y)
      }
      multiplyToRef(XX, RX) {
        return RX.x = this.x * XX.x, RX.y = this.y * XX.y, RX
      }
      multiplyByFloats(XX, RX) {
        return new dX(this.x * XX, this.y * RX)
      }
      divide(XX) {
        return new dX(this.x / XX.x, this.y / XX.y)
      }
      divideToRef(XX, RX) {
        return RX.x = this.x / XX.x, RX.y = this.y / XX.y, RX
      }
      divideInPlace(XX) {
        return this.x = this.x / XX.x, this.y = this.y / XX.y, this
      }
      minimizeInPlace(XX) {
        return this.minimizeInPlaceFromFloats(XX.x, XX.y)
      }
      maximizeInPlace(XX) {
        return this.maximizeInPlaceFromFloats(XX.x, XX.y)
      }
      minimizeInPlaceFromFloats(XX, RX) {
        return this.x = Math.min(XX, this.x), this.y = Math.min(RX, this.y), this
      }
      maximizeInPlaceFromFloats(XX, RX) {
        return this.x = Math.max(XX, this.x), this.y = Math.max(RX, this.y), this
      }
      subtractFromFloats(XX, RX) {
        return new dX(this.x - XX, this.y - RX)
      }
      subtractFromFloatsToRef(XX, RX, CX) {
        return CX.x = this.x - XX, CX.y = this.y - RX, CX
      }
      Ge() {
        return new dX(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(XX) {
        return XX.x = -this.x, XX.y = -this.y, XX
      }
      scaleInPlace(XX) {
        return this.x *= XX, this.y *= XX, this
      }
      scale(XX) {
        return new dX(this.x * XX, this.y * XX)
      }
      scaleToRef(XX, RX) {
        return RX.x = this.x * XX, RX.y = this.y * XX, RX
      }
      scaleAndAddToRef(XX, RX) {
        return RX.x += this.x * XX, RX.y += this.y * XX, RX
      }
      equals(XX) {
        return XX && this.x === XX.x && this.y === XX.y
      }
      equalsWithEpsilon(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.b;
        return XX && (0, oX.WithinEpsilon)(this.x, XX.x, RX) && (0, oX.WithinEpsilon)(this.y, XX.y, RX)
      }
      coX(XX, RX) {
        return this.x === XX && this.y === RX
      }
      floor() {
        return new dX(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(XX) {
        return XX.x = Math.floor(this.x), XX.y = Math.floor(this.y), XX
      }
      fract() {
        return new dX(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(XX) {
        return XX.x = this.x - Math.floor(this.x), XX.y = this.y - Math.floor(this.y), XX
      }
      rotate(XX) {
        return this.rotateToRef(XX, new dX)
      }
      rotateToRef(XX, RX) {
        const CX = Math.cos(XX),
          fX = Math.sin(XX);
        return RX.x = CX * this.x - fX * this.y, RX.y = fX * this.x + CX * this.y, RX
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
      normalizeFromLength(XX) {
        return 0 === XX || 1 === XX ? this : this.scaleInPlace(1 / XX)
      }
      normalizeToNew() {
        const XX = new dX;
        return this.normalizeToRef(XX), XX
      }
      normalizeToRef(XX) {
        const RX = this.length();
        return 0 === RX || 1 === RX ? (XX.x = this.x, XX.y = this.y, XX) : this.scaleToRef(1 / RX, XX)
      }
      clone() {
        return new dX(this.x, this.y)
      }
      dot(XX) {
        return this.x * XX.x + this.y * XX.y
      }
      static Zero() {
        return new dX(0, 0)
      }
      static One() {
        return new dX(1, 1)
      }
      static Random() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new dX((0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX))
      }
      static RandomToRef() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).LXX((0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX))
      }
      static get ZeroReadOnly() {
        return dX._ZeroReadOnly
      }
      static FromArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new dX(XX[RX], XX[RX + 1])
      }
      static FromArrayToRef(XX, RX, CX) {
        return CX.x = XX[RX], CX.y = XX[RX + 1], CX
      }
      static FromFloatsToRef(XX, RX, CX) {
        return CX.LXX(XX, RX), CX
      }
      static CatmullRom(XX, RX, CX, fX, aX) {
        const nX = aX * aX,
          AX = aX * nX,
          oX = .5 * (2 * RX.x + (-XX.x + CX.x) * aX + (2 * XX.x - 5 * RX.x + 4 * CX.x - fX.x) * nX + (-XX.x + 3 * RX.x - 3 * CX.x + fX.x) * AX),
          iX = .5 * (2 * RX.y + (-XX.y + CX.y) * aX + (2 * XX.y - 5 * RX.y + 4 * CX.y - fX.y) * nX + (-XX.y + 3 * RX.y - 3 * CX.y + fX.y) * AX);
        return new dX(oX, iX)
      }
      static ClampToRef(XX, RX, CX, fX) {
        return fX.x = (0, oX.Clamp)(XX.x, RX.x, CX.x), fX.y = (0, oX.Clamp)(XX.y, RX.y, CX.y), fX
      }
      static Clamp(XX, RX, CX) {
        const fX = (0, oX.Clamp)(XX.x, RX.x, CX.x),
          aX = (0, oX.Clamp)(XX.y, RX.y, CX.y);
        return new dX(fX, aX)
      }
      static Hermite(XX, RX, CX, fX, aX) {
        const nX = aX * aX,
          AX = aX * nX,
          oX = 2 * AX - 3 * nX + 1,
          iX = -2 * AX + 3 * nX,
          LX = AX - 2 * nX + aX,
          cX = AX - nX,
          hX = XX.x * oX + CX.x * iX + RX.x * LX + fX.x * cX,
          PX = XX.y * oX + CX.y * iX + RX.y * LX + fX.y * cX;
        return new dX(hX, PX)
      }
      static Hermite1stDerivative(XX, RX, CX, fX, aX) {
        return this.Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, new dX)
      }
      static Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX) {
        const AX = aX * aX;
        return nX.x = 6 * (AX - aX) * XX.x + (3 * AX - 4 * aX + 1) * RX.x + 6 * (-AX + aX) * CX.x + (3 * AX - 2 * aX) * fX.x, nX.y = 6 * (AX - aX) * XX.y + (3 * AX - 4 * aX + 1) * RX.y + 6 * (-AX + aX) * CX.y + (3 * AX - 2 * aX) * fX.y, nX
      }
      static Lerp(XX, RX, CX) {
        return dX.LerpToRef(XX, RX, CX, new dX)
      }
      static LerpToRef(XX, RX, CX, fX) {
        return fX.x = XX.x + (RX.x - XX.x) * CX, fX.y = XX.y + (RX.y - XX.y) * CX, fX
      }
      static Dot(XX, RX) {
        return XX.x * RX.x + XX.y * RX.y
      }
      static Normalize(XX) {
        return dX.NormalizeToRef(XX, new dX)
      }
      static NormalizeToRef(XX, RX) {
        return XX.normalizeToRef(RX), RX
      }
      static Minimize(XX, RX) {
        const CX = XX.x < RX.x ? XX.x : RX.x,
          fX = XX.y < RX.y ? XX.y : RX.y;
        return new dX(CX, fX)
      }
      static Maximize(XX, RX) {
        const CX = XX.x > RX.x ? XX.x : RX.x,
          fX = XX.y > RX.y ? XX.y : RX.y;
        return new dX(CX, fX)
      }
      static Transform(XX, RX) {
        return dX.TransformToRef(XX, RX, new dX)
      }
      static TransformToRef(XX, RX, CX) {
        const fX = RX.m,
          aX = XX.x * fX[0] + XX.y * fX[4] + fX[12],
          nX = XX.x * fX[1] + XX.y * fX[5] + fX[13];
        return CX.x = aX, CX.y = nX, CX
      }
      static PointInTriangle(XX, RX, CX, fX) {
        const aX = .5 * (-CX.y * fX.x + RX.y * (-CX.x + fX.x) + RX.x * (CX.y - fX.y) + CX.x * fX.y),
          nX = aX < 0 ? -1 : 1,
          AX = (RX.y * fX.x - RX.x * fX.y + (fX.y - RX.y) * XX.x + (RX.x - fX.x) * XX.y) * nX,
          oX = (RX.x * CX.y - RX.y * CX.x + (RX.y - CX.y) * XX.x + (CX.x - RX.x) * XX.y) * nX;
        return AX > 0 && oX > 0 && AX + oX < 2 * aX * nX
      }
      static Distance(XX, RX) {
        return Math.sqrt(dX.DistanceSquared(XX, RX))
      }
      static DistanceSquared(XX, RX) {
        const CX = XX.x - RX.x,
          fX = XX.y - RX.y;
        return CX * CX + fX * fX
      }
      static Center(XX, RX) {
        return dX.CenterToRef(XX, RX, new dX)
      }
      static CenterToRef(XX, RX, CX) {
        return CX.LXX((XX.x + RX.x) / 2, (XX.y + RX.y) / 2)
      }
      static DistanceOfPointFromSegment(XX, RX, CX) {
        const fX = dX.DistanceSquared(RX, CX);
        if (0 === fX) return dX.Distance(XX, RX);
        const aX = CX.subtract(RX),
          nX = Math.max(0, Math.min(1, dX.Dot(XX.subtract(RX), aX) / fX)),
          AX = RX.add(aX.multiplyByFloats(nX, nX));
        return dX.Distance(XX, AX)
      }
    }
    dX._V8PerformanceHack = new dX(.5, .5), dX._ZeroReadOnly = dX.Zero();
    class hX {
      get x() {
        return this._x
      }
      set x(XX) {
        this._x = XX, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(XX) {
        this._y = XX, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(XX) {
        this._z = XX, this._isDirty = !0
      }
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = XX, this._y = RX, this._z = CX
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "tG"
      }
      getHashCode() {
        let XX = cX(this._x);
        return XX = 397 * XX ^ cX(this._y), XX = 397 * XX ^ cX(this._z), XX
      }
      CaX() {
        return [this._x, this._y, this._z]
      }
      toArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return XX[RX] = this._x, XX[RX + 1] = this._y, XX[RX + 2] = this._z, this
      }
      Qd(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return hX.FromArrayToRef(XX, RX, this), this
      }
      toQuaternion() {
        return GX.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(XX) {
        return this._x += XX._x, this._y += XX._y, this._z += XX._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(XX, RX, CX) {
        return this._x += XX, this._y += RX, this._z += CX, this._isDirty = !0, this
      }
      add(XX) {
        return new hX(this._x + XX._x, this._y + XX._y, this._z + XX._z)
      }
      addToRef(XX, RX) {
        return RX._x = this._x + XX._x, RX._y = this._y + XX._y, RX._z = this._z + XX._z, RX._isDirty = !0, RX
      }
      QaX(XX) {
        return this._x -= XX._x, this._y -= XX._y, this._z -= XX._z, this._isDirty = !0, this
      }
      subtract(XX) {
        return new hX(this._x - XX._x, this._y - XX._y, this._z - XX._z)
      }
      subtractToRef(XX, RX) {
        return this.subtractFromFloatsToRef(XX._x, XX._y, XX._z, RX)
      }
      subtractFromFloats(XX, RX, CX) {
        return new hX(this._x - XX, this._y - RX, this._z - CX)
      }
      subtractFromFloatsToRef(XX, RX, CX, fX) {
        return fX._x = this._x - XX, fX._y = this._y - RX, fX._z = this._z - CX, fX._isDirty = !0, fX
      }
      Ge() {
        return new hX(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(XX) {
        return XX._x = -1 * this._x, XX._y = -1 * this._y, XX._z = -1 * this._z, XX._isDirty = !0, XX
      }
      scaleInPlace(XX) {
        return this._x *= XX, this._y *= XX, this._z *= XX, this._isDirty = !0, this
      }
      scale(XX) {
        return new hX(this._x * XX, this._y * XX, this._z * XX)
      }
      scaleToRef(XX, RX) {
        return RX._x = this._x * XX, RX._y = this._y * XX, RX._z = this._z * XX, RX._isDirty = !0, RX
      }
      getNormalToRef(XX) {
        const RX = this.length();
        let CX = Math.acos(this._y / RX);
        const fX = Math.atan2(this._z, this._x);
        CX > Math.PI / 2 ? CX -= Math.PI / 2 : CX += Math.PI / 2;
        const aX = RX * Math.sin(CX) * Math.cos(fX),
          nX = RX * Math.cos(CX),
          AX = RX * Math.sin(CX) * Math.sin(fX);
        return XX.set(aX, nX, AX), XX
      }
      applyRotationQuaternionToRef(XX, RX) {
        const CX = this._x,
          fX = this._y,
          aX = this._z,
          nX = XX._x,
          AX = XX._y,
          oX = XX._z,
          iX = XX._w,
          LX = 2 * (AX * aX - oX * fX),
          cX = 2 * (oX * CX - nX * aX),
          dX = 2 * (nX * fX - AX * CX);
        return RX._x = CX + iX * LX + AX * dX - oX * cX, RX._y = fX + iX * cX + oX * LX - nX * dX, RX._z = aX + iX * dX + nX * cX - AX * LX, RX._isDirty = !0, RX
      }
      applyRotationQuaternionInPlace(XX) {
        return this.applyRotationQuaternionToRef(XX, this)
      }
      applyRotationQuaternion(XX) {
        return this.applyRotationQuaternionToRef(XX, new hX)
      }
      scaleAndAddToRef(XX, RX) {
        return RX._x += this._x * XX, RX._y += this._y * XX, RX._z += this._z * XX, RX._isDirty = !0, RX
      }
      projectOnPlane(XX, RX) {
        return this.projectOnPlaneToRef(XX, RX, new hX)
      }
      projectOnPlaneToRef(XX, RX, CX) {
        const fX = XX.normal,
          aX = XX.d,
          nX = eX.tG[0];
        this.subtractToRef(RX, nX), nX.normalize();
        const AX = hX.Dot(nX, fX);
        if (Math.abs(AX) < 1e-10) CX.v_(1 / 0);
        else {
          const XX = -(hX.Dot(RX, fX) + aX) / AX,
            oX = nX.scaleInPlace(XX);
          RX.addToRef(oX, CX)
        }
        return CX
      }
      equals(XX) {
        return XX && this._x === XX._x && this._y === XX._y && this._z === XX._z
      }
      equalsWithEpsilon(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.b;
        return XX && (0, oX.WithinEpsilon)(this._x, XX._x, RX) && (0, oX.WithinEpsilon)(this._y, XX._y, RX) && (0, oX.WithinEpsilon)(this._z, XX._z, RX)
      }
      coX(XX, RX, CX) {
        return this._x === XX && this._y === RX && this._z === CX
      }
      multiplyInPlace(XX) {
        return this._x *= XX._x, this._y *= XX._y, this._z *= XX._z, this._isDirty = !0, this
      }
      multiply(XX) {
        return this.multiplyByFloats(XX._x, XX._y, XX._z)
      }
      multiplyToRef(XX, RX) {
        return RX._x = this._x * XX._x, RX._y = this._y * XX._y, RX._z = this._z * XX._z, RX._isDirty = !0, RX
      }
      multiplyByFloats(XX, RX, CX) {
        return new hX(this._x * XX, this._y * RX, this._z * CX)
      }
      divide(XX) {
        return new hX(this._x / XX._x, this._y / XX._y, this._z / XX._z)
      }
      divideToRef(XX, RX) {
        return RX._x = this._x / XX._x, RX._y = this._y / XX._y, RX._z = this._z / XX._z, RX._isDirty = !0, RX
      }
      divideInPlace(XX) {
        return this._x = this._x / XX._x, this._y = this._y / XX._y, this._z = this._z / XX._z, this._isDirty = !0, this
      }
      minimizeInPlace(XX) {
        return this.minimizeInPlaceFromFloats(XX._x, XX._y, XX._z)
      }
      maximizeInPlace(XX) {
        return this.maximizeInPlaceFromFloats(XX._x, XX._y, XX._z)
      }
      minimizeInPlaceFromFloats(XX, RX, CX) {
        return XX < this._x && (this.x = XX), RX < this._y && (this.y = RX), CX < this._z && (this.z = CX), this
      }
      maximizeInPlaceFromFloats(XX, RX, CX) {
        return XX > this._x && (this.x = XX), RX > this._y && (this.y = RX), CX > this._z && (this.z = CX), this
      }
      isNonUniformWithinEpsilon(XX) {
        const RX = Math.abs(this._x),
          CX = Math.abs(this._y);
        if (!(0, oX.WithinEpsilon)(RX, CX, XX)) return !0;
        const fX = Math.abs(this._z);
        return !(0, oX.WithinEpsilon)(RX, fX, XX) || !(0, oX.WithinEpsilon)(CX, fX, XX)
      }
      get isNonUniform() {
        const XX = Math.abs(this._x);
        if (XX !== Math.abs(this._y)) return !0;
        return XX !== Math.abs(this._z)
      }
      floorToRef(XX) {
        return XX._x = Math.floor(this._x), XX._y = Math.floor(this._y), XX._z = Math.floor(this._z), XX._isDirty = !0, XX
      }
      floor() {
        return new hX(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(XX) {
        return XX._x = this._x - Math.floor(this._x), XX._y = this._y - Math.floor(this._y), XX._z = this._z - Math.floor(this._z), XX._isDirty = !0, XX
      }
      fract() {
        return new hX(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(XX) {
        if ("xyz" === (XX = XX.toLowerCase())) return this;
        const RX = eX.tG[0].YV(this);
        return this.x = RX[XX[0]], this.y = RX[XX[1]], this.z = RX[XX[2]], this
      }
      rotateByQuaternionToRef(XX, RX) {
        return XX.toRotationMatrix(eX.Matrix[0]), hX.TransformCoordinatesToRef(this, eX.Matrix[0], RX), RX
      }
      rotateByQuaternionAroundPointToRef(XX, RX, CX) {
        return this.subtractToRef(RX, eX.tG[0]), eX.tG[0].rotateByQuaternionToRef(XX, eX.tG[0]), RX.addToRef(eX.tG[0], CX), CX
      }
      cross(XX) {
        return hX.CrossToRef(this, XX, new hX)
      }
      normalizeFromLength(XX) {
        return 0 === XX || 1 === XX ? this : this.scaleInPlace(1 / XX)
      }
      normalizeToNew() {
        return this.normalizeToRef(new hX)
      }
      normalizeToRef(XX) {
        const RX = this.length();
        return 0 === RX || 1 === RX ? (XX._x = this._x, XX._y = this._y, XX._z = this._z, XX._isDirty = !0, XX) : this.scaleToRef(1 / RX, XX)
      }
      clone() {
        return new hX(this._x, this._y, this._z)
      }
      YV(XX) {
        return this.LXX(XX._x, XX._y, XX._z)
      }
      LXX(XX, RX, CX) {
        return this._x = XX, this._y = RX, this._z = CX, this._isDirty = !0, this
      }
      set(XX, RX, CX) {
        return this.LXX(XX, RX, CX)
      }
      v_(XX) {
        return this._x = this._y = this._z = XX, this._isDirty = !0, this
      }
      static GetClipFactor(XX, RX, CX, fX) {
        const aX = hX.Dot(XX, CX);
        return (aX - fX) / (aX - hX.Dot(RX, CX))
      }
      static GetAngleBetweenVectors(XX, RX, CX) {
        const fX = XX.normalizeToRef(eX.tG[1]),
          aX = RX.normalizeToRef(eX.tG[2]);
        let nX = hX.Dot(fX, aX);
        nX = (0, oX.Clamp)(nX, -1, 1);
        const AX = Math.acos(nX),
          iX = eX.tG[3];
        return hX.CrossToRef(fX, aX, iX), hX.Dot(iX, CX) > 0 ? isNaN(AX) ? 0 : AX : isNaN(AX) ? -Math.PI : -Math.acos(nX)
      }
      static GetAngleBetweenVectorsOnPlane(XX, RX, CX) {
        eX.tG[0].YV(XX);
        const fX = eX.tG[0];
        eX.tG[1].YV(RX);
        const aX = eX.tG[1];
        eX.tG[2].YV(CX);
        const nX = eX.tG[2],
          AX = eX.tG[3],
          iX = eX.tG[4];
        fX.normalize(), aX.normalize(), nX.normalize(), hX.CrossToRef(nX, fX, AX), hX.CrossToRef(AX, nX, iX);
        const LX = Math.atan2(hX.Dot(aX, AX), hX.Dot(aX, iX));
        return (0, oX.NormalizeRadians)(LX)
      }
      static PitchYawRollToMoveBetweenPointsToRef(XX, RX, CX) {
        const fX = bX.tG[0];
        return RX.subtractToRef(XX, fX), CX._y = Math.atan2(fX.x, fX.z) || 0, CX._x = Math.atan2(Math.sqrt(fX.x ** 2 + fX.z ** 2), fX.y) || 0, CX._z = 0, CX._isDirty = !0, CX
      }
      static PitchYawRollToMoveBetweenPoints(XX, RX) {
        const CX = hX.Zero();
        return hX.PitchYawRollToMoveBetweenPointsToRef(XX, RX, CX)
      }
      static SlerpToRef(XX, RX, CX, aX) {
        CX = (0, oX.Clamp)(CX, 0, 1);
        const nX = eX.tG[0],
          AX = eX.tG[1];
        nX.YV(XX);
        const iX = nX.length();
        nX.normalizeFromLength(iX), AX.YV(RX);
        const LX = AX.length();
        AX.normalizeFromLength(LX);
        const cX = hX.Dot(nX, AX);
        let dX, PX;
        if (cX < 1 - fX.b) {
          const XX = Math.acos(cX),
            RX = 1 / Math.sin(XX);
          dX = Math.sin((1 - CX) * XX) * RX, PX = Math.sin(CX * XX) * RX
        } else dX = 1 - CX, PX = CX;
        return nX.scaleInPlace(dX), AX.scaleInPlace(PX), aX.YV(nX).addInPlace(AX), aX.scaleInPlace((0, oX.Lerp)(iX, LX, CX)), aX
      }
      static SmoothToRef(XX, RX, CX, fX, aX) {
        return hX.SlerpToRef(XX, RX, 0 === fX ? 1 : CX / fX, aX), aX
      }
      static FromArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new hX(XX[RX], XX[RX + 1], XX[RX + 2])
      }
      static FromFloatArray(XX, RX) {
        return hX.FromArray(XX, RX)
      }
      static FromArrayToRef(XX, RX, CX) {
        return CX._x = XX[RX], CX._y = XX[RX + 1], CX._z = XX[RX + 2], CX._isDirty = !0, CX
      }
      static FromFloatArrayToRef(XX, RX, CX) {
        return hX.FromArrayToRef(XX, RX, CX)
      }
      static FromFloatsToRef(XX, RX, CX, fX) {
        return fX.LXX(XX, RX, CX), fX
      }
      static Zero() {
        return new hX(0, 0, 0)
      }
      static One() {
        return new hX(1, 1, 1)
      }
      static Up() {
        return new hX(0, 1, 0)
      }
      static get UpReadOnly() {
        return hX._UpReadOnly
      }
      static get DownReadOnly() {
        return hX._DownReadOnly
      }
      static get RightReadOnly() {
        return hX._RightReadOnly
      }
      static get LeftReadOnly() {
        return hX._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return hX._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return hX._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return hX._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return hX._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return hX._ZeroReadOnly
      }
      static get OneReadOnly() {
        return hX._OneReadOnly
      }
      static Down() {
        return new hX(0, -1, 0)
      }
      static Forward() {
        return new hX(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new hX(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new hX(1, 0, 0)
      }
      static Left() {
        return new hX(-1, 0, 0)
      }
      static Random() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new hX((0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX))
      }
      static RandomToRef() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).LXX((0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX))
      }
      static TransformCoordinates(XX, RX) {
        const CX = hX.Zero();
        return hX.TransformCoordinatesToRef(XX, RX, CX), CX
      }
      static TransformCoordinatesToRef(XX, RX, CX) {
        return hX.TransformCoordinatesFromFloatsToRef(XX._x, XX._y, XX._z, RX, CX), CX
      }
      static TransformCoordinatesFromFloatsToRef(XX, RX, CX, fX, aX) {
        const nX = fX.m,
          AX = XX * nX[0] + RX * nX[4] + CX * nX[8] + nX[12],
          oX = XX * nX[1] + RX * nX[5] + CX * nX[9] + nX[13],
          iX = XX * nX[2] + RX * nX[6] + CX * nX[10] + nX[14],
          LX = 1 / (XX * nX[3] + RX * nX[7] + CX * nX[11] + nX[15]);
        return aX._x = AX * LX, aX._y = oX * LX, aX._z = iX * LX, aX._isDirty = !0, aX
      }
      static TransformNormal(XX, RX) {
        const CX = hX.Zero();
        return hX.TransformNormalToRef(XX, RX, CX), CX
      }
      static TransformNormalToRef(XX, RX, CX) {
        return this.TransformNormalFromFloatsToRef(XX._x, XX._y, XX._z, RX, CX), CX
      }
      static TransformNormalFromFloatsToRef(XX, RX, CX, fX, aX) {
        const nX = fX.m;
        return aX._x = XX * nX[0] + RX * nX[4] + CX * nX[8], aX._y = XX * nX[1] + RX * nX[5] + CX * nX[9], aX._z = XX * nX[2] + RX * nX[6] + CX * nX[10], aX._isDirty = !0, aX
      }
      static CatmullRom(XX, RX, CX, fX, aX) {
        const nX = aX * aX,
          AX = aX * nX,
          oX = .5 * (2 * RX._x + (-XX._x + CX._x) * aX + (2 * XX._x - 5 * RX._x + 4 * CX._x - fX._x) * nX + (-XX._x + 3 * RX._x - 3 * CX._x + fX._x) * AX),
          iX = .5 * (2 * RX._y + (-XX._y + CX._y) * aX + (2 * XX._y - 5 * RX._y + 4 * CX._y - fX._y) * nX + (-XX._y + 3 * RX._y - 3 * CX._y + fX._y) * AX),
          LX = .5 * (2 * RX._z + (-XX._z + CX._z) * aX + (2 * XX._z - 5 * RX._z + 4 * CX._z - fX._z) * nX + (-XX._z + 3 * RX._z - 3 * CX._z + fX._z) * AX);
        return new hX(oX, iX, LX)
      }
      static Clamp(XX, RX, CX) {
        const fX = new hX;
        return hX.ClampToRef(XX, RX, CX, fX), fX
      }
      static ClampToRef(XX, RX, CX, fX) {
        let aX = XX._x;
        aX = aX > CX._x ? CX._x : aX, aX = aX < RX._x ? RX._x : aX;
        let nX = XX._y;
        nX = nX > CX._y ? CX._y : nX, nX = nX < RX._y ? RX._y : nX;
        let AX = XX._z;
        return AX = AX > CX._z ? CX._z : AX, AX = AX < RX._z ? RX._z : AX, fX.LXX(aX, nX, AX), fX
      }
      static CheckExtends(XX, RX, CX) {
        RX.minimizeInPlace(XX), CX.maximizeInPlace(XX)
      }
      static Hermite(XX, RX, CX, fX, aX) {
        const nX = aX * aX,
          AX = aX * nX,
          oX = 2 * AX - 3 * nX + 1,
          iX = -2 * AX + 3 * nX,
          LX = AX - 2 * nX + aX,
          cX = AX - nX,
          dX = XX._x * oX + CX._x * iX + RX._x * LX + fX._x * cX,
          PX = XX._y * oX + CX._y * iX + RX._y * LX + fX._y * cX,
          GX = XX._z * oX + CX._z * iX + RX._z * LX + fX._z * cX;
        return new hX(dX, PX, GX)
      }
      static Hermite1stDerivative(XX, RX, CX, fX, aX) {
        const nX = new hX;
        return this.Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX), nX
      }
      static Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX) {
        const AX = aX * aX;
        return nX._x = 6 * (AX - aX) * XX._x + (3 * AX - 4 * aX + 1) * RX._x + 6 * (-AX + aX) * CX._x + (3 * AX - 2 * aX) * fX._x, nX._y = 6 * (AX - aX) * XX._y + (3 * AX - 4 * aX + 1) * RX._y + 6 * (-AX + aX) * CX._y + (3 * AX - 2 * aX) * fX._y, nX._z = 6 * (AX - aX) * XX._z + (3 * AX - 4 * aX + 1) * RX._z + 6 * (-AX + aX) * CX._z + (3 * AX - 2 * aX) * fX._z, nX._isDirty = !0, nX
      }
      static Lerp(XX, RX, CX) {
        const fX = new hX(0, 0, 0);
        return hX.LerpToRef(XX, RX, CX, fX), fX
      }
      static LerpToRef(XX, RX, CX, fX) {
        return fX._x = XX._x + (RX._x - XX._x) * CX, fX._y = XX._y + (RX._y - XX._y) * CX, fX._z = XX._z + (RX._z - XX._z) * CX, fX._isDirty = !0, fX
      }
      static Dot(XX, RX) {
        return XX._x * RX._x + XX._y * RX._y + XX._z * RX._z
      }
      dot(XX) {
        return this._x * XX._x + this._y * XX._y + this._z * XX._z
      }
      static Cross(XX, RX) {
        const CX = new hX;
        return hX.CrossToRef(XX, RX, CX), CX
      }
      static CrossToRef(XX, RX, CX) {
        const fX = XX._y * RX._z - XX._z * RX._y,
          aX = XX._z * RX._x - XX._x * RX._z,
          nX = XX._x * RX._y - XX._y * RX._x;
        return CX.LXX(fX, aX, nX), CX
      }
      static Normalize(XX) {
        const RX = hX.Zero();
        return hX.NormalizeToRef(XX, RX), RX
      }
      static NormalizeToRef(XX, RX) {
        return XX.normalizeToRef(RX), RX
      }
      static Project(XX, RX, CX, fX) {
        const aX = new hX;
        return hX.ProjectToRef(XX, RX, CX, fX, aX), aX
      }
      static ProjectToRef(XX, RX, CX, fX, aX) {
        const nX = fX.width,
          oX = fX.height,
          iX = fX.x,
          LX = fX.y,
          cX = eX.Matrix[1],
          dX = AX.b.LastCreatedEngine?.isNDCHalfZRange,
          PX = dX ? 1 : .5,
          GX = dX ? 0 : .5;
        NX.FromValuesToRef(nX / 2, 0, 0, 0, 0, -oX / 2, 0, 0, 0, 0, PX, 0, iX + nX / 2, oX / 2 + LX, GX, 1, cX);
        const bX = eX.Matrix[0];
        return RX.multiplyToRef(CX, bX), bX.multiplyToRef(cX, bX), hX.TransformCoordinatesToRef(XX, bX, aX), aX
      }
      static Reflect(XX, RX) {
        return this.ReflectToRef(XX, RX, new hX)
      }
      static ReflectToRef(XX, RX, CX) {
        const fX = bX.tG[0];
        return fX.YV(RX).scaleInPlace(2 * hX.Dot(XX, RX)), CX.YV(XX).QaX(fX)
      }
      static UnprojectFromTransform(XX, RX, CX, fX, aX) {
        return this.Unproject(XX, RX, CX, fX, aX, NX.IdentityReadOnly)
      }
      static Unproject(XX, RX, CX, fX, aX, nX) {
        const AX = new hX;
        return hX.UnprojectToRef(XX, RX, CX, fX, aX, nX, AX), AX
      }
      static UnprojectToRef(XX, RX, CX, fX, aX, nX, AX) {
        return hX.UnprojectFloatsToRef(XX._x, XX._y, XX._z, RX, CX, fX, aX, nX, AX), AX
      }
      static UnprojectFloatsToRef(XX, RX, CX, fX, aX, nX, oX, iX, LX) {
        const cX = eX.Matrix[0];
        nX.multiplyToRef(oX, cX), cX.multiplyToRef(iX, cX), cX.invert();
        const dX = eX.tG[0];
        return dX.x = XX / fX * 2 - 1, dX.y = -(RX / aX * 2 - 1), AX.b.LastCreatedEngine?.isNDCHalfZRange ? dX.z = CX : dX.z = 2 * CX - 1, hX.TransformCoordinatesToRef(dX, cX, LX), LX
      }
      static Minimize(XX, RX) {
        const CX = new hX;
        return CX.YV(XX), CX.minimizeInPlace(RX), CX
      }
      static Maximize(XX, RX) {
        const CX = new hX;
        return CX.YV(XX), CX.maximizeInPlace(RX), CX
      }
      static Distance(XX, RX) {
        return Math.sqrt(hX.DistanceSquared(XX, RX))
      }
      static DistanceSquared(XX, RX) {
        const CX = XX._x - RX._x,
          fX = XX._y - RX._y,
          aX = XX._z - RX._z;
        return CX * CX + fX * fX + aX * aX
      }
      static ProjectOnTriangleToRef(XX, RX, CX, aX, nX) {
        const AX = eX.tG[0],
          iX = eX.tG[1],
          LX = eX.tG[2],
          cX = eX.tG[3],
          dX = eX.tG[4];
        CX.subtractToRef(RX, AX), aX.subtractToRef(RX, iX), aX.subtractToRef(CX, LX);
        const PX = AX.length(),
          GX = iX.length(),
          NX = LX.length();
        if (PX < fX.b || GX < fX.b || NX < fX.b) return nX.YV(RX), hX.Distance(XX, RX);
        XX.subtractToRef(RX, dX), hX.CrossToRef(AX, iX, cX);
        const bX = cX.length();
        if (bX < fX.b) return nX.YV(RX), hX.Distance(XX, RX);
        cX.normalizeFromLength(bX);
        let QX = dX.length();
        if (QX < fX.b) return nX.YV(RX), 0;
        dX.normalizeFromLength(QX);
        const TX = hX.Dot(cX, dX),
          uX = eX.tG[5],
          jX = eX.tG[6];
        uX.YV(cX).scaleInPlace(-QX * TX), jX.YV(XX).addInPlace(uX);
        const SX = eX.tG[4],
          zX = eX.tG[5],
          WX = eX.tG[7],
          ZX = eX.tG[8];
        SX.YV(AX).scaleInPlace(1 / PX), ZX.YV(iX).scaleInPlace(1 / GX), SX.addInPlace(ZX).scaleInPlace(-1), zX.YV(AX).scaleInPlace(-1 / PX), ZX.YV(LX).scaleInPlace(1 / NX), zX.addInPlace(ZX).scaleInPlace(-1), WX.YV(LX).scaleInPlace(-1 / NX), ZX.YV(iX).scaleInPlace(-1 / GX), WX.addInPlace(ZX).scaleInPlace(-1);
        const JX = eX.tG[9];
        let pX;
        JX.YV(jX).QaX(RX), hX.CrossToRef(SX, JX, ZX), pX = hX.Dot(ZX, cX);
        const BX = pX;
        JX.YV(jX).QaX(CX), hX.CrossToRef(zX, JX, ZX), pX = hX.Dot(ZX, cX);
        const VX = pX;
        JX.YV(jX).QaX(aX), hX.CrossToRef(WX, JX, ZX), pX = hX.Dot(ZX, cX);
        const MX = pX,
          UX = eX.tG[10];
        let FX, xX;
        BX > 0 && VX < 0 ? (UX.YV(AX), FX = RX, xX = CX) : VX > 0 && MX < 0 ? (UX.YV(LX), FX = CX, xX = aX) : (UX.YV(iX).scaleInPlace(-1), FX = aX, xX = RX);
        const yX = eX.tG[9],
          kX = eX.tG[4];
        FX.subtractToRef(jX, ZX), xX.subtractToRef(jX, yX), hX.CrossToRef(ZX, yX, kX);
        if (!(hX.Dot(kX, cX) < 0)) return nX.YV(jX), Math.abs(QX * TX);
        const mX = eX.tG[5];
        hX.CrossToRef(UX, kX, mX), mX.normalize();
        const vX = eX.tG[9];
        vX.YV(FX).QaX(jX);
        const KX = vX.length();
        if (KX < fX.b) return nX.YV(FX), hX.Distance(XX, FX);
        vX.normalizeFromLength(KX);
        const qX = hX.Dot(mX, vX),
          lX = eX.tG[7];
        lX.YV(jX).addInPlace(mX.scaleInPlace(KX * qX)), ZX.YV(lX).QaX(FX), QX = UX.length(), UX.normalizeFromLength(QX);
        let YX = hX.Dot(ZX, UX) / Math.max(QX, fX.b);
        return YX = (0, oX.Clamp)(YX, 0, 1), lX.YV(FX).addInPlace(UX.scaleInPlace(YX * QX)), nX.YV(lX), hX.Distance(XX, lX)
      }
      static Center(XX, RX) {
        return hX.CenterToRef(XX, RX, hX.Zero())
      }
      static CenterToRef(XX, RX, CX) {
        return CX.LXX((XX._x + RX._x) / 2, (XX._y + RX._y) / 2, (XX._z + RX._z) / 2)
      }
      static RotationFromAxis(XX, RX, CX) {
        const fX = new hX;
        return hX.RotationFromAxisToRef(XX, RX, CX, fX), fX
      }
      static RotationFromAxisToRef(XX, RX, CX, fX) {
        const aX = eX.Quaternion[0];
        return GX.RotationQuaternionFromAxisToRef(XX, RX, CX, aX), aX.toEulerAnglesToRef(fX), fX
      }
    }
    hX._V8PerformanceHack = new hX(.5, .5, .5), hX._UpReadOnly = hX.Up(), hX._DownReadOnly = hX.Down(), hX._LeftHandedForwardReadOnly = hX.Forward(!1), hX._RightHandedForwardReadOnly = hX.Forward(!0), hX._LeftHandedBackwardReadOnly = hX.Backward(!1), hX._RightHandedBackwardReadOnly = hX.Backward(!0), hX._RightReadOnly = hX.Right(), hX._LeftReadOnly = hX.Left(), hX._ZeroReadOnly = hX.Zero(), hX._OneReadOnly = hX.One();
    class PX {
      get x() {
        return this._x
      }
      set x(XX) {
        this._x = XX, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(XX) {
        this._y = XX, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(XX) {
        this._z = XX, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(XX) {
        this._w = XX, this._isDirty = !0
      }
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = XX, this._y = RX, this._z = CX, this._w = fX
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let XX = cX(this._x);
        return XX = 397 * XX ^ cX(this._y), XX = 397 * XX ^ cX(this._z), XX = 397 * XX ^ cX(this._w), XX
      }
      CaX() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(XX, RX) {
        return void 0 === RX && (RX = 0), XX[RX] = this._x, XX[RX + 1] = this._y, XX[RX + 2] = this._z, XX[RX + 3] = this._w, this
      }
      Qd(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return PX.FromArrayToRef(XX, RX, this), this
      }
      addInPlace(XX) {
        return this.x += XX._x, this.y += XX._y, this.z += XX._z, this.w += XX._w, this
      }
      addInPlaceFromFloats(XX, RX, CX, fX) {
        return this.x += XX, this.y += RX, this.z += CX, this.w += fX, this
      }
      add(XX) {
        return new PX(this._x + XX.x, this._y + XX.y, this._z + XX.z, this._w + XX.w)
      }
      addToRef(XX, RX) {
        return RX.x = this._x + XX.x, RX.y = this._y + XX.y, RX.z = this._z + XX.z, RX.w = this._w + XX.w, RX
      }
      QaX(XX) {
        return this.x -= XX.x, this.y -= XX.y, this.z -= XX.z, this.w -= XX.w, this
      }
      subtract(XX) {
        return new PX(this._x - XX.x, this._y - XX.y, this._z - XX.z, this._w - XX.w)
      }
      subtractToRef(XX, RX) {
        return RX.x = this._x - XX.x, RX.y = this._y - XX.y, RX.z = this._z - XX.z, RX.w = this._w - XX.w, RX
      }
      subtractFromFloats(XX, RX, CX, fX) {
        return new PX(this._x - XX, this._y - RX, this._z - CX, this._w - fX)
      }
      subtractFromFloatsToRef(XX, RX, CX, fX, aX) {
        return aX.x = this._x - XX, aX.y = this._y - RX, aX.z = this._z - CX, aX.w = this._w - fX, aX
      }
      Ge() {
        return new PX(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(XX) {
        return XX.x = -this._x, XX.y = -this._y, XX.z = -this._z, XX.w = -this._w, XX
      }
      scaleInPlace(XX) {
        return this.x *= XX, this.y *= XX, this.z *= XX, this.w *= XX, this
      }
      scale(XX) {
        return new PX(this._x * XX, this._y * XX, this._z * XX, this._w * XX)
      }
      scaleToRef(XX, RX) {
        return RX.x = this._x * XX, RX.y = this._y * XX, RX.z = this._z * XX, RX.w = this._w * XX, RX
      }
      scaleAndAddToRef(XX, RX) {
        return RX.x += this._x * XX, RX.y += this._y * XX, RX.z += this._z * XX, RX.w += this._w * XX, RX
      }
      equals(XX) {
        return XX && this._x === XX.x && this._y === XX.y && this._z === XX.z && this._w === XX.w
      }
      equalsWithEpsilon(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.b;
        return XX && (0, oX.WithinEpsilon)(this._x, XX.x, RX) && (0, oX.WithinEpsilon)(this._y, XX.y, RX) && (0, oX.WithinEpsilon)(this._z, XX.z, RX) && (0, oX.WithinEpsilon)(this._w, XX.w, RX)
      }
      coX(XX, RX, CX, fX) {
        return this._x === XX && this._y === RX && this._z === CX && this._w === fX
      }
      multiplyInPlace(XX) {
        return this.x *= XX.x, this.y *= XX.y, this.z *= XX.z, this.w *= XX.w, this
      }
      multiply(XX) {
        return new PX(this._x * XX.x, this._y * XX.y, this._z * XX.z, this._w * XX.w)
      }
      multiplyToRef(XX, RX) {
        return RX.x = this._x * XX.x, RX.y = this._y * XX.y, RX.z = this._z * XX.z, RX.w = this._w * XX.w, RX
      }
      multiplyByFloats(XX, RX, CX, fX) {
        return new PX(this._x * XX, this._y * RX, this._z * CX, this._w * fX)
      }
      divide(XX) {
        return new PX(this._x / XX.x, this._y / XX.y, this._z / XX.z, this._w / XX.w)
      }
      divideToRef(XX, RX) {
        return RX.x = this._x / XX.x, RX.y = this._y / XX.y, RX.z = this._z / XX.z, RX.w = this._w / XX.w, RX
      }
      divideInPlace(XX) {
        return this.divideToRef(XX, this)
      }
      minimizeInPlace(XX) {
        return XX.x < this._x && (this.x = XX.x), XX.y < this._y && (this.y = XX.y), XX.z < this._z && (this.z = XX.z), XX.w < this._w && (this.w = XX.w), this
      }
      maximizeInPlace(XX) {
        return XX.x > this._x && (this.x = XX.x), XX.y > this._y && (this.y = XX.y), XX.z > this._z && (this.z = XX.z), XX.w > this._w && (this.w = XX.w), this
      }
      minimizeInPlaceFromFloats(XX, RX, CX, fX) {
        return this.x = Math.min(XX, this._x), this.y = Math.min(RX, this._y), this.z = Math.min(CX, this._z), this.w = Math.min(fX, this._w), this
      }
      maximizeInPlaceFromFloats(XX, RX, CX, fX) {
        return this.x = Math.max(XX, this._x), this.y = Math.max(RX, this._y), this.z = Math.max(CX, this._z), this.w = Math.max(fX, this._w), this
      }
      floorToRef(XX) {
        return XX.x = Math.floor(this._x), XX.y = Math.floor(this._y), XX.z = Math.floor(this._z), XX.w = Math.floor(this._w), XX
      }
      floor() {
        return new PX(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(XX) {
        return XX.x = this._x - Math.floor(this._x), XX.y = this._y - Math.floor(this._y), XX.z = this._z - Math.floor(this._z), XX.w = this._w - Math.floor(this._w), XX
      }
      fract() {
        return new PX(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(XX) {
        return 0 === XX || 1 === XX ? this : this.scaleInPlace(1 / XX)
      }
      normalizeToNew() {
        return this.normalizeToRef(new PX)
      }
      normalizeToRef(XX) {
        const RX = this.length();
        return 0 === RX || 1 === RX ? (XX.x = this._x, XX.y = this._y, XX.z = this._z, XX.w = this._w, XX) : this.scaleToRef(1 / RX, XX)
      }
      toVector3() {
        return new hX(this._x, this._y, this._z)
      }
      clone() {
        return new PX(this._x, this._y, this._z, this._w)
      }
      YV(XX) {
        return this.x = XX.x, this.y = XX.y, this.z = XX.z, this.w = XX.w, this
      }
      LXX(XX, RX, CX, fX) {
        return this.x = XX, this.y = RX, this.z = CX, this.w = fX, this
      }
      set(XX, RX, CX, fX) {
        return this.LXX(XX, RX, CX, fX)
      }
      v_(XX) {
        return this.x = this.y = this.z = this.w = XX, this
      }
      dot(XX) {
        return this._x * XX.x + this._y * XX.y + this._z * XX.z + this._w * XX.w
      }
      static FromArray(XX, RX) {
        return RX || (RX = 0), new PX(XX[RX], XX[RX + 1], XX[RX + 2], XX[RX + 3])
      }
      static FromArrayToRef(XX, RX, CX) {
        return CX.x = XX[RX], CX.y = XX[RX + 1], CX.z = XX[RX + 2], CX.w = XX[RX + 3], CX
      }
      static FromFloatArrayToRef(XX, RX, CX) {
        return PX.FromArrayToRef(XX, RX, CX), CX
      }
      static FromFloatsToRef(XX, RX, CX, fX, aX) {
        return aX.x = XX, aX.y = RX, aX.z = CX, aX.w = fX, aX
      }
      static Zero() {
        return new PX(0, 0, 0, 0)
      }
      static One() {
        return new PX(1, 1, 1, 1)
      }
      static Random() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new PX((0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX))
      }
      static RandomToRef() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        return CX.x = (0, oX.RandomRange)(XX, RX), CX.y = (0, oX.RandomRange)(XX, RX), CX.z = (0, oX.RandomRange)(XX, RX), CX.w = (0, oX.RandomRange)(XX, RX), CX
      }
      static Clamp(XX, RX, CX) {
        return PX.ClampToRef(XX, RX, CX, new PX)
      }
      static ClampToRef(XX, RX, CX, fX) {
        return fX.x = (0, oX.Clamp)(XX.x, RX.x, CX.x), fX.y = (0, oX.Clamp)(XX.y, RX.y, CX.y), fX.z = (0, oX.Clamp)(XX.z, RX.z, CX.z), fX.w = (0, oX.Clamp)(XX.w, RX.w, CX.w), fX
      }
      static CheckExtends(XX, RX, CX) {
        RX.minimizeInPlace(XX), CX.maximizeInPlace(XX)
      }
      static get ZeroReadOnly() {
        return PX._ZeroReadOnly
      }
      static Normalize(XX) {
        return PX.NormalizeToRef(XX, new PX)
      }
      static NormalizeToRef(XX, RX) {
        return XX.normalizeToRef(RX), RX
      }
      static Minimize(XX, RX) {
        const CX = new PX;
        return CX.YV(XX), CX.minimizeInPlace(RX), CX
      }
      static Maximize(XX, RX) {
        const CX = new PX;
        return CX.YV(XX), CX.maximizeInPlace(RX), CX
      }
      static Distance(XX, RX) {
        return Math.sqrt(PX.DistanceSquared(XX, RX))
      }
      static DistanceSquared(XX, RX) {
        const CX = XX.x - RX.x,
          fX = XX.y - RX.y,
          aX = XX.z - RX.z,
          nX = XX.w - RX.w;
        return CX * CX + fX * fX + aX * aX + nX * nX
      }
      static Center(XX, RX) {
        return PX.CenterToRef(XX, RX, new PX)
      }
      static CenterToRef(XX, RX, CX) {
        return CX.x = (XX.x + RX.x) / 2, CX.y = (XX.y + RX.y) / 2, CX.z = (XX.z + RX.z) / 2, CX.w = (XX.w + RX.w) / 2, CX
      }
      static TransformCoordinates(XX, RX) {
        return PX.TransformCoordinatesToRef(XX, RX, new PX)
      }
      static TransformCoordinatesToRef(XX, RX, CX) {
        return PX.TransformCoordinatesFromFloatsToRef(XX._x, XX._y, XX._z, RX, CX), CX
      }
      static TransformCoordinatesFromFloatsToRef(XX, RX, CX, fX, aX) {
        const nX = fX.m,
          AX = XX * nX[0] + RX * nX[4] + CX * nX[8] + nX[12],
          oX = XX * nX[1] + RX * nX[5] + CX * nX[9] + nX[13],
          iX = XX * nX[2] + RX * nX[6] + CX * nX[10] + nX[14],
          LX = XX * nX[3] + RX * nX[7] + CX * nX[11] + nX[15];
        return aX.x = AX, aX.y = oX, aX.z = iX, aX.w = LX, aX
      }
      static TransformNormal(XX, RX) {
        return PX.TransformNormalToRef(XX, RX, new PX)
      }
      static TransformNormalToRef(XX, RX, CX) {
        const fX = RX.m,
          aX = XX.x * fX[0] + XX.y * fX[4] + XX.z * fX[8],
          nX = XX.x * fX[1] + XX.y * fX[5] + XX.z * fX[9],
          AX = XX.x * fX[2] + XX.y * fX[6] + XX.z * fX[10];
        return CX.x = aX, CX.y = nX, CX.z = AX, CX.w = XX.w, CX
      }
      static TransformNormalFromFloatsToRef(XX, RX, CX, fX, aX, nX) {
        const AX = aX.m;
        return nX.x = XX * AX[0] + RX * AX[4] + CX * AX[8], nX.y = XX * AX[1] + RX * AX[5] + CX * AX[9], nX.z = XX * AX[2] + RX * AX[6] + CX * AX[10], nX.w = fX, nX
      }
      static FromVector3(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new PX(XX._x, XX._y, XX._z, RX)
      }
      static Dot(XX, RX) {
        return XX.x * RX.x + XX.y * RX.y + XX.z * RX.z + XX.w * RX.w
      }
    }
    PX._V8PerformanceHack = new PX(.5, .5, .5, .5), PX._ZeroReadOnly = PX.Zero();
    class GX {
      get x() {
        return this._x
      }
      set x(XX) {
        this._x = XX, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(XX) {
        this._y = XX, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(XX) {
        this._z = XX, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(XX) {
        this._w = XX, this._isDirty = !0
      }
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = XX, this._y = RX, this._z = CX, this._w = fX
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let XX = cX(this._x);
        return XX = 397 * XX ^ cX(this._y), XX = 397 * XX ^ cX(this._z), XX = 397 * XX ^ cX(this._w), XX
      }
      CaX() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return XX[RX] = this._x, XX[RX + 1] = this._y, XX[RX + 2] = this._z, XX[RX + 3] = this._w, this
      }
      Qd(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return GX.FromArrayToRef(XX, RX, this)
      }
      equals(XX) {
        return XX && this._x === XX._x && this._y === XX._y && this._z === XX._z && this._w === XX._w
      }
      equalsWithEpsilon(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.b;
        return XX && (0, oX.WithinEpsilon)(this._x, XX._x, RX) && (0, oX.WithinEpsilon)(this._y, XX._y, RX) && (0, oX.WithinEpsilon)(this._z, XX._z, RX) && (0, oX.WithinEpsilon)(this._w, XX._w, RX)
      }
      isApprox(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fX.b;
        return XX && ((0, oX.WithinEpsilon)(this._x, XX._x, RX) && (0, oX.WithinEpsilon)(this._y, XX._y, RX) && (0, oX.WithinEpsilon)(this._z, XX._z, RX) && (0, oX.WithinEpsilon)(this._w, XX._w, RX) || (0, oX.WithinEpsilon)(this._x, -XX._x, RX) && (0, oX.WithinEpsilon)(this._y, -XX._y, RX) && (0, oX.WithinEpsilon)(this._z, -XX._z, RX) && (0, oX.WithinEpsilon)(this._w, -XX._w, RX))
      }
      clone() {
        return new GX(this._x, this._y, this._z, this._w)
      }
      YV(XX) {
        return this._x = XX._x, this._y = XX._y, this._z = XX._z, this._w = XX._w, this._isDirty = !0, this
      }
      LXX(XX, RX, CX, fX) {
        return this._x = XX, this._y = RX, this._z = CX, this._w = fX, this._isDirty = !0, this
      }
      set(XX, RX, CX, fX) {
        return this.LXX(XX, RX, CX, fX)
      }
      v_(XX) {
        return this.LXX(XX, XX, XX, XX)
      }
      add(XX) {
        return new GX(this._x + XX._x, this._y + XX._y, this._z + XX._z, this._w + XX._w)
      }
      addInPlace(XX) {
        return this._x += XX._x, this._y += XX._y, this._z += XX._z, this._w += XX._w, this._isDirty = !0, this
      }
      addToRef(XX, RX) {
        return RX._x = this._x + XX._x, RX._y = this._y + XX._y, RX._z = this._z + XX._z, RX._w = this._w + XX._w, RX._isDirty = !0, RX
      }
      addInPlaceFromFloats(XX, RX, CX, fX) {
        return this._x += XX, this._y += RX, this._z += CX, this._w += fX, this._isDirty = !0, this
      }
      subtractToRef(XX, RX) {
        return RX._x = this._x - XX._x, RX._y = this._y - XX._y, RX._z = this._z - XX._z, RX._w = this._w - XX._w, RX._isDirty = !0, RX
      }
      subtractFromFloats(XX, RX, CX, fX) {
        return this.subtractFromFloatsToRef(XX, RX, CX, fX, new GX)
      }
      subtractFromFloatsToRef(XX, RX, CX, fX, aX) {
        return aX._x = this._x - XX, aX._y = this._y - RX, aX._z = this._z - CX, aX._w = this._w - fX, aX._isDirty = !0, aX
      }
      subtract(XX) {
        return new GX(this._x - XX._x, this._y - XX._y, this._z - XX._z, this._w - XX._w)
      }
      QaX(XX) {
        return this._x -= XX._x, this._y -= XX._y, this._z -= XX._z, this._w -= XX._w, this._isDirty = !0, this
      }
      scale(XX) {
        return new GX(this._x * XX, this._y * XX, this._z * XX, this._w * XX)
      }
      scaleToRef(XX, RX) {
        return RX._x = this._x * XX, RX._y = this._y * XX, RX._z = this._z * XX, RX._w = this._w * XX, RX._isDirty = !0, RX
      }
      scaleInPlace(XX) {
        return this._x *= XX, this._y *= XX, this._z *= XX, this._w *= XX, this._isDirty = !0, this
      }
      scaleAndAddToRef(XX, RX) {
        return RX._x += this._x * XX, RX._y += this._y * XX, RX._z += this._z * XX, RX._w += this._w * XX, RX._isDirty = !0, RX
      }
      multiply(XX) {
        const RX = new GX(0, 0, 0, 1);
        return this.multiplyToRef(XX, RX), RX
      }
      multiplyToRef(XX, RX) {
        const CX = this._x * XX._w + this._y * XX._z - this._z * XX._y + this._w * XX._x,
          fX = -this._x * XX._z + this._y * XX._w + this._z * XX._x + this._w * XX._y,
          aX = this._x * XX._y - this._y * XX._x + this._z * XX._w + this._w * XX._z,
          nX = -this._x * XX._x - this._y * XX._y - this._z * XX._z + this._w * XX._w;
        return RX.LXX(CX, fX, aX, nX), RX
      }
      multiplyInPlace(XX) {
        return this.multiplyToRef(XX, this)
      }
      multiplyByFloats(XX, RX, CX, fX) {
        return this._x *= XX, this._y *= RX, this._z *= CX, this._w *= fX, this._isDirty = !0, this
      }
      divide(XX) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(XX, RX) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(XX) {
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
      Ge() {
        return this.negateToRef(new GX)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(XX) {
        return XX._x = -this._x, XX._y = -this._y, XX._z = -this._z, XX._w = -this._w, XX._isDirty = !0, XX
      }
      coX(XX, RX, CX, fX) {
        return this._x === XX && this._y === RX && this._z === CX && this._w === fX
      }
      floorToRef(XX) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(XX) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(XX) {
        return XX.LXX(-this._x, -this._y, -this._z, this._w), XX
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new GX(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const XX = this.conjugate(),
          RX = this.lengthSquared();
        return 0 == RX || 1 == RX || XX.scaleInPlace(1 / RX), XX
      }
      invertInPlace() {
        this.conjugateInPlace();
        const XX = this.lengthSquared();
        return 0 == XX || 1 == XX || this.scaleInPlace(1 / XX), this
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
      normalizeFromLength(XX) {
        return 0 === XX || 1 === XX ? this : this.scaleInPlace(1 / XX)
      }
      normalizeToNew() {
        const XX = new GX(0, 0, 0, 1);
        return this.normalizeToRef(XX), XX
      }
      normalizeToRef(XX) {
        const RX = this.length();
        return 0 === RX || 1 === RX ? XX.LXX(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / RX, XX)
      }
      toEulerAngles() {
        const XX = hX.Zero();
        return this.toEulerAnglesToRef(XX), XX
      }
      toEulerAnglesToRef(XX) {
        const RX = this._z,
          CX = this._x,
          fX = this._y,
          aX = this._w,
          nX = fX * RX - CX * aX,
          AX = .4999999;
        if (nX < -AX) XX._y = 2 * Math.atan2(fX, aX), XX._x = Math.PI / 2, XX._z = 0, XX._isDirty = !0;
        else if (nX > AX) XX._y = 2 * Math.atan2(fX, aX), XX._x = -Math.PI / 2, XX._z = 0, XX._isDirty = !0;
        else {
          const AX = aX * aX,
            oX = RX * RX,
            iX = CX * CX,
            LX = fX * fX;
          XX._z = Math.atan2(2 * (CX * fX + RX * aX), -oX - iX + LX + AX), XX._x = Math.asin(-2 * nX), XX._y = Math.atan2(2 * (RX * CX + fX * aX), oX - iX - LX + AX), XX._isDirty = !0
        }
        return XX
      }
      toAlphaBetaGammaToRef(XX) {
        const RX = this._z,
          CX = this._x,
          fX = this._y,
          aX = this._w,
          nX = Math.sqrt(CX * CX + fX * fX),
          AX = Math.sqrt(RX * RX + aX * aX),
          oX = 2 * Math.atan2(nX, AX),
          iX = 2 * Math.atan2(RX, aX),
          LX = 2 * Math.atan2(fX, CX),
          cX = (iX + LX) / 2,
          dX = (iX - LX) / 2;
        return XX.set(dX, oX, cX), XX
      }
      toRotationMatrix(XX) {
        return NX.FromQuaternionToRef(this, XX), XX
      }
      fromRotationMatrix(XX) {
        return GX.FromRotationMatrixToRef(XX, this), this
      }
      dot(XX) {
        return this._x * XX._x + this._y * XX._y + this._z * XX._z + this._w * XX._w
      }
      toAxisAngle() {
        const XX = hX.Zero();
        return {
          axis: XX,
          angle: this.toAxisAngleToRef(XX)
        }
      }
      toAxisAngleToRef(XX) {
        let RX;
        const CX = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          fX = this._w;
        return CX > 0 ? (RX = 2 * Math.atan2(CX, fX), XX.set(this._x / CX, this._y / CX, this._z / CX)) : (RX = 0, XX.set(1, 0, 0)), RX
      }
      static FromRotationMatrix(XX) {
        const RX = new GX;
        return GX.FromRotationMatrixToRef(XX, RX), RX
      }
      static FromRotationMatrixToRef(XX, RX) {
        const CX = XX.m,
          fX = CX[0],
          aX = CX[4],
          nX = CX[8],
          AX = CX[1],
          oX = CX[5],
          iX = CX[9],
          LX = CX[2],
          cX = CX[6],
          dX = CX[10],
          hX = fX + oX + dX;
        let PX;
        return hX > 0 ? (PX = .5 / Math.sqrt(hX + 1), RX._w = .25 / PX, RX._x = (cX - iX) * PX, RX._y = (nX - LX) * PX, RX._z = (AX - aX) * PX, RX._isDirty = !0) : fX > oX && fX > dX ? (PX = 2 * Math.sqrt(1 + fX - oX - dX), RX._w = (cX - iX) / PX, RX._x = .25 * PX, RX._y = (aX + AX) / PX, RX._z = (nX + LX) / PX, RX._isDirty = !0) : oX > dX ? (PX = 2 * Math.sqrt(1 + oX - fX - dX), RX._w = (nX - LX) / PX, RX._x = (aX + AX) / PX, RX._y = .25 * PX, RX._z = (iX + cX) / PX, RX._isDirty = !0) : (PX = 2 * Math.sqrt(1 + dX - fX - oX), RX._w = (AX - aX) / PX, RX._x = (nX + LX) / PX, RX._y = (iX + cX) / PX, RX._z = .25 * PX, RX._isDirty = !0), RX
      }
      static Dot(XX, RX) {
        return XX._x * RX._x + XX._y * RX._y + XX._z * RX._z + XX._w * RX._w
      }
      static AreClose(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const fX = GX.Dot(XX, RX);
        return 1 - fX * fX <= CX
      }
      static SmoothToRef(XX, RX, CX, fX, aX) {
        let nX = 0 === fX ? 1 : CX / fX;
        return nX = (0, oX.Clamp)(nX, 0, 1), GX.SlerpToRef(XX, RX, nX, aX), aX
      }
      static Zero() {
        return new GX(0, 0, 0, 0)
      }
      static Inverse(XX) {
        return new GX(-XX._x, -XX._y, -XX._z, XX._w)
      }
      static InverseToRef(XX, RX) {
        return RX.set(-XX._x, -XX._y, -XX._z, XX._w), RX
      }
      static Identity() {
        return new GX(0, 0, 0, 1)
      }
      static IsIdentity(XX) {
        return XX && 0 === XX._x && 0 === XX._y && 0 === XX._z && 1 === XX._w
      }
      static RotationAxis(XX, RX) {
        return GX.RotationAxisToRef(XX, RX, new GX)
      }
      static RotationAxisToRef(XX, RX, CX) {
        CX._w = Math.cos(RX / 2);
        const fX = Math.sin(RX / 2) / XX.length();
        return CX._x = XX._x * fX, CX._y = XX._y * fX, CX._z = XX._z * fX, CX._isDirty = !0, CX
      }
      static FromArray(XX, RX) {
        return RX || (RX = 0), new GX(XX[RX], XX[RX + 1], XX[RX + 2], XX[RX + 3])
      }
      static FromArrayToRef(XX, RX, CX) {
        return CX._x = XX[RX], CX._y = XX[RX + 1], CX._z = XX[RX + 2], CX._w = XX[RX + 3], CX._isDirty = !0, CX
      }
      static FromFloatsToRef(XX, RX, CX, fX, aX) {
        return aX.LXX(XX, RX, CX, fX), aX
      }
      static FromEulerAngles(XX, RX, CX) {
        const fX = new GX;
        return GX.RotationYawPitchRollToRef(RX, XX, CX, fX), fX
      }
      static FromEulerAnglesToRef(XX, RX, CX, fX) {
        return GX.RotationYawPitchRollToRef(RX, XX, CX, fX), fX
      }
      static FromEulerVector(XX) {
        const RX = new GX;
        return GX.RotationYawPitchRollToRef(XX._y, XX._x, XX._z, RX), RX
      }
      static FromEulerVectorToRef(XX, RX) {
        return GX.RotationYawPitchRollToRef(XX._y, XX._x, XX._z, RX), RX
      }
      static FromUnitVectorsToRef(XX, RX, CX) {
        let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fX.b;
        const nX = hX.Dot(XX, RX) + 1;
        return nX < aX ? Math.abs(XX.x) > Math.abs(XX.z) ? CX.set(-XX.y, XX.x, 0, 0) : CX.set(0, -XX.z, XX.y, 0) : (hX.CrossToRef(XX, RX, bX.tG[0]), CX.set(bX.tG[0].x, bX.tG[0].y, bX.tG[0].z, nX)), CX.normalize()
      }
      static RotationYawPitchRoll(XX, RX, CX) {
        const fX = new GX;
        return GX.RotationYawPitchRollToRef(XX, RX, CX, fX), fX
      }
      static RotationYawPitchRollToRef(XX, RX, CX, fX) {
        const aX = .5 * CX,
          nX = .5 * RX,
          AX = .5 * XX,
          oX = Math.sin(aX),
          iX = Math.cos(aX),
          LX = Math.sin(nX),
          cX = Math.cos(nX),
          dX = Math.sin(AX),
          hX = Math.cos(AX);
        return fX._x = hX * LX * iX + dX * cX * oX, fX._y = dX * cX * iX - hX * LX * oX, fX._z = hX * cX * oX - dX * LX * iX, fX._w = hX * cX * iX + dX * LX * oX, fX._isDirty = !0, fX
      }
      static RotationAlphaBetaGamma(XX, RX, CX) {
        const fX = new GX;
        return GX.RotationAlphaBetaGammaToRef(XX, RX, CX, fX), fX
      }
      static RotationAlphaBetaGammaToRef(XX, RX, CX, fX) {
        const aX = .5 * (CX + XX),
          nX = .5 * (CX - XX),
          AX = .5 * RX;
        return fX._x = Math.cos(nX) * Math.sin(AX), fX._y = Math.sin(nX) * Math.sin(AX), fX._z = Math.sin(aX) * Math.cos(AX), fX._w = Math.cos(aX) * Math.cos(AX), fX._isDirty = !0, fX
      }
      static RotationQuaternionFromAxis(XX, RX, CX) {
        const fX = new GX(0, 0, 0, 0);
        return GX.RotationQuaternionFromAxisToRef(XX, RX, CX, fX), fX
      }
      static RotationQuaternionFromAxisToRef(XX, RX, CX, fX) {
        const aX = eX.Matrix[0];
        return XX = XX.normalizeToRef(eX.tG[0]), RX = RX.normalizeToRef(eX.tG[1]), CX = CX.normalizeToRef(eX.tG[2]), NX.FromXYZAxesToRef(XX, RX, CX, aX), GX.FromRotationMatrixToRef(aX, fX), fX
      }
      static FromLookDirectionLH(XX, RX) {
        const CX = new GX;
        return GX.FromLookDirectionLHToRef(XX, RX, CX), CX
      }
      static FromLookDirectionLHToRef(XX, RX, CX) {
        const fX = eX.Matrix[0];
        return NX.LookDirectionLHToRef(XX, RX, fX), GX.FromRotationMatrixToRef(fX, CX), CX
      }
      static FromLookDirectionRH(XX, RX) {
        const CX = new GX;
        return GX.FromLookDirectionRHToRef(XX, RX, CX), CX
      }
      static FromLookDirectionRHToRef(XX, RX, CX) {
        const fX = eX.Matrix[0];
        return NX.LookDirectionRHToRef(XX, RX, fX), GX.FromRotationMatrixToRef(fX, CX)
      }
      static Slerp(XX, RX, CX) {
        const fX = GX.Identity();
        return GX.SlerpToRef(XX, RX, CX, fX), fX
      }
      static SlerpToRef(XX, RX, CX, fX) {
        let aX, nX, AX = XX._x * RX._x + XX._y * RX._y + XX._z * RX._z + XX._w * RX._w,
          oX = !1;
        if (AX < 0 && (oX = !0, AX = -AX), AX > .999999) nX = 1 - CX, aX = oX ? -CX : CX;
        else {
          const XX = Math.acos(AX),
            RX = 1 / Math.sin(XX);
          nX = Math.sin((1 - CX) * XX) * RX, aX = oX ? -Math.sin(CX * XX) * RX : Math.sin(CX * XX) * RX
        }
        return fX._x = nX * XX._x + aX * RX._x, fX._y = nX * XX._y + aX * RX._y, fX._z = nX * XX._z + aX * RX._z, fX._w = nX * XX._w + aX * RX._w, fX._isDirty = !0, fX
      }
      static Hermite(XX, RX, CX, fX, aX) {
        const nX = aX * aX,
          AX = aX * nX,
          oX = 2 * AX - 3 * nX + 1,
          iX = -2 * AX + 3 * nX,
          LX = AX - 2 * nX + aX,
          cX = AX - nX,
          dX = XX._x * oX + CX._x * iX + RX._x * LX + fX._x * cX,
          hX = XX._y * oX + CX._y * iX + RX._y * LX + fX._y * cX,
          PX = XX._z * oX + CX._z * iX + RX._z * LX + fX._z * cX,
          NX = XX._w * oX + CX._w * iX + RX._w * LX + fX._w * cX;
        return new GX(dX, hX, PX, NX)
      }
      static Hermite1stDerivative(XX, RX, CX, fX, aX) {
        const nX = new GX;
        return this.Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX), nX
      }
      static Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX) {
        const AX = aX * aX;
        return nX._x = 6 * (AX - aX) * XX._x + (3 * AX - 4 * aX + 1) * RX._x + 6 * (-AX + aX) * CX._x + (3 * AX - 2 * aX) * fX._x, nX._y = 6 * (AX - aX) * XX._y + (3 * AX - 4 * aX + 1) * RX._y + 6 * (-AX + aX) * CX._y + (3 * AX - 2 * aX) * fX._y, nX._z = 6 * (AX - aX) * XX._z + (3 * AX - 4 * aX + 1) * RX._z + 6 * (-AX + aX) * CX._z + (3 * AX - 2 * aX) * fX._z, nX._w = 6 * (AX - aX) * XX._w + (3 * AX - 4 * aX + 1) * RX._w + 6 * (-AX + aX) * CX._w + (3 * AX - 2 * aX) * fX._w, nX._isDirty = !0, nX
      }
      static Normalize(XX) {
        const RX = GX.Zero();
        return GX.NormalizeToRef(XX, RX), RX
      }
      static NormalizeToRef(XX, RX) {
        return XX.normalizeToRef(RX), RX
      }
      static Clamp(XX, RX, CX) {
        const fX = new GX;
        return GX.ClampToRef(XX, RX, CX, fX), fX
      }
      static ClampToRef(XX, RX, CX, fX) {
        return fX.LXX((0, oX.Clamp)(XX.x, RX.x, CX.x), (0, oX.Clamp)(XX.y, RX.y, CX.y), (0, oX.Clamp)(XX.z, RX.z, CX.z), (0, oX.Clamp)(XX.w, RX.w, CX.w))
      }
      static Random() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new GX((0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX))
      }
      static RandomToRef() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).LXX((0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX), (0, oX.RandomRange)(XX, RX))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(XX, RX) {
        return Math.sqrt(GX.DistanceSquared(XX, RX))
      }
      static DistanceSquared(XX, RX) {
        const CX = XX.x - RX.x,
          fX = XX.y - RX.y,
          aX = XX.z - RX.z,
          nX = XX.w - RX.w;
        return CX * CX + fX * fX + aX * aX + nX * nX
      }
      static Center(XX, RX) {
        return GX.CenterToRef(XX, RX, GX.Zero())
      }
      static CenterToRef(XX, RX, CX) {
        return CX.LXX((XX.x + RX.x) / 2, (XX.y + RX.y) / 2, (XX.z + RX.z) / 2, (XX.w + RX.w) / 2)
      }
    }
    GX._V8PerformanceHack = new GX(.5, .5, .5, .5);
    class NX {
      static get Use64Bits() {
        return nX.b.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = iX.i._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = XX, this._isIdentity3x2 = XX || CX, this._isIdentityDirty = !this._isIdentity && RX, this._isIdentity3x2Dirty = !this._isIdentity3x2 && fX
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, nX.b.MatrixTrackPrecisionChange && nX.b.MatrixTrackedMatrices.push(this), this._m = new nX.b.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const XX = this._m;
          this._isIdentity = 1 === XX[0] && 0 === XX[1] && 0 === XX[2] && 0 === XX[3] && 0 === XX[4] && 1 === XX[5] && 0 === XX[6] && 0 === XX[7] && 0 === XX[8] && 0 === XX[9] && 1 === XX[10] && 0 === XX[11] && 0 === XX[12] && 0 === XX[13] && 0 === XX[14] && 1 === XX[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const XX = this._m,
          RX = XX[0],
          CX = XX[1],
          fX = XX[2],
          aX = XX[3],
          nX = XX[4],
          AX = XX[5],
          oX = XX[6],
          iX = XX[7],
          LX = XX[8],
          cX = XX[9],
          dX = XX[10],
          hX = XX[11],
          PX = XX[12],
          GX = XX[13],
          NX = XX[14],
          eX = XX[15],
          bX = dX * eX - NX * hX,
          QX = cX * eX - GX * hX,
          TX = cX * NX - GX * dX,
          uX = LX * eX - PX * hX,
          jX = LX * NX - dX * PX,
          SX = LX * GX - PX * cX;
        return RX * +(AX * bX - oX * QX + iX * TX) + CX * -(nX * bX - oX * uX + iX * jX) + fX * +(nX * QX - AX * uX + iX * SX) + aX * -(nX * TX - AX * jX + oX * SX)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!XX) return this._m;
        const CX = this._m;
        for (let fX = 0; fX < 16; fX++) XX[RX + fX] = CX[fX];
        return this
      }
      CaX() {
        return this._m
      }
      Qd(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return NX.FromArrayToRef(XX, RX, this)
      }
      LXX() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return NX.FromArrayToRef(RX, 0, this)
      }
      set() {
        const XX = this._m;
        for (let RX = 0; RX < 16; RX++) XX[RX] = RX < 0 || arguments.length <= RX ? void 0 : arguments[RX];
        return this.markAsUpdated(), this
      }
      v_(XX) {
        const RX = this._m;
        for (let CX = 0; CX < 16; CX++) RX[CX] = XX;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return NX.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(XX) {
        const RX = new NX;
        return this.addToRef(XX, RX), RX
      }
      addToRef(XX, RX) {
        const CX = this._m,
          fX = RX._m,
          aX = XX.m;
        for (let nX = 0; nX < 16; nX++) fX[nX] = CX[nX] + aX[nX];
        return RX.markAsUpdated(), RX
      }
      addToSelf(XX) {
        const RX = this._m,
          CX = XX.m;
        return RX[0] += CX[0], RX[1] += CX[1], RX[2] += CX[2], RX[3] += CX[3], RX[4] += CX[4], RX[5] += CX[5], RX[6] += CX[6], RX[7] += CX[7], RX[8] += CX[8], RX[9] += CX[9], RX[10] += CX[10], RX[11] += CX[11], RX[12] += CX[12], RX[13] += CX[13], RX[14] += CX[14], RX[15] += CX[15], this.markAsUpdated(), this
      }
      addInPlace(XX) {
        const RX = this._m,
          CX = XX.m;
        for (let fX = 0; fX < 16; fX++) RX[fX] += CX[fX];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const XX = this._m;
        for (let RX = 0; RX < 16; RX++) XX[RX] += RX < 0 || arguments.length <= RX ? void 0 : arguments[RX];
        return this.markAsUpdated(), this
      }
      subtract(XX) {
        const RX = this._m,
          CX = XX.m;
        for (let fX = 0; fX < 16; fX++) RX[fX] -= CX[fX];
        return this.markAsUpdated(), this
      }
      subtractToRef(XX, RX) {
        const CX = this._m,
          fX = XX.m,
          aX = RX._m;
        for (let nX = 0; nX < 16; nX++) aX[nX] = CX[nX] - fX[nX];
        return RX.markAsUpdated(), RX
      }
      QaX(XX) {
        const RX = this._m,
          CX = XX.m;
        for (let fX = 0; fX < 16; fX++) RX[fX] -= CX[fX];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return this.subtractFromFloatsToRef(...RX, new NX)
      }
      subtractFromFloatsToRef() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        const fX = RX.pop(),
          aX = this._m,
          nX = fX._m,
          AX = RX;
        for (let oX = 0; oX < 16; oX++) nX[oX] = aX[oX] - AX[oX];
        return fX.markAsUpdated(), fX
      }
      invertToRef(XX) {
        return !0 === this._isIdentity ? (NX.IdentityToRef(XX), XX) : ((0, iX.f)(this, XX.CaX()) ? XX.markAsUpdated() : XX.YV(this), XX)
      }
      addAtIndex(XX, RX) {
        return this._m[XX] += RX, this.markAsUpdated(), this
      }
      multiplyAtIndex(XX, RX) {
        return this._m[XX] *= RX, this.markAsUpdated(), this
      }
      setTranslationFromFloats(XX, RX, CX) {
        return this._m[12] = XX, this._m[13] = RX, this._m[14] = CX, this.markAsUpdated(), this
      }
      addTranslationFromFloats(XX, RX, CX) {
        return this._m[12] += XX, this._m[13] += RX, this._m[14] += CX, this.markAsUpdated(), this
      }
      setTranslation(XX) {
        return this.setTranslationFromFloats(XX._x, XX._y, XX._z)
      }
      getTranslation() {
        return new hX(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(XX) {
        return XX.x = this._m[12], XX.y = this._m[13], XX.z = this._m[14], XX
      }
      removeRotationAndScaling() {
        const XX = this.m;
        return NX.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, XX[12], XX[13], XX[14], XX[15], this), this._updateIdentityStatus(0 === XX[12] && 0 === XX[13] && 0 === XX[14] && 1 === XX[15]), this
      }
      YV(XX) {
        XX.copyToArray(this._m);
        const RX = XX;
        return this.updateFlag = RX.updateFlag, this._updateIdentityStatus(RX._isIdentity, RX._isIdentityDirty, RX._isIdentity3x2, RX._isIdentity3x2Dirty), this
      }
      copyToArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, iX.d)(this, XX, RX), this
      }
      multiply(XX) {
        const RX = new NX;
        return this.multiplyToRef(XX, RX), RX
      }
      multiplyInPlace(XX) {
        const RX = this._m,
          CX = XX.m;
        for (let fX = 0; fX < 16; fX++) RX[fX] *= CX[fX];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const XX = this._m;
        for (let RX = 0; RX < 16; RX++) XX[RX] *= RX < 0 || arguments.length <= RX ? void 0 : arguments[RX];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        const fX = RX.pop(),
          aX = this._m,
          nX = fX._m,
          AX = RX;
        for (let oX = 0; oX < 16; oX++) nX[oX] = aX[oX] * AX[oX];
        return fX.markAsUpdated(), fX
      }
      multiplyToRef(XX, RX) {
        return this._isIdentity ? (RX.YV(XX), RX) : XX._isIdentity ? (RX.YV(this), RX) : (this.multiplyToArray(XX, RX._m, 0), RX.markAsUpdated(), RX)
      }
      multiplyToArray(XX, RX, CX) {
        return (0, iX.l)(this, XX, RX, CX), this
      }
      divide(XX) {
        return this.divideToRef(XX, new NX)
      }
      divideToRef(XX, RX) {
        const CX = this._m,
          fX = XX.m,
          aX = RX._m;
        for (let nX = 0; nX < 16; nX++) aX[nX] = CX[nX] / fX[nX];
        return RX.markAsUpdated(), RX
      }
      divideInPlace(XX) {
        const RX = this._m,
          CX = XX.m;
        for (let fX = 0; fX < 16; fX++) RX[fX] /= CX[fX];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(XX) {
        const RX = this._m,
          CX = XX.m;
        for (let fX = 0; fX < 16; fX++) RX[fX] = Math.min(RX[fX], CX[fX]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const XX = this._m;
        for (let RX = 0; RX < 16; RX++) XX[RX] = Math.min(XX[RX], RX < 0 || arguments.length <= RX ? void 0 : arguments[RX]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(XX) {
        const RX = this._m,
          CX = XX.m;
        for (let fX = 0; fX < 16; fX++) RX[fX] = Math.max(RX[fX], CX[fX]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const XX = this._m;
        for (let RX = 0; RX < 16; RX++) XX[RX] = Math.max(XX[RX], RX < 0 || arguments.length <= RX ? void 0 : arguments[RX]);
        return this.markAsUpdated(), this
      }
      Ge() {
        return this.negateToRef(new NX)
      }
      negateInPlace() {
        const XX = this._m;
        for (let RX = 0; RX < 16; RX++) XX[RX] = -XX[RX];
        return this.markAsUpdated(), this
      }
      negateToRef(XX) {
        const RX = this._m,
          CX = XX._m;
        for (let fX = 0; fX < 16; fX++) CX[fX] = -RX[fX];
        return XX.markAsUpdated(), XX
      }
      equals(XX) {
        const RX = XX;
        if (!RX) return !1;
        if ((this._isIdentity || RX._isIdentity) && !this._isIdentityDirty && !RX._isIdentityDirty) return this._isIdentity && RX._isIdentity;
        const CX = this.m,
          fX = RX.m;
        return CX[0] === fX[0] && CX[1] === fX[1] && CX[2] === fX[2] && CX[3] === fX[3] && CX[4] === fX[4] && CX[5] === fX[5] && CX[6] === fX[6] && CX[7] === fX[7] && CX[8] === fX[8] && CX[9] === fX[9] && CX[10] === fX[10] && CX[11] === fX[11] && CX[12] === fX[12] && CX[13] === fX[13] && CX[14] === fX[14] && CX[15] === fX[15]
      }
      equalsWithEpsilon(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = this._m,
          fX = XX.m;
        for (let aX = 0; aX < 16; aX++)
          if (!(0, oX.WithinEpsilon)(CX[aX], fX[aX], RX)) return !1;
        return !0
      }
      coX() {
        const XX = this._m;
        for (let RX = 0; RX < 16; RX++)
          if (XX[RX] != (RX < 0 || arguments.length <= RX ? void 0 : arguments[RX])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new NX)
      }
      floorToRef(XX) {
        const RX = this._m,
          CX = XX._m;
        for (let fX = 0; fX < 16; fX++) CX[fX] = Math.floor(RX[fX]);
        return XX.markAsUpdated(), XX
      }
      fract() {
        return this.fractToRef(new NX)
      }
      fractToRef(XX) {
        const RX = this._m,
          CX = XX._m;
        for (let fX = 0; fX < 16; fX++) CX[fX] = RX[fX] - Math.floor(RX[fX]);
        return XX.markAsUpdated(), XX
      }
      clone() {
        const XX = new NX;
        return XX.YV(this), XX
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let XX = cX(this._m[0]);
        for (let RX = 1; RX < 16; RX++) XX = 397 * XX ^ cX(this._m[RX]);
        return XX
      }
      decomposeToTransformNode(XX) {
        return XX.rotationQuaternion = XX.rotationQuaternion || new GX, this.decompose(XX.qd, XX.rotationQuaternion, XX.position)
      }
      decompose(XX, RX, CX, fX) {
        let aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return CX && CX.v_(0), XX && XX.v_(1), RX && RX.LXX(0, 0, 0, 1), !0;
        const nX = this._m;
        if (CX && CX.LXX(nX[12], nX[13], nX[14]), (XX = XX || eX.tG[0]).x = Math.sqrt(nX[0] * nX[0] + nX[1] * nX[1] + nX[2] * nX[2]), XX.y = Math.sqrt(nX[4] * nX[4] + nX[5] * nX[5] + nX[6] * nX[6]), XX.z = Math.sqrt(nX[8] * nX[8] + nX[9] * nX[9] + nX[10] * nX[10]), fX) {
          const RX = (aX ? fX.absoluteScaling.x : fX.qd.x) < 0 ? -1 : 1,
            CX = (aX ? fX.absoluteScaling.y : fX.qd.y) < 0 ? -1 : 1,
            nX = (aX ? fX.absoluteScaling.z : fX.qd.z) < 0 ? -1 : 1;
          XX.x *= RX, XX.y *= CX, XX.z *= nX
        } else this.determinant() <= 0 && (XX.y *= -1);
        if (0 === XX._x || 0 === XX._y || 0 === XX._z) return RX && RX.LXX(0, 0, 0, 1), !1;
        if (RX) {
          const CX = 1 / XX._x,
            fX = 1 / XX._y,
            aX = 1 / XX._z;
          NX.FromValuesToRef(nX[0] * CX, nX[1] * CX, nX[2] * CX, 0, nX[4] * fX, nX[5] * fX, nX[6] * fX, 0, nX[8] * aX, nX[9] * aX, nX[10] * aX, 0, 0, 0, 0, 1, eX.Matrix[0]), GX.FromRotationMatrixToRef(eX.Matrix[0], RX)
        }
        return !0
      }
      getRow(XX) {
        if (XX < 0 || XX > 3) return null;
        const RX = 4 * XX;
        return new PX(this._m[RX + 0], this._m[RX + 1], this._m[RX + 2], this._m[RX + 3])
      }
      getRowToRef(XX, RX) {
        if (XX >= 0 && XX <= 3) {
          const CX = 4 * XX;
          RX.x = this._m[CX + 0], RX.y = this._m[CX + 1], RX.z = this._m[CX + 2], RX.w = this._m[CX + 3]
        }
        return RX
      }
      setRow(XX, RX) {
        return this.setRowFromFloats(XX, RX.x, RX.y, RX.z, RX.w)
      }
      transpose() {
        const XX = new NX;
        return NX.TransposeToRef(this, XX), XX
      }
      transposeToRef(XX) {
        return NX.TransposeToRef(this, XX), XX
      }
      setRowFromFloats(XX, RX, CX, fX, aX) {
        if (XX < 0 || XX > 3) return this;
        const nX = 4 * XX;
        return this._m[nX + 0] = RX, this._m[nX + 1] = CX, this._m[nX + 2] = fX, this._m[nX + 3] = aX, this.markAsUpdated(), this
      }
      scale(XX) {
        const RX = new NX;
        return this.scaleToRef(XX, RX), RX
      }
      scaleToRef(XX, RX) {
        for (let CX = 0; CX < 16; CX++) RX._m[CX] = this._m[CX] * XX;
        return RX.markAsUpdated(), RX
      }
      scaleAndAddToRef(XX, RX) {
        for (let CX = 0; CX < 16; CX++) RX._m[CX] += this._m[CX] * XX;
        return RX.markAsUpdated(), RX
      }
      scaleInPlace(XX) {
        const RX = this._m;
        for (let CX = 0; CX < 16; CX++) RX[CX] *= XX;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(XX) {
        const RX = eX.Matrix[0];
        this.invertToRef(RX), RX.transposeToRef(XX);
        const CX = XX._m;
        return NX.FromValuesToRef(CX[0], CX[1], CX[2], 0, CX[4], CX[5], CX[6], 0, CX[8], CX[9], CX[10], 0, 0, 0, 0, 1, XX), XX
      }
      getRotationMatrix() {
        const XX = new NX;
        return this.getRotationMatrixToRef(XX), XX
      }
      getRotationMatrixToRef(XX) {
        const RX = eX.tG[0];
        if (!this.decompose(RX)) return NX.IdentityToRef(XX), XX;
        const CX = this._m,
          fX = 1 / RX._x,
          aX = 1 / RX._y,
          nX = 1 / RX._z;
        return NX.FromValuesToRef(CX[0] * fX, CX[1] * fX, CX[2] * fX, 0, CX[4] * aX, CX[5] * aX, CX[6] * aX, 0, CX[8] * nX, CX[9] * nX, CX[10] * nX, 0, 0, 0, 0, 1, XX), XX
      }
      toggleModelMatrixHandInPlace() {
        const XX = this._m;
        return XX[2] *= -1, XX[6] *= -1, XX[8] *= -1, XX[9] *= -1, XX[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const XX = this._m;
        return XX[8] *= -1, XX[9] *= -1, XX[10] *= -1, XX[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(QX, this), this
      }
      static FromArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const CX = new NX;
        return NX.FromArrayToRef(XX, RX, CX), CX
      }
      static FromArrayToRef(XX, RX, CX) {
        for (let fX = 0; fX < 16; fX++) CX._m[fX] = XX[fX + RX];
        return CX.markAsUpdated(), CX
      }
      static FromFloat32ArrayToRefScaled(XX, RX, CX, fX) {
        return fX._m[0] = XX[0 + RX] * CX, fX._m[1] = XX[1 + RX] * CX, fX._m[2] = XX[2 + RX] * CX, fX._m[3] = XX[3 + RX] * CX, fX._m[4] = XX[4 + RX] * CX, fX._m[5] = XX[5 + RX] * CX, fX._m[6] = XX[6 + RX] * CX, fX._m[7] = XX[7 + RX] * CX, fX._m[8] = XX[8 + RX] * CX, fX._m[9] = XX[9 + RX] * CX, fX._m[10] = XX[10 + RX] * CX, fX._m[11] = XX[11 + RX] * CX, fX._m[12] = XX[12 + RX] * CX, fX._m[13] = XX[13 + RX] * CX, fX._m[14] = XX[14 + RX] * CX, fX._m[15] = XX[15 + RX] * CX, fX.markAsUpdated(), fX
      }
      static get IdentityReadOnly() {
        return NX._IdentityReadOnly
      }
      static FromValuesToRef(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX) {
        const bX = eX._m;
        bX[0] = XX, bX[1] = RX, bX[2] = CX, bX[3] = fX, bX[4] = aX, bX[5] = nX, bX[6] = AX, bX[7] = oX, bX[8] = iX, bX[9] = LX, bX[10] = cX, bX[11] = dX, bX[12] = hX, bX[13] = PX, bX[14] = GX, bX[15] = NX, eX.markAsUpdated()
      }
      static FromValues(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, eX) {
        const bX = new NX,
          QX = bX._m;
        return QX[0] = XX, QX[1] = RX, QX[2] = CX, QX[3] = fX, QX[4] = aX, QX[5] = nX, QX[6] = AX, QX[7] = oX, QX[8] = iX, QX[9] = LX, QX[10] = cX, QX[11] = dX, QX[12] = hX, QX[13] = PX, QX[14] = GX, QX[15] = eX, bX.markAsUpdated(), bX
      }
      static Compose(XX, RX, CX) {
        const fX = new NX;
        return NX.ComposeToRef(XX, RX, CX, fX), fX
      }
      static ComposeToRef(XX, RX, CX, fX) {
        const aX = fX._m,
          nX = RX._x,
          AX = RX._y,
          oX = RX._z,
          iX = RX._w,
          LX = nX + nX,
          cX = AX + AX,
          dX = oX + oX,
          hX = nX * LX,
          PX = nX * cX,
          GX = nX * dX,
          NX = AX * cX,
          eX = AX * dX,
          bX = oX * dX,
          QX = iX * LX,
          TX = iX * cX,
          uX = iX * dX,
          jX = XX._x,
          SX = XX._y,
          zX = XX._z;
        return aX[0] = (1 - (NX + bX)) * jX, aX[1] = (PX + uX) * jX, aX[2] = (GX - TX) * jX, aX[3] = 0, aX[4] = (PX - uX) * SX, aX[5] = (1 - (hX + bX)) * SX, aX[6] = (eX + QX) * SX, aX[7] = 0, aX[8] = (GX + TX) * zX, aX[9] = (eX - QX) * zX, aX[10] = (1 - (hX + NX)) * zX, aX[11] = 0, aX[12] = CX._x, aX[13] = CX._y, aX[14] = CX._z, aX[15] = 1, fX.markAsUpdated(), fX
      }
      static Identity() {
        const XX = NX.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return XX._updateIdentityStatus(!0), XX
      }
      static IdentityToRef(XX) {
        return NX.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, XX), XX._updateIdentityStatus(!0), XX
      }
      static Zero() {
        const XX = NX.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return XX._updateIdentityStatus(!1), XX
      }
      static RotationX(XX) {
        const RX = new NX;
        return NX.RotationXToRef(XX, RX), RX
      }
      static Invert(XX) {
        const RX = new NX;
        return XX.invertToRef(RX), RX
      }
      static RotationXToRef(XX, RX) {
        const CX = Math.sin(XX),
          fX = Math.cos(XX);
        return NX.FromValuesToRef(1, 0, 0, 0, 0, fX, CX, 0, 0, -CX, fX, 0, 0, 0, 0, 1, RX), RX._updateIdentityStatus(1 === fX && 0 === CX), RX
      }
      static RotationY(XX) {
        const RX = new NX;
        return NX.RotationYToRef(XX, RX), RX
      }
      static RotationYToRef(XX, RX) {
        const CX = Math.sin(XX),
          fX = Math.cos(XX);
        return NX.FromValuesToRef(fX, 0, -CX, 0, 0, 1, 0, 0, CX, 0, fX, 0, 0, 0, 0, 1, RX), RX._updateIdentityStatus(1 === fX && 0 === CX), RX
      }
      static RotationZ(XX) {
        const RX = new NX;
        return NX.RotationZToRef(XX, RX), RX
      }
      static RotationZToRef(XX, RX) {
        const CX = Math.sin(XX),
          fX = Math.cos(XX);
        return NX.FromValuesToRef(fX, CX, 0, 0, -CX, fX, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, RX), RX._updateIdentityStatus(1 === fX && 0 === CX), RX
      }
      static RotationAxis(XX, RX) {
        const CX = new NX;
        return NX.RotationAxisToRef(XX, RX, CX), CX
      }
      static RotationAxisToRef(XX, RX, CX) {
        const fX = Math.sin(-RX),
          aX = Math.cos(-RX),
          nX = 1 - aX;
        XX = XX.normalizeToRef(eX.tG[0]);
        const AX = CX._m;
        return AX[0] = XX._x * XX._x * nX + aX, AX[1] = XX._x * XX._y * nX - XX._z * fX, AX[2] = XX._x * XX._z * nX + XX._y * fX, AX[3] = 0, AX[4] = XX._y * XX._x * nX + XX._z * fX, AX[5] = XX._y * XX._y * nX + aX, AX[6] = XX._y * XX._z * nX - XX._x * fX, AX[7] = 0, AX[8] = XX._z * XX._x * nX - XX._y * fX, AX[9] = XX._z * XX._y * nX + XX._x * fX, AX[10] = XX._z * XX._z * nX + aX, AX[11] = 0, AX[12] = 0, AX[13] = 0, AX[14] = 0, AX[15] = 1, CX.markAsUpdated(), CX
      }
      static RotationAlignToRef(XX, RX, CX) {
        let aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const nX = hX.Dot(RX, XX),
          AX = CX._m;
        if (nX < -1 + fX.b) AX[0] = -1, AX[1] = 0, AX[2] = 0, AX[3] = 0, AX[4] = 0, AX[5] = aX ? 1 : -1, AX[6] = 0, AX[7] = 0, AX[8] = 0, AX[9] = 0, AX[10] = aX ? -1 : 1, AX[11] = 0;
        else {
          const CX = hX.Cross(RX, XX),
            fX = 1 / (1 + nX);
          AX[0] = CX._x * CX._x * fX + nX, AX[1] = CX._y * CX._x * fX - CX._z, AX[2] = CX._z * CX._x * fX + CX._y, AX[3] = 0, AX[4] = CX._x * CX._y * fX + CX._z, AX[5] = CX._y * CX._y * fX + nX, AX[6] = CX._z * CX._y * fX - CX._x, AX[7] = 0, AX[8] = CX._x * CX._z * fX - CX._y, AX[9] = CX._y * CX._z * fX + CX._x, AX[10] = CX._z * CX._z * fX + nX, AX[11] = 0
        }
        return AX[12] = 0, AX[13] = 0, AX[14] = 0, AX[15] = 1, CX.markAsUpdated(), CX
      }
      static RotationYawPitchRoll(XX, RX, CX) {
        const fX = new NX;
        return NX.RotationYawPitchRollToRef(XX, RX, CX, fX), fX
      }
      static RotationYawPitchRollToRef(XX, RX, CX, fX) {
        return GX.RotationYawPitchRollToRef(XX, RX, CX, eX.Quaternion[0]), eX.Quaternion[0].toRotationMatrix(fX), fX
      }
      static Scaling(XX, RX, CX) {
        const fX = new NX;
        return NX.ScalingToRef(XX, RX, CX, fX), fX
      }
      static ScalingToRef(XX, RX, CX, fX) {
        return NX.FromValuesToRef(XX, 0, 0, 0, 0, RX, 0, 0, 0, 0, CX, 0, 0, 0, 0, 1, fX), fX._updateIdentityStatus(1 === XX && 1 === RX && 1 === CX), fX
      }
      static Translation(XX, RX, CX) {
        const fX = new NX;
        return NX.TranslationToRef(XX, RX, CX, fX), fX
      }
      static TranslationToRef(XX, RX, CX, fX) {
        return NX.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, XX, RX, CX, 1, fX), fX._updateIdentityStatus(0 === XX && 0 === RX && 0 === CX), fX
      }
      static Lerp(XX, RX, CX) {
        const fX = new NX;
        return NX.LerpToRef(XX, RX, CX, fX), fX
      }
      static LerpToRef(XX, RX, CX, fX) {
        const aX = fX._m,
          nX = XX.m,
          AX = RX.m;
        for (let oX = 0; oX < 16; oX++) aX[oX] = nX[oX] * (1 - CX) + AX[oX] * CX;
        return fX.markAsUpdated(), fX
      }
      static DecomposeLerp(XX, RX, CX) {
        const fX = new NX;
        return NX.DecomposeLerpToRef(XX, RX, CX, fX), fX
      }
      static DecomposeLerpToRef(XX, RX, CX, fX) {
        const aX = eX.tG[0],
          nX = eX.Quaternion[0],
          AX = eX.tG[1];
        XX.decompose(aX, nX, AX);
        const oX = eX.tG[2],
          iX = eX.Quaternion[1],
          LX = eX.tG[3];
        RX.decompose(oX, iX, LX);
        const cX = eX.tG[4];
        hX.LerpToRef(aX, oX, CX, cX);
        const dX = eX.Quaternion[2];
        GX.SlerpToRef(nX, iX, CX, dX);
        const PX = eX.tG[5];
        return hX.LerpToRef(AX, LX, CX, PX), NX.ComposeToRef(cX, dX, PX, fX), fX
      }
      static LookAtLH(XX, RX, CX) {
        const fX = new NX;
        return NX.LookAtLHToRef(XX, RX, CX, fX), fX
      }
      static LookAtLHToRef(XX, RX, CX, fX) {
        const aX = eX.tG[0],
          nX = eX.tG[1],
          AX = eX.tG[2];
        RX.subtractToRef(XX, AX), AX.normalize(), hX.CrossToRef(CX, AX, aX);
        const oX = aX.lengthSquared();
        0 === oX ? aX.x = 1 : aX.normalizeFromLength(Math.sqrt(oX)), hX.CrossToRef(AX, aX, nX), nX.normalize();
        const iX = -hX.Dot(aX, XX),
          LX = -hX.Dot(nX, XX),
          cX = -hX.Dot(AX, XX);
        return NX.FromValuesToRef(aX._x, nX._x, AX._x, 0, aX._y, nX._y, AX._y, 0, aX._z, nX._z, AX._z, 0, iX, LX, cX, 1, fX), fX
      }
      static LookAtRH(XX, RX, CX) {
        const fX = new NX;
        return NX.LookAtRHToRef(XX, RX, CX, fX), fX
      }
      static LookAtRHToRef(XX, RX, CX, fX) {
        const aX = eX.tG[0],
          nX = eX.tG[1],
          AX = eX.tG[2];
        XX.subtractToRef(RX, AX), AX.normalize(), hX.CrossToRef(CX, AX, aX);
        const oX = aX.lengthSquared();
        0 === oX ? aX.x = 1 : aX.normalizeFromLength(Math.sqrt(oX)), hX.CrossToRef(AX, aX, nX), nX.normalize();
        const iX = -hX.Dot(aX, XX),
          LX = -hX.Dot(nX, XX),
          cX = -hX.Dot(AX, XX);
        return NX.FromValuesToRef(aX._x, nX._x, AX._x, 0, aX._y, nX._y, AX._y, 0, aX._z, nX._z, AX._z, 0, iX, LX, cX, 1, fX), fX
      }
      static LookDirectionLH(XX, RX) {
        const CX = new NX;
        return NX.LookDirectionLHToRef(XX, RX, CX), CX
      }
      static LookDirectionLHToRef(XX, RX, CX) {
        const fX = eX.tG[0];
        fX.YV(XX), fX.scaleInPlace(-1);
        const aX = eX.tG[1];
        return hX.CrossToRef(RX, fX, aX), NX.FromValuesToRef(aX._x, aX._y, aX._z, 0, RX._x, RX._y, RX._z, 0, fX._x, fX._y, fX._z, 0, 0, 0, 0, 1, CX), CX
      }
      static LookDirectionRH(XX, RX) {
        const CX = new NX;
        return NX.LookDirectionRHToRef(XX, RX, CX), CX
      }
      static LookDirectionRHToRef(XX, RX, CX) {
        const fX = eX.tG[2];
        return hX.CrossToRef(RX, XX, fX), NX.FromValuesToRef(fX._x, fX._y, fX._z, 0, RX._x, RX._y, RX._z, 0, XX._x, XX._y, XX._z, 0, 0, 0, 0, 1, CX), CX
      }
      static OrthoLH(XX, RX, CX, fX, aX) {
        const nX = new NX;
        return NX.OrthoLHToRef(XX, RX, CX, fX, nX, aX), nX
      }
      static OrthoLHToRef(XX, RX, CX, fX, aX, nX) {
        const AX = 2 / XX,
          oX = 2 / RX,
          iX = 2 / (fX - CX),
          LX = -(fX + CX) / (fX - CX);
        return NX.FromValuesToRef(AX, 0, 0, 0, 0, oX, 0, 0, 0, 0, iX, 0, 0, 0, LX, 1, aX), nX && aX.multiplyToRef(QX, aX), aX._updateIdentityStatus(1 === AX && 1 === oX && 1 === iX && 0 === LX), aX
      }
      static OrthoOffCenterLH(XX, RX, CX, fX, aX, nX, AX) {
        const oX = new NX;
        return NX.OrthoOffCenterLHToRef(XX, RX, CX, fX, aX, nX, oX, AX), oX
      }
      static OrthoOffCenterLHToRef(XX, RX, CX, fX, aX, nX, AX, oX) {
        const iX = 2 / (RX - XX),
          LX = 2 / (fX - CX),
          cX = 2 / (nX - aX),
          dX = -(nX + aX) / (nX - aX),
          hX = (XX + RX) / (XX - RX),
          PX = (fX + CX) / (CX - fX);
        return NX.FromValuesToRef(iX, 0, 0, 0, 0, LX, 0, 0, 0, 0, cX, 0, hX, PX, dX, 1, AX), oX && AX.multiplyToRef(QX, AX), AX.markAsUpdated(), AX
      }
      static ObliqueOffCenterLHToRef(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
        const dX = -AX * Math.cos(oX),
          hX = -AX * Math.sin(oX);
        return NX.TranslationToRef(0, 0, -iX, eX.Matrix[1]), NX.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, dX, hX, 1, 0, 0, 0, 0, 1, eX.Matrix[0]), eX.Matrix[1].multiplyToRef(eX.Matrix[0], eX.Matrix[0]), NX.TranslationToRef(0, 0, iX, eX.Matrix[1]), eX.Matrix[0].multiplyToRef(eX.Matrix[1], eX.Matrix[0]), NX.OrthoOffCenterLHToRef(XX, RX, CX, fX, aX, nX, LX, cX), eX.Matrix[0].multiplyToRef(LX, LX), LX
      }
      static OrthoOffCenterRH(XX, RX, CX, fX, aX, nX, AX) {
        const oX = new NX;
        return NX.OrthoOffCenterRHToRef(XX, RX, CX, fX, aX, nX, oX, AX), oX
      }
      static OrthoOffCenterRHToRef(XX, RX, CX, fX, aX, nX, AX, oX) {
        return NX.OrthoOffCenterLHToRef(XX, RX, CX, fX, aX, nX, AX, oX), AX._m[10] *= -1, AX
      }
      static ObliqueOffCenterRHToRef(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
        const dX = AX * Math.cos(oX),
          hX = AX * Math.sin(oX);
        return NX.TranslationToRef(0, 0, iX, eX.Matrix[1]), NX.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, dX, hX, 1, 0, 0, 0, 0, 1, eX.Matrix[0]), eX.Matrix[1].multiplyToRef(eX.Matrix[0], eX.Matrix[0]), NX.TranslationToRef(0, 0, -iX, eX.Matrix[1]), eX.Matrix[0].multiplyToRef(eX.Matrix[1], eX.Matrix[0]), NX.OrthoOffCenterRHToRef(XX, RX, CX, fX, aX, nX, LX, cX), eX.Matrix[0].multiplyToRef(LX, LX), LX
      }
      static PerspectiveLH(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const AX = new NX,
          oX = 2 * CX / XX,
          iX = 2 * CX / RX,
          LX = (fX + CX) / (fX - CX),
          cX = -2 * fX * CX / (fX - CX),
          dX = Math.tan(nX);
        return NX.FromValuesToRef(oX, 0, 0, 0, 0, iX, 0, dX, 0, 0, LX, 1, 0, 0, cX, 0, AX), aX && AX.multiplyToRef(QX, AX), AX._updateIdentityStatus(!1), AX
      }
      static PerspectiveFovLH(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const oX = new NX;
        return NX.PerspectiveFovLHToRef(XX, RX, CX, fX, oX, !0, aX, nX, AX), oX
      }
      static PerspectiveFovLHToRef(XX, RX, CX, fX, aX) {
        let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AX = arguments.length > 6 ? arguments[6] : void 0,
          oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const LX = CX,
          cX = fX,
          dX = 1 / Math.tan(.5 * XX),
          hX = nX ? dX / RX : dX,
          PX = nX ? dX : dX * RX,
          GX = iX && 0 === LX ? -1 : 0 !== cX ? (cX + LX) / (cX - LX) : 1,
          eX = iX && 0 === LX ? 2 * cX : 0 !== cX ? -2 * cX * LX / (cX - LX) : -2 * LX,
          bX = Math.tan(oX);
        return NX.FromValuesToRef(hX, 0, 0, 0, 0, PX, 0, bX, 0, 0, GX, 1, 0, 0, eX, 0, aX), AX && aX.multiplyToRef(QX, aX), aX._updateIdentityStatus(!1), aX
      }
      static PerspectiveFovReverseLHToRef(XX, RX, CX, fX, aX) {
        let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AX = arguments.length > 6 ? arguments[6] : void 0,
          oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const iX = 1 / Math.tan(.5 * XX),
          LX = nX ? iX / RX : iX,
          cX = nX ? iX : iX * RX,
          dX = Math.tan(oX);
        return NX.FromValuesToRef(LX, 0, 0, 0, 0, cX, 0, dX, 0, 0, -CX, 1, 0, 0, 1, 0, aX), AX && aX.multiplyToRef(QX, aX), aX._updateIdentityStatus(!1), aX
      }
      static PerspectiveFovRH(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const oX = new NX;
        return NX.PerspectiveFovRHToRef(XX, RX, CX, fX, oX, !0, aX, nX, AX), oX
      }
      static PerspectiveFovRHToRef(XX, RX, CX, fX, aX) {
        let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AX = arguments.length > 6 ? arguments[6] : void 0,
          oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          iX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const LX = CX,
          cX = fX,
          dX = 1 / Math.tan(.5 * XX),
          hX = nX ? dX / RX : dX,
          PX = nX ? dX : dX * RX,
          GX = iX && 0 === LX ? 1 : 0 !== cX ? -(cX + LX) / (cX - LX) : -1,
          eX = iX && 0 === LX ? 2 * cX : 0 !== cX ? -2 * cX * LX / (cX - LX) : -2 * LX,
          bX = Math.tan(oX);
        return NX.FromValuesToRef(hX, 0, 0, 0, 0, PX, 0, bX, 0, 0, GX, -1, 0, 0, eX, 0, aX), AX && aX.multiplyToRef(QX, aX), aX._updateIdentityStatus(!1), aX
      }
      static PerspectiveFovReverseRHToRef(XX, RX, CX, fX, aX) {
        let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AX = arguments.length > 6 ? arguments[6] : void 0,
          oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const iX = 1 / Math.tan(.5 * XX),
          LX = nX ? iX / RX : iX,
          cX = nX ? iX : iX * RX,
          dX = Math.tan(oX);
        return NX.FromValuesToRef(LX, 0, 0, 0, 0, cX, 0, dX, 0, 0, -CX, -1, 0, 0, -1, 0, aX), AX && aX.multiplyToRef(QX, aX), aX._updateIdentityStatus(!1), aX
      }
      static GetFinalMatrix(XX, RX, CX, fX, aX, nX) {
        const AX = XX.width,
          oX = XX.height,
          iX = XX.x,
          LX = XX.y,
          cX = NX.FromValues(AX / 2, 0, 0, 0, 0, -oX / 2, 0, 0, 0, 0, nX - aX, 0, iX + AX / 2, oX / 2 + LX, aX, 1),
          dX = new NX;
        return RX.multiplyToRef(CX, dX), dX.multiplyToRef(fX, dX), dX.multiplyToRef(cX, dX)
      }
      static GetAsMatrix2x2(XX) {
        const RX = XX.m,
          CX = [RX[0], RX[1], RX[4], RX[5]];
        return nX.b.MatrixUse64Bits ? CX : new Float32Array(CX)
      }
      static GetAsMatrix3x3(XX) {
        const RX = XX.m,
          CX = [RX[0], RX[1], RX[2], RX[4], RX[5], RX[6], RX[8], RX[9], RX[10]];
        return nX.b.MatrixUse64Bits ? CX : new Float32Array(CX)
      }
      static Transpose(XX) {
        const RX = new NX;
        return NX.TransposeToRef(XX, RX), RX
      }
      static TransposeToRef(XX, RX) {
        const CX = XX.m,
          fX = CX[0],
          aX = CX[4],
          nX = CX[8],
          AX = CX[12],
          oX = CX[1],
          iX = CX[5],
          LX = CX[9],
          cX = CX[13],
          dX = CX[2],
          hX = CX[6],
          PX = CX[10],
          GX = CX[14],
          NX = CX[3],
          eX = CX[7],
          bX = CX[11],
          QX = CX[15],
          TX = RX._m;
        return TX[0] = fX, TX[1] = aX, TX[2] = nX, TX[3] = AX, TX[4] = oX, TX[5] = iX, TX[6] = LX, TX[7] = cX, TX[8] = dX, TX[9] = hX, TX[10] = PX, TX[11] = GX, TX[12] = NX, TX[13] = eX, TX[14] = bX, TX[15] = QX, RX.markAsUpdated(), RX._updateIdentityStatus(XX._isIdentity, XX._isIdentityDirty), RX
      }
      static Reflection(XX) {
        const RX = new NX;
        return NX.ReflectionToRef(XX, RX), RX
      }
      static ReflectionToRef(XX, RX) {
        XX.normalize();
        const CX = XX.normal.x,
          fX = XX.normal.y,
          aX = XX.normal.z,
          nX = -2 * CX,
          AX = -2 * fX,
          oX = -2 * aX;
        return NX.FromValuesToRef(nX * CX + 1, AX * CX, oX * CX, 0, nX * fX, AX * fX + 1, oX * fX, 0, nX * aX, AX * aX, oX * aX + 1, 0, nX * XX.d, AX * XX.d, oX * XX.d, 1, RX), RX
      }
      static FromXYZAxesToRef(XX, RX, CX, fX) {
        return NX.FromValuesToRef(XX._x, XX._y, XX._z, 0, RX._x, RX._y, RX._z, 0, CX._x, CX._y, CX._z, 0, 0, 0, 0, 1, fX), fX
      }
      static FromQuaternionToRef(XX, RX) {
        const CX = XX._x * XX._x,
          fX = XX._y * XX._y,
          aX = XX._z * XX._z,
          nX = XX._x * XX._y,
          AX = XX._z * XX._w,
          oX = XX._z * XX._x,
          iX = XX._y * XX._w,
          LX = XX._y * XX._z,
          cX = XX._x * XX._w;
        return RX._m[0] = 1 - 2 * (fX + aX), RX._m[1] = 2 * (nX + AX), RX._m[2] = 2 * (oX - iX), RX._m[3] = 0, RX._m[4] = 2 * (nX - AX), RX._m[5] = 1 - 2 * (aX + CX), RX._m[6] = 2 * (LX + cX), RX._m[7] = 0, RX._m[8] = 2 * (oX + iX), RX._m[9] = 2 * (LX - cX), RX._m[10] = 1 - 2 * (fX + CX), RX._m[11] = 0, RX._m[12] = 0, RX._m[13] = 0, RX._m[14] = 0, RX._m[15] = 1, RX.markAsUpdated(), RX
      }
    }
    NX._IdentityReadOnly = NX.Identity();
    class eX {}
    eX.tG = (0, aX.g)(11, hX.Zero), eX.Matrix = (0, aX.g)(2, NX.Identity), eX.Quaternion = (0, aX.g)(3, GX.Zero);
    class bX {}
    bX.Vector2 = (0, aX.g)(3, dX.Zero), bX.tG = (0, aX.g)(13, hX.Zero), bX.Vector4 = (0, aX.g)(3, PX.Zero), bX.Quaternion = (0, aX.g)(3, GX.Zero), bX.Matrix = (0, aX.g)(8, NX.Identity);
    const QX = NX.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let TX = !1;

    function uX() {
      TX || (TX = !0, Object.defineProperties(dX.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(hX.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(PX.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(GX.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(NX.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, LX.f)("BABYLON.Vector2", dX), (0, LX.f)("BABYLON.Vector3", hX), (0, LX.f)("BABYLON.Vector4", PX), (0, LX.f)("BABYLON.Matrix", NX))
    }
  },
  38580: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX
    });
    const fX = "undefined" !== typeof WeakRef;
    class aX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(XX, RX, CX, fX)
      }
      initialize(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = XX, this.skipNextObservers = RX, this.target = CX, this.currentTarget = fX, this
      }
    }
    class nX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = XX, this.mask = RX, this.scope = CX, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(XX)
      }
    }
    class AX {
      static FromPromise(XX, RX) {
        const CX = new AX;
        return XX.then((XX => {
          CX.notifyObservers(XX)
        })).catch((XX => {
          if (!RX) throw XX;
          RX.notifyObservers(XX)
        })), CX
      }
      get observers() {
        return this._observers
      }
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = RX, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new aX(0), XX && (this._onObserverAdded = XX)
      }
      add(XX) {
        let RX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          CX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!XX) return null;
        const aX = new nX(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        aX.unregisterOnNextCall = CX, RX ? this._observers.unshift(aX) : this._observers.push(aX), this._onObserverAdded && this._onObserverAdded(aX), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(aX, this._lastNotifiedValue);
        const AX = fX ? new WeakRef(this) : {
          deref: () => this
        };
        return aX._remove = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const RX = AX.deref();
          RX && (XX ? RX.remove(aX) : RX._remove(aX))
        }, aX
      }
      addOnce(XX) {
        return this.add(XX, void 0, void 0, void 0, !0)
      }
      remove(XX) {
        if (!XX) return !1;
        XX._remove = null;
        return -1 !== this._observers.indexOf(XX) && (this._deferUnregister(XX), !0)
      }
      removeCallback(XX, RX) {
        for (let CX = 0; CX < this._observers.length; CX++) {
          const fX = this._observers[CX];
          if (!fX._willBeUnregistered && (fX.callback === XX && (!RX || RX === fX.scope))) return this._deferUnregister(fX), !0
        }
        return !1
      }
      _deferUnregister(XX) {
        XX._willBeUnregistered || (this._numObserversMarkedAsDeleted++, XX.unregisterOnNextCall = !1, XX._willBeUnregistered = !0, setTimeout((() => {
          this._remove(XX)
        }), 0))
      }
      _remove(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!XX) return !1;
        const CX = this._observers.indexOf(XX);
        return -1 !== CX && (RX && this._numObserversMarkedAsDeleted--, this._observers.splice(CX, 1), !0)
      }
      makeObserverTopPriority(XX) {
        this._remove(XX, !1), this._observers.unshift(XX)
      }
      makeObserverBottomPriority(XX) {
        this._remove(XX, !1), this._observers.push(XX)
      }
      notifyObservers(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = XX), !this._observers.length) return !0;
        const nX = this._eventState;
        nX.mask = RX, nX.target = CX, nX.currentTarget = fX, nX.skipNextObservers = !1, nX.lastReturnValue = XX, nX.userInfo = aX;
        for (const AX of this._observers)
          if (!AX._willBeUnregistered && (AX.mask & RX && (AX.unregisterOnNextCall && this._deferUnregister(AX), AX.scope ? nX.lastReturnValue = AX.callback.apply(AX.scope, [XX, nX]) : nX.lastReturnValue = AX.callback(XX, nX)), nX.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = RX), XX._willBeUnregistered) return;
        const fX = this._eventState;
        fX.mask = CX, fX.skipNextObservers = !1, XX.unregisterOnNextCall && this._deferUnregister(XX), XX.callback(RX, fX)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const XX = this._observers.pop();
          XX && (XX._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const XX = new AX;
        return XX._observers = this._observers.slice(0), XX
      }
      hasSpecificMask() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const RX of this._observers)
          if (RX.mask & XX || RX.mask === XX) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);