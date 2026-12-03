export const id = 291;
export const ids = [291];
export const modules = {
  40261: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(40266);
    class QI {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    QI.Instances = [], QI.OnEnginesDisposedObservable = new WI.d, QI._LastCreatedScene = null, QI.UseFallbackTexture = !0, QI.FallbackTexture = ""
  },
  40255: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      static SetMatrixPrecision(II) {
        if (WI.MatrixTrackPrecisionChange = !1, II && !WI.MatrixUse64Bits && WI.MatrixTrackedMatrices)
          for (let RI = 0; RI < WI.MatrixTrackedMatrices.length; ++RI) {
            const II = WI.MatrixTrackedMatrices[RI],
              sI = II._m;
            II._m = new Array(16);
            for (let RI = 0; RI < 16; ++RI) II._m[RI] = sI[RI]
          }
        WI.MatrixUse64Bits = II, WI.MatrixCurrentType = WI.MatrixUse64Bits ? Array : Float32Array, WI.MatrixTrackedMatrices = null
      }
    }
    WI.MatrixUse64Bits = !1, WI.MatrixTrackPrecisionChange = !0, WI.MatrixCurrentType = Float32Array, WI.MatrixTrackedMatrices = []
  },
  40274: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      g: () => OI,
      j: () => MI,
      k: () => WI,
      n: () => TI,
      r: () => eI
    });
    class WI {}

    function QI(II) {
      II.updateFlag = WI._UpdateFlagSeed++
    }

    function TI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const QI = II.AeI(),
        TI = RI.AeI(),
        eI = QI[0],
        gI = QI[1],
        MI = QI[2],
        OI = QI[3],
        lI = QI[4],
        AI = QI[5],
        cI = QI[6],
        zI = QI[7],
        JI = QI[8],
        qI = QI[9],
        XI = QI[10],
        wI = QI[11],
        EI = QI[12],
        kI = QI[13],
        bI = QI[14],
        xI = QI[15],
        SI = TI[0],
        HI = TI[1],
        pI = TI[2],
        vI = TI[3],
        KI = TI[4],
        rI = TI[5],
        dI = TI[6],
        jI = TI[7],
        nI = TI[8],
        ZI = TI[9],
        LI = TI[10],
        CI = TI[11],
        FI = TI[12],
        iI = TI[13],
        mI = TI[14],
        VI = TI[15];
      sI[WI] = eI * SI + gI * KI + MI * nI + OI * FI, sI[WI + 1] = eI * HI + gI * rI + MI * ZI + OI * iI, sI[WI + 2] = eI * pI + gI * dI + MI * LI + OI * mI, sI[WI + 3] = eI * vI + gI * jI + MI * CI + OI * VI, sI[WI + 4] = lI * SI + AI * KI + cI * nI + zI * FI, sI[WI + 5] = lI * HI + AI * rI + cI * ZI + zI * iI, sI[WI + 6] = lI * pI + AI * dI + cI * LI + zI * mI, sI[WI + 7] = lI * vI + AI * jI + cI * CI + zI * VI, sI[WI + 8] = JI * SI + qI * KI + XI * nI + wI * FI, sI[WI + 9] = JI * HI + qI * rI + XI * ZI + wI * iI, sI[WI + 10] = JI * pI + qI * dI + XI * LI + wI * mI, sI[WI + 11] = JI * vI + qI * jI + XI * CI + wI * VI, sI[WI + 12] = EI * SI + kI * KI + bI * nI + xI * FI, sI[WI + 13] = EI * HI + kI * rI + bI * ZI + xI * iI, sI[WI + 14] = EI * pI + kI * dI + bI * LI + xI * mI, sI[WI + 15] = EI * vI + kI * jI + bI * CI + xI * VI
    }

    function eI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      TI(II, RI, sI.AeI(), WI), QI(sI)
    }

    function gI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const WI = II.AeI();
      RI[sI] = WI[0], RI[sI + 1] = WI[1], RI[sI + 2] = WI[2], RI[sI + 3] = WI[3], RI[sI + 4] = WI[4], RI[sI + 5] = WI[5], RI[sI + 6] = WI[6], RI[sI + 7] = WI[7], RI[sI + 8] = WI[8], RI[sI + 9] = WI[9], RI[sI + 10] = WI[10], RI[sI + 11] = WI[11], RI[sI + 12] = WI[12], RI[sI + 13] = WI[13], RI[sI + 14] = WI[14], RI[sI + 15] = WI[15]
    }

    function MI(II, RI) {
      const sI = OI(II, RI.AeI());
      return sI && QI(RI), sI
    }

    function OI(II, RI) {
      const sI = II.AeI(),
        WI = sI[0],
        QI = sI[1],
        TI = sI[2],
        eI = sI[3],
        gI = sI[4],
        MI = sI[5],
        OI = sI[6],
        lI = sI[7],
        AI = sI[8],
        cI = sI[9],
        zI = sI[10],
        JI = sI[11],
        qI = sI[12],
        XI = sI[13],
        wI = sI[14],
        EI = sI[15],
        kI = zI * EI - wI * JI,
        bI = cI * EI - XI * JI,
        xI = cI * wI - XI * zI,
        SI = AI * EI - qI * JI,
        HI = AI * wI - zI * qI,
        pI = AI * XI - qI * cI,
        vI = +(MI * kI - OI * bI + lI * xI),
        KI = -(gI * kI - OI * SI + lI * HI),
        rI = +(gI * bI - MI * SI + lI * pI),
        dI = -(gI * xI - MI * HI + OI * pI),
        jI = WI * vI + QI * KI + TI * rI + eI * dI;
      if (0 === jI) return !1;
      const nI = 1 / jI,
        ZI = OI * EI - wI * lI,
        LI = MI * EI - XI * lI,
        CI = MI * wI - XI * OI,
        FI = gI * EI - qI * lI,
        iI = gI * wI - qI * OI,
        mI = gI * XI - qI * MI,
        VI = OI * JI - zI * lI,
        DI = MI * JI - cI * lI,
        BI = MI * zI - cI * OI,
        tI = gI * JI - AI * lI,
        fI = gI * zI - AI * OI,
        YI = gI * cI - AI * MI,
        UI = -(QI * kI - TI * bI + eI * xI),
        GI = +(WI * kI - TI * SI + eI * HI),
        uI = -(WI * bI - QI * SI + eI * pI),
        NI = +(WI * xI - QI * HI + TI * pI),
        aI = +(QI * ZI - TI * LI + eI * CI),
        oI = -(WI * ZI - TI * FI + eI * iI),
        PI = +(WI * LI - QI * FI + eI * mI),
        yI = -(WI * CI - QI * iI + TI * mI),
        hI = -(QI * VI - TI * DI + eI * BI),
        IR = +(WI * VI - TI * tI + eI * fI),
        RR = -(WI * DI - QI * tI + eI * YI),
        sR = +(WI * BI - QI * fI + TI * YI);
      return RI[0] = vI * nI, RI[1] = UI * nI, RI[2] = aI * nI, RI[3] = hI * nI, RI[4] = KI * nI, RI[5] = GI * nI, RI[6] = oI * nI, RI[7] = IR * nI, RI[8] = rI * nI, RI[9] = uI * nI, RI[10] = PI * nI, RI[11] = RR * nI, RI[12] = dI * nI, RI[13] = NI * nI, RI[14] = yI * nI, RI[15] = sR * nI, !0
    }
    WI._UpdateFlagSeed = 0
  },
  40244: (II, RI, sI) => {
    sI.d(RI, {
      c: () => qI,
      d: () => JI,
      g: () => bI,
      i: () => wI,
      j: () => AI,
      n: () => cI,
      r: () => zI
    });
    var WI = sI(40249),
      QI = sI(40251),
      TI = sI(40255),
      eI = sI(40261),
      gI = sI(40271),
      MI = sI(40274),
      OI = sI(40277);
    const lI = II => parseInt(II.toString().replace(/\W/g, ""));
    class AI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = II, this.y = RI
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let II = lI(this.x);
        return II = 397 * II ^ lI(this.y), II
      }
      toArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return II[RI] = this.x, II[RI + 1] = this.y, this
      }
      eA(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return AI.FromArrayToRef(II, RI, this), this
      }
      AeI() {
        return [this.x, this.y]
      }
      VV(II) {
        return this.x = II.x, this.y = II.y, this
      }
      GsI(II, RI) {
        return this.x = II, this.y = RI, this
      }
      set(II, RI) {
        return this.GsI(II, RI)
      }
      qsI(II) {
        return this.GsI(II, II)
      }
      add(II) {
        return new AI(this.x + II.x, this.y + II.y)
      }
      addToRef(II, RI) {
        return RI.x = this.x + II.x, RI.y = this.y + II.y, RI
      }
      addInPlace(II) {
        return this.x += II.x, this.y += II.y, this
      }
      addInPlaceFromFloats(II, RI) {
        return this.x += II, this.y += RI, this
      }
      addVector3(II) {
        return new AI(this.x + II.x, this.y + II.y)
      }
      subtract(II) {
        return new AI(this.x - II.x, this.y - II.y)
      }
      subtractToRef(II, RI) {
        return RI.x = this.x - II.x, RI.y = this.y - II.y, RI
      }
      MOI(II) {
        return this.x -= II.x, this.y -= II.y, this
      }
      multiplyInPlace(II) {
        return this.x *= II.x, this.y *= II.y, this
      }
      multiply(II) {
        return new AI(this.x * II.x, this.y * II.y)
      }
      multiplyToRef(II, RI) {
        return RI.x = this.x * II.x, RI.y = this.y * II.y, RI
      }
      multiplyByFloats(II, RI) {
        return new AI(this.x * II, this.y * RI)
      }
      divide(II) {
        return new AI(this.x / II.x, this.y / II.y)
      }
      divideToRef(II, RI) {
        return RI.x = this.x / II.x, RI.y = this.y / II.y, RI
      }
      divideInPlace(II) {
        return this.x = this.x / II.x, this.y = this.y / II.y, this
      }
      minimizeInPlace(II) {
        return this.minimizeInPlaceFromFloats(II.x, II.y)
      }
      maximizeInPlace(II) {
        return this.maximizeInPlaceFromFloats(II.x, II.y)
      }
      minimizeInPlaceFromFloats(II, RI) {
        return this.x = Math.min(II, this.x), this.y = Math.min(RI, this.y), this
      }
      maximizeInPlaceFromFloats(II, RI) {
        return this.x = Math.max(II, this.x), this.y = Math.max(RI, this.y), this
      }
      subtractFromFloats(II, RI) {
        return new AI(this.x - II, this.y - RI)
      }
      subtractFromFloatsToRef(II, RI, sI) {
        return sI.x = this.x - II, sI.y = this.y - RI, sI
      }
      gq() {
        return new AI(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(II) {
        return II.x = -this.x, II.y = -this.y, II
      }
      scaleInPlace(II) {
        return this.x *= II, this.y *= II, this
      }
      scale(II) {
        return new AI(this.x * II, this.y * II)
      }
      scaleToRef(II, RI) {
        return RI.x = this.x * II, RI.y = this.y * II, RI
      }
      scaleAndAddToRef(II, RI) {
        return RI.x += this.x * II, RI.y += this.y * II, RI
      }
      equals(II) {
        return II && this.x === II.x && this.y === II.y
      }
      equalsWithEpsilon(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.c;
        return II && (0, gI.WithinEpsilon)(this.x, II.x, RI) && (0, gI.WithinEpsilon)(this.y, II.y, RI)
      }
      BOI(II, RI) {
        return this.x === II && this.y === RI
      }
      floor() {
        return new AI(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(II) {
        return II.x = Math.floor(this.x), II.y = Math.floor(this.y), II
      }
      fract() {
        return new AI(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(II) {
        return II.x = this.x - Math.floor(this.x), II.y = this.y - Math.floor(this.y), II
      }
      rotate(II) {
        return this.rotateToRef(II, new AI)
      }
      rotateToRef(II, RI) {
        const sI = Math.cos(II),
          WI = Math.sin(II);
        return RI.x = sI * this.x - WI * this.y, RI.y = WI * this.x + sI * this.y, RI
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
      normalizeFromLength(II) {
        return 0 === II || 1 === II ? this : this.scaleInPlace(1 / II)
      }
      normalizeToNew() {
        const II = new AI;
        return this.normalizeToRef(II), II
      }
      normalizeToRef(II) {
        const RI = this.length();
        return 0 === RI || 1 === RI ? (II.x = this.x, II.y = this.y, II) : this.scaleToRef(1 / RI, II)
      }
      clone() {
        return new AI(this.x, this.y)
      }
      dot(II) {
        return this.x * II.x + this.y * II.y
      }
      static Zero() {
        return new AI(0, 0)
      }
      static One() {
        return new AI(1, 1)
      }
      static Random() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new AI((0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI))
      }
      static RandomToRef() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).GsI((0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI))
      }
      static get ZeroReadOnly() {
        return AI._ZeroReadOnly
      }
      static FromArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new AI(II[RI], II[RI + 1])
      }
      static FromArrayToRef(II, RI, sI) {
        return sI.x = II[RI], sI.y = II[RI + 1], sI
      }
      static FromFloatsToRef(II, RI, sI) {
        return sI.GsI(II, RI), sI
      }
      static CatmullRom(II, RI, sI, WI, QI) {
        const TI = QI * QI,
          eI = QI * TI,
          gI = .5 * (2 * RI.x + (-II.x + sI.x) * QI + (2 * II.x - 5 * RI.x + 4 * sI.x - WI.x) * TI + (-II.x + 3 * RI.x - 3 * sI.x + WI.x) * eI),
          MI = .5 * (2 * RI.y + (-II.y + sI.y) * QI + (2 * II.y - 5 * RI.y + 4 * sI.y - WI.y) * TI + (-II.y + 3 * RI.y - 3 * sI.y + WI.y) * eI);
        return new AI(gI, MI)
      }
      static ClampToRef(II, RI, sI, WI) {
        return WI.x = (0, gI.Clamp)(II.x, RI.x, sI.x), WI.y = (0, gI.Clamp)(II.y, RI.y, sI.y), WI
      }
      static Clamp(II, RI, sI) {
        const WI = (0, gI.Clamp)(II.x, RI.x, sI.x),
          QI = (0, gI.Clamp)(II.y, RI.y, sI.y);
        return new AI(WI, QI)
      }
      static Hermite(II, RI, sI, WI, QI) {
        const TI = QI * QI,
          eI = QI * TI,
          gI = 2 * eI - 3 * TI + 1,
          MI = -2 * eI + 3 * TI,
          OI = eI - 2 * TI + QI,
          lI = eI - TI,
          cI = II.x * gI + sI.x * MI + RI.x * OI + WI.x * lI,
          zI = II.y * gI + sI.y * MI + RI.y * OI + WI.y * lI;
        return new AI(cI, zI)
      }
      static Hermite1stDerivative(II, RI, sI, WI, QI) {
        return this.Hermite1stDerivativeToRef(II, RI, sI, WI, QI, new AI)
      }
      static Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI) {
        const eI = QI * QI;
        return TI.x = 6 * (eI - QI) * II.x + (3 * eI - 4 * QI + 1) * RI.x + 6 * (-eI + QI) * sI.x + (3 * eI - 2 * QI) * WI.x, TI.y = 6 * (eI - QI) * II.y + (3 * eI - 4 * QI + 1) * RI.y + 6 * (-eI + QI) * sI.y + (3 * eI - 2 * QI) * WI.y, TI
      }
      static Lerp(II, RI, sI) {
        return AI.LerpToRef(II, RI, sI, new AI)
      }
      static LerpToRef(II, RI, sI, WI) {
        return WI.x = II.x + (RI.x - II.x) * sI, WI.y = II.y + (RI.y - II.y) * sI, WI
      }
      static Dot(II, RI) {
        return II.x * RI.x + II.y * RI.y
      }
      static Normalize(II) {
        return AI.NormalizeToRef(II, new AI)
      }
      static NormalizeToRef(II, RI) {
        return II.normalizeToRef(RI), RI
      }
      static Minimize(II, RI) {
        const sI = II.x < RI.x ? II.x : RI.x,
          WI = II.y < RI.y ? II.y : RI.y;
        return new AI(sI, WI)
      }
      static Maximize(II, RI) {
        const sI = II.x > RI.x ? II.x : RI.x,
          WI = II.y > RI.y ? II.y : RI.y;
        return new AI(sI, WI)
      }
      static Transform(II, RI) {
        return AI.TransformToRef(II, RI, new AI)
      }
      static TransformToRef(II, RI, sI) {
        const WI = RI.m,
          QI = II.x * WI[0] + II.y * WI[4] + WI[12],
          TI = II.x * WI[1] + II.y * WI[5] + WI[13];
        return sI.x = QI, sI.y = TI, sI
      }
      static PointInTriangle(II, RI, sI, WI) {
        const QI = .5 * (-sI.y * WI.x + RI.y * (-sI.x + WI.x) + RI.x * (sI.y - WI.y) + sI.x * WI.y),
          TI = QI < 0 ? -1 : 1,
          eI = (RI.y * WI.x - RI.x * WI.y + (WI.y - RI.y) * II.x + (RI.x - WI.x) * II.y) * TI,
          gI = (RI.x * sI.y - RI.y * sI.x + (RI.y - sI.y) * II.x + (sI.x - RI.x) * II.y) * TI;
        return eI > 0 && gI > 0 && eI + gI < 2 * QI * TI
      }
      static Distance(II, RI) {
        return Math.sqrt(AI.DistanceSquared(II, RI))
      }
      static DistanceSquared(II, RI) {
        const sI = II.x - RI.x,
          WI = II.y - RI.y;
        return sI * sI + WI * WI
      }
      static Center(II, RI) {
        return AI.CenterToRef(II, RI, new AI)
      }
      static CenterToRef(II, RI, sI) {
        return sI.GsI((II.x + RI.x) / 2, (II.y + RI.y) / 2)
      }
      static DistanceOfPointFromSegment(II, RI, sI) {
        const WI = AI.DistanceSquared(RI, sI);
        if (0 === WI) return AI.Distance(II, RI);
        const QI = sI.subtract(RI),
          TI = Math.max(0, Math.min(1, AI.Dot(II.subtract(RI), QI) / WI)),
          eI = RI.add(QI.multiplyByFloats(TI, TI));
        return AI.Distance(II, eI)
      }
    }
    AI._V8PerformanceHack = new AI(.5, .5), AI._ZeroReadOnly = AI.Zero();
    class cI {
      get x() {
        return this._x
      }
      set x(II) {
        this._x = II, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(II) {
        this._y = II, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(II) {
        this._z = II, this._isDirty = !0
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = II, this._y = RI, this._z = sI
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "VJ"
      }
      getHashCode() {
        let II = lI(this._x);
        return II = 397 * II ^ lI(this._y), II = 397 * II ^ lI(this._z), II
      }
      AeI() {
        return [this._x, this._y, this._z]
      }
      toArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return II[RI] = this._x, II[RI + 1] = this._y, II[RI + 2] = this._z, this
      }
      eA(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return cI.FromArrayToRef(II, RI, this), this
      }
      toQuaternion() {
        return JI.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(II) {
        return this._x += II._x, this._y += II._y, this._z += II._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(II, RI, sI) {
        return this._x += II, this._y += RI, this._z += sI, this._isDirty = !0, this
      }
      add(II) {
        return new cI(this._x + II._x, this._y + II._y, this._z + II._z)
      }
      addToRef(II, RI) {
        return RI._x = this._x + II._x, RI._y = this._y + II._y, RI._z = this._z + II._z, RI._isDirty = !0, RI
      }
      MOI(II) {
        return this._x -= II._x, this._y -= II._y, this._z -= II._z, this._isDirty = !0, this
      }
      subtract(II) {
        return new cI(this._x - II._x, this._y - II._y, this._z - II._z)
      }
      subtractToRef(II, RI) {
        return this.subtractFromFloatsToRef(II._x, II._y, II._z, RI)
      }
      subtractFromFloats(II, RI, sI) {
        return new cI(this._x - II, this._y - RI, this._z - sI)
      }
      subtractFromFloatsToRef(II, RI, sI, WI) {
        return WI._x = this._x - II, WI._y = this._y - RI, WI._z = this._z - sI, WI._isDirty = !0, WI
      }
      gq() {
        return new cI(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(II) {
        return II._x = -1 * this._x, II._y = -1 * this._y, II._z = -1 * this._z, II._isDirty = !0, II
      }
      scaleInPlace(II) {
        return this._x *= II, this._y *= II, this._z *= II, this._isDirty = !0, this
      }
      scale(II) {
        return new cI(this._x * II, this._y * II, this._z * II)
      }
      scaleToRef(II, RI) {
        return RI._x = this._x * II, RI._y = this._y * II, RI._z = this._z * II, RI._isDirty = !0, RI
      }
      getNormalToRef(II) {
        const RI = this.length();
        let sI = Math.acos(this._y / RI);
        const WI = Math.atan2(this._z, this._x);
        sI > Math.PI / 2 ? sI -= Math.PI / 2 : sI += Math.PI / 2;
        const QI = RI * Math.sin(sI) * Math.cos(WI),
          TI = RI * Math.cos(sI),
          eI = RI * Math.sin(sI) * Math.sin(WI);
        return II.set(QI, TI, eI), II
      }
      applyRotationQuaternionToRef(II, RI) {
        const sI = this._x,
          WI = this._y,
          QI = this._z,
          TI = II._x,
          eI = II._y,
          gI = II._z,
          MI = II._w,
          OI = 2 * (eI * QI - gI * WI),
          lI = 2 * (gI * sI - TI * QI),
          AI = 2 * (TI * WI - eI * sI);
        return RI._x = sI + MI * OI + eI * AI - gI * lI, RI._y = WI + MI * lI + gI * OI - TI * AI, RI._z = QI + MI * AI + TI * lI - eI * OI, RI._isDirty = !0, RI
      }
      applyRotationQuaternionInPlace(II) {
        return this.applyRotationQuaternionToRef(II, this)
      }
      applyRotationQuaternion(II) {
        return this.applyRotationQuaternionToRef(II, new cI)
      }
      scaleAndAddToRef(II, RI) {
        return RI._x += this._x * II, RI._y += this._y * II, RI._z += this._z * II, RI._isDirty = !0, RI
      }
      projectOnPlane(II, RI) {
        return this.projectOnPlaneToRef(II, RI, new cI)
      }
      projectOnPlaneToRef(II, RI, sI) {
        const WI = II.normal,
          QI = II.d,
          TI = XI.VJ[0];
        this.subtractToRef(RI, TI), TI.normalize();
        const eI = cI.Dot(TI, WI);
        if (Math.abs(eI) < 1e-10) sI.qsI(1 / 0);
        else {
          const II = -(cI.Dot(RI, WI) + QI) / eI,
            gI = TI.scaleInPlace(II);
          RI.addToRef(gI, sI)
        }
        return sI
      }
      equals(II) {
        return II && this._x === II._x && this._y === II._y && this._z === II._z
      }
      equalsWithEpsilon(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.c;
        return II && (0, gI.WithinEpsilon)(this._x, II._x, RI) && (0, gI.WithinEpsilon)(this._y, II._y, RI) && (0, gI.WithinEpsilon)(this._z, II._z, RI)
      }
      BOI(II, RI, sI) {
        return this._x === II && this._y === RI && this._z === sI
      }
      multiplyInPlace(II) {
        return this._x *= II._x, this._y *= II._y, this._z *= II._z, this._isDirty = !0, this
      }
      multiply(II) {
        return this.multiplyByFloats(II._x, II._y, II._z)
      }
      multiplyToRef(II, RI) {
        return RI._x = this._x * II._x, RI._y = this._y * II._y, RI._z = this._z * II._z, RI._isDirty = !0, RI
      }
      multiplyByFloats(II, RI, sI) {
        return new cI(this._x * II, this._y * RI, this._z * sI)
      }
      divide(II) {
        return new cI(this._x / II._x, this._y / II._y, this._z / II._z)
      }
      divideToRef(II, RI) {
        return RI._x = this._x / II._x, RI._y = this._y / II._y, RI._z = this._z / II._z, RI._isDirty = !0, RI
      }
      divideInPlace(II) {
        return this._x = this._x / II._x, this._y = this._y / II._y, this._z = this._z / II._z, this._isDirty = !0, this
      }
      minimizeInPlace(II) {
        return this.minimizeInPlaceFromFloats(II._x, II._y, II._z)
      }
      maximizeInPlace(II) {
        return this.maximizeInPlaceFromFloats(II._x, II._y, II._z)
      }
      minimizeInPlaceFromFloats(II, RI, sI) {
        return II < this._x && (this.x = II), RI < this._y && (this.y = RI), sI < this._z && (this.z = sI), this
      }
      maximizeInPlaceFromFloats(II, RI, sI) {
        return II > this._x && (this.x = II), RI > this._y && (this.y = RI), sI > this._z && (this.z = sI), this
      }
      isNonUniformWithinEpsilon(II) {
        const RI = Math.abs(this._x),
          sI = Math.abs(this._y);
        if (!(0, gI.WithinEpsilon)(RI, sI, II)) return !0;
        const WI = Math.abs(this._z);
        return !(0, gI.WithinEpsilon)(RI, WI, II) || !(0, gI.WithinEpsilon)(sI, WI, II)
      }
      get isNonUniform() {
        const II = Math.abs(this._x);
        if (II !== Math.abs(this._y)) return !0;
        return II !== Math.abs(this._z)
      }
      floorToRef(II) {
        return II._x = Math.floor(this._x), II._y = Math.floor(this._y), II._z = Math.floor(this._z), II._isDirty = !0, II
      }
      floor() {
        return new cI(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(II) {
        return II._x = this._x - Math.floor(this._x), II._y = this._y - Math.floor(this._y), II._z = this._z - Math.floor(this._z), II._isDirty = !0, II
      }
      fract() {
        return new cI(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(II) {
        if ("xyz" === (II = II.toLowerCase())) return this;
        const RI = XI.VJ[0].VV(this);
        return this.x = RI[II[0]], this.y = RI[II[1]], this.z = RI[II[2]], this
      }
      rotateByQuaternionToRef(II, RI) {
        return II.toRotationMatrix(XI.Matrix[0]), cI.TransformCoordinatesToRef(this, XI.Matrix[0], RI), RI
      }
      rotateByQuaternionAroundPointToRef(II, RI, sI) {
        return this.subtractToRef(RI, XI.VJ[0]), XI.VJ[0].rotateByQuaternionToRef(II, XI.VJ[0]), RI.addToRef(XI.VJ[0], sI), sI
      }
      cross(II) {
        return cI.CrossToRef(this, II, new cI)
      }
      normalizeFromLength(II) {
        return 0 === II || 1 === II ? this : this.scaleInPlace(1 / II)
      }
      normalizeToNew() {
        return this.normalizeToRef(new cI)
      }
      normalizeToRef(II) {
        const RI = this.length();
        return 0 === RI || 1 === RI ? (II._x = this._x, II._y = this._y, II._z = this._z, II._isDirty = !0, II) : this.scaleToRef(1 / RI, II)
      }
      clone() {
        return new cI(this._x, this._y, this._z)
      }
      VV(II) {
        return this.GsI(II._x, II._y, II._z)
      }
      GsI(II, RI, sI) {
        return this._x = II, this._y = RI, this._z = sI, this._isDirty = !0, this
      }
      set(II, RI, sI) {
        return this.GsI(II, RI, sI)
      }
      qsI(II) {
        return this._x = this._y = this._z = II, this._isDirty = !0, this
      }
      static GetClipFactor(II, RI, sI, WI) {
        const QI = cI.Dot(II, sI);
        return (QI - WI) / (QI - cI.Dot(RI, sI))
      }
      static GetAngleBetweenVectors(II, RI, sI) {
        const WI = II.normalizeToRef(XI.VJ[1]),
          QI = RI.normalizeToRef(XI.VJ[2]);
        let TI = cI.Dot(WI, QI);
        TI = (0, gI.Clamp)(TI, -1, 1);
        const eI = Math.acos(TI),
          MI = XI.VJ[3];
        return cI.CrossToRef(WI, QI, MI), cI.Dot(MI, sI) > 0 ? isNaN(eI) ? 0 : eI : isNaN(eI) ? -Math.PI : -Math.acos(TI)
      }
      static GetAngleBetweenVectorsOnPlane(II, RI, sI) {
        XI.VJ[0].VV(II);
        const WI = XI.VJ[0];
        XI.VJ[1].VV(RI);
        const QI = XI.VJ[1];
        XI.VJ[2].VV(sI);
        const TI = XI.VJ[2],
          eI = XI.VJ[3],
          MI = XI.VJ[4];
        WI.normalize(), QI.normalize(), TI.normalize(), cI.CrossToRef(TI, WI, eI), cI.CrossToRef(eI, TI, MI);
        const OI = Math.atan2(cI.Dot(QI, eI), cI.Dot(QI, MI));
        return (0, gI.NormalizeRadians)(OI)
      }
      static PitchYawRollToMoveBetweenPointsToRef(II, RI, sI) {
        const WI = wI.VJ[0];
        return RI.subtractToRef(II, WI), sI._y = Math.atan2(WI.x, WI.z) || 0, sI._x = Math.atan2(Math.sqrt(WI.x ** 2 + WI.z ** 2), WI.y) || 0, sI._z = 0, sI._isDirty = !0, sI
      }
      static PitchYawRollToMoveBetweenPoints(II, RI) {
        const sI = cI.Zero();
        return cI.PitchYawRollToMoveBetweenPointsToRef(II, RI, sI)
      }
      static SlerpToRef(II, RI, sI, QI) {
        sI = (0, gI.Clamp)(sI, 0, 1);
        const TI = XI.VJ[0],
          eI = XI.VJ[1];
        TI.VV(II);
        const MI = TI.length();
        TI.normalizeFromLength(MI), eI.VV(RI);
        const OI = eI.length();
        eI.normalizeFromLength(OI);
        const lI = cI.Dot(TI, eI);
        let AI, zI;
        if (lI < 1 - WI.c) {
          const II = Math.acos(lI),
            RI = 1 / Math.sin(II);
          AI = Math.sin((1 - sI) * II) * RI, zI = Math.sin(sI * II) * RI
        } else AI = 1 - sI, zI = sI;
        return TI.scaleInPlace(AI), eI.scaleInPlace(zI), QI.VV(TI).addInPlace(eI), QI.scaleInPlace((0, gI.Lerp)(MI, OI, sI)), QI
      }
      static SmoothToRef(II, RI, sI, WI, QI) {
        return cI.SlerpToRef(II, RI, 0 === WI ? 1 : sI / WI, QI), QI
      }
      static FromArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new cI(II[RI], II[RI + 1], II[RI + 2])
      }
      static FromFloatArray(II, RI) {
        return cI.FromArray(II, RI)
      }
      static FromArrayToRef(II, RI, sI) {
        return sI._x = II[RI], sI._y = II[RI + 1], sI._z = II[RI + 2], sI._isDirty = !0, sI
      }
      static FromFloatArrayToRef(II, RI, sI) {
        return cI.FromArrayToRef(II, RI, sI)
      }
      static FromFloatsToRef(II, RI, sI, WI) {
        return WI.GsI(II, RI, sI), WI
      }
      static Zero() {
        return new cI(0, 0, 0)
      }
      static One() {
        return new cI(1, 1, 1)
      }
      static Up() {
        return new cI(0, 1, 0)
      }
      static get UpReadOnly() {
        return cI._UpReadOnly
      }
      static get DownReadOnly() {
        return cI._DownReadOnly
      }
      static get RightReadOnly() {
        return cI._RightReadOnly
      }
      static get LeftReadOnly() {
        return cI._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return cI._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return cI._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return cI._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return cI._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return cI._ZeroReadOnly
      }
      static get OneReadOnly() {
        return cI._OneReadOnly
      }
      static Down() {
        return new cI(0, -1, 0)
      }
      static Forward() {
        return new cI(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new cI(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new cI(1, 0, 0)
      }
      static Left() {
        return new cI(-1, 0, 0)
      }
      static Random() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new cI((0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI))
      }
      static RandomToRef() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).GsI((0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI))
      }
      static TransformCoordinates(II, RI) {
        const sI = cI.Zero();
        return cI.TransformCoordinatesToRef(II, RI, sI), sI
      }
      static TransformCoordinatesToRef(II, RI, sI) {
        return cI.TransformCoordinatesFromFloatsToRef(II._x, II._y, II._z, RI, sI), sI
      }
      static TransformCoordinatesFromFloatsToRef(II, RI, sI, WI, QI) {
        const TI = WI.m,
          eI = II * TI[0] + RI * TI[4] + sI * TI[8] + TI[12],
          gI = II * TI[1] + RI * TI[5] + sI * TI[9] + TI[13],
          MI = II * TI[2] + RI * TI[6] + sI * TI[10] + TI[14],
          OI = 1 / (II * TI[3] + RI * TI[7] + sI * TI[11] + TI[15]);
        return QI._x = eI * OI, QI._y = gI * OI, QI._z = MI * OI, QI._isDirty = !0, QI
      }
      static TransformNormal(II, RI) {
        const sI = cI.Zero();
        return cI.TransformNormalToRef(II, RI, sI), sI
      }
      static TransformNormalToRef(II, RI, sI) {
        return this.TransformNormalFromFloatsToRef(II._x, II._y, II._z, RI, sI), sI
      }
      static TransformNormalFromFloatsToRef(II, RI, sI, WI, QI) {
        const TI = WI.m;
        return QI._x = II * TI[0] + RI * TI[4] + sI * TI[8], QI._y = II * TI[1] + RI * TI[5] + sI * TI[9], QI._z = II * TI[2] + RI * TI[6] + sI * TI[10], QI._isDirty = !0, QI
      }
      static CatmullRom(II, RI, sI, WI, QI) {
        const TI = QI * QI,
          eI = QI * TI,
          gI = .5 * (2 * RI._x + (-II._x + sI._x) * QI + (2 * II._x - 5 * RI._x + 4 * sI._x - WI._x) * TI + (-II._x + 3 * RI._x - 3 * sI._x + WI._x) * eI),
          MI = .5 * (2 * RI._y + (-II._y + sI._y) * QI + (2 * II._y - 5 * RI._y + 4 * sI._y - WI._y) * TI + (-II._y + 3 * RI._y - 3 * sI._y + WI._y) * eI),
          OI = .5 * (2 * RI._z + (-II._z + sI._z) * QI + (2 * II._z - 5 * RI._z + 4 * sI._z - WI._z) * TI + (-II._z + 3 * RI._z - 3 * sI._z + WI._z) * eI);
        return new cI(gI, MI, OI)
      }
      static Clamp(II, RI, sI) {
        const WI = new cI;
        return cI.ClampToRef(II, RI, sI, WI), WI
      }
      static ClampToRef(II, RI, sI, WI) {
        let QI = II._x;
        QI = QI > sI._x ? sI._x : QI, QI = QI < RI._x ? RI._x : QI;
        let TI = II._y;
        TI = TI > sI._y ? sI._y : TI, TI = TI < RI._y ? RI._y : TI;
        let eI = II._z;
        return eI = eI > sI._z ? sI._z : eI, eI = eI < RI._z ? RI._z : eI, WI.GsI(QI, TI, eI), WI
      }
      static CheckExtends(II, RI, sI) {
        RI.minimizeInPlace(II), sI.maximizeInPlace(II)
      }
      static Hermite(II, RI, sI, WI, QI) {
        const TI = QI * QI,
          eI = QI * TI,
          gI = 2 * eI - 3 * TI + 1,
          MI = -2 * eI + 3 * TI,
          OI = eI - 2 * TI + QI,
          lI = eI - TI,
          AI = II._x * gI + sI._x * MI + RI._x * OI + WI._x * lI,
          zI = II._y * gI + sI._y * MI + RI._y * OI + WI._y * lI,
          JI = II._z * gI + sI._z * MI + RI._z * OI + WI._z * lI;
        return new cI(AI, zI, JI)
      }
      static Hermite1stDerivative(II, RI, sI, WI, QI) {
        const TI = new cI;
        return this.Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI), TI
      }
      static Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI) {
        const eI = QI * QI;
        return TI._x = 6 * (eI - QI) * II._x + (3 * eI - 4 * QI + 1) * RI._x + 6 * (-eI + QI) * sI._x + (3 * eI - 2 * QI) * WI._x, TI._y = 6 * (eI - QI) * II._y + (3 * eI - 4 * QI + 1) * RI._y + 6 * (-eI + QI) * sI._y + (3 * eI - 2 * QI) * WI._y, TI._z = 6 * (eI - QI) * II._z + (3 * eI - 4 * QI + 1) * RI._z + 6 * (-eI + QI) * sI._z + (3 * eI - 2 * QI) * WI._z, TI._isDirty = !0, TI
      }
      static Lerp(II, RI, sI) {
        const WI = new cI(0, 0, 0);
        return cI.LerpToRef(II, RI, sI, WI), WI
      }
      static LerpToRef(II, RI, sI, WI) {
        return WI._x = II._x + (RI._x - II._x) * sI, WI._y = II._y + (RI._y - II._y) * sI, WI._z = II._z + (RI._z - II._z) * sI, WI._isDirty = !0, WI
      }
      static Dot(II, RI) {
        return II._x * RI._x + II._y * RI._y + II._z * RI._z
      }
      dot(II) {
        return this._x * II._x + this._y * II._y + this._z * II._z
      }
      static Cross(II, RI) {
        const sI = new cI;
        return cI.CrossToRef(II, RI, sI), sI
      }
      static CrossToRef(II, RI, sI) {
        const WI = II._y * RI._z - II._z * RI._y,
          QI = II._z * RI._x - II._x * RI._z,
          TI = II._x * RI._y - II._y * RI._x;
        return sI.GsI(WI, QI, TI), sI
      }
      static Normalize(II) {
        const RI = cI.Zero();
        return cI.NormalizeToRef(II, RI), RI
      }
      static NormalizeToRef(II, RI) {
        return II.normalizeToRef(RI), RI
      }
      static Project(II, RI, sI, WI) {
        const QI = new cI;
        return cI.ProjectToRef(II, RI, sI, WI, QI), QI
      }
      static ProjectToRef(II, RI, sI, WI, QI) {
        const TI = WI.width,
          gI = WI.height,
          MI = WI.x,
          OI = WI.y,
          lI = XI.Matrix[1],
          AI = eI.e.LastCreatedEngine?.isNDCHalfZRange,
          zI = AI ? 1 : .5,
          JI = AI ? 0 : .5;
        qI.FromValuesToRef(TI / 2, 0, 0, 0, 0, -gI / 2, 0, 0, 0, 0, zI, 0, MI + TI / 2, gI / 2 + OI, JI, 1, lI);
        const wI = XI.Matrix[0];
        return RI.multiplyToRef(sI, wI), wI.multiplyToRef(lI, wI), cI.TransformCoordinatesToRef(II, wI, QI), QI
      }
      static Reflect(II, RI) {
        return this.ReflectToRef(II, RI, new cI)
      }
      static ReflectToRef(II, RI, sI) {
        const WI = wI.VJ[0];
        return WI.VV(RI).scaleInPlace(2 * cI.Dot(II, RI)), sI.VV(II).MOI(WI)
      }
      static UnprojectFromTransform(II, RI, sI, WI, QI) {
        return this.Unproject(II, RI, sI, WI, QI, qI.IdentityReadOnly)
      }
      static Unproject(II, RI, sI, WI, QI, TI) {
        const eI = new cI;
        return cI.UnprojectToRef(II, RI, sI, WI, QI, TI, eI), eI
      }
      static UnprojectToRef(II, RI, sI, WI, QI, TI, eI) {
        return cI.UnprojectFloatsToRef(II._x, II._y, II._z, RI, sI, WI, QI, TI, eI), eI
      }
      static UnprojectFloatsToRef(II, RI, sI, WI, QI, TI, gI, MI, OI) {
        const lI = XI.Matrix[0];
        TI.multiplyToRef(gI, lI), lI.multiplyToRef(MI, lI), lI.invert();
        const AI = XI.VJ[0];
        return AI.x = II / WI * 2 - 1, AI.y = -(RI / QI * 2 - 1), eI.e.LastCreatedEngine?.isNDCHalfZRange ? AI.z = sI : AI.z = 2 * sI - 1, cI.TransformCoordinatesToRef(AI, lI, OI), OI
      }
      static Minimize(II, RI) {
        const sI = new cI;
        return sI.VV(II), sI.minimizeInPlace(RI), sI
      }
      static Maximize(II, RI) {
        const sI = new cI;
        return sI.VV(II), sI.maximizeInPlace(RI), sI
      }
      static Distance(II, RI) {
        return Math.sqrt(cI.DistanceSquared(II, RI))
      }
      static DistanceSquared(II, RI) {
        const sI = II._x - RI._x,
          WI = II._y - RI._y,
          QI = II._z - RI._z;
        return sI * sI + WI * WI + QI * QI
      }
      static ProjectOnTriangleToRef(II, RI, sI, QI, TI) {
        const eI = XI.VJ[0],
          MI = XI.VJ[1],
          OI = XI.VJ[2],
          lI = XI.VJ[3],
          AI = XI.VJ[4];
        sI.subtractToRef(RI, eI), QI.subtractToRef(RI, MI), QI.subtractToRef(sI, OI);
        const zI = eI.length(),
          JI = MI.length(),
          qI = OI.length();
        if (zI < WI.c || JI < WI.c || qI < WI.c) return TI.VV(RI), cI.Distance(II, RI);
        II.subtractToRef(RI, AI), cI.CrossToRef(eI, MI, lI);
        const wI = lI.length();
        if (wI < WI.c) return TI.VV(RI), cI.Distance(II, RI);
        lI.normalizeFromLength(wI);
        let EI = AI.length();
        if (EI < WI.c) return TI.VV(RI), 0;
        AI.normalizeFromLength(EI);
        const kI = cI.Dot(lI, AI),
          bI = XI.VJ[5],
          xI = XI.VJ[6];
        bI.VV(lI).scaleInPlace(-EI * kI), xI.VV(II).addInPlace(bI);
        const SI = XI.VJ[4],
          HI = XI.VJ[5],
          pI = XI.VJ[7],
          vI = XI.VJ[8];
        SI.VV(eI).scaleInPlace(1 / zI), vI.VV(MI).scaleInPlace(1 / JI), SI.addInPlace(vI).scaleInPlace(-1), HI.VV(eI).scaleInPlace(-1 / zI), vI.VV(OI).scaleInPlace(1 / qI), HI.addInPlace(vI).scaleInPlace(-1), pI.VV(OI).scaleInPlace(-1 / qI), vI.VV(MI).scaleInPlace(-1 / JI), pI.addInPlace(vI).scaleInPlace(-1);
        const KI = XI.VJ[9];
        let rI;
        KI.VV(xI).MOI(RI), cI.CrossToRef(SI, KI, vI), rI = cI.Dot(vI, lI);
        const dI = rI;
        KI.VV(xI).MOI(sI), cI.CrossToRef(HI, KI, vI), rI = cI.Dot(vI, lI);
        const jI = rI;
        KI.VV(xI).MOI(QI), cI.CrossToRef(pI, KI, vI), rI = cI.Dot(vI, lI);
        const nI = rI,
          ZI = XI.VJ[10];
        let LI, CI;
        dI > 0 && jI < 0 ? (ZI.VV(eI), LI = RI, CI = sI) : jI > 0 && nI < 0 ? (ZI.VV(OI), LI = sI, CI = QI) : (ZI.VV(MI).scaleInPlace(-1), LI = QI, CI = RI);
        const FI = XI.VJ[9],
          iI = XI.VJ[4];
        LI.subtractToRef(xI, vI), CI.subtractToRef(xI, FI), cI.CrossToRef(vI, FI, iI);
        if (!(cI.Dot(iI, lI) < 0)) return TI.VV(xI), Math.abs(EI * kI);
        const mI = XI.VJ[5];
        cI.CrossToRef(ZI, iI, mI), mI.normalize();
        const VI = XI.VJ[9];
        VI.VV(LI).MOI(xI);
        const DI = VI.length();
        if (DI < WI.c) return TI.VV(LI), cI.Distance(II, LI);
        VI.normalizeFromLength(DI);
        const BI = cI.Dot(mI, VI),
          tI = XI.VJ[7];
        tI.VV(xI).addInPlace(mI.scaleInPlace(DI * BI)), vI.VV(tI).MOI(LI), EI = ZI.length(), ZI.normalizeFromLength(EI);
        let fI = cI.Dot(vI, ZI) / Math.max(EI, WI.c);
        return fI = (0, gI.Clamp)(fI, 0, 1), tI.VV(LI).addInPlace(ZI.scaleInPlace(fI * EI)), TI.VV(tI), cI.Distance(II, tI)
      }
      static Center(II, RI) {
        return cI.CenterToRef(II, RI, cI.Zero())
      }
      static CenterToRef(II, RI, sI) {
        return sI.GsI((II._x + RI._x) / 2, (II._y + RI._y) / 2, (II._z + RI._z) / 2)
      }
      static RotationFromAxis(II, RI, sI) {
        const WI = new cI;
        return cI.RotationFromAxisToRef(II, RI, sI, WI), WI
      }
      static RotationFromAxisToRef(II, RI, sI, WI) {
        const QI = XI.Quaternion[0];
        return JI.RotationQuaternionFromAxisToRef(II, RI, sI, QI), QI.toEulerAnglesToRef(WI), WI
      }
    }
    cI._V8PerformanceHack = new cI(.5, .5, .5), cI._UpReadOnly = cI.Up(), cI._DownReadOnly = cI.Down(), cI._LeftHandedForwardReadOnly = cI.Forward(!1), cI._RightHandedForwardReadOnly = cI.Forward(!0), cI._LeftHandedBackwardReadOnly = cI.Backward(!1), cI._RightHandedBackwardReadOnly = cI.Backward(!0), cI._RightReadOnly = cI.Right(), cI._LeftReadOnly = cI.Left(), cI._ZeroReadOnly = cI.Zero(), cI._OneReadOnly = cI.One();
    class zI {
      get x() {
        return this._x
      }
      set x(II) {
        this._x = II, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(II) {
        this._y = II, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(II) {
        this._z = II, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(II) {
        this._w = II, this._isDirty = !0
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = II, this._y = RI, this._z = sI, this._w = WI
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let II = lI(this._x);
        return II = 397 * II ^ lI(this._y), II = 397 * II ^ lI(this._z), II = 397 * II ^ lI(this._w), II
      }
      AeI() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(II, RI) {
        return void 0 === RI && (RI = 0), II[RI] = this._x, II[RI + 1] = this._y, II[RI + 2] = this._z, II[RI + 3] = this._w, this
      }
      eA(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return zI.FromArrayToRef(II, RI, this), this
      }
      addInPlace(II) {
        return this.x += II._x, this.y += II._y, this.z += II._z, this.w += II._w, this
      }
      addInPlaceFromFloats(II, RI, sI, WI) {
        return this.x += II, this.y += RI, this.z += sI, this.w += WI, this
      }
      add(II) {
        return new zI(this._x + II.x, this._y + II.y, this._z + II.z, this._w + II.w)
      }
      addToRef(II, RI) {
        return RI.x = this._x + II.x, RI.y = this._y + II.y, RI.z = this._z + II.z, RI.w = this._w + II.w, RI
      }
      MOI(II) {
        return this.x -= II.x, this.y -= II.y, this.z -= II.z, this.w -= II.w, this
      }
      subtract(II) {
        return new zI(this._x - II.x, this._y - II.y, this._z - II.z, this._w - II.w)
      }
      subtractToRef(II, RI) {
        return RI.x = this._x - II.x, RI.y = this._y - II.y, RI.z = this._z - II.z, RI.w = this._w - II.w, RI
      }
      subtractFromFloats(II, RI, sI, WI) {
        return new zI(this._x - II, this._y - RI, this._z - sI, this._w - WI)
      }
      subtractFromFloatsToRef(II, RI, sI, WI, QI) {
        return QI.x = this._x - II, QI.y = this._y - RI, QI.z = this._z - sI, QI.w = this._w - WI, QI
      }
      gq() {
        return new zI(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(II) {
        return II.x = -this._x, II.y = -this._y, II.z = -this._z, II.w = -this._w, II
      }
      scaleInPlace(II) {
        return this.x *= II, this.y *= II, this.z *= II, this.w *= II, this
      }
      scale(II) {
        return new zI(this._x * II, this._y * II, this._z * II, this._w * II)
      }
      scaleToRef(II, RI) {
        return RI.x = this._x * II, RI.y = this._y * II, RI.z = this._z * II, RI.w = this._w * II, RI
      }
      scaleAndAddToRef(II, RI) {
        return RI.x += this._x * II, RI.y += this._y * II, RI.z += this._z * II, RI.w += this._w * II, RI
      }
      equals(II) {
        return II && this._x === II.x && this._y === II.y && this._z === II.z && this._w === II.w
      }
      equalsWithEpsilon(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.c;
        return II && (0, gI.WithinEpsilon)(this._x, II.x, RI) && (0, gI.WithinEpsilon)(this._y, II.y, RI) && (0, gI.WithinEpsilon)(this._z, II.z, RI) && (0, gI.WithinEpsilon)(this._w, II.w, RI)
      }
      BOI(II, RI, sI, WI) {
        return this._x === II && this._y === RI && this._z === sI && this._w === WI
      }
      multiplyInPlace(II) {
        return this.x *= II.x, this.y *= II.y, this.z *= II.z, this.w *= II.w, this
      }
      multiply(II) {
        return new zI(this._x * II.x, this._y * II.y, this._z * II.z, this._w * II.w)
      }
      multiplyToRef(II, RI) {
        return RI.x = this._x * II.x, RI.y = this._y * II.y, RI.z = this._z * II.z, RI.w = this._w * II.w, RI
      }
      multiplyByFloats(II, RI, sI, WI) {
        return new zI(this._x * II, this._y * RI, this._z * sI, this._w * WI)
      }
      divide(II) {
        return new zI(this._x / II.x, this._y / II.y, this._z / II.z, this._w / II.w)
      }
      divideToRef(II, RI) {
        return RI.x = this._x / II.x, RI.y = this._y / II.y, RI.z = this._z / II.z, RI.w = this._w / II.w, RI
      }
      divideInPlace(II) {
        return this.divideToRef(II, this)
      }
      minimizeInPlace(II) {
        return II.x < this._x && (this.x = II.x), II.y < this._y && (this.y = II.y), II.z < this._z && (this.z = II.z), II.w < this._w && (this.w = II.w), this
      }
      maximizeInPlace(II) {
        return II.x > this._x && (this.x = II.x), II.y > this._y && (this.y = II.y), II.z > this._z && (this.z = II.z), II.w > this._w && (this.w = II.w), this
      }
      minimizeInPlaceFromFloats(II, RI, sI, WI) {
        return this.x = Math.min(II, this._x), this.y = Math.min(RI, this._y), this.z = Math.min(sI, this._z), this.w = Math.min(WI, this._w), this
      }
      maximizeInPlaceFromFloats(II, RI, sI, WI) {
        return this.x = Math.max(II, this._x), this.y = Math.max(RI, this._y), this.z = Math.max(sI, this._z), this.w = Math.max(WI, this._w), this
      }
      floorToRef(II) {
        return II.x = Math.floor(this._x), II.y = Math.floor(this._y), II.z = Math.floor(this._z), II.w = Math.floor(this._w), II
      }
      floor() {
        return new zI(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(II) {
        return II.x = this._x - Math.floor(this._x), II.y = this._y - Math.floor(this._y), II.z = this._z - Math.floor(this._z), II.w = this._w - Math.floor(this._w), II
      }
      fract() {
        return new zI(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(II) {
        return 0 === II || 1 === II ? this : this.scaleInPlace(1 / II)
      }
      normalizeToNew() {
        return this.normalizeToRef(new zI)
      }
      normalizeToRef(II) {
        const RI = this.length();
        return 0 === RI || 1 === RI ? (II.x = this._x, II.y = this._y, II.z = this._z, II.w = this._w, II) : this.scaleToRef(1 / RI, II)
      }
      toVector3() {
        return new cI(this._x, this._y, this._z)
      }
      clone() {
        return new zI(this._x, this._y, this._z, this._w)
      }
      VV(II) {
        return this.x = II.x, this.y = II.y, this.z = II.z, this.w = II.w, this
      }
      GsI(II, RI, sI, WI) {
        return this.x = II, this.y = RI, this.z = sI, this.w = WI, this
      }
      set(II, RI, sI, WI) {
        return this.GsI(II, RI, sI, WI)
      }
      qsI(II) {
        return this.x = this.y = this.z = this.w = II, this
      }
      dot(II) {
        return this._x * II.x + this._y * II.y + this._z * II.z + this._w * II.w
      }
      static FromArray(II, RI) {
        return RI || (RI = 0), new zI(II[RI], II[RI + 1], II[RI + 2], II[RI + 3])
      }
      static FromArrayToRef(II, RI, sI) {
        return sI.x = II[RI], sI.y = II[RI + 1], sI.z = II[RI + 2], sI.w = II[RI + 3], sI
      }
      static FromFloatArrayToRef(II, RI, sI) {
        return zI.FromArrayToRef(II, RI, sI), sI
      }
      static FromFloatsToRef(II, RI, sI, WI, QI) {
        return QI.x = II, QI.y = RI, QI.z = sI, QI.w = WI, QI
      }
      static Zero() {
        return new zI(0, 0, 0, 0)
      }
      static One() {
        return new zI(1, 1, 1, 1)
      }
      static Random() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new zI((0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI))
      }
      static RandomToRef() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        return sI.x = (0, gI.RandomRange)(II, RI), sI.y = (0, gI.RandomRange)(II, RI), sI.z = (0, gI.RandomRange)(II, RI), sI.w = (0, gI.RandomRange)(II, RI), sI
      }
      static Clamp(II, RI, sI) {
        return zI.ClampToRef(II, RI, sI, new zI)
      }
      static ClampToRef(II, RI, sI, WI) {
        return WI.x = (0, gI.Clamp)(II.x, RI.x, sI.x), WI.y = (0, gI.Clamp)(II.y, RI.y, sI.y), WI.z = (0, gI.Clamp)(II.z, RI.z, sI.z), WI.w = (0, gI.Clamp)(II.w, RI.w, sI.w), WI
      }
      static CheckExtends(II, RI, sI) {
        RI.minimizeInPlace(II), sI.maximizeInPlace(II)
      }
      static get ZeroReadOnly() {
        return zI._ZeroReadOnly
      }
      static Normalize(II) {
        return zI.NormalizeToRef(II, new zI)
      }
      static NormalizeToRef(II, RI) {
        return II.normalizeToRef(RI), RI
      }
      static Minimize(II, RI) {
        const sI = new zI;
        return sI.VV(II), sI.minimizeInPlace(RI), sI
      }
      static Maximize(II, RI) {
        const sI = new zI;
        return sI.VV(II), sI.maximizeInPlace(RI), sI
      }
      static Distance(II, RI) {
        return Math.sqrt(zI.DistanceSquared(II, RI))
      }
      static DistanceSquared(II, RI) {
        const sI = II.x - RI.x,
          WI = II.y - RI.y,
          QI = II.z - RI.z,
          TI = II.w - RI.w;
        return sI * sI + WI * WI + QI * QI + TI * TI
      }
      static Center(II, RI) {
        return zI.CenterToRef(II, RI, new zI)
      }
      static CenterToRef(II, RI, sI) {
        return sI.x = (II.x + RI.x) / 2, sI.y = (II.y + RI.y) / 2, sI.z = (II.z + RI.z) / 2, sI.w = (II.w + RI.w) / 2, sI
      }
      static TransformCoordinates(II, RI) {
        return zI.TransformCoordinatesToRef(II, RI, new zI)
      }
      static TransformCoordinatesToRef(II, RI, sI) {
        return zI.TransformCoordinatesFromFloatsToRef(II._x, II._y, II._z, RI, sI), sI
      }
      static TransformCoordinatesFromFloatsToRef(II, RI, sI, WI, QI) {
        const TI = WI.m,
          eI = II * TI[0] + RI * TI[4] + sI * TI[8] + TI[12],
          gI = II * TI[1] + RI * TI[5] + sI * TI[9] + TI[13],
          MI = II * TI[2] + RI * TI[6] + sI * TI[10] + TI[14],
          OI = II * TI[3] + RI * TI[7] + sI * TI[11] + TI[15];
        return QI.x = eI, QI.y = gI, QI.z = MI, QI.w = OI, QI
      }
      static TransformNormal(II, RI) {
        return zI.TransformNormalToRef(II, RI, new zI)
      }
      static TransformNormalToRef(II, RI, sI) {
        const WI = RI.m,
          QI = II.x * WI[0] + II.y * WI[4] + II.z * WI[8],
          TI = II.x * WI[1] + II.y * WI[5] + II.z * WI[9],
          eI = II.x * WI[2] + II.y * WI[6] + II.z * WI[10];
        return sI.x = QI, sI.y = TI, sI.z = eI, sI.w = II.w, sI
      }
      static TransformNormalFromFloatsToRef(II, RI, sI, WI, QI, TI) {
        const eI = QI.m;
        return TI.x = II * eI[0] + RI * eI[4] + sI * eI[8], TI.y = II * eI[1] + RI * eI[5] + sI * eI[9], TI.z = II * eI[2] + RI * eI[6] + sI * eI[10], TI.w = WI, TI
      }
      static FromVector3(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new zI(II._x, II._y, II._z, RI)
      }
      static Dot(II, RI) {
        return II.x * RI.x + II.y * RI.y + II.z * RI.z + II.w * RI.w
      }
    }
    zI._V8PerformanceHack = new zI(.5, .5, .5, .5), zI._ZeroReadOnly = zI.Zero();
    class JI {
      get x() {
        return this._x
      }
      set x(II) {
        this._x = II, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(II) {
        this._y = II, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(II) {
        this._z = II, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(II) {
        this._w = II, this._isDirty = !0
      }
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = II, this._y = RI, this._z = sI, this._w = WI
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let II = lI(this._x);
        return II = 397 * II ^ lI(this._y), II = 397 * II ^ lI(this._z), II = 397 * II ^ lI(this._w), II
      }
      AeI() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return II[RI] = this._x, II[RI + 1] = this._y, II[RI + 2] = this._z, II[RI + 3] = this._w, this
      }
      eA(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return JI.FromArrayToRef(II, RI, this)
      }
      equals(II) {
        return II && this._x === II._x && this._y === II._y && this._z === II._z && this._w === II._w
      }
      equalsWithEpsilon(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.c;
        return II && (0, gI.WithinEpsilon)(this._x, II._x, RI) && (0, gI.WithinEpsilon)(this._y, II._y, RI) && (0, gI.WithinEpsilon)(this._z, II._z, RI) && (0, gI.WithinEpsilon)(this._w, II._w, RI)
      }
      isApprox(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WI.c;
        return II && ((0, gI.WithinEpsilon)(this._x, II._x, RI) && (0, gI.WithinEpsilon)(this._y, II._y, RI) && (0, gI.WithinEpsilon)(this._z, II._z, RI) && (0, gI.WithinEpsilon)(this._w, II._w, RI) || (0, gI.WithinEpsilon)(this._x, -II._x, RI) && (0, gI.WithinEpsilon)(this._y, -II._y, RI) && (0, gI.WithinEpsilon)(this._z, -II._z, RI) && (0, gI.WithinEpsilon)(this._w, -II._w, RI))
      }
      clone() {
        return new JI(this._x, this._y, this._z, this._w)
      }
      VV(II) {
        return this._x = II._x, this._y = II._y, this._z = II._z, this._w = II._w, this._isDirty = !0, this
      }
      GsI(II, RI, sI, WI) {
        return this._x = II, this._y = RI, this._z = sI, this._w = WI, this._isDirty = !0, this
      }
      set(II, RI, sI, WI) {
        return this.GsI(II, RI, sI, WI)
      }
      qsI(II) {
        return this.GsI(II, II, II, II)
      }
      add(II) {
        return new JI(this._x + II._x, this._y + II._y, this._z + II._z, this._w + II._w)
      }
      addInPlace(II) {
        return this._x += II._x, this._y += II._y, this._z += II._z, this._w += II._w, this._isDirty = !0, this
      }
      addToRef(II, RI) {
        return RI._x = this._x + II._x, RI._y = this._y + II._y, RI._z = this._z + II._z, RI._w = this._w + II._w, RI._isDirty = !0, RI
      }
      addInPlaceFromFloats(II, RI, sI, WI) {
        return this._x += II, this._y += RI, this._z += sI, this._w += WI, this._isDirty = !0, this
      }
      subtractToRef(II, RI) {
        return RI._x = this._x - II._x, RI._y = this._y - II._y, RI._z = this._z - II._z, RI._w = this._w - II._w, RI._isDirty = !0, RI
      }
      subtractFromFloats(II, RI, sI, WI) {
        return this.subtractFromFloatsToRef(II, RI, sI, WI, new JI)
      }
      subtractFromFloatsToRef(II, RI, sI, WI, QI) {
        return QI._x = this._x - II, QI._y = this._y - RI, QI._z = this._z - sI, QI._w = this._w - WI, QI._isDirty = !0, QI
      }
      subtract(II) {
        return new JI(this._x - II._x, this._y - II._y, this._z - II._z, this._w - II._w)
      }
      MOI(II) {
        return this._x -= II._x, this._y -= II._y, this._z -= II._z, this._w -= II._w, this._isDirty = !0, this
      }
      scale(II) {
        return new JI(this._x * II, this._y * II, this._z * II, this._w * II)
      }
      scaleToRef(II, RI) {
        return RI._x = this._x * II, RI._y = this._y * II, RI._z = this._z * II, RI._w = this._w * II, RI._isDirty = !0, RI
      }
      scaleInPlace(II) {
        return this._x *= II, this._y *= II, this._z *= II, this._w *= II, this._isDirty = !0, this
      }
      scaleAndAddToRef(II, RI) {
        return RI._x += this._x * II, RI._y += this._y * II, RI._z += this._z * II, RI._w += this._w * II, RI._isDirty = !0, RI
      }
      multiply(II) {
        const RI = new JI(0, 0, 0, 1);
        return this.multiplyToRef(II, RI), RI
      }
      multiplyToRef(II, RI) {
        const sI = this._x * II._w + this._y * II._z - this._z * II._y + this._w * II._x,
          WI = -this._x * II._z + this._y * II._w + this._z * II._x + this._w * II._y,
          QI = this._x * II._y - this._y * II._x + this._z * II._w + this._w * II._z,
          TI = -this._x * II._x - this._y * II._y - this._z * II._z + this._w * II._w;
        return RI.GsI(sI, WI, QI, TI), RI
      }
      multiplyInPlace(II) {
        return this.multiplyToRef(II, this)
      }
      multiplyByFloats(II, RI, sI, WI) {
        return this._x *= II, this._y *= RI, this._z *= sI, this._w *= WI, this._isDirty = !0, this
      }
      divide(II) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(II, RI) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(II) {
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
      gq() {
        return this.negateToRef(new JI)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(II) {
        return II._x = -this._x, II._y = -this._y, II._z = -this._z, II._w = -this._w, II._isDirty = !0, II
      }
      BOI(II, RI, sI, WI) {
        return this._x === II && this._y === RI && this._z === sI && this._w === WI
      }
      floorToRef(II) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(II) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(II) {
        return II.GsI(-this._x, -this._y, -this._z, this._w), II
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new JI(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const II = this.conjugate(),
          RI = this.lengthSquared();
        return 0 == RI || 1 == RI || II.scaleInPlace(1 / RI), II
      }
      invertInPlace() {
        this.conjugateInPlace();
        const II = this.lengthSquared();
        return 0 == II || 1 == II || this.scaleInPlace(1 / II), this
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
      normalizeFromLength(II) {
        return 0 === II || 1 === II ? this : this.scaleInPlace(1 / II)
      }
      normalizeToNew() {
        const II = new JI(0, 0, 0, 1);
        return this.normalizeToRef(II), II
      }
      normalizeToRef(II) {
        const RI = this.length();
        return 0 === RI || 1 === RI ? II.GsI(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / RI, II)
      }
      toEulerAngles() {
        const II = cI.Zero();
        return this.toEulerAnglesToRef(II), II
      }
      toEulerAnglesToRef(II) {
        const RI = this._z,
          sI = this._x,
          WI = this._y,
          QI = this._w,
          TI = WI * RI - sI * QI,
          eI = .4999999;
        if (TI < -eI) II._y = 2 * Math.atan2(WI, QI), II._x = Math.PI / 2, II._z = 0, II._isDirty = !0;
        else if (TI > eI) II._y = 2 * Math.atan2(WI, QI), II._x = -Math.PI / 2, II._z = 0, II._isDirty = !0;
        else {
          const eI = QI * QI,
            gI = RI * RI,
            MI = sI * sI,
            OI = WI * WI;
          II._z = Math.atan2(2 * (sI * WI + RI * QI), -gI - MI + OI + eI), II._x = Math.asin(-2 * TI), II._y = Math.atan2(2 * (RI * sI + WI * QI), gI - MI - OI + eI), II._isDirty = !0
        }
        return II
      }
      toAlphaBetaGammaToRef(II) {
        const RI = this._z,
          sI = this._x,
          WI = this._y,
          QI = this._w,
          TI = Math.sqrt(sI * sI + WI * WI),
          eI = Math.sqrt(RI * RI + QI * QI),
          gI = 2 * Math.atan2(TI, eI),
          MI = 2 * Math.atan2(RI, QI),
          OI = 2 * Math.atan2(WI, sI),
          lI = (MI + OI) / 2,
          AI = (MI - OI) / 2;
        return II.set(AI, gI, lI), II
      }
      toRotationMatrix(II) {
        return qI.FromQuaternionToRef(this, II), II
      }
      fromRotationMatrix(II) {
        return JI.FromRotationMatrixToRef(II, this), this
      }
      dot(II) {
        return this._x * II._x + this._y * II._y + this._z * II._z + this._w * II._w
      }
      toAxisAngle() {
        const II = cI.Zero();
        return {
          axis: II,
          angle: this.toAxisAngleToRef(II)
        }
      }
      toAxisAngleToRef(II) {
        let RI;
        const sI = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          WI = this._w;
        return sI > 0 ? (RI = 2 * Math.atan2(sI, WI), II.set(this._x / sI, this._y / sI, this._z / sI)) : (RI = 0, II.set(1, 0, 0)), RI
      }
      static FromRotationMatrix(II) {
        const RI = new JI;
        return JI.FromRotationMatrixToRef(II, RI), RI
      }
      static FromRotationMatrixToRef(II, RI) {
        const sI = II.m,
          WI = sI[0],
          QI = sI[4],
          TI = sI[8],
          eI = sI[1],
          gI = sI[5],
          MI = sI[9],
          OI = sI[2],
          lI = sI[6],
          AI = sI[10],
          cI = WI + gI + AI;
        let zI;
        return cI > 0 ? (zI = .5 / Math.sqrt(cI + 1), RI._w = .25 / zI, RI._x = (lI - MI) * zI, RI._y = (TI - OI) * zI, RI._z = (eI - QI) * zI, RI._isDirty = !0) : WI > gI && WI > AI ? (zI = 2 * Math.sqrt(1 + WI - gI - AI), RI._w = (lI - MI) / zI, RI._x = .25 * zI, RI._y = (QI + eI) / zI, RI._z = (TI + OI) / zI, RI._isDirty = !0) : gI > AI ? (zI = 2 * Math.sqrt(1 + gI - WI - AI), RI._w = (TI - OI) / zI, RI._x = (QI + eI) / zI, RI._y = .25 * zI, RI._z = (MI + lI) / zI, RI._isDirty = !0) : (zI = 2 * Math.sqrt(1 + AI - WI - gI), RI._w = (eI - QI) / zI, RI._x = (TI + OI) / zI, RI._y = (MI + lI) / zI, RI._z = .25 * zI, RI._isDirty = !0), RI
      }
      static Dot(II, RI) {
        return II._x * RI._x + II._y * RI._y + II._z * RI._z + II._w * RI._w
      }
      static AreClose(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const WI = JI.Dot(II, RI);
        return 1 - WI * WI <= sI
      }
      static SmoothToRef(II, RI, sI, WI, QI) {
        let TI = 0 === WI ? 1 : sI / WI;
        return TI = (0, gI.Clamp)(TI, 0, 1), JI.SlerpToRef(II, RI, TI, QI), QI
      }
      static Zero() {
        return new JI(0, 0, 0, 0)
      }
      static Inverse(II) {
        return new JI(-II._x, -II._y, -II._z, II._w)
      }
      static InverseToRef(II, RI) {
        return RI.set(-II._x, -II._y, -II._z, II._w), RI
      }
      static Identity() {
        return new JI(0, 0, 0, 1)
      }
      static IsIdentity(II) {
        return II && 0 === II._x && 0 === II._y && 0 === II._z && 1 === II._w
      }
      static RotationAxis(II, RI) {
        return JI.RotationAxisToRef(II, RI, new JI)
      }
      static RotationAxisToRef(II, RI, sI) {
        sI._w = Math.cos(RI / 2);
        const WI = Math.sin(RI / 2) / II.length();
        return sI._x = II._x * WI, sI._y = II._y * WI, sI._z = II._z * WI, sI._isDirty = !0, sI
      }
      static FromArray(II, RI) {
        return RI || (RI = 0), new JI(II[RI], II[RI + 1], II[RI + 2], II[RI + 3])
      }
      static FromArrayToRef(II, RI, sI) {
        return sI._x = II[RI], sI._y = II[RI + 1], sI._z = II[RI + 2], sI._w = II[RI + 3], sI._isDirty = !0, sI
      }
      static FromFloatsToRef(II, RI, sI, WI, QI) {
        return QI.GsI(II, RI, sI, WI), QI
      }
      static FromEulerAngles(II, RI, sI) {
        const WI = new JI;
        return JI.RotationYawPitchRollToRef(RI, II, sI, WI), WI
      }
      static FromEulerAnglesToRef(II, RI, sI, WI) {
        return JI.RotationYawPitchRollToRef(RI, II, sI, WI), WI
      }
      static FromEulerVector(II) {
        const RI = new JI;
        return JI.RotationYawPitchRollToRef(II._y, II._x, II._z, RI), RI
      }
      static FromEulerVectorToRef(II, RI) {
        return JI.RotationYawPitchRollToRef(II._y, II._x, II._z, RI), RI
      }
      static FromUnitVectorsToRef(II, RI, sI) {
        let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WI.c;
        const TI = cI.Dot(II, RI) + 1;
        return TI < QI ? Math.abs(II.x) > Math.abs(II.z) ? sI.set(-II.y, II.x, 0, 0) : sI.set(0, -II.z, II.y, 0) : (cI.CrossToRef(II, RI, wI.VJ[0]), sI.set(wI.VJ[0].x, wI.VJ[0].y, wI.VJ[0].z, TI)), sI.normalize()
      }
      static RotationYawPitchRoll(II, RI, sI) {
        const WI = new JI;
        return JI.RotationYawPitchRollToRef(II, RI, sI, WI), WI
      }
      static RotationYawPitchRollToRef(II, RI, sI, WI) {
        const QI = .5 * sI,
          TI = .5 * RI,
          eI = .5 * II,
          gI = Math.sin(QI),
          MI = Math.cos(QI),
          OI = Math.sin(TI),
          lI = Math.cos(TI),
          AI = Math.sin(eI),
          cI = Math.cos(eI);
        return WI._x = cI * OI * MI + AI * lI * gI, WI._y = AI * lI * MI - cI * OI * gI, WI._z = cI * lI * gI - AI * OI * MI, WI._w = cI * lI * MI + AI * OI * gI, WI._isDirty = !0, WI
      }
      static RotationAlphaBetaGamma(II, RI, sI) {
        const WI = new JI;
        return JI.RotationAlphaBetaGammaToRef(II, RI, sI, WI), WI
      }
      static RotationAlphaBetaGammaToRef(II, RI, sI, WI) {
        const QI = .5 * (sI + II),
          TI = .5 * (sI - II),
          eI = .5 * RI;
        return WI._x = Math.cos(TI) * Math.sin(eI), WI._y = Math.sin(TI) * Math.sin(eI), WI._z = Math.sin(QI) * Math.cos(eI), WI._w = Math.cos(QI) * Math.cos(eI), WI._isDirty = !0, WI
      }
      static RotationQuaternionFromAxis(II, RI, sI) {
        const WI = new JI(0, 0, 0, 0);
        return JI.RotationQuaternionFromAxisToRef(II, RI, sI, WI), WI
      }
      static RotationQuaternionFromAxisToRef(II, RI, sI, WI) {
        const QI = XI.Matrix[0];
        return II = II.normalizeToRef(XI.VJ[0]), RI = RI.normalizeToRef(XI.VJ[1]), sI = sI.normalizeToRef(XI.VJ[2]), qI.FromXYZAxesToRef(II, RI, sI, QI), JI.FromRotationMatrixToRef(QI, WI), WI
      }
      static FromLookDirectionLH(II, RI) {
        const sI = new JI;
        return JI.FromLookDirectionLHToRef(II, RI, sI), sI
      }
      static FromLookDirectionLHToRef(II, RI, sI) {
        const WI = XI.Matrix[0];
        return qI.LookDirectionLHToRef(II, RI, WI), JI.FromRotationMatrixToRef(WI, sI), sI
      }
      static FromLookDirectionRH(II, RI) {
        const sI = new JI;
        return JI.FromLookDirectionRHToRef(II, RI, sI), sI
      }
      static FromLookDirectionRHToRef(II, RI, sI) {
        const WI = XI.Matrix[0];
        return qI.LookDirectionRHToRef(II, RI, WI), JI.FromRotationMatrixToRef(WI, sI)
      }
      static Slerp(II, RI, sI) {
        const WI = JI.Identity();
        return JI.SlerpToRef(II, RI, sI, WI), WI
      }
      static SlerpToRef(II, RI, sI, WI) {
        let QI, TI, eI = II._x * RI._x + II._y * RI._y + II._z * RI._z + II._w * RI._w,
          gI = !1;
        if (eI < 0 && (gI = !0, eI = -eI), eI > .999999) TI = 1 - sI, QI = gI ? -sI : sI;
        else {
          const II = Math.acos(eI),
            RI = 1 / Math.sin(II);
          TI = Math.sin((1 - sI) * II) * RI, QI = gI ? -Math.sin(sI * II) * RI : Math.sin(sI * II) * RI
        }
        return WI._x = TI * II._x + QI * RI._x, WI._y = TI * II._y + QI * RI._y, WI._z = TI * II._z + QI * RI._z, WI._w = TI * II._w + QI * RI._w, WI._isDirty = !0, WI
      }
      static Hermite(II, RI, sI, WI, QI) {
        const TI = QI * QI,
          eI = QI * TI,
          gI = 2 * eI - 3 * TI + 1,
          MI = -2 * eI + 3 * TI,
          OI = eI - 2 * TI + QI,
          lI = eI - TI,
          AI = II._x * gI + sI._x * MI + RI._x * OI + WI._x * lI,
          cI = II._y * gI + sI._y * MI + RI._y * OI + WI._y * lI,
          zI = II._z * gI + sI._z * MI + RI._z * OI + WI._z * lI,
          qI = II._w * gI + sI._w * MI + RI._w * OI + WI._w * lI;
        return new JI(AI, cI, zI, qI)
      }
      static Hermite1stDerivative(II, RI, sI, WI, QI) {
        const TI = new JI;
        return this.Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI), TI
      }
      static Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI) {
        const eI = QI * QI;
        return TI._x = 6 * (eI - QI) * II._x + (3 * eI - 4 * QI + 1) * RI._x + 6 * (-eI + QI) * sI._x + (3 * eI - 2 * QI) * WI._x, TI._y = 6 * (eI - QI) * II._y + (3 * eI - 4 * QI + 1) * RI._y + 6 * (-eI + QI) * sI._y + (3 * eI - 2 * QI) * WI._y, TI._z = 6 * (eI - QI) * II._z + (3 * eI - 4 * QI + 1) * RI._z + 6 * (-eI + QI) * sI._z + (3 * eI - 2 * QI) * WI._z, TI._w = 6 * (eI - QI) * II._w + (3 * eI - 4 * QI + 1) * RI._w + 6 * (-eI + QI) * sI._w + (3 * eI - 2 * QI) * WI._w, TI._isDirty = !0, TI
      }
      static Normalize(II) {
        const RI = JI.Zero();
        return JI.NormalizeToRef(II, RI), RI
      }
      static NormalizeToRef(II, RI) {
        return II.normalizeToRef(RI), RI
      }
      static Clamp(II, RI, sI) {
        const WI = new JI;
        return JI.ClampToRef(II, RI, sI, WI), WI
      }
      static ClampToRef(II, RI, sI, WI) {
        return WI.GsI((0, gI.Clamp)(II.x, RI.x, sI.x), (0, gI.Clamp)(II.y, RI.y, sI.y), (0, gI.Clamp)(II.z, RI.z, sI.z), (0, gI.Clamp)(II.w, RI.w, sI.w))
      }
      static Random() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new JI((0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI))
      }
      static RandomToRef() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).GsI((0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI), (0, gI.RandomRange)(II, RI))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(II, RI) {
        return Math.sqrt(JI.DistanceSquared(II, RI))
      }
      static DistanceSquared(II, RI) {
        const sI = II.x - RI.x,
          WI = II.y - RI.y,
          QI = II.z - RI.z,
          TI = II.w - RI.w;
        return sI * sI + WI * WI + QI * QI + TI * TI
      }
      static Center(II, RI) {
        return JI.CenterToRef(II, RI, JI.Zero())
      }
      static CenterToRef(II, RI, sI) {
        return sI.GsI((II.x + RI.x) / 2, (II.y + RI.y) / 2, (II.z + RI.z) / 2, (II.w + RI.w) / 2)
      }
    }
    JI._V8PerformanceHack = new JI(.5, .5, .5, .5);
    class qI {
      static get Use64Bits() {
        return TI.d.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = MI.k._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = II, this._isIdentity3x2 = II || sI, this._isIdentityDirty = !this._isIdentity && RI, this._isIdentity3x2Dirty = !this._isIdentity3x2 && WI
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, TI.d.MatrixTrackPrecisionChange && TI.d.MatrixTrackedMatrices.push(this), this._m = new TI.d.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const II = this._m;
          this._isIdentity = 1 === II[0] && 0 === II[1] && 0 === II[2] && 0 === II[3] && 0 === II[4] && 1 === II[5] && 0 === II[6] && 0 === II[7] && 0 === II[8] && 0 === II[9] && 1 === II[10] && 0 === II[11] && 0 === II[12] && 0 === II[13] && 0 === II[14] && 1 === II[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const II = this._m,
          RI = II[0],
          sI = II[1],
          WI = II[2],
          QI = II[3],
          TI = II[4],
          eI = II[5],
          gI = II[6],
          MI = II[7],
          OI = II[8],
          lI = II[9],
          AI = II[10],
          cI = II[11],
          zI = II[12],
          JI = II[13],
          qI = II[14],
          XI = II[15],
          wI = AI * XI - qI * cI,
          EI = lI * XI - JI * cI,
          kI = lI * qI - JI * AI,
          bI = OI * XI - zI * cI,
          xI = OI * qI - AI * zI,
          SI = OI * JI - zI * lI;
        return RI * +(eI * wI - gI * EI + MI * kI) + sI * -(TI * wI - gI * bI + MI * xI) + WI * +(TI * EI - eI * bI + MI * SI) + QI * -(TI * kI - eI * xI + gI * SI)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!II) return this._m;
        const sI = this._m;
        for (let WI = 0; WI < 16; WI++) II[RI + WI] = sI[WI];
        return this
      }
      AeI() {
        return this._m
      }
      eA(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return qI.FromArrayToRef(II, RI, this)
      }
      GsI() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return qI.FromArrayToRef(RI, 0, this)
      }
      set() {
        const II = this._m;
        for (let RI = 0; RI < 16; RI++) II[RI] = RI < 0 || arguments.length <= RI ? void 0 : arguments[RI];
        return this.markAsUpdated(), this
      }
      qsI(II) {
        const RI = this._m;
        for (let sI = 0; sI < 16; sI++) RI[sI] = II;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return qI.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(II) {
        const RI = new qI;
        return this.addToRef(II, RI), RI
      }
      addToRef(II, RI) {
        const sI = this._m,
          WI = RI._m,
          QI = II.m;
        for (let TI = 0; TI < 16; TI++) WI[TI] = sI[TI] + QI[TI];
        return RI.markAsUpdated(), RI
      }
      addToSelf(II) {
        const RI = this._m,
          sI = II.m;
        return RI[0] += sI[0], RI[1] += sI[1], RI[2] += sI[2], RI[3] += sI[3], RI[4] += sI[4], RI[5] += sI[5], RI[6] += sI[6], RI[7] += sI[7], RI[8] += sI[8], RI[9] += sI[9], RI[10] += sI[10], RI[11] += sI[11], RI[12] += sI[12], RI[13] += sI[13], RI[14] += sI[14], RI[15] += sI[15], this.markAsUpdated(), this
      }
      addInPlace(II) {
        const RI = this._m,
          sI = II.m;
        for (let WI = 0; WI < 16; WI++) RI[WI] += sI[WI];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const II = this._m;
        for (let RI = 0; RI < 16; RI++) II[RI] += RI < 0 || arguments.length <= RI ? void 0 : arguments[RI];
        return this.markAsUpdated(), this
      }
      subtract(II) {
        const RI = this._m,
          sI = II.m;
        for (let WI = 0; WI < 16; WI++) RI[WI] -= sI[WI];
        return this.markAsUpdated(), this
      }
      subtractToRef(II, RI) {
        const sI = this._m,
          WI = II.m,
          QI = RI._m;
        for (let TI = 0; TI < 16; TI++) QI[TI] = sI[TI] - WI[TI];
        return RI.markAsUpdated(), RI
      }
      MOI(II) {
        const RI = this._m,
          sI = II.m;
        for (let WI = 0; WI < 16; WI++) RI[WI] -= sI[WI];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return this.subtractFromFloatsToRef(...RI, new qI)
      }
      subtractFromFloatsToRef() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        const WI = RI.pop(),
          QI = this._m,
          TI = WI._m,
          eI = RI;
        for (let gI = 0; gI < 16; gI++) TI[gI] = QI[gI] - eI[gI];
        return WI.markAsUpdated(), WI
      }
      invertToRef(II) {
        return !0 === this._isIdentity ? (qI.IdentityToRef(II), II) : ((0, MI.g)(this, II.AeI()) ? II.markAsUpdated() : II.VV(this), II)
      }
      addAtIndex(II, RI) {
        return this._m[II] += RI, this.markAsUpdated(), this
      }
      multiplyAtIndex(II, RI) {
        return this._m[II] *= RI, this.markAsUpdated(), this
      }
      setTranslationFromFloats(II, RI, sI) {
        return this._m[12] = II, this._m[13] = RI, this._m[14] = sI, this.markAsUpdated(), this
      }
      addTranslationFromFloats(II, RI, sI) {
        return this._m[12] += II, this._m[13] += RI, this._m[14] += sI, this.markAsUpdated(), this
      }
      setTranslation(II) {
        return this.setTranslationFromFloats(II._x, II._y, II._z)
      }
      getTranslation() {
        return new cI(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(II) {
        return II.x = this._m[12], II.y = this._m[13], II.z = this._m[14], II
      }
      removeRotationAndScaling() {
        const II = this.m;
        return qI.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, II[12], II[13], II[14], II[15], this), this._updateIdentityStatus(0 === II[12] && 0 === II[13] && 0 === II[14] && 1 === II[15]), this
      }
      VV(II) {
        II.copyToArray(this._m);
        const RI = II;
        return this.updateFlag = RI.updateFlag, this._updateIdentityStatus(RI._isIdentity, RI._isIdentityDirty, RI._isIdentity3x2, RI._isIdentity3x2Dirty), this
      }
      copyToArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, MI.d)(this, II, RI), this
      }
      multiply(II) {
        const RI = new qI;
        return this.multiplyToRef(II, RI), RI
      }
      multiplyInPlace(II) {
        const RI = this._m,
          sI = II.m;
        for (let WI = 0; WI < 16; WI++) RI[WI] *= sI[WI];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const II = this._m;
        for (let RI = 0; RI < 16; RI++) II[RI] *= RI < 0 || arguments.length <= RI ? void 0 : arguments[RI];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        const WI = RI.pop(),
          QI = this._m,
          TI = WI._m,
          eI = RI;
        for (let gI = 0; gI < 16; gI++) TI[gI] = QI[gI] * eI[gI];
        return WI.markAsUpdated(), WI
      }
      multiplyToRef(II, RI) {
        return this._isIdentity ? (RI.VV(II), RI) : II._isIdentity ? (RI.VV(this), RI) : (this.multiplyToArray(II, RI._m, 0), RI.markAsUpdated(), RI)
      }
      multiplyToArray(II, RI, sI) {
        return (0, MI.n)(this, II, RI, sI), this
      }
      divide(II) {
        return this.divideToRef(II, new qI)
      }
      divideToRef(II, RI) {
        const sI = this._m,
          WI = II.m,
          QI = RI._m;
        for (let TI = 0; TI < 16; TI++) QI[TI] = sI[TI] / WI[TI];
        return RI.markAsUpdated(), RI
      }
      divideInPlace(II) {
        const RI = this._m,
          sI = II.m;
        for (let WI = 0; WI < 16; WI++) RI[WI] /= sI[WI];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(II) {
        const RI = this._m,
          sI = II.m;
        for (let WI = 0; WI < 16; WI++) RI[WI] = Math.min(RI[WI], sI[WI]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const II = this._m;
        for (let RI = 0; RI < 16; RI++) II[RI] = Math.min(II[RI], RI < 0 || arguments.length <= RI ? void 0 : arguments[RI]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(II) {
        const RI = this._m,
          sI = II.m;
        for (let WI = 0; WI < 16; WI++) RI[WI] = Math.max(RI[WI], sI[WI]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const II = this._m;
        for (let RI = 0; RI < 16; RI++) II[RI] = Math.max(II[RI], RI < 0 || arguments.length <= RI ? void 0 : arguments[RI]);
        return this.markAsUpdated(), this
      }
      gq() {
        return this.negateToRef(new qI)
      }
      negateInPlace() {
        const II = this._m;
        for (let RI = 0; RI < 16; RI++) II[RI] = -II[RI];
        return this.markAsUpdated(), this
      }
      negateToRef(II) {
        const RI = this._m,
          sI = II._m;
        for (let WI = 0; WI < 16; WI++) sI[WI] = -RI[WI];
        return II.markAsUpdated(), II
      }
      equals(II) {
        const RI = II;
        if (!RI) return !1;
        if ((this._isIdentity || RI._isIdentity) && !this._isIdentityDirty && !RI._isIdentityDirty) return this._isIdentity && RI._isIdentity;
        const sI = this.m,
          WI = RI.m;
        return sI[0] === WI[0] && sI[1] === WI[1] && sI[2] === WI[2] && sI[3] === WI[3] && sI[4] === WI[4] && sI[5] === WI[5] && sI[6] === WI[6] && sI[7] === WI[7] && sI[8] === WI[8] && sI[9] === WI[9] && sI[10] === WI[10] && sI[11] === WI[11] && sI[12] === WI[12] && sI[13] === WI[13] && sI[14] === WI[14] && sI[15] === WI[15]
      }
      equalsWithEpsilon(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = this._m,
          WI = II.m;
        for (let QI = 0; QI < 16; QI++)
          if (!(0, gI.WithinEpsilon)(sI[QI], WI[QI], RI)) return !1;
        return !0
      }
      BOI() {
        const II = this._m;
        for (let RI = 0; RI < 16; RI++)
          if (II[RI] != (RI < 0 || arguments.length <= RI ? void 0 : arguments[RI])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new qI)
      }
      floorToRef(II) {
        const RI = this._m,
          sI = II._m;
        for (let WI = 0; WI < 16; WI++) sI[WI] = Math.floor(RI[WI]);
        return II.markAsUpdated(), II
      }
      fract() {
        return this.fractToRef(new qI)
      }
      fractToRef(II) {
        const RI = this._m,
          sI = II._m;
        for (let WI = 0; WI < 16; WI++) sI[WI] = RI[WI] - Math.floor(RI[WI]);
        return II.markAsUpdated(), II
      }
      clone() {
        const II = new qI;
        return II.VV(this), II
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let II = lI(this._m[0]);
        for (let RI = 1; RI < 16; RI++) II = 397 * II ^ lI(this._m[RI]);
        return II
      }
      decomposeToTransformNode(II) {
        return II.rotationQuaternion = II.rotationQuaternion || new JI, this.decompose(II.KA, II.rotationQuaternion, II.position)
      }
      decompose(II, RI, sI, WI) {
        let QI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return sI && sI.qsI(0), II && II.qsI(1), RI && RI.GsI(0, 0, 0, 1), !0;
        const TI = this._m;
        if (sI && sI.GsI(TI[12], TI[13], TI[14]), (II = II || XI.VJ[0]).x = Math.sqrt(TI[0] * TI[0] + TI[1] * TI[1] + TI[2] * TI[2]), II.y = Math.sqrt(TI[4] * TI[4] + TI[5] * TI[5] + TI[6] * TI[6]), II.z = Math.sqrt(TI[8] * TI[8] + TI[9] * TI[9] + TI[10] * TI[10]), WI) {
          const RI = (QI ? WI.absoluteScaling.x : WI.KA.x) < 0 ? -1 : 1,
            sI = (QI ? WI.absoluteScaling.y : WI.KA.y) < 0 ? -1 : 1,
            TI = (QI ? WI.absoluteScaling.z : WI.KA.z) < 0 ? -1 : 1;
          II.x *= RI, II.y *= sI, II.z *= TI
        } else this.determinant() <= 0 && (II.y *= -1);
        if (0 === II._x || 0 === II._y || 0 === II._z) return RI && RI.GsI(0, 0, 0, 1), !1;
        if (RI) {
          const sI = 1 / II._x,
            WI = 1 / II._y,
            QI = 1 / II._z;
          qI.FromValuesToRef(TI[0] * sI, TI[1] * sI, TI[2] * sI, 0, TI[4] * WI, TI[5] * WI, TI[6] * WI, 0, TI[8] * QI, TI[9] * QI, TI[10] * QI, 0, 0, 0, 0, 1, XI.Matrix[0]), JI.FromRotationMatrixToRef(XI.Matrix[0], RI)
        }
        return !0
      }
      getRow(II) {
        if (II < 0 || II > 3) return null;
        const RI = 4 * II;
        return new zI(this._m[RI + 0], this._m[RI + 1], this._m[RI + 2], this._m[RI + 3])
      }
      getRowToRef(II, RI) {
        if (II >= 0 && II <= 3) {
          const sI = 4 * II;
          RI.x = this._m[sI + 0], RI.y = this._m[sI + 1], RI.z = this._m[sI + 2], RI.w = this._m[sI + 3]
        }
        return RI
      }
      setRow(II, RI) {
        return this.setRowFromFloats(II, RI.x, RI.y, RI.z, RI.w)
      }
      transpose() {
        const II = new qI;
        return qI.TransposeToRef(this, II), II
      }
      transposeToRef(II) {
        return qI.TransposeToRef(this, II), II
      }
      setRowFromFloats(II, RI, sI, WI, QI) {
        if (II < 0 || II > 3) return this;
        const TI = 4 * II;
        return this._m[TI + 0] = RI, this._m[TI + 1] = sI, this._m[TI + 2] = WI, this._m[TI + 3] = QI, this.markAsUpdated(), this
      }
      scale(II) {
        const RI = new qI;
        return this.scaleToRef(II, RI), RI
      }
      scaleToRef(II, RI) {
        for (let sI = 0; sI < 16; sI++) RI._m[sI] = this._m[sI] * II;
        return RI.markAsUpdated(), RI
      }
      scaleAndAddToRef(II, RI) {
        for (let sI = 0; sI < 16; sI++) RI._m[sI] += this._m[sI] * II;
        return RI.markAsUpdated(), RI
      }
      scaleInPlace(II) {
        const RI = this._m;
        for (let sI = 0; sI < 16; sI++) RI[sI] *= II;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(II) {
        const RI = XI.Matrix[0];
        this.invertToRef(RI), RI.transposeToRef(II);
        const sI = II._m;
        return qI.FromValuesToRef(sI[0], sI[1], sI[2], 0, sI[4], sI[5], sI[6], 0, sI[8], sI[9], sI[10], 0, 0, 0, 0, 1, II), II
      }
      getRotationMatrix() {
        const II = new qI;
        return this.getRotationMatrixToRef(II), II
      }
      getRotationMatrixToRef(II) {
        const RI = XI.VJ[0];
        if (!this.decompose(RI)) return qI.IdentityToRef(II), II;
        const sI = this._m,
          WI = 1 / RI._x,
          QI = 1 / RI._y,
          TI = 1 / RI._z;
        return qI.FromValuesToRef(sI[0] * WI, sI[1] * WI, sI[2] * WI, 0, sI[4] * QI, sI[5] * QI, sI[6] * QI, 0, sI[8] * TI, sI[9] * TI, sI[10] * TI, 0, 0, 0, 0, 1, II), II
      }
      toggleModelMatrixHandInPlace() {
        const II = this._m;
        return II[2] *= -1, II[6] *= -1, II[8] *= -1, II[9] *= -1, II[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const II = this._m;
        return II[8] *= -1, II[9] *= -1, II[10] *= -1, II[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(EI, this), this
      }
      static FromArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const sI = new qI;
        return qI.FromArrayToRef(II, RI, sI), sI
      }
      static FromArrayToRef(II, RI, sI) {
        for (let WI = 0; WI < 16; WI++) sI._m[WI] = II[WI + RI];
        return sI.markAsUpdated(), sI
      }
      static FromFloat32ArrayToRefScaled(II, RI, sI, WI) {
        return WI._m[0] = II[0 + RI] * sI, WI._m[1] = II[1 + RI] * sI, WI._m[2] = II[2 + RI] * sI, WI._m[3] = II[3 + RI] * sI, WI._m[4] = II[4 + RI] * sI, WI._m[5] = II[5 + RI] * sI, WI._m[6] = II[6 + RI] * sI, WI._m[7] = II[7 + RI] * sI, WI._m[8] = II[8 + RI] * sI, WI._m[9] = II[9 + RI] * sI, WI._m[10] = II[10 + RI] * sI, WI._m[11] = II[11 + RI] * sI, WI._m[12] = II[12 + RI] * sI, WI._m[13] = II[13 + RI] * sI, WI._m[14] = II[14 + RI] * sI, WI._m[15] = II[15 + RI] * sI, WI.markAsUpdated(), WI
      }
      static get IdentityReadOnly() {
        return qI._IdentityReadOnly
      }
      static FromValuesToRef(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI) {
        const wI = XI._m;
        wI[0] = II, wI[1] = RI, wI[2] = sI, wI[3] = WI, wI[4] = QI, wI[5] = TI, wI[6] = eI, wI[7] = gI, wI[8] = MI, wI[9] = OI, wI[10] = lI, wI[11] = AI, wI[12] = cI, wI[13] = zI, wI[14] = JI, wI[15] = qI, XI.markAsUpdated()
      }
      static FromValues(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, XI) {
        const wI = new qI,
          EI = wI._m;
        return EI[0] = II, EI[1] = RI, EI[2] = sI, EI[3] = WI, EI[4] = QI, EI[5] = TI, EI[6] = eI, EI[7] = gI, EI[8] = MI, EI[9] = OI, EI[10] = lI, EI[11] = AI, EI[12] = cI, EI[13] = zI, EI[14] = JI, EI[15] = XI, wI.markAsUpdated(), wI
      }
      static Compose(II, RI, sI) {
        const WI = new qI;
        return qI.ComposeToRef(II, RI, sI, WI), WI
      }
      static ComposeToRef(II, RI, sI, WI) {
        const QI = WI._m,
          TI = RI._x,
          eI = RI._y,
          gI = RI._z,
          MI = RI._w,
          OI = TI + TI,
          lI = eI + eI,
          AI = gI + gI,
          cI = TI * OI,
          zI = TI * lI,
          JI = TI * AI,
          qI = eI * lI,
          XI = eI * AI,
          wI = gI * AI,
          EI = MI * OI,
          kI = MI * lI,
          bI = MI * AI,
          xI = II._x,
          SI = II._y,
          HI = II._z;
        return QI[0] = (1 - (qI + wI)) * xI, QI[1] = (zI + bI) * xI, QI[2] = (JI - kI) * xI, QI[3] = 0, QI[4] = (zI - bI) * SI, QI[5] = (1 - (cI + wI)) * SI, QI[6] = (XI + EI) * SI, QI[7] = 0, QI[8] = (JI + kI) * HI, QI[9] = (XI - EI) * HI, QI[10] = (1 - (cI + qI)) * HI, QI[11] = 0, QI[12] = sI._x, QI[13] = sI._y, QI[14] = sI._z, QI[15] = 1, WI.markAsUpdated(), WI
      }
      static Identity() {
        const II = qI.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return II._updateIdentityStatus(!0), II
      }
      static IdentityToRef(II) {
        return qI.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, II), II._updateIdentityStatus(!0), II
      }
      static Zero() {
        const II = qI.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return II._updateIdentityStatus(!1), II
      }
      static RotationX(II) {
        const RI = new qI;
        return qI.RotationXToRef(II, RI), RI
      }
      static Invert(II) {
        const RI = new qI;
        return II.invertToRef(RI), RI
      }
      static RotationXToRef(II, RI) {
        const sI = Math.sin(II),
          WI = Math.cos(II);
        return qI.FromValuesToRef(1, 0, 0, 0, 0, WI, sI, 0, 0, -sI, WI, 0, 0, 0, 0, 1, RI), RI._updateIdentityStatus(1 === WI && 0 === sI), RI
      }
      static RotationY(II) {
        const RI = new qI;
        return qI.RotationYToRef(II, RI), RI
      }
      static RotationYToRef(II, RI) {
        const sI = Math.sin(II),
          WI = Math.cos(II);
        return qI.FromValuesToRef(WI, 0, -sI, 0, 0, 1, 0, 0, sI, 0, WI, 0, 0, 0, 0, 1, RI), RI._updateIdentityStatus(1 === WI && 0 === sI), RI
      }
      static RotationZ(II) {
        const RI = new qI;
        return qI.RotationZToRef(II, RI), RI
      }
      static RotationZToRef(II, RI) {
        const sI = Math.sin(II),
          WI = Math.cos(II);
        return qI.FromValuesToRef(WI, sI, 0, 0, -sI, WI, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, RI), RI._updateIdentityStatus(1 === WI && 0 === sI), RI
      }
      static RotationAxis(II, RI) {
        const sI = new qI;
        return qI.RotationAxisToRef(II, RI, sI), sI
      }
      static RotationAxisToRef(II, RI, sI) {
        const WI = Math.sin(-RI),
          QI = Math.cos(-RI),
          TI = 1 - QI;
        II = II.normalizeToRef(XI.VJ[0]);
        const eI = sI._m;
        return eI[0] = II._x * II._x * TI + QI, eI[1] = II._x * II._y * TI - II._z * WI, eI[2] = II._x * II._z * TI + II._y * WI, eI[3] = 0, eI[4] = II._y * II._x * TI + II._z * WI, eI[5] = II._y * II._y * TI + QI, eI[6] = II._y * II._z * TI - II._x * WI, eI[7] = 0, eI[8] = II._z * II._x * TI - II._y * WI, eI[9] = II._z * II._y * TI + II._x * WI, eI[10] = II._z * II._z * TI + QI, eI[11] = 0, eI[12] = 0, eI[13] = 0, eI[14] = 0, eI[15] = 1, sI.markAsUpdated(), sI
      }
      static RotationAlignToRef(II, RI, sI) {
        let QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const TI = cI.Dot(RI, II),
          eI = sI._m;
        if (TI < -1 + WI.c) eI[0] = -1, eI[1] = 0, eI[2] = 0, eI[3] = 0, eI[4] = 0, eI[5] = QI ? 1 : -1, eI[6] = 0, eI[7] = 0, eI[8] = 0, eI[9] = 0, eI[10] = QI ? -1 : 1, eI[11] = 0;
        else {
          const sI = cI.Cross(RI, II),
            WI = 1 / (1 + TI);
          eI[0] = sI._x * sI._x * WI + TI, eI[1] = sI._y * sI._x * WI - sI._z, eI[2] = sI._z * sI._x * WI + sI._y, eI[3] = 0, eI[4] = sI._x * sI._y * WI + sI._z, eI[5] = sI._y * sI._y * WI + TI, eI[6] = sI._z * sI._y * WI - sI._x, eI[7] = 0, eI[8] = sI._x * sI._z * WI - sI._y, eI[9] = sI._y * sI._z * WI + sI._x, eI[10] = sI._z * sI._z * WI + TI, eI[11] = 0
        }
        return eI[12] = 0, eI[13] = 0, eI[14] = 0, eI[15] = 1, sI.markAsUpdated(), sI
      }
      static RotationYawPitchRoll(II, RI, sI) {
        const WI = new qI;
        return qI.RotationYawPitchRollToRef(II, RI, sI, WI), WI
      }
      static RotationYawPitchRollToRef(II, RI, sI, WI) {
        return JI.RotationYawPitchRollToRef(II, RI, sI, XI.Quaternion[0]), XI.Quaternion[0].toRotationMatrix(WI), WI
      }
      static Scaling(II, RI, sI) {
        const WI = new qI;
        return qI.ScalingToRef(II, RI, sI, WI), WI
      }
      static ScalingToRef(II, RI, sI, WI) {
        return qI.FromValuesToRef(II, 0, 0, 0, 0, RI, 0, 0, 0, 0, sI, 0, 0, 0, 0, 1, WI), WI._updateIdentityStatus(1 === II && 1 === RI && 1 === sI), WI
      }
      static Translation(II, RI, sI) {
        const WI = new qI;
        return qI.TranslationToRef(II, RI, sI, WI), WI
      }
      static TranslationToRef(II, RI, sI, WI) {
        return qI.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, II, RI, sI, 1, WI), WI._updateIdentityStatus(0 === II && 0 === RI && 0 === sI), WI
      }
      static Lerp(II, RI, sI) {
        const WI = new qI;
        return qI.LerpToRef(II, RI, sI, WI), WI
      }
      static LerpToRef(II, RI, sI, WI) {
        const QI = WI._m,
          TI = II.m,
          eI = RI.m;
        for (let gI = 0; gI < 16; gI++) QI[gI] = TI[gI] * (1 - sI) + eI[gI] * sI;
        return WI.markAsUpdated(), WI
      }
      static DecomposeLerp(II, RI, sI) {
        const WI = new qI;
        return qI.DecomposeLerpToRef(II, RI, sI, WI), WI
      }
      static DecomposeLerpToRef(II, RI, sI, WI) {
        const QI = XI.VJ[0],
          TI = XI.Quaternion[0],
          eI = XI.VJ[1];
        II.decompose(QI, TI, eI);
        const gI = XI.VJ[2],
          MI = XI.Quaternion[1],
          OI = XI.VJ[3];
        RI.decompose(gI, MI, OI);
        const lI = XI.VJ[4];
        cI.LerpToRef(QI, gI, sI, lI);
        const AI = XI.Quaternion[2];
        JI.SlerpToRef(TI, MI, sI, AI);
        const zI = XI.VJ[5];
        return cI.LerpToRef(eI, OI, sI, zI), qI.ComposeToRef(lI, AI, zI, WI), WI
      }
      static LookAtLH(II, RI, sI) {
        const WI = new qI;
        return qI.LookAtLHToRef(II, RI, sI, WI), WI
      }
      static LookAtLHToRef(II, RI, sI, WI) {
        const QI = XI.VJ[0],
          TI = XI.VJ[1],
          eI = XI.VJ[2];
        RI.subtractToRef(II, eI), eI.normalize(), cI.CrossToRef(sI, eI, QI);
        const gI = QI.lengthSquared();
        0 === gI ? QI.x = 1 : QI.normalizeFromLength(Math.sqrt(gI)), cI.CrossToRef(eI, QI, TI), TI.normalize();
        const MI = -cI.Dot(QI, II),
          OI = -cI.Dot(TI, II),
          lI = -cI.Dot(eI, II);
        return qI.FromValuesToRef(QI._x, TI._x, eI._x, 0, QI._y, TI._y, eI._y, 0, QI._z, TI._z, eI._z, 0, MI, OI, lI, 1, WI), WI
      }
      static LookAtRH(II, RI, sI) {
        const WI = new qI;
        return qI.LookAtRHToRef(II, RI, sI, WI), WI
      }
      static LookAtRHToRef(II, RI, sI, WI) {
        const QI = XI.VJ[0],
          TI = XI.VJ[1],
          eI = XI.VJ[2];
        II.subtractToRef(RI, eI), eI.normalize(), cI.CrossToRef(sI, eI, QI);
        const gI = QI.lengthSquared();
        0 === gI ? QI.x = 1 : QI.normalizeFromLength(Math.sqrt(gI)), cI.CrossToRef(eI, QI, TI), TI.normalize();
        const MI = -cI.Dot(QI, II),
          OI = -cI.Dot(TI, II),
          lI = -cI.Dot(eI, II);
        return qI.FromValuesToRef(QI._x, TI._x, eI._x, 0, QI._y, TI._y, eI._y, 0, QI._z, TI._z, eI._z, 0, MI, OI, lI, 1, WI), WI
      }
      static LookDirectionLH(II, RI) {
        const sI = new qI;
        return qI.LookDirectionLHToRef(II, RI, sI), sI
      }
      static LookDirectionLHToRef(II, RI, sI) {
        const WI = XI.VJ[0];
        WI.VV(II), WI.scaleInPlace(-1);
        const QI = XI.VJ[1];
        return cI.CrossToRef(RI, WI, QI), qI.FromValuesToRef(QI._x, QI._y, QI._z, 0, RI._x, RI._y, RI._z, 0, WI._x, WI._y, WI._z, 0, 0, 0, 0, 1, sI), sI
      }
      static LookDirectionRH(II, RI) {
        const sI = new qI;
        return qI.LookDirectionRHToRef(II, RI, sI), sI
      }
      static LookDirectionRHToRef(II, RI, sI) {
        const WI = XI.VJ[2];
        return cI.CrossToRef(RI, II, WI), qI.FromValuesToRef(WI._x, WI._y, WI._z, 0, RI._x, RI._y, RI._z, 0, II._x, II._y, II._z, 0, 0, 0, 0, 1, sI), sI
      }
      static OrthoLH(II, RI, sI, WI, QI) {
        const TI = new qI;
        return qI.OrthoLHToRef(II, RI, sI, WI, TI, QI), TI
      }
      static OrthoLHToRef(II, RI, sI, WI, QI, TI) {
        const eI = 2 / II,
          gI = 2 / RI,
          MI = 2 / (WI - sI),
          OI = -(WI + sI) / (WI - sI);
        return qI.FromValuesToRef(eI, 0, 0, 0, 0, gI, 0, 0, 0, 0, MI, 0, 0, 0, OI, 1, QI), TI && QI.multiplyToRef(EI, QI), QI._updateIdentityStatus(1 === eI && 1 === gI && 1 === MI && 0 === OI), QI
      }
      static OrthoOffCenterLH(II, RI, sI, WI, QI, TI, eI) {
        const gI = new qI;
        return qI.OrthoOffCenterLHToRef(II, RI, sI, WI, QI, TI, gI, eI), gI
      }
      static OrthoOffCenterLHToRef(II, RI, sI, WI, QI, TI, eI, gI) {
        const MI = 2 / (RI - II),
          OI = 2 / (WI - sI),
          lI = 2 / (TI - QI),
          AI = -(TI + QI) / (TI - QI),
          cI = (II + RI) / (II - RI),
          zI = (WI + sI) / (sI - WI);
        return qI.FromValuesToRef(MI, 0, 0, 0, 0, OI, 0, 0, 0, 0, lI, 0, cI, zI, AI, 1, eI), gI && eI.multiplyToRef(EI, eI), eI.markAsUpdated(), eI
      }
      static ObliqueOffCenterLHToRef(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
        const AI = -eI * Math.cos(gI),
          cI = -eI * Math.sin(gI);
        return qI.TranslationToRef(0, 0, -MI, XI.Matrix[1]), qI.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, AI, cI, 1, 0, 0, 0, 0, 1, XI.Matrix[0]), XI.Matrix[1].multiplyToRef(XI.Matrix[0], XI.Matrix[0]), qI.TranslationToRef(0, 0, MI, XI.Matrix[1]), XI.Matrix[0].multiplyToRef(XI.Matrix[1], XI.Matrix[0]), qI.OrthoOffCenterLHToRef(II, RI, sI, WI, QI, TI, OI, lI), XI.Matrix[0].multiplyToRef(OI, OI), OI
      }
      static OrthoOffCenterRH(II, RI, sI, WI, QI, TI, eI) {
        const gI = new qI;
        return qI.OrthoOffCenterRHToRef(II, RI, sI, WI, QI, TI, gI, eI), gI
      }
      static OrthoOffCenterRHToRef(II, RI, sI, WI, QI, TI, eI, gI) {
        return qI.OrthoOffCenterLHToRef(II, RI, sI, WI, QI, TI, eI, gI), eI._m[10] *= -1, eI
      }
      static ObliqueOffCenterRHToRef(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
        const AI = eI * Math.cos(gI),
          cI = eI * Math.sin(gI);
        return qI.TranslationToRef(0, 0, MI, XI.Matrix[1]), qI.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, AI, cI, 1, 0, 0, 0, 0, 1, XI.Matrix[0]), XI.Matrix[1].multiplyToRef(XI.Matrix[0], XI.Matrix[0]), qI.TranslationToRef(0, 0, -MI, XI.Matrix[1]), XI.Matrix[0].multiplyToRef(XI.Matrix[1], XI.Matrix[0]), qI.OrthoOffCenterRHToRef(II, RI, sI, WI, QI, TI, OI, lI), XI.Matrix[0].multiplyToRef(OI, OI), OI
      }
      static PerspectiveLH(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const eI = new qI,
          gI = 2 * sI / II,
          MI = 2 * sI / RI,
          OI = (WI + sI) / (WI - sI),
          lI = -2 * WI * sI / (WI - sI),
          AI = Math.tan(TI);
        return qI.FromValuesToRef(gI, 0, 0, 0, 0, MI, 0, AI, 0, 0, OI, 1, 0, 0, lI, 0, eI), QI && eI.multiplyToRef(EI, eI), eI._updateIdentityStatus(!1), eI
      }
      static PerspectiveFovLH(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const gI = new qI;
        return qI.PerspectiveFovLHToRef(II, RI, sI, WI, gI, !0, QI, TI, eI), gI
      }
      static PerspectiveFovLHToRef(II, RI, sI, WI, QI) {
        let TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          eI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          MI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const OI = sI,
          lI = WI,
          AI = 1 / Math.tan(.5 * II),
          cI = TI ? AI / RI : AI,
          zI = TI ? AI : AI * RI,
          JI = MI && 0 === OI ? -1 : 0 !== lI ? (lI + OI) / (lI - OI) : 1,
          XI = MI && 0 === OI ? 2 * lI : 0 !== lI ? -2 * lI * OI / (lI - OI) : -2 * OI,
          wI = Math.tan(gI);
        return qI.FromValuesToRef(cI, 0, 0, 0, 0, zI, 0, wI, 0, 0, JI, 1, 0, 0, XI, 0, QI), eI && QI.multiplyToRef(EI, QI), QI._updateIdentityStatus(!1), QI
      }
      static PerspectiveFovReverseLHToRef(II, RI, sI, WI, QI) {
        let TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          eI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const MI = 1 / Math.tan(.5 * II),
          OI = TI ? MI / RI : MI,
          lI = TI ? MI : MI * RI,
          AI = Math.tan(gI);
        return qI.FromValuesToRef(OI, 0, 0, 0, 0, lI, 0, AI, 0, 0, -sI, 1, 0, 0, 1, 0, QI), eI && QI.multiplyToRef(EI, QI), QI._updateIdentityStatus(!1), QI
      }
      static PerspectiveFovRH(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const gI = new qI;
        return qI.PerspectiveFovRHToRef(II, RI, sI, WI, gI, !0, QI, TI, eI), gI
      }
      static PerspectiveFovRHToRef(II, RI, sI, WI, QI) {
        let TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          eI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          MI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const OI = sI,
          lI = WI,
          AI = 1 / Math.tan(.5 * II),
          cI = TI ? AI / RI : AI,
          zI = TI ? AI : AI * RI,
          JI = MI && 0 === OI ? 1 : 0 !== lI ? -(lI + OI) / (lI - OI) : -1,
          XI = MI && 0 === OI ? 2 * lI : 0 !== lI ? -2 * lI * OI / (lI - OI) : -2 * OI,
          wI = Math.tan(gI);
        return qI.FromValuesToRef(cI, 0, 0, 0, 0, zI, 0, wI, 0, 0, JI, -1, 0, 0, XI, 0, QI), eI && QI.multiplyToRef(EI, QI), QI._updateIdentityStatus(!1), QI
      }
      static PerspectiveFovReverseRHToRef(II, RI, sI, WI, QI) {
        let TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          eI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const MI = 1 / Math.tan(.5 * II),
          OI = TI ? MI / RI : MI,
          lI = TI ? MI : MI * RI,
          AI = Math.tan(gI);
        return qI.FromValuesToRef(OI, 0, 0, 0, 0, lI, 0, AI, 0, 0, -sI, -1, 0, 0, -1, 0, QI), eI && QI.multiplyToRef(EI, QI), QI._updateIdentityStatus(!1), QI
      }
      static GetFinalMatrix(II, RI, sI, WI, QI, TI) {
        const eI = II.width,
          gI = II.height,
          MI = II.x,
          OI = II.y,
          lI = qI.FromValues(eI / 2, 0, 0, 0, 0, -gI / 2, 0, 0, 0, 0, TI - QI, 0, MI + eI / 2, gI / 2 + OI, QI, 1),
          AI = new qI;
        return RI.multiplyToRef(sI, AI), AI.multiplyToRef(WI, AI), AI.multiplyToRef(lI, AI)
      }
      static GetAsMatrix2x2(II) {
        const RI = II.m,
          sI = [RI[0], RI[1], RI[4], RI[5]];
        return TI.d.MatrixUse64Bits ? sI : new Float32Array(sI)
      }
      static GetAsMatrix3x3(II) {
        const RI = II.m,
          sI = [RI[0], RI[1], RI[2], RI[4], RI[5], RI[6], RI[8], RI[9], RI[10]];
        return TI.d.MatrixUse64Bits ? sI : new Float32Array(sI)
      }
      static Transpose(II) {
        const RI = new qI;
        return qI.TransposeToRef(II, RI), RI
      }
      static TransposeToRef(II, RI) {
        const sI = II.m,
          WI = sI[0],
          QI = sI[4],
          TI = sI[8],
          eI = sI[12],
          gI = sI[1],
          MI = sI[5],
          OI = sI[9],
          lI = sI[13],
          AI = sI[2],
          cI = sI[6],
          zI = sI[10],
          JI = sI[14],
          qI = sI[3],
          XI = sI[7],
          wI = sI[11],
          EI = sI[15],
          kI = RI._m;
        return kI[0] = WI, kI[1] = QI, kI[2] = TI, kI[3] = eI, kI[4] = gI, kI[5] = MI, kI[6] = OI, kI[7] = lI, kI[8] = AI, kI[9] = cI, kI[10] = zI, kI[11] = JI, kI[12] = qI, kI[13] = XI, kI[14] = wI, kI[15] = EI, RI.markAsUpdated(), RI._updateIdentityStatus(II._isIdentity, II._isIdentityDirty), RI
      }
      static Reflection(II) {
        const RI = new qI;
        return qI.ReflectionToRef(II, RI), RI
      }
      static ReflectionToRef(II, RI) {
        II.normalize();
        const sI = II.normal.x,
          WI = II.normal.y,
          QI = II.normal.z,
          TI = -2 * sI,
          eI = -2 * WI,
          gI = -2 * QI;
        return qI.FromValuesToRef(TI * sI + 1, eI * sI, gI * sI, 0, TI * WI, eI * WI + 1, gI * WI, 0, TI * QI, eI * QI, gI * QI + 1, 0, TI * II.d, eI * II.d, gI * II.d, 1, RI), RI
      }
      static FromXYZAxesToRef(II, RI, sI, WI) {
        return qI.FromValuesToRef(II._x, II._y, II._z, 0, RI._x, RI._y, RI._z, 0, sI._x, sI._y, sI._z, 0, 0, 0, 0, 1, WI), WI
      }
      static FromQuaternionToRef(II, RI) {
        const sI = II._x * II._x,
          WI = II._y * II._y,
          QI = II._z * II._z,
          TI = II._x * II._y,
          eI = II._z * II._w,
          gI = II._z * II._x,
          MI = II._y * II._w,
          OI = II._y * II._z,
          lI = II._x * II._w;
        return RI._m[0] = 1 - 2 * (WI + QI), RI._m[1] = 2 * (TI + eI), RI._m[2] = 2 * (gI - MI), RI._m[3] = 0, RI._m[4] = 2 * (TI - eI), RI._m[5] = 1 - 2 * (QI + sI), RI._m[6] = 2 * (OI + lI), RI._m[7] = 0, RI._m[8] = 2 * (gI + MI), RI._m[9] = 2 * (OI - lI), RI._m[10] = 1 - 2 * (WI + sI), RI._m[11] = 0, RI._m[12] = 0, RI._m[13] = 0, RI._m[14] = 0, RI._m[15] = 1, RI.markAsUpdated(), RI
      }
    }
    qI._IdentityReadOnly = qI.Identity();
    class XI {}
    XI.VJ = (0, QI.g)(11, cI.Zero), XI.Matrix = (0, QI.g)(2, qI.Identity), XI.Quaternion = (0, QI.g)(3, JI.Zero);
    class wI {}
    wI.Vector2 = (0, QI.g)(3, AI.Zero), wI.VJ = (0, QI.g)(13, cI.Zero), wI.Vector4 = (0, QI.g)(3, zI.Zero), wI.Quaternion = (0, QI.g)(3, JI.Zero), wI.Matrix = (0, QI.g)(8, qI.Identity);
    const EI = qI.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let kI = !1;

    function bI() {
      kI || (kI = !0, Object.defineProperties(AI.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(cI.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(zI.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(JI.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(qI.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, OI.e)("BABYLON.Vector2", AI), (0, OI.e)("BABYLON.Vector3", cI), (0, OI.e)("BABYLON.Vector4", zI), (0, OI.e)("BABYLON.Matrix", qI))
    }
  },
  40266: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    const WI = "undefined" !== typeof WeakRef;
    class QI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(II, RI, sI, WI)
      }
      initialize(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = II, this.skipNextObservers = RI, this.target = sI, this.currentTarget = WI, this
      }
    }
    class TI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = II, this.mask = RI, this.scope = sI, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(II)
      }
    }
    class eI {
      static FromPromise(II, RI) {
        const sI = new eI;
        return II.then((II => {
          sI.notifyObservers(II)
        })).catch((II => {
          if (!RI) throw II;
          RI.notifyObservers(II)
        })), sI
      }
      get observers() {
        return this._observers
      }
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = RI, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new QI(0), II && (this._onObserverAdded = II)
      }
      add(II) {
        let RI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!II) return null;
        const QI = new TI(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        QI.unregisterOnNextCall = sI, RI ? this._observers.unshift(QI) : this._observers.push(QI), this._onObserverAdded && this._onObserverAdded(QI), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(QI, this._lastNotifiedValue);
        const eI = WI ? new WeakRef(this) : {
          deref: () => this
        };
        return QI._remove = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const RI = eI.deref();
          RI && (II ? RI.remove(QI) : RI._remove(QI))
        }, QI
      }
      addOnce(II) {
        return this.add(II, void 0, void 0, void 0, !0)
      }
      remove(II) {
        if (!II) return !1;
        II._remove = null;
        return -1 !== this._observers.indexOf(II) && (this._deferUnregister(II), !0)
      }
      removeCallback(II, RI) {
        for (let sI = 0; sI < this._observers.length; sI++) {
          const WI = this._observers[sI];
          if (!WI._willBeUnregistered && (WI.callback === II && (!RI || RI === WI.scope))) return this._deferUnregister(WI), !0
        }
        return !1
      }
      _deferUnregister(II) {
        II._willBeUnregistered || (this._numObserversMarkedAsDeleted++, II.unregisterOnNextCall = !1, II._willBeUnregistered = !0, setTimeout((() => {
          this._remove(II)
        }), 0))
      }
      _remove(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!II) return !1;
        const sI = this._observers.indexOf(II);
        return -1 !== sI && (RI && this._numObserversMarkedAsDeleted--, this._observers.splice(sI, 1), !0)
      }
      makeObserverTopPriority(II) {
        this._remove(II, !1), this._observers.unshift(II)
      }
      makeObserverBottomPriority(II) {
        this._remove(II, !1), this._observers.push(II)
      }
      notifyObservers(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = II), !this._observers.length) return !0;
        const TI = this._eventState;
        TI.mask = RI, TI.target = sI, TI.currentTarget = WI, TI.skipNextObservers = !1, TI.lastReturnValue = II, TI.userInfo = QI;
        for (const eI of this._observers)
          if (!eI._willBeUnregistered && (eI.mask & RI && (eI.unregisterOnNextCall && this._deferUnregister(eI), eI.scope ? TI.lastReturnValue = eI.callback.apply(eI.scope, [II, TI]) : TI.lastReturnValue = eI.callback(II, TI)), TI.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = RI), II._willBeUnregistered) return;
        const WI = this._eventState;
        WI.mask = sI, WI.skipNextObservers = !1, II.unregisterOnNextCall && this._deferUnregister(II), II.callback(RI, WI)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const II = this._observers.pop();
          II && (II._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const II = new eI;
        return II._observers = this._observers.slice(0), II
      }
      hasSpecificMask() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const RI of this._observers)
          if (RI.mask & II || RI.mask === II) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);