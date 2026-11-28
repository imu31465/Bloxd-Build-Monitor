export const id = 264;
export const ids = [264];
export const modules = {
  38604: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    var eJ = cJ(38612);
    class sJ {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    sJ.Instances = [], sJ.OnEnginesDisposedObservable = new eJ.e, sJ._LastCreatedScene = null, sJ.UseFallbackTexture = !0, sJ.FallbackTexture = ""
  },
  38599: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    class eJ {
      static SetMatrixPrecision(JJ) {
        if (eJ.MatrixTrackPrecisionChange = !1, JJ && !eJ.MatrixUse64Bits && eJ.MatrixTrackedMatrices)
          for (let ZJ = 0; ZJ < eJ.MatrixTrackedMatrices.length; ++ZJ) {
            const JJ = eJ.MatrixTrackedMatrices[ZJ],
              cJ = JJ._m;
            JJ._m = new Array(16);
            for (let ZJ = 0; ZJ < 16; ++ZJ) JJ._m[ZJ] = cJ[ZJ]
          }
        eJ.MatrixUse64Bits = JJ, eJ.MatrixCurrentType = eJ.MatrixUse64Bits ? Array : Float32Array, eJ.MatrixTrackedMatrices = null
      }
    }
    eJ.MatrixUse64Bits = !1, eJ.MatrixTrackPrecisionChange = !0, eJ.MatrixCurrentType = Float32Array, eJ.MatrixTrackedMatrices = []
  },
  38618: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      f: () => FJ,
      g: () => xJ,
      h: () => eJ,
      j: () => nJ,
      l: () => WJ
    });
    class eJ {}

    function sJ(JJ) {
      JJ.updateFlag = eJ._UpdateFlagSeed++
    }

    function nJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const sJ = JJ.gsJ(),
        nJ = ZJ.gsJ(),
        WJ = sJ[0],
        PJ = sJ[1],
        xJ = sJ[2],
        FJ = sJ[3],
        iJ = sJ[4],
        hJ = sJ[5],
        SJ = sJ[6],
        RJ = sJ[7],
        CJ = sJ[8],
        tJ = sJ[9],
        gJ = sJ[10],
        pJ = sJ[11],
        qJ = sJ[12],
        jJ = sJ[13],
        IJ = sJ[14],
        wJ = sJ[15],
        LJ = nJ[0],
        AJ = nJ[1],
        bJ = nJ[2],
        EJ = nJ[3],
        HJ = nJ[4],
        aJ = nJ[5],
        vJ = nJ[6],
        zJ = nJ[7],
        QJ = nJ[8],
        VJ = nJ[9],
        GJ = nJ[10],
        kJ = nJ[11],
        dJ = nJ[12],
        MJ = nJ[13],
        YJ = nJ[14],
        uJ = nJ[15];
      cJ[eJ] = WJ * LJ + PJ * HJ + xJ * QJ + FJ * dJ, cJ[eJ + 1] = WJ * AJ + PJ * aJ + xJ * VJ + FJ * MJ, cJ[eJ + 2] = WJ * bJ + PJ * vJ + xJ * GJ + FJ * YJ, cJ[eJ + 3] = WJ * EJ + PJ * zJ + xJ * kJ + FJ * uJ, cJ[eJ + 4] = iJ * LJ + hJ * HJ + SJ * QJ + RJ * dJ, cJ[eJ + 5] = iJ * AJ + hJ * aJ + SJ * VJ + RJ * MJ, cJ[eJ + 6] = iJ * bJ + hJ * vJ + SJ * GJ + RJ * YJ, cJ[eJ + 7] = iJ * EJ + hJ * zJ + SJ * kJ + RJ * uJ, cJ[eJ + 8] = CJ * LJ + tJ * HJ + gJ * QJ + pJ * dJ, cJ[eJ + 9] = CJ * AJ + tJ * aJ + gJ * VJ + pJ * MJ, cJ[eJ + 10] = CJ * bJ + tJ * vJ + gJ * GJ + pJ * YJ, cJ[eJ + 11] = CJ * EJ + tJ * zJ + gJ * kJ + pJ * uJ, cJ[eJ + 12] = qJ * LJ + jJ * HJ + IJ * QJ + wJ * dJ, cJ[eJ + 13] = qJ * AJ + jJ * aJ + IJ * VJ + wJ * MJ, cJ[eJ + 14] = qJ * bJ + jJ * vJ + IJ * GJ + wJ * YJ, cJ[eJ + 15] = qJ * EJ + jJ * zJ + IJ * kJ + wJ * uJ
    }

    function WJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      nJ(JJ, ZJ, cJ.gsJ(), eJ), sJ(cJ)
    }

    function PJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const eJ = JJ.gsJ();
      ZJ[cJ] = eJ[0], ZJ[cJ + 1] = eJ[1], ZJ[cJ + 2] = eJ[2], ZJ[cJ + 3] = eJ[3], ZJ[cJ + 4] = eJ[4], ZJ[cJ + 5] = eJ[5], ZJ[cJ + 6] = eJ[6], ZJ[cJ + 7] = eJ[7], ZJ[cJ + 8] = eJ[8], ZJ[cJ + 9] = eJ[9], ZJ[cJ + 10] = eJ[10], ZJ[cJ + 11] = eJ[11], ZJ[cJ + 12] = eJ[12], ZJ[cJ + 13] = eJ[13], ZJ[cJ + 14] = eJ[14], ZJ[cJ + 15] = eJ[15]
    }

    function xJ(JJ, ZJ) {
      const cJ = FJ(JJ, ZJ.gsJ());
      return cJ && sJ(ZJ), cJ
    }

    function FJ(JJ, ZJ) {
      const cJ = JJ.gsJ(),
        eJ = cJ[0],
        sJ = cJ[1],
        nJ = cJ[2],
        WJ = cJ[3],
        PJ = cJ[4],
        xJ = cJ[5],
        FJ = cJ[6],
        iJ = cJ[7],
        hJ = cJ[8],
        SJ = cJ[9],
        RJ = cJ[10],
        CJ = cJ[11],
        tJ = cJ[12],
        gJ = cJ[13],
        pJ = cJ[14],
        qJ = cJ[15],
        jJ = RJ * qJ - pJ * CJ,
        IJ = SJ * qJ - gJ * CJ,
        wJ = SJ * pJ - gJ * RJ,
        LJ = hJ * qJ - tJ * CJ,
        AJ = hJ * pJ - RJ * tJ,
        bJ = hJ * gJ - tJ * SJ,
        EJ = +(xJ * jJ - FJ * IJ + iJ * wJ),
        HJ = -(PJ * jJ - FJ * LJ + iJ * AJ),
        aJ = +(PJ * IJ - xJ * LJ + iJ * bJ),
        vJ = -(PJ * wJ - xJ * AJ + FJ * bJ),
        zJ = eJ * EJ + sJ * HJ + nJ * aJ + WJ * vJ;
      if (0 === zJ) return !1;
      const QJ = 1 / zJ,
        VJ = FJ * qJ - pJ * iJ,
        GJ = xJ * qJ - gJ * iJ,
        kJ = xJ * pJ - gJ * FJ,
        dJ = PJ * qJ - tJ * iJ,
        MJ = PJ * pJ - tJ * FJ,
        YJ = PJ * gJ - tJ * xJ,
        uJ = FJ * CJ - RJ * iJ,
        OJ = xJ * CJ - SJ * iJ,
        KJ = xJ * RJ - SJ * FJ,
        lJ = PJ * CJ - hJ * iJ,
        NJ = PJ * RJ - hJ * FJ,
        yJ = PJ * SJ - hJ * xJ,
        DJ = -(sJ * jJ - nJ * IJ + WJ * wJ),
        BJ = +(eJ * jJ - nJ * LJ + WJ * AJ),
        rJ = -(eJ * IJ - sJ * LJ + WJ * bJ),
        mJ = +(eJ * wJ - sJ * AJ + nJ * bJ),
        fJ = +(sJ * VJ - nJ * GJ + WJ * kJ),
        XJ = -(eJ * VJ - nJ * dJ + WJ * MJ),
        UJ = +(eJ * GJ - sJ * dJ + WJ * YJ),
        TJ = -(eJ * kJ - sJ * MJ + nJ * YJ),
        oJ = -(sJ * uJ - nJ * OJ + WJ * KJ),
        JZ = +(eJ * uJ - nJ * lJ + WJ * NJ),
        ZZ = -(eJ * OJ - sJ * lJ + WJ * yJ),
        cZ = +(eJ * KJ - sJ * NJ + nJ * yJ);
      return ZJ[0] = EJ * QJ, ZJ[1] = DJ * QJ, ZJ[2] = fJ * QJ, ZJ[3] = oJ * QJ, ZJ[4] = HJ * QJ, ZJ[5] = BJ * QJ, ZJ[6] = XJ * QJ, ZJ[7] = JZ * QJ, ZJ[8] = aJ * QJ, ZJ[9] = rJ * QJ, ZJ[10] = UJ * QJ, ZJ[11] = ZZ * QJ, ZJ[12] = vJ * QJ, ZJ[13] = mJ * QJ, ZJ[14] = TJ * QJ, ZJ[15] = cZ * QJ, !0
    }
    eJ._UpdateFlagSeed = 0
  },
  38579: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => tJ,
      f: () => CJ,
      j: () => IJ,
      k: () => pJ,
      n: () => hJ,
      o: () => SJ,
      r: () => RJ
    });
    var eJ = cJ(38584),
      sJ = cJ(38590),
      nJ = cJ(38599),
      WJ = cJ(38604),
      PJ = cJ(38615),
      xJ = cJ(38618),
      FJ = cJ(38627);
    const iJ = JJ => parseInt(JJ.toString().replace(/\W/g, ""));
    class hJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = JJ, this.y = ZJ
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let JJ = iJ(this.x);
        return JJ = 397 * JJ ^ iJ(this.y), JJ
      }
      toArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return JJ[ZJ] = this.x, JJ[ZJ + 1] = this.y, this
      }
      jh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return hJ.FromArrayToRef(JJ, ZJ, this), this
      }
      gsJ() {
        return [this.x, this.y]
      }
      yV(JJ) {
        return this.x = JJ.x, this.y = JJ.y, this
      }
      VJJ(JJ, ZJ) {
        return this.x = JJ, this.y = ZJ, this
      }
      set(JJ, ZJ) {
        return this.VJJ(JJ, ZJ)
      }
      eJJ(JJ) {
        return this.VJJ(JJ, JJ)
      }
      add(JJ) {
        return new hJ(this.x + JJ.x, this.y + JJ.y)
      }
      addToRef(JJ, ZJ) {
        return ZJ.x = this.x + JJ.x, ZJ.y = this.y + JJ.y, ZJ
      }
      addInPlace(JJ) {
        return this.x += JJ.x, this.y += JJ.y, this
      }
      addInPlaceFromFloats(JJ, ZJ) {
        return this.x += JJ, this.y += ZJ, this
      }
      addVector3(JJ) {
        return new hJ(this.x + JJ.x, this.y + JJ.y)
      }
      subtract(JJ) {
        return new hJ(this.x - JJ.x, this.y - JJ.y)
      }
      subtractToRef(JJ, ZJ) {
        return ZJ.x = this.x - JJ.x, ZJ.y = this.y - JJ.y, ZJ
      }
      VsJ(JJ) {
        return this.x -= JJ.x, this.y -= JJ.y, this
      }
      multiplyInPlace(JJ) {
        return this.x *= JJ.x, this.y *= JJ.y, this
      }
      multiply(JJ) {
        return new hJ(this.x * JJ.x, this.y * JJ.y)
      }
      multiplyToRef(JJ, ZJ) {
        return ZJ.x = this.x * JJ.x, ZJ.y = this.y * JJ.y, ZJ
      }
      multiplyByFloats(JJ, ZJ) {
        return new hJ(this.x * JJ, this.y * ZJ)
      }
      divide(JJ) {
        return new hJ(this.x / JJ.x, this.y / JJ.y)
      }
      divideToRef(JJ, ZJ) {
        return ZJ.x = this.x / JJ.x, ZJ.y = this.y / JJ.y, ZJ
      }
      divideInPlace(JJ) {
        return this.x = this.x / JJ.x, this.y = this.y / JJ.y, this
      }
      minimizeInPlace(JJ) {
        return this.minimizeInPlaceFromFloats(JJ.x, JJ.y)
      }
      maximizeInPlace(JJ) {
        return this.maximizeInPlaceFromFloats(JJ.x, JJ.y)
      }
      minimizeInPlaceFromFloats(JJ, ZJ) {
        return this.x = Math.min(JJ, this.x), this.y = Math.min(ZJ, this.y), this
      }
      maximizeInPlaceFromFloats(JJ, ZJ) {
        return this.x = Math.max(JJ, this.x), this.y = Math.max(ZJ, this.y), this
      }
      subtractFromFloats(JJ, ZJ) {
        return new hJ(this.x - JJ, this.y - ZJ)
      }
      subtractFromFloatsToRef(JJ, ZJ, cJ) {
        return cJ.x = this.x - JJ, cJ.y = this.y - ZJ, cJ
      }
      bg() {
        return new hJ(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(JJ) {
        return JJ.x = -this.x, JJ.y = -this.y, JJ
      }
      scaleInPlace(JJ) {
        return this.x *= JJ, this.y *= JJ, this
      }
      scale(JJ) {
        return new hJ(this.x * JJ, this.y * JJ)
      }
      scaleToRef(JJ, ZJ) {
        return ZJ.x = this.x * JJ, ZJ.y = this.y * JJ, ZJ
      }
      scaleAndAddToRef(JJ, ZJ) {
        return ZJ.x += this.x * JJ, ZJ.y += this.y * JJ, ZJ
      }
      equals(JJ) {
        return JJ && this.x === JJ.x && this.y === JJ.y
      }
      equalsWithEpsilon(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.b;
        return JJ && (0, PJ.WithinEpsilon)(this.x, JJ.x, ZJ) && (0, PJ.WithinEpsilon)(this.y, JJ.y, ZJ)
      }
      APJ(JJ, ZJ) {
        return this.x === JJ && this.y === ZJ
      }
      floor() {
        return new hJ(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(JJ) {
        return JJ.x = Math.floor(this.x), JJ.y = Math.floor(this.y), JJ
      }
      fract() {
        return new hJ(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(JJ) {
        return JJ.x = this.x - Math.floor(this.x), JJ.y = this.y - Math.floor(this.y), JJ
      }
      rotate(JJ) {
        return this.rotateToRef(JJ, new hJ)
      }
      rotateToRef(JJ, ZJ) {
        const cJ = Math.cos(JJ),
          eJ = Math.sin(JJ);
        return ZJ.x = cJ * this.x - eJ * this.y, ZJ.y = eJ * this.x + cJ * this.y, ZJ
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
      normalizeFromLength(JJ) {
        return 0 === JJ || 1 === JJ ? this : this.scaleInPlace(1 / JJ)
      }
      normalizeToNew() {
        const JJ = new hJ;
        return this.normalizeToRef(JJ), JJ
      }
      normalizeToRef(JJ) {
        const ZJ = this.length();
        return 0 === ZJ || 1 === ZJ ? (JJ.x = this.x, JJ.y = this.y, JJ) : this.scaleToRef(1 / ZJ, JJ)
      }
      clone() {
        return new hJ(this.x, this.y)
      }
      dot(JJ) {
        return this.x * JJ.x + this.y * JJ.y
      }
      static Zero() {
        return new hJ(0, 0)
      }
      static One() {
        return new hJ(1, 1)
      }
      static Random() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new hJ((0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ))
      }
      static RandomToRef() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).VJJ((0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ))
      }
      static get ZeroReadOnly() {
        return hJ._ZeroReadOnly
      }
      static FromArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new hJ(JJ[ZJ], JJ[ZJ + 1])
      }
      static FromArrayToRef(JJ, ZJ, cJ) {
        return cJ.x = JJ[ZJ], cJ.y = JJ[ZJ + 1], cJ
      }
      static FromFloatsToRef(JJ, ZJ, cJ) {
        return cJ.VJJ(JJ, ZJ), cJ
      }
      static CatmullRom(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = sJ * sJ,
          WJ = sJ * nJ,
          PJ = .5 * (2 * ZJ.x + (-JJ.x + cJ.x) * sJ + (2 * JJ.x - 5 * ZJ.x + 4 * cJ.x - eJ.x) * nJ + (-JJ.x + 3 * ZJ.x - 3 * cJ.x + eJ.x) * WJ),
          xJ = .5 * (2 * ZJ.y + (-JJ.y + cJ.y) * sJ + (2 * JJ.y - 5 * ZJ.y + 4 * cJ.y - eJ.y) * nJ + (-JJ.y + 3 * ZJ.y - 3 * cJ.y + eJ.y) * WJ);
        return new hJ(PJ, xJ)
      }
      static ClampToRef(JJ, ZJ, cJ, eJ) {
        return eJ.x = (0, PJ.Clamp)(JJ.x, ZJ.x, cJ.x), eJ.y = (0, PJ.Clamp)(JJ.y, ZJ.y, cJ.y), eJ
      }
      static Clamp(JJ, ZJ, cJ) {
        const eJ = (0, PJ.Clamp)(JJ.x, ZJ.x, cJ.x),
          sJ = (0, PJ.Clamp)(JJ.y, ZJ.y, cJ.y);
        return new hJ(eJ, sJ)
      }
      static Hermite(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = sJ * sJ,
          WJ = sJ * nJ,
          PJ = 2 * WJ - 3 * nJ + 1,
          xJ = -2 * WJ + 3 * nJ,
          FJ = WJ - 2 * nJ + sJ,
          iJ = WJ - nJ,
          SJ = JJ.x * PJ + cJ.x * xJ + ZJ.x * FJ + eJ.x * iJ,
          RJ = JJ.y * PJ + cJ.y * xJ + ZJ.y * FJ + eJ.y * iJ;
        return new hJ(SJ, RJ)
      }
      static Hermite1stDerivative(JJ, ZJ, cJ, eJ, sJ) {
        return this.Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, new hJ)
      }
      static Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = sJ * sJ;
        return nJ.x = 6 * (WJ - sJ) * JJ.x + (3 * WJ - 4 * sJ + 1) * ZJ.x + 6 * (-WJ + sJ) * cJ.x + (3 * WJ - 2 * sJ) * eJ.x, nJ.y = 6 * (WJ - sJ) * JJ.y + (3 * WJ - 4 * sJ + 1) * ZJ.y + 6 * (-WJ + sJ) * cJ.y + (3 * WJ - 2 * sJ) * eJ.y, nJ
      }
      static Lerp(JJ, ZJ, cJ) {
        return hJ.LerpToRef(JJ, ZJ, cJ, new hJ)
      }
      static LerpToRef(JJ, ZJ, cJ, eJ) {
        return eJ.x = JJ.x + (ZJ.x - JJ.x) * cJ, eJ.y = JJ.y + (ZJ.y - JJ.y) * cJ, eJ
      }
      static Dot(JJ, ZJ) {
        return JJ.x * ZJ.x + JJ.y * ZJ.y
      }
      static Normalize(JJ) {
        return hJ.NormalizeToRef(JJ, new hJ)
      }
      static NormalizeToRef(JJ, ZJ) {
        return JJ.normalizeToRef(ZJ), ZJ
      }
      static Minimize(JJ, ZJ) {
        const cJ = JJ.x < ZJ.x ? JJ.x : ZJ.x,
          eJ = JJ.y < ZJ.y ? JJ.y : ZJ.y;
        return new hJ(cJ, eJ)
      }
      static Maximize(JJ, ZJ) {
        const cJ = JJ.x > ZJ.x ? JJ.x : ZJ.x,
          eJ = JJ.y > ZJ.y ? JJ.y : ZJ.y;
        return new hJ(cJ, eJ)
      }
      static Transform(JJ, ZJ) {
        return hJ.TransformToRef(JJ, ZJ, new hJ)
      }
      static TransformToRef(JJ, ZJ, cJ) {
        const eJ = ZJ.m,
          sJ = JJ.x * eJ[0] + JJ.y * eJ[4] + eJ[12],
          nJ = JJ.x * eJ[1] + JJ.y * eJ[5] + eJ[13];
        return cJ.x = sJ, cJ.y = nJ, cJ
      }
      static PointInTriangle(JJ, ZJ, cJ, eJ) {
        const sJ = .5 * (-cJ.y * eJ.x + ZJ.y * (-cJ.x + eJ.x) + ZJ.x * (cJ.y - eJ.y) + cJ.x * eJ.y),
          nJ = sJ < 0 ? -1 : 1,
          WJ = (ZJ.y * eJ.x - ZJ.x * eJ.y + (eJ.y - ZJ.y) * JJ.x + (ZJ.x - eJ.x) * JJ.y) * nJ,
          PJ = (ZJ.x * cJ.y - ZJ.y * cJ.x + (ZJ.y - cJ.y) * JJ.x + (cJ.x - ZJ.x) * JJ.y) * nJ;
        return WJ > 0 && PJ > 0 && WJ + PJ < 2 * sJ * nJ
      }
      static Distance(JJ, ZJ) {
        return Math.sqrt(hJ.DistanceSquared(JJ, ZJ))
      }
      static DistanceSquared(JJ, ZJ) {
        const cJ = JJ.x - ZJ.x,
          eJ = JJ.y - ZJ.y;
        return cJ * cJ + eJ * eJ
      }
      static Center(JJ, ZJ) {
        return hJ.CenterToRef(JJ, ZJ, new hJ)
      }
      static CenterToRef(JJ, ZJ, cJ) {
        return cJ.VJJ((JJ.x + ZJ.x) / 2, (JJ.y + ZJ.y) / 2)
      }
      static DistanceOfPointFromSegment(JJ, ZJ, cJ) {
        const eJ = hJ.DistanceSquared(ZJ, cJ);
        if (0 === eJ) return hJ.Distance(JJ, ZJ);
        const sJ = cJ.subtract(ZJ),
          nJ = Math.max(0, Math.min(1, hJ.Dot(JJ.subtract(ZJ), sJ) / eJ)),
          WJ = ZJ.add(sJ.multiplyByFloats(nJ, nJ));
        return hJ.Distance(JJ, WJ)
      }
    }
    hJ._V8PerformanceHack = new hJ(.5, .5), hJ._ZeroReadOnly = hJ.Zero();
    class SJ {
      get x() {
        return this._x
      }
      set x(JJ) {
        this._x = JJ, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(JJ) {
        this._y = JJ, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(JJ) {
        this._z = JJ, this._isDirty = !0
      }
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = JJ, this._y = ZJ, this._z = cJ
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "Jt"
      }
      getHashCode() {
        let JJ = iJ(this._x);
        return JJ = 397 * JJ ^ iJ(this._y), JJ = 397 * JJ ^ iJ(this._z), JJ
      }
      gsJ() {
        return [this._x, this._y, this._z]
      }
      toArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return JJ[ZJ] = this._x, JJ[ZJ + 1] = this._y, JJ[ZJ + 2] = this._z, this
      }
      jh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return SJ.FromArrayToRef(JJ, ZJ, this), this
      }
      toQuaternion() {
        return CJ.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(JJ) {
        return this._x += JJ._x, this._y += JJ._y, this._z += JJ._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(JJ, ZJ, cJ) {
        return this._x += JJ, this._y += ZJ, this._z += cJ, this._isDirty = !0, this
      }
      add(JJ) {
        return new SJ(this._x + JJ._x, this._y + JJ._y, this._z + JJ._z)
      }
      addToRef(JJ, ZJ) {
        return ZJ._x = this._x + JJ._x, ZJ._y = this._y + JJ._y, ZJ._z = this._z + JJ._z, ZJ._isDirty = !0, ZJ
      }
      VsJ(JJ) {
        return this._x -= JJ._x, this._y -= JJ._y, this._z -= JJ._z, this._isDirty = !0, this
      }
      subtract(JJ) {
        return new SJ(this._x - JJ._x, this._y - JJ._y, this._z - JJ._z)
      }
      subtractToRef(JJ, ZJ) {
        return this.subtractFromFloatsToRef(JJ._x, JJ._y, JJ._z, ZJ)
      }
      subtractFromFloats(JJ, ZJ, cJ) {
        return new SJ(this._x - JJ, this._y - ZJ, this._z - cJ)
      }
      subtractFromFloatsToRef(JJ, ZJ, cJ, eJ) {
        return eJ._x = this._x - JJ, eJ._y = this._y - ZJ, eJ._z = this._z - cJ, eJ._isDirty = !0, eJ
      }
      bg() {
        return new SJ(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(JJ) {
        return JJ._x = -1 * this._x, JJ._y = -1 * this._y, JJ._z = -1 * this._z, JJ._isDirty = !0, JJ
      }
      scaleInPlace(JJ) {
        return this._x *= JJ, this._y *= JJ, this._z *= JJ, this._isDirty = !0, this
      }
      scale(JJ) {
        return new SJ(this._x * JJ, this._y * JJ, this._z * JJ)
      }
      scaleToRef(JJ, ZJ) {
        return ZJ._x = this._x * JJ, ZJ._y = this._y * JJ, ZJ._z = this._z * JJ, ZJ._isDirty = !0, ZJ
      }
      getNormalToRef(JJ) {
        const ZJ = this.length();
        let cJ = Math.acos(this._y / ZJ);
        const eJ = Math.atan2(this._z, this._x);
        cJ > Math.PI / 2 ? cJ -= Math.PI / 2 : cJ += Math.PI / 2;
        const sJ = ZJ * Math.sin(cJ) * Math.cos(eJ),
          nJ = ZJ * Math.cos(cJ),
          WJ = ZJ * Math.sin(cJ) * Math.sin(eJ);
        return JJ.set(sJ, nJ, WJ), JJ
      }
      applyRotationQuaternionToRef(JJ, ZJ) {
        const cJ = this._x,
          eJ = this._y,
          sJ = this._z,
          nJ = JJ._x,
          WJ = JJ._y,
          PJ = JJ._z,
          xJ = JJ._w,
          FJ = 2 * (WJ * sJ - PJ * eJ),
          iJ = 2 * (PJ * cJ - nJ * sJ),
          hJ = 2 * (nJ * eJ - WJ * cJ);
        return ZJ._x = cJ + xJ * FJ + WJ * hJ - PJ * iJ, ZJ._y = eJ + xJ * iJ + PJ * FJ - nJ * hJ, ZJ._z = sJ + xJ * hJ + nJ * iJ - WJ * FJ, ZJ._isDirty = !0, ZJ
      }
      applyRotationQuaternionInPlace(JJ) {
        return this.applyRotationQuaternionToRef(JJ, this)
      }
      applyRotationQuaternion(JJ) {
        return this.applyRotationQuaternionToRef(JJ, new SJ)
      }
      scaleAndAddToRef(JJ, ZJ) {
        return ZJ._x += this._x * JJ, ZJ._y += this._y * JJ, ZJ._z += this._z * JJ, ZJ._isDirty = !0, ZJ
      }
      projectOnPlane(JJ, ZJ) {
        return this.projectOnPlaneToRef(JJ, ZJ, new SJ)
      }
      projectOnPlaneToRef(JJ, ZJ, cJ) {
        const eJ = JJ.normal,
          sJ = JJ.d,
          nJ = gJ.Jt[0];
        this.subtractToRef(ZJ, nJ), nJ.normalize();
        const WJ = SJ.Dot(nJ, eJ);
        if (Math.abs(WJ) < 1e-10) cJ.eJJ(1 / 0);
        else {
          const JJ = -(SJ.Dot(ZJ, eJ) + sJ) / WJ,
            PJ = nJ.scaleInPlace(JJ);
          ZJ.addToRef(PJ, cJ)
        }
        return cJ
      }
      equals(JJ) {
        return JJ && this._x === JJ._x && this._y === JJ._y && this._z === JJ._z
      }
      equalsWithEpsilon(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.b;
        return JJ && (0, PJ.WithinEpsilon)(this._x, JJ._x, ZJ) && (0, PJ.WithinEpsilon)(this._y, JJ._y, ZJ) && (0, PJ.WithinEpsilon)(this._z, JJ._z, ZJ)
      }
      APJ(JJ, ZJ, cJ) {
        return this._x === JJ && this._y === ZJ && this._z === cJ
      }
      multiplyInPlace(JJ) {
        return this._x *= JJ._x, this._y *= JJ._y, this._z *= JJ._z, this._isDirty = !0, this
      }
      multiply(JJ) {
        return this.multiplyByFloats(JJ._x, JJ._y, JJ._z)
      }
      multiplyToRef(JJ, ZJ) {
        return ZJ._x = this._x * JJ._x, ZJ._y = this._y * JJ._y, ZJ._z = this._z * JJ._z, ZJ._isDirty = !0, ZJ
      }
      multiplyByFloats(JJ, ZJ, cJ) {
        return new SJ(this._x * JJ, this._y * ZJ, this._z * cJ)
      }
      divide(JJ) {
        return new SJ(this._x / JJ._x, this._y / JJ._y, this._z / JJ._z)
      }
      divideToRef(JJ, ZJ) {
        return ZJ._x = this._x / JJ._x, ZJ._y = this._y / JJ._y, ZJ._z = this._z / JJ._z, ZJ._isDirty = !0, ZJ
      }
      divideInPlace(JJ) {
        return this._x = this._x / JJ._x, this._y = this._y / JJ._y, this._z = this._z / JJ._z, this._isDirty = !0, this
      }
      minimizeInPlace(JJ) {
        return this.minimizeInPlaceFromFloats(JJ._x, JJ._y, JJ._z)
      }
      maximizeInPlace(JJ) {
        return this.maximizeInPlaceFromFloats(JJ._x, JJ._y, JJ._z)
      }
      minimizeInPlaceFromFloats(JJ, ZJ, cJ) {
        return JJ < this._x && (this.x = JJ), ZJ < this._y && (this.y = ZJ), cJ < this._z && (this.z = cJ), this
      }
      maximizeInPlaceFromFloats(JJ, ZJ, cJ) {
        return JJ > this._x && (this.x = JJ), ZJ > this._y && (this.y = ZJ), cJ > this._z && (this.z = cJ), this
      }
      isNonUniformWithinEpsilon(JJ) {
        const ZJ = Math.abs(this._x),
          cJ = Math.abs(this._y);
        if (!(0, PJ.WithinEpsilon)(ZJ, cJ, JJ)) return !0;
        const eJ = Math.abs(this._z);
        return !(0, PJ.WithinEpsilon)(ZJ, eJ, JJ) || !(0, PJ.WithinEpsilon)(cJ, eJ, JJ)
      }
      get isNonUniform() {
        const JJ = Math.abs(this._x);
        if (JJ !== Math.abs(this._y)) return !0;
        return JJ !== Math.abs(this._z)
      }
      floorToRef(JJ) {
        return JJ._x = Math.floor(this._x), JJ._y = Math.floor(this._y), JJ._z = Math.floor(this._z), JJ._isDirty = !0, JJ
      }
      floor() {
        return new SJ(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(JJ) {
        return JJ._x = this._x - Math.floor(this._x), JJ._y = this._y - Math.floor(this._y), JJ._z = this._z - Math.floor(this._z), JJ._isDirty = !0, JJ
      }
      fract() {
        return new SJ(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(JJ) {
        if ("xyz" === (JJ = JJ.toLowerCase())) return this;
        const ZJ = gJ.Jt[0].yV(this);
        return this.x = ZJ[JJ[0]], this.y = ZJ[JJ[1]], this.z = ZJ[JJ[2]], this
      }
      rotateByQuaternionToRef(JJ, ZJ) {
        return JJ.toRotationMatrix(gJ.Matrix[0]), SJ.TransformCoordinatesToRef(this, gJ.Matrix[0], ZJ), ZJ
      }
      rotateByQuaternionAroundPointToRef(JJ, ZJ, cJ) {
        return this.subtractToRef(ZJ, gJ.Jt[0]), gJ.Jt[0].rotateByQuaternionToRef(JJ, gJ.Jt[0]), ZJ.addToRef(gJ.Jt[0], cJ), cJ
      }
      cross(JJ) {
        return SJ.CrossToRef(this, JJ, new SJ)
      }
      normalizeFromLength(JJ) {
        return 0 === JJ || 1 === JJ ? this : this.scaleInPlace(1 / JJ)
      }
      normalizeToNew() {
        return this.normalizeToRef(new SJ)
      }
      normalizeToRef(JJ) {
        const ZJ = this.length();
        return 0 === ZJ || 1 === ZJ ? (JJ._x = this._x, JJ._y = this._y, JJ._z = this._z, JJ._isDirty = !0, JJ) : this.scaleToRef(1 / ZJ, JJ)
      }
      clone() {
        return new SJ(this._x, this._y, this._z)
      }
      yV(JJ) {
        return this.VJJ(JJ._x, JJ._y, JJ._z)
      }
      VJJ(JJ, ZJ, cJ) {
        return this._x = JJ, this._y = ZJ, this._z = cJ, this._isDirty = !0, this
      }
      set(JJ, ZJ, cJ) {
        return this.VJJ(JJ, ZJ, cJ)
      }
      eJJ(JJ) {
        return this._x = this._y = this._z = JJ, this._isDirty = !0, this
      }
      static GetClipFactor(JJ, ZJ, cJ, eJ) {
        const sJ = SJ.Dot(JJ, cJ);
        return (sJ - eJ) / (sJ - SJ.Dot(ZJ, cJ))
      }
      static GetAngleBetweenVectors(JJ, ZJ, cJ) {
        const eJ = JJ.normalizeToRef(gJ.Jt[1]),
          sJ = ZJ.normalizeToRef(gJ.Jt[2]);
        let nJ = SJ.Dot(eJ, sJ);
        nJ = (0, PJ.Clamp)(nJ, -1, 1);
        const WJ = Math.acos(nJ),
          xJ = gJ.Jt[3];
        return SJ.CrossToRef(eJ, sJ, xJ), SJ.Dot(xJ, cJ) > 0 ? isNaN(WJ) ? 0 : WJ : isNaN(WJ) ? -Math.PI : -Math.acos(nJ)
      }
      static GetAngleBetweenVectorsOnPlane(JJ, ZJ, cJ) {
        gJ.Jt[0].yV(JJ);
        const eJ = gJ.Jt[0];
        gJ.Jt[1].yV(ZJ);
        const sJ = gJ.Jt[1];
        gJ.Jt[2].yV(cJ);
        const nJ = gJ.Jt[2],
          WJ = gJ.Jt[3],
          xJ = gJ.Jt[4];
        eJ.normalize(), sJ.normalize(), nJ.normalize(), SJ.CrossToRef(nJ, eJ, WJ), SJ.CrossToRef(WJ, nJ, xJ);
        const FJ = Math.atan2(SJ.Dot(sJ, WJ), SJ.Dot(sJ, xJ));
        return (0, PJ.NormalizeRadians)(FJ)
      }
      static PitchYawRollToMoveBetweenPointsToRef(JJ, ZJ, cJ) {
        const eJ = pJ.Jt[0];
        return ZJ.subtractToRef(JJ, eJ), cJ._y = Math.atan2(eJ.x, eJ.z) || 0, cJ._x = Math.atan2(Math.sqrt(eJ.x ** 2 + eJ.z ** 2), eJ.y) || 0, cJ._z = 0, cJ._isDirty = !0, cJ
      }
      static PitchYawRollToMoveBetweenPoints(JJ, ZJ) {
        const cJ = SJ.Zero();
        return SJ.PitchYawRollToMoveBetweenPointsToRef(JJ, ZJ, cJ)
      }
      static SlerpToRef(JJ, ZJ, cJ, sJ) {
        cJ = (0, PJ.Clamp)(cJ, 0, 1);
        const nJ = gJ.Jt[0],
          WJ = gJ.Jt[1];
        nJ.yV(JJ);
        const xJ = nJ.length();
        nJ.normalizeFromLength(xJ), WJ.yV(ZJ);
        const FJ = WJ.length();
        WJ.normalizeFromLength(FJ);
        const iJ = SJ.Dot(nJ, WJ);
        let hJ, RJ;
        if (iJ < 1 - eJ.b) {
          const JJ = Math.acos(iJ),
            ZJ = 1 / Math.sin(JJ);
          hJ = Math.sin((1 - cJ) * JJ) * ZJ, RJ = Math.sin(cJ * JJ) * ZJ
        } else hJ = 1 - cJ, RJ = cJ;
        return nJ.scaleInPlace(hJ), WJ.scaleInPlace(RJ), sJ.yV(nJ).addInPlace(WJ), sJ.scaleInPlace((0, PJ.Lerp)(xJ, FJ, cJ)), sJ
      }
      static SmoothToRef(JJ, ZJ, cJ, eJ, sJ) {
        return SJ.SlerpToRef(JJ, ZJ, 0 === eJ ? 1 : cJ / eJ, sJ), sJ
      }
      static FromArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new SJ(JJ[ZJ], JJ[ZJ + 1], JJ[ZJ + 2])
      }
      static FromFloatArray(JJ, ZJ) {
        return SJ.FromArray(JJ, ZJ)
      }
      static FromArrayToRef(JJ, ZJ, cJ) {
        return cJ._x = JJ[ZJ], cJ._y = JJ[ZJ + 1], cJ._z = JJ[ZJ + 2], cJ._isDirty = !0, cJ
      }
      static FromFloatArrayToRef(JJ, ZJ, cJ) {
        return SJ.FromArrayToRef(JJ, ZJ, cJ)
      }
      static FromFloatsToRef(JJ, ZJ, cJ, eJ) {
        return eJ.VJJ(JJ, ZJ, cJ), eJ
      }
      static Zero() {
        return new SJ(0, 0, 0)
      }
      static One() {
        return new SJ(1, 1, 1)
      }
      static Up() {
        return new SJ(0, 1, 0)
      }
      static get UpReadOnly() {
        return SJ._UpReadOnly
      }
      static get DownReadOnly() {
        return SJ._DownReadOnly
      }
      static get RightReadOnly() {
        return SJ._RightReadOnly
      }
      static get LeftReadOnly() {
        return SJ._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return SJ._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return SJ._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return SJ._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return SJ._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return SJ._ZeroReadOnly
      }
      static get OneReadOnly() {
        return SJ._OneReadOnly
      }
      static Down() {
        return new SJ(0, -1, 0)
      }
      static Forward() {
        return new SJ(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new SJ(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new SJ(1, 0, 0)
      }
      static Left() {
        return new SJ(-1, 0, 0)
      }
      static Random() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new SJ((0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ))
      }
      static RandomToRef() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).VJJ((0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ))
      }
      static TransformCoordinates(JJ, ZJ) {
        const cJ = SJ.Zero();
        return SJ.TransformCoordinatesToRef(JJ, ZJ, cJ), cJ
      }
      static TransformCoordinatesToRef(JJ, ZJ, cJ) {
        return SJ.TransformCoordinatesFromFloatsToRef(JJ._x, JJ._y, JJ._z, ZJ, cJ), cJ
      }
      static TransformCoordinatesFromFloatsToRef(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = eJ.m,
          WJ = JJ * nJ[0] + ZJ * nJ[4] + cJ * nJ[8] + nJ[12],
          PJ = JJ * nJ[1] + ZJ * nJ[5] + cJ * nJ[9] + nJ[13],
          xJ = JJ * nJ[2] + ZJ * nJ[6] + cJ * nJ[10] + nJ[14],
          FJ = 1 / (JJ * nJ[3] + ZJ * nJ[7] + cJ * nJ[11] + nJ[15]);
        return sJ._x = WJ * FJ, sJ._y = PJ * FJ, sJ._z = xJ * FJ, sJ._isDirty = !0, sJ
      }
      static TransformNormal(JJ, ZJ) {
        const cJ = SJ.Zero();
        return SJ.TransformNormalToRef(JJ, ZJ, cJ), cJ
      }
      static TransformNormalToRef(JJ, ZJ, cJ) {
        return this.TransformNormalFromFloatsToRef(JJ._x, JJ._y, JJ._z, ZJ, cJ), cJ
      }
      static TransformNormalFromFloatsToRef(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = eJ.m;
        return sJ._x = JJ * nJ[0] + ZJ * nJ[4] + cJ * nJ[8], sJ._y = JJ * nJ[1] + ZJ * nJ[5] + cJ * nJ[9], sJ._z = JJ * nJ[2] + ZJ * nJ[6] + cJ * nJ[10], sJ._isDirty = !0, sJ
      }
      static CatmullRom(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = sJ * sJ,
          WJ = sJ * nJ,
          PJ = .5 * (2 * ZJ._x + (-JJ._x + cJ._x) * sJ + (2 * JJ._x - 5 * ZJ._x + 4 * cJ._x - eJ._x) * nJ + (-JJ._x + 3 * ZJ._x - 3 * cJ._x + eJ._x) * WJ),
          xJ = .5 * (2 * ZJ._y + (-JJ._y + cJ._y) * sJ + (2 * JJ._y - 5 * ZJ._y + 4 * cJ._y - eJ._y) * nJ + (-JJ._y + 3 * ZJ._y - 3 * cJ._y + eJ._y) * WJ),
          FJ = .5 * (2 * ZJ._z + (-JJ._z + cJ._z) * sJ + (2 * JJ._z - 5 * ZJ._z + 4 * cJ._z - eJ._z) * nJ + (-JJ._z + 3 * ZJ._z - 3 * cJ._z + eJ._z) * WJ);
        return new SJ(PJ, xJ, FJ)
      }
      static Clamp(JJ, ZJ, cJ) {
        const eJ = new SJ;
        return SJ.ClampToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static ClampToRef(JJ, ZJ, cJ, eJ) {
        let sJ = JJ._x;
        sJ = sJ > cJ._x ? cJ._x : sJ, sJ = sJ < ZJ._x ? ZJ._x : sJ;
        let nJ = JJ._y;
        nJ = nJ > cJ._y ? cJ._y : nJ, nJ = nJ < ZJ._y ? ZJ._y : nJ;
        let WJ = JJ._z;
        return WJ = WJ > cJ._z ? cJ._z : WJ, WJ = WJ < ZJ._z ? ZJ._z : WJ, eJ.VJJ(sJ, nJ, WJ), eJ
      }
      static CheckExtends(JJ, ZJ, cJ) {
        ZJ.minimizeInPlace(JJ), cJ.maximizeInPlace(JJ)
      }
      static Hermite(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = sJ * sJ,
          WJ = sJ * nJ,
          PJ = 2 * WJ - 3 * nJ + 1,
          xJ = -2 * WJ + 3 * nJ,
          FJ = WJ - 2 * nJ + sJ,
          iJ = WJ - nJ,
          hJ = JJ._x * PJ + cJ._x * xJ + ZJ._x * FJ + eJ._x * iJ,
          RJ = JJ._y * PJ + cJ._y * xJ + ZJ._y * FJ + eJ._y * iJ,
          CJ = JJ._z * PJ + cJ._z * xJ + ZJ._z * FJ + eJ._z * iJ;
        return new SJ(hJ, RJ, CJ)
      }
      static Hermite1stDerivative(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = new SJ;
        return this.Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ), nJ
      }
      static Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = sJ * sJ;
        return nJ._x = 6 * (WJ - sJ) * JJ._x + (3 * WJ - 4 * sJ + 1) * ZJ._x + 6 * (-WJ + sJ) * cJ._x + (3 * WJ - 2 * sJ) * eJ._x, nJ._y = 6 * (WJ - sJ) * JJ._y + (3 * WJ - 4 * sJ + 1) * ZJ._y + 6 * (-WJ + sJ) * cJ._y + (3 * WJ - 2 * sJ) * eJ._y, nJ._z = 6 * (WJ - sJ) * JJ._z + (3 * WJ - 4 * sJ + 1) * ZJ._z + 6 * (-WJ + sJ) * cJ._z + (3 * WJ - 2 * sJ) * eJ._z, nJ._isDirty = !0, nJ
      }
      static Lerp(JJ, ZJ, cJ) {
        const eJ = new SJ(0, 0, 0);
        return SJ.LerpToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static LerpToRef(JJ, ZJ, cJ, eJ) {
        return eJ._x = JJ._x + (ZJ._x - JJ._x) * cJ, eJ._y = JJ._y + (ZJ._y - JJ._y) * cJ, eJ._z = JJ._z + (ZJ._z - JJ._z) * cJ, eJ._isDirty = !0, eJ
      }
      static Dot(JJ, ZJ) {
        return JJ._x * ZJ._x + JJ._y * ZJ._y + JJ._z * ZJ._z
      }
      dot(JJ) {
        return this._x * JJ._x + this._y * JJ._y + this._z * JJ._z
      }
      static Cross(JJ, ZJ) {
        const cJ = new SJ;
        return SJ.CrossToRef(JJ, ZJ, cJ), cJ
      }
      static CrossToRef(JJ, ZJ, cJ) {
        const eJ = JJ._y * ZJ._z - JJ._z * ZJ._y,
          sJ = JJ._z * ZJ._x - JJ._x * ZJ._z,
          nJ = JJ._x * ZJ._y - JJ._y * ZJ._x;
        return cJ.VJJ(eJ, sJ, nJ), cJ
      }
      static Normalize(JJ) {
        const ZJ = SJ.Zero();
        return SJ.NormalizeToRef(JJ, ZJ), ZJ
      }
      static NormalizeToRef(JJ, ZJ) {
        return JJ.normalizeToRef(ZJ), ZJ
      }
      static Project(JJ, ZJ, cJ, eJ) {
        const sJ = new SJ;
        return SJ.ProjectToRef(JJ, ZJ, cJ, eJ, sJ), sJ
      }
      static ProjectToRef(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = eJ.width,
          PJ = eJ.height,
          xJ = eJ.x,
          FJ = eJ.y,
          iJ = gJ.Matrix[1],
          hJ = WJ.d.LastCreatedEngine?.isNDCHalfZRange,
          RJ = hJ ? 1 : .5,
          CJ = hJ ? 0 : .5;
        tJ.FromValuesToRef(nJ / 2, 0, 0, 0, 0, -PJ / 2, 0, 0, 0, 0, RJ, 0, xJ + nJ / 2, PJ / 2 + FJ, CJ, 1, iJ);
        const pJ = gJ.Matrix[0];
        return ZJ.multiplyToRef(cJ, pJ), pJ.multiplyToRef(iJ, pJ), SJ.TransformCoordinatesToRef(JJ, pJ, sJ), sJ
      }
      static Reflect(JJ, ZJ) {
        return this.ReflectToRef(JJ, ZJ, new SJ)
      }
      static ReflectToRef(JJ, ZJ, cJ) {
        const eJ = pJ.Jt[0];
        return eJ.yV(ZJ).scaleInPlace(2 * SJ.Dot(JJ, ZJ)), cJ.yV(JJ).VsJ(eJ)
      }
      static UnprojectFromTransform(JJ, ZJ, cJ, eJ, sJ) {
        return this.Unproject(JJ, ZJ, cJ, eJ, sJ, tJ.IdentityReadOnly)
      }
      static Unproject(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = new SJ;
        return SJ.UnprojectToRef(JJ, ZJ, cJ, eJ, sJ, nJ, WJ), WJ
      }
      static UnprojectToRef(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        return SJ.UnprojectFloatsToRef(JJ._x, JJ._y, JJ._z, ZJ, cJ, eJ, sJ, nJ, WJ), WJ
      }
      static UnprojectFloatsToRef(JJ, ZJ, cJ, eJ, sJ, nJ, PJ, xJ, FJ) {
        const iJ = gJ.Matrix[0];
        nJ.multiplyToRef(PJ, iJ), iJ.multiplyToRef(xJ, iJ), iJ.invert();
        const hJ = gJ.Jt[0];
        return hJ.x = JJ / eJ * 2 - 1, hJ.y = -(ZJ / sJ * 2 - 1), WJ.d.LastCreatedEngine?.isNDCHalfZRange ? hJ.z = cJ : hJ.z = 2 * cJ - 1, SJ.TransformCoordinatesToRef(hJ, iJ, FJ), FJ
      }
      static Minimize(JJ, ZJ) {
        const cJ = new SJ;
        return cJ.yV(JJ), cJ.minimizeInPlace(ZJ), cJ
      }
      static Maximize(JJ, ZJ) {
        const cJ = new SJ;
        return cJ.yV(JJ), cJ.maximizeInPlace(ZJ), cJ
      }
      static Distance(JJ, ZJ) {
        return Math.sqrt(SJ.DistanceSquared(JJ, ZJ))
      }
      static DistanceSquared(JJ, ZJ) {
        const cJ = JJ._x - ZJ._x,
          eJ = JJ._y - ZJ._y,
          sJ = JJ._z - ZJ._z;
        return cJ * cJ + eJ * eJ + sJ * sJ
      }
      static ProjectOnTriangleToRef(JJ, ZJ, cJ, sJ, nJ) {
        const WJ = gJ.Jt[0],
          xJ = gJ.Jt[1],
          FJ = gJ.Jt[2],
          iJ = gJ.Jt[3],
          hJ = gJ.Jt[4];
        cJ.subtractToRef(ZJ, WJ), sJ.subtractToRef(ZJ, xJ), sJ.subtractToRef(cJ, FJ);
        const RJ = WJ.length(),
          CJ = xJ.length(),
          tJ = FJ.length();
        if (RJ < eJ.b || CJ < eJ.b || tJ < eJ.b) return nJ.yV(ZJ), SJ.Distance(JJ, ZJ);
        JJ.subtractToRef(ZJ, hJ), SJ.CrossToRef(WJ, xJ, iJ);
        const pJ = iJ.length();
        if (pJ < eJ.b) return nJ.yV(ZJ), SJ.Distance(JJ, ZJ);
        iJ.normalizeFromLength(pJ);
        let qJ = hJ.length();
        if (qJ < eJ.b) return nJ.yV(ZJ), 0;
        hJ.normalizeFromLength(qJ);
        const jJ = SJ.Dot(iJ, hJ),
          IJ = gJ.Jt[5],
          wJ = gJ.Jt[6];
        IJ.yV(iJ).scaleInPlace(-qJ * jJ), wJ.yV(JJ).addInPlace(IJ);
        const LJ = gJ.Jt[4],
          AJ = gJ.Jt[5],
          bJ = gJ.Jt[7],
          EJ = gJ.Jt[8];
        LJ.yV(WJ).scaleInPlace(1 / RJ), EJ.yV(xJ).scaleInPlace(1 / CJ), LJ.addInPlace(EJ).scaleInPlace(-1), AJ.yV(WJ).scaleInPlace(-1 / RJ), EJ.yV(FJ).scaleInPlace(1 / tJ), AJ.addInPlace(EJ).scaleInPlace(-1), bJ.yV(FJ).scaleInPlace(-1 / tJ), EJ.yV(xJ).scaleInPlace(-1 / CJ), bJ.addInPlace(EJ).scaleInPlace(-1);
        const HJ = gJ.Jt[9];
        let aJ;
        HJ.yV(wJ).VsJ(ZJ), SJ.CrossToRef(LJ, HJ, EJ), aJ = SJ.Dot(EJ, iJ);
        const vJ = aJ;
        HJ.yV(wJ).VsJ(cJ), SJ.CrossToRef(AJ, HJ, EJ), aJ = SJ.Dot(EJ, iJ);
        const zJ = aJ;
        HJ.yV(wJ).VsJ(sJ), SJ.CrossToRef(bJ, HJ, EJ), aJ = SJ.Dot(EJ, iJ);
        const QJ = aJ,
          VJ = gJ.Jt[10];
        let GJ, kJ;
        vJ > 0 && zJ < 0 ? (VJ.yV(WJ), GJ = ZJ, kJ = cJ) : zJ > 0 && QJ < 0 ? (VJ.yV(FJ), GJ = cJ, kJ = sJ) : (VJ.yV(xJ).scaleInPlace(-1), GJ = sJ, kJ = ZJ);
        const dJ = gJ.Jt[9],
          MJ = gJ.Jt[4];
        GJ.subtractToRef(wJ, EJ), kJ.subtractToRef(wJ, dJ), SJ.CrossToRef(EJ, dJ, MJ);
        if (!(SJ.Dot(MJ, iJ) < 0)) return nJ.yV(wJ), Math.abs(qJ * jJ);
        const YJ = gJ.Jt[5];
        SJ.CrossToRef(VJ, MJ, YJ), YJ.normalize();
        const uJ = gJ.Jt[9];
        uJ.yV(GJ).VsJ(wJ);
        const OJ = uJ.length();
        if (OJ < eJ.b) return nJ.yV(GJ), SJ.Distance(JJ, GJ);
        uJ.normalizeFromLength(OJ);
        const KJ = SJ.Dot(YJ, uJ),
          lJ = gJ.Jt[7];
        lJ.yV(wJ).addInPlace(YJ.scaleInPlace(OJ * KJ)), EJ.yV(lJ).VsJ(GJ), qJ = VJ.length(), VJ.normalizeFromLength(qJ);
        let NJ = SJ.Dot(EJ, VJ) / Math.max(qJ, eJ.b);
        return NJ = (0, PJ.Clamp)(NJ, 0, 1), lJ.yV(GJ).addInPlace(VJ.scaleInPlace(NJ * qJ)), nJ.yV(lJ), SJ.Distance(JJ, lJ)
      }
      static Center(JJ, ZJ) {
        return SJ.CenterToRef(JJ, ZJ, SJ.Zero())
      }
      static CenterToRef(JJ, ZJ, cJ) {
        return cJ.VJJ((JJ._x + ZJ._x) / 2, (JJ._y + ZJ._y) / 2, (JJ._z + ZJ._z) / 2)
      }
      static RotationFromAxis(JJ, ZJ, cJ) {
        const eJ = new SJ;
        return SJ.RotationFromAxisToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static RotationFromAxisToRef(JJ, ZJ, cJ, eJ) {
        const sJ = gJ.Quaternion[0];
        return CJ.RotationQuaternionFromAxisToRef(JJ, ZJ, cJ, sJ), sJ.toEulerAnglesToRef(eJ), eJ
      }
    }
    SJ._V8PerformanceHack = new SJ(.5, .5, .5), SJ._UpReadOnly = SJ.Up(), SJ._DownReadOnly = SJ.Down(), SJ._LeftHandedForwardReadOnly = SJ.Forward(!1), SJ._RightHandedForwardReadOnly = SJ.Forward(!0), SJ._LeftHandedBackwardReadOnly = SJ.Backward(!1), SJ._RightHandedBackwardReadOnly = SJ.Backward(!0), SJ._RightReadOnly = SJ.Right(), SJ._LeftReadOnly = SJ.Left(), SJ._ZeroReadOnly = SJ.Zero(), SJ._OneReadOnly = SJ.One();
    class RJ {
      get x() {
        return this._x
      }
      set x(JJ) {
        this._x = JJ, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(JJ) {
        this._y = JJ, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(JJ) {
        this._z = JJ, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(JJ) {
        this._w = JJ, this._isDirty = !0
      }
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = JJ, this._y = ZJ, this._z = cJ, this._w = eJ
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let JJ = iJ(this._x);
        return JJ = 397 * JJ ^ iJ(this._y), JJ = 397 * JJ ^ iJ(this._z), JJ = 397 * JJ ^ iJ(this._w), JJ
      }
      gsJ() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(JJ, ZJ) {
        return void 0 === ZJ && (ZJ = 0), JJ[ZJ] = this._x, JJ[ZJ + 1] = this._y, JJ[ZJ + 2] = this._z, JJ[ZJ + 3] = this._w, this
      }
      jh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return RJ.FromArrayToRef(JJ, ZJ, this), this
      }
      addInPlace(JJ) {
        return this.x += JJ._x, this.y += JJ._y, this.z += JJ._z, this.w += JJ._w, this
      }
      addInPlaceFromFloats(JJ, ZJ, cJ, eJ) {
        return this.x += JJ, this.y += ZJ, this.z += cJ, this.w += eJ, this
      }
      add(JJ) {
        return new RJ(this._x + JJ.x, this._y + JJ.y, this._z + JJ.z, this._w + JJ.w)
      }
      addToRef(JJ, ZJ) {
        return ZJ.x = this._x + JJ.x, ZJ.y = this._y + JJ.y, ZJ.z = this._z + JJ.z, ZJ.w = this._w + JJ.w, ZJ
      }
      VsJ(JJ) {
        return this.x -= JJ.x, this.y -= JJ.y, this.z -= JJ.z, this.w -= JJ.w, this
      }
      subtract(JJ) {
        return new RJ(this._x - JJ.x, this._y - JJ.y, this._z - JJ.z, this._w - JJ.w)
      }
      subtractToRef(JJ, ZJ) {
        return ZJ.x = this._x - JJ.x, ZJ.y = this._y - JJ.y, ZJ.z = this._z - JJ.z, ZJ.w = this._w - JJ.w, ZJ
      }
      subtractFromFloats(JJ, ZJ, cJ, eJ) {
        return new RJ(this._x - JJ, this._y - ZJ, this._z - cJ, this._w - eJ)
      }
      subtractFromFloatsToRef(JJ, ZJ, cJ, eJ, sJ) {
        return sJ.x = this._x - JJ, sJ.y = this._y - ZJ, sJ.z = this._z - cJ, sJ.w = this._w - eJ, sJ
      }
      bg() {
        return new RJ(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(JJ) {
        return JJ.x = -this._x, JJ.y = -this._y, JJ.z = -this._z, JJ.w = -this._w, JJ
      }
      scaleInPlace(JJ) {
        return this.x *= JJ, this.y *= JJ, this.z *= JJ, this.w *= JJ, this
      }
      scale(JJ) {
        return new RJ(this._x * JJ, this._y * JJ, this._z * JJ, this._w * JJ)
      }
      scaleToRef(JJ, ZJ) {
        return ZJ.x = this._x * JJ, ZJ.y = this._y * JJ, ZJ.z = this._z * JJ, ZJ.w = this._w * JJ, ZJ
      }
      scaleAndAddToRef(JJ, ZJ) {
        return ZJ.x += this._x * JJ, ZJ.y += this._y * JJ, ZJ.z += this._z * JJ, ZJ.w += this._w * JJ, ZJ
      }
      equals(JJ) {
        return JJ && this._x === JJ.x && this._y === JJ.y && this._z === JJ.z && this._w === JJ.w
      }
      equalsWithEpsilon(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.b;
        return JJ && (0, PJ.WithinEpsilon)(this._x, JJ.x, ZJ) && (0, PJ.WithinEpsilon)(this._y, JJ.y, ZJ) && (0, PJ.WithinEpsilon)(this._z, JJ.z, ZJ) && (0, PJ.WithinEpsilon)(this._w, JJ.w, ZJ)
      }
      APJ(JJ, ZJ, cJ, eJ) {
        return this._x === JJ && this._y === ZJ && this._z === cJ && this._w === eJ
      }
      multiplyInPlace(JJ) {
        return this.x *= JJ.x, this.y *= JJ.y, this.z *= JJ.z, this.w *= JJ.w, this
      }
      multiply(JJ) {
        return new RJ(this._x * JJ.x, this._y * JJ.y, this._z * JJ.z, this._w * JJ.w)
      }
      multiplyToRef(JJ, ZJ) {
        return ZJ.x = this._x * JJ.x, ZJ.y = this._y * JJ.y, ZJ.z = this._z * JJ.z, ZJ.w = this._w * JJ.w, ZJ
      }
      multiplyByFloats(JJ, ZJ, cJ, eJ) {
        return new RJ(this._x * JJ, this._y * ZJ, this._z * cJ, this._w * eJ)
      }
      divide(JJ) {
        return new RJ(this._x / JJ.x, this._y / JJ.y, this._z / JJ.z, this._w / JJ.w)
      }
      divideToRef(JJ, ZJ) {
        return ZJ.x = this._x / JJ.x, ZJ.y = this._y / JJ.y, ZJ.z = this._z / JJ.z, ZJ.w = this._w / JJ.w, ZJ
      }
      divideInPlace(JJ) {
        return this.divideToRef(JJ, this)
      }
      minimizeInPlace(JJ) {
        return JJ.x < this._x && (this.x = JJ.x), JJ.y < this._y && (this.y = JJ.y), JJ.z < this._z && (this.z = JJ.z), JJ.w < this._w && (this.w = JJ.w), this
      }
      maximizeInPlace(JJ) {
        return JJ.x > this._x && (this.x = JJ.x), JJ.y > this._y && (this.y = JJ.y), JJ.z > this._z && (this.z = JJ.z), JJ.w > this._w && (this.w = JJ.w), this
      }
      minimizeInPlaceFromFloats(JJ, ZJ, cJ, eJ) {
        return this.x = Math.min(JJ, this._x), this.y = Math.min(ZJ, this._y), this.z = Math.min(cJ, this._z), this.w = Math.min(eJ, this._w), this
      }
      maximizeInPlaceFromFloats(JJ, ZJ, cJ, eJ) {
        return this.x = Math.max(JJ, this._x), this.y = Math.max(ZJ, this._y), this.z = Math.max(cJ, this._z), this.w = Math.max(eJ, this._w), this
      }
      floorToRef(JJ) {
        return JJ.x = Math.floor(this._x), JJ.y = Math.floor(this._y), JJ.z = Math.floor(this._z), JJ.w = Math.floor(this._w), JJ
      }
      floor() {
        return new RJ(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(JJ) {
        return JJ.x = this._x - Math.floor(this._x), JJ.y = this._y - Math.floor(this._y), JJ.z = this._z - Math.floor(this._z), JJ.w = this._w - Math.floor(this._w), JJ
      }
      fract() {
        return new RJ(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(JJ) {
        return 0 === JJ || 1 === JJ ? this : this.scaleInPlace(1 / JJ)
      }
      normalizeToNew() {
        return this.normalizeToRef(new RJ)
      }
      normalizeToRef(JJ) {
        const ZJ = this.length();
        return 0 === ZJ || 1 === ZJ ? (JJ.x = this._x, JJ.y = this._y, JJ.z = this._z, JJ.w = this._w, JJ) : this.scaleToRef(1 / ZJ, JJ)
      }
      toVector3() {
        return new SJ(this._x, this._y, this._z)
      }
      clone() {
        return new RJ(this._x, this._y, this._z, this._w)
      }
      yV(JJ) {
        return this.x = JJ.x, this.y = JJ.y, this.z = JJ.z, this.w = JJ.w, this
      }
      VJJ(JJ, ZJ, cJ, eJ) {
        return this.x = JJ, this.y = ZJ, this.z = cJ, this.w = eJ, this
      }
      set(JJ, ZJ, cJ, eJ) {
        return this.VJJ(JJ, ZJ, cJ, eJ)
      }
      eJJ(JJ) {
        return this.x = this.y = this.z = this.w = JJ, this
      }
      dot(JJ) {
        return this._x * JJ.x + this._y * JJ.y + this._z * JJ.z + this._w * JJ.w
      }
      static FromArray(JJ, ZJ) {
        return ZJ || (ZJ = 0), new RJ(JJ[ZJ], JJ[ZJ + 1], JJ[ZJ + 2], JJ[ZJ + 3])
      }
      static FromArrayToRef(JJ, ZJ, cJ) {
        return cJ.x = JJ[ZJ], cJ.y = JJ[ZJ + 1], cJ.z = JJ[ZJ + 2], cJ.w = JJ[ZJ + 3], cJ
      }
      static FromFloatArrayToRef(JJ, ZJ, cJ) {
        return RJ.FromArrayToRef(JJ, ZJ, cJ), cJ
      }
      static FromFloatsToRef(JJ, ZJ, cJ, eJ, sJ) {
        return sJ.x = JJ, sJ.y = ZJ, sJ.z = cJ, sJ.w = eJ, sJ
      }
      static Zero() {
        return new RJ(0, 0, 0, 0)
      }
      static One() {
        return new RJ(1, 1, 1, 1)
      }
      static Random() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new RJ((0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ))
      }
      static RandomToRef() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        return cJ.x = (0, PJ.RandomRange)(JJ, ZJ), cJ.y = (0, PJ.RandomRange)(JJ, ZJ), cJ.z = (0, PJ.RandomRange)(JJ, ZJ), cJ.w = (0, PJ.RandomRange)(JJ, ZJ), cJ
      }
      static Clamp(JJ, ZJ, cJ) {
        return RJ.ClampToRef(JJ, ZJ, cJ, new RJ)
      }
      static ClampToRef(JJ, ZJ, cJ, eJ) {
        return eJ.x = (0, PJ.Clamp)(JJ.x, ZJ.x, cJ.x), eJ.y = (0, PJ.Clamp)(JJ.y, ZJ.y, cJ.y), eJ.z = (0, PJ.Clamp)(JJ.z, ZJ.z, cJ.z), eJ.w = (0, PJ.Clamp)(JJ.w, ZJ.w, cJ.w), eJ
      }
      static CheckExtends(JJ, ZJ, cJ) {
        ZJ.minimizeInPlace(JJ), cJ.maximizeInPlace(JJ)
      }
      static get ZeroReadOnly() {
        return RJ._ZeroReadOnly
      }
      static Normalize(JJ) {
        return RJ.NormalizeToRef(JJ, new RJ)
      }
      static NormalizeToRef(JJ, ZJ) {
        return JJ.normalizeToRef(ZJ), ZJ
      }
      static Minimize(JJ, ZJ) {
        const cJ = new RJ;
        return cJ.yV(JJ), cJ.minimizeInPlace(ZJ), cJ
      }
      static Maximize(JJ, ZJ) {
        const cJ = new RJ;
        return cJ.yV(JJ), cJ.maximizeInPlace(ZJ), cJ
      }
      static Distance(JJ, ZJ) {
        return Math.sqrt(RJ.DistanceSquared(JJ, ZJ))
      }
      static DistanceSquared(JJ, ZJ) {
        const cJ = JJ.x - ZJ.x,
          eJ = JJ.y - ZJ.y,
          sJ = JJ.z - ZJ.z,
          nJ = JJ.w - ZJ.w;
        return cJ * cJ + eJ * eJ + sJ * sJ + nJ * nJ
      }
      static Center(JJ, ZJ) {
        return RJ.CenterToRef(JJ, ZJ, new RJ)
      }
      static CenterToRef(JJ, ZJ, cJ) {
        return cJ.x = (JJ.x + ZJ.x) / 2, cJ.y = (JJ.y + ZJ.y) / 2, cJ.z = (JJ.z + ZJ.z) / 2, cJ.w = (JJ.w + ZJ.w) / 2, cJ
      }
      static TransformCoordinates(JJ, ZJ) {
        return RJ.TransformCoordinatesToRef(JJ, ZJ, new RJ)
      }
      static TransformCoordinatesToRef(JJ, ZJ, cJ) {
        return RJ.TransformCoordinatesFromFloatsToRef(JJ._x, JJ._y, JJ._z, ZJ, cJ), cJ
      }
      static TransformCoordinatesFromFloatsToRef(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = eJ.m,
          WJ = JJ * nJ[0] + ZJ * nJ[4] + cJ * nJ[8] + nJ[12],
          PJ = JJ * nJ[1] + ZJ * nJ[5] + cJ * nJ[9] + nJ[13],
          xJ = JJ * nJ[2] + ZJ * nJ[6] + cJ * nJ[10] + nJ[14],
          FJ = JJ * nJ[3] + ZJ * nJ[7] + cJ * nJ[11] + nJ[15];
        return sJ.x = WJ, sJ.y = PJ, sJ.z = xJ, sJ.w = FJ, sJ
      }
      static TransformNormal(JJ, ZJ) {
        return RJ.TransformNormalToRef(JJ, ZJ, new RJ)
      }
      static TransformNormalToRef(JJ, ZJ, cJ) {
        const eJ = ZJ.m,
          sJ = JJ.x * eJ[0] + JJ.y * eJ[4] + JJ.z * eJ[8],
          nJ = JJ.x * eJ[1] + JJ.y * eJ[5] + JJ.z * eJ[9],
          WJ = JJ.x * eJ[2] + JJ.y * eJ[6] + JJ.z * eJ[10];
        return cJ.x = sJ, cJ.y = nJ, cJ.z = WJ, cJ.w = JJ.w, cJ
      }
      static TransformNormalFromFloatsToRef(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = sJ.m;
        return nJ.x = JJ * WJ[0] + ZJ * WJ[4] + cJ * WJ[8], nJ.y = JJ * WJ[1] + ZJ * WJ[5] + cJ * WJ[9], nJ.z = JJ * WJ[2] + ZJ * WJ[6] + cJ * WJ[10], nJ.w = eJ, nJ
      }
      static FromVector3(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new RJ(JJ._x, JJ._y, JJ._z, ZJ)
      }
      static Dot(JJ, ZJ) {
        return JJ.x * ZJ.x + JJ.y * ZJ.y + JJ.z * ZJ.z + JJ.w * ZJ.w
      }
    }
    RJ._V8PerformanceHack = new RJ(.5, .5, .5, .5), RJ._ZeroReadOnly = RJ.Zero();
    class CJ {
      get x() {
        return this._x
      }
      set x(JJ) {
        this._x = JJ, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(JJ) {
        this._y = JJ, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(JJ) {
        this._z = JJ, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(JJ) {
        this._w = JJ, this._isDirty = !0
      }
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = JJ, this._y = ZJ, this._z = cJ, this._w = eJ
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let JJ = iJ(this._x);
        return JJ = 397 * JJ ^ iJ(this._y), JJ = 397 * JJ ^ iJ(this._z), JJ = 397 * JJ ^ iJ(this._w), JJ
      }
      gsJ() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return JJ[ZJ] = this._x, JJ[ZJ + 1] = this._y, JJ[ZJ + 2] = this._z, JJ[ZJ + 3] = this._w, this
      }
      jh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return CJ.FromArrayToRef(JJ, ZJ, this)
      }
      equals(JJ) {
        return JJ && this._x === JJ._x && this._y === JJ._y && this._z === JJ._z && this._w === JJ._w
      }
      equalsWithEpsilon(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.b;
        return JJ && (0, PJ.WithinEpsilon)(this._x, JJ._x, ZJ) && (0, PJ.WithinEpsilon)(this._y, JJ._y, ZJ) && (0, PJ.WithinEpsilon)(this._z, JJ._z, ZJ) && (0, PJ.WithinEpsilon)(this._w, JJ._w, ZJ)
      }
      isApprox(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eJ.b;
        return JJ && ((0, PJ.WithinEpsilon)(this._x, JJ._x, ZJ) && (0, PJ.WithinEpsilon)(this._y, JJ._y, ZJ) && (0, PJ.WithinEpsilon)(this._z, JJ._z, ZJ) && (0, PJ.WithinEpsilon)(this._w, JJ._w, ZJ) || (0, PJ.WithinEpsilon)(this._x, -JJ._x, ZJ) && (0, PJ.WithinEpsilon)(this._y, -JJ._y, ZJ) && (0, PJ.WithinEpsilon)(this._z, -JJ._z, ZJ) && (0, PJ.WithinEpsilon)(this._w, -JJ._w, ZJ))
      }
      clone() {
        return new CJ(this._x, this._y, this._z, this._w)
      }
      yV(JJ) {
        return this._x = JJ._x, this._y = JJ._y, this._z = JJ._z, this._w = JJ._w, this._isDirty = !0, this
      }
      VJJ(JJ, ZJ, cJ, eJ) {
        return this._x = JJ, this._y = ZJ, this._z = cJ, this._w = eJ, this._isDirty = !0, this
      }
      set(JJ, ZJ, cJ, eJ) {
        return this.VJJ(JJ, ZJ, cJ, eJ)
      }
      eJJ(JJ) {
        return this.VJJ(JJ, JJ, JJ, JJ)
      }
      add(JJ) {
        return new CJ(this._x + JJ._x, this._y + JJ._y, this._z + JJ._z, this._w + JJ._w)
      }
      addInPlace(JJ) {
        return this._x += JJ._x, this._y += JJ._y, this._z += JJ._z, this._w += JJ._w, this._isDirty = !0, this
      }
      addToRef(JJ, ZJ) {
        return ZJ._x = this._x + JJ._x, ZJ._y = this._y + JJ._y, ZJ._z = this._z + JJ._z, ZJ._w = this._w + JJ._w, ZJ._isDirty = !0, ZJ
      }
      addInPlaceFromFloats(JJ, ZJ, cJ, eJ) {
        return this._x += JJ, this._y += ZJ, this._z += cJ, this._w += eJ, this._isDirty = !0, this
      }
      subtractToRef(JJ, ZJ) {
        return ZJ._x = this._x - JJ._x, ZJ._y = this._y - JJ._y, ZJ._z = this._z - JJ._z, ZJ._w = this._w - JJ._w, ZJ._isDirty = !0, ZJ
      }
      subtractFromFloats(JJ, ZJ, cJ, eJ) {
        return this.subtractFromFloatsToRef(JJ, ZJ, cJ, eJ, new CJ)
      }
      subtractFromFloatsToRef(JJ, ZJ, cJ, eJ, sJ) {
        return sJ._x = this._x - JJ, sJ._y = this._y - ZJ, sJ._z = this._z - cJ, sJ._w = this._w - eJ, sJ._isDirty = !0, sJ
      }
      subtract(JJ) {
        return new CJ(this._x - JJ._x, this._y - JJ._y, this._z - JJ._z, this._w - JJ._w)
      }
      VsJ(JJ) {
        return this._x -= JJ._x, this._y -= JJ._y, this._z -= JJ._z, this._w -= JJ._w, this._isDirty = !0, this
      }
      scale(JJ) {
        return new CJ(this._x * JJ, this._y * JJ, this._z * JJ, this._w * JJ)
      }
      scaleToRef(JJ, ZJ) {
        return ZJ._x = this._x * JJ, ZJ._y = this._y * JJ, ZJ._z = this._z * JJ, ZJ._w = this._w * JJ, ZJ._isDirty = !0, ZJ
      }
      scaleInPlace(JJ) {
        return this._x *= JJ, this._y *= JJ, this._z *= JJ, this._w *= JJ, this._isDirty = !0, this
      }
      scaleAndAddToRef(JJ, ZJ) {
        return ZJ._x += this._x * JJ, ZJ._y += this._y * JJ, ZJ._z += this._z * JJ, ZJ._w += this._w * JJ, ZJ._isDirty = !0, ZJ
      }
      multiply(JJ) {
        const ZJ = new CJ(0, 0, 0, 1);
        return this.multiplyToRef(JJ, ZJ), ZJ
      }
      multiplyToRef(JJ, ZJ) {
        const cJ = this._x * JJ._w + this._y * JJ._z - this._z * JJ._y + this._w * JJ._x,
          eJ = -this._x * JJ._z + this._y * JJ._w + this._z * JJ._x + this._w * JJ._y,
          sJ = this._x * JJ._y - this._y * JJ._x + this._z * JJ._w + this._w * JJ._z,
          nJ = -this._x * JJ._x - this._y * JJ._y - this._z * JJ._z + this._w * JJ._w;
        return ZJ.VJJ(cJ, eJ, sJ, nJ), ZJ
      }
      multiplyInPlace(JJ) {
        return this.multiplyToRef(JJ, this)
      }
      multiplyByFloats(JJ, ZJ, cJ, eJ) {
        return this._x *= JJ, this._y *= ZJ, this._z *= cJ, this._w *= eJ, this._isDirty = !0, this
      }
      divide(JJ) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(JJ, ZJ) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(JJ) {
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
      bg() {
        return this.negateToRef(new CJ)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(JJ) {
        return JJ._x = -this._x, JJ._y = -this._y, JJ._z = -this._z, JJ._w = -this._w, JJ._isDirty = !0, JJ
      }
      APJ(JJ, ZJ, cJ, eJ) {
        return this._x === JJ && this._y === ZJ && this._z === cJ && this._w === eJ
      }
      floorToRef(JJ) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(JJ) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(JJ) {
        return JJ.VJJ(-this._x, -this._y, -this._z, this._w), JJ
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new CJ(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const JJ = this.conjugate(),
          ZJ = this.lengthSquared();
        return 0 == ZJ || 1 == ZJ || JJ.scaleInPlace(1 / ZJ), JJ
      }
      invertInPlace() {
        this.conjugateInPlace();
        const JJ = this.lengthSquared();
        return 0 == JJ || 1 == JJ || this.scaleInPlace(1 / JJ), this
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
      normalizeFromLength(JJ) {
        return 0 === JJ || 1 === JJ ? this : this.scaleInPlace(1 / JJ)
      }
      normalizeToNew() {
        const JJ = new CJ(0, 0, 0, 1);
        return this.normalizeToRef(JJ), JJ
      }
      normalizeToRef(JJ) {
        const ZJ = this.length();
        return 0 === ZJ || 1 === ZJ ? JJ.VJJ(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / ZJ, JJ)
      }
      toEulerAngles() {
        const JJ = SJ.Zero();
        return this.toEulerAnglesToRef(JJ), JJ
      }
      toEulerAnglesToRef(JJ) {
        const ZJ = this._z,
          cJ = this._x,
          eJ = this._y,
          sJ = this._w,
          nJ = eJ * ZJ - cJ * sJ,
          WJ = .4999999;
        if (nJ < -WJ) JJ._y = 2 * Math.atan2(eJ, sJ), JJ._x = Math.PI / 2, JJ._z = 0, JJ._isDirty = !0;
        else if (nJ > WJ) JJ._y = 2 * Math.atan2(eJ, sJ), JJ._x = -Math.PI / 2, JJ._z = 0, JJ._isDirty = !0;
        else {
          const WJ = sJ * sJ,
            PJ = ZJ * ZJ,
            xJ = cJ * cJ,
            FJ = eJ * eJ;
          JJ._z = Math.atan2(2 * (cJ * eJ + ZJ * sJ), -PJ - xJ + FJ + WJ), JJ._x = Math.asin(-2 * nJ), JJ._y = Math.atan2(2 * (ZJ * cJ + eJ * sJ), PJ - xJ - FJ + WJ), JJ._isDirty = !0
        }
        return JJ
      }
      toAlphaBetaGammaToRef(JJ) {
        const ZJ = this._z,
          cJ = this._x,
          eJ = this._y,
          sJ = this._w,
          nJ = Math.sqrt(cJ * cJ + eJ * eJ),
          WJ = Math.sqrt(ZJ * ZJ + sJ * sJ),
          PJ = 2 * Math.atan2(nJ, WJ),
          xJ = 2 * Math.atan2(ZJ, sJ),
          FJ = 2 * Math.atan2(eJ, cJ),
          iJ = (xJ + FJ) / 2,
          hJ = (xJ - FJ) / 2;
        return JJ.set(hJ, PJ, iJ), JJ
      }
      toRotationMatrix(JJ) {
        return tJ.FromQuaternionToRef(this, JJ), JJ
      }
      fromRotationMatrix(JJ) {
        return CJ.FromRotationMatrixToRef(JJ, this), this
      }
      dot(JJ) {
        return this._x * JJ._x + this._y * JJ._y + this._z * JJ._z + this._w * JJ._w
      }
      toAxisAngle() {
        const JJ = SJ.Zero();
        return {
          axis: JJ,
          angle: this.toAxisAngleToRef(JJ)
        }
      }
      toAxisAngleToRef(JJ) {
        let ZJ;
        const cJ = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          eJ = this._w;
        return cJ > 0 ? (ZJ = 2 * Math.atan2(cJ, eJ), JJ.set(this._x / cJ, this._y / cJ, this._z / cJ)) : (ZJ = 0, JJ.set(1, 0, 0)), ZJ
      }
      static FromRotationMatrix(JJ) {
        const ZJ = new CJ;
        return CJ.FromRotationMatrixToRef(JJ, ZJ), ZJ
      }
      static FromRotationMatrixToRef(JJ, ZJ) {
        const cJ = JJ.m,
          eJ = cJ[0],
          sJ = cJ[4],
          nJ = cJ[8],
          WJ = cJ[1],
          PJ = cJ[5],
          xJ = cJ[9],
          FJ = cJ[2],
          iJ = cJ[6],
          hJ = cJ[10],
          SJ = eJ + PJ + hJ;
        let RJ;
        return SJ > 0 ? (RJ = .5 / Math.sqrt(SJ + 1), ZJ._w = .25 / RJ, ZJ._x = (iJ - xJ) * RJ, ZJ._y = (nJ - FJ) * RJ, ZJ._z = (WJ - sJ) * RJ, ZJ._isDirty = !0) : eJ > PJ && eJ > hJ ? (RJ = 2 * Math.sqrt(1 + eJ - PJ - hJ), ZJ._w = (iJ - xJ) / RJ, ZJ._x = .25 * RJ, ZJ._y = (sJ + WJ) / RJ, ZJ._z = (nJ + FJ) / RJ, ZJ._isDirty = !0) : PJ > hJ ? (RJ = 2 * Math.sqrt(1 + PJ - eJ - hJ), ZJ._w = (nJ - FJ) / RJ, ZJ._x = (sJ + WJ) / RJ, ZJ._y = .25 * RJ, ZJ._z = (xJ + iJ) / RJ, ZJ._isDirty = !0) : (RJ = 2 * Math.sqrt(1 + hJ - eJ - PJ), ZJ._w = (WJ - sJ) / RJ, ZJ._x = (nJ + FJ) / RJ, ZJ._y = (xJ + iJ) / RJ, ZJ._z = .25 * RJ, ZJ._isDirty = !0), ZJ
      }
      static Dot(JJ, ZJ) {
        return JJ._x * ZJ._x + JJ._y * ZJ._y + JJ._z * ZJ._z + JJ._w * ZJ._w
      }
      static AreClose(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const eJ = CJ.Dot(JJ, ZJ);
        return 1 - eJ * eJ <= cJ
      }
      static SmoothToRef(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = 0 === eJ ? 1 : cJ / eJ;
        return nJ = (0, PJ.Clamp)(nJ, 0, 1), CJ.SlerpToRef(JJ, ZJ, nJ, sJ), sJ
      }
      static Zero() {
        return new CJ(0, 0, 0, 0)
      }
      static Inverse(JJ) {
        return new CJ(-JJ._x, -JJ._y, -JJ._z, JJ._w)
      }
      static InverseToRef(JJ, ZJ) {
        return ZJ.set(-JJ._x, -JJ._y, -JJ._z, JJ._w), ZJ
      }
      static Identity() {
        return new CJ(0, 0, 0, 1)
      }
      static IsIdentity(JJ) {
        return JJ && 0 === JJ._x && 0 === JJ._y && 0 === JJ._z && 1 === JJ._w
      }
      static RotationAxis(JJ, ZJ) {
        return CJ.RotationAxisToRef(JJ, ZJ, new CJ)
      }
      static RotationAxisToRef(JJ, ZJ, cJ) {
        cJ._w = Math.cos(ZJ / 2);
        const eJ = Math.sin(ZJ / 2) / JJ.length();
        return cJ._x = JJ._x * eJ, cJ._y = JJ._y * eJ, cJ._z = JJ._z * eJ, cJ._isDirty = !0, cJ
      }
      static FromArray(JJ, ZJ) {
        return ZJ || (ZJ = 0), new CJ(JJ[ZJ], JJ[ZJ + 1], JJ[ZJ + 2], JJ[ZJ + 3])
      }
      static FromArrayToRef(JJ, ZJ, cJ) {
        return cJ._x = JJ[ZJ], cJ._y = JJ[ZJ + 1], cJ._z = JJ[ZJ + 2], cJ._w = JJ[ZJ + 3], cJ._isDirty = !0, cJ
      }
      static FromFloatsToRef(JJ, ZJ, cJ, eJ, sJ) {
        return sJ.VJJ(JJ, ZJ, cJ, eJ), sJ
      }
      static FromEulerAngles(JJ, ZJ, cJ) {
        const eJ = new CJ;
        return CJ.RotationYawPitchRollToRef(ZJ, JJ, cJ, eJ), eJ
      }
      static FromEulerAnglesToRef(JJ, ZJ, cJ, eJ) {
        return CJ.RotationYawPitchRollToRef(ZJ, JJ, cJ, eJ), eJ
      }
      static FromEulerVector(JJ) {
        const ZJ = new CJ;
        return CJ.RotationYawPitchRollToRef(JJ._y, JJ._x, JJ._z, ZJ), ZJ
      }
      static FromEulerVectorToRef(JJ, ZJ) {
        return CJ.RotationYawPitchRollToRef(JJ._y, JJ._x, JJ._z, ZJ), ZJ
      }
      static FromUnitVectorsToRef(JJ, ZJ, cJ) {
        let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eJ.b;
        const nJ = SJ.Dot(JJ, ZJ) + 1;
        return nJ < sJ ? Math.abs(JJ.x) > Math.abs(JJ.z) ? cJ.set(-JJ.y, JJ.x, 0, 0) : cJ.set(0, -JJ.z, JJ.y, 0) : (SJ.CrossToRef(JJ, ZJ, pJ.Jt[0]), cJ.set(pJ.Jt[0].x, pJ.Jt[0].y, pJ.Jt[0].z, nJ)), cJ.normalize()
      }
      static RotationYawPitchRoll(JJ, ZJ, cJ) {
        const eJ = new CJ;
        return CJ.RotationYawPitchRollToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static RotationYawPitchRollToRef(JJ, ZJ, cJ, eJ) {
        const sJ = .5 * cJ,
          nJ = .5 * ZJ,
          WJ = .5 * JJ,
          PJ = Math.sin(sJ),
          xJ = Math.cos(sJ),
          FJ = Math.sin(nJ),
          iJ = Math.cos(nJ),
          hJ = Math.sin(WJ),
          SJ = Math.cos(WJ);
        return eJ._x = SJ * FJ * xJ + hJ * iJ * PJ, eJ._y = hJ * iJ * xJ - SJ * FJ * PJ, eJ._z = SJ * iJ * PJ - hJ * FJ * xJ, eJ._w = SJ * iJ * xJ + hJ * FJ * PJ, eJ._isDirty = !0, eJ
      }
      static RotationAlphaBetaGamma(JJ, ZJ, cJ) {
        const eJ = new CJ;
        return CJ.RotationAlphaBetaGammaToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static RotationAlphaBetaGammaToRef(JJ, ZJ, cJ, eJ) {
        const sJ = .5 * (cJ + JJ),
          nJ = .5 * (cJ - JJ),
          WJ = .5 * ZJ;
        return eJ._x = Math.cos(nJ) * Math.sin(WJ), eJ._y = Math.sin(nJ) * Math.sin(WJ), eJ._z = Math.sin(sJ) * Math.cos(WJ), eJ._w = Math.cos(sJ) * Math.cos(WJ), eJ._isDirty = !0, eJ
      }
      static RotationQuaternionFromAxis(JJ, ZJ, cJ) {
        const eJ = new CJ(0, 0, 0, 0);
        return CJ.RotationQuaternionFromAxisToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static RotationQuaternionFromAxisToRef(JJ, ZJ, cJ, eJ) {
        const sJ = gJ.Matrix[0];
        return JJ = JJ.normalizeToRef(gJ.Jt[0]), ZJ = ZJ.normalizeToRef(gJ.Jt[1]), cJ = cJ.normalizeToRef(gJ.Jt[2]), tJ.FromXYZAxesToRef(JJ, ZJ, cJ, sJ), CJ.FromRotationMatrixToRef(sJ, eJ), eJ
      }
      static FromLookDirectionLH(JJ, ZJ) {
        const cJ = new CJ;
        return CJ.FromLookDirectionLHToRef(JJ, ZJ, cJ), cJ
      }
      static FromLookDirectionLHToRef(JJ, ZJ, cJ) {
        const eJ = gJ.Matrix[0];
        return tJ.LookDirectionLHToRef(JJ, ZJ, eJ), CJ.FromRotationMatrixToRef(eJ, cJ), cJ
      }
      static FromLookDirectionRH(JJ, ZJ) {
        const cJ = new CJ;
        return CJ.FromLookDirectionRHToRef(JJ, ZJ, cJ), cJ
      }
      static FromLookDirectionRHToRef(JJ, ZJ, cJ) {
        const eJ = gJ.Matrix[0];
        return tJ.LookDirectionRHToRef(JJ, ZJ, eJ), CJ.FromRotationMatrixToRef(eJ, cJ)
      }
      static Slerp(JJ, ZJ, cJ) {
        const eJ = CJ.Identity();
        return CJ.SlerpToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static SlerpToRef(JJ, ZJ, cJ, eJ) {
        let sJ, nJ, WJ = JJ._x * ZJ._x + JJ._y * ZJ._y + JJ._z * ZJ._z + JJ._w * ZJ._w,
          PJ = !1;
        if (WJ < 0 && (PJ = !0, WJ = -WJ), WJ > .999999) nJ = 1 - cJ, sJ = PJ ? -cJ : cJ;
        else {
          const JJ = Math.acos(WJ),
            ZJ = 1 / Math.sin(JJ);
          nJ = Math.sin((1 - cJ) * JJ) * ZJ, sJ = PJ ? -Math.sin(cJ * JJ) * ZJ : Math.sin(cJ * JJ) * ZJ
        }
        return eJ._x = nJ * JJ._x + sJ * ZJ._x, eJ._y = nJ * JJ._y + sJ * ZJ._y, eJ._z = nJ * JJ._z + sJ * ZJ._z, eJ._w = nJ * JJ._w + sJ * ZJ._w, eJ._isDirty = !0, eJ
      }
      static Hermite(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = sJ * sJ,
          WJ = sJ * nJ,
          PJ = 2 * WJ - 3 * nJ + 1,
          xJ = -2 * WJ + 3 * nJ,
          FJ = WJ - 2 * nJ + sJ,
          iJ = WJ - nJ,
          hJ = JJ._x * PJ + cJ._x * xJ + ZJ._x * FJ + eJ._x * iJ,
          SJ = JJ._y * PJ + cJ._y * xJ + ZJ._y * FJ + eJ._y * iJ,
          RJ = JJ._z * PJ + cJ._z * xJ + ZJ._z * FJ + eJ._z * iJ,
          tJ = JJ._w * PJ + cJ._w * xJ + ZJ._w * FJ + eJ._w * iJ;
        return new CJ(hJ, SJ, RJ, tJ)
      }
      static Hermite1stDerivative(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = new CJ;
        return this.Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ), nJ
      }
      static Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = sJ * sJ;
        return nJ._x = 6 * (WJ - sJ) * JJ._x + (3 * WJ - 4 * sJ + 1) * ZJ._x + 6 * (-WJ + sJ) * cJ._x + (3 * WJ - 2 * sJ) * eJ._x, nJ._y = 6 * (WJ - sJ) * JJ._y + (3 * WJ - 4 * sJ + 1) * ZJ._y + 6 * (-WJ + sJ) * cJ._y + (3 * WJ - 2 * sJ) * eJ._y, nJ._z = 6 * (WJ - sJ) * JJ._z + (3 * WJ - 4 * sJ + 1) * ZJ._z + 6 * (-WJ + sJ) * cJ._z + (3 * WJ - 2 * sJ) * eJ._z, nJ._w = 6 * (WJ - sJ) * JJ._w + (3 * WJ - 4 * sJ + 1) * ZJ._w + 6 * (-WJ + sJ) * cJ._w + (3 * WJ - 2 * sJ) * eJ._w, nJ._isDirty = !0, nJ
      }
      static Normalize(JJ) {
        const ZJ = CJ.Zero();
        return CJ.NormalizeToRef(JJ, ZJ), ZJ
      }
      static NormalizeToRef(JJ, ZJ) {
        return JJ.normalizeToRef(ZJ), ZJ
      }
      static Clamp(JJ, ZJ, cJ) {
        const eJ = new CJ;
        return CJ.ClampToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static ClampToRef(JJ, ZJ, cJ, eJ) {
        return eJ.VJJ((0, PJ.Clamp)(JJ.x, ZJ.x, cJ.x), (0, PJ.Clamp)(JJ.y, ZJ.y, cJ.y), (0, PJ.Clamp)(JJ.z, ZJ.z, cJ.z), (0, PJ.Clamp)(JJ.w, ZJ.w, cJ.w))
      }
      static Random() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new CJ((0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ))
      }
      static RandomToRef() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).VJJ((0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ), (0, PJ.RandomRange)(JJ, ZJ))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(JJ, ZJ) {
        return Math.sqrt(CJ.DistanceSquared(JJ, ZJ))
      }
      static DistanceSquared(JJ, ZJ) {
        const cJ = JJ.x - ZJ.x,
          eJ = JJ.y - ZJ.y,
          sJ = JJ.z - ZJ.z,
          nJ = JJ.w - ZJ.w;
        return cJ * cJ + eJ * eJ + sJ * sJ + nJ * nJ
      }
      static Center(JJ, ZJ) {
        return CJ.CenterToRef(JJ, ZJ, CJ.Zero())
      }
      static CenterToRef(JJ, ZJ, cJ) {
        return cJ.VJJ((JJ.x + ZJ.x) / 2, (JJ.y + ZJ.y) / 2, (JJ.z + ZJ.z) / 2, (JJ.w + ZJ.w) / 2)
      }
    }
    CJ._V8PerformanceHack = new CJ(.5, .5, .5, .5);
    class tJ {
      static get Use64Bits() {
        return nJ.d.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = xJ.h._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = JJ, this._isIdentity3x2 = JJ || cJ, this._isIdentityDirty = !this._isIdentity && ZJ, this._isIdentity3x2Dirty = !this._isIdentity3x2 && eJ
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, nJ.d.MatrixTrackPrecisionChange && nJ.d.MatrixTrackedMatrices.push(this), this._m = new nJ.d.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const JJ = this._m;
          this._isIdentity = 1 === JJ[0] && 0 === JJ[1] && 0 === JJ[2] && 0 === JJ[3] && 0 === JJ[4] && 1 === JJ[5] && 0 === JJ[6] && 0 === JJ[7] && 0 === JJ[8] && 0 === JJ[9] && 1 === JJ[10] && 0 === JJ[11] && 0 === JJ[12] && 0 === JJ[13] && 0 === JJ[14] && 1 === JJ[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const JJ = this._m,
          ZJ = JJ[0],
          cJ = JJ[1],
          eJ = JJ[2],
          sJ = JJ[3],
          nJ = JJ[4],
          WJ = JJ[5],
          PJ = JJ[6],
          xJ = JJ[7],
          FJ = JJ[8],
          iJ = JJ[9],
          hJ = JJ[10],
          SJ = JJ[11],
          RJ = JJ[12],
          CJ = JJ[13],
          tJ = JJ[14],
          gJ = JJ[15],
          pJ = hJ * gJ - tJ * SJ,
          qJ = iJ * gJ - CJ * SJ,
          jJ = iJ * tJ - CJ * hJ,
          IJ = FJ * gJ - RJ * SJ,
          wJ = FJ * tJ - hJ * RJ,
          LJ = FJ * CJ - RJ * iJ;
        return ZJ * +(WJ * pJ - PJ * qJ + xJ * jJ) + cJ * -(nJ * pJ - PJ * IJ + xJ * wJ) + eJ * +(nJ * qJ - WJ * IJ + xJ * LJ) + sJ * -(nJ * jJ - WJ * wJ + PJ * LJ)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!JJ) return this._m;
        const cJ = this._m;
        for (let eJ = 0; eJ < 16; eJ++) JJ[ZJ + eJ] = cJ[eJ];
        return this
      }
      gsJ() {
        return this._m
      }
      jh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tJ.FromArrayToRef(JJ, ZJ, this)
      }
      VJJ() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        return tJ.FromArrayToRef(ZJ, 0, this)
      }
      set() {
        const JJ = this._m;
        for (let ZJ = 0; ZJ < 16; ZJ++) JJ[ZJ] = ZJ < 0 || arguments.length <= ZJ ? void 0 : arguments[ZJ];
        return this.markAsUpdated(), this
      }
      eJJ(JJ) {
        const ZJ = this._m;
        for (let cJ = 0; cJ < 16; cJ++) ZJ[cJ] = JJ;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return tJ.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(JJ) {
        const ZJ = new tJ;
        return this.addToRef(JJ, ZJ), ZJ
      }
      addToRef(JJ, ZJ) {
        const cJ = this._m,
          eJ = ZJ._m,
          sJ = JJ.m;
        for (let nJ = 0; nJ < 16; nJ++) eJ[nJ] = cJ[nJ] + sJ[nJ];
        return ZJ.markAsUpdated(), ZJ
      }
      addToSelf(JJ) {
        const ZJ = this._m,
          cJ = JJ.m;
        return ZJ[0] += cJ[0], ZJ[1] += cJ[1], ZJ[2] += cJ[2], ZJ[3] += cJ[3], ZJ[4] += cJ[4], ZJ[5] += cJ[5], ZJ[6] += cJ[6], ZJ[7] += cJ[7], ZJ[8] += cJ[8], ZJ[9] += cJ[9], ZJ[10] += cJ[10], ZJ[11] += cJ[11], ZJ[12] += cJ[12], ZJ[13] += cJ[13], ZJ[14] += cJ[14], ZJ[15] += cJ[15], this.markAsUpdated(), this
      }
      addInPlace(JJ) {
        const ZJ = this._m,
          cJ = JJ.m;
        for (let eJ = 0; eJ < 16; eJ++) ZJ[eJ] += cJ[eJ];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const JJ = this._m;
        for (let ZJ = 0; ZJ < 16; ZJ++) JJ[ZJ] += ZJ < 0 || arguments.length <= ZJ ? void 0 : arguments[ZJ];
        return this.markAsUpdated(), this
      }
      subtract(JJ) {
        const ZJ = this._m,
          cJ = JJ.m;
        for (let eJ = 0; eJ < 16; eJ++) ZJ[eJ] -= cJ[eJ];
        return this.markAsUpdated(), this
      }
      subtractToRef(JJ, ZJ) {
        const cJ = this._m,
          eJ = JJ.m,
          sJ = ZJ._m;
        for (let nJ = 0; nJ < 16; nJ++) sJ[nJ] = cJ[nJ] - eJ[nJ];
        return ZJ.markAsUpdated(), ZJ
      }
      VsJ(JJ) {
        const ZJ = this._m,
          cJ = JJ.m;
        for (let eJ = 0; eJ < 16; eJ++) ZJ[eJ] -= cJ[eJ];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        return this.subtractFromFloatsToRef(...ZJ, new tJ)
      }
      subtractFromFloatsToRef() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        const eJ = ZJ.pop(),
          sJ = this._m,
          nJ = eJ._m,
          WJ = ZJ;
        for (let PJ = 0; PJ < 16; PJ++) nJ[PJ] = sJ[PJ] - WJ[PJ];
        return eJ.markAsUpdated(), eJ
      }
      invertToRef(JJ) {
        return !0 === this._isIdentity ? (tJ.IdentityToRef(JJ), JJ) : ((0, xJ.f)(this, JJ.gsJ()) ? JJ.markAsUpdated() : JJ.yV(this), JJ)
      }
      addAtIndex(JJ, ZJ) {
        return this._m[JJ] += ZJ, this.markAsUpdated(), this
      }
      multiplyAtIndex(JJ, ZJ) {
        return this._m[JJ] *= ZJ, this.markAsUpdated(), this
      }
      setTranslationFromFloats(JJ, ZJ, cJ) {
        return this._m[12] = JJ, this._m[13] = ZJ, this._m[14] = cJ, this.markAsUpdated(), this
      }
      addTranslationFromFloats(JJ, ZJ, cJ) {
        return this._m[12] += JJ, this._m[13] += ZJ, this._m[14] += cJ, this.markAsUpdated(), this
      }
      setTranslation(JJ) {
        return this.setTranslationFromFloats(JJ._x, JJ._y, JJ._z)
      }
      getTranslation() {
        return new SJ(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(JJ) {
        return JJ.x = this._m[12], JJ.y = this._m[13], JJ.z = this._m[14], JJ
      }
      removeRotationAndScaling() {
        const JJ = this.m;
        return tJ.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, JJ[12], JJ[13], JJ[14], JJ[15], this), this._updateIdentityStatus(0 === JJ[12] && 0 === JJ[13] && 0 === JJ[14] && 1 === JJ[15]), this
      }
      yV(JJ) {
        JJ.copyToArray(this._m);
        const ZJ = JJ;
        return this.updateFlag = ZJ.updateFlag, this._updateIdentityStatus(ZJ._isIdentity, ZJ._isIdentityDirty, ZJ._isIdentity3x2, ZJ._isIdentity3x2Dirty), this
      }
      copyToArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, xJ.b)(this, JJ, ZJ), this
      }
      multiply(JJ) {
        const ZJ = new tJ;
        return this.multiplyToRef(JJ, ZJ), ZJ
      }
      multiplyInPlace(JJ) {
        const ZJ = this._m,
          cJ = JJ.m;
        for (let eJ = 0; eJ < 16; eJ++) ZJ[eJ] *= cJ[eJ];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const JJ = this._m;
        for (let ZJ = 0; ZJ < 16; ZJ++) JJ[ZJ] *= ZJ < 0 || arguments.length <= ZJ ? void 0 : arguments[ZJ];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        const eJ = ZJ.pop(),
          sJ = this._m,
          nJ = eJ._m,
          WJ = ZJ;
        for (let PJ = 0; PJ < 16; PJ++) nJ[PJ] = sJ[PJ] * WJ[PJ];
        return eJ.markAsUpdated(), eJ
      }
      multiplyToRef(JJ, ZJ) {
        return this._isIdentity ? (ZJ.yV(JJ), ZJ) : JJ._isIdentity ? (ZJ.yV(this), ZJ) : (this.multiplyToArray(JJ, ZJ._m, 0), ZJ.markAsUpdated(), ZJ)
      }
      multiplyToArray(JJ, ZJ, cJ) {
        return (0, xJ.j)(this, JJ, ZJ, cJ), this
      }
      divide(JJ) {
        return this.divideToRef(JJ, new tJ)
      }
      divideToRef(JJ, ZJ) {
        const cJ = this._m,
          eJ = JJ.m,
          sJ = ZJ._m;
        for (let nJ = 0; nJ < 16; nJ++) sJ[nJ] = cJ[nJ] / eJ[nJ];
        return ZJ.markAsUpdated(), ZJ
      }
      divideInPlace(JJ) {
        const ZJ = this._m,
          cJ = JJ.m;
        for (let eJ = 0; eJ < 16; eJ++) ZJ[eJ] /= cJ[eJ];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(JJ) {
        const ZJ = this._m,
          cJ = JJ.m;
        for (let eJ = 0; eJ < 16; eJ++) ZJ[eJ] = Math.min(ZJ[eJ], cJ[eJ]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const JJ = this._m;
        for (let ZJ = 0; ZJ < 16; ZJ++) JJ[ZJ] = Math.min(JJ[ZJ], ZJ < 0 || arguments.length <= ZJ ? void 0 : arguments[ZJ]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(JJ) {
        const ZJ = this._m,
          cJ = JJ.m;
        for (let eJ = 0; eJ < 16; eJ++) ZJ[eJ] = Math.max(ZJ[eJ], cJ[eJ]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const JJ = this._m;
        for (let ZJ = 0; ZJ < 16; ZJ++) JJ[ZJ] = Math.max(JJ[ZJ], ZJ < 0 || arguments.length <= ZJ ? void 0 : arguments[ZJ]);
        return this.markAsUpdated(), this
      }
      bg() {
        return this.negateToRef(new tJ)
      }
      negateInPlace() {
        const JJ = this._m;
        for (let ZJ = 0; ZJ < 16; ZJ++) JJ[ZJ] = -JJ[ZJ];
        return this.markAsUpdated(), this
      }
      negateToRef(JJ) {
        const ZJ = this._m,
          cJ = JJ._m;
        for (let eJ = 0; eJ < 16; eJ++) cJ[eJ] = -ZJ[eJ];
        return JJ.markAsUpdated(), JJ
      }
      equals(JJ) {
        const ZJ = JJ;
        if (!ZJ) return !1;
        if ((this._isIdentity || ZJ._isIdentity) && !this._isIdentityDirty && !ZJ._isIdentityDirty) return this._isIdentity && ZJ._isIdentity;
        const cJ = this.m,
          eJ = ZJ.m;
        return cJ[0] === eJ[0] && cJ[1] === eJ[1] && cJ[2] === eJ[2] && cJ[3] === eJ[3] && cJ[4] === eJ[4] && cJ[5] === eJ[5] && cJ[6] === eJ[6] && cJ[7] === eJ[7] && cJ[8] === eJ[8] && cJ[9] === eJ[9] && cJ[10] === eJ[10] && cJ[11] === eJ[11] && cJ[12] === eJ[12] && cJ[13] === eJ[13] && cJ[14] === eJ[14] && cJ[15] === eJ[15]
      }
      equalsWithEpsilon(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = this._m,
          eJ = JJ.m;
        for (let sJ = 0; sJ < 16; sJ++)
          if (!(0, PJ.WithinEpsilon)(cJ[sJ], eJ[sJ], ZJ)) return !1;
        return !0
      }
      APJ() {
        const JJ = this._m;
        for (let ZJ = 0; ZJ < 16; ZJ++)
          if (JJ[ZJ] != (ZJ < 0 || arguments.length <= ZJ ? void 0 : arguments[ZJ])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new tJ)
      }
      floorToRef(JJ) {
        const ZJ = this._m,
          cJ = JJ._m;
        for (let eJ = 0; eJ < 16; eJ++) cJ[eJ] = Math.floor(ZJ[eJ]);
        return JJ.markAsUpdated(), JJ
      }
      fract() {
        return this.fractToRef(new tJ)
      }
      fractToRef(JJ) {
        const ZJ = this._m,
          cJ = JJ._m;
        for (let eJ = 0; eJ < 16; eJ++) cJ[eJ] = ZJ[eJ] - Math.floor(ZJ[eJ]);
        return JJ.markAsUpdated(), JJ
      }
      clone() {
        const JJ = new tJ;
        return JJ.yV(this), JJ
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let JJ = iJ(this._m[0]);
        for (let ZJ = 1; ZJ < 16; ZJ++) JJ = 397 * JJ ^ iJ(this._m[ZJ]);
        return JJ
      }
      decomposeToTransformNode(JJ) {
        return JJ.rotationQuaternion = JJ.rotationQuaternion || new CJ, this.decompose(JJ.Nh, JJ.rotationQuaternion, JJ.position)
      }
      decompose(JJ, ZJ, cJ, eJ) {
        let sJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return cJ && cJ.eJJ(0), JJ && JJ.eJJ(1), ZJ && ZJ.VJJ(0, 0, 0, 1), !0;
        const nJ = this._m;
        if (cJ && cJ.VJJ(nJ[12], nJ[13], nJ[14]), (JJ = JJ || gJ.Jt[0]).x = Math.sqrt(nJ[0] * nJ[0] + nJ[1] * nJ[1] + nJ[2] * nJ[2]), JJ.y = Math.sqrt(nJ[4] * nJ[4] + nJ[5] * nJ[5] + nJ[6] * nJ[6]), JJ.z = Math.sqrt(nJ[8] * nJ[8] + nJ[9] * nJ[9] + nJ[10] * nJ[10]), eJ) {
          const ZJ = (sJ ? eJ.absoluteScaling.x : eJ.Nh.x) < 0 ? -1 : 1,
            cJ = (sJ ? eJ.absoluteScaling.y : eJ.Nh.y) < 0 ? -1 : 1,
            nJ = (sJ ? eJ.absoluteScaling.z : eJ.Nh.z) < 0 ? -1 : 1;
          JJ.x *= ZJ, JJ.y *= cJ, JJ.z *= nJ
        } else this.determinant() <= 0 && (JJ.y *= -1);
        if (0 === JJ._x || 0 === JJ._y || 0 === JJ._z) return ZJ && ZJ.VJJ(0, 0, 0, 1), !1;
        if (ZJ) {
          const cJ = 1 / JJ._x,
            eJ = 1 / JJ._y,
            sJ = 1 / JJ._z;
          tJ.FromValuesToRef(nJ[0] * cJ, nJ[1] * cJ, nJ[2] * cJ, 0, nJ[4] * eJ, nJ[5] * eJ, nJ[6] * eJ, 0, nJ[8] * sJ, nJ[9] * sJ, nJ[10] * sJ, 0, 0, 0, 0, 1, gJ.Matrix[0]), CJ.FromRotationMatrixToRef(gJ.Matrix[0], ZJ)
        }
        return !0
      }
      getRow(JJ) {
        if (JJ < 0 || JJ > 3) return null;
        const ZJ = 4 * JJ;
        return new RJ(this._m[ZJ + 0], this._m[ZJ + 1], this._m[ZJ + 2], this._m[ZJ + 3])
      }
      getRowToRef(JJ, ZJ) {
        if (JJ >= 0 && JJ <= 3) {
          const cJ = 4 * JJ;
          ZJ.x = this._m[cJ + 0], ZJ.y = this._m[cJ + 1], ZJ.z = this._m[cJ + 2], ZJ.w = this._m[cJ + 3]
        }
        return ZJ
      }
      setRow(JJ, ZJ) {
        return this.setRowFromFloats(JJ, ZJ.x, ZJ.y, ZJ.z, ZJ.w)
      }
      transpose() {
        const JJ = new tJ;
        return tJ.TransposeToRef(this, JJ), JJ
      }
      transposeToRef(JJ) {
        return tJ.TransposeToRef(this, JJ), JJ
      }
      setRowFromFloats(JJ, ZJ, cJ, eJ, sJ) {
        if (JJ < 0 || JJ > 3) return this;
        const nJ = 4 * JJ;
        return this._m[nJ + 0] = ZJ, this._m[nJ + 1] = cJ, this._m[nJ + 2] = eJ, this._m[nJ + 3] = sJ, this.markAsUpdated(), this
      }
      scale(JJ) {
        const ZJ = new tJ;
        return this.scaleToRef(JJ, ZJ), ZJ
      }
      scaleToRef(JJ, ZJ) {
        for (let cJ = 0; cJ < 16; cJ++) ZJ._m[cJ] = this._m[cJ] * JJ;
        return ZJ.markAsUpdated(), ZJ
      }
      scaleAndAddToRef(JJ, ZJ) {
        for (let cJ = 0; cJ < 16; cJ++) ZJ._m[cJ] += this._m[cJ] * JJ;
        return ZJ.markAsUpdated(), ZJ
      }
      scaleInPlace(JJ) {
        const ZJ = this._m;
        for (let cJ = 0; cJ < 16; cJ++) ZJ[cJ] *= JJ;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(JJ) {
        const ZJ = gJ.Matrix[0];
        this.invertToRef(ZJ), ZJ.transposeToRef(JJ);
        const cJ = JJ._m;
        return tJ.FromValuesToRef(cJ[0], cJ[1], cJ[2], 0, cJ[4], cJ[5], cJ[6], 0, cJ[8], cJ[9], cJ[10], 0, 0, 0, 0, 1, JJ), JJ
      }
      getRotationMatrix() {
        const JJ = new tJ;
        return this.getRotationMatrixToRef(JJ), JJ
      }
      getRotationMatrixToRef(JJ) {
        const ZJ = gJ.Jt[0];
        if (!this.decompose(ZJ)) return tJ.IdentityToRef(JJ), JJ;
        const cJ = this._m,
          eJ = 1 / ZJ._x,
          sJ = 1 / ZJ._y,
          nJ = 1 / ZJ._z;
        return tJ.FromValuesToRef(cJ[0] * eJ, cJ[1] * eJ, cJ[2] * eJ, 0, cJ[4] * sJ, cJ[5] * sJ, cJ[6] * sJ, 0, cJ[8] * nJ, cJ[9] * nJ, cJ[10] * nJ, 0, 0, 0, 0, 1, JJ), JJ
      }
      toggleModelMatrixHandInPlace() {
        const JJ = this._m;
        return JJ[2] *= -1, JJ[6] *= -1, JJ[8] *= -1, JJ[9] *= -1, JJ[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const JJ = this._m;
        return JJ[8] *= -1, JJ[9] *= -1, JJ[10] *= -1, JJ[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(qJ, this), this
      }
      static FromArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const cJ = new tJ;
        return tJ.FromArrayToRef(JJ, ZJ, cJ), cJ
      }
      static FromArrayToRef(JJ, ZJ, cJ) {
        for (let eJ = 0; eJ < 16; eJ++) cJ._m[eJ] = JJ[eJ + ZJ];
        return cJ.markAsUpdated(), cJ
      }
      static FromFloat32ArrayToRefScaled(JJ, ZJ, cJ, eJ) {
        return eJ._m[0] = JJ[0 + ZJ] * cJ, eJ._m[1] = JJ[1 + ZJ] * cJ, eJ._m[2] = JJ[2 + ZJ] * cJ, eJ._m[3] = JJ[3 + ZJ] * cJ, eJ._m[4] = JJ[4 + ZJ] * cJ, eJ._m[5] = JJ[5 + ZJ] * cJ, eJ._m[6] = JJ[6 + ZJ] * cJ, eJ._m[7] = JJ[7 + ZJ] * cJ, eJ._m[8] = JJ[8 + ZJ] * cJ, eJ._m[9] = JJ[9 + ZJ] * cJ, eJ._m[10] = JJ[10 + ZJ] * cJ, eJ._m[11] = JJ[11 + ZJ] * cJ, eJ._m[12] = JJ[12 + ZJ] * cJ, eJ._m[13] = JJ[13 + ZJ] * cJ, eJ._m[14] = JJ[14 + ZJ] * cJ, eJ._m[15] = JJ[15 + ZJ] * cJ, eJ.markAsUpdated(), eJ
      }
      static get IdentityReadOnly() {
        return tJ._IdentityReadOnly
      }
      static FromValuesToRef(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ) {
        const pJ = gJ._m;
        pJ[0] = JJ, pJ[1] = ZJ, pJ[2] = cJ, pJ[3] = eJ, pJ[4] = sJ, pJ[5] = nJ, pJ[6] = WJ, pJ[7] = PJ, pJ[8] = xJ, pJ[9] = FJ, pJ[10] = iJ, pJ[11] = hJ, pJ[12] = SJ, pJ[13] = RJ, pJ[14] = CJ, pJ[15] = tJ, gJ.markAsUpdated()
      }
      static FromValues(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, gJ) {
        const pJ = new tJ,
          qJ = pJ._m;
        return qJ[0] = JJ, qJ[1] = ZJ, qJ[2] = cJ, qJ[3] = eJ, qJ[4] = sJ, qJ[5] = nJ, qJ[6] = WJ, qJ[7] = PJ, qJ[8] = xJ, qJ[9] = FJ, qJ[10] = iJ, qJ[11] = hJ, qJ[12] = SJ, qJ[13] = RJ, qJ[14] = CJ, qJ[15] = gJ, pJ.markAsUpdated(), pJ
      }
      static Compose(JJ, ZJ, cJ) {
        const eJ = new tJ;
        return tJ.ComposeToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static ComposeToRef(JJ, ZJ, cJ, eJ) {
        const sJ = eJ._m,
          nJ = ZJ._x,
          WJ = ZJ._y,
          PJ = ZJ._z,
          xJ = ZJ._w,
          FJ = nJ + nJ,
          iJ = WJ + WJ,
          hJ = PJ + PJ,
          SJ = nJ * FJ,
          RJ = nJ * iJ,
          CJ = nJ * hJ,
          tJ = WJ * iJ,
          gJ = WJ * hJ,
          pJ = PJ * hJ,
          qJ = xJ * FJ,
          jJ = xJ * iJ,
          IJ = xJ * hJ,
          wJ = JJ._x,
          LJ = JJ._y,
          AJ = JJ._z;
        return sJ[0] = (1 - (tJ + pJ)) * wJ, sJ[1] = (RJ + IJ) * wJ, sJ[2] = (CJ - jJ) * wJ, sJ[3] = 0, sJ[4] = (RJ - IJ) * LJ, sJ[5] = (1 - (SJ + pJ)) * LJ, sJ[6] = (gJ + qJ) * LJ, sJ[7] = 0, sJ[8] = (CJ + jJ) * AJ, sJ[9] = (gJ - qJ) * AJ, sJ[10] = (1 - (SJ + tJ)) * AJ, sJ[11] = 0, sJ[12] = cJ._x, sJ[13] = cJ._y, sJ[14] = cJ._z, sJ[15] = 1, eJ.markAsUpdated(), eJ
      }
      static Identity() {
        const JJ = tJ.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return JJ._updateIdentityStatus(!0), JJ
      }
      static IdentityToRef(JJ) {
        return tJ.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, JJ), JJ._updateIdentityStatus(!0), JJ
      }
      static Zero() {
        const JJ = tJ.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return JJ._updateIdentityStatus(!1), JJ
      }
      static RotationX(JJ) {
        const ZJ = new tJ;
        return tJ.RotationXToRef(JJ, ZJ), ZJ
      }
      static Invert(JJ) {
        const ZJ = new tJ;
        return JJ.invertToRef(ZJ), ZJ
      }
      static RotationXToRef(JJ, ZJ) {
        const cJ = Math.sin(JJ),
          eJ = Math.cos(JJ);
        return tJ.FromValuesToRef(1, 0, 0, 0, 0, eJ, cJ, 0, 0, -cJ, eJ, 0, 0, 0, 0, 1, ZJ), ZJ._updateIdentityStatus(1 === eJ && 0 === cJ), ZJ
      }
      static RotationY(JJ) {
        const ZJ = new tJ;
        return tJ.RotationYToRef(JJ, ZJ), ZJ
      }
      static RotationYToRef(JJ, ZJ) {
        const cJ = Math.sin(JJ),
          eJ = Math.cos(JJ);
        return tJ.FromValuesToRef(eJ, 0, -cJ, 0, 0, 1, 0, 0, cJ, 0, eJ, 0, 0, 0, 0, 1, ZJ), ZJ._updateIdentityStatus(1 === eJ && 0 === cJ), ZJ
      }
      static RotationZ(JJ) {
        const ZJ = new tJ;
        return tJ.RotationZToRef(JJ, ZJ), ZJ
      }
      static RotationZToRef(JJ, ZJ) {
        const cJ = Math.sin(JJ),
          eJ = Math.cos(JJ);
        return tJ.FromValuesToRef(eJ, cJ, 0, 0, -cJ, eJ, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ZJ), ZJ._updateIdentityStatus(1 === eJ && 0 === cJ), ZJ
      }
      static RotationAxis(JJ, ZJ) {
        const cJ = new tJ;
        return tJ.RotationAxisToRef(JJ, ZJ, cJ), cJ
      }
      static RotationAxisToRef(JJ, ZJ, cJ) {
        const eJ = Math.sin(-ZJ),
          sJ = Math.cos(-ZJ),
          nJ = 1 - sJ;
        JJ = JJ.normalizeToRef(gJ.Jt[0]);
        const WJ = cJ._m;
        return WJ[0] = JJ._x * JJ._x * nJ + sJ, WJ[1] = JJ._x * JJ._y * nJ - JJ._z * eJ, WJ[2] = JJ._x * JJ._z * nJ + JJ._y * eJ, WJ[3] = 0, WJ[4] = JJ._y * JJ._x * nJ + JJ._z * eJ, WJ[5] = JJ._y * JJ._y * nJ + sJ, WJ[6] = JJ._y * JJ._z * nJ - JJ._x * eJ, WJ[7] = 0, WJ[8] = JJ._z * JJ._x * nJ - JJ._y * eJ, WJ[9] = JJ._z * JJ._y * nJ + JJ._x * eJ, WJ[10] = JJ._z * JJ._z * nJ + sJ, WJ[11] = 0, WJ[12] = 0, WJ[13] = 0, WJ[14] = 0, WJ[15] = 1, cJ.markAsUpdated(), cJ
      }
      static RotationAlignToRef(JJ, ZJ, cJ) {
        let sJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const nJ = SJ.Dot(ZJ, JJ),
          WJ = cJ._m;
        if (nJ < -1 + eJ.b) WJ[0] = -1, WJ[1] = 0, WJ[2] = 0, WJ[3] = 0, WJ[4] = 0, WJ[5] = sJ ? 1 : -1, WJ[6] = 0, WJ[7] = 0, WJ[8] = 0, WJ[9] = 0, WJ[10] = sJ ? -1 : 1, WJ[11] = 0;
        else {
          const cJ = SJ.Cross(ZJ, JJ),
            eJ = 1 / (1 + nJ);
          WJ[0] = cJ._x * cJ._x * eJ + nJ, WJ[1] = cJ._y * cJ._x * eJ - cJ._z, WJ[2] = cJ._z * cJ._x * eJ + cJ._y, WJ[3] = 0, WJ[4] = cJ._x * cJ._y * eJ + cJ._z, WJ[5] = cJ._y * cJ._y * eJ + nJ, WJ[6] = cJ._z * cJ._y * eJ - cJ._x, WJ[7] = 0, WJ[8] = cJ._x * cJ._z * eJ - cJ._y, WJ[9] = cJ._y * cJ._z * eJ + cJ._x, WJ[10] = cJ._z * cJ._z * eJ + nJ, WJ[11] = 0
        }
        return WJ[12] = 0, WJ[13] = 0, WJ[14] = 0, WJ[15] = 1, cJ.markAsUpdated(), cJ
      }
      static RotationYawPitchRoll(JJ, ZJ, cJ) {
        const eJ = new tJ;
        return tJ.RotationYawPitchRollToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static RotationYawPitchRollToRef(JJ, ZJ, cJ, eJ) {
        return CJ.RotationYawPitchRollToRef(JJ, ZJ, cJ, gJ.Quaternion[0]), gJ.Quaternion[0].toRotationMatrix(eJ), eJ
      }
      static Scaling(JJ, ZJ, cJ) {
        const eJ = new tJ;
        return tJ.ScalingToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static ScalingToRef(JJ, ZJ, cJ, eJ) {
        return tJ.FromValuesToRef(JJ, 0, 0, 0, 0, ZJ, 0, 0, 0, 0, cJ, 0, 0, 0, 0, 1, eJ), eJ._updateIdentityStatus(1 === JJ && 1 === ZJ && 1 === cJ), eJ
      }
      static Translation(JJ, ZJ, cJ) {
        const eJ = new tJ;
        return tJ.TranslationToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static TranslationToRef(JJ, ZJ, cJ, eJ) {
        return tJ.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, JJ, ZJ, cJ, 1, eJ), eJ._updateIdentityStatus(0 === JJ && 0 === ZJ && 0 === cJ), eJ
      }
      static Lerp(JJ, ZJ, cJ) {
        const eJ = new tJ;
        return tJ.LerpToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static LerpToRef(JJ, ZJ, cJ, eJ) {
        const sJ = eJ._m,
          nJ = JJ.m,
          WJ = ZJ.m;
        for (let PJ = 0; PJ < 16; PJ++) sJ[PJ] = nJ[PJ] * (1 - cJ) + WJ[PJ] * cJ;
        return eJ.markAsUpdated(), eJ
      }
      static DecomposeLerp(JJ, ZJ, cJ) {
        const eJ = new tJ;
        return tJ.DecomposeLerpToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static DecomposeLerpToRef(JJ, ZJ, cJ, eJ) {
        const sJ = gJ.Jt[0],
          nJ = gJ.Quaternion[0],
          WJ = gJ.Jt[1];
        JJ.decompose(sJ, nJ, WJ);
        const PJ = gJ.Jt[2],
          xJ = gJ.Quaternion[1],
          FJ = gJ.Jt[3];
        ZJ.decompose(PJ, xJ, FJ);
        const iJ = gJ.Jt[4];
        SJ.LerpToRef(sJ, PJ, cJ, iJ);
        const hJ = gJ.Quaternion[2];
        CJ.SlerpToRef(nJ, xJ, cJ, hJ);
        const RJ = gJ.Jt[5];
        return SJ.LerpToRef(WJ, FJ, cJ, RJ), tJ.ComposeToRef(iJ, hJ, RJ, eJ), eJ
      }
      static LookAtLH(JJ, ZJ, cJ) {
        const eJ = new tJ;
        return tJ.LookAtLHToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static LookAtLHToRef(JJ, ZJ, cJ, eJ) {
        const sJ = gJ.Jt[0],
          nJ = gJ.Jt[1],
          WJ = gJ.Jt[2];
        ZJ.subtractToRef(JJ, WJ), WJ.normalize(), SJ.CrossToRef(cJ, WJ, sJ);
        const PJ = sJ.lengthSquared();
        0 === PJ ? sJ.x = 1 : sJ.normalizeFromLength(Math.sqrt(PJ)), SJ.CrossToRef(WJ, sJ, nJ), nJ.normalize();
        const xJ = -SJ.Dot(sJ, JJ),
          FJ = -SJ.Dot(nJ, JJ),
          iJ = -SJ.Dot(WJ, JJ);
        return tJ.FromValuesToRef(sJ._x, nJ._x, WJ._x, 0, sJ._y, nJ._y, WJ._y, 0, sJ._z, nJ._z, WJ._z, 0, xJ, FJ, iJ, 1, eJ), eJ
      }
      static LookAtRH(JJ, ZJ, cJ) {
        const eJ = new tJ;
        return tJ.LookAtRHToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static LookAtRHToRef(JJ, ZJ, cJ, eJ) {
        const sJ = gJ.Jt[0],
          nJ = gJ.Jt[1],
          WJ = gJ.Jt[2];
        JJ.subtractToRef(ZJ, WJ), WJ.normalize(), SJ.CrossToRef(cJ, WJ, sJ);
        const PJ = sJ.lengthSquared();
        0 === PJ ? sJ.x = 1 : sJ.normalizeFromLength(Math.sqrt(PJ)), SJ.CrossToRef(WJ, sJ, nJ), nJ.normalize();
        const xJ = -SJ.Dot(sJ, JJ),
          FJ = -SJ.Dot(nJ, JJ),
          iJ = -SJ.Dot(WJ, JJ);
        return tJ.FromValuesToRef(sJ._x, nJ._x, WJ._x, 0, sJ._y, nJ._y, WJ._y, 0, sJ._z, nJ._z, WJ._z, 0, xJ, FJ, iJ, 1, eJ), eJ
      }
      static LookDirectionLH(JJ, ZJ) {
        const cJ = new tJ;
        return tJ.LookDirectionLHToRef(JJ, ZJ, cJ), cJ
      }
      static LookDirectionLHToRef(JJ, ZJ, cJ) {
        const eJ = gJ.Jt[0];
        eJ.yV(JJ), eJ.scaleInPlace(-1);
        const sJ = gJ.Jt[1];
        return SJ.CrossToRef(ZJ, eJ, sJ), tJ.FromValuesToRef(sJ._x, sJ._y, sJ._z, 0, ZJ._x, ZJ._y, ZJ._z, 0, eJ._x, eJ._y, eJ._z, 0, 0, 0, 0, 1, cJ), cJ
      }
      static LookDirectionRH(JJ, ZJ) {
        const cJ = new tJ;
        return tJ.LookDirectionRHToRef(JJ, ZJ, cJ), cJ
      }
      static LookDirectionRHToRef(JJ, ZJ, cJ) {
        const eJ = gJ.Jt[2];
        return SJ.CrossToRef(ZJ, JJ, eJ), tJ.FromValuesToRef(eJ._x, eJ._y, eJ._z, 0, ZJ._x, ZJ._y, ZJ._z, 0, JJ._x, JJ._y, JJ._z, 0, 0, 0, 0, 1, cJ), cJ
      }
      static OrthoLH(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = new tJ;
        return tJ.OrthoLHToRef(JJ, ZJ, cJ, eJ, nJ, sJ), nJ
      }
      static OrthoLHToRef(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = 2 / JJ,
          PJ = 2 / ZJ,
          xJ = 2 / (eJ - cJ),
          FJ = -(eJ + cJ) / (eJ - cJ);
        return tJ.FromValuesToRef(WJ, 0, 0, 0, 0, PJ, 0, 0, 0, 0, xJ, 0, 0, 0, FJ, 1, sJ), nJ && sJ.multiplyToRef(qJ, sJ), sJ._updateIdentityStatus(1 === WJ && 1 === PJ && 1 === xJ && 0 === FJ), sJ
      }
      static OrthoOffCenterLH(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = new tJ;
        return tJ.OrthoOffCenterLHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, PJ, WJ), PJ
      }
      static OrthoOffCenterLHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        const xJ = 2 / (ZJ - JJ),
          FJ = 2 / (eJ - cJ),
          iJ = 2 / (nJ - sJ),
          hJ = -(nJ + sJ) / (nJ - sJ),
          SJ = (JJ + ZJ) / (JJ - ZJ),
          RJ = (eJ + cJ) / (cJ - eJ);
        return tJ.FromValuesToRef(xJ, 0, 0, 0, 0, FJ, 0, 0, 0, 0, iJ, 0, SJ, RJ, hJ, 1, WJ), PJ && WJ.multiplyToRef(qJ, WJ), WJ.markAsUpdated(), WJ
      }
      static ObliqueOffCenterLHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        const hJ = -WJ * Math.cos(PJ),
          SJ = -WJ * Math.sin(PJ);
        return tJ.TranslationToRef(0, 0, -xJ, gJ.Matrix[1]), tJ.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, hJ, SJ, 1, 0, 0, 0, 0, 1, gJ.Matrix[0]), gJ.Matrix[1].multiplyToRef(gJ.Matrix[0], gJ.Matrix[0]), tJ.TranslationToRef(0, 0, xJ, gJ.Matrix[1]), gJ.Matrix[0].multiplyToRef(gJ.Matrix[1], gJ.Matrix[0]), tJ.OrthoOffCenterLHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, FJ, iJ), gJ.Matrix[0].multiplyToRef(FJ, FJ), FJ
      }
      static OrthoOffCenterRH(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        const PJ = new tJ;
        return tJ.OrthoOffCenterRHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, PJ, WJ), PJ
      }
      static OrthoOffCenterRHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
        return tJ.OrthoOffCenterLHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ), WJ._m[10] *= -1, WJ
      }
      static ObliqueOffCenterRHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
        const hJ = WJ * Math.cos(PJ),
          SJ = WJ * Math.sin(PJ);
        return tJ.TranslationToRef(0, 0, xJ, gJ.Matrix[1]), tJ.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, hJ, SJ, 1, 0, 0, 0, 0, 1, gJ.Matrix[0]), gJ.Matrix[1].multiplyToRef(gJ.Matrix[0], gJ.Matrix[0]), tJ.TranslationToRef(0, 0, -xJ, gJ.Matrix[1]), gJ.Matrix[0].multiplyToRef(gJ.Matrix[1], gJ.Matrix[0]), tJ.OrthoOffCenterRHToRef(JJ, ZJ, cJ, eJ, sJ, nJ, FJ, iJ), gJ.Matrix[0].multiplyToRef(FJ, FJ), FJ
      }
      static PerspectiveLH(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const WJ = new tJ,
          PJ = 2 * cJ / JJ,
          xJ = 2 * cJ / ZJ,
          FJ = (eJ + cJ) / (eJ - cJ),
          iJ = -2 * eJ * cJ / (eJ - cJ),
          hJ = Math.tan(nJ);
        return tJ.FromValuesToRef(PJ, 0, 0, 0, 0, xJ, 0, hJ, 0, 0, FJ, 1, 0, 0, iJ, 0, WJ), sJ && WJ.multiplyToRef(qJ, WJ), WJ._updateIdentityStatus(!1), WJ
      }
      static PerspectiveFovLH(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const PJ = new tJ;
        return tJ.PerspectiveFovLHToRef(JJ, ZJ, cJ, eJ, PJ, !0, sJ, nJ, WJ), PJ
      }
      static PerspectiveFovLHToRef(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          xJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const FJ = cJ,
          iJ = eJ,
          hJ = 1 / Math.tan(.5 * JJ),
          SJ = nJ ? hJ / ZJ : hJ,
          RJ = nJ ? hJ : hJ * ZJ,
          CJ = xJ && 0 === FJ ? -1 : 0 !== iJ ? (iJ + FJ) / (iJ - FJ) : 1,
          gJ = xJ && 0 === FJ ? 2 * iJ : 0 !== iJ ? -2 * iJ * FJ / (iJ - FJ) : -2 * FJ,
          pJ = Math.tan(PJ);
        return tJ.FromValuesToRef(SJ, 0, 0, 0, 0, RJ, 0, pJ, 0, 0, CJ, 1, 0, 0, gJ, 0, sJ), WJ && sJ.multiplyToRef(qJ, sJ), sJ._updateIdentityStatus(!1), sJ
      }
      static PerspectiveFovReverseLHToRef(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const xJ = 1 / Math.tan(.5 * JJ),
          FJ = nJ ? xJ / ZJ : xJ,
          iJ = nJ ? xJ : xJ * ZJ,
          hJ = Math.tan(PJ);
        return tJ.FromValuesToRef(FJ, 0, 0, 0, 0, iJ, 0, hJ, 0, 0, -cJ, 1, 0, 0, 1, 0, sJ), WJ && sJ.multiplyToRef(qJ, sJ), sJ._updateIdentityStatus(!1), sJ
      }
      static PerspectiveFovRH(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const PJ = new tJ;
        return tJ.PerspectiveFovRHToRef(JJ, ZJ, cJ, eJ, PJ, !0, sJ, nJ, WJ), PJ
      }
      static PerspectiveFovRHToRef(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          xJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const FJ = cJ,
          iJ = eJ,
          hJ = 1 / Math.tan(.5 * JJ),
          SJ = nJ ? hJ / ZJ : hJ,
          RJ = nJ ? hJ : hJ * ZJ,
          CJ = xJ && 0 === FJ ? 1 : 0 !== iJ ? -(iJ + FJ) / (iJ - FJ) : -1,
          gJ = xJ && 0 === FJ ? 2 * iJ : 0 !== iJ ? -2 * iJ * FJ / (iJ - FJ) : -2 * FJ,
          pJ = Math.tan(PJ);
        return tJ.FromValuesToRef(SJ, 0, 0, 0, 0, RJ, 0, pJ, 0, 0, CJ, -1, 0, 0, gJ, 0, sJ), WJ && sJ.multiplyToRef(qJ, sJ), sJ._updateIdentityStatus(!1), sJ
      }
      static PerspectiveFovReverseRHToRef(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WJ = arguments.length > 6 ? arguments[6] : void 0,
          PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const xJ = 1 / Math.tan(.5 * JJ),
          FJ = nJ ? xJ / ZJ : xJ,
          iJ = nJ ? xJ : xJ * ZJ,
          hJ = Math.tan(PJ);
        return tJ.FromValuesToRef(FJ, 0, 0, 0, 0, iJ, 0, hJ, 0, 0, -cJ, -1, 0, 0, -1, 0, sJ), WJ && sJ.multiplyToRef(qJ, sJ), sJ._updateIdentityStatus(!1), sJ
      }
      static GetFinalMatrix(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = JJ.width,
          PJ = JJ.height,
          xJ = JJ.x,
          FJ = JJ.y,
          iJ = tJ.FromValues(WJ / 2, 0, 0, 0, 0, -PJ / 2, 0, 0, 0, 0, nJ - sJ, 0, xJ + WJ / 2, PJ / 2 + FJ, sJ, 1),
          hJ = new tJ;
        return ZJ.multiplyToRef(cJ, hJ), hJ.multiplyToRef(eJ, hJ), hJ.multiplyToRef(iJ, hJ)
      }
      static GetAsMatrix2x2(JJ) {
        const ZJ = JJ.m,
          cJ = [ZJ[0], ZJ[1], ZJ[4], ZJ[5]];
        return nJ.d.MatrixUse64Bits ? cJ : new Float32Array(cJ)
      }
      static GetAsMatrix3x3(JJ) {
        const ZJ = JJ.m,
          cJ = [ZJ[0], ZJ[1], ZJ[2], ZJ[4], ZJ[5], ZJ[6], ZJ[8], ZJ[9], ZJ[10]];
        return nJ.d.MatrixUse64Bits ? cJ : new Float32Array(cJ)
      }
      static Transpose(JJ) {
        const ZJ = new tJ;
        return tJ.TransposeToRef(JJ, ZJ), ZJ
      }
      static TransposeToRef(JJ, ZJ) {
        const cJ = JJ.m,
          eJ = cJ[0],
          sJ = cJ[4],
          nJ = cJ[8],
          WJ = cJ[12],
          PJ = cJ[1],
          xJ = cJ[5],
          FJ = cJ[9],
          iJ = cJ[13],
          hJ = cJ[2],
          SJ = cJ[6],
          RJ = cJ[10],
          CJ = cJ[14],
          tJ = cJ[3],
          gJ = cJ[7],
          pJ = cJ[11],
          qJ = cJ[15],
          jJ = ZJ._m;
        return jJ[0] = eJ, jJ[1] = sJ, jJ[2] = nJ, jJ[3] = WJ, jJ[4] = PJ, jJ[5] = xJ, jJ[6] = FJ, jJ[7] = iJ, jJ[8] = hJ, jJ[9] = SJ, jJ[10] = RJ, jJ[11] = CJ, jJ[12] = tJ, jJ[13] = gJ, jJ[14] = pJ, jJ[15] = qJ, ZJ.markAsUpdated(), ZJ._updateIdentityStatus(JJ._isIdentity, JJ._isIdentityDirty), ZJ
      }
      static Reflection(JJ) {
        const ZJ = new tJ;
        return tJ.ReflectionToRef(JJ, ZJ), ZJ
      }
      static ReflectionToRef(JJ, ZJ) {
        JJ.normalize();
        const cJ = JJ.normal.x,
          eJ = JJ.normal.y,
          sJ = JJ.normal.z,
          nJ = -2 * cJ,
          WJ = -2 * eJ,
          PJ = -2 * sJ;
        return tJ.FromValuesToRef(nJ * cJ + 1, WJ * cJ, PJ * cJ, 0, nJ * eJ, WJ * eJ + 1, PJ * eJ, 0, nJ * sJ, WJ * sJ, PJ * sJ + 1, 0, nJ * JJ.d, WJ * JJ.d, PJ * JJ.d, 1, ZJ), ZJ
      }
      static FromXYZAxesToRef(JJ, ZJ, cJ, eJ) {
        return tJ.FromValuesToRef(JJ._x, JJ._y, JJ._z, 0, ZJ._x, ZJ._y, ZJ._z, 0, cJ._x, cJ._y, cJ._z, 0, 0, 0, 0, 1, eJ), eJ
      }
      static FromQuaternionToRef(JJ, ZJ) {
        const cJ = JJ._x * JJ._x,
          eJ = JJ._y * JJ._y,
          sJ = JJ._z * JJ._z,
          nJ = JJ._x * JJ._y,
          WJ = JJ._z * JJ._w,
          PJ = JJ._z * JJ._x,
          xJ = JJ._y * JJ._w,
          FJ = JJ._y * JJ._z,
          iJ = JJ._x * JJ._w;
        return ZJ._m[0] = 1 - 2 * (eJ + sJ), ZJ._m[1] = 2 * (nJ + WJ), ZJ._m[2] = 2 * (PJ - xJ), ZJ._m[3] = 0, ZJ._m[4] = 2 * (nJ - WJ), ZJ._m[5] = 1 - 2 * (sJ + cJ), ZJ._m[6] = 2 * (FJ + iJ), ZJ._m[7] = 0, ZJ._m[8] = 2 * (PJ + xJ), ZJ._m[9] = 2 * (FJ - iJ), ZJ._m[10] = 1 - 2 * (eJ + cJ), ZJ._m[11] = 0, ZJ._m[12] = 0, ZJ._m[13] = 0, ZJ._m[14] = 0, ZJ._m[15] = 1, ZJ.markAsUpdated(), ZJ
      }
    }
    tJ._IdentityReadOnly = tJ.Identity();
    class gJ {}
    gJ.Jt = (0, sJ.g)(11, SJ.Zero), gJ.Matrix = (0, sJ.g)(2, tJ.Identity), gJ.Quaternion = (0, sJ.g)(3, CJ.Zero);
    class pJ {}
    pJ.Vector2 = (0, sJ.g)(3, hJ.Zero), pJ.Jt = (0, sJ.g)(13, SJ.Zero), pJ.Vector4 = (0, sJ.g)(3, RJ.Zero), pJ.Quaternion = (0, sJ.g)(3, CJ.Zero), pJ.Matrix = (0, sJ.g)(8, tJ.Identity);
    const qJ = tJ.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let jJ = !1;

    function IJ() {
      jJ || (jJ = !0, Object.defineProperties(hJ.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(SJ.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(RJ.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(CJ.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(tJ.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, FJ.f)("BABYLON.Vector2", hJ), (0, FJ.f)("BABYLON.Vector3", SJ), (0, FJ.f)("BABYLON.Vector4", RJ), (0, FJ.f)("BABYLON.Matrix", tJ))
    }
  },
  38612: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    const eJ = "undefined" !== typeof WeakRef;
    class sJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(JJ, ZJ, cJ, eJ)
      }
      initialize(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = JJ, this.skipNextObservers = ZJ, this.target = cJ, this.currentTarget = eJ, this
      }
    }
    class nJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = JJ, this.mask = ZJ, this.scope = cJ, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(JJ)
      }
    }
    class WJ {
      static FromPromise(JJ, ZJ) {
        const cJ = new WJ;
        return JJ.then((JJ => {
          cJ.notifyObservers(JJ)
        })).catch((JJ => {
          if (!ZJ) throw JJ;
          ZJ.notifyObservers(JJ)
        })), cJ
      }
      get observers() {
        return this._observers
      }
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = ZJ, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sJ(0), JJ && (this._onObserverAdded = JJ)
      }
      add(JJ) {
        let ZJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          cJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!JJ) return null;
        const sJ = new nJ(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        sJ.unregisterOnNextCall = cJ, ZJ ? this._observers.unshift(sJ) : this._observers.push(sJ), this._onObserverAdded && this._onObserverAdded(sJ), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(sJ, this._lastNotifiedValue);
        const WJ = eJ ? new WeakRef(this) : {
          deref: () => this
        };
        return sJ._remove = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const ZJ = WJ.deref();
          ZJ && (JJ ? ZJ.remove(sJ) : ZJ._remove(sJ))
        }, sJ
      }
      addOnce(JJ) {
        return this.add(JJ, void 0, void 0, void 0, !0)
      }
      remove(JJ) {
        if (!JJ) return !1;
        JJ._remove = null;
        return -1 !== this._observers.indexOf(JJ) && (this._deferUnregister(JJ), !0)
      }
      removeCallback(JJ, ZJ) {
        for (let cJ = 0; cJ < this._observers.length; cJ++) {
          const eJ = this._observers[cJ];
          if (!eJ._willBeUnregistered && (eJ.callback === JJ && (!ZJ || ZJ === eJ.scope))) return this._deferUnregister(eJ), !0
        }
        return !1
      }
      _deferUnregister(JJ) {
        JJ._willBeUnregistered || (this._numObserversMarkedAsDeleted++, JJ.unregisterOnNextCall = !1, JJ._willBeUnregistered = !0, setTimeout((() => {
          this._remove(JJ)
        }), 0))
      }
      _remove(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!JJ) return !1;
        const cJ = this._observers.indexOf(JJ);
        return -1 !== cJ && (ZJ && this._numObserversMarkedAsDeleted--, this._observers.splice(cJ, 1), !0)
      }
      makeObserverTopPriority(JJ) {
        this._remove(JJ, !1), this._observers.unshift(JJ)
      }
      makeObserverBottomPriority(JJ) {
        this._remove(JJ, !1), this._observers.push(JJ)
      }
      notifyObservers(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = JJ), !this._observers.length) return !0;
        const nJ = this._eventState;
        nJ.mask = ZJ, nJ.target = cJ, nJ.currentTarget = eJ, nJ.skipNextObservers = !1, nJ.lastReturnValue = JJ, nJ.userInfo = sJ;
        for (const WJ of this._observers)
          if (!WJ._willBeUnregistered && (WJ.mask & ZJ && (WJ.unregisterOnNextCall && this._deferUnregister(WJ), WJ.scope ? nJ.lastReturnValue = WJ.callback.apply(WJ.scope, [JJ, nJ]) : nJ.lastReturnValue = WJ.callback(JJ, nJ)), nJ.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ZJ), JJ._willBeUnregistered) return;
        const eJ = this._eventState;
        eJ.mask = cJ, eJ.skipNextObservers = !1, JJ.unregisterOnNextCall && this._deferUnregister(JJ), JJ.callback(ZJ, eJ)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const JJ = this._observers.pop();
          JJ && (JJ._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const JJ = new WJ;
        return JJ._observers = this._observers.slice(0), JJ
      }
      hasSpecificMask() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const ZJ of this._observers)
          if (ZJ.mask & JJ || ZJ.mask === JJ) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);