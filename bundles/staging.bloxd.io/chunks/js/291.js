export const id = 291;
export const ids = [291];
export const modules = {
  40425: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(40427);
    class aU {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    aU.Instances = [], aU.OnEnginesDisposedObservable = new tU.c, aU._LastCreatedScene = null, aU.UseFallbackTexture = !0, aU.FallbackTexture = ""
  },
  40420: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      static SetMatrixPrecision(UU) {
        if (tU.MatrixTrackPrecisionChange = !1, UU && !tU.MatrixUse64Bits && tU.MatrixTrackedMatrices)
          for (let uU = 0; uU < tU.MatrixTrackedMatrices.length; ++uU) {
            const UU = tU.MatrixTrackedMatrices[uU],
              FU = UU._m;
            UU._m = new Array(16);
            for (let uU = 0; uU < 16; ++uU) UU._m[uU] = FU[uU]
          }
        tU.MatrixUse64Bits = UU, tU.MatrixCurrentType = tU.MatrixUse64Bits ? Array : Float32Array, tU.MatrixTrackedMatrices = null
      }
    }
    tU.MatrixUse64Bits = !1, tU.MatrixTrackPrecisionChange = !0, tU.MatrixCurrentType = Float32Array, tU.MatrixTrackedMatrices = []
  },
  40432: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU,
      d: () => dU,
      e: () => NU,
      i: () => tU,
      k: () => gU,
      m: () => pU
    });
    class tU {}

    function aU(UU) {
      UU.updateFlag = tU._UpdateFlagSeed++
    }

    function gU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const aU = UU.opU(),
        gU = uU.opU(),
        pU = aU[0],
        nU = aU[1],
        NU = aU[2],
        dU = aU[3],
        AU = aU[4],
        oU = aU[5],
        WU = aU[6],
        KU = aU[7],
        xU = aU[8],
        LU = aU[9],
        eU = aU[10],
        bU = aU[11],
        qU = aU[12],
        CU = aU[13],
        vU = aU[14],
        iU = aU[15],
        sU = gU[0],
        GU = gU[1],
        PU = gU[2],
        hU = gU[3],
        EU = gU[4],
        yU = gU[5],
        cU = gU[6],
        zU = gU[7],
        JU = gU[8],
        SU = gU[9],
        ZU = gU[10],
        jU = gU[11],
        QU = gU[12],
        rU = gU[13],
        IU = gU[14],
        kU = gU[15];
      FU[tU] = pU * sU + nU * EU + NU * JU + dU * QU, FU[tU + 1] = pU * GU + nU * yU + NU * SU + dU * rU, FU[tU + 2] = pU * PU + nU * cU + NU * ZU + dU * IU, FU[tU + 3] = pU * hU + nU * zU + NU * jU + dU * kU, FU[tU + 4] = AU * sU + oU * EU + WU * JU + KU * QU, FU[tU + 5] = AU * GU + oU * yU + WU * SU + KU * rU, FU[tU + 6] = AU * PU + oU * cU + WU * ZU + KU * IU, FU[tU + 7] = AU * hU + oU * zU + WU * jU + KU * kU, FU[tU + 8] = xU * sU + LU * EU + eU * JU + bU * QU, FU[tU + 9] = xU * GU + LU * yU + eU * SU + bU * rU, FU[tU + 10] = xU * PU + LU * cU + eU * ZU + bU * IU, FU[tU + 11] = xU * hU + LU * zU + eU * jU + bU * kU, FU[tU + 12] = qU * sU + CU * EU + vU * JU + iU * QU, FU[tU + 13] = qU * GU + CU * yU + vU * SU + iU * rU, FU[tU + 14] = qU * PU + CU * cU + vU * ZU + iU * IU, FU[tU + 15] = qU * hU + CU * zU + vU * jU + iU * kU
    }

    function pU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      gU(UU, uU, FU.opU(), tU), aU(FU)
    }

    function nU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tU = UU.opU();
      uU[FU] = tU[0], uU[FU + 1] = tU[1], uU[FU + 2] = tU[2], uU[FU + 3] = tU[3], uU[FU + 4] = tU[4], uU[FU + 5] = tU[5], uU[FU + 6] = tU[6], uU[FU + 7] = tU[7], uU[FU + 8] = tU[8], uU[FU + 9] = tU[9], uU[FU + 10] = tU[10], uU[FU + 11] = tU[11], uU[FU + 12] = tU[12], uU[FU + 13] = tU[13], uU[FU + 14] = tU[14], uU[FU + 15] = tU[15]
    }

    function NU(UU, uU) {
      const FU = dU(UU, uU.opU());
      return FU && aU(uU), FU
    }

    function dU(UU, uU) {
      const FU = UU.opU(),
        tU = FU[0],
        aU = FU[1],
        gU = FU[2],
        pU = FU[3],
        nU = FU[4],
        NU = FU[5],
        dU = FU[6],
        AU = FU[7],
        oU = FU[8],
        WU = FU[9],
        KU = FU[10],
        xU = FU[11],
        LU = FU[12],
        eU = FU[13],
        bU = FU[14],
        qU = FU[15],
        CU = KU * qU - bU * xU,
        vU = WU * qU - eU * xU,
        iU = WU * bU - eU * KU,
        sU = oU * qU - LU * xU,
        GU = oU * bU - KU * LU,
        PU = oU * eU - LU * WU,
        hU = +(NU * CU - dU * vU + AU * iU),
        EU = -(nU * CU - dU * sU + AU * GU),
        yU = +(nU * vU - NU * sU + AU * PU),
        cU = -(nU * iU - NU * GU + dU * PU),
        zU = tU * hU + aU * EU + gU * yU + pU * cU;
      if (0 === zU) return !1;
      const JU = 1 / zU,
        SU = dU * qU - bU * AU,
        ZU = NU * qU - eU * AU,
        jU = NU * bU - eU * dU,
        QU = nU * qU - LU * AU,
        rU = nU * bU - LU * dU,
        IU = nU * eU - LU * NU,
        kU = dU * xU - KU * AU,
        BU = NU * xU - WU * AU,
        MU = NU * KU - WU * dU,
        XU = nU * xU - oU * AU,
        RU = nU * KU - oU * dU,
        fU = nU * WU - oU * NU,
        lU = -(aU * CU - gU * vU + pU * iU),
        OU = +(tU * CU - gU * sU + pU * GU),
        TU = -(tU * vU - aU * sU + pU * PU),
        HU = +(tU * iU - aU * GU + gU * PU),
        mU = +(aU * SU - gU * ZU + pU * jU),
        wU = -(tU * SU - gU * QU + pU * rU),
        YU = +(tU * ZU - aU * QU + pU * IU),
        VU = -(tU * jU - aU * rU + gU * IU),
        DU = -(aU * kU - gU * BU + pU * MU),
        Uu = +(tU * kU - gU * XU + pU * RU),
        uu = -(tU * BU - aU * XU + pU * fU),
        Fu = +(tU * MU - aU * RU + gU * fU);
      return uU[0] = hU * JU, uU[1] = lU * JU, uU[2] = mU * JU, uU[3] = DU * JU, uU[4] = EU * JU, uU[5] = OU * JU, uU[6] = wU * JU, uU[7] = Uu * JU, uU[8] = yU * JU, uU[9] = TU * JU, uU[10] = YU * JU, uU[11] = uu * JU, uU[12] = cU * JU, uU[13] = HU * JU, uU[14] = VU * JU, uU[15] = Fu * JU, !0
    }
    tU._UpdateFlagSeed = 0
  },
  40401: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => LU,
      h: () => xU,
      j: () => vU,
      m: () => bU,
      n: () => oU,
      p: () => WU,
      s: () => KU
    });
    var tU = FU(40409),
      aU = FU(40417),
      gU = FU(40420),
      pU = FU(40425),
      nU = FU(40429),
      NU = FU(40432),
      dU = FU(40440);
    const AU = UU => parseInt(UU.toString().replace(/\W/g, ""));
    class oU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = UU, this.y = uU
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let UU = AU(this.x);
        return UU = 397 * UU ^ AU(this.y), UU
      }
      toArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return UU[uU] = this.x, UU[uU + 1] = this.y, this
      }
      Ao(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return oU.FromArrayToRef(UU, uU, this), this
      }
      opU() {
        return [this.x, this.y]
      }
      XM(UU) {
        return this.x = UU.x, this.y = UU.y, this
      }
      lFU(UU, uU) {
        return this.x = UU, this.y = uU, this
      }
      set(UU, uU) {
        return this.lFU(UU, uU)
      }
      xFU(UU) {
        return this.lFU(UU, UU)
      }
      add(UU) {
        return new oU(this.x + UU.x, this.y + UU.y)
      }
      addToRef(UU, uU) {
        return uU.x = this.x + UU.x, uU.y = this.y + UU.y, uU
      }
      addInPlace(UU) {
        return this.x += UU.x, this.y += UU.y, this
      }
      addInPlaceFromFloats(UU, uU) {
        return this.x += UU, this.y += uU, this
      }
      addVector3(UU) {
        return new oU(this.x + UU.x, this.y + UU.y)
      }
      subtract(UU) {
        return new oU(this.x - UU.x, this.y - UU.y)
      }
      subtractToRef(UU, uU) {
        return uU.x = this.x - UU.x, uU.y = this.y - UU.y, uU
      }
      ddU(UU) {
        return this.x -= UU.x, this.y -= UU.y, this
      }
      multiplyInPlace(UU) {
        return this.x *= UU.x, this.y *= UU.y, this
      }
      multiply(UU) {
        return new oU(this.x * UU.x, this.y * UU.y)
      }
      multiplyToRef(UU, uU) {
        return uU.x = this.x * UU.x, uU.y = this.y * UU.y, uU
      }
      multiplyByFloats(UU, uU) {
        return new oU(this.x * UU, this.y * uU)
      }
      divide(UU) {
        return new oU(this.x / UU.x, this.y / UU.y)
      }
      divideToRef(UU, uU) {
        return uU.x = this.x / UU.x, uU.y = this.y / UU.y, uU
      }
      divideInPlace(UU) {
        return this.x = this.x / UU.x, this.y = this.y / UU.y, this
      }
      minimizeInPlace(UU) {
        return this.minimizeInPlaceFromFloats(UU.x, UU.y)
      }
      maximizeInPlace(UU) {
        return this.maximizeInPlaceFromFloats(UU.x, UU.y)
      }
      minimizeInPlaceFromFloats(UU, uU) {
        return this.x = Math.min(UU, this.x), this.y = Math.min(uU, this.y), this
      }
      maximizeInPlaceFromFloats(UU, uU) {
        return this.x = Math.max(UU, this.x), this.y = Math.max(uU, this.y), this
      }
      subtractFromFloats(UU, uU) {
        return new oU(this.x - UU, this.y - uU)
      }
      subtractFromFloatsToRef(UU, uU, FU) {
        return FU.x = this.x - UU, FU.y = this.y - uU, FU
      }
      Pe() {
        return new oU(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(UU) {
        return UU.x = -this.x, UU.y = -this.y, UU
      }
      scaleInPlace(UU) {
        return this.x *= UU, this.y *= UU, this
      }
      scale(UU) {
        return new oU(this.x * UU, this.y * UU)
      }
      scaleToRef(UU, uU) {
        return uU.x = this.x * UU, uU.y = this.y * UU, uU
      }
      scaleAndAddToRef(UU, uU) {
        return uU.x += this.x * UU, uU.y += this.y * UU, uU
      }
      equals(UU) {
        return UU && this.x === UU.x && this.y === UU.y
      }
      equalsWithEpsilon(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.d;
        return UU && (0, nU.WithinEpsilon)(this.x, UU.x, uU) && (0, nU.WithinEpsilon)(this.y, UU.y, uU)
      }
      XdU(UU, uU) {
        return this.x === UU && this.y === uU
      }
      floor() {
        return new oU(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(UU) {
        return UU.x = Math.floor(this.x), UU.y = Math.floor(this.y), UU
      }
      fract() {
        return new oU(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(UU) {
        return UU.x = this.x - Math.floor(this.x), UU.y = this.y - Math.floor(this.y), UU
      }
      rotate(UU) {
        return this.rotateToRef(UU, new oU)
      }
      rotateToRef(UU, uU) {
        const FU = Math.cos(UU),
          tU = Math.sin(UU);
        return uU.x = FU * this.x - tU * this.y, uU.y = tU * this.x + FU * this.y, uU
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
      normalizeFromLength(UU) {
        return 0 === UU || 1 === UU ? this : this.scaleInPlace(1 / UU)
      }
      normalizeToNew() {
        const UU = new oU;
        return this.normalizeToRef(UU), UU
      }
      normalizeToRef(UU) {
        const uU = this.length();
        return 0 === uU || 1 === uU ? (UU.x = this.x, UU.y = this.y, UU) : this.scaleToRef(1 / uU, UU)
      }
      clone() {
        return new oU(this.x, this.y)
      }
      dot(UU) {
        return this.x * UU.x + this.y * UU.y
      }
      static Zero() {
        return new oU(0, 0)
      }
      static One() {
        return new oU(1, 1)
      }
      static Random() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new oU((0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU))
      }
      static RandomToRef() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).lFU((0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU))
      }
      static get ZeroReadOnly() {
        return oU._ZeroReadOnly
      }
      static FromArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new oU(UU[uU], UU[uU + 1])
      }
      static FromArrayToRef(UU, uU, FU) {
        return FU.x = UU[uU], FU.y = UU[uU + 1], FU
      }
      static FromFloatsToRef(UU, uU, FU) {
        return FU.lFU(UU, uU), FU
      }
      static CatmullRom(UU, uU, FU, tU, aU) {
        const gU = aU * aU,
          pU = aU * gU,
          nU = .5 * (2 * uU.x + (-UU.x + FU.x) * aU + (2 * UU.x - 5 * uU.x + 4 * FU.x - tU.x) * gU + (-UU.x + 3 * uU.x - 3 * FU.x + tU.x) * pU),
          NU = .5 * (2 * uU.y + (-UU.y + FU.y) * aU + (2 * UU.y - 5 * uU.y + 4 * FU.y - tU.y) * gU + (-UU.y + 3 * uU.y - 3 * FU.y + tU.y) * pU);
        return new oU(nU, NU)
      }
      static ClampToRef(UU, uU, FU, tU) {
        return tU.x = (0, nU.Clamp)(UU.x, uU.x, FU.x), tU.y = (0, nU.Clamp)(UU.y, uU.y, FU.y), tU
      }
      static Clamp(UU, uU, FU) {
        const tU = (0, nU.Clamp)(UU.x, uU.x, FU.x),
          aU = (0, nU.Clamp)(UU.y, uU.y, FU.y);
        return new oU(tU, aU)
      }
      static Hermite(UU, uU, FU, tU, aU) {
        const gU = aU * aU,
          pU = aU * gU,
          nU = 2 * pU - 3 * gU + 1,
          NU = -2 * pU + 3 * gU,
          dU = pU - 2 * gU + aU,
          AU = pU - gU,
          WU = UU.x * nU + FU.x * NU + uU.x * dU + tU.x * AU,
          KU = UU.y * nU + FU.y * NU + uU.y * dU + tU.y * AU;
        return new oU(WU, KU)
      }
      static Hermite1stDerivative(UU, uU, FU, tU, aU) {
        return this.Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, new oU)
      }
      static Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU) {
        const pU = aU * aU;
        return gU.x = 6 * (pU - aU) * UU.x + (3 * pU - 4 * aU + 1) * uU.x + 6 * (-pU + aU) * FU.x + (3 * pU - 2 * aU) * tU.x, gU.y = 6 * (pU - aU) * UU.y + (3 * pU - 4 * aU + 1) * uU.y + 6 * (-pU + aU) * FU.y + (3 * pU - 2 * aU) * tU.y, gU
      }
      static Lerp(UU, uU, FU) {
        return oU.LerpToRef(UU, uU, FU, new oU)
      }
      static LerpToRef(UU, uU, FU, tU) {
        return tU.x = UU.x + (uU.x - UU.x) * FU, tU.y = UU.y + (uU.y - UU.y) * FU, tU
      }
      static Dot(UU, uU) {
        return UU.x * uU.x + UU.y * uU.y
      }
      static Normalize(UU) {
        return oU.NormalizeToRef(UU, new oU)
      }
      static NormalizeToRef(UU, uU) {
        return UU.normalizeToRef(uU), uU
      }
      static Minimize(UU, uU) {
        const FU = UU.x < uU.x ? UU.x : uU.x,
          tU = UU.y < uU.y ? UU.y : uU.y;
        return new oU(FU, tU)
      }
      static Maximize(UU, uU) {
        const FU = UU.x > uU.x ? UU.x : uU.x,
          tU = UU.y > uU.y ? UU.y : uU.y;
        return new oU(FU, tU)
      }
      static Transform(UU, uU) {
        return oU.TransformToRef(UU, uU, new oU)
      }
      static TransformToRef(UU, uU, FU) {
        const tU = uU.m,
          aU = UU.x * tU[0] + UU.y * tU[4] + tU[12],
          gU = UU.x * tU[1] + UU.y * tU[5] + tU[13];
        return FU.x = aU, FU.y = gU, FU
      }
      static PointInTriangle(UU, uU, FU, tU) {
        const aU = .5 * (-FU.y * tU.x + uU.y * (-FU.x + tU.x) + uU.x * (FU.y - tU.y) + FU.x * tU.y),
          gU = aU < 0 ? -1 : 1,
          pU = (uU.y * tU.x - uU.x * tU.y + (tU.y - uU.y) * UU.x + (uU.x - tU.x) * UU.y) * gU,
          nU = (uU.x * FU.y - uU.y * FU.x + (uU.y - FU.y) * UU.x + (FU.x - uU.x) * UU.y) * gU;
        return pU > 0 && nU > 0 && pU + nU < 2 * aU * gU
      }
      static Distance(UU, uU) {
        return Math.sqrt(oU.DistanceSquared(UU, uU))
      }
      static DistanceSquared(UU, uU) {
        const FU = UU.x - uU.x,
          tU = UU.y - uU.y;
        return FU * FU + tU * tU
      }
      static Center(UU, uU) {
        return oU.CenterToRef(UU, uU, new oU)
      }
      static CenterToRef(UU, uU, FU) {
        return FU.lFU((UU.x + uU.x) / 2, (UU.y + uU.y) / 2)
      }
      static DistanceOfPointFromSegment(UU, uU, FU) {
        const tU = oU.DistanceSquared(uU, FU);
        if (0 === tU) return oU.Distance(UU, uU);
        const aU = FU.subtract(uU),
          gU = Math.max(0, Math.min(1, oU.Dot(UU.subtract(uU), aU) / tU)),
          pU = uU.add(aU.multiplyByFloats(gU, gU));
        return oU.Distance(UU, pU)
      }
    }
    oU._V8PerformanceHack = new oU(.5, .5), oU._ZeroReadOnly = oU.Zero();
    class WU {
      get x() {
        return this._x
      }
      set x(UU) {
        this._x = UU, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(UU) {
        this._y = UU, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(UU) {
        this._z = UU, this._isDirty = !0
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = UU, this._y = uU, this._z = FU
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "tL"
      }
      getHashCode() {
        let UU = AU(this._x);
        return UU = 397 * UU ^ AU(this._y), UU = 397 * UU ^ AU(this._z), UU
      }
      opU() {
        return [this._x, this._y, this._z]
      }
      toArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return UU[uU] = this._x, UU[uU + 1] = this._y, UU[uU + 2] = this._z, this
      }
      Ao(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return WU.FromArrayToRef(UU, uU, this), this
      }
      toQuaternion() {
        return xU.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(UU) {
        return this._x += UU._x, this._y += UU._y, this._z += UU._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(UU, uU, FU) {
        return this._x += UU, this._y += uU, this._z += FU, this._isDirty = !0, this
      }
      add(UU) {
        return new WU(this._x + UU._x, this._y + UU._y, this._z + UU._z)
      }
      addToRef(UU, uU) {
        return uU._x = this._x + UU._x, uU._y = this._y + UU._y, uU._z = this._z + UU._z, uU._isDirty = !0, uU
      }
      ddU(UU) {
        return this._x -= UU._x, this._y -= UU._y, this._z -= UU._z, this._isDirty = !0, this
      }
      subtract(UU) {
        return new WU(this._x - UU._x, this._y - UU._y, this._z - UU._z)
      }
      subtractToRef(UU, uU) {
        return this.subtractFromFloatsToRef(UU._x, UU._y, UU._z, uU)
      }
      subtractFromFloats(UU, uU, FU) {
        return new WU(this._x - UU, this._y - uU, this._z - FU)
      }
      subtractFromFloatsToRef(UU, uU, FU, tU) {
        return tU._x = this._x - UU, tU._y = this._y - uU, tU._z = this._z - FU, tU._isDirty = !0, tU
      }
      Pe() {
        return new WU(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(UU) {
        return UU._x = -1 * this._x, UU._y = -1 * this._y, UU._z = -1 * this._z, UU._isDirty = !0, UU
      }
      scaleInPlace(UU) {
        return this._x *= UU, this._y *= UU, this._z *= UU, this._isDirty = !0, this
      }
      scale(UU) {
        return new WU(this._x * UU, this._y * UU, this._z * UU)
      }
      scaleToRef(UU, uU) {
        return uU._x = this._x * UU, uU._y = this._y * UU, uU._z = this._z * UU, uU._isDirty = !0, uU
      }
      getNormalToRef(UU) {
        const uU = this.length();
        let FU = Math.acos(this._y / uU);
        const tU = Math.atan2(this._z, this._x);
        FU > Math.PI / 2 ? FU -= Math.PI / 2 : FU += Math.PI / 2;
        const aU = uU * Math.sin(FU) * Math.cos(tU),
          gU = uU * Math.cos(FU),
          pU = uU * Math.sin(FU) * Math.sin(tU);
        return UU.set(aU, gU, pU), UU
      }
      applyRotationQuaternionToRef(UU, uU) {
        const FU = this._x,
          tU = this._y,
          aU = this._z,
          gU = UU._x,
          pU = UU._y,
          nU = UU._z,
          NU = UU._w,
          dU = 2 * (pU * aU - nU * tU),
          AU = 2 * (nU * FU - gU * aU),
          oU = 2 * (gU * tU - pU * FU);
        return uU._x = FU + NU * dU + pU * oU - nU * AU, uU._y = tU + NU * AU + nU * dU - gU * oU, uU._z = aU + NU * oU + gU * AU - pU * dU, uU._isDirty = !0, uU
      }
      applyRotationQuaternionInPlace(UU) {
        return this.applyRotationQuaternionToRef(UU, this)
      }
      applyRotationQuaternion(UU) {
        return this.applyRotationQuaternionToRef(UU, new WU)
      }
      scaleAndAddToRef(UU, uU) {
        return uU._x += this._x * UU, uU._y += this._y * UU, uU._z += this._z * UU, uU._isDirty = !0, uU
      }
      projectOnPlane(UU, uU) {
        return this.projectOnPlaneToRef(UU, uU, new WU)
      }
      projectOnPlaneToRef(UU, uU, FU) {
        const tU = UU.normal,
          aU = UU.d,
          gU = eU.tL[0];
        this.subtractToRef(uU, gU), gU.normalize();
        const pU = WU.Dot(gU, tU);
        if (Math.abs(pU) < 1e-10) FU.xFU(1 / 0);
        else {
          const UU = -(WU.Dot(uU, tU) + aU) / pU,
            nU = gU.scaleInPlace(UU);
          uU.addToRef(nU, FU)
        }
        return FU
      }
      equals(UU) {
        return UU && this._x === UU._x && this._y === UU._y && this._z === UU._z
      }
      equalsWithEpsilon(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.d;
        return UU && (0, nU.WithinEpsilon)(this._x, UU._x, uU) && (0, nU.WithinEpsilon)(this._y, UU._y, uU) && (0, nU.WithinEpsilon)(this._z, UU._z, uU)
      }
      XdU(UU, uU, FU) {
        return this._x === UU && this._y === uU && this._z === FU
      }
      multiplyInPlace(UU) {
        return this._x *= UU._x, this._y *= UU._y, this._z *= UU._z, this._isDirty = !0, this
      }
      multiply(UU) {
        return this.multiplyByFloats(UU._x, UU._y, UU._z)
      }
      multiplyToRef(UU, uU) {
        return uU._x = this._x * UU._x, uU._y = this._y * UU._y, uU._z = this._z * UU._z, uU._isDirty = !0, uU
      }
      multiplyByFloats(UU, uU, FU) {
        return new WU(this._x * UU, this._y * uU, this._z * FU)
      }
      divide(UU) {
        return new WU(this._x / UU._x, this._y / UU._y, this._z / UU._z)
      }
      divideToRef(UU, uU) {
        return uU._x = this._x / UU._x, uU._y = this._y / UU._y, uU._z = this._z / UU._z, uU._isDirty = !0, uU
      }
      divideInPlace(UU) {
        return this._x = this._x / UU._x, this._y = this._y / UU._y, this._z = this._z / UU._z, this._isDirty = !0, this
      }
      minimizeInPlace(UU) {
        return this.minimizeInPlaceFromFloats(UU._x, UU._y, UU._z)
      }
      maximizeInPlace(UU) {
        return this.maximizeInPlaceFromFloats(UU._x, UU._y, UU._z)
      }
      minimizeInPlaceFromFloats(UU, uU, FU) {
        return UU < this._x && (this.x = UU), uU < this._y && (this.y = uU), FU < this._z && (this.z = FU), this
      }
      maximizeInPlaceFromFloats(UU, uU, FU) {
        return UU > this._x && (this.x = UU), uU > this._y && (this.y = uU), FU > this._z && (this.z = FU), this
      }
      isNonUniformWithinEpsilon(UU) {
        const uU = Math.abs(this._x),
          FU = Math.abs(this._y);
        if (!(0, nU.WithinEpsilon)(uU, FU, UU)) return !0;
        const tU = Math.abs(this._z);
        return !(0, nU.WithinEpsilon)(uU, tU, UU) || !(0, nU.WithinEpsilon)(FU, tU, UU)
      }
      get isNonUniform() {
        const UU = Math.abs(this._x);
        if (UU !== Math.abs(this._y)) return !0;
        return UU !== Math.abs(this._z)
      }
      floorToRef(UU) {
        return UU._x = Math.floor(this._x), UU._y = Math.floor(this._y), UU._z = Math.floor(this._z), UU._isDirty = !0, UU
      }
      floor() {
        return new WU(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(UU) {
        return UU._x = this._x - Math.floor(this._x), UU._y = this._y - Math.floor(this._y), UU._z = this._z - Math.floor(this._z), UU._isDirty = !0, UU
      }
      fract() {
        return new WU(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(UU) {
        if ("xyz" === (UU = UU.toLowerCase())) return this;
        const uU = eU.tL[0].XM(this);
        return this.x = uU[UU[0]], this.y = uU[UU[1]], this.z = uU[UU[2]], this
      }
      rotateByQuaternionToRef(UU, uU) {
        return UU.toRotationMatrix(eU.Matrix[0]), WU.TransformCoordinatesToRef(this, eU.Matrix[0], uU), uU
      }
      rotateByQuaternionAroundPointToRef(UU, uU, FU) {
        return this.subtractToRef(uU, eU.tL[0]), eU.tL[0].rotateByQuaternionToRef(UU, eU.tL[0]), uU.addToRef(eU.tL[0], FU), FU
      }
      cross(UU) {
        return WU.CrossToRef(this, UU, new WU)
      }
      normalizeFromLength(UU) {
        return 0 === UU || 1 === UU ? this : this.scaleInPlace(1 / UU)
      }
      normalizeToNew() {
        return this.normalizeToRef(new WU)
      }
      normalizeToRef(UU) {
        const uU = this.length();
        return 0 === uU || 1 === uU ? (UU._x = this._x, UU._y = this._y, UU._z = this._z, UU._isDirty = !0, UU) : this.scaleToRef(1 / uU, UU)
      }
      clone() {
        return new WU(this._x, this._y, this._z)
      }
      XM(UU) {
        return this.lFU(UU._x, UU._y, UU._z)
      }
      lFU(UU, uU, FU) {
        return this._x = UU, this._y = uU, this._z = FU, this._isDirty = !0, this
      }
      set(UU, uU, FU) {
        return this.lFU(UU, uU, FU)
      }
      xFU(UU) {
        return this._x = this._y = this._z = UU, this._isDirty = !0, this
      }
      static GetClipFactor(UU, uU, FU, tU) {
        const aU = WU.Dot(UU, FU);
        return (aU - tU) / (aU - WU.Dot(uU, FU))
      }
      static GetAngleBetweenVectors(UU, uU, FU) {
        const tU = UU.normalizeToRef(eU.tL[1]),
          aU = uU.normalizeToRef(eU.tL[2]);
        let gU = WU.Dot(tU, aU);
        gU = (0, nU.Clamp)(gU, -1, 1);
        const pU = Math.acos(gU),
          NU = eU.tL[3];
        return WU.CrossToRef(tU, aU, NU), WU.Dot(NU, FU) > 0 ? isNaN(pU) ? 0 : pU : isNaN(pU) ? -Math.PI : -Math.acos(gU)
      }
      static GetAngleBetweenVectorsOnPlane(UU, uU, FU) {
        eU.tL[0].XM(UU);
        const tU = eU.tL[0];
        eU.tL[1].XM(uU);
        const aU = eU.tL[1];
        eU.tL[2].XM(FU);
        const gU = eU.tL[2],
          pU = eU.tL[3],
          NU = eU.tL[4];
        tU.normalize(), aU.normalize(), gU.normalize(), WU.CrossToRef(gU, tU, pU), WU.CrossToRef(pU, gU, NU);
        const dU = Math.atan2(WU.Dot(aU, pU), WU.Dot(aU, NU));
        return (0, nU.NormalizeRadians)(dU)
      }
      static PitchYawRollToMoveBetweenPointsToRef(UU, uU, FU) {
        const tU = bU.tL[0];
        return uU.subtractToRef(UU, tU), FU._y = Math.atan2(tU.x, tU.z) || 0, FU._x = Math.atan2(Math.sqrt(tU.x ** 2 + tU.z ** 2), tU.y) || 0, FU._z = 0, FU._isDirty = !0, FU
      }
      static PitchYawRollToMoveBetweenPoints(UU, uU) {
        const FU = WU.Zero();
        return WU.PitchYawRollToMoveBetweenPointsToRef(UU, uU, FU)
      }
      static SlerpToRef(UU, uU, FU, aU) {
        FU = (0, nU.Clamp)(FU, 0, 1);
        const gU = eU.tL[0],
          pU = eU.tL[1];
        gU.XM(UU);
        const NU = gU.length();
        gU.normalizeFromLength(NU), pU.XM(uU);
        const dU = pU.length();
        pU.normalizeFromLength(dU);
        const AU = WU.Dot(gU, pU);
        let oU, KU;
        if (AU < 1 - tU.d) {
          const UU = Math.acos(AU),
            uU = 1 / Math.sin(UU);
          oU = Math.sin((1 - FU) * UU) * uU, KU = Math.sin(FU * UU) * uU
        } else oU = 1 - FU, KU = FU;
        return gU.scaleInPlace(oU), pU.scaleInPlace(KU), aU.XM(gU).addInPlace(pU), aU.scaleInPlace((0, nU.Lerp)(NU, dU, FU)), aU
      }
      static SmoothToRef(UU, uU, FU, tU, aU) {
        return WU.SlerpToRef(UU, uU, 0 === tU ? 1 : FU / tU, aU), aU
      }
      static FromArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new WU(UU[uU], UU[uU + 1], UU[uU + 2])
      }
      static FromFloatArray(UU, uU) {
        return WU.FromArray(UU, uU)
      }
      static FromArrayToRef(UU, uU, FU) {
        return FU._x = UU[uU], FU._y = UU[uU + 1], FU._z = UU[uU + 2], FU._isDirty = !0, FU
      }
      static FromFloatArrayToRef(UU, uU, FU) {
        return WU.FromArrayToRef(UU, uU, FU)
      }
      static FromFloatsToRef(UU, uU, FU, tU) {
        return tU.lFU(UU, uU, FU), tU
      }
      static Zero() {
        return new WU(0, 0, 0)
      }
      static One() {
        return new WU(1, 1, 1)
      }
      static Up() {
        return new WU(0, 1, 0)
      }
      static get UpReadOnly() {
        return WU._UpReadOnly
      }
      static get DownReadOnly() {
        return WU._DownReadOnly
      }
      static get RightReadOnly() {
        return WU._RightReadOnly
      }
      static get LeftReadOnly() {
        return WU._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return WU._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return WU._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return WU._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return WU._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return WU._ZeroReadOnly
      }
      static get OneReadOnly() {
        return WU._OneReadOnly
      }
      static Down() {
        return new WU(0, -1, 0)
      }
      static Forward() {
        return new WU(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new WU(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new WU(1, 0, 0)
      }
      static Left() {
        return new WU(-1, 0, 0)
      }
      static Random() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new WU((0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU))
      }
      static RandomToRef() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).lFU((0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU))
      }
      static TransformCoordinates(UU, uU) {
        const FU = WU.Zero();
        return WU.TransformCoordinatesToRef(UU, uU, FU), FU
      }
      static TransformCoordinatesToRef(UU, uU, FU) {
        return WU.TransformCoordinatesFromFloatsToRef(UU._x, UU._y, UU._z, uU, FU), FU
      }
      static TransformCoordinatesFromFloatsToRef(UU, uU, FU, tU, aU) {
        const gU = tU.m,
          pU = UU * gU[0] + uU * gU[4] + FU * gU[8] + gU[12],
          nU = UU * gU[1] + uU * gU[5] + FU * gU[9] + gU[13],
          NU = UU * gU[2] + uU * gU[6] + FU * gU[10] + gU[14],
          dU = 1 / (UU * gU[3] + uU * gU[7] + FU * gU[11] + gU[15]);
        return aU._x = pU * dU, aU._y = nU * dU, aU._z = NU * dU, aU._isDirty = !0, aU
      }
      static TransformNormal(UU, uU) {
        const FU = WU.Zero();
        return WU.TransformNormalToRef(UU, uU, FU), FU
      }
      static TransformNormalToRef(UU, uU, FU) {
        return this.TransformNormalFromFloatsToRef(UU._x, UU._y, UU._z, uU, FU), FU
      }
      static TransformNormalFromFloatsToRef(UU, uU, FU, tU, aU) {
        const gU = tU.m;
        return aU._x = UU * gU[0] + uU * gU[4] + FU * gU[8], aU._y = UU * gU[1] + uU * gU[5] + FU * gU[9], aU._z = UU * gU[2] + uU * gU[6] + FU * gU[10], aU._isDirty = !0, aU
      }
      static CatmullRom(UU, uU, FU, tU, aU) {
        const gU = aU * aU,
          pU = aU * gU,
          nU = .5 * (2 * uU._x + (-UU._x + FU._x) * aU + (2 * UU._x - 5 * uU._x + 4 * FU._x - tU._x) * gU + (-UU._x + 3 * uU._x - 3 * FU._x + tU._x) * pU),
          NU = .5 * (2 * uU._y + (-UU._y + FU._y) * aU + (2 * UU._y - 5 * uU._y + 4 * FU._y - tU._y) * gU + (-UU._y + 3 * uU._y - 3 * FU._y + tU._y) * pU),
          dU = .5 * (2 * uU._z + (-UU._z + FU._z) * aU + (2 * UU._z - 5 * uU._z + 4 * FU._z - tU._z) * gU + (-UU._z + 3 * uU._z - 3 * FU._z + tU._z) * pU);
        return new WU(nU, NU, dU)
      }
      static Clamp(UU, uU, FU) {
        const tU = new WU;
        return WU.ClampToRef(UU, uU, FU, tU), tU
      }
      static ClampToRef(UU, uU, FU, tU) {
        let aU = UU._x;
        aU = aU > FU._x ? FU._x : aU, aU = aU < uU._x ? uU._x : aU;
        let gU = UU._y;
        gU = gU > FU._y ? FU._y : gU, gU = gU < uU._y ? uU._y : gU;
        let pU = UU._z;
        return pU = pU > FU._z ? FU._z : pU, pU = pU < uU._z ? uU._z : pU, tU.lFU(aU, gU, pU), tU
      }
      static CheckExtends(UU, uU, FU) {
        uU.minimizeInPlace(UU), FU.maximizeInPlace(UU)
      }
      static Hermite(UU, uU, FU, tU, aU) {
        const gU = aU * aU,
          pU = aU * gU,
          nU = 2 * pU - 3 * gU + 1,
          NU = -2 * pU + 3 * gU,
          dU = pU - 2 * gU + aU,
          AU = pU - gU,
          oU = UU._x * nU + FU._x * NU + uU._x * dU + tU._x * AU,
          KU = UU._y * nU + FU._y * NU + uU._y * dU + tU._y * AU,
          xU = UU._z * nU + FU._z * NU + uU._z * dU + tU._z * AU;
        return new WU(oU, KU, xU)
      }
      static Hermite1stDerivative(UU, uU, FU, tU, aU) {
        const gU = new WU;
        return this.Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU), gU
      }
      static Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU) {
        const pU = aU * aU;
        return gU._x = 6 * (pU - aU) * UU._x + (3 * pU - 4 * aU + 1) * uU._x + 6 * (-pU + aU) * FU._x + (3 * pU - 2 * aU) * tU._x, gU._y = 6 * (pU - aU) * UU._y + (3 * pU - 4 * aU + 1) * uU._y + 6 * (-pU + aU) * FU._y + (3 * pU - 2 * aU) * tU._y, gU._z = 6 * (pU - aU) * UU._z + (3 * pU - 4 * aU + 1) * uU._z + 6 * (-pU + aU) * FU._z + (3 * pU - 2 * aU) * tU._z, gU._isDirty = !0, gU
      }
      static Lerp(UU, uU, FU) {
        const tU = new WU(0, 0, 0);
        return WU.LerpToRef(UU, uU, FU, tU), tU
      }
      static LerpToRef(UU, uU, FU, tU) {
        return tU._x = UU._x + (uU._x - UU._x) * FU, tU._y = UU._y + (uU._y - UU._y) * FU, tU._z = UU._z + (uU._z - UU._z) * FU, tU._isDirty = !0, tU
      }
      static Dot(UU, uU) {
        return UU._x * uU._x + UU._y * uU._y + UU._z * uU._z
      }
      dot(UU) {
        return this._x * UU._x + this._y * UU._y + this._z * UU._z
      }
      static Cross(UU, uU) {
        const FU = new WU;
        return WU.CrossToRef(UU, uU, FU), FU
      }
      static CrossToRef(UU, uU, FU) {
        const tU = UU._y * uU._z - UU._z * uU._y,
          aU = UU._z * uU._x - UU._x * uU._z,
          gU = UU._x * uU._y - UU._y * uU._x;
        return FU.lFU(tU, aU, gU), FU
      }
      static Normalize(UU) {
        const uU = WU.Zero();
        return WU.NormalizeToRef(UU, uU), uU
      }
      static NormalizeToRef(UU, uU) {
        return UU.normalizeToRef(uU), uU
      }
      static Project(UU, uU, FU, tU) {
        const aU = new WU;
        return WU.ProjectToRef(UU, uU, FU, tU, aU), aU
      }
      static ProjectToRef(UU, uU, FU, tU, aU) {
        const gU = tU.width,
          nU = tU.height,
          NU = tU.x,
          dU = tU.y,
          AU = eU.Matrix[1],
          oU = pU.e.LastCreatedEngine?.isNDCHalfZRange,
          KU = oU ? 1 : .5,
          xU = oU ? 0 : .5;
        LU.FromValuesToRef(gU / 2, 0, 0, 0, 0, -nU / 2, 0, 0, 0, 0, KU, 0, NU + gU / 2, nU / 2 + dU, xU, 1, AU);
        const bU = eU.Matrix[0];
        return uU.multiplyToRef(FU, bU), bU.multiplyToRef(AU, bU), WU.TransformCoordinatesToRef(UU, bU, aU), aU
      }
      static Reflect(UU, uU) {
        return this.ReflectToRef(UU, uU, new WU)
      }
      static ReflectToRef(UU, uU, FU) {
        const tU = bU.tL[0];
        return tU.XM(uU).scaleInPlace(2 * WU.Dot(UU, uU)), FU.XM(UU).ddU(tU)
      }
      static UnprojectFromTransform(UU, uU, FU, tU, aU) {
        return this.Unproject(UU, uU, FU, tU, aU, LU.IdentityReadOnly)
      }
      static Unproject(UU, uU, FU, tU, aU, gU) {
        const pU = new WU;
        return WU.UnprojectToRef(UU, uU, FU, tU, aU, gU, pU), pU
      }
      static UnprojectToRef(UU, uU, FU, tU, aU, gU, pU) {
        return WU.UnprojectFloatsToRef(UU._x, UU._y, UU._z, uU, FU, tU, aU, gU, pU), pU
      }
      static UnprojectFloatsToRef(UU, uU, FU, tU, aU, gU, nU, NU, dU) {
        const AU = eU.Matrix[0];
        gU.multiplyToRef(nU, AU), AU.multiplyToRef(NU, AU), AU.invert();
        const oU = eU.tL[0];
        return oU.x = UU / tU * 2 - 1, oU.y = -(uU / aU * 2 - 1), pU.e.LastCreatedEngine?.isNDCHalfZRange ? oU.z = FU : oU.z = 2 * FU - 1, WU.TransformCoordinatesToRef(oU, AU, dU), dU
      }
      static Minimize(UU, uU) {
        const FU = new WU;
        return FU.XM(UU), FU.minimizeInPlace(uU), FU
      }
      static Maximize(UU, uU) {
        const FU = new WU;
        return FU.XM(UU), FU.maximizeInPlace(uU), FU
      }
      static Distance(UU, uU) {
        return Math.sqrt(WU.DistanceSquared(UU, uU))
      }
      static DistanceSquared(UU, uU) {
        const FU = UU._x - uU._x,
          tU = UU._y - uU._y,
          aU = UU._z - uU._z;
        return FU * FU + tU * tU + aU * aU
      }
      static ProjectOnTriangleToRef(UU, uU, FU, aU, gU) {
        const pU = eU.tL[0],
          NU = eU.tL[1],
          dU = eU.tL[2],
          AU = eU.tL[3],
          oU = eU.tL[4];
        FU.subtractToRef(uU, pU), aU.subtractToRef(uU, NU), aU.subtractToRef(FU, dU);
        const KU = pU.length(),
          xU = NU.length(),
          LU = dU.length();
        if (KU < tU.d || xU < tU.d || LU < tU.d) return gU.XM(uU), WU.Distance(UU, uU);
        UU.subtractToRef(uU, oU), WU.CrossToRef(pU, NU, AU);
        const bU = AU.length();
        if (bU < tU.d) return gU.XM(uU), WU.Distance(UU, uU);
        AU.normalizeFromLength(bU);
        let qU = oU.length();
        if (qU < tU.d) return gU.XM(uU), 0;
        oU.normalizeFromLength(qU);
        const CU = WU.Dot(AU, oU),
          vU = eU.tL[5],
          iU = eU.tL[6];
        vU.XM(AU).scaleInPlace(-qU * CU), iU.XM(UU).addInPlace(vU);
        const sU = eU.tL[4],
          GU = eU.tL[5],
          PU = eU.tL[7],
          hU = eU.tL[8];
        sU.XM(pU).scaleInPlace(1 / KU), hU.XM(NU).scaleInPlace(1 / xU), sU.addInPlace(hU).scaleInPlace(-1), GU.XM(pU).scaleInPlace(-1 / KU), hU.XM(dU).scaleInPlace(1 / LU), GU.addInPlace(hU).scaleInPlace(-1), PU.XM(dU).scaleInPlace(-1 / LU), hU.XM(NU).scaleInPlace(-1 / xU), PU.addInPlace(hU).scaleInPlace(-1);
        const EU = eU.tL[9];
        let yU;
        EU.XM(iU).ddU(uU), WU.CrossToRef(sU, EU, hU), yU = WU.Dot(hU, AU);
        const cU = yU;
        EU.XM(iU).ddU(FU), WU.CrossToRef(GU, EU, hU), yU = WU.Dot(hU, AU);
        const zU = yU;
        EU.XM(iU).ddU(aU), WU.CrossToRef(PU, EU, hU), yU = WU.Dot(hU, AU);
        const JU = yU,
          SU = eU.tL[10];
        let ZU, jU;
        cU > 0 && zU < 0 ? (SU.XM(pU), ZU = uU, jU = FU) : zU > 0 && JU < 0 ? (SU.XM(dU), ZU = FU, jU = aU) : (SU.XM(NU).scaleInPlace(-1), ZU = aU, jU = uU);
        const QU = eU.tL[9],
          rU = eU.tL[4];
        ZU.subtractToRef(iU, hU), jU.subtractToRef(iU, QU), WU.CrossToRef(hU, QU, rU);
        if (!(WU.Dot(rU, AU) < 0)) return gU.XM(iU), Math.abs(qU * CU);
        const IU = eU.tL[5];
        WU.CrossToRef(SU, rU, IU), IU.normalize();
        const kU = eU.tL[9];
        kU.XM(ZU).ddU(iU);
        const BU = kU.length();
        if (BU < tU.d) return gU.XM(ZU), WU.Distance(UU, ZU);
        kU.normalizeFromLength(BU);
        const MU = WU.Dot(IU, kU),
          XU = eU.tL[7];
        XU.XM(iU).addInPlace(IU.scaleInPlace(BU * MU)), hU.XM(XU).ddU(ZU), qU = SU.length(), SU.normalizeFromLength(qU);
        let RU = WU.Dot(hU, SU) / Math.max(qU, tU.d);
        return RU = (0, nU.Clamp)(RU, 0, 1), XU.XM(ZU).addInPlace(SU.scaleInPlace(RU * qU)), gU.XM(XU), WU.Distance(UU, XU)
      }
      static Center(UU, uU) {
        return WU.CenterToRef(UU, uU, WU.Zero())
      }
      static CenterToRef(UU, uU, FU) {
        return FU.lFU((UU._x + uU._x) / 2, (UU._y + uU._y) / 2, (UU._z + uU._z) / 2)
      }
      static RotationFromAxis(UU, uU, FU) {
        const tU = new WU;
        return WU.RotationFromAxisToRef(UU, uU, FU, tU), tU
      }
      static RotationFromAxisToRef(UU, uU, FU, tU) {
        const aU = eU.Quaternion[0];
        return xU.RotationQuaternionFromAxisToRef(UU, uU, FU, aU), aU.toEulerAnglesToRef(tU), tU
      }
    }
    WU._V8PerformanceHack = new WU(.5, .5, .5), WU._UpReadOnly = WU.Up(), WU._DownReadOnly = WU.Down(), WU._LeftHandedForwardReadOnly = WU.Forward(!1), WU._RightHandedForwardReadOnly = WU.Forward(!0), WU._LeftHandedBackwardReadOnly = WU.Backward(!1), WU._RightHandedBackwardReadOnly = WU.Backward(!0), WU._RightReadOnly = WU.Right(), WU._LeftReadOnly = WU.Left(), WU._ZeroReadOnly = WU.Zero(), WU._OneReadOnly = WU.One();
    class KU {
      get x() {
        return this._x
      }
      set x(UU) {
        this._x = UU, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(UU) {
        this._y = UU, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(UU) {
        this._z = UU, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(UU) {
        this._w = UU, this._isDirty = !0
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = UU, this._y = uU, this._z = FU, this._w = tU
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let UU = AU(this._x);
        return UU = 397 * UU ^ AU(this._y), UU = 397 * UU ^ AU(this._z), UU = 397 * UU ^ AU(this._w), UU
      }
      opU() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(UU, uU) {
        return void 0 === uU && (uU = 0), UU[uU] = this._x, UU[uU + 1] = this._y, UU[uU + 2] = this._z, UU[uU + 3] = this._w, this
      }
      Ao(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return KU.FromArrayToRef(UU, uU, this), this
      }
      addInPlace(UU) {
        return this.x += UU._x, this.y += UU._y, this.z += UU._z, this.w += UU._w, this
      }
      addInPlaceFromFloats(UU, uU, FU, tU) {
        return this.x += UU, this.y += uU, this.z += FU, this.w += tU, this
      }
      add(UU) {
        return new KU(this._x + UU.x, this._y + UU.y, this._z + UU.z, this._w + UU.w)
      }
      addToRef(UU, uU) {
        return uU.x = this._x + UU.x, uU.y = this._y + UU.y, uU.z = this._z + UU.z, uU.w = this._w + UU.w, uU
      }
      ddU(UU) {
        return this.x -= UU.x, this.y -= UU.y, this.z -= UU.z, this.w -= UU.w, this
      }
      subtract(UU) {
        return new KU(this._x - UU.x, this._y - UU.y, this._z - UU.z, this._w - UU.w)
      }
      subtractToRef(UU, uU) {
        return uU.x = this._x - UU.x, uU.y = this._y - UU.y, uU.z = this._z - UU.z, uU.w = this._w - UU.w, uU
      }
      subtractFromFloats(UU, uU, FU, tU) {
        return new KU(this._x - UU, this._y - uU, this._z - FU, this._w - tU)
      }
      subtractFromFloatsToRef(UU, uU, FU, tU, aU) {
        return aU.x = this._x - UU, aU.y = this._y - uU, aU.z = this._z - FU, aU.w = this._w - tU, aU
      }
      Pe() {
        return new KU(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(UU) {
        return UU.x = -this._x, UU.y = -this._y, UU.z = -this._z, UU.w = -this._w, UU
      }
      scaleInPlace(UU) {
        return this.x *= UU, this.y *= UU, this.z *= UU, this.w *= UU, this
      }
      scale(UU) {
        return new KU(this._x * UU, this._y * UU, this._z * UU, this._w * UU)
      }
      scaleToRef(UU, uU) {
        return uU.x = this._x * UU, uU.y = this._y * UU, uU.z = this._z * UU, uU.w = this._w * UU, uU
      }
      scaleAndAddToRef(UU, uU) {
        return uU.x += this._x * UU, uU.y += this._y * UU, uU.z += this._z * UU, uU.w += this._w * UU, uU
      }
      equals(UU) {
        return UU && this._x === UU.x && this._y === UU.y && this._z === UU.z && this._w === UU.w
      }
      equalsWithEpsilon(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.d;
        return UU && (0, nU.WithinEpsilon)(this._x, UU.x, uU) && (0, nU.WithinEpsilon)(this._y, UU.y, uU) && (0, nU.WithinEpsilon)(this._z, UU.z, uU) && (0, nU.WithinEpsilon)(this._w, UU.w, uU)
      }
      XdU(UU, uU, FU, tU) {
        return this._x === UU && this._y === uU && this._z === FU && this._w === tU
      }
      multiplyInPlace(UU) {
        return this.x *= UU.x, this.y *= UU.y, this.z *= UU.z, this.w *= UU.w, this
      }
      multiply(UU) {
        return new KU(this._x * UU.x, this._y * UU.y, this._z * UU.z, this._w * UU.w)
      }
      multiplyToRef(UU, uU) {
        return uU.x = this._x * UU.x, uU.y = this._y * UU.y, uU.z = this._z * UU.z, uU.w = this._w * UU.w, uU
      }
      multiplyByFloats(UU, uU, FU, tU) {
        return new KU(this._x * UU, this._y * uU, this._z * FU, this._w * tU)
      }
      divide(UU) {
        return new KU(this._x / UU.x, this._y / UU.y, this._z / UU.z, this._w / UU.w)
      }
      divideToRef(UU, uU) {
        return uU.x = this._x / UU.x, uU.y = this._y / UU.y, uU.z = this._z / UU.z, uU.w = this._w / UU.w, uU
      }
      divideInPlace(UU) {
        return this.divideToRef(UU, this)
      }
      minimizeInPlace(UU) {
        return UU.x < this._x && (this.x = UU.x), UU.y < this._y && (this.y = UU.y), UU.z < this._z && (this.z = UU.z), UU.w < this._w && (this.w = UU.w), this
      }
      maximizeInPlace(UU) {
        return UU.x > this._x && (this.x = UU.x), UU.y > this._y && (this.y = UU.y), UU.z > this._z && (this.z = UU.z), UU.w > this._w && (this.w = UU.w), this
      }
      minimizeInPlaceFromFloats(UU, uU, FU, tU) {
        return this.x = Math.min(UU, this._x), this.y = Math.min(uU, this._y), this.z = Math.min(FU, this._z), this.w = Math.min(tU, this._w), this
      }
      maximizeInPlaceFromFloats(UU, uU, FU, tU) {
        return this.x = Math.max(UU, this._x), this.y = Math.max(uU, this._y), this.z = Math.max(FU, this._z), this.w = Math.max(tU, this._w), this
      }
      floorToRef(UU) {
        return UU.x = Math.floor(this._x), UU.y = Math.floor(this._y), UU.z = Math.floor(this._z), UU.w = Math.floor(this._w), UU
      }
      floor() {
        return new KU(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(UU) {
        return UU.x = this._x - Math.floor(this._x), UU.y = this._y - Math.floor(this._y), UU.z = this._z - Math.floor(this._z), UU.w = this._w - Math.floor(this._w), UU
      }
      fract() {
        return new KU(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(UU) {
        return 0 === UU || 1 === UU ? this : this.scaleInPlace(1 / UU)
      }
      normalizeToNew() {
        return this.normalizeToRef(new KU)
      }
      normalizeToRef(UU) {
        const uU = this.length();
        return 0 === uU || 1 === uU ? (UU.x = this._x, UU.y = this._y, UU.z = this._z, UU.w = this._w, UU) : this.scaleToRef(1 / uU, UU)
      }
      toVector3() {
        return new WU(this._x, this._y, this._z)
      }
      clone() {
        return new KU(this._x, this._y, this._z, this._w)
      }
      XM(UU) {
        return this.x = UU.x, this.y = UU.y, this.z = UU.z, this.w = UU.w, this
      }
      lFU(UU, uU, FU, tU) {
        return this.x = UU, this.y = uU, this.z = FU, this.w = tU, this
      }
      set(UU, uU, FU, tU) {
        return this.lFU(UU, uU, FU, tU)
      }
      xFU(UU) {
        return this.x = this.y = this.z = this.w = UU, this
      }
      dot(UU) {
        return this._x * UU.x + this._y * UU.y + this._z * UU.z + this._w * UU.w
      }
      static FromArray(UU, uU) {
        return uU || (uU = 0), new KU(UU[uU], UU[uU + 1], UU[uU + 2], UU[uU + 3])
      }
      static FromArrayToRef(UU, uU, FU) {
        return FU.x = UU[uU], FU.y = UU[uU + 1], FU.z = UU[uU + 2], FU.w = UU[uU + 3], FU
      }
      static FromFloatArrayToRef(UU, uU, FU) {
        return KU.FromArrayToRef(UU, uU, FU), FU
      }
      static FromFloatsToRef(UU, uU, FU, tU, aU) {
        return aU.x = UU, aU.y = uU, aU.z = FU, aU.w = tU, aU
      }
      static Zero() {
        return new KU(0, 0, 0, 0)
      }
      static One() {
        return new KU(1, 1, 1, 1)
      }
      static Random() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new KU((0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU))
      }
      static RandomToRef() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        return FU.x = (0, nU.RandomRange)(UU, uU), FU.y = (0, nU.RandomRange)(UU, uU), FU.z = (0, nU.RandomRange)(UU, uU), FU.w = (0, nU.RandomRange)(UU, uU), FU
      }
      static Clamp(UU, uU, FU) {
        return KU.ClampToRef(UU, uU, FU, new KU)
      }
      static ClampToRef(UU, uU, FU, tU) {
        return tU.x = (0, nU.Clamp)(UU.x, uU.x, FU.x), tU.y = (0, nU.Clamp)(UU.y, uU.y, FU.y), tU.z = (0, nU.Clamp)(UU.z, uU.z, FU.z), tU.w = (0, nU.Clamp)(UU.w, uU.w, FU.w), tU
      }
      static CheckExtends(UU, uU, FU) {
        uU.minimizeInPlace(UU), FU.maximizeInPlace(UU)
      }
      static get ZeroReadOnly() {
        return KU._ZeroReadOnly
      }
      static Normalize(UU) {
        return KU.NormalizeToRef(UU, new KU)
      }
      static NormalizeToRef(UU, uU) {
        return UU.normalizeToRef(uU), uU
      }
      static Minimize(UU, uU) {
        const FU = new KU;
        return FU.XM(UU), FU.minimizeInPlace(uU), FU
      }
      static Maximize(UU, uU) {
        const FU = new KU;
        return FU.XM(UU), FU.maximizeInPlace(uU), FU
      }
      static Distance(UU, uU) {
        return Math.sqrt(KU.DistanceSquared(UU, uU))
      }
      static DistanceSquared(UU, uU) {
        const FU = UU.x - uU.x,
          tU = UU.y - uU.y,
          aU = UU.z - uU.z,
          gU = UU.w - uU.w;
        return FU * FU + tU * tU + aU * aU + gU * gU
      }
      static Center(UU, uU) {
        return KU.CenterToRef(UU, uU, new KU)
      }
      static CenterToRef(UU, uU, FU) {
        return FU.x = (UU.x + uU.x) / 2, FU.y = (UU.y + uU.y) / 2, FU.z = (UU.z + uU.z) / 2, FU.w = (UU.w + uU.w) / 2, FU
      }
      static TransformCoordinates(UU, uU) {
        return KU.TransformCoordinatesToRef(UU, uU, new KU)
      }
      static TransformCoordinatesToRef(UU, uU, FU) {
        return KU.TransformCoordinatesFromFloatsToRef(UU._x, UU._y, UU._z, uU, FU), FU
      }
      static TransformCoordinatesFromFloatsToRef(UU, uU, FU, tU, aU) {
        const gU = tU.m,
          pU = UU * gU[0] + uU * gU[4] + FU * gU[8] + gU[12],
          nU = UU * gU[1] + uU * gU[5] + FU * gU[9] + gU[13],
          NU = UU * gU[2] + uU * gU[6] + FU * gU[10] + gU[14],
          dU = UU * gU[3] + uU * gU[7] + FU * gU[11] + gU[15];
        return aU.x = pU, aU.y = nU, aU.z = NU, aU.w = dU, aU
      }
      static TransformNormal(UU, uU) {
        return KU.TransformNormalToRef(UU, uU, new KU)
      }
      static TransformNormalToRef(UU, uU, FU) {
        const tU = uU.m,
          aU = UU.x * tU[0] + UU.y * tU[4] + UU.z * tU[8],
          gU = UU.x * tU[1] + UU.y * tU[5] + UU.z * tU[9],
          pU = UU.x * tU[2] + UU.y * tU[6] + UU.z * tU[10];
        return FU.x = aU, FU.y = gU, FU.z = pU, FU.w = UU.w, FU
      }
      static TransformNormalFromFloatsToRef(UU, uU, FU, tU, aU, gU) {
        const pU = aU.m;
        return gU.x = UU * pU[0] + uU * pU[4] + FU * pU[8], gU.y = UU * pU[1] + uU * pU[5] + FU * pU[9], gU.z = UU * pU[2] + uU * pU[6] + FU * pU[10], gU.w = tU, gU
      }
      static FromVector3(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new KU(UU._x, UU._y, UU._z, uU)
      }
      static Dot(UU, uU) {
        return UU.x * uU.x + UU.y * uU.y + UU.z * uU.z + UU.w * uU.w
      }
    }
    KU._V8PerformanceHack = new KU(.5, .5, .5, .5), KU._ZeroReadOnly = KU.Zero();
    class xU {
      get x() {
        return this._x
      }
      set x(UU) {
        this._x = UU, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(UU) {
        this._y = UU, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(UU) {
        this._z = UU, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(UU) {
        this._w = UU, this._isDirty = !0
      }
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = UU, this._y = uU, this._z = FU, this._w = tU
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let UU = AU(this._x);
        return UU = 397 * UU ^ AU(this._y), UU = 397 * UU ^ AU(this._z), UU = 397 * UU ^ AU(this._w), UU
      }
      opU() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return UU[uU] = this._x, UU[uU + 1] = this._y, UU[uU + 2] = this._z, UU[uU + 3] = this._w, this
      }
      Ao(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xU.FromArrayToRef(UU, uU, this)
      }
      equals(UU) {
        return UU && this._x === UU._x && this._y === UU._y && this._z === UU._z && this._w === UU._w
      }
      equalsWithEpsilon(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.d;
        return UU && (0, nU.WithinEpsilon)(this._x, UU._x, uU) && (0, nU.WithinEpsilon)(this._y, UU._y, uU) && (0, nU.WithinEpsilon)(this._z, UU._z, uU) && (0, nU.WithinEpsilon)(this._w, UU._w, uU)
      }
      isApprox(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.d;
        return UU && ((0, nU.WithinEpsilon)(this._x, UU._x, uU) && (0, nU.WithinEpsilon)(this._y, UU._y, uU) && (0, nU.WithinEpsilon)(this._z, UU._z, uU) && (0, nU.WithinEpsilon)(this._w, UU._w, uU) || (0, nU.WithinEpsilon)(this._x, -UU._x, uU) && (0, nU.WithinEpsilon)(this._y, -UU._y, uU) && (0, nU.WithinEpsilon)(this._z, -UU._z, uU) && (0, nU.WithinEpsilon)(this._w, -UU._w, uU))
      }
      clone() {
        return new xU(this._x, this._y, this._z, this._w)
      }
      XM(UU) {
        return this._x = UU._x, this._y = UU._y, this._z = UU._z, this._w = UU._w, this._isDirty = !0, this
      }
      lFU(UU, uU, FU, tU) {
        return this._x = UU, this._y = uU, this._z = FU, this._w = tU, this._isDirty = !0, this
      }
      set(UU, uU, FU, tU) {
        return this.lFU(UU, uU, FU, tU)
      }
      xFU(UU) {
        return this.lFU(UU, UU, UU, UU)
      }
      add(UU) {
        return new xU(this._x + UU._x, this._y + UU._y, this._z + UU._z, this._w + UU._w)
      }
      addInPlace(UU) {
        return this._x += UU._x, this._y += UU._y, this._z += UU._z, this._w += UU._w, this._isDirty = !0, this
      }
      addToRef(UU, uU) {
        return uU._x = this._x + UU._x, uU._y = this._y + UU._y, uU._z = this._z + UU._z, uU._w = this._w + UU._w, uU._isDirty = !0, uU
      }
      addInPlaceFromFloats(UU, uU, FU, tU) {
        return this._x += UU, this._y += uU, this._z += FU, this._w += tU, this._isDirty = !0, this
      }
      subtractToRef(UU, uU) {
        return uU._x = this._x - UU._x, uU._y = this._y - UU._y, uU._z = this._z - UU._z, uU._w = this._w - UU._w, uU._isDirty = !0, uU
      }
      subtractFromFloats(UU, uU, FU, tU) {
        return this.subtractFromFloatsToRef(UU, uU, FU, tU, new xU)
      }
      subtractFromFloatsToRef(UU, uU, FU, tU, aU) {
        return aU._x = this._x - UU, aU._y = this._y - uU, aU._z = this._z - FU, aU._w = this._w - tU, aU._isDirty = !0, aU
      }
      subtract(UU) {
        return new xU(this._x - UU._x, this._y - UU._y, this._z - UU._z, this._w - UU._w)
      }
      ddU(UU) {
        return this._x -= UU._x, this._y -= UU._y, this._z -= UU._z, this._w -= UU._w, this._isDirty = !0, this
      }
      scale(UU) {
        return new xU(this._x * UU, this._y * UU, this._z * UU, this._w * UU)
      }
      scaleToRef(UU, uU) {
        return uU._x = this._x * UU, uU._y = this._y * UU, uU._z = this._z * UU, uU._w = this._w * UU, uU._isDirty = !0, uU
      }
      scaleInPlace(UU) {
        return this._x *= UU, this._y *= UU, this._z *= UU, this._w *= UU, this._isDirty = !0, this
      }
      scaleAndAddToRef(UU, uU) {
        return uU._x += this._x * UU, uU._y += this._y * UU, uU._z += this._z * UU, uU._w += this._w * UU, uU._isDirty = !0, uU
      }
      multiply(UU) {
        const uU = new xU(0, 0, 0, 1);
        return this.multiplyToRef(UU, uU), uU
      }
      multiplyToRef(UU, uU) {
        const FU = this._x * UU._w + this._y * UU._z - this._z * UU._y + this._w * UU._x,
          tU = -this._x * UU._z + this._y * UU._w + this._z * UU._x + this._w * UU._y,
          aU = this._x * UU._y - this._y * UU._x + this._z * UU._w + this._w * UU._z,
          gU = -this._x * UU._x - this._y * UU._y - this._z * UU._z + this._w * UU._w;
        return uU.lFU(FU, tU, aU, gU), uU
      }
      multiplyInPlace(UU) {
        return this.multiplyToRef(UU, this)
      }
      multiplyByFloats(UU, uU, FU, tU) {
        return this._x *= UU, this._y *= uU, this._z *= FU, this._w *= tU, this._isDirty = !0, this
      }
      divide(UU) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(UU, uU) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(UU) {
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
      Pe() {
        return this.negateToRef(new xU)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(UU) {
        return UU._x = -this._x, UU._y = -this._y, UU._z = -this._z, UU._w = -this._w, UU._isDirty = !0, UU
      }
      XdU(UU, uU, FU, tU) {
        return this._x === UU && this._y === uU && this._z === FU && this._w === tU
      }
      floorToRef(UU) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(UU) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(UU) {
        return UU.lFU(-this._x, -this._y, -this._z, this._w), UU
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new xU(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const UU = this.conjugate(),
          uU = this.lengthSquared();
        return 0 == uU || 1 == uU || UU.scaleInPlace(1 / uU), UU
      }
      invertInPlace() {
        this.conjugateInPlace();
        const UU = this.lengthSquared();
        return 0 == UU || 1 == UU || this.scaleInPlace(1 / UU), this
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
      normalizeFromLength(UU) {
        return 0 === UU || 1 === UU ? this : this.scaleInPlace(1 / UU)
      }
      normalizeToNew() {
        const UU = new xU(0, 0, 0, 1);
        return this.normalizeToRef(UU), UU
      }
      normalizeToRef(UU) {
        const uU = this.length();
        return 0 === uU || 1 === uU ? UU.lFU(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / uU, UU)
      }
      toEulerAngles() {
        const UU = WU.Zero();
        return this.toEulerAnglesToRef(UU), UU
      }
      toEulerAnglesToRef(UU) {
        const uU = this._z,
          FU = this._x,
          tU = this._y,
          aU = this._w,
          gU = tU * uU - FU * aU,
          pU = .4999999;
        if (gU < -pU) UU._y = 2 * Math.atan2(tU, aU), UU._x = Math.PI / 2, UU._z = 0, UU._isDirty = !0;
        else if (gU > pU) UU._y = 2 * Math.atan2(tU, aU), UU._x = -Math.PI / 2, UU._z = 0, UU._isDirty = !0;
        else {
          const pU = aU * aU,
            nU = uU * uU,
            NU = FU * FU,
            dU = tU * tU;
          UU._z = Math.atan2(2 * (FU * tU + uU * aU), -nU - NU + dU + pU), UU._x = Math.asin(-2 * gU), UU._y = Math.atan2(2 * (uU * FU + tU * aU), nU - NU - dU + pU), UU._isDirty = !0
        }
        return UU
      }
      toAlphaBetaGammaToRef(UU) {
        const uU = this._z,
          FU = this._x,
          tU = this._y,
          aU = this._w,
          gU = Math.sqrt(FU * FU + tU * tU),
          pU = Math.sqrt(uU * uU + aU * aU),
          nU = 2 * Math.atan2(gU, pU),
          NU = 2 * Math.atan2(uU, aU),
          dU = 2 * Math.atan2(tU, FU),
          AU = (NU + dU) / 2,
          oU = (NU - dU) / 2;
        return UU.set(oU, nU, AU), UU
      }
      toRotationMatrix(UU) {
        return LU.FromQuaternionToRef(this, UU), UU
      }
      fromRotationMatrix(UU) {
        return xU.FromRotationMatrixToRef(UU, this), this
      }
      dot(UU) {
        return this._x * UU._x + this._y * UU._y + this._z * UU._z + this._w * UU._w
      }
      toAxisAngle() {
        const UU = WU.Zero();
        return {
          axis: UU,
          angle: this.toAxisAngleToRef(UU)
        }
      }
      toAxisAngleToRef(UU) {
        let uU;
        const FU = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          tU = this._w;
        return FU > 0 ? (uU = 2 * Math.atan2(FU, tU), UU.set(this._x / FU, this._y / FU, this._z / FU)) : (uU = 0, UU.set(1, 0, 0)), uU
      }
      static FromRotationMatrix(UU) {
        const uU = new xU;
        return xU.FromRotationMatrixToRef(UU, uU), uU
      }
      static FromRotationMatrixToRef(UU, uU) {
        const FU = UU.m,
          tU = FU[0],
          aU = FU[4],
          gU = FU[8],
          pU = FU[1],
          nU = FU[5],
          NU = FU[9],
          dU = FU[2],
          AU = FU[6],
          oU = FU[10],
          WU = tU + nU + oU;
        let KU;
        return WU > 0 ? (KU = .5 / Math.sqrt(WU + 1), uU._w = .25 / KU, uU._x = (AU - NU) * KU, uU._y = (gU - dU) * KU, uU._z = (pU - aU) * KU, uU._isDirty = !0) : tU > nU && tU > oU ? (KU = 2 * Math.sqrt(1 + tU - nU - oU), uU._w = (AU - NU) / KU, uU._x = .25 * KU, uU._y = (aU + pU) / KU, uU._z = (gU + dU) / KU, uU._isDirty = !0) : nU > oU ? (KU = 2 * Math.sqrt(1 + nU - tU - oU), uU._w = (gU - dU) / KU, uU._x = (aU + pU) / KU, uU._y = .25 * KU, uU._z = (NU + AU) / KU, uU._isDirty = !0) : (KU = 2 * Math.sqrt(1 + oU - tU - nU), uU._w = (pU - aU) / KU, uU._x = (gU + dU) / KU, uU._y = (NU + AU) / KU, uU._z = .25 * KU, uU._isDirty = !0), uU
      }
      static Dot(UU, uU) {
        return UU._x * uU._x + UU._y * uU._y + UU._z * uU._z + UU._w * uU._w
      }
      static AreClose(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const tU = xU.Dot(UU, uU);
        return 1 - tU * tU <= FU
      }
      static SmoothToRef(UU, uU, FU, tU, aU) {
        let gU = 0 === tU ? 1 : FU / tU;
        return gU = (0, nU.Clamp)(gU, 0, 1), xU.SlerpToRef(UU, uU, gU, aU), aU
      }
      static Zero() {
        return new xU(0, 0, 0, 0)
      }
      static Inverse(UU) {
        return new xU(-UU._x, -UU._y, -UU._z, UU._w)
      }
      static InverseToRef(UU, uU) {
        return uU.set(-UU._x, -UU._y, -UU._z, UU._w), uU
      }
      static Identity() {
        return new xU(0, 0, 0, 1)
      }
      static IsIdentity(UU) {
        return UU && 0 === UU._x && 0 === UU._y && 0 === UU._z && 1 === UU._w
      }
      static RotationAxis(UU, uU) {
        return xU.RotationAxisToRef(UU, uU, new xU)
      }
      static RotationAxisToRef(UU, uU, FU) {
        FU._w = Math.cos(uU / 2);
        const tU = Math.sin(uU / 2) / UU.length();
        return FU._x = UU._x * tU, FU._y = UU._y * tU, FU._z = UU._z * tU, FU._isDirty = !0, FU
      }
      static FromArray(UU, uU) {
        return uU || (uU = 0), new xU(UU[uU], UU[uU + 1], UU[uU + 2], UU[uU + 3])
      }
      static FromArrayToRef(UU, uU, FU) {
        return FU._x = UU[uU], FU._y = UU[uU + 1], FU._z = UU[uU + 2], FU._w = UU[uU + 3], FU._isDirty = !0, FU
      }
      static FromFloatsToRef(UU, uU, FU, tU, aU) {
        return aU.lFU(UU, uU, FU, tU), aU
      }
      static FromEulerAngles(UU, uU, FU) {
        const tU = new xU;
        return xU.RotationYawPitchRollToRef(uU, UU, FU, tU), tU
      }
      static FromEulerAnglesToRef(UU, uU, FU, tU) {
        return xU.RotationYawPitchRollToRef(uU, UU, FU, tU), tU
      }
      static FromEulerVector(UU) {
        const uU = new xU;
        return xU.RotationYawPitchRollToRef(UU._y, UU._x, UU._z, uU), uU
      }
      static FromEulerVectorToRef(UU, uU) {
        return xU.RotationYawPitchRollToRef(UU._y, UU._x, UU._z, uU), uU
      }
      static FromUnitVectorsToRef(UU, uU, FU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tU.d;
        const gU = WU.Dot(UU, uU) + 1;
        return gU < aU ? Math.abs(UU.x) > Math.abs(UU.z) ? FU.set(-UU.y, UU.x, 0, 0) : FU.set(0, -UU.z, UU.y, 0) : (WU.CrossToRef(UU, uU, bU.tL[0]), FU.set(bU.tL[0].x, bU.tL[0].y, bU.tL[0].z, gU)), FU.normalize()
      }
      static RotationYawPitchRoll(UU, uU, FU) {
        const tU = new xU;
        return xU.RotationYawPitchRollToRef(UU, uU, FU, tU), tU
      }
      static RotationYawPitchRollToRef(UU, uU, FU, tU) {
        const aU = .5 * FU,
          gU = .5 * uU,
          pU = .5 * UU,
          nU = Math.sin(aU),
          NU = Math.cos(aU),
          dU = Math.sin(gU),
          AU = Math.cos(gU),
          oU = Math.sin(pU),
          WU = Math.cos(pU);
        return tU._x = WU * dU * NU + oU * AU * nU, tU._y = oU * AU * NU - WU * dU * nU, tU._z = WU * AU * nU - oU * dU * NU, tU._w = WU * AU * NU + oU * dU * nU, tU._isDirty = !0, tU
      }
      static RotationAlphaBetaGamma(UU, uU, FU) {
        const tU = new xU;
        return xU.RotationAlphaBetaGammaToRef(UU, uU, FU, tU), tU
      }
      static RotationAlphaBetaGammaToRef(UU, uU, FU, tU) {
        const aU = .5 * (FU + UU),
          gU = .5 * (FU - UU),
          pU = .5 * uU;
        return tU._x = Math.cos(gU) * Math.sin(pU), tU._y = Math.sin(gU) * Math.sin(pU), tU._z = Math.sin(aU) * Math.cos(pU), tU._w = Math.cos(aU) * Math.cos(pU), tU._isDirty = !0, tU
      }
      static RotationQuaternionFromAxis(UU, uU, FU) {
        const tU = new xU(0, 0, 0, 0);
        return xU.RotationQuaternionFromAxisToRef(UU, uU, FU, tU), tU
      }
      static RotationQuaternionFromAxisToRef(UU, uU, FU, tU) {
        const aU = eU.Matrix[0];
        return UU = UU.normalizeToRef(eU.tL[0]), uU = uU.normalizeToRef(eU.tL[1]), FU = FU.normalizeToRef(eU.tL[2]), LU.FromXYZAxesToRef(UU, uU, FU, aU), xU.FromRotationMatrixToRef(aU, tU), tU
      }
      static FromLookDirectionLH(UU, uU) {
        const FU = new xU;
        return xU.FromLookDirectionLHToRef(UU, uU, FU), FU
      }
      static FromLookDirectionLHToRef(UU, uU, FU) {
        const tU = eU.Matrix[0];
        return LU.LookDirectionLHToRef(UU, uU, tU), xU.FromRotationMatrixToRef(tU, FU), FU
      }
      static FromLookDirectionRH(UU, uU) {
        const FU = new xU;
        return xU.FromLookDirectionRHToRef(UU, uU, FU), FU
      }
      static FromLookDirectionRHToRef(UU, uU, FU) {
        const tU = eU.Matrix[0];
        return LU.LookDirectionRHToRef(UU, uU, tU), xU.FromRotationMatrixToRef(tU, FU)
      }
      static Slerp(UU, uU, FU) {
        const tU = xU.Identity();
        return xU.SlerpToRef(UU, uU, FU, tU), tU
      }
      static SlerpToRef(UU, uU, FU, tU) {
        let aU, gU, pU = UU._x * uU._x + UU._y * uU._y + UU._z * uU._z + UU._w * uU._w,
          nU = !1;
        if (pU < 0 && (nU = !0, pU = -pU), pU > .999999) gU = 1 - FU, aU = nU ? -FU : FU;
        else {
          const UU = Math.acos(pU),
            uU = 1 / Math.sin(UU);
          gU = Math.sin((1 - FU) * UU) * uU, aU = nU ? -Math.sin(FU * UU) * uU : Math.sin(FU * UU) * uU
        }
        return tU._x = gU * UU._x + aU * uU._x, tU._y = gU * UU._y + aU * uU._y, tU._z = gU * UU._z + aU * uU._z, tU._w = gU * UU._w + aU * uU._w, tU._isDirty = !0, tU
      }
      static Hermite(UU, uU, FU, tU, aU) {
        const gU = aU * aU,
          pU = aU * gU,
          nU = 2 * pU - 3 * gU + 1,
          NU = -2 * pU + 3 * gU,
          dU = pU - 2 * gU + aU,
          AU = pU - gU,
          oU = UU._x * nU + FU._x * NU + uU._x * dU + tU._x * AU,
          WU = UU._y * nU + FU._y * NU + uU._y * dU + tU._y * AU,
          KU = UU._z * nU + FU._z * NU + uU._z * dU + tU._z * AU,
          LU = UU._w * nU + FU._w * NU + uU._w * dU + tU._w * AU;
        return new xU(oU, WU, KU, LU)
      }
      static Hermite1stDerivative(UU, uU, FU, tU, aU) {
        const gU = new xU;
        return this.Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU), gU
      }
      static Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU) {
        const pU = aU * aU;
        return gU._x = 6 * (pU - aU) * UU._x + (3 * pU - 4 * aU + 1) * uU._x + 6 * (-pU + aU) * FU._x + (3 * pU - 2 * aU) * tU._x, gU._y = 6 * (pU - aU) * UU._y + (3 * pU - 4 * aU + 1) * uU._y + 6 * (-pU + aU) * FU._y + (3 * pU - 2 * aU) * tU._y, gU._z = 6 * (pU - aU) * UU._z + (3 * pU - 4 * aU + 1) * uU._z + 6 * (-pU + aU) * FU._z + (3 * pU - 2 * aU) * tU._z, gU._w = 6 * (pU - aU) * UU._w + (3 * pU - 4 * aU + 1) * uU._w + 6 * (-pU + aU) * FU._w + (3 * pU - 2 * aU) * tU._w, gU._isDirty = !0, gU
      }
      static Normalize(UU) {
        const uU = xU.Zero();
        return xU.NormalizeToRef(UU, uU), uU
      }
      static NormalizeToRef(UU, uU) {
        return UU.normalizeToRef(uU), uU
      }
      static Clamp(UU, uU, FU) {
        const tU = new xU;
        return xU.ClampToRef(UU, uU, FU, tU), tU
      }
      static ClampToRef(UU, uU, FU, tU) {
        return tU.lFU((0, nU.Clamp)(UU.x, uU.x, FU.x), (0, nU.Clamp)(UU.y, uU.y, FU.y), (0, nU.Clamp)(UU.z, uU.z, FU.z), (0, nU.Clamp)(UU.w, uU.w, FU.w))
      }
      static Random() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new xU((0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU))
      }
      static RandomToRef() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).lFU((0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU), (0, nU.RandomRange)(UU, uU))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(UU, uU) {
        return Math.sqrt(xU.DistanceSquared(UU, uU))
      }
      static DistanceSquared(UU, uU) {
        const FU = UU.x - uU.x,
          tU = UU.y - uU.y,
          aU = UU.z - uU.z,
          gU = UU.w - uU.w;
        return FU * FU + tU * tU + aU * aU + gU * gU
      }
      static Center(UU, uU) {
        return xU.CenterToRef(UU, uU, xU.Zero())
      }
      static CenterToRef(UU, uU, FU) {
        return FU.lFU((UU.x + uU.x) / 2, (UU.y + uU.y) / 2, (UU.z + uU.z) / 2, (UU.w + uU.w) / 2)
      }
    }
    xU._V8PerformanceHack = new xU(.5, .5, .5, .5);
    class LU {
      static get Use64Bits() {
        return gU.e.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = NU.i._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = UU, this._isIdentity3x2 = UU || FU, this._isIdentityDirty = !this._isIdentity && uU, this._isIdentity3x2Dirty = !this._isIdentity3x2 && tU
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, gU.e.MatrixTrackPrecisionChange && gU.e.MatrixTrackedMatrices.push(this), this._m = new gU.e.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const UU = this._m;
          this._isIdentity = 1 === UU[0] && 0 === UU[1] && 0 === UU[2] && 0 === UU[3] && 0 === UU[4] && 1 === UU[5] && 0 === UU[6] && 0 === UU[7] && 0 === UU[8] && 0 === UU[9] && 1 === UU[10] && 0 === UU[11] && 0 === UU[12] && 0 === UU[13] && 0 === UU[14] && 1 === UU[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const UU = this._m,
          uU = UU[0],
          FU = UU[1],
          tU = UU[2],
          aU = UU[3],
          gU = UU[4],
          pU = UU[5],
          nU = UU[6],
          NU = UU[7],
          dU = UU[8],
          AU = UU[9],
          oU = UU[10],
          WU = UU[11],
          KU = UU[12],
          xU = UU[13],
          LU = UU[14],
          eU = UU[15],
          bU = oU * eU - LU * WU,
          qU = AU * eU - xU * WU,
          CU = AU * LU - xU * oU,
          vU = dU * eU - KU * WU,
          iU = dU * LU - oU * KU,
          sU = dU * xU - KU * AU;
        return uU * +(pU * bU - nU * qU + NU * CU) + FU * -(gU * bU - nU * vU + NU * iU) + tU * +(gU * qU - pU * vU + NU * sU) + aU * -(gU * CU - pU * iU + nU * sU)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!UU) return this._m;
        const FU = this._m;
        for (let tU = 0; tU < 16; tU++) UU[uU + tU] = FU[tU];
        return this
      }
      opU() {
        return this._m
      }
      Ao(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return LU.FromArrayToRef(UU, uU, this)
      }
      lFU() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return LU.FromArrayToRef(uU, 0, this)
      }
      set() {
        const UU = this._m;
        for (let uU = 0; uU < 16; uU++) UU[uU] = uU < 0 || arguments.length <= uU ? void 0 : arguments[uU];
        return this.markAsUpdated(), this
      }
      xFU(UU) {
        const uU = this._m;
        for (let FU = 0; FU < 16; FU++) uU[FU] = UU;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return LU.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(UU) {
        const uU = new LU;
        return this.addToRef(UU, uU), uU
      }
      addToRef(UU, uU) {
        const FU = this._m,
          tU = uU._m,
          aU = UU.m;
        for (let gU = 0; gU < 16; gU++) tU[gU] = FU[gU] + aU[gU];
        return uU.markAsUpdated(), uU
      }
      addToSelf(UU) {
        const uU = this._m,
          FU = UU.m;
        return uU[0] += FU[0], uU[1] += FU[1], uU[2] += FU[2], uU[3] += FU[3], uU[4] += FU[4], uU[5] += FU[5], uU[6] += FU[6], uU[7] += FU[7], uU[8] += FU[8], uU[9] += FU[9], uU[10] += FU[10], uU[11] += FU[11], uU[12] += FU[12], uU[13] += FU[13], uU[14] += FU[14], uU[15] += FU[15], this.markAsUpdated(), this
      }
      addInPlace(UU) {
        const uU = this._m,
          FU = UU.m;
        for (let tU = 0; tU < 16; tU++) uU[tU] += FU[tU];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const UU = this._m;
        for (let uU = 0; uU < 16; uU++) UU[uU] += uU < 0 || arguments.length <= uU ? void 0 : arguments[uU];
        return this.markAsUpdated(), this
      }
      subtract(UU) {
        const uU = this._m,
          FU = UU.m;
        for (let tU = 0; tU < 16; tU++) uU[tU] -= FU[tU];
        return this.markAsUpdated(), this
      }
      subtractToRef(UU, uU) {
        const FU = this._m,
          tU = UU.m,
          aU = uU._m;
        for (let gU = 0; gU < 16; gU++) aU[gU] = FU[gU] - tU[gU];
        return uU.markAsUpdated(), uU
      }
      ddU(UU) {
        const uU = this._m,
          FU = UU.m;
        for (let tU = 0; tU < 16; tU++) uU[tU] -= FU[tU];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return this.subtractFromFloatsToRef(...uU, new LU)
      }
      subtractFromFloatsToRef() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        const tU = uU.pop(),
          aU = this._m,
          gU = tU._m,
          pU = uU;
        for (let nU = 0; nU < 16; nU++) gU[nU] = aU[nU] - pU[nU];
        return tU.markAsUpdated(), tU
      }
      invertToRef(UU) {
        return !0 === this._isIdentity ? (LU.IdentityToRef(UU), UU) : ((0, NU.d)(this, UU.opU()) ? UU.markAsUpdated() : UU.XM(this), UU)
      }
      addAtIndex(UU, uU) {
        return this._m[UU] += uU, this.markAsUpdated(), this
      }
      multiplyAtIndex(UU, uU) {
        return this._m[UU] *= uU, this.markAsUpdated(), this
      }
      setTranslationFromFloats(UU, uU, FU) {
        return this._m[12] = UU, this._m[13] = uU, this._m[14] = FU, this.markAsUpdated(), this
      }
      addTranslationFromFloats(UU, uU, FU) {
        return this._m[12] += UU, this._m[13] += uU, this._m[14] += FU, this.markAsUpdated(), this
      }
      setTranslation(UU) {
        return this.setTranslationFromFloats(UU._x, UU._y, UU._z)
      }
      getTranslation() {
        return new WU(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(UU) {
        return UU.x = this._m[12], UU.y = this._m[13], UU.z = this._m[14], UU
      }
      removeRotationAndScaling() {
        const UU = this.m;
        return LU.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, UU[12], UU[13], UU[14], UU[15], this), this._updateIdentityStatus(0 === UU[12] && 0 === UU[13] && 0 === UU[14] && 1 === UU[15]), this
      }
      XM(UU) {
        UU.copyToArray(this._m);
        const uU = UU;
        return this.updateFlag = uU.updateFlag, this._updateIdentityStatus(uU._isIdentity, uU._isIdentityDirty, uU._isIdentity3x2, uU._isIdentity3x2Dirty), this
      }
      copyToArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, NU.c)(this, UU, uU), this
      }
      multiply(UU) {
        const uU = new LU;
        return this.multiplyToRef(UU, uU), uU
      }
      multiplyInPlace(UU) {
        const uU = this._m,
          FU = UU.m;
        for (let tU = 0; tU < 16; tU++) uU[tU] *= FU[tU];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const UU = this._m;
        for (let uU = 0; uU < 16; uU++) UU[uU] *= uU < 0 || arguments.length <= uU ? void 0 : arguments[uU];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        const tU = uU.pop(),
          aU = this._m,
          gU = tU._m,
          pU = uU;
        for (let nU = 0; nU < 16; nU++) gU[nU] = aU[nU] * pU[nU];
        return tU.markAsUpdated(), tU
      }
      multiplyToRef(UU, uU) {
        return this._isIdentity ? (uU.XM(UU), uU) : UU._isIdentity ? (uU.XM(this), uU) : (this.multiplyToArray(UU, uU._m, 0), uU.markAsUpdated(), uU)
      }
      multiplyToArray(UU, uU, FU) {
        return (0, NU.k)(this, UU, uU, FU), this
      }
      divide(UU) {
        return this.divideToRef(UU, new LU)
      }
      divideToRef(UU, uU) {
        const FU = this._m,
          tU = UU.m,
          aU = uU._m;
        for (let gU = 0; gU < 16; gU++) aU[gU] = FU[gU] / tU[gU];
        return uU.markAsUpdated(), uU
      }
      divideInPlace(UU) {
        const uU = this._m,
          FU = UU.m;
        for (let tU = 0; tU < 16; tU++) uU[tU] /= FU[tU];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(UU) {
        const uU = this._m,
          FU = UU.m;
        for (let tU = 0; tU < 16; tU++) uU[tU] = Math.min(uU[tU], FU[tU]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const UU = this._m;
        for (let uU = 0; uU < 16; uU++) UU[uU] = Math.min(UU[uU], uU < 0 || arguments.length <= uU ? void 0 : arguments[uU]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(UU) {
        const uU = this._m,
          FU = UU.m;
        for (let tU = 0; tU < 16; tU++) uU[tU] = Math.max(uU[tU], FU[tU]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const UU = this._m;
        for (let uU = 0; uU < 16; uU++) UU[uU] = Math.max(UU[uU], uU < 0 || arguments.length <= uU ? void 0 : arguments[uU]);
        return this.markAsUpdated(), this
      }
      Pe() {
        return this.negateToRef(new LU)
      }
      negateInPlace() {
        const UU = this._m;
        for (let uU = 0; uU < 16; uU++) UU[uU] = -UU[uU];
        return this.markAsUpdated(), this
      }
      negateToRef(UU) {
        const uU = this._m,
          FU = UU._m;
        for (let tU = 0; tU < 16; tU++) FU[tU] = -uU[tU];
        return UU.markAsUpdated(), UU
      }
      equals(UU) {
        const uU = UU;
        if (!uU) return !1;
        if ((this._isIdentity || uU._isIdentity) && !this._isIdentityDirty && !uU._isIdentityDirty) return this._isIdentity && uU._isIdentity;
        const FU = this.m,
          tU = uU.m;
        return FU[0] === tU[0] && FU[1] === tU[1] && FU[2] === tU[2] && FU[3] === tU[3] && FU[4] === tU[4] && FU[5] === tU[5] && FU[6] === tU[6] && FU[7] === tU[7] && FU[8] === tU[8] && FU[9] === tU[9] && FU[10] === tU[10] && FU[11] === tU[11] && FU[12] === tU[12] && FU[13] === tU[13] && FU[14] === tU[14] && FU[15] === tU[15]
      }
      equalsWithEpsilon(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = this._m,
          tU = UU.m;
        for (let aU = 0; aU < 16; aU++)
          if (!(0, nU.WithinEpsilon)(FU[aU], tU[aU], uU)) return !1;
        return !0
      }
      XdU() {
        const UU = this._m;
        for (let uU = 0; uU < 16; uU++)
          if (UU[uU] != (uU < 0 || arguments.length <= uU ? void 0 : arguments[uU])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new LU)
      }
      floorToRef(UU) {
        const uU = this._m,
          FU = UU._m;
        for (let tU = 0; tU < 16; tU++) FU[tU] = Math.floor(uU[tU]);
        return UU.markAsUpdated(), UU
      }
      fract() {
        return this.fractToRef(new LU)
      }
      fractToRef(UU) {
        const uU = this._m,
          FU = UU._m;
        for (let tU = 0; tU < 16; tU++) FU[tU] = uU[tU] - Math.floor(uU[tU]);
        return UU.markAsUpdated(), UU
      }
      clone() {
        const UU = new LU;
        return UU.XM(this), UU
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let UU = AU(this._m[0]);
        for (let uU = 1; uU < 16; uU++) UU = 397 * UU ^ AU(this._m[uU]);
        return UU
      }
      decomposeToTransformNode(UU) {
        return UU.rotationQuaternion = UU.rotationQuaternion || new xU, this.decompose(UU.Qo, UU.rotationQuaternion, UU.position)
      }
      decompose(UU, uU, FU, tU) {
        let aU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return FU && FU.xFU(0), UU && UU.xFU(1), uU && uU.lFU(0, 0, 0, 1), !0;
        const gU = this._m;
        if (FU && FU.lFU(gU[12], gU[13], gU[14]), (UU = UU || eU.tL[0]).x = Math.sqrt(gU[0] * gU[0] + gU[1] * gU[1] + gU[2] * gU[2]), UU.y = Math.sqrt(gU[4] * gU[4] + gU[5] * gU[5] + gU[6] * gU[6]), UU.z = Math.sqrt(gU[8] * gU[8] + gU[9] * gU[9] + gU[10] * gU[10]), tU) {
          const uU = (aU ? tU.absoluteScaling.x : tU.Qo.x) < 0 ? -1 : 1,
            FU = (aU ? tU.absoluteScaling.y : tU.Qo.y) < 0 ? -1 : 1,
            gU = (aU ? tU.absoluteScaling.z : tU.Qo.z) < 0 ? -1 : 1;
          UU.x *= uU, UU.y *= FU, UU.z *= gU
        } else this.determinant() <= 0 && (UU.y *= -1);
        if (0 === UU._x || 0 === UU._y || 0 === UU._z) return uU && uU.lFU(0, 0, 0, 1), !1;
        if (uU) {
          const FU = 1 / UU._x,
            tU = 1 / UU._y,
            aU = 1 / UU._z;
          LU.FromValuesToRef(gU[0] * FU, gU[1] * FU, gU[2] * FU, 0, gU[4] * tU, gU[5] * tU, gU[6] * tU, 0, gU[8] * aU, gU[9] * aU, gU[10] * aU, 0, 0, 0, 0, 1, eU.Matrix[0]), xU.FromRotationMatrixToRef(eU.Matrix[0], uU)
        }
        return !0
      }
      getRow(UU) {
        if (UU < 0 || UU > 3) return null;
        const uU = 4 * UU;
        return new KU(this._m[uU + 0], this._m[uU + 1], this._m[uU + 2], this._m[uU + 3])
      }
      getRowToRef(UU, uU) {
        if (UU >= 0 && UU <= 3) {
          const FU = 4 * UU;
          uU.x = this._m[FU + 0], uU.y = this._m[FU + 1], uU.z = this._m[FU + 2], uU.w = this._m[FU + 3]
        }
        return uU
      }
      setRow(UU, uU) {
        return this.setRowFromFloats(UU, uU.x, uU.y, uU.z, uU.w)
      }
      transpose() {
        const UU = new LU;
        return LU.TransposeToRef(this, UU), UU
      }
      transposeToRef(UU) {
        return LU.TransposeToRef(this, UU), UU
      }
      setRowFromFloats(UU, uU, FU, tU, aU) {
        if (UU < 0 || UU > 3) return this;
        const gU = 4 * UU;
        return this._m[gU + 0] = uU, this._m[gU + 1] = FU, this._m[gU + 2] = tU, this._m[gU + 3] = aU, this.markAsUpdated(), this
      }
      scale(UU) {
        const uU = new LU;
        return this.scaleToRef(UU, uU), uU
      }
      scaleToRef(UU, uU) {
        for (let FU = 0; FU < 16; FU++) uU._m[FU] = this._m[FU] * UU;
        return uU.markAsUpdated(), uU
      }
      scaleAndAddToRef(UU, uU) {
        for (let FU = 0; FU < 16; FU++) uU._m[FU] += this._m[FU] * UU;
        return uU.markAsUpdated(), uU
      }
      scaleInPlace(UU) {
        const uU = this._m;
        for (let FU = 0; FU < 16; FU++) uU[FU] *= UU;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(UU) {
        const uU = eU.Matrix[0];
        this.invertToRef(uU), uU.transposeToRef(UU);
        const FU = UU._m;
        return LU.FromValuesToRef(FU[0], FU[1], FU[2], 0, FU[4], FU[5], FU[6], 0, FU[8], FU[9], FU[10], 0, 0, 0, 0, 1, UU), UU
      }
      getRotationMatrix() {
        const UU = new LU;
        return this.getRotationMatrixToRef(UU), UU
      }
      getRotationMatrixToRef(UU) {
        const uU = eU.tL[0];
        if (!this.decompose(uU)) return LU.IdentityToRef(UU), UU;
        const FU = this._m,
          tU = 1 / uU._x,
          aU = 1 / uU._y,
          gU = 1 / uU._z;
        return LU.FromValuesToRef(FU[0] * tU, FU[1] * tU, FU[2] * tU, 0, FU[4] * aU, FU[5] * aU, FU[6] * aU, 0, FU[8] * gU, FU[9] * gU, FU[10] * gU, 0, 0, 0, 0, 1, UU), UU
      }
      toggleModelMatrixHandInPlace() {
        const UU = this._m;
        return UU[2] *= -1, UU[6] *= -1, UU[8] *= -1, UU[9] *= -1, UU[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const UU = this._m;
        return UU[8] *= -1, UU[9] *= -1, UU[10] *= -1, UU[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(qU, this), this
      }
      static FromArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = new LU;
        return LU.FromArrayToRef(UU, uU, FU), FU
      }
      static FromArrayToRef(UU, uU, FU) {
        for (let tU = 0; tU < 16; tU++) FU._m[tU] = UU[tU + uU];
        return FU.markAsUpdated(), FU
      }
      static FromFloat32ArrayToRefScaled(UU, uU, FU, tU) {
        return tU._m[0] = UU[0 + uU] * FU, tU._m[1] = UU[1 + uU] * FU, tU._m[2] = UU[2 + uU] * FU, tU._m[3] = UU[3 + uU] * FU, tU._m[4] = UU[4 + uU] * FU, tU._m[5] = UU[5 + uU] * FU, tU._m[6] = UU[6 + uU] * FU, tU._m[7] = UU[7 + uU] * FU, tU._m[8] = UU[8 + uU] * FU, tU._m[9] = UU[9 + uU] * FU, tU._m[10] = UU[10 + uU] * FU, tU._m[11] = UU[11 + uU] * FU, tU._m[12] = UU[12 + uU] * FU, tU._m[13] = UU[13 + uU] * FU, tU._m[14] = UU[14 + uU] * FU, tU._m[15] = UU[15 + uU] * FU, tU.markAsUpdated(), tU
      }
      static get IdentityReadOnly() {
        return LU._IdentityReadOnly
      }
      static FromValuesToRef(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU) {
        const bU = eU._m;
        bU[0] = UU, bU[1] = uU, bU[2] = FU, bU[3] = tU, bU[4] = aU, bU[5] = gU, bU[6] = pU, bU[7] = nU, bU[8] = NU, bU[9] = dU, bU[10] = AU, bU[11] = oU, bU[12] = WU, bU[13] = KU, bU[14] = xU, bU[15] = LU, eU.markAsUpdated()
      }
      static FromValues(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, eU) {
        const bU = new LU,
          qU = bU._m;
        return qU[0] = UU, qU[1] = uU, qU[2] = FU, qU[3] = tU, qU[4] = aU, qU[5] = gU, qU[6] = pU, qU[7] = nU, qU[8] = NU, qU[9] = dU, qU[10] = AU, qU[11] = oU, qU[12] = WU, qU[13] = KU, qU[14] = xU, qU[15] = eU, bU.markAsUpdated(), bU
      }
      static Compose(UU, uU, FU) {
        const tU = new LU;
        return LU.ComposeToRef(UU, uU, FU, tU), tU
      }
      static ComposeToRef(UU, uU, FU, tU) {
        const aU = tU._m,
          gU = uU._x,
          pU = uU._y,
          nU = uU._z,
          NU = uU._w,
          dU = gU + gU,
          AU = pU + pU,
          oU = nU + nU,
          WU = gU * dU,
          KU = gU * AU,
          xU = gU * oU,
          LU = pU * AU,
          eU = pU * oU,
          bU = nU * oU,
          qU = NU * dU,
          CU = NU * AU,
          vU = NU * oU,
          iU = UU._x,
          sU = UU._y,
          GU = UU._z;
        return aU[0] = (1 - (LU + bU)) * iU, aU[1] = (KU + vU) * iU, aU[2] = (xU - CU) * iU, aU[3] = 0, aU[4] = (KU - vU) * sU, aU[5] = (1 - (WU + bU)) * sU, aU[6] = (eU + qU) * sU, aU[7] = 0, aU[8] = (xU + CU) * GU, aU[9] = (eU - qU) * GU, aU[10] = (1 - (WU + LU)) * GU, aU[11] = 0, aU[12] = FU._x, aU[13] = FU._y, aU[14] = FU._z, aU[15] = 1, tU.markAsUpdated(), tU
      }
      static Identity() {
        const UU = LU.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return UU._updateIdentityStatus(!0), UU
      }
      static IdentityToRef(UU) {
        return LU.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, UU), UU._updateIdentityStatus(!0), UU
      }
      static Zero() {
        const UU = LU.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return UU._updateIdentityStatus(!1), UU
      }
      static RotationX(UU) {
        const uU = new LU;
        return LU.RotationXToRef(UU, uU), uU
      }
      static Invert(UU) {
        const uU = new LU;
        return UU.invertToRef(uU), uU
      }
      static RotationXToRef(UU, uU) {
        const FU = Math.sin(UU),
          tU = Math.cos(UU);
        return LU.FromValuesToRef(1, 0, 0, 0, 0, tU, FU, 0, 0, -FU, tU, 0, 0, 0, 0, 1, uU), uU._updateIdentityStatus(1 === tU && 0 === FU), uU
      }
      static RotationY(UU) {
        const uU = new LU;
        return LU.RotationYToRef(UU, uU), uU
      }
      static RotationYToRef(UU, uU) {
        const FU = Math.sin(UU),
          tU = Math.cos(UU);
        return LU.FromValuesToRef(tU, 0, -FU, 0, 0, 1, 0, 0, FU, 0, tU, 0, 0, 0, 0, 1, uU), uU._updateIdentityStatus(1 === tU && 0 === FU), uU
      }
      static RotationZ(UU) {
        const uU = new LU;
        return LU.RotationZToRef(UU, uU), uU
      }
      static RotationZToRef(UU, uU) {
        const FU = Math.sin(UU),
          tU = Math.cos(UU);
        return LU.FromValuesToRef(tU, FU, 0, 0, -FU, tU, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, uU), uU._updateIdentityStatus(1 === tU && 0 === FU), uU
      }
      static RotationAxis(UU, uU) {
        const FU = new LU;
        return LU.RotationAxisToRef(UU, uU, FU), FU
      }
      static RotationAxisToRef(UU, uU, FU) {
        const tU = Math.sin(-uU),
          aU = Math.cos(-uU),
          gU = 1 - aU;
        UU = UU.normalizeToRef(eU.tL[0]);
        const pU = FU._m;
        return pU[0] = UU._x * UU._x * gU + aU, pU[1] = UU._x * UU._y * gU - UU._z * tU, pU[2] = UU._x * UU._z * gU + UU._y * tU, pU[3] = 0, pU[4] = UU._y * UU._x * gU + UU._z * tU, pU[5] = UU._y * UU._y * gU + aU, pU[6] = UU._y * UU._z * gU - UU._x * tU, pU[7] = 0, pU[8] = UU._z * UU._x * gU - UU._y * tU, pU[9] = UU._z * UU._y * gU + UU._x * tU, pU[10] = UU._z * UU._z * gU + aU, pU[11] = 0, pU[12] = 0, pU[13] = 0, pU[14] = 0, pU[15] = 1, FU.markAsUpdated(), FU
      }
      static RotationAlignToRef(UU, uU, FU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const gU = WU.Dot(uU, UU),
          pU = FU._m;
        if (gU < -1 + tU.d) pU[0] = -1, pU[1] = 0, pU[2] = 0, pU[3] = 0, pU[4] = 0, pU[5] = aU ? 1 : -1, pU[6] = 0, pU[7] = 0, pU[8] = 0, pU[9] = 0, pU[10] = aU ? -1 : 1, pU[11] = 0;
        else {
          const FU = WU.Cross(uU, UU),
            tU = 1 / (1 + gU);
          pU[0] = FU._x * FU._x * tU + gU, pU[1] = FU._y * FU._x * tU - FU._z, pU[2] = FU._z * FU._x * tU + FU._y, pU[3] = 0, pU[4] = FU._x * FU._y * tU + FU._z, pU[5] = FU._y * FU._y * tU + gU, pU[6] = FU._z * FU._y * tU - FU._x, pU[7] = 0, pU[8] = FU._x * FU._z * tU - FU._y, pU[9] = FU._y * FU._z * tU + FU._x, pU[10] = FU._z * FU._z * tU + gU, pU[11] = 0
        }
        return pU[12] = 0, pU[13] = 0, pU[14] = 0, pU[15] = 1, FU.markAsUpdated(), FU
      }
      static RotationYawPitchRoll(UU, uU, FU) {
        const tU = new LU;
        return LU.RotationYawPitchRollToRef(UU, uU, FU, tU), tU
      }
      static RotationYawPitchRollToRef(UU, uU, FU, tU) {
        return xU.RotationYawPitchRollToRef(UU, uU, FU, eU.Quaternion[0]), eU.Quaternion[0].toRotationMatrix(tU), tU
      }
      static Scaling(UU, uU, FU) {
        const tU = new LU;
        return LU.ScalingToRef(UU, uU, FU, tU), tU
      }
      static ScalingToRef(UU, uU, FU, tU) {
        return LU.FromValuesToRef(UU, 0, 0, 0, 0, uU, 0, 0, 0, 0, FU, 0, 0, 0, 0, 1, tU), tU._updateIdentityStatus(1 === UU && 1 === uU && 1 === FU), tU
      }
      static Translation(UU, uU, FU) {
        const tU = new LU;
        return LU.TranslationToRef(UU, uU, FU, tU), tU
      }
      static TranslationToRef(UU, uU, FU, tU) {
        return LU.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, UU, uU, FU, 1, tU), tU._updateIdentityStatus(0 === UU && 0 === uU && 0 === FU), tU
      }
      static Lerp(UU, uU, FU) {
        const tU = new LU;
        return LU.LerpToRef(UU, uU, FU, tU), tU
      }
      static LerpToRef(UU, uU, FU, tU) {
        const aU = tU._m,
          gU = UU.m,
          pU = uU.m;
        for (let nU = 0; nU < 16; nU++) aU[nU] = gU[nU] * (1 - FU) + pU[nU] * FU;
        return tU.markAsUpdated(), tU
      }
      static DecomposeLerp(UU, uU, FU) {
        const tU = new LU;
        return LU.DecomposeLerpToRef(UU, uU, FU, tU), tU
      }
      static DecomposeLerpToRef(UU, uU, FU, tU) {
        const aU = eU.tL[0],
          gU = eU.Quaternion[0],
          pU = eU.tL[1];
        UU.decompose(aU, gU, pU);
        const nU = eU.tL[2],
          NU = eU.Quaternion[1],
          dU = eU.tL[3];
        uU.decompose(nU, NU, dU);
        const AU = eU.tL[4];
        WU.LerpToRef(aU, nU, FU, AU);
        const oU = eU.Quaternion[2];
        xU.SlerpToRef(gU, NU, FU, oU);
        const KU = eU.tL[5];
        return WU.LerpToRef(pU, dU, FU, KU), LU.ComposeToRef(AU, oU, KU, tU), tU
      }
      static LookAtLH(UU, uU, FU) {
        const tU = new LU;
        return LU.LookAtLHToRef(UU, uU, FU, tU), tU
      }
      static LookAtLHToRef(UU, uU, FU, tU) {
        const aU = eU.tL[0],
          gU = eU.tL[1],
          pU = eU.tL[2];
        uU.subtractToRef(UU, pU), pU.normalize(), WU.CrossToRef(FU, pU, aU);
        const nU = aU.lengthSquared();
        0 === nU ? aU.x = 1 : aU.normalizeFromLength(Math.sqrt(nU)), WU.CrossToRef(pU, aU, gU), gU.normalize();
        const NU = -WU.Dot(aU, UU),
          dU = -WU.Dot(gU, UU),
          AU = -WU.Dot(pU, UU);
        return LU.FromValuesToRef(aU._x, gU._x, pU._x, 0, aU._y, gU._y, pU._y, 0, aU._z, gU._z, pU._z, 0, NU, dU, AU, 1, tU), tU
      }
      static LookAtRH(UU, uU, FU) {
        const tU = new LU;
        return LU.LookAtRHToRef(UU, uU, FU, tU), tU
      }
      static LookAtRHToRef(UU, uU, FU, tU) {
        const aU = eU.tL[0],
          gU = eU.tL[1],
          pU = eU.tL[2];
        UU.subtractToRef(uU, pU), pU.normalize(), WU.CrossToRef(FU, pU, aU);
        const nU = aU.lengthSquared();
        0 === nU ? aU.x = 1 : aU.normalizeFromLength(Math.sqrt(nU)), WU.CrossToRef(pU, aU, gU), gU.normalize();
        const NU = -WU.Dot(aU, UU),
          dU = -WU.Dot(gU, UU),
          AU = -WU.Dot(pU, UU);
        return LU.FromValuesToRef(aU._x, gU._x, pU._x, 0, aU._y, gU._y, pU._y, 0, aU._z, gU._z, pU._z, 0, NU, dU, AU, 1, tU), tU
      }
      static LookDirectionLH(UU, uU) {
        const FU = new LU;
        return LU.LookDirectionLHToRef(UU, uU, FU), FU
      }
      static LookDirectionLHToRef(UU, uU, FU) {
        const tU = eU.tL[0];
        tU.XM(UU), tU.scaleInPlace(-1);
        const aU = eU.tL[1];
        return WU.CrossToRef(uU, tU, aU), LU.FromValuesToRef(aU._x, aU._y, aU._z, 0, uU._x, uU._y, uU._z, 0, tU._x, tU._y, tU._z, 0, 0, 0, 0, 1, FU), FU
      }
      static LookDirectionRH(UU, uU) {
        const FU = new LU;
        return LU.LookDirectionRHToRef(UU, uU, FU), FU
      }
      static LookDirectionRHToRef(UU, uU, FU) {
        const tU = eU.tL[2];
        return WU.CrossToRef(uU, UU, tU), LU.FromValuesToRef(tU._x, tU._y, tU._z, 0, uU._x, uU._y, uU._z, 0, UU._x, UU._y, UU._z, 0, 0, 0, 0, 1, FU), FU
      }
      static OrthoLH(UU, uU, FU, tU, aU) {
        const gU = new LU;
        return LU.OrthoLHToRef(UU, uU, FU, tU, gU, aU), gU
      }
      static OrthoLHToRef(UU, uU, FU, tU, aU, gU) {
        const pU = 2 / UU,
          nU = 2 / uU,
          NU = 2 / (tU - FU),
          dU = -(tU + FU) / (tU - FU);
        return LU.FromValuesToRef(pU, 0, 0, 0, 0, nU, 0, 0, 0, 0, NU, 0, 0, 0, dU, 1, aU), gU && aU.multiplyToRef(qU, aU), aU._updateIdentityStatus(1 === pU && 1 === nU && 1 === NU && 0 === dU), aU
      }
      static OrthoOffCenterLH(UU, uU, FU, tU, aU, gU, pU) {
        const nU = new LU;
        return LU.OrthoOffCenterLHToRef(UU, uU, FU, tU, aU, gU, nU, pU), nU
      }
      static OrthoOffCenterLHToRef(UU, uU, FU, tU, aU, gU, pU, nU) {
        const NU = 2 / (uU - UU),
          dU = 2 / (tU - FU),
          AU = 2 / (gU - aU),
          oU = -(gU + aU) / (gU - aU),
          WU = (UU + uU) / (UU - uU),
          KU = (tU + FU) / (FU - tU);
        return LU.FromValuesToRef(NU, 0, 0, 0, 0, dU, 0, 0, 0, 0, AU, 0, WU, KU, oU, 1, pU), nU && pU.multiplyToRef(qU, pU), pU.markAsUpdated(), pU
      }
      static ObliqueOffCenterLHToRef(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
        const oU = -pU * Math.cos(nU),
          WU = -pU * Math.sin(nU);
        return LU.TranslationToRef(0, 0, -NU, eU.Matrix[1]), LU.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, oU, WU, 1, 0, 0, 0, 0, 1, eU.Matrix[0]), eU.Matrix[1].multiplyToRef(eU.Matrix[0], eU.Matrix[0]), LU.TranslationToRef(0, 0, NU, eU.Matrix[1]), eU.Matrix[0].multiplyToRef(eU.Matrix[1], eU.Matrix[0]), LU.OrthoOffCenterLHToRef(UU, uU, FU, tU, aU, gU, dU, AU), eU.Matrix[0].multiplyToRef(dU, dU), dU
      }
      static OrthoOffCenterRH(UU, uU, FU, tU, aU, gU, pU) {
        const nU = new LU;
        return LU.OrthoOffCenterRHToRef(UU, uU, FU, tU, aU, gU, nU, pU), nU
      }
      static OrthoOffCenterRHToRef(UU, uU, FU, tU, aU, gU, pU, nU) {
        return LU.OrthoOffCenterLHToRef(UU, uU, FU, tU, aU, gU, pU, nU), pU._m[10] *= -1, pU
      }
      static ObliqueOffCenterRHToRef(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
        const oU = pU * Math.cos(nU),
          WU = pU * Math.sin(nU);
        return LU.TranslationToRef(0, 0, NU, eU.Matrix[1]), LU.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, oU, WU, 1, 0, 0, 0, 0, 1, eU.Matrix[0]), eU.Matrix[1].multiplyToRef(eU.Matrix[0], eU.Matrix[0]), LU.TranslationToRef(0, 0, -NU, eU.Matrix[1]), eU.Matrix[0].multiplyToRef(eU.Matrix[1], eU.Matrix[0]), LU.OrthoOffCenterRHToRef(UU, uU, FU, tU, aU, gU, dU, AU), eU.Matrix[0].multiplyToRef(dU, dU), dU
      }
      static PerspectiveLH(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const pU = new LU,
          nU = 2 * FU / UU,
          NU = 2 * FU / uU,
          dU = (tU + FU) / (tU - FU),
          AU = -2 * tU * FU / (tU - FU),
          oU = Math.tan(gU);
        return LU.FromValuesToRef(nU, 0, 0, 0, 0, NU, 0, oU, 0, 0, dU, 1, 0, 0, AU, 0, pU), aU && pU.multiplyToRef(qU, pU), pU._updateIdentityStatus(!1), pU
      }
      static PerspectiveFovLH(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const nU = new LU;
        return LU.PerspectiveFovLHToRef(UU, uU, FU, tU, nU, !0, aU, gU, pU), nU
      }
      static PerspectiveFovLHToRef(UU, uU, FU, tU, aU) {
        let gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          pU = arguments.length > 6 ? arguments[6] : void 0,
          nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          NU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const dU = FU,
          AU = tU,
          oU = 1 / Math.tan(.5 * UU),
          WU = gU ? oU / uU : oU,
          KU = gU ? oU : oU * uU,
          xU = NU && 0 === dU ? -1 : 0 !== AU ? (AU + dU) / (AU - dU) : 1,
          eU = NU && 0 === dU ? 2 * AU : 0 !== AU ? -2 * AU * dU / (AU - dU) : -2 * dU,
          bU = Math.tan(nU);
        return LU.FromValuesToRef(WU, 0, 0, 0, 0, KU, 0, bU, 0, 0, xU, 1, 0, 0, eU, 0, aU), pU && aU.multiplyToRef(qU, aU), aU._updateIdentityStatus(!1), aU
      }
      static PerspectiveFovReverseLHToRef(UU, uU, FU, tU, aU) {
        let gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          pU = arguments.length > 6 ? arguments[6] : void 0,
          nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const NU = 1 / Math.tan(.5 * UU),
          dU = gU ? NU / uU : NU,
          AU = gU ? NU : NU * uU,
          oU = Math.tan(nU);
        return LU.FromValuesToRef(dU, 0, 0, 0, 0, AU, 0, oU, 0, 0, -FU, 1, 0, 0, 1, 0, aU), pU && aU.multiplyToRef(qU, aU), aU._updateIdentityStatus(!1), aU
      }
      static PerspectiveFovRH(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const nU = new LU;
        return LU.PerspectiveFovRHToRef(UU, uU, FU, tU, nU, !0, aU, gU, pU), nU
      }
      static PerspectiveFovRHToRef(UU, uU, FU, tU, aU) {
        let gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          pU = arguments.length > 6 ? arguments[6] : void 0,
          nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          NU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const dU = FU,
          AU = tU,
          oU = 1 / Math.tan(.5 * UU),
          WU = gU ? oU / uU : oU,
          KU = gU ? oU : oU * uU,
          xU = NU && 0 === dU ? 1 : 0 !== AU ? -(AU + dU) / (AU - dU) : -1,
          eU = NU && 0 === dU ? 2 * AU : 0 !== AU ? -2 * AU * dU / (AU - dU) : -2 * dU,
          bU = Math.tan(nU);
        return LU.FromValuesToRef(WU, 0, 0, 0, 0, KU, 0, bU, 0, 0, xU, -1, 0, 0, eU, 0, aU), pU && aU.multiplyToRef(qU, aU), aU._updateIdentityStatus(!1), aU
      }
      static PerspectiveFovReverseRHToRef(UU, uU, FU, tU, aU) {
        let gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          pU = arguments.length > 6 ? arguments[6] : void 0,
          nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const NU = 1 / Math.tan(.5 * UU),
          dU = gU ? NU / uU : NU,
          AU = gU ? NU : NU * uU,
          oU = Math.tan(nU);
        return LU.FromValuesToRef(dU, 0, 0, 0, 0, AU, 0, oU, 0, 0, -FU, -1, 0, 0, -1, 0, aU), pU && aU.multiplyToRef(qU, aU), aU._updateIdentityStatus(!1), aU
      }
      static GetFinalMatrix(UU, uU, FU, tU, aU, gU) {
        const pU = UU.width,
          nU = UU.height,
          NU = UU.x,
          dU = UU.y,
          AU = LU.FromValues(pU / 2, 0, 0, 0, 0, -nU / 2, 0, 0, 0, 0, gU - aU, 0, NU + pU / 2, nU / 2 + dU, aU, 1),
          oU = new LU;
        return uU.multiplyToRef(FU, oU), oU.multiplyToRef(tU, oU), oU.multiplyToRef(AU, oU)
      }
      static GetAsMatrix2x2(UU) {
        const uU = UU.m,
          FU = [uU[0], uU[1], uU[4], uU[5]];
        return gU.e.MatrixUse64Bits ? FU : new Float32Array(FU)
      }
      static GetAsMatrix3x3(UU) {
        const uU = UU.m,
          FU = [uU[0], uU[1], uU[2], uU[4], uU[5], uU[6], uU[8], uU[9], uU[10]];
        return gU.e.MatrixUse64Bits ? FU : new Float32Array(FU)
      }
      static Transpose(UU) {
        const uU = new LU;
        return LU.TransposeToRef(UU, uU), uU
      }
      static TransposeToRef(UU, uU) {
        const FU = UU.m,
          tU = FU[0],
          aU = FU[4],
          gU = FU[8],
          pU = FU[12],
          nU = FU[1],
          NU = FU[5],
          dU = FU[9],
          AU = FU[13],
          oU = FU[2],
          WU = FU[6],
          KU = FU[10],
          xU = FU[14],
          LU = FU[3],
          eU = FU[7],
          bU = FU[11],
          qU = FU[15],
          CU = uU._m;
        return CU[0] = tU, CU[1] = aU, CU[2] = gU, CU[3] = pU, CU[4] = nU, CU[5] = NU, CU[6] = dU, CU[7] = AU, CU[8] = oU, CU[9] = WU, CU[10] = KU, CU[11] = xU, CU[12] = LU, CU[13] = eU, CU[14] = bU, CU[15] = qU, uU.markAsUpdated(), uU._updateIdentityStatus(UU._isIdentity, UU._isIdentityDirty), uU
      }
      static Reflection(UU) {
        const uU = new LU;
        return LU.ReflectionToRef(UU, uU), uU
      }
      static ReflectionToRef(UU, uU) {
        UU.normalize();
        const FU = UU.normal.x,
          tU = UU.normal.y,
          aU = UU.normal.z,
          gU = -2 * FU,
          pU = -2 * tU,
          nU = -2 * aU;
        return LU.FromValuesToRef(gU * FU + 1, pU * FU, nU * FU, 0, gU * tU, pU * tU + 1, nU * tU, 0, gU * aU, pU * aU, nU * aU + 1, 0, gU * UU.d, pU * UU.d, nU * UU.d, 1, uU), uU
      }
      static FromXYZAxesToRef(UU, uU, FU, tU) {
        return LU.FromValuesToRef(UU._x, UU._y, UU._z, 0, uU._x, uU._y, uU._z, 0, FU._x, FU._y, FU._z, 0, 0, 0, 0, 1, tU), tU
      }
      static FromQuaternionToRef(UU, uU) {
        const FU = UU._x * UU._x,
          tU = UU._y * UU._y,
          aU = UU._z * UU._z,
          gU = UU._x * UU._y,
          pU = UU._z * UU._w,
          nU = UU._z * UU._x,
          NU = UU._y * UU._w,
          dU = UU._y * UU._z,
          AU = UU._x * UU._w;
        return uU._m[0] = 1 - 2 * (tU + aU), uU._m[1] = 2 * (gU + pU), uU._m[2] = 2 * (nU - NU), uU._m[3] = 0, uU._m[4] = 2 * (gU - pU), uU._m[5] = 1 - 2 * (aU + FU), uU._m[6] = 2 * (dU + AU), uU._m[7] = 0, uU._m[8] = 2 * (nU + NU), uU._m[9] = 2 * (dU - AU), uU._m[10] = 1 - 2 * (tU + FU), uU._m[11] = 0, uU._m[12] = 0, uU._m[13] = 0, uU._m[14] = 0, uU._m[15] = 1, uU.markAsUpdated(), uU
      }
    }
    LU._IdentityReadOnly = LU.Identity();
    class eU {}
    eU.tL = (0, aU.f)(11, WU.Zero), eU.Matrix = (0, aU.f)(2, LU.Identity), eU.Quaternion = (0, aU.f)(3, xU.Zero);
    class bU {}
    bU.Vector2 = (0, aU.f)(3, oU.Zero), bU.tL = (0, aU.f)(13, WU.Zero), bU.Vector4 = (0, aU.f)(3, KU.Zero), bU.Quaternion = (0, aU.f)(3, xU.Zero), bU.Matrix = (0, aU.f)(8, LU.Identity);
    const qU = LU.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let CU = !1;

    function vU() {
      CU || (CU = !0, Object.defineProperties(oU.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(WU.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(KU.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(xU.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(LU.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, dU.f)("BABYLON.Vector2", oU), (0, dU.f)("BABYLON.Vector3", WU), (0, dU.f)("BABYLON.Vector4", KU), (0, dU.f)("BABYLON.Matrix", LU))
    }
  },
  40427: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    const tU = "undefined" !== typeof WeakRef;
    class aU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(UU, uU, FU, tU)
      }
      initialize(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = UU, this.skipNextObservers = uU, this.target = FU, this.currentTarget = tU, this
      }
    }
    class gU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = UU, this.mask = uU, this.scope = FU, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(UU)
      }
    }
    class pU {
      static FromPromise(UU, uU) {
        const FU = new pU;
        return UU.then((UU => {
          FU.notifyObservers(UU)
        })).catch((UU => {
          if (!uU) throw UU;
          uU.notifyObservers(UU)
        })), FU
      }
      get observers() {
        return this._observers
      }
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = uU, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new aU(0), UU && (this._onObserverAdded = UU)
      }
      add(UU) {
        let uU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!UU) return null;
        const aU = new gU(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        aU.unregisterOnNextCall = FU, uU ? this._observers.unshift(aU) : this._observers.push(aU), this._onObserverAdded && this._onObserverAdded(aU), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(aU, this._lastNotifiedValue);
        const pU = tU ? new WeakRef(this) : {
          deref: () => this
        };
        return aU._remove = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const uU = pU.deref();
          uU && (UU ? uU.remove(aU) : uU._remove(aU))
        }, aU
      }
      addOnce(UU) {
        return this.add(UU, void 0, void 0, void 0, !0)
      }
      remove(UU) {
        if (!UU) return !1;
        UU._remove = null;
        return -1 !== this._observers.indexOf(UU) && (this._deferUnregister(UU), !0)
      }
      removeCallback(UU, uU) {
        for (let FU = 0; FU < this._observers.length; FU++) {
          const tU = this._observers[FU];
          if (!tU._willBeUnregistered && (tU.callback === UU && (!uU || uU === tU.scope))) return this._deferUnregister(tU), !0
        }
        return !1
      }
      _deferUnregister(UU) {
        UU._willBeUnregistered || (this._numObserversMarkedAsDeleted++, UU.unregisterOnNextCall = !1, UU._willBeUnregistered = !0, setTimeout((() => {
          this._remove(UU)
        }), 0))
      }
      _remove(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!UU) return !1;
        const FU = this._observers.indexOf(UU);
        return -1 !== FU && (uU && this._numObserversMarkedAsDeleted--, this._observers.splice(FU, 1), !0)
      }
      makeObserverTopPriority(UU) {
        this._remove(UU, !1), this._observers.unshift(UU)
      }
      makeObserverBottomPriority(UU) {
        this._remove(UU, !1), this._observers.push(UU)
      }
      notifyObservers(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = UU), !this._observers.length) return !0;
        const gU = this._eventState;
        gU.mask = uU, gU.target = FU, gU.currentTarget = tU, gU.skipNextObservers = !1, gU.lastReturnValue = UU, gU.userInfo = aU;
        for (const pU of this._observers)
          if (!pU._willBeUnregistered && (pU.mask & uU && (pU.unregisterOnNextCall && this._deferUnregister(pU), pU.scope ? gU.lastReturnValue = pU.callback.apply(pU.scope, [UU, gU]) : gU.lastReturnValue = pU.callback(UU, gU)), gU.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = uU), UU._willBeUnregistered) return;
        const tU = this._eventState;
        tU.mask = FU, tU.skipNextObservers = !1, UU.unregisterOnNextCall && this._deferUnregister(UU), UU.callback(uU, tU)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const UU = this._observers.pop();
          UU && (UU._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const UU = new pU;
        return UU._observers = this._observers.slice(0), UU
      }
      hasSpecificMask() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const uU of this._observers)
          if (uU.mask & UU || uU.mask === UU) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);