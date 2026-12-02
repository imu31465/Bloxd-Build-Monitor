export const id = 278;
export const ids = [278];
export const modules = {
  39991: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    var tV = PV(39997);
    class pV {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    pV.Instances = [], pV.OnEnginesDisposedObservable = new tV.b, pV._LastCreatedScene = null, pV.UseFallbackTexture = !0, pV.FallbackTexture = ""
  },
  39985: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      static SetMatrixPrecision(VV) {
        if (tV.MatrixTrackPrecisionChange = !1, VV && !tV.MatrixUse64Bits && tV.MatrixTrackedMatrices)
          for (let XV = 0; XV < tV.MatrixTrackedMatrices.length; ++XV) {
            const VV = tV.MatrixTrackedMatrices[XV],
              PV = VV._m;
            VV._m = new Array(16);
            for (let XV = 0; XV < 16; ++XV) VV._m[XV] = PV[XV]
          }
        tV.MatrixUse64Bits = VV, tV.MatrixCurrentType = tV.MatrixUse64Bits ? Array : Float32Array, tV.MatrixTrackedMatrices = null
      }
    }
    tV.MatrixUse64Bits = !1, tV.MatrixTrackPrecisionChange = !0, tV.MatrixCurrentType = Float32Array, tV.MatrixTrackedMatrices = []
  },
  40008: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      g: () => jV,
      k: () => gV,
      m: () => tV,
      o: () => fV,
      s: () => IV
    });
    class tV {}

    function pV(VV) {
      VV.updateFlag = tV._UpdateFlagSeed++
    }

    function fV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const pV = VV.lfV(),
        fV = XV.lfV(),
        IV = pV[0],
        SV = pV[1],
        gV = pV[2],
        jV = pV[3],
        ZV = pV[4],
        cV = pV[5],
        bV = pV[6],
        kV = pV[7],
        LV = pV[8],
        TV = pV[9],
        wV = pV[10],
        nV = pV[11],
        eV = pV[12],
        sV = pV[13],
        YV = pV[14],
        UV = pV[15],
        CV = fV[0],
        lV = fV[1],
        EV = fV[2],
        OV = fV[3],
        FV = fV[4],
        KV = fV[5],
        rV = fV[6],
        WV = fV[7],
        dV = fV[8],
        aV = fV[9],
        iV = fV[10],
        zV = fV[11],
        uV = fV[12],
        vV = fV[13],
        DV = fV[14],
        BV = fV[15];
      PV[tV] = IV * CV + SV * FV + gV * dV + jV * uV, PV[tV + 1] = IV * lV + SV * KV + gV * aV + jV * vV, PV[tV + 2] = IV * EV + SV * rV + gV * iV + jV * DV, PV[tV + 3] = IV * OV + SV * WV + gV * zV + jV * BV, PV[tV + 4] = ZV * CV + cV * FV + bV * dV + kV * uV, PV[tV + 5] = ZV * lV + cV * KV + bV * aV + kV * vV, PV[tV + 6] = ZV * EV + cV * rV + bV * iV + kV * DV, PV[tV + 7] = ZV * OV + cV * WV + bV * zV + kV * BV, PV[tV + 8] = LV * CV + TV * FV + wV * dV + nV * uV, PV[tV + 9] = LV * lV + TV * KV + wV * aV + nV * vV, PV[tV + 10] = LV * EV + TV * rV + wV * iV + nV * DV, PV[tV + 11] = LV * OV + TV * WV + wV * zV + nV * BV, PV[tV + 12] = eV * CV + sV * FV + YV * dV + UV * uV, PV[tV + 13] = eV * lV + sV * KV + YV * aV + UV * vV, PV[tV + 14] = eV * EV + sV * rV + YV * iV + UV * DV, PV[tV + 15] = eV * OV + sV * WV + YV * zV + UV * BV
    }

    function IV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      fV(VV, XV, PV.lfV(), tV), pV(PV)
    }

    function SV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tV = VV.lfV();
      XV[PV] = tV[0], XV[PV + 1] = tV[1], XV[PV + 2] = tV[2], XV[PV + 3] = tV[3], XV[PV + 4] = tV[4], XV[PV + 5] = tV[5], XV[PV + 6] = tV[6], XV[PV + 7] = tV[7], XV[PV + 8] = tV[8], XV[PV + 9] = tV[9], XV[PV + 10] = tV[10], XV[PV + 11] = tV[11], XV[PV + 12] = tV[12], XV[PV + 13] = tV[13], XV[PV + 14] = tV[14], XV[PV + 15] = tV[15]
    }

    function gV(VV, XV) {
      const PV = jV(VV, XV.lfV());
      return PV && pV(XV), PV
    }

    function jV(VV, XV) {
      const PV = VV.lfV(),
        tV = PV[0],
        pV = PV[1],
        fV = PV[2],
        IV = PV[3],
        SV = PV[4],
        gV = PV[5],
        jV = PV[6],
        ZV = PV[7],
        cV = PV[8],
        bV = PV[9],
        kV = PV[10],
        LV = PV[11],
        TV = PV[12],
        wV = PV[13],
        nV = PV[14],
        eV = PV[15],
        sV = kV * eV - nV * LV,
        YV = bV * eV - wV * LV,
        UV = bV * nV - wV * kV,
        CV = cV * eV - TV * LV,
        lV = cV * nV - kV * TV,
        EV = cV * wV - TV * bV,
        OV = +(gV * sV - jV * YV + ZV * UV),
        FV = -(SV * sV - jV * CV + ZV * lV),
        KV = +(SV * YV - gV * CV + ZV * EV),
        rV = -(SV * UV - gV * lV + jV * EV),
        WV = tV * OV + pV * FV + fV * KV + IV * rV;
      if (0 === WV) return !1;
      const dV = 1 / WV,
        aV = jV * eV - nV * ZV,
        iV = gV * eV - wV * ZV,
        zV = gV * nV - wV * jV,
        uV = SV * eV - TV * ZV,
        vV = SV * nV - TV * jV,
        DV = SV * wV - TV * gV,
        BV = jV * LV - kV * ZV,
        QV = gV * LV - bV * ZV,
        oV = gV * kV - bV * jV,
        hV = SV * LV - cV * ZV,
        qV = SV * kV - cV * jV,
        GV = SV * bV - cV * gV,
        JV = -(pV * sV - fV * YV + IV * UV),
        NV = +(tV * sV - fV * CV + IV * lV),
        RV = -(tV * YV - pV * CV + IV * EV),
        MV = +(tV * UV - pV * lV + fV * EV),
        AV = +(pV * aV - fV * iV + IV * zV),
        yV = -(tV * aV - fV * uV + IV * vV),
        xV = +(tV * iV - pV * uV + IV * DV),
        HV = -(tV * zV - pV * vV + fV * DV),
        mV = -(pV * BV - fV * QV + IV * oV),
        VX = +(tV * BV - fV * hV + IV * qV),
        XX = -(tV * QV - pV * hV + IV * GV),
        PX = +(tV * oV - pV * qV + fV * GV);
      return XV[0] = OV * dV, XV[1] = JV * dV, XV[2] = AV * dV, XV[3] = mV * dV, XV[4] = FV * dV, XV[5] = NV * dV, XV[6] = yV * dV, XV[7] = VX * dV, XV[8] = KV * dV, XV[9] = RV * dV, XV[10] = xV * dV, XV[11] = XX * dV, XV[12] = rV * dV, XV[13] = MV * dV, XV[14] = HV * dV, XV[15] = PX * dV, !0
    }
    tV._UpdateFlagSeed = 0
  },
  39969: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => TV,
      f: () => LV,
      i: () => YV,
      l: () => nV,
      n: () => cV,
      o: () => bV,
      r: () => kV
    });
    var tV = PV(39975),
      pV = PV(39982),
      fV = PV(39985),
      IV = PV(39991),
      SV = PV(40003),
      gV = PV(40008),
      jV = PV(40011);
    const ZV = VV => parseInt(VV.toString().replace(/\W/g, ""));
    class cV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = VV, this.y = XV
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let VV = ZV(this.x);
        return VV = 397 * VV ^ ZV(this.y), VV
      }
      toArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return VV[XV] = this.x, VV[XV + 1] = this.y, this
      }
      Xc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return cV.FromArrayToRef(VV, XV, this), this
      }
      lfV() {
        return [this.x, this.y]
      }
      oB(VV) {
        return this.x = VV.x, this.y = VV.y, this
      }
      IPV(VV, XV) {
        return this.x = VV, this.y = XV, this
      }
      set(VV, XV) {
        return this.IPV(VV, XV)
      }
      KXV(VV) {
        return this.IPV(VV, VV)
      }
      add(VV) {
        return new cV(this.x + VV.x, this.y + VV.y)
      }
      addToRef(VV, XV) {
        return XV.x = this.x + VV.x, XV.y = this.y + VV.y, XV
      }
      addInPlace(VV) {
        return this.x += VV.x, this.y += VV.y, this
      }
      addInPlaceFromFloats(VV, XV) {
        return this.x += VV, this.y += XV, this
      }
      addVector3(VV) {
        return new cV(this.x + VV.x, this.y + VV.y)
      }
      subtract(VV) {
        return new cV(this.x - VV.x, this.y - VV.y)
      }
      subtractToRef(VV, XV) {
        return XV.x = this.x - VV.x, XV.y = this.y - VV.y, XV
      }
      UgV(VV) {
        return this.x -= VV.x, this.y -= VV.y, this
      }
      multiplyInPlace(VV) {
        return this.x *= VV.x, this.y *= VV.y, this
      }
      multiply(VV) {
        return new cV(this.x * VV.x, this.y * VV.y)
      }
      multiplyToRef(VV, XV) {
        return XV.x = this.x * VV.x, XV.y = this.y * VV.y, XV
      }
      multiplyByFloats(VV, XV) {
        return new cV(this.x * VV, this.y * XV)
      }
      divide(VV) {
        return new cV(this.x / VV.x, this.y / VV.y)
      }
      divideToRef(VV, XV) {
        return XV.x = this.x / VV.x, XV.y = this.y / VV.y, XV
      }
      divideInPlace(VV) {
        return this.x = this.x / VV.x, this.y = this.y / VV.y, this
      }
      minimizeInPlace(VV) {
        return this.minimizeInPlaceFromFloats(VV.x, VV.y)
      }
      maximizeInPlace(VV) {
        return this.maximizeInPlaceFromFloats(VV.x, VV.y)
      }
      minimizeInPlaceFromFloats(VV, XV) {
        return this.x = Math.min(VV, this.x), this.y = Math.min(XV, this.y), this
      }
      maximizeInPlaceFromFloats(VV, XV) {
        return this.x = Math.max(VV, this.x), this.y = Math.max(XV, this.y), this
      }
      subtractFromFloats(VV, XV) {
        return new cV(this.x - VV, this.y - XV)
      }
      subtractFromFloatsToRef(VV, XV, PV) {
        return PV.x = this.x - VV, PV.y = this.y - XV, PV
      }
      GL() {
        return new cV(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(VV) {
        return VV.x = -this.x, VV.y = -this.y, VV
      }
      scaleInPlace(VV) {
        return this.x *= VV, this.y *= VV, this
      }
      scale(VV) {
        return new cV(this.x * VV, this.y * VV)
      }
      scaleToRef(VV, XV) {
        return XV.x = this.x * VV, XV.y = this.y * VV, XV
      }
      scaleAndAddToRef(VV, XV) {
        return XV.x += this.x * VV, XV.y += this.y * VV, XV
      }
      equals(VV) {
        return VV && this.x === VV.x && this.y === VV.y
      }
      equalsWithEpsilon(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.e;
        return VV && (0, SV.WithinEpsilon)(this.x, VV.x, XV) && (0, SV.WithinEpsilon)(this.y, VV.y, XV)
      }
      mgV(VV, XV) {
        return this.x === VV && this.y === XV
      }
      floor() {
        return new cV(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(VV) {
        return VV.x = Math.floor(this.x), VV.y = Math.floor(this.y), VV
      }
      fract() {
        return new cV(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(VV) {
        return VV.x = this.x - Math.floor(this.x), VV.y = this.y - Math.floor(this.y), VV
      }
      rotate(VV) {
        return this.rotateToRef(VV, new cV)
      }
      rotateToRef(VV, XV) {
        const PV = Math.cos(VV),
          tV = Math.sin(VV);
        return XV.x = PV * this.x - tV * this.y, XV.y = tV * this.x + PV * this.y, XV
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
      normalizeFromLength(VV) {
        return 0 === VV || 1 === VV ? this : this.scaleInPlace(1 / VV)
      }
      normalizeToNew() {
        const VV = new cV;
        return this.normalizeToRef(VV), VV
      }
      normalizeToRef(VV) {
        const XV = this.length();
        return 0 === XV || 1 === XV ? (VV.x = this.x, VV.y = this.y, VV) : this.scaleToRef(1 / XV, VV)
      }
      clone() {
        return new cV(this.x, this.y)
      }
      dot(VV) {
        return this.x * VV.x + this.y * VV.y
      }
      static Zero() {
        return new cV(0, 0)
      }
      static One() {
        return new cV(1, 1)
      }
      static Random() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new cV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
      }
      static RandomToRef() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).IPV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
      }
      static get ZeroReadOnly() {
        return cV._ZeroReadOnly
      }
      static FromArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new cV(VV[XV], VV[XV + 1])
      }
      static FromArrayToRef(VV, XV, PV) {
        return PV.x = VV[XV], PV.y = VV[XV + 1], PV
      }
      static FromFloatsToRef(VV, XV, PV) {
        return PV.IPV(VV, XV), PV
      }
      static CatmullRom(VV, XV, PV, tV, pV) {
        const fV = pV * pV,
          IV = pV * fV,
          SV = .5 * (2 * XV.x + (-VV.x + PV.x) * pV + (2 * VV.x - 5 * XV.x + 4 * PV.x - tV.x) * fV + (-VV.x + 3 * XV.x - 3 * PV.x + tV.x) * IV),
          gV = .5 * (2 * XV.y + (-VV.y + PV.y) * pV + (2 * VV.y - 5 * XV.y + 4 * PV.y - tV.y) * fV + (-VV.y + 3 * XV.y - 3 * PV.y + tV.y) * IV);
        return new cV(SV, gV)
      }
      static ClampToRef(VV, XV, PV, tV) {
        return tV.x = (0, SV.Clamp)(VV.x, XV.x, PV.x), tV.y = (0, SV.Clamp)(VV.y, XV.y, PV.y), tV
      }
      static Clamp(VV, XV, PV) {
        const tV = (0, SV.Clamp)(VV.x, XV.x, PV.x),
          pV = (0, SV.Clamp)(VV.y, XV.y, PV.y);
        return new cV(tV, pV)
      }
      static Hermite(VV, XV, PV, tV, pV) {
        const fV = pV * pV,
          IV = pV * fV,
          SV = 2 * IV - 3 * fV + 1,
          gV = -2 * IV + 3 * fV,
          jV = IV - 2 * fV + pV,
          ZV = IV - fV,
          bV = VV.x * SV + PV.x * gV + XV.x * jV + tV.x * ZV,
          kV = VV.y * SV + PV.y * gV + XV.y * jV + tV.y * ZV;
        return new cV(bV, kV)
      }
      static Hermite1stDerivative(VV, XV, PV, tV, pV) {
        return this.Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, new cV)
      }
      static Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV) {
        const IV = pV * pV;
        return fV.x = 6 * (IV - pV) * VV.x + (3 * IV - 4 * pV + 1) * XV.x + 6 * (-IV + pV) * PV.x + (3 * IV - 2 * pV) * tV.x, fV.y = 6 * (IV - pV) * VV.y + (3 * IV - 4 * pV + 1) * XV.y + 6 * (-IV + pV) * PV.y + (3 * IV - 2 * pV) * tV.y, fV
      }
      static Lerp(VV, XV, PV) {
        return cV.LerpToRef(VV, XV, PV, new cV)
      }
      static LerpToRef(VV, XV, PV, tV) {
        return tV.x = VV.x + (XV.x - VV.x) * PV, tV.y = VV.y + (XV.y - VV.y) * PV, tV
      }
      static Dot(VV, XV) {
        return VV.x * XV.x + VV.y * XV.y
      }
      static Normalize(VV) {
        return cV.NormalizeToRef(VV, new cV)
      }
      static NormalizeToRef(VV, XV) {
        return VV.normalizeToRef(XV), XV
      }
      static Minimize(VV, XV) {
        const PV = VV.x < XV.x ? VV.x : XV.x,
          tV = VV.y < XV.y ? VV.y : XV.y;
        return new cV(PV, tV)
      }
      static Maximize(VV, XV) {
        const PV = VV.x > XV.x ? VV.x : XV.x,
          tV = VV.y > XV.y ? VV.y : XV.y;
        return new cV(PV, tV)
      }
      static Transform(VV, XV) {
        return cV.TransformToRef(VV, XV, new cV)
      }
      static TransformToRef(VV, XV, PV) {
        const tV = XV.m,
          pV = VV.x * tV[0] + VV.y * tV[4] + tV[12],
          fV = VV.x * tV[1] + VV.y * tV[5] + tV[13];
        return PV.x = pV, PV.y = fV, PV
      }
      static PointInTriangle(VV, XV, PV, tV) {
        const pV = .5 * (-PV.y * tV.x + XV.y * (-PV.x + tV.x) + XV.x * (PV.y - tV.y) + PV.x * tV.y),
          fV = pV < 0 ? -1 : 1,
          IV = (XV.y * tV.x - XV.x * tV.y + (tV.y - XV.y) * VV.x + (XV.x - tV.x) * VV.y) * fV,
          SV = (XV.x * PV.y - XV.y * PV.x + (XV.y - PV.y) * VV.x + (PV.x - XV.x) * VV.y) * fV;
        return IV > 0 && SV > 0 && IV + SV < 2 * pV * fV
      }
      static Distance(VV, XV) {
        return Math.sqrt(cV.DistanceSquared(VV, XV))
      }
      static DistanceSquared(VV, XV) {
        const PV = VV.x - XV.x,
          tV = VV.y - XV.y;
        return PV * PV + tV * tV
      }
      static Center(VV, XV) {
        return cV.CenterToRef(VV, XV, new cV)
      }
      static CenterToRef(VV, XV, PV) {
        return PV.IPV((VV.x + XV.x) / 2, (VV.y + XV.y) / 2)
      }
      static DistanceOfPointFromSegment(VV, XV, PV) {
        const tV = cV.DistanceSquared(XV, PV);
        if (0 === tV) return cV.Distance(VV, XV);
        const pV = PV.subtract(XV),
          fV = Math.max(0, Math.min(1, cV.Dot(VV.subtract(XV), pV) / tV)),
          IV = XV.add(pV.multiplyByFloats(fV, fV));
        return cV.Distance(VV, IV)
      }
    }
    cV._V8PerformanceHack = new cV(.5, .5), cV._ZeroReadOnly = cV.Zero();
    class bV {
      get x() {
        return this._x
      }
      set x(VV) {
        this._x = VV, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(VV) {
        this._y = VV, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(VV) {
        this._z = VV, this._isDirty = !0
      }
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = VV, this._y = XV, this._z = PV
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "hL"
      }
      getHashCode() {
        let VV = ZV(this._x);
        return VV = 397 * VV ^ ZV(this._y), VV = 397 * VV ^ ZV(this._z), VV
      }
      lfV() {
        return [this._x, this._y, this._z]
      }
      toArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return VV[XV] = this._x, VV[XV + 1] = this._y, VV[XV + 2] = this._z, this
      }
      Xc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return bV.FromArrayToRef(VV, XV, this), this
      }
      toQuaternion() {
        return LV.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(VV) {
        return this._x += VV._x, this._y += VV._y, this._z += VV._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(VV, XV, PV) {
        return this._x += VV, this._y += XV, this._z += PV, this._isDirty = !0, this
      }
      add(VV) {
        return new bV(this._x + VV._x, this._y + VV._y, this._z + VV._z)
      }
      addToRef(VV, XV) {
        return XV._x = this._x + VV._x, XV._y = this._y + VV._y, XV._z = this._z + VV._z, XV._isDirty = !0, XV
      }
      UgV(VV) {
        return this._x -= VV._x, this._y -= VV._y, this._z -= VV._z, this._isDirty = !0, this
      }
      subtract(VV) {
        return new bV(this._x - VV._x, this._y - VV._y, this._z - VV._z)
      }
      subtractToRef(VV, XV) {
        return this.subtractFromFloatsToRef(VV._x, VV._y, VV._z, XV)
      }
      subtractFromFloats(VV, XV, PV) {
        return new bV(this._x - VV, this._y - XV, this._z - PV)
      }
      subtractFromFloatsToRef(VV, XV, PV, tV) {
        return tV._x = this._x - VV, tV._y = this._y - XV, tV._z = this._z - PV, tV._isDirty = !0, tV
      }
      GL() {
        return new bV(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(VV) {
        return VV._x = -1 * this._x, VV._y = -1 * this._y, VV._z = -1 * this._z, VV._isDirty = !0, VV
      }
      scaleInPlace(VV) {
        return this._x *= VV, this._y *= VV, this._z *= VV, this._isDirty = !0, this
      }
      scale(VV) {
        return new bV(this._x * VV, this._y * VV, this._z * VV)
      }
      scaleToRef(VV, XV) {
        return XV._x = this._x * VV, XV._y = this._y * VV, XV._z = this._z * VV, XV._isDirty = !0, XV
      }
      getNormalToRef(VV) {
        const XV = this.length();
        let PV = Math.acos(this._y / XV);
        const tV = Math.atan2(this._z, this._x);
        PV > Math.PI / 2 ? PV -= Math.PI / 2 : PV += Math.PI / 2;
        const pV = XV * Math.sin(PV) * Math.cos(tV),
          fV = XV * Math.cos(PV),
          IV = XV * Math.sin(PV) * Math.sin(tV);
        return VV.set(pV, fV, IV), VV
      }
      applyRotationQuaternionToRef(VV, XV) {
        const PV = this._x,
          tV = this._y,
          pV = this._z,
          fV = VV._x,
          IV = VV._y,
          SV = VV._z,
          gV = VV._w,
          jV = 2 * (IV * pV - SV * tV),
          ZV = 2 * (SV * PV - fV * pV),
          cV = 2 * (fV * tV - IV * PV);
        return XV._x = PV + gV * jV + IV * cV - SV * ZV, XV._y = tV + gV * ZV + SV * jV - fV * cV, XV._z = pV + gV * cV + fV * ZV - IV * jV, XV._isDirty = !0, XV
      }
      applyRotationQuaternionInPlace(VV) {
        return this.applyRotationQuaternionToRef(VV, this)
      }
      applyRotationQuaternion(VV) {
        return this.applyRotationQuaternionToRef(VV, new bV)
      }
      scaleAndAddToRef(VV, XV) {
        return XV._x += this._x * VV, XV._y += this._y * VV, XV._z += this._z * VV, XV._isDirty = !0, XV
      }
      projectOnPlane(VV, XV) {
        return this.projectOnPlaneToRef(VV, XV, new bV)
      }
      projectOnPlaneToRef(VV, XV, PV) {
        const tV = VV.normal,
          pV = VV.d,
          fV = wV.hL[0];
        this.subtractToRef(XV, fV), fV.normalize();
        const IV = bV.Dot(fV, tV);
        if (Math.abs(IV) < 1e-10) PV.KXV(1 / 0);
        else {
          const VV = -(bV.Dot(XV, tV) + pV) / IV,
            SV = fV.scaleInPlace(VV);
          XV.addToRef(SV, PV)
        }
        return PV
      }
      equals(VV) {
        return VV && this._x === VV._x && this._y === VV._y && this._z === VV._z
      }
      equalsWithEpsilon(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.e;
        return VV && (0, SV.WithinEpsilon)(this._x, VV._x, XV) && (0, SV.WithinEpsilon)(this._y, VV._y, XV) && (0, SV.WithinEpsilon)(this._z, VV._z, XV)
      }
      mgV(VV, XV, PV) {
        return this._x === VV && this._y === XV && this._z === PV
      }
      multiplyInPlace(VV) {
        return this._x *= VV._x, this._y *= VV._y, this._z *= VV._z, this._isDirty = !0, this
      }
      multiply(VV) {
        return this.multiplyByFloats(VV._x, VV._y, VV._z)
      }
      multiplyToRef(VV, XV) {
        return XV._x = this._x * VV._x, XV._y = this._y * VV._y, XV._z = this._z * VV._z, XV._isDirty = !0, XV
      }
      multiplyByFloats(VV, XV, PV) {
        return new bV(this._x * VV, this._y * XV, this._z * PV)
      }
      divide(VV) {
        return new bV(this._x / VV._x, this._y / VV._y, this._z / VV._z)
      }
      divideToRef(VV, XV) {
        return XV._x = this._x / VV._x, XV._y = this._y / VV._y, XV._z = this._z / VV._z, XV._isDirty = !0, XV
      }
      divideInPlace(VV) {
        return this._x = this._x / VV._x, this._y = this._y / VV._y, this._z = this._z / VV._z, this._isDirty = !0, this
      }
      minimizeInPlace(VV) {
        return this.minimizeInPlaceFromFloats(VV._x, VV._y, VV._z)
      }
      maximizeInPlace(VV) {
        return this.maximizeInPlaceFromFloats(VV._x, VV._y, VV._z)
      }
      minimizeInPlaceFromFloats(VV, XV, PV) {
        return VV < this._x && (this.x = VV), XV < this._y && (this.y = XV), PV < this._z && (this.z = PV), this
      }
      maximizeInPlaceFromFloats(VV, XV, PV) {
        return VV > this._x && (this.x = VV), XV > this._y && (this.y = XV), PV > this._z && (this.z = PV), this
      }
      isNonUniformWithinEpsilon(VV) {
        const XV = Math.abs(this._x),
          PV = Math.abs(this._y);
        if (!(0, SV.WithinEpsilon)(XV, PV, VV)) return !0;
        const tV = Math.abs(this._z);
        return !(0, SV.WithinEpsilon)(XV, tV, VV) || !(0, SV.WithinEpsilon)(PV, tV, VV)
      }
      get isNonUniform() {
        const VV = Math.abs(this._x);
        if (VV !== Math.abs(this._y)) return !0;
        return VV !== Math.abs(this._z)
      }
      floorToRef(VV) {
        return VV._x = Math.floor(this._x), VV._y = Math.floor(this._y), VV._z = Math.floor(this._z), VV._isDirty = !0, VV
      }
      floor() {
        return new bV(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(VV) {
        return VV._x = this._x - Math.floor(this._x), VV._y = this._y - Math.floor(this._y), VV._z = this._z - Math.floor(this._z), VV._isDirty = !0, VV
      }
      fract() {
        return new bV(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(VV) {
        if ("xyz" === (VV = VV.toLowerCase())) return this;
        const XV = wV.hL[0].oB(this);
        return this.x = XV[VV[0]], this.y = XV[VV[1]], this.z = XV[VV[2]], this
      }
      rotateByQuaternionToRef(VV, XV) {
        return VV.toRotationMatrix(wV.Matrix[0]), bV.TransformCoordinatesToRef(this, wV.Matrix[0], XV), XV
      }
      rotateByQuaternionAroundPointToRef(VV, XV, PV) {
        return this.subtractToRef(XV, wV.hL[0]), wV.hL[0].rotateByQuaternionToRef(VV, wV.hL[0]), XV.addToRef(wV.hL[0], PV), PV
      }
      cross(VV) {
        return bV.CrossToRef(this, VV, new bV)
      }
      normalizeFromLength(VV) {
        return 0 === VV || 1 === VV ? this : this.scaleInPlace(1 / VV)
      }
      normalizeToNew() {
        return this.normalizeToRef(new bV)
      }
      normalizeToRef(VV) {
        const XV = this.length();
        return 0 === XV || 1 === XV ? (VV._x = this._x, VV._y = this._y, VV._z = this._z, VV._isDirty = !0, VV) : this.scaleToRef(1 / XV, VV)
      }
      clone() {
        return new bV(this._x, this._y, this._z)
      }
      oB(VV) {
        return this.IPV(VV._x, VV._y, VV._z)
      }
      IPV(VV, XV, PV) {
        return this._x = VV, this._y = XV, this._z = PV, this._isDirty = !0, this
      }
      set(VV, XV, PV) {
        return this.IPV(VV, XV, PV)
      }
      KXV(VV) {
        return this._x = this._y = this._z = VV, this._isDirty = !0, this
      }
      static GetClipFactor(VV, XV, PV, tV) {
        const pV = bV.Dot(VV, PV);
        return (pV - tV) / (pV - bV.Dot(XV, PV))
      }
      static GetAngleBetweenVectors(VV, XV, PV) {
        const tV = VV.normalizeToRef(wV.hL[1]),
          pV = XV.normalizeToRef(wV.hL[2]);
        let fV = bV.Dot(tV, pV);
        fV = (0, SV.Clamp)(fV, -1, 1);
        const IV = Math.acos(fV),
          gV = wV.hL[3];
        return bV.CrossToRef(tV, pV, gV), bV.Dot(gV, PV) > 0 ? isNaN(IV) ? 0 : IV : isNaN(IV) ? -Math.PI : -Math.acos(fV)
      }
      static GetAngleBetweenVectorsOnPlane(VV, XV, PV) {
        wV.hL[0].oB(VV);
        const tV = wV.hL[0];
        wV.hL[1].oB(XV);
        const pV = wV.hL[1];
        wV.hL[2].oB(PV);
        const fV = wV.hL[2],
          IV = wV.hL[3],
          gV = wV.hL[4];
        tV.normalize(), pV.normalize(), fV.normalize(), bV.CrossToRef(fV, tV, IV), bV.CrossToRef(IV, fV, gV);
        const jV = Math.atan2(bV.Dot(pV, IV), bV.Dot(pV, gV));
        return (0, SV.NormalizeRadians)(jV)
      }
      static PitchYawRollToMoveBetweenPointsToRef(VV, XV, PV) {
        const tV = nV.hL[0];
        return XV.subtractToRef(VV, tV), PV._y = Math.atan2(tV.x, tV.z) || 0, PV._x = Math.atan2(Math.sqrt(tV.x ** 2 + tV.z ** 2), tV.y) || 0, PV._z = 0, PV._isDirty = !0, PV
      }
      static PitchYawRollToMoveBetweenPoints(VV, XV) {
        const PV = bV.Zero();
        return bV.PitchYawRollToMoveBetweenPointsToRef(VV, XV, PV)
      }
      static SlerpToRef(VV, XV, PV, pV) {
        PV = (0, SV.Clamp)(PV, 0, 1);
        const fV = wV.hL[0],
          IV = wV.hL[1];
        fV.oB(VV);
        const gV = fV.length();
        fV.normalizeFromLength(gV), IV.oB(XV);
        const jV = IV.length();
        IV.normalizeFromLength(jV);
        const ZV = bV.Dot(fV, IV);
        let cV, kV;
        if (ZV < 1 - tV.e) {
          const VV = Math.acos(ZV),
            XV = 1 / Math.sin(VV);
          cV = Math.sin((1 - PV) * VV) * XV, kV = Math.sin(PV * VV) * XV
        } else cV = 1 - PV, kV = PV;
        return fV.scaleInPlace(cV), IV.scaleInPlace(kV), pV.oB(fV).addInPlace(IV), pV.scaleInPlace((0, SV.Lerp)(gV, jV, PV)), pV
      }
      static SmoothToRef(VV, XV, PV, tV, pV) {
        return bV.SlerpToRef(VV, XV, 0 === tV ? 1 : PV / tV, pV), pV
      }
      static FromArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new bV(VV[XV], VV[XV + 1], VV[XV + 2])
      }
      static FromFloatArray(VV, XV) {
        return bV.FromArray(VV, XV)
      }
      static FromArrayToRef(VV, XV, PV) {
        return PV._x = VV[XV], PV._y = VV[XV + 1], PV._z = VV[XV + 2], PV._isDirty = !0, PV
      }
      static FromFloatArrayToRef(VV, XV, PV) {
        return bV.FromArrayToRef(VV, XV, PV)
      }
      static FromFloatsToRef(VV, XV, PV, tV) {
        return tV.IPV(VV, XV, PV), tV
      }
      static Zero() {
        return new bV(0, 0, 0)
      }
      static One() {
        return new bV(1, 1, 1)
      }
      static Up() {
        return new bV(0, 1, 0)
      }
      static get UpReadOnly() {
        return bV._UpReadOnly
      }
      static get DownReadOnly() {
        return bV._DownReadOnly
      }
      static get RightReadOnly() {
        return bV._RightReadOnly
      }
      static get LeftReadOnly() {
        return bV._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return bV._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return bV._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return bV._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return bV._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return bV._ZeroReadOnly
      }
      static get OneReadOnly() {
        return bV._OneReadOnly
      }
      static Down() {
        return new bV(0, -1, 0)
      }
      static Forward() {
        return new bV(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new bV(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new bV(1, 0, 0)
      }
      static Left() {
        return new bV(-1, 0, 0)
      }
      static Random() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new bV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
      }
      static RandomToRef() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).IPV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
      }
      static TransformCoordinates(VV, XV) {
        const PV = bV.Zero();
        return bV.TransformCoordinatesToRef(VV, XV, PV), PV
      }
      static TransformCoordinatesToRef(VV, XV, PV) {
        return bV.TransformCoordinatesFromFloatsToRef(VV._x, VV._y, VV._z, XV, PV), PV
      }
      static TransformCoordinatesFromFloatsToRef(VV, XV, PV, tV, pV) {
        const fV = tV.m,
          IV = VV * fV[0] + XV * fV[4] + PV * fV[8] + fV[12],
          SV = VV * fV[1] + XV * fV[5] + PV * fV[9] + fV[13],
          gV = VV * fV[2] + XV * fV[6] + PV * fV[10] + fV[14],
          jV = 1 / (VV * fV[3] + XV * fV[7] + PV * fV[11] + fV[15]);
        return pV._x = IV * jV, pV._y = SV * jV, pV._z = gV * jV, pV._isDirty = !0, pV
      }
      static TransformNormal(VV, XV) {
        const PV = bV.Zero();
        return bV.TransformNormalToRef(VV, XV, PV), PV
      }
      static TransformNormalToRef(VV, XV, PV) {
        return this.TransformNormalFromFloatsToRef(VV._x, VV._y, VV._z, XV, PV), PV
      }
      static TransformNormalFromFloatsToRef(VV, XV, PV, tV, pV) {
        const fV = tV.m;
        return pV._x = VV * fV[0] + XV * fV[4] + PV * fV[8], pV._y = VV * fV[1] + XV * fV[5] + PV * fV[9], pV._z = VV * fV[2] + XV * fV[6] + PV * fV[10], pV._isDirty = !0, pV
      }
      static CatmullRom(VV, XV, PV, tV, pV) {
        const fV = pV * pV,
          IV = pV * fV,
          SV = .5 * (2 * XV._x + (-VV._x + PV._x) * pV + (2 * VV._x - 5 * XV._x + 4 * PV._x - tV._x) * fV + (-VV._x + 3 * XV._x - 3 * PV._x + tV._x) * IV),
          gV = .5 * (2 * XV._y + (-VV._y + PV._y) * pV + (2 * VV._y - 5 * XV._y + 4 * PV._y - tV._y) * fV + (-VV._y + 3 * XV._y - 3 * PV._y + tV._y) * IV),
          jV = .5 * (2 * XV._z + (-VV._z + PV._z) * pV + (2 * VV._z - 5 * XV._z + 4 * PV._z - tV._z) * fV + (-VV._z + 3 * XV._z - 3 * PV._z + tV._z) * IV);
        return new bV(SV, gV, jV)
      }
      static Clamp(VV, XV, PV) {
        const tV = new bV;
        return bV.ClampToRef(VV, XV, PV, tV), tV
      }
      static ClampToRef(VV, XV, PV, tV) {
        let pV = VV._x;
        pV = pV > PV._x ? PV._x : pV, pV = pV < XV._x ? XV._x : pV;
        let fV = VV._y;
        fV = fV > PV._y ? PV._y : fV, fV = fV < XV._y ? XV._y : fV;
        let IV = VV._z;
        return IV = IV > PV._z ? PV._z : IV, IV = IV < XV._z ? XV._z : IV, tV.IPV(pV, fV, IV), tV
      }
      static CheckExtends(VV, XV, PV) {
        XV.minimizeInPlace(VV), PV.maximizeInPlace(VV)
      }
      static Hermite(VV, XV, PV, tV, pV) {
        const fV = pV * pV,
          IV = pV * fV,
          SV = 2 * IV - 3 * fV + 1,
          gV = -2 * IV + 3 * fV,
          jV = IV - 2 * fV + pV,
          ZV = IV - fV,
          cV = VV._x * SV + PV._x * gV + XV._x * jV + tV._x * ZV,
          kV = VV._y * SV + PV._y * gV + XV._y * jV + tV._y * ZV,
          LV = VV._z * SV + PV._z * gV + XV._z * jV + tV._z * ZV;
        return new bV(cV, kV, LV)
      }
      static Hermite1stDerivative(VV, XV, PV, tV, pV) {
        const fV = new bV;
        return this.Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV), fV
      }
      static Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV) {
        const IV = pV * pV;
        return fV._x = 6 * (IV - pV) * VV._x + (3 * IV - 4 * pV + 1) * XV._x + 6 * (-IV + pV) * PV._x + (3 * IV - 2 * pV) * tV._x, fV._y = 6 * (IV - pV) * VV._y + (3 * IV - 4 * pV + 1) * XV._y + 6 * (-IV + pV) * PV._y + (3 * IV - 2 * pV) * tV._y, fV._z = 6 * (IV - pV) * VV._z + (3 * IV - 4 * pV + 1) * XV._z + 6 * (-IV + pV) * PV._z + (3 * IV - 2 * pV) * tV._z, fV._isDirty = !0, fV
      }
      static Lerp(VV, XV, PV) {
        const tV = new bV(0, 0, 0);
        return bV.LerpToRef(VV, XV, PV, tV), tV
      }
      static LerpToRef(VV, XV, PV, tV) {
        return tV._x = VV._x + (XV._x - VV._x) * PV, tV._y = VV._y + (XV._y - VV._y) * PV, tV._z = VV._z + (XV._z - VV._z) * PV, tV._isDirty = !0, tV
      }
      static Dot(VV, XV) {
        return VV._x * XV._x + VV._y * XV._y + VV._z * XV._z
      }
      dot(VV) {
        return this._x * VV._x + this._y * VV._y + this._z * VV._z
      }
      static Cross(VV, XV) {
        const PV = new bV;
        return bV.CrossToRef(VV, XV, PV), PV
      }
      static CrossToRef(VV, XV, PV) {
        const tV = VV._y * XV._z - VV._z * XV._y,
          pV = VV._z * XV._x - VV._x * XV._z,
          fV = VV._x * XV._y - VV._y * XV._x;
        return PV.IPV(tV, pV, fV), PV
      }
      static Normalize(VV) {
        const XV = bV.Zero();
        return bV.NormalizeToRef(VV, XV), XV
      }
      static NormalizeToRef(VV, XV) {
        return VV.normalizeToRef(XV), XV
      }
      static Project(VV, XV, PV, tV) {
        const pV = new bV;
        return bV.ProjectToRef(VV, XV, PV, tV, pV), pV
      }
      static ProjectToRef(VV, XV, PV, tV, pV) {
        const fV = tV.width,
          SV = tV.height,
          gV = tV.x,
          jV = tV.y,
          ZV = wV.Matrix[1],
          cV = IV.c.LastCreatedEngine?.isNDCHalfZRange,
          kV = cV ? 1 : .5,
          LV = cV ? 0 : .5;
        TV.FromValuesToRef(fV / 2, 0, 0, 0, 0, -SV / 2, 0, 0, 0, 0, kV, 0, gV + fV / 2, SV / 2 + jV, LV, 1, ZV);
        const nV = wV.Matrix[0];
        return XV.multiplyToRef(PV, nV), nV.multiplyToRef(ZV, nV), bV.TransformCoordinatesToRef(VV, nV, pV), pV
      }
      static Reflect(VV, XV) {
        return this.ReflectToRef(VV, XV, new bV)
      }
      static ReflectToRef(VV, XV, PV) {
        const tV = nV.hL[0];
        return tV.oB(XV).scaleInPlace(2 * bV.Dot(VV, XV)), PV.oB(VV).UgV(tV)
      }
      static UnprojectFromTransform(VV, XV, PV, tV, pV) {
        return this.Unproject(VV, XV, PV, tV, pV, TV.IdentityReadOnly)
      }
      static Unproject(VV, XV, PV, tV, pV, fV) {
        const IV = new bV;
        return bV.UnprojectToRef(VV, XV, PV, tV, pV, fV, IV), IV
      }
      static UnprojectToRef(VV, XV, PV, tV, pV, fV, IV) {
        return bV.UnprojectFloatsToRef(VV._x, VV._y, VV._z, XV, PV, tV, pV, fV, IV), IV
      }
      static UnprojectFloatsToRef(VV, XV, PV, tV, pV, fV, SV, gV, jV) {
        const ZV = wV.Matrix[0];
        fV.multiplyToRef(SV, ZV), ZV.multiplyToRef(gV, ZV), ZV.invert();
        const cV = wV.hL[0];
        return cV.x = VV / tV * 2 - 1, cV.y = -(XV / pV * 2 - 1), IV.c.LastCreatedEngine?.isNDCHalfZRange ? cV.z = PV : cV.z = 2 * PV - 1, bV.TransformCoordinatesToRef(cV, ZV, jV), jV
      }
      static Minimize(VV, XV) {
        const PV = new bV;
        return PV.oB(VV), PV.minimizeInPlace(XV), PV
      }
      static Maximize(VV, XV) {
        const PV = new bV;
        return PV.oB(VV), PV.maximizeInPlace(XV), PV
      }
      static Distance(VV, XV) {
        return Math.sqrt(bV.DistanceSquared(VV, XV))
      }
      static DistanceSquared(VV, XV) {
        const PV = VV._x - XV._x,
          tV = VV._y - XV._y,
          pV = VV._z - XV._z;
        return PV * PV + tV * tV + pV * pV
      }
      static ProjectOnTriangleToRef(VV, XV, PV, pV, fV) {
        const IV = wV.hL[0],
          gV = wV.hL[1],
          jV = wV.hL[2],
          ZV = wV.hL[3],
          cV = wV.hL[4];
        PV.subtractToRef(XV, IV), pV.subtractToRef(XV, gV), pV.subtractToRef(PV, jV);
        const kV = IV.length(),
          LV = gV.length(),
          TV = jV.length();
        if (kV < tV.e || LV < tV.e || TV < tV.e) return fV.oB(XV), bV.Distance(VV, XV);
        VV.subtractToRef(XV, cV), bV.CrossToRef(IV, gV, ZV);
        const nV = ZV.length();
        if (nV < tV.e) return fV.oB(XV), bV.Distance(VV, XV);
        ZV.normalizeFromLength(nV);
        let eV = cV.length();
        if (eV < tV.e) return fV.oB(XV), 0;
        cV.normalizeFromLength(eV);
        const sV = bV.Dot(ZV, cV),
          YV = wV.hL[5],
          UV = wV.hL[6];
        YV.oB(ZV).scaleInPlace(-eV * sV), UV.oB(VV).addInPlace(YV);
        const CV = wV.hL[4],
          lV = wV.hL[5],
          EV = wV.hL[7],
          OV = wV.hL[8];
        CV.oB(IV).scaleInPlace(1 / kV), OV.oB(gV).scaleInPlace(1 / LV), CV.addInPlace(OV).scaleInPlace(-1), lV.oB(IV).scaleInPlace(-1 / kV), OV.oB(jV).scaleInPlace(1 / TV), lV.addInPlace(OV).scaleInPlace(-1), EV.oB(jV).scaleInPlace(-1 / TV), OV.oB(gV).scaleInPlace(-1 / LV), EV.addInPlace(OV).scaleInPlace(-1);
        const FV = wV.hL[9];
        let KV;
        FV.oB(UV).UgV(XV), bV.CrossToRef(CV, FV, OV), KV = bV.Dot(OV, ZV);
        const rV = KV;
        FV.oB(UV).UgV(PV), bV.CrossToRef(lV, FV, OV), KV = bV.Dot(OV, ZV);
        const WV = KV;
        FV.oB(UV).UgV(pV), bV.CrossToRef(EV, FV, OV), KV = bV.Dot(OV, ZV);
        const dV = KV,
          aV = wV.hL[10];
        let iV, zV;
        rV > 0 && WV < 0 ? (aV.oB(IV), iV = XV, zV = PV) : WV > 0 && dV < 0 ? (aV.oB(jV), iV = PV, zV = pV) : (aV.oB(gV).scaleInPlace(-1), iV = pV, zV = XV);
        const uV = wV.hL[9],
          vV = wV.hL[4];
        iV.subtractToRef(UV, OV), zV.subtractToRef(UV, uV), bV.CrossToRef(OV, uV, vV);
        if (!(bV.Dot(vV, ZV) < 0)) return fV.oB(UV), Math.abs(eV * sV);
        const DV = wV.hL[5];
        bV.CrossToRef(aV, vV, DV), DV.normalize();
        const BV = wV.hL[9];
        BV.oB(iV).UgV(UV);
        const QV = BV.length();
        if (QV < tV.e) return fV.oB(iV), bV.Distance(VV, iV);
        BV.normalizeFromLength(QV);
        const oV = bV.Dot(DV, BV),
          hV = wV.hL[7];
        hV.oB(UV).addInPlace(DV.scaleInPlace(QV * oV)), OV.oB(hV).UgV(iV), eV = aV.length(), aV.normalizeFromLength(eV);
        let qV = bV.Dot(OV, aV) / Math.max(eV, tV.e);
        return qV = (0, SV.Clamp)(qV, 0, 1), hV.oB(iV).addInPlace(aV.scaleInPlace(qV * eV)), fV.oB(hV), bV.Distance(VV, hV)
      }
      static Center(VV, XV) {
        return bV.CenterToRef(VV, XV, bV.Zero())
      }
      static CenterToRef(VV, XV, PV) {
        return PV.IPV((VV._x + XV._x) / 2, (VV._y + XV._y) / 2, (VV._z + XV._z) / 2)
      }
      static RotationFromAxis(VV, XV, PV) {
        const tV = new bV;
        return bV.RotationFromAxisToRef(VV, XV, PV, tV), tV
      }
      static RotationFromAxisToRef(VV, XV, PV, tV) {
        const pV = wV.Quaternion[0];
        return LV.RotationQuaternionFromAxisToRef(VV, XV, PV, pV), pV.toEulerAnglesToRef(tV), tV
      }
    }
    bV._V8PerformanceHack = new bV(.5, .5, .5), bV._UpReadOnly = bV.Up(), bV._DownReadOnly = bV.Down(), bV._LeftHandedForwardReadOnly = bV.Forward(!1), bV._RightHandedForwardReadOnly = bV.Forward(!0), bV._LeftHandedBackwardReadOnly = bV.Backward(!1), bV._RightHandedBackwardReadOnly = bV.Backward(!0), bV._RightReadOnly = bV.Right(), bV._LeftReadOnly = bV.Left(), bV._ZeroReadOnly = bV.Zero(), bV._OneReadOnly = bV.One();
    class kV {
      get x() {
        return this._x
      }
      set x(VV) {
        this._x = VV, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(VV) {
        this._y = VV, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(VV) {
        this._z = VV, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(VV) {
        this._w = VV, this._isDirty = !0
      }
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = VV, this._y = XV, this._z = PV, this._w = tV
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let VV = ZV(this._x);
        return VV = 397 * VV ^ ZV(this._y), VV = 397 * VV ^ ZV(this._z), VV = 397 * VV ^ ZV(this._w), VV
      }
      lfV() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(VV, XV) {
        return void 0 === XV && (XV = 0), VV[XV] = this._x, VV[XV + 1] = this._y, VV[XV + 2] = this._z, VV[XV + 3] = this._w, this
      }
      Xc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return kV.FromArrayToRef(VV, XV, this), this
      }
      addInPlace(VV) {
        return this.x += VV._x, this.y += VV._y, this.z += VV._z, this.w += VV._w, this
      }
      addInPlaceFromFloats(VV, XV, PV, tV) {
        return this.x += VV, this.y += XV, this.z += PV, this.w += tV, this
      }
      add(VV) {
        return new kV(this._x + VV.x, this._y + VV.y, this._z + VV.z, this._w + VV.w)
      }
      addToRef(VV, XV) {
        return XV.x = this._x + VV.x, XV.y = this._y + VV.y, XV.z = this._z + VV.z, XV.w = this._w + VV.w, XV
      }
      UgV(VV) {
        return this.x -= VV.x, this.y -= VV.y, this.z -= VV.z, this.w -= VV.w, this
      }
      subtract(VV) {
        return new kV(this._x - VV.x, this._y - VV.y, this._z - VV.z, this._w - VV.w)
      }
      subtractToRef(VV, XV) {
        return XV.x = this._x - VV.x, XV.y = this._y - VV.y, XV.z = this._z - VV.z, XV.w = this._w - VV.w, XV
      }
      subtractFromFloats(VV, XV, PV, tV) {
        return new kV(this._x - VV, this._y - XV, this._z - PV, this._w - tV)
      }
      subtractFromFloatsToRef(VV, XV, PV, tV, pV) {
        return pV.x = this._x - VV, pV.y = this._y - XV, pV.z = this._z - PV, pV.w = this._w - tV, pV
      }
      GL() {
        return new kV(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(VV) {
        return VV.x = -this._x, VV.y = -this._y, VV.z = -this._z, VV.w = -this._w, VV
      }
      scaleInPlace(VV) {
        return this.x *= VV, this.y *= VV, this.z *= VV, this.w *= VV, this
      }
      scale(VV) {
        return new kV(this._x * VV, this._y * VV, this._z * VV, this._w * VV)
      }
      scaleToRef(VV, XV) {
        return XV.x = this._x * VV, XV.y = this._y * VV, XV.z = this._z * VV, XV.w = this._w * VV, XV
      }
      scaleAndAddToRef(VV, XV) {
        return XV.x += this._x * VV, XV.y += this._y * VV, XV.z += this._z * VV, XV.w += this._w * VV, XV
      }
      equals(VV) {
        return VV && this._x === VV.x && this._y === VV.y && this._z === VV.z && this._w === VV.w
      }
      equalsWithEpsilon(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.e;
        return VV && (0, SV.WithinEpsilon)(this._x, VV.x, XV) && (0, SV.WithinEpsilon)(this._y, VV.y, XV) && (0, SV.WithinEpsilon)(this._z, VV.z, XV) && (0, SV.WithinEpsilon)(this._w, VV.w, XV)
      }
      mgV(VV, XV, PV, tV) {
        return this._x === VV && this._y === XV && this._z === PV && this._w === tV
      }
      multiplyInPlace(VV) {
        return this.x *= VV.x, this.y *= VV.y, this.z *= VV.z, this.w *= VV.w, this
      }
      multiply(VV) {
        return new kV(this._x * VV.x, this._y * VV.y, this._z * VV.z, this._w * VV.w)
      }
      multiplyToRef(VV, XV) {
        return XV.x = this._x * VV.x, XV.y = this._y * VV.y, XV.z = this._z * VV.z, XV.w = this._w * VV.w, XV
      }
      multiplyByFloats(VV, XV, PV, tV) {
        return new kV(this._x * VV, this._y * XV, this._z * PV, this._w * tV)
      }
      divide(VV) {
        return new kV(this._x / VV.x, this._y / VV.y, this._z / VV.z, this._w / VV.w)
      }
      divideToRef(VV, XV) {
        return XV.x = this._x / VV.x, XV.y = this._y / VV.y, XV.z = this._z / VV.z, XV.w = this._w / VV.w, XV
      }
      divideInPlace(VV) {
        return this.divideToRef(VV, this)
      }
      minimizeInPlace(VV) {
        return VV.x < this._x && (this.x = VV.x), VV.y < this._y && (this.y = VV.y), VV.z < this._z && (this.z = VV.z), VV.w < this._w && (this.w = VV.w), this
      }
      maximizeInPlace(VV) {
        return VV.x > this._x && (this.x = VV.x), VV.y > this._y && (this.y = VV.y), VV.z > this._z && (this.z = VV.z), VV.w > this._w && (this.w = VV.w), this
      }
      minimizeInPlaceFromFloats(VV, XV, PV, tV) {
        return this.x = Math.min(VV, this._x), this.y = Math.min(XV, this._y), this.z = Math.min(PV, this._z), this.w = Math.min(tV, this._w), this
      }
      maximizeInPlaceFromFloats(VV, XV, PV, tV) {
        return this.x = Math.max(VV, this._x), this.y = Math.max(XV, this._y), this.z = Math.max(PV, this._z), this.w = Math.max(tV, this._w), this
      }
      floorToRef(VV) {
        return VV.x = Math.floor(this._x), VV.y = Math.floor(this._y), VV.z = Math.floor(this._z), VV.w = Math.floor(this._w), VV
      }
      floor() {
        return new kV(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(VV) {
        return VV.x = this._x - Math.floor(this._x), VV.y = this._y - Math.floor(this._y), VV.z = this._z - Math.floor(this._z), VV.w = this._w - Math.floor(this._w), VV
      }
      fract() {
        return new kV(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(VV) {
        return 0 === VV || 1 === VV ? this : this.scaleInPlace(1 / VV)
      }
      normalizeToNew() {
        return this.normalizeToRef(new kV)
      }
      normalizeToRef(VV) {
        const XV = this.length();
        return 0 === XV || 1 === XV ? (VV.x = this._x, VV.y = this._y, VV.z = this._z, VV.w = this._w, VV) : this.scaleToRef(1 / XV, VV)
      }
      toVector3() {
        return new bV(this._x, this._y, this._z)
      }
      clone() {
        return new kV(this._x, this._y, this._z, this._w)
      }
      oB(VV) {
        return this.x = VV.x, this.y = VV.y, this.z = VV.z, this.w = VV.w, this
      }
      IPV(VV, XV, PV, tV) {
        return this.x = VV, this.y = XV, this.z = PV, this.w = tV, this
      }
      set(VV, XV, PV, tV) {
        return this.IPV(VV, XV, PV, tV)
      }
      KXV(VV) {
        return this.x = this.y = this.z = this.w = VV, this
      }
      dot(VV) {
        return this._x * VV.x + this._y * VV.y + this._z * VV.z + this._w * VV.w
      }
      static FromArray(VV, XV) {
        return XV || (XV = 0), new kV(VV[XV], VV[XV + 1], VV[XV + 2], VV[XV + 3])
      }
      static FromArrayToRef(VV, XV, PV) {
        return PV.x = VV[XV], PV.y = VV[XV + 1], PV.z = VV[XV + 2], PV.w = VV[XV + 3], PV
      }
      static FromFloatArrayToRef(VV, XV, PV) {
        return kV.FromArrayToRef(VV, XV, PV), PV
      }
      static FromFloatsToRef(VV, XV, PV, tV, pV) {
        return pV.x = VV, pV.y = XV, pV.z = PV, pV.w = tV, pV
      }
      static Zero() {
        return new kV(0, 0, 0, 0)
      }
      static One() {
        return new kV(1, 1, 1, 1)
      }
      static Random() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new kV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
      }
      static RandomToRef() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        return PV.x = (0, SV.RandomRange)(VV, XV), PV.y = (0, SV.RandomRange)(VV, XV), PV.z = (0, SV.RandomRange)(VV, XV), PV.w = (0, SV.RandomRange)(VV, XV), PV
      }
      static Clamp(VV, XV, PV) {
        return kV.ClampToRef(VV, XV, PV, new kV)
      }
      static ClampToRef(VV, XV, PV, tV) {
        return tV.x = (0, SV.Clamp)(VV.x, XV.x, PV.x), tV.y = (0, SV.Clamp)(VV.y, XV.y, PV.y), tV.z = (0, SV.Clamp)(VV.z, XV.z, PV.z), tV.w = (0, SV.Clamp)(VV.w, XV.w, PV.w), tV
      }
      static CheckExtends(VV, XV, PV) {
        XV.minimizeInPlace(VV), PV.maximizeInPlace(VV)
      }
      static get ZeroReadOnly() {
        return kV._ZeroReadOnly
      }
      static Normalize(VV) {
        return kV.NormalizeToRef(VV, new kV)
      }
      static NormalizeToRef(VV, XV) {
        return VV.normalizeToRef(XV), XV
      }
      static Minimize(VV, XV) {
        const PV = new kV;
        return PV.oB(VV), PV.minimizeInPlace(XV), PV
      }
      static Maximize(VV, XV) {
        const PV = new kV;
        return PV.oB(VV), PV.maximizeInPlace(XV), PV
      }
      static Distance(VV, XV) {
        return Math.sqrt(kV.DistanceSquared(VV, XV))
      }
      static DistanceSquared(VV, XV) {
        const PV = VV.x - XV.x,
          tV = VV.y - XV.y,
          pV = VV.z - XV.z,
          fV = VV.w - XV.w;
        return PV * PV + tV * tV + pV * pV + fV * fV
      }
      static Center(VV, XV) {
        return kV.CenterToRef(VV, XV, new kV)
      }
      static CenterToRef(VV, XV, PV) {
        return PV.x = (VV.x + XV.x) / 2, PV.y = (VV.y + XV.y) / 2, PV.z = (VV.z + XV.z) / 2, PV.w = (VV.w + XV.w) / 2, PV
      }
      static TransformCoordinates(VV, XV) {
        return kV.TransformCoordinatesToRef(VV, XV, new kV)
      }
      static TransformCoordinatesToRef(VV, XV, PV) {
        return kV.TransformCoordinatesFromFloatsToRef(VV._x, VV._y, VV._z, XV, PV), PV
      }
      static TransformCoordinatesFromFloatsToRef(VV, XV, PV, tV, pV) {
        const fV = tV.m,
          IV = VV * fV[0] + XV * fV[4] + PV * fV[8] + fV[12],
          SV = VV * fV[1] + XV * fV[5] + PV * fV[9] + fV[13],
          gV = VV * fV[2] + XV * fV[6] + PV * fV[10] + fV[14],
          jV = VV * fV[3] + XV * fV[7] + PV * fV[11] + fV[15];
        return pV.x = IV, pV.y = SV, pV.z = gV, pV.w = jV, pV
      }
      static TransformNormal(VV, XV) {
        return kV.TransformNormalToRef(VV, XV, new kV)
      }
      static TransformNormalToRef(VV, XV, PV) {
        const tV = XV.m,
          pV = VV.x * tV[0] + VV.y * tV[4] + VV.z * tV[8],
          fV = VV.x * tV[1] + VV.y * tV[5] + VV.z * tV[9],
          IV = VV.x * tV[2] + VV.y * tV[6] + VV.z * tV[10];
        return PV.x = pV, PV.y = fV, PV.z = IV, PV.w = VV.w, PV
      }
      static TransformNormalFromFloatsToRef(VV, XV, PV, tV, pV, fV) {
        const IV = pV.m;
        return fV.x = VV * IV[0] + XV * IV[4] + PV * IV[8], fV.y = VV * IV[1] + XV * IV[5] + PV * IV[9], fV.z = VV * IV[2] + XV * IV[6] + PV * IV[10], fV.w = tV, fV
      }
      static FromVector3(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new kV(VV._x, VV._y, VV._z, XV)
      }
      static Dot(VV, XV) {
        return VV.x * XV.x + VV.y * XV.y + VV.z * XV.z + VV.w * XV.w
      }
    }
    kV._V8PerformanceHack = new kV(.5, .5, .5, .5), kV._ZeroReadOnly = kV.Zero();
    class LV {
      get x() {
        return this._x
      }
      set x(VV) {
        this._x = VV, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(VV) {
        this._y = VV, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(VV) {
        this._z = VV, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(VV) {
        this._w = VV, this._isDirty = !0
      }
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = VV, this._y = XV, this._z = PV, this._w = tV
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let VV = ZV(this._x);
        return VV = 397 * VV ^ ZV(this._y), VV = 397 * VV ^ ZV(this._z), VV = 397 * VV ^ ZV(this._w), VV
      }
      lfV() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return VV[XV] = this._x, VV[XV + 1] = this._y, VV[XV + 2] = this._z, VV[XV + 3] = this._w, this
      }
      Xc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return LV.FromArrayToRef(VV, XV, this)
      }
      equals(VV) {
        return VV && this._x === VV._x && this._y === VV._y && this._z === VV._z && this._w === VV._w
      }
      equalsWithEpsilon(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.e;
        return VV && (0, SV.WithinEpsilon)(this._x, VV._x, XV) && (0, SV.WithinEpsilon)(this._y, VV._y, XV) && (0, SV.WithinEpsilon)(this._z, VV._z, XV) && (0, SV.WithinEpsilon)(this._w, VV._w, XV)
      }
      isApprox(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.e;
        return VV && ((0, SV.WithinEpsilon)(this._x, VV._x, XV) && (0, SV.WithinEpsilon)(this._y, VV._y, XV) && (0, SV.WithinEpsilon)(this._z, VV._z, XV) && (0, SV.WithinEpsilon)(this._w, VV._w, XV) || (0, SV.WithinEpsilon)(this._x, -VV._x, XV) && (0, SV.WithinEpsilon)(this._y, -VV._y, XV) && (0, SV.WithinEpsilon)(this._z, -VV._z, XV) && (0, SV.WithinEpsilon)(this._w, -VV._w, XV))
      }
      clone() {
        return new LV(this._x, this._y, this._z, this._w)
      }
      oB(VV) {
        return this._x = VV._x, this._y = VV._y, this._z = VV._z, this._w = VV._w, this._isDirty = !0, this
      }
      IPV(VV, XV, PV, tV) {
        return this._x = VV, this._y = XV, this._z = PV, this._w = tV, this._isDirty = !0, this
      }
      set(VV, XV, PV, tV) {
        return this.IPV(VV, XV, PV, tV)
      }
      KXV(VV) {
        return this.IPV(VV, VV, VV, VV)
      }
      add(VV) {
        return new LV(this._x + VV._x, this._y + VV._y, this._z + VV._z, this._w + VV._w)
      }
      addInPlace(VV) {
        return this._x += VV._x, this._y += VV._y, this._z += VV._z, this._w += VV._w, this._isDirty = !0, this
      }
      addToRef(VV, XV) {
        return XV._x = this._x + VV._x, XV._y = this._y + VV._y, XV._z = this._z + VV._z, XV._w = this._w + VV._w, XV._isDirty = !0, XV
      }
      addInPlaceFromFloats(VV, XV, PV, tV) {
        return this._x += VV, this._y += XV, this._z += PV, this._w += tV, this._isDirty = !0, this
      }
      subtractToRef(VV, XV) {
        return XV._x = this._x - VV._x, XV._y = this._y - VV._y, XV._z = this._z - VV._z, XV._w = this._w - VV._w, XV._isDirty = !0, XV
      }
      subtractFromFloats(VV, XV, PV, tV) {
        return this.subtractFromFloatsToRef(VV, XV, PV, tV, new LV)
      }
      subtractFromFloatsToRef(VV, XV, PV, tV, pV) {
        return pV._x = this._x - VV, pV._y = this._y - XV, pV._z = this._z - PV, pV._w = this._w - tV, pV._isDirty = !0, pV
      }
      subtract(VV) {
        return new LV(this._x - VV._x, this._y - VV._y, this._z - VV._z, this._w - VV._w)
      }
      UgV(VV) {
        return this._x -= VV._x, this._y -= VV._y, this._z -= VV._z, this._w -= VV._w, this._isDirty = !0, this
      }
      scale(VV) {
        return new LV(this._x * VV, this._y * VV, this._z * VV, this._w * VV)
      }
      scaleToRef(VV, XV) {
        return XV._x = this._x * VV, XV._y = this._y * VV, XV._z = this._z * VV, XV._w = this._w * VV, XV._isDirty = !0, XV
      }
      scaleInPlace(VV) {
        return this._x *= VV, this._y *= VV, this._z *= VV, this._w *= VV, this._isDirty = !0, this
      }
      scaleAndAddToRef(VV, XV) {
        return XV._x += this._x * VV, XV._y += this._y * VV, XV._z += this._z * VV, XV._w += this._w * VV, XV._isDirty = !0, XV
      }
      multiply(VV) {
        const XV = new LV(0, 0, 0, 1);
        return this.multiplyToRef(VV, XV), XV
      }
      multiplyToRef(VV, XV) {
        const PV = this._x * VV._w + this._y * VV._z - this._z * VV._y + this._w * VV._x,
          tV = -this._x * VV._z + this._y * VV._w + this._z * VV._x + this._w * VV._y,
          pV = this._x * VV._y - this._y * VV._x + this._z * VV._w + this._w * VV._z,
          fV = -this._x * VV._x - this._y * VV._y - this._z * VV._z + this._w * VV._w;
        return XV.IPV(PV, tV, pV, fV), XV
      }
      multiplyInPlace(VV) {
        return this.multiplyToRef(VV, this)
      }
      multiplyByFloats(VV, XV, PV, tV) {
        return this._x *= VV, this._y *= XV, this._z *= PV, this._w *= tV, this._isDirty = !0, this
      }
      divide(VV) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(VV, XV) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(VV) {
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
      GL() {
        return this.negateToRef(new LV)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(VV) {
        return VV._x = -this._x, VV._y = -this._y, VV._z = -this._z, VV._w = -this._w, VV._isDirty = !0, VV
      }
      mgV(VV, XV, PV, tV) {
        return this._x === VV && this._y === XV && this._z === PV && this._w === tV
      }
      floorToRef(VV) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(VV) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(VV) {
        return VV.IPV(-this._x, -this._y, -this._z, this._w), VV
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new LV(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const VV = this.conjugate(),
          XV = this.lengthSquared();
        return 0 == XV || 1 == XV || VV.scaleInPlace(1 / XV), VV
      }
      invertInPlace() {
        this.conjugateInPlace();
        const VV = this.lengthSquared();
        return 0 == VV || 1 == VV || this.scaleInPlace(1 / VV), this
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
      normalizeFromLength(VV) {
        return 0 === VV || 1 === VV ? this : this.scaleInPlace(1 / VV)
      }
      normalizeToNew() {
        const VV = new LV(0, 0, 0, 1);
        return this.normalizeToRef(VV), VV
      }
      normalizeToRef(VV) {
        const XV = this.length();
        return 0 === XV || 1 === XV ? VV.IPV(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / XV, VV)
      }
      toEulerAngles() {
        const VV = bV.Zero();
        return this.toEulerAnglesToRef(VV), VV
      }
      toEulerAnglesToRef(VV) {
        const XV = this._z,
          PV = this._x,
          tV = this._y,
          pV = this._w,
          fV = tV * XV - PV * pV,
          IV = .4999999;
        if (fV < -IV) VV._y = 2 * Math.atan2(tV, pV), VV._x = Math.PI / 2, VV._z = 0, VV._isDirty = !0;
        else if (fV > IV) VV._y = 2 * Math.atan2(tV, pV), VV._x = -Math.PI / 2, VV._z = 0, VV._isDirty = !0;
        else {
          const IV = pV * pV,
            SV = XV * XV,
            gV = PV * PV,
            jV = tV * tV;
          VV._z = Math.atan2(2 * (PV * tV + XV * pV), -SV - gV + jV + IV), VV._x = Math.asin(-2 * fV), VV._y = Math.atan2(2 * (XV * PV + tV * pV), SV - gV - jV + IV), VV._isDirty = !0
        }
        return VV
      }
      toAlphaBetaGammaToRef(VV) {
        const XV = this._z,
          PV = this._x,
          tV = this._y,
          pV = this._w,
          fV = Math.sqrt(PV * PV + tV * tV),
          IV = Math.sqrt(XV * XV + pV * pV),
          SV = 2 * Math.atan2(fV, IV),
          gV = 2 * Math.atan2(XV, pV),
          jV = 2 * Math.atan2(tV, PV),
          ZV = (gV + jV) / 2,
          cV = (gV - jV) / 2;
        return VV.set(cV, SV, ZV), VV
      }
      toRotationMatrix(VV) {
        return TV.FromQuaternionToRef(this, VV), VV
      }
      fromRotationMatrix(VV) {
        return LV.FromRotationMatrixToRef(VV, this), this
      }
      dot(VV) {
        return this._x * VV._x + this._y * VV._y + this._z * VV._z + this._w * VV._w
      }
      toAxisAngle() {
        const VV = bV.Zero();
        return {
          axis: VV,
          angle: this.toAxisAngleToRef(VV)
        }
      }
      toAxisAngleToRef(VV) {
        let XV;
        const PV = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          tV = this._w;
        return PV > 0 ? (XV = 2 * Math.atan2(PV, tV), VV.set(this._x / PV, this._y / PV, this._z / PV)) : (XV = 0, VV.set(1, 0, 0)), XV
      }
      static FromRotationMatrix(VV) {
        const XV = new LV;
        return LV.FromRotationMatrixToRef(VV, XV), XV
      }
      static FromRotationMatrixToRef(VV, XV) {
        const PV = VV.m,
          tV = PV[0],
          pV = PV[4],
          fV = PV[8],
          IV = PV[1],
          SV = PV[5],
          gV = PV[9],
          jV = PV[2],
          ZV = PV[6],
          cV = PV[10],
          bV = tV + SV + cV;
        let kV;
        return bV > 0 ? (kV = .5 / Math.sqrt(bV + 1), XV._w = .25 / kV, XV._x = (ZV - gV) * kV, XV._y = (fV - jV) * kV, XV._z = (IV - pV) * kV, XV._isDirty = !0) : tV > SV && tV > cV ? (kV = 2 * Math.sqrt(1 + tV - SV - cV), XV._w = (ZV - gV) / kV, XV._x = .25 * kV, XV._y = (pV + IV) / kV, XV._z = (fV + jV) / kV, XV._isDirty = !0) : SV > cV ? (kV = 2 * Math.sqrt(1 + SV - tV - cV), XV._w = (fV - jV) / kV, XV._x = (pV + IV) / kV, XV._y = .25 * kV, XV._z = (gV + ZV) / kV, XV._isDirty = !0) : (kV = 2 * Math.sqrt(1 + cV - tV - SV), XV._w = (IV - pV) / kV, XV._x = (fV + jV) / kV, XV._y = (gV + ZV) / kV, XV._z = .25 * kV, XV._isDirty = !0), XV
      }
      static Dot(VV, XV) {
        return VV._x * XV._x + VV._y * XV._y + VV._z * XV._z + VV._w * XV._w
      }
      static AreClose(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const tV = LV.Dot(VV, XV);
        return 1 - tV * tV <= PV
      }
      static SmoothToRef(VV, XV, PV, tV, pV) {
        let fV = 0 === tV ? 1 : PV / tV;
        return fV = (0, SV.Clamp)(fV, 0, 1), LV.SlerpToRef(VV, XV, fV, pV), pV
      }
      static Zero() {
        return new LV(0, 0, 0, 0)
      }
      static Inverse(VV) {
        return new LV(-VV._x, -VV._y, -VV._z, VV._w)
      }
      static InverseToRef(VV, XV) {
        return XV.set(-VV._x, -VV._y, -VV._z, VV._w), XV
      }
      static Identity() {
        return new LV(0, 0, 0, 1)
      }
      static IsIdentity(VV) {
        return VV && 0 === VV._x && 0 === VV._y && 0 === VV._z && 1 === VV._w
      }
      static RotationAxis(VV, XV) {
        return LV.RotationAxisToRef(VV, XV, new LV)
      }
      static RotationAxisToRef(VV, XV, PV) {
        PV._w = Math.cos(XV / 2);
        const tV = Math.sin(XV / 2) / VV.length();
        return PV._x = VV._x * tV, PV._y = VV._y * tV, PV._z = VV._z * tV, PV._isDirty = !0, PV
      }
      static FromArray(VV, XV) {
        return XV || (XV = 0), new LV(VV[XV], VV[XV + 1], VV[XV + 2], VV[XV + 3])
      }
      static FromArrayToRef(VV, XV, PV) {
        return PV._x = VV[XV], PV._y = VV[XV + 1], PV._z = VV[XV + 2], PV._w = VV[XV + 3], PV._isDirty = !0, PV
      }
      static FromFloatsToRef(VV, XV, PV, tV, pV) {
        return pV.IPV(VV, XV, PV, tV), pV
      }
      static FromEulerAngles(VV, XV, PV) {
        const tV = new LV;
        return LV.RotationYawPitchRollToRef(XV, VV, PV, tV), tV
      }
      static FromEulerAnglesToRef(VV, XV, PV, tV) {
        return LV.RotationYawPitchRollToRef(XV, VV, PV, tV), tV
      }
      static FromEulerVector(VV) {
        const XV = new LV;
        return LV.RotationYawPitchRollToRef(VV._y, VV._x, VV._z, XV), XV
      }
      static FromEulerVectorToRef(VV, XV) {
        return LV.RotationYawPitchRollToRef(VV._y, VV._x, VV._z, XV), XV
      }
      static FromUnitVectorsToRef(VV, XV, PV) {
        let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tV.e;
        const fV = bV.Dot(VV, XV) + 1;
        return fV < pV ? Math.abs(VV.x) > Math.abs(VV.z) ? PV.set(-VV.y, VV.x, 0, 0) : PV.set(0, -VV.z, VV.y, 0) : (bV.CrossToRef(VV, XV, nV.hL[0]), PV.set(nV.hL[0].x, nV.hL[0].y, nV.hL[0].z, fV)), PV.normalize()
      }
      static RotationYawPitchRoll(VV, XV, PV) {
        const tV = new LV;
        return LV.RotationYawPitchRollToRef(VV, XV, PV, tV), tV
      }
      static RotationYawPitchRollToRef(VV, XV, PV, tV) {
        const pV = .5 * PV,
          fV = .5 * XV,
          IV = .5 * VV,
          SV = Math.sin(pV),
          gV = Math.cos(pV),
          jV = Math.sin(fV),
          ZV = Math.cos(fV),
          cV = Math.sin(IV),
          bV = Math.cos(IV);
        return tV._x = bV * jV * gV + cV * ZV * SV, tV._y = cV * ZV * gV - bV * jV * SV, tV._z = bV * ZV * SV - cV * jV * gV, tV._w = bV * ZV * gV + cV * jV * SV, tV._isDirty = !0, tV
      }
      static RotationAlphaBetaGamma(VV, XV, PV) {
        const tV = new LV;
        return LV.RotationAlphaBetaGammaToRef(VV, XV, PV, tV), tV
      }
      static RotationAlphaBetaGammaToRef(VV, XV, PV, tV) {
        const pV = .5 * (PV + VV),
          fV = .5 * (PV - VV),
          IV = .5 * XV;
        return tV._x = Math.cos(fV) * Math.sin(IV), tV._y = Math.sin(fV) * Math.sin(IV), tV._z = Math.sin(pV) * Math.cos(IV), tV._w = Math.cos(pV) * Math.cos(IV), tV._isDirty = !0, tV
      }
      static RotationQuaternionFromAxis(VV, XV, PV) {
        const tV = new LV(0, 0, 0, 0);
        return LV.RotationQuaternionFromAxisToRef(VV, XV, PV, tV), tV
      }
      static RotationQuaternionFromAxisToRef(VV, XV, PV, tV) {
        const pV = wV.Matrix[0];
        return VV = VV.normalizeToRef(wV.hL[0]), XV = XV.normalizeToRef(wV.hL[1]), PV = PV.normalizeToRef(wV.hL[2]), TV.FromXYZAxesToRef(VV, XV, PV, pV), LV.FromRotationMatrixToRef(pV, tV), tV
      }
      static FromLookDirectionLH(VV, XV) {
        const PV = new LV;
        return LV.FromLookDirectionLHToRef(VV, XV, PV), PV
      }
      static FromLookDirectionLHToRef(VV, XV, PV) {
        const tV = wV.Matrix[0];
        return TV.LookDirectionLHToRef(VV, XV, tV), LV.FromRotationMatrixToRef(tV, PV), PV
      }
      static FromLookDirectionRH(VV, XV) {
        const PV = new LV;
        return LV.FromLookDirectionRHToRef(VV, XV, PV), PV
      }
      static FromLookDirectionRHToRef(VV, XV, PV) {
        const tV = wV.Matrix[0];
        return TV.LookDirectionRHToRef(VV, XV, tV), LV.FromRotationMatrixToRef(tV, PV)
      }
      static Slerp(VV, XV, PV) {
        const tV = LV.Identity();
        return LV.SlerpToRef(VV, XV, PV, tV), tV
      }
      static SlerpToRef(VV, XV, PV, tV) {
        let pV, fV, IV = VV._x * XV._x + VV._y * XV._y + VV._z * XV._z + VV._w * XV._w,
          SV = !1;
        if (IV < 0 && (SV = !0, IV = -IV), IV > .999999) fV = 1 - PV, pV = SV ? -PV : PV;
        else {
          const VV = Math.acos(IV),
            XV = 1 / Math.sin(VV);
          fV = Math.sin((1 - PV) * VV) * XV, pV = SV ? -Math.sin(PV * VV) * XV : Math.sin(PV * VV) * XV
        }
        return tV._x = fV * VV._x + pV * XV._x, tV._y = fV * VV._y + pV * XV._y, tV._z = fV * VV._z + pV * XV._z, tV._w = fV * VV._w + pV * XV._w, tV._isDirty = !0, tV
      }
      static Hermite(VV, XV, PV, tV, pV) {
        const fV = pV * pV,
          IV = pV * fV,
          SV = 2 * IV - 3 * fV + 1,
          gV = -2 * IV + 3 * fV,
          jV = IV - 2 * fV + pV,
          ZV = IV - fV,
          cV = VV._x * SV + PV._x * gV + XV._x * jV + tV._x * ZV,
          bV = VV._y * SV + PV._y * gV + XV._y * jV + tV._y * ZV,
          kV = VV._z * SV + PV._z * gV + XV._z * jV + tV._z * ZV,
          TV = VV._w * SV + PV._w * gV + XV._w * jV + tV._w * ZV;
        return new LV(cV, bV, kV, TV)
      }
      static Hermite1stDerivative(VV, XV, PV, tV, pV) {
        const fV = new LV;
        return this.Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV), fV
      }
      static Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV) {
        const IV = pV * pV;
        return fV._x = 6 * (IV - pV) * VV._x + (3 * IV - 4 * pV + 1) * XV._x + 6 * (-IV + pV) * PV._x + (3 * IV - 2 * pV) * tV._x, fV._y = 6 * (IV - pV) * VV._y + (3 * IV - 4 * pV + 1) * XV._y + 6 * (-IV + pV) * PV._y + (3 * IV - 2 * pV) * tV._y, fV._z = 6 * (IV - pV) * VV._z + (3 * IV - 4 * pV + 1) * XV._z + 6 * (-IV + pV) * PV._z + (3 * IV - 2 * pV) * tV._z, fV._w = 6 * (IV - pV) * VV._w + (3 * IV - 4 * pV + 1) * XV._w + 6 * (-IV + pV) * PV._w + (3 * IV - 2 * pV) * tV._w, fV._isDirty = !0, fV
      }
      static Normalize(VV) {
        const XV = LV.Zero();
        return LV.NormalizeToRef(VV, XV), XV
      }
      static NormalizeToRef(VV, XV) {
        return VV.normalizeToRef(XV), XV
      }
      static Clamp(VV, XV, PV) {
        const tV = new LV;
        return LV.ClampToRef(VV, XV, PV, tV), tV
      }
      static ClampToRef(VV, XV, PV, tV) {
        return tV.IPV((0, SV.Clamp)(VV.x, XV.x, PV.x), (0, SV.Clamp)(VV.y, XV.y, PV.y), (0, SV.Clamp)(VV.z, XV.z, PV.z), (0, SV.Clamp)(VV.w, XV.w, PV.w))
      }
      static Random() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new LV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
      }
      static RandomToRef() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).IPV((0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV), (0, SV.RandomRange)(VV, XV))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(VV, XV) {
        return Math.sqrt(LV.DistanceSquared(VV, XV))
      }
      static DistanceSquared(VV, XV) {
        const PV = VV.x - XV.x,
          tV = VV.y - XV.y,
          pV = VV.z - XV.z,
          fV = VV.w - XV.w;
        return PV * PV + tV * tV + pV * pV + fV * fV
      }
      static Center(VV, XV) {
        return LV.CenterToRef(VV, XV, LV.Zero())
      }
      static CenterToRef(VV, XV, PV) {
        return PV.IPV((VV.x + XV.x) / 2, (VV.y + XV.y) / 2, (VV.z + XV.z) / 2, (VV.w + XV.w) / 2)
      }
    }
    LV._V8PerformanceHack = new LV(.5, .5, .5, .5);
    class TV {
      static get Use64Bits() {
        return fV.c.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = gV.m._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = VV, this._isIdentity3x2 = VV || PV, this._isIdentityDirty = !this._isIdentity && XV, this._isIdentity3x2Dirty = !this._isIdentity3x2 && tV
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, fV.c.MatrixTrackPrecisionChange && fV.c.MatrixTrackedMatrices.push(this), this._m = new fV.c.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const VV = this._m;
          this._isIdentity = 1 === VV[0] && 0 === VV[1] && 0 === VV[2] && 0 === VV[3] && 0 === VV[4] && 1 === VV[5] && 0 === VV[6] && 0 === VV[7] && 0 === VV[8] && 0 === VV[9] && 1 === VV[10] && 0 === VV[11] && 0 === VV[12] && 0 === VV[13] && 0 === VV[14] && 1 === VV[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const VV = this._m,
          XV = VV[0],
          PV = VV[1],
          tV = VV[2],
          pV = VV[3],
          fV = VV[4],
          IV = VV[5],
          SV = VV[6],
          gV = VV[7],
          jV = VV[8],
          ZV = VV[9],
          cV = VV[10],
          bV = VV[11],
          kV = VV[12],
          LV = VV[13],
          TV = VV[14],
          wV = VV[15],
          nV = cV * wV - TV * bV,
          eV = ZV * wV - LV * bV,
          sV = ZV * TV - LV * cV,
          YV = jV * wV - kV * bV,
          UV = jV * TV - cV * kV,
          CV = jV * LV - kV * ZV;
        return XV * +(IV * nV - SV * eV + gV * sV) + PV * -(fV * nV - SV * YV + gV * UV) + tV * +(fV * eV - IV * YV + gV * CV) + pV * -(fV * sV - IV * UV + SV * CV)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!VV) return this._m;
        const PV = this._m;
        for (let tV = 0; tV < 16; tV++) VV[XV + tV] = PV[tV];
        return this
      }
      lfV() {
        return this._m
      }
      Xc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return TV.FromArrayToRef(VV, XV, this)
      }
      IPV() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return TV.FromArrayToRef(XV, 0, this)
      }
      set() {
        const VV = this._m;
        for (let XV = 0; XV < 16; XV++) VV[XV] = XV < 0 || arguments.length <= XV ? void 0 : arguments[XV];
        return this.markAsUpdated(), this
      }
      KXV(VV) {
        const XV = this._m;
        for (let PV = 0; PV < 16; PV++) XV[PV] = VV;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return TV.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(VV) {
        const XV = new TV;
        return this.addToRef(VV, XV), XV
      }
      addToRef(VV, XV) {
        const PV = this._m,
          tV = XV._m,
          pV = VV.m;
        for (let fV = 0; fV < 16; fV++) tV[fV] = PV[fV] + pV[fV];
        return XV.markAsUpdated(), XV
      }
      addToSelf(VV) {
        const XV = this._m,
          PV = VV.m;
        return XV[0] += PV[0], XV[1] += PV[1], XV[2] += PV[2], XV[3] += PV[3], XV[4] += PV[4], XV[5] += PV[5], XV[6] += PV[6], XV[7] += PV[7], XV[8] += PV[8], XV[9] += PV[9], XV[10] += PV[10], XV[11] += PV[11], XV[12] += PV[12], XV[13] += PV[13], XV[14] += PV[14], XV[15] += PV[15], this.markAsUpdated(), this
      }
      addInPlace(VV) {
        const XV = this._m,
          PV = VV.m;
        for (let tV = 0; tV < 16; tV++) XV[tV] += PV[tV];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const VV = this._m;
        for (let XV = 0; XV < 16; XV++) VV[XV] += XV < 0 || arguments.length <= XV ? void 0 : arguments[XV];
        return this.markAsUpdated(), this
      }
      subtract(VV) {
        const XV = this._m,
          PV = VV.m;
        for (let tV = 0; tV < 16; tV++) XV[tV] -= PV[tV];
        return this.markAsUpdated(), this
      }
      subtractToRef(VV, XV) {
        const PV = this._m,
          tV = VV.m,
          pV = XV._m;
        for (let fV = 0; fV < 16; fV++) pV[fV] = PV[fV] - tV[fV];
        return XV.markAsUpdated(), XV
      }
      UgV(VV) {
        const XV = this._m,
          PV = VV.m;
        for (let tV = 0; tV < 16; tV++) XV[tV] -= PV[tV];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return this.subtractFromFloatsToRef(...XV, new TV)
      }
      subtractFromFloatsToRef() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        const tV = XV.pop(),
          pV = this._m,
          fV = tV._m,
          IV = XV;
        for (let SV = 0; SV < 16; SV++) fV[SV] = pV[SV] - IV[SV];
        return tV.markAsUpdated(), tV
      }
      invertToRef(VV) {
        return !0 === this._isIdentity ? (TV.IdentityToRef(VV), VV) : ((0, gV.g)(this, VV.lfV()) ? VV.markAsUpdated() : VV.oB(this), VV)
      }
      addAtIndex(VV, XV) {
        return this._m[VV] += XV, this.markAsUpdated(), this
      }
      multiplyAtIndex(VV, XV) {
        return this._m[VV] *= XV, this.markAsUpdated(), this
      }
      setTranslationFromFloats(VV, XV, PV) {
        return this._m[12] = VV, this._m[13] = XV, this._m[14] = PV, this.markAsUpdated(), this
      }
      addTranslationFromFloats(VV, XV, PV) {
        return this._m[12] += VV, this._m[13] += XV, this._m[14] += PV, this.markAsUpdated(), this
      }
      setTranslation(VV) {
        return this.setTranslationFromFloats(VV._x, VV._y, VV._z)
      }
      getTranslation() {
        return new bV(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(VV) {
        return VV.x = this._m[12], VV.y = this._m[13], VV.z = this._m[14], VV
      }
      removeRotationAndScaling() {
        const VV = this.m;
        return TV.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, VV[12], VV[13], VV[14], VV[15], this), this._updateIdentityStatus(0 === VV[12] && 0 === VV[13] && 0 === VV[14] && 1 === VV[15]), this
      }
      oB(VV) {
        VV.copyToArray(this._m);
        const XV = VV;
        return this.updateFlag = XV.updateFlag, this._updateIdentityStatus(XV._isIdentity, XV._isIdentityDirty, XV._isIdentity3x2, XV._isIdentity3x2Dirty), this
      }
      copyToArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, gV.c)(this, VV, XV), this
      }
      multiply(VV) {
        const XV = new TV;
        return this.multiplyToRef(VV, XV), XV
      }
      multiplyInPlace(VV) {
        const XV = this._m,
          PV = VV.m;
        for (let tV = 0; tV < 16; tV++) XV[tV] *= PV[tV];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const VV = this._m;
        for (let XV = 0; XV < 16; XV++) VV[XV] *= XV < 0 || arguments.length <= XV ? void 0 : arguments[XV];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        const tV = XV.pop(),
          pV = this._m,
          fV = tV._m,
          IV = XV;
        for (let SV = 0; SV < 16; SV++) fV[SV] = pV[SV] * IV[SV];
        return tV.markAsUpdated(), tV
      }
      multiplyToRef(VV, XV) {
        return this._isIdentity ? (XV.oB(VV), XV) : VV._isIdentity ? (XV.oB(this), XV) : (this.multiplyToArray(VV, XV._m, 0), XV.markAsUpdated(), XV)
      }
      multiplyToArray(VV, XV, PV) {
        return (0, gV.o)(this, VV, XV, PV), this
      }
      divide(VV) {
        return this.divideToRef(VV, new TV)
      }
      divideToRef(VV, XV) {
        const PV = this._m,
          tV = VV.m,
          pV = XV._m;
        for (let fV = 0; fV < 16; fV++) pV[fV] = PV[fV] / tV[fV];
        return XV.markAsUpdated(), XV
      }
      divideInPlace(VV) {
        const XV = this._m,
          PV = VV.m;
        for (let tV = 0; tV < 16; tV++) XV[tV] /= PV[tV];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(VV) {
        const XV = this._m,
          PV = VV.m;
        for (let tV = 0; tV < 16; tV++) XV[tV] = Math.min(XV[tV], PV[tV]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const VV = this._m;
        for (let XV = 0; XV < 16; XV++) VV[XV] = Math.min(VV[XV], XV < 0 || arguments.length <= XV ? void 0 : arguments[XV]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(VV) {
        const XV = this._m,
          PV = VV.m;
        for (let tV = 0; tV < 16; tV++) XV[tV] = Math.max(XV[tV], PV[tV]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const VV = this._m;
        for (let XV = 0; XV < 16; XV++) VV[XV] = Math.max(VV[XV], XV < 0 || arguments.length <= XV ? void 0 : arguments[XV]);
        return this.markAsUpdated(), this
      }
      GL() {
        return this.negateToRef(new TV)
      }
      negateInPlace() {
        const VV = this._m;
        for (let XV = 0; XV < 16; XV++) VV[XV] = -VV[XV];
        return this.markAsUpdated(), this
      }
      negateToRef(VV) {
        const XV = this._m,
          PV = VV._m;
        for (let tV = 0; tV < 16; tV++) PV[tV] = -XV[tV];
        return VV.markAsUpdated(), VV
      }
      equals(VV) {
        const XV = VV;
        if (!XV) return !1;
        if ((this._isIdentity || XV._isIdentity) && !this._isIdentityDirty && !XV._isIdentityDirty) return this._isIdentity && XV._isIdentity;
        const PV = this.m,
          tV = XV.m;
        return PV[0] === tV[0] && PV[1] === tV[1] && PV[2] === tV[2] && PV[3] === tV[3] && PV[4] === tV[4] && PV[5] === tV[5] && PV[6] === tV[6] && PV[7] === tV[7] && PV[8] === tV[8] && PV[9] === tV[9] && PV[10] === tV[10] && PV[11] === tV[11] && PV[12] === tV[12] && PV[13] === tV[13] && PV[14] === tV[14] && PV[15] === tV[15]
      }
      equalsWithEpsilon(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = this._m,
          tV = VV.m;
        for (let pV = 0; pV < 16; pV++)
          if (!(0, SV.WithinEpsilon)(PV[pV], tV[pV], XV)) return !1;
        return !0
      }
      mgV() {
        const VV = this._m;
        for (let XV = 0; XV < 16; XV++)
          if (VV[XV] != (XV < 0 || arguments.length <= XV ? void 0 : arguments[XV])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new TV)
      }
      floorToRef(VV) {
        const XV = this._m,
          PV = VV._m;
        for (let tV = 0; tV < 16; tV++) PV[tV] = Math.floor(XV[tV]);
        return VV.markAsUpdated(), VV
      }
      fract() {
        return this.fractToRef(new TV)
      }
      fractToRef(VV) {
        const XV = this._m,
          PV = VV._m;
        for (let tV = 0; tV < 16; tV++) PV[tV] = XV[tV] - Math.floor(XV[tV]);
        return VV.markAsUpdated(), VV
      }
      clone() {
        const VV = new TV;
        return VV.oB(this), VV
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let VV = ZV(this._m[0]);
        for (let XV = 1; XV < 16; XV++) VV = 397 * VV ^ ZV(this._m[XV]);
        return VV
      }
      decomposeToTransformNode(VV) {
        return VV.rotationQuaternion = VV.rotationQuaternion || new LV, this.decompose(VV.Ec, VV.rotationQuaternion, VV.position)
      }
      decompose(VV, XV, PV, tV) {
        let pV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return PV && PV.KXV(0), VV && VV.KXV(1), XV && XV.IPV(0, 0, 0, 1), !0;
        const fV = this._m;
        if (PV && PV.IPV(fV[12], fV[13], fV[14]), (VV = VV || wV.hL[0]).x = Math.sqrt(fV[0] * fV[0] + fV[1] * fV[1] + fV[2] * fV[2]), VV.y = Math.sqrt(fV[4] * fV[4] + fV[5] * fV[5] + fV[6] * fV[6]), VV.z = Math.sqrt(fV[8] * fV[8] + fV[9] * fV[9] + fV[10] * fV[10]), tV) {
          const XV = (pV ? tV.absoluteScaling.x : tV.Ec.x) < 0 ? -1 : 1,
            PV = (pV ? tV.absoluteScaling.y : tV.Ec.y) < 0 ? -1 : 1,
            fV = (pV ? tV.absoluteScaling.z : tV.Ec.z) < 0 ? -1 : 1;
          VV.x *= XV, VV.y *= PV, VV.z *= fV
        } else this.determinant() <= 0 && (VV.y *= -1);
        if (0 === VV._x || 0 === VV._y || 0 === VV._z) return XV && XV.IPV(0, 0, 0, 1), !1;
        if (XV) {
          const PV = 1 / VV._x,
            tV = 1 / VV._y,
            pV = 1 / VV._z;
          TV.FromValuesToRef(fV[0] * PV, fV[1] * PV, fV[2] * PV, 0, fV[4] * tV, fV[5] * tV, fV[6] * tV, 0, fV[8] * pV, fV[9] * pV, fV[10] * pV, 0, 0, 0, 0, 1, wV.Matrix[0]), LV.FromRotationMatrixToRef(wV.Matrix[0], XV)
        }
        return !0
      }
      getRow(VV) {
        if (VV < 0 || VV > 3) return null;
        const XV = 4 * VV;
        return new kV(this._m[XV + 0], this._m[XV + 1], this._m[XV + 2], this._m[XV + 3])
      }
      getRowToRef(VV, XV) {
        if (VV >= 0 && VV <= 3) {
          const PV = 4 * VV;
          XV.x = this._m[PV + 0], XV.y = this._m[PV + 1], XV.z = this._m[PV + 2], XV.w = this._m[PV + 3]
        }
        return XV
      }
      setRow(VV, XV) {
        return this.setRowFromFloats(VV, XV.x, XV.y, XV.z, XV.w)
      }
      transpose() {
        const VV = new TV;
        return TV.TransposeToRef(this, VV), VV
      }
      transposeToRef(VV) {
        return TV.TransposeToRef(this, VV), VV
      }
      setRowFromFloats(VV, XV, PV, tV, pV) {
        if (VV < 0 || VV > 3) return this;
        const fV = 4 * VV;
        return this._m[fV + 0] = XV, this._m[fV + 1] = PV, this._m[fV + 2] = tV, this._m[fV + 3] = pV, this.markAsUpdated(), this
      }
      scale(VV) {
        const XV = new TV;
        return this.scaleToRef(VV, XV), XV
      }
      scaleToRef(VV, XV) {
        for (let PV = 0; PV < 16; PV++) XV._m[PV] = this._m[PV] * VV;
        return XV.markAsUpdated(), XV
      }
      scaleAndAddToRef(VV, XV) {
        for (let PV = 0; PV < 16; PV++) XV._m[PV] += this._m[PV] * VV;
        return XV.markAsUpdated(), XV
      }
      scaleInPlace(VV) {
        const XV = this._m;
        for (let PV = 0; PV < 16; PV++) XV[PV] *= VV;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(VV) {
        const XV = wV.Matrix[0];
        this.invertToRef(XV), XV.transposeToRef(VV);
        const PV = VV._m;
        return TV.FromValuesToRef(PV[0], PV[1], PV[2], 0, PV[4], PV[5], PV[6], 0, PV[8], PV[9], PV[10], 0, 0, 0, 0, 1, VV), VV
      }
      getRotationMatrix() {
        const VV = new TV;
        return this.getRotationMatrixToRef(VV), VV
      }
      getRotationMatrixToRef(VV) {
        const XV = wV.hL[0];
        if (!this.decompose(XV)) return TV.IdentityToRef(VV), VV;
        const PV = this._m,
          tV = 1 / XV._x,
          pV = 1 / XV._y,
          fV = 1 / XV._z;
        return TV.FromValuesToRef(PV[0] * tV, PV[1] * tV, PV[2] * tV, 0, PV[4] * pV, PV[5] * pV, PV[6] * pV, 0, PV[8] * fV, PV[9] * fV, PV[10] * fV, 0, 0, 0, 0, 1, VV), VV
      }
      toggleModelMatrixHandInPlace() {
        const VV = this._m;
        return VV[2] *= -1, VV[6] *= -1, VV[8] *= -1, VV[9] *= -1, VV[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const VV = this._m;
        return VV[8] *= -1, VV[9] *= -1, VV[10] *= -1, VV[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(eV, this), this
      }
      static FromArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = new TV;
        return TV.FromArrayToRef(VV, XV, PV), PV
      }
      static FromArrayToRef(VV, XV, PV) {
        for (let tV = 0; tV < 16; tV++) PV._m[tV] = VV[tV + XV];
        return PV.markAsUpdated(), PV
      }
      static FromFloat32ArrayToRefScaled(VV, XV, PV, tV) {
        return tV._m[0] = VV[0 + XV] * PV, tV._m[1] = VV[1 + XV] * PV, tV._m[2] = VV[2 + XV] * PV, tV._m[3] = VV[3 + XV] * PV, tV._m[4] = VV[4 + XV] * PV, tV._m[5] = VV[5 + XV] * PV, tV._m[6] = VV[6 + XV] * PV, tV._m[7] = VV[7 + XV] * PV, tV._m[8] = VV[8 + XV] * PV, tV._m[9] = VV[9 + XV] * PV, tV._m[10] = VV[10 + XV] * PV, tV._m[11] = VV[11 + XV] * PV, tV._m[12] = VV[12 + XV] * PV, tV._m[13] = VV[13 + XV] * PV, tV._m[14] = VV[14 + XV] * PV, tV._m[15] = VV[15 + XV] * PV, tV.markAsUpdated(), tV
      }
      static get IdentityReadOnly() {
        return TV._IdentityReadOnly
      }
      static FromValuesToRef(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV) {
        const nV = wV._m;
        nV[0] = VV, nV[1] = XV, nV[2] = PV, nV[3] = tV, nV[4] = pV, nV[5] = fV, nV[6] = IV, nV[7] = SV, nV[8] = gV, nV[9] = jV, nV[10] = ZV, nV[11] = cV, nV[12] = bV, nV[13] = kV, nV[14] = LV, nV[15] = TV, wV.markAsUpdated()
      }
      static FromValues(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, wV) {
        const nV = new TV,
          eV = nV._m;
        return eV[0] = VV, eV[1] = XV, eV[2] = PV, eV[3] = tV, eV[4] = pV, eV[5] = fV, eV[6] = IV, eV[7] = SV, eV[8] = gV, eV[9] = jV, eV[10] = ZV, eV[11] = cV, eV[12] = bV, eV[13] = kV, eV[14] = LV, eV[15] = wV, nV.markAsUpdated(), nV
      }
      static Compose(VV, XV, PV) {
        const tV = new TV;
        return TV.ComposeToRef(VV, XV, PV, tV), tV
      }
      static ComposeToRef(VV, XV, PV, tV) {
        const pV = tV._m,
          fV = XV._x,
          IV = XV._y,
          SV = XV._z,
          gV = XV._w,
          jV = fV + fV,
          ZV = IV + IV,
          cV = SV + SV,
          bV = fV * jV,
          kV = fV * ZV,
          LV = fV * cV,
          TV = IV * ZV,
          wV = IV * cV,
          nV = SV * cV,
          eV = gV * jV,
          sV = gV * ZV,
          YV = gV * cV,
          UV = VV._x,
          CV = VV._y,
          lV = VV._z;
        return pV[0] = (1 - (TV + nV)) * UV, pV[1] = (kV + YV) * UV, pV[2] = (LV - sV) * UV, pV[3] = 0, pV[4] = (kV - YV) * CV, pV[5] = (1 - (bV + nV)) * CV, pV[6] = (wV + eV) * CV, pV[7] = 0, pV[8] = (LV + sV) * lV, pV[9] = (wV - eV) * lV, pV[10] = (1 - (bV + TV)) * lV, pV[11] = 0, pV[12] = PV._x, pV[13] = PV._y, pV[14] = PV._z, pV[15] = 1, tV.markAsUpdated(), tV
      }
      static Identity() {
        const VV = TV.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return VV._updateIdentityStatus(!0), VV
      }
      static IdentityToRef(VV) {
        return TV.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, VV), VV._updateIdentityStatus(!0), VV
      }
      static Zero() {
        const VV = TV.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return VV._updateIdentityStatus(!1), VV
      }
      static RotationX(VV) {
        const XV = new TV;
        return TV.RotationXToRef(VV, XV), XV
      }
      static Invert(VV) {
        const XV = new TV;
        return VV.invertToRef(XV), XV
      }
      static RotationXToRef(VV, XV) {
        const PV = Math.sin(VV),
          tV = Math.cos(VV);
        return TV.FromValuesToRef(1, 0, 0, 0, 0, tV, PV, 0, 0, -PV, tV, 0, 0, 0, 0, 1, XV), XV._updateIdentityStatus(1 === tV && 0 === PV), XV
      }
      static RotationY(VV) {
        const XV = new TV;
        return TV.RotationYToRef(VV, XV), XV
      }
      static RotationYToRef(VV, XV) {
        const PV = Math.sin(VV),
          tV = Math.cos(VV);
        return TV.FromValuesToRef(tV, 0, -PV, 0, 0, 1, 0, 0, PV, 0, tV, 0, 0, 0, 0, 1, XV), XV._updateIdentityStatus(1 === tV && 0 === PV), XV
      }
      static RotationZ(VV) {
        const XV = new TV;
        return TV.RotationZToRef(VV, XV), XV
      }
      static RotationZToRef(VV, XV) {
        const PV = Math.sin(VV),
          tV = Math.cos(VV);
        return TV.FromValuesToRef(tV, PV, 0, 0, -PV, tV, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, XV), XV._updateIdentityStatus(1 === tV && 0 === PV), XV
      }
      static RotationAxis(VV, XV) {
        const PV = new TV;
        return TV.RotationAxisToRef(VV, XV, PV), PV
      }
      static RotationAxisToRef(VV, XV, PV) {
        const tV = Math.sin(-XV),
          pV = Math.cos(-XV),
          fV = 1 - pV;
        VV = VV.normalizeToRef(wV.hL[0]);
        const IV = PV._m;
        return IV[0] = VV._x * VV._x * fV + pV, IV[1] = VV._x * VV._y * fV - VV._z * tV, IV[2] = VV._x * VV._z * fV + VV._y * tV, IV[3] = 0, IV[4] = VV._y * VV._x * fV + VV._z * tV, IV[5] = VV._y * VV._y * fV + pV, IV[6] = VV._y * VV._z * fV - VV._x * tV, IV[7] = 0, IV[8] = VV._z * VV._x * fV - VV._y * tV, IV[9] = VV._z * VV._y * fV + VV._x * tV, IV[10] = VV._z * VV._z * fV + pV, IV[11] = 0, IV[12] = 0, IV[13] = 0, IV[14] = 0, IV[15] = 1, PV.markAsUpdated(), PV
      }
      static RotationAlignToRef(VV, XV, PV) {
        let pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fV = bV.Dot(XV, VV),
          IV = PV._m;
        if (fV < -1 + tV.e) IV[0] = -1, IV[1] = 0, IV[2] = 0, IV[3] = 0, IV[4] = 0, IV[5] = pV ? 1 : -1, IV[6] = 0, IV[7] = 0, IV[8] = 0, IV[9] = 0, IV[10] = pV ? -1 : 1, IV[11] = 0;
        else {
          const PV = bV.Cross(XV, VV),
            tV = 1 / (1 + fV);
          IV[0] = PV._x * PV._x * tV + fV, IV[1] = PV._y * PV._x * tV - PV._z, IV[2] = PV._z * PV._x * tV + PV._y, IV[3] = 0, IV[4] = PV._x * PV._y * tV + PV._z, IV[5] = PV._y * PV._y * tV + fV, IV[6] = PV._z * PV._y * tV - PV._x, IV[7] = 0, IV[8] = PV._x * PV._z * tV - PV._y, IV[9] = PV._y * PV._z * tV + PV._x, IV[10] = PV._z * PV._z * tV + fV, IV[11] = 0
        }
        return IV[12] = 0, IV[13] = 0, IV[14] = 0, IV[15] = 1, PV.markAsUpdated(), PV
      }
      static RotationYawPitchRoll(VV, XV, PV) {
        const tV = new TV;
        return TV.RotationYawPitchRollToRef(VV, XV, PV, tV), tV
      }
      static RotationYawPitchRollToRef(VV, XV, PV, tV) {
        return LV.RotationYawPitchRollToRef(VV, XV, PV, wV.Quaternion[0]), wV.Quaternion[0].toRotationMatrix(tV), tV
      }
      static Scaling(VV, XV, PV) {
        const tV = new TV;
        return TV.ScalingToRef(VV, XV, PV, tV), tV
      }
      static ScalingToRef(VV, XV, PV, tV) {
        return TV.FromValuesToRef(VV, 0, 0, 0, 0, XV, 0, 0, 0, 0, PV, 0, 0, 0, 0, 1, tV), tV._updateIdentityStatus(1 === VV && 1 === XV && 1 === PV), tV
      }
      static Translation(VV, XV, PV) {
        const tV = new TV;
        return TV.TranslationToRef(VV, XV, PV, tV), tV
      }
      static TranslationToRef(VV, XV, PV, tV) {
        return TV.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, VV, XV, PV, 1, tV), tV._updateIdentityStatus(0 === VV && 0 === XV && 0 === PV), tV
      }
      static Lerp(VV, XV, PV) {
        const tV = new TV;
        return TV.LerpToRef(VV, XV, PV, tV), tV
      }
      static LerpToRef(VV, XV, PV, tV) {
        const pV = tV._m,
          fV = VV.m,
          IV = XV.m;
        for (let SV = 0; SV < 16; SV++) pV[SV] = fV[SV] * (1 - PV) + IV[SV] * PV;
        return tV.markAsUpdated(), tV
      }
      static DecomposeLerp(VV, XV, PV) {
        const tV = new TV;
        return TV.DecomposeLerpToRef(VV, XV, PV, tV), tV
      }
      static DecomposeLerpToRef(VV, XV, PV, tV) {
        const pV = wV.hL[0],
          fV = wV.Quaternion[0],
          IV = wV.hL[1];
        VV.decompose(pV, fV, IV);
        const SV = wV.hL[2],
          gV = wV.Quaternion[1],
          jV = wV.hL[3];
        XV.decompose(SV, gV, jV);
        const ZV = wV.hL[4];
        bV.LerpToRef(pV, SV, PV, ZV);
        const cV = wV.Quaternion[2];
        LV.SlerpToRef(fV, gV, PV, cV);
        const kV = wV.hL[5];
        return bV.LerpToRef(IV, jV, PV, kV), TV.ComposeToRef(ZV, cV, kV, tV), tV
      }
      static LookAtLH(VV, XV, PV) {
        const tV = new TV;
        return TV.LookAtLHToRef(VV, XV, PV, tV), tV
      }
      static LookAtLHToRef(VV, XV, PV, tV) {
        const pV = wV.hL[0],
          fV = wV.hL[1],
          IV = wV.hL[2];
        XV.subtractToRef(VV, IV), IV.normalize(), bV.CrossToRef(PV, IV, pV);
        const SV = pV.lengthSquared();
        0 === SV ? pV.x = 1 : pV.normalizeFromLength(Math.sqrt(SV)), bV.CrossToRef(IV, pV, fV), fV.normalize();
        const gV = -bV.Dot(pV, VV),
          jV = -bV.Dot(fV, VV),
          ZV = -bV.Dot(IV, VV);
        return TV.FromValuesToRef(pV._x, fV._x, IV._x, 0, pV._y, fV._y, IV._y, 0, pV._z, fV._z, IV._z, 0, gV, jV, ZV, 1, tV), tV
      }
      static LookAtRH(VV, XV, PV) {
        const tV = new TV;
        return TV.LookAtRHToRef(VV, XV, PV, tV), tV
      }
      static LookAtRHToRef(VV, XV, PV, tV) {
        const pV = wV.hL[0],
          fV = wV.hL[1],
          IV = wV.hL[2];
        VV.subtractToRef(XV, IV), IV.normalize(), bV.CrossToRef(PV, IV, pV);
        const SV = pV.lengthSquared();
        0 === SV ? pV.x = 1 : pV.normalizeFromLength(Math.sqrt(SV)), bV.CrossToRef(IV, pV, fV), fV.normalize();
        const gV = -bV.Dot(pV, VV),
          jV = -bV.Dot(fV, VV),
          ZV = -bV.Dot(IV, VV);
        return TV.FromValuesToRef(pV._x, fV._x, IV._x, 0, pV._y, fV._y, IV._y, 0, pV._z, fV._z, IV._z, 0, gV, jV, ZV, 1, tV), tV
      }
      static LookDirectionLH(VV, XV) {
        const PV = new TV;
        return TV.LookDirectionLHToRef(VV, XV, PV), PV
      }
      static LookDirectionLHToRef(VV, XV, PV) {
        const tV = wV.hL[0];
        tV.oB(VV), tV.scaleInPlace(-1);
        const pV = wV.hL[1];
        return bV.CrossToRef(XV, tV, pV), TV.FromValuesToRef(pV._x, pV._y, pV._z, 0, XV._x, XV._y, XV._z, 0, tV._x, tV._y, tV._z, 0, 0, 0, 0, 1, PV), PV
      }
      static LookDirectionRH(VV, XV) {
        const PV = new TV;
        return TV.LookDirectionRHToRef(VV, XV, PV), PV
      }
      static LookDirectionRHToRef(VV, XV, PV) {
        const tV = wV.hL[2];
        return bV.CrossToRef(XV, VV, tV), TV.FromValuesToRef(tV._x, tV._y, tV._z, 0, XV._x, XV._y, XV._z, 0, VV._x, VV._y, VV._z, 0, 0, 0, 0, 1, PV), PV
      }
      static OrthoLH(VV, XV, PV, tV, pV) {
        const fV = new TV;
        return TV.OrthoLHToRef(VV, XV, PV, tV, fV, pV), fV
      }
      static OrthoLHToRef(VV, XV, PV, tV, pV, fV) {
        const IV = 2 / VV,
          SV = 2 / XV,
          gV = 2 / (tV - PV),
          jV = -(tV + PV) / (tV - PV);
        return TV.FromValuesToRef(IV, 0, 0, 0, 0, SV, 0, 0, 0, 0, gV, 0, 0, 0, jV, 1, pV), fV && pV.multiplyToRef(eV, pV), pV._updateIdentityStatus(1 === IV && 1 === SV && 1 === gV && 0 === jV), pV
      }
      static OrthoOffCenterLH(VV, XV, PV, tV, pV, fV, IV) {
        const SV = new TV;
        return TV.OrthoOffCenterLHToRef(VV, XV, PV, tV, pV, fV, SV, IV), SV
      }
      static OrthoOffCenterLHToRef(VV, XV, PV, tV, pV, fV, IV, SV) {
        const gV = 2 / (XV - VV),
          jV = 2 / (tV - PV),
          ZV = 2 / (fV - pV),
          cV = -(fV + pV) / (fV - pV),
          bV = (VV + XV) / (VV - XV),
          kV = (tV + PV) / (PV - tV);
        return TV.FromValuesToRef(gV, 0, 0, 0, 0, jV, 0, 0, 0, 0, ZV, 0, bV, kV, cV, 1, IV), SV && IV.multiplyToRef(eV, IV), IV.markAsUpdated(), IV
      }
      static ObliqueOffCenterLHToRef(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
        const cV = -IV * Math.cos(SV),
          bV = -IV * Math.sin(SV);
        return TV.TranslationToRef(0, 0, -gV, wV.Matrix[1]), TV.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, cV, bV, 1, 0, 0, 0, 0, 1, wV.Matrix[0]), wV.Matrix[1].multiplyToRef(wV.Matrix[0], wV.Matrix[0]), TV.TranslationToRef(0, 0, gV, wV.Matrix[1]), wV.Matrix[0].multiplyToRef(wV.Matrix[1], wV.Matrix[0]), TV.OrthoOffCenterLHToRef(VV, XV, PV, tV, pV, fV, jV, ZV), wV.Matrix[0].multiplyToRef(jV, jV), jV
      }
      static OrthoOffCenterRH(VV, XV, PV, tV, pV, fV, IV) {
        const SV = new TV;
        return TV.OrthoOffCenterRHToRef(VV, XV, PV, tV, pV, fV, SV, IV), SV
      }
      static OrthoOffCenterRHToRef(VV, XV, PV, tV, pV, fV, IV, SV) {
        return TV.OrthoOffCenterLHToRef(VV, XV, PV, tV, pV, fV, IV, SV), IV._m[10] *= -1, IV
      }
      static ObliqueOffCenterRHToRef(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
        const cV = IV * Math.cos(SV),
          bV = IV * Math.sin(SV);
        return TV.TranslationToRef(0, 0, gV, wV.Matrix[1]), TV.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, cV, bV, 1, 0, 0, 0, 0, 1, wV.Matrix[0]), wV.Matrix[1].multiplyToRef(wV.Matrix[0], wV.Matrix[0]), TV.TranslationToRef(0, 0, -gV, wV.Matrix[1]), wV.Matrix[0].multiplyToRef(wV.Matrix[1], wV.Matrix[0]), TV.OrthoOffCenterRHToRef(VV, XV, PV, tV, pV, fV, jV, ZV), wV.Matrix[0].multiplyToRef(jV, jV), jV
      }
      static PerspectiveLH(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const IV = new TV,
          SV = 2 * PV / VV,
          gV = 2 * PV / XV,
          jV = (tV + PV) / (tV - PV),
          ZV = -2 * tV * PV / (tV - PV),
          cV = Math.tan(fV);
        return TV.FromValuesToRef(SV, 0, 0, 0, 0, gV, 0, cV, 0, 0, jV, 1, 0, 0, ZV, 0, IV), pV && IV.multiplyToRef(eV, IV), IV._updateIdentityStatus(!1), IV
      }
      static PerspectiveFovLH(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const SV = new TV;
        return TV.PerspectiveFovLHToRef(VV, XV, PV, tV, SV, !0, pV, fV, IV), SV
      }
      static PerspectiveFovLHToRef(VV, XV, PV, tV, pV) {
        let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          IV = arguments.length > 6 ? arguments[6] : void 0,
          SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const jV = PV,
          ZV = tV,
          cV = 1 / Math.tan(.5 * VV),
          bV = fV ? cV / XV : cV,
          kV = fV ? cV : cV * XV,
          LV = gV && 0 === jV ? -1 : 0 !== ZV ? (ZV + jV) / (ZV - jV) : 1,
          wV = gV && 0 === jV ? 2 * ZV : 0 !== ZV ? -2 * ZV * jV / (ZV - jV) : -2 * jV,
          nV = Math.tan(SV);
        return TV.FromValuesToRef(bV, 0, 0, 0, 0, kV, 0, nV, 0, 0, LV, 1, 0, 0, wV, 0, pV), IV && pV.multiplyToRef(eV, pV), pV._updateIdentityStatus(!1), pV
      }
      static PerspectiveFovReverseLHToRef(VV, XV, PV, tV, pV) {
        let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          IV = arguments.length > 6 ? arguments[6] : void 0,
          SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const gV = 1 / Math.tan(.5 * VV),
          jV = fV ? gV / XV : gV,
          ZV = fV ? gV : gV * XV,
          cV = Math.tan(SV);
        return TV.FromValuesToRef(jV, 0, 0, 0, 0, ZV, 0, cV, 0, 0, -PV, 1, 0, 0, 1, 0, pV), IV && pV.multiplyToRef(eV, pV), pV._updateIdentityStatus(!1), pV
      }
      static PerspectiveFovRH(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const SV = new TV;
        return TV.PerspectiveFovRHToRef(VV, XV, PV, tV, SV, !0, pV, fV, IV), SV
      }
      static PerspectiveFovRHToRef(VV, XV, PV, tV, pV) {
        let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          IV = arguments.length > 6 ? arguments[6] : void 0,
          SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          gV = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const jV = PV,
          ZV = tV,
          cV = 1 / Math.tan(.5 * VV),
          bV = fV ? cV / XV : cV,
          kV = fV ? cV : cV * XV,
          LV = gV && 0 === jV ? 1 : 0 !== ZV ? -(ZV + jV) / (ZV - jV) : -1,
          wV = gV && 0 === jV ? 2 * ZV : 0 !== ZV ? -2 * ZV * jV / (ZV - jV) : -2 * jV,
          nV = Math.tan(SV);
        return TV.FromValuesToRef(bV, 0, 0, 0, 0, kV, 0, nV, 0, 0, LV, -1, 0, 0, wV, 0, pV), IV && pV.multiplyToRef(eV, pV), pV._updateIdentityStatus(!1), pV
      }
      static PerspectiveFovReverseRHToRef(VV, XV, PV, tV, pV) {
        let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          IV = arguments.length > 6 ? arguments[6] : void 0,
          SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const gV = 1 / Math.tan(.5 * VV),
          jV = fV ? gV / XV : gV,
          ZV = fV ? gV : gV * XV,
          cV = Math.tan(SV);
        return TV.FromValuesToRef(jV, 0, 0, 0, 0, ZV, 0, cV, 0, 0, -PV, -1, 0, 0, -1, 0, pV), IV && pV.multiplyToRef(eV, pV), pV._updateIdentityStatus(!1), pV
      }
      static GetFinalMatrix(VV, XV, PV, tV, pV, fV) {
        const IV = VV.width,
          SV = VV.height,
          gV = VV.x,
          jV = VV.y,
          ZV = TV.FromValues(IV / 2, 0, 0, 0, 0, -SV / 2, 0, 0, 0, 0, fV - pV, 0, gV + IV / 2, SV / 2 + jV, pV, 1),
          cV = new TV;
        return XV.multiplyToRef(PV, cV), cV.multiplyToRef(tV, cV), cV.multiplyToRef(ZV, cV)
      }
      static GetAsMatrix2x2(VV) {
        const XV = VV.m,
          PV = [XV[0], XV[1], XV[4], XV[5]];
        return fV.c.MatrixUse64Bits ? PV : new Float32Array(PV)
      }
      static GetAsMatrix3x3(VV) {
        const XV = VV.m,
          PV = [XV[0], XV[1], XV[2], XV[4], XV[5], XV[6], XV[8], XV[9], XV[10]];
        return fV.c.MatrixUse64Bits ? PV : new Float32Array(PV)
      }
      static Transpose(VV) {
        const XV = new TV;
        return TV.TransposeToRef(VV, XV), XV
      }
      static TransposeToRef(VV, XV) {
        const PV = VV.m,
          tV = PV[0],
          pV = PV[4],
          fV = PV[8],
          IV = PV[12],
          SV = PV[1],
          gV = PV[5],
          jV = PV[9],
          ZV = PV[13],
          cV = PV[2],
          bV = PV[6],
          kV = PV[10],
          LV = PV[14],
          TV = PV[3],
          wV = PV[7],
          nV = PV[11],
          eV = PV[15],
          sV = XV._m;
        return sV[0] = tV, sV[1] = pV, sV[2] = fV, sV[3] = IV, sV[4] = SV, sV[5] = gV, sV[6] = jV, sV[7] = ZV, sV[8] = cV, sV[9] = bV, sV[10] = kV, sV[11] = LV, sV[12] = TV, sV[13] = wV, sV[14] = nV, sV[15] = eV, XV.markAsUpdated(), XV._updateIdentityStatus(VV._isIdentity, VV._isIdentityDirty), XV
      }
      static Reflection(VV) {
        const XV = new TV;
        return TV.ReflectionToRef(VV, XV), XV
      }
      static ReflectionToRef(VV, XV) {
        VV.normalize();
        const PV = VV.normal.x,
          tV = VV.normal.y,
          pV = VV.normal.z,
          fV = -2 * PV,
          IV = -2 * tV,
          SV = -2 * pV;
        return TV.FromValuesToRef(fV * PV + 1, IV * PV, SV * PV, 0, fV * tV, IV * tV + 1, SV * tV, 0, fV * pV, IV * pV, SV * pV + 1, 0, fV * VV.d, IV * VV.d, SV * VV.d, 1, XV), XV
      }
      static FromXYZAxesToRef(VV, XV, PV, tV) {
        return TV.FromValuesToRef(VV._x, VV._y, VV._z, 0, XV._x, XV._y, XV._z, 0, PV._x, PV._y, PV._z, 0, 0, 0, 0, 1, tV), tV
      }
      static FromQuaternionToRef(VV, XV) {
        const PV = VV._x * VV._x,
          tV = VV._y * VV._y,
          pV = VV._z * VV._z,
          fV = VV._x * VV._y,
          IV = VV._z * VV._w,
          SV = VV._z * VV._x,
          gV = VV._y * VV._w,
          jV = VV._y * VV._z,
          ZV = VV._x * VV._w;
        return XV._m[0] = 1 - 2 * (tV + pV), XV._m[1] = 2 * (fV + IV), XV._m[2] = 2 * (SV - gV), XV._m[3] = 0, XV._m[4] = 2 * (fV - IV), XV._m[5] = 1 - 2 * (pV + PV), XV._m[6] = 2 * (jV + ZV), XV._m[7] = 0, XV._m[8] = 2 * (SV + gV), XV._m[9] = 2 * (jV - ZV), XV._m[10] = 1 - 2 * (tV + PV), XV._m[11] = 0, XV._m[12] = 0, XV._m[13] = 0, XV._m[14] = 0, XV._m[15] = 1, XV.markAsUpdated(), XV
      }
    }
    TV._IdentityReadOnly = TV.Identity();
    class wV {}
    wV.hL = (0, pV.d)(11, bV.Zero), wV.Matrix = (0, pV.d)(2, TV.Identity), wV.Quaternion = (0, pV.d)(3, LV.Zero);
    class nV {}
    nV.Vector2 = (0, pV.d)(3, cV.Zero), nV.hL = (0, pV.d)(13, bV.Zero), nV.Vector4 = (0, pV.d)(3, kV.Zero), nV.Quaternion = (0, pV.d)(3, LV.Zero), nV.Matrix = (0, pV.d)(8, TV.Identity);
    const eV = TV.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let sV = !1;

    function YV() {
      sV || (sV = !0, Object.defineProperties(cV.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(bV.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(kV.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(LV.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(TV.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, jV.g)("BABYLON.Vector2", cV), (0, jV.g)("BABYLON.Vector3", bV), (0, jV.g)("BABYLON.Vector4", kV), (0, jV.g)("BABYLON.Matrix", TV))
    }
  },
  39997: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    const tV = "undefined" !== typeof WeakRef;
    class pV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(VV, XV, PV, tV)
      }
      initialize(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = VV, this.skipNextObservers = XV, this.target = PV, this.currentTarget = tV, this
      }
    }
    class fV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = VV, this.mask = XV, this.scope = PV, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(VV)
      }
    }
    class IV {
      static FromPromise(VV, XV) {
        const PV = new IV;
        return VV.then((VV => {
          PV.notifyObservers(VV)
        })).catch((VV => {
          if (!XV) throw VV;
          XV.notifyObservers(VV)
        })), PV
      }
      get observers() {
        return this._observers
      }
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = XV, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new pV(0), VV && (this._onObserverAdded = VV)
      }
      add(VV) {
        let XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          PV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!VV) return null;
        const pV = new fV(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        pV.unregisterOnNextCall = PV, XV ? this._observers.unshift(pV) : this._observers.push(pV), this._onObserverAdded && this._onObserverAdded(pV), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(pV, this._lastNotifiedValue);
        const IV = tV ? new WeakRef(this) : {
          deref: () => this
        };
        return pV._remove = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const XV = IV.deref();
          XV && (VV ? XV.remove(pV) : XV._remove(pV))
        }, pV
      }
      addOnce(VV) {
        return this.add(VV, void 0, void 0, void 0, !0)
      }
      remove(VV) {
        if (!VV) return !1;
        VV._remove = null;
        return -1 !== this._observers.indexOf(VV) && (this._deferUnregister(VV), !0)
      }
      removeCallback(VV, XV) {
        for (let PV = 0; PV < this._observers.length; PV++) {
          const tV = this._observers[PV];
          if (!tV._willBeUnregistered && (tV.callback === VV && (!XV || XV === tV.scope))) return this._deferUnregister(tV), !0
        }
        return !1
      }
      _deferUnregister(VV) {
        VV._willBeUnregistered || (this._numObserversMarkedAsDeleted++, VV.unregisterOnNextCall = !1, VV._willBeUnregistered = !0, setTimeout((() => {
          this._remove(VV)
        }), 0))
      }
      _remove(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!VV) return !1;
        const PV = this._observers.indexOf(VV);
        return -1 !== PV && (XV && this._numObserversMarkedAsDeleted--, this._observers.splice(PV, 1), !0)
      }
      makeObserverTopPriority(VV) {
        this._remove(VV, !1), this._observers.unshift(VV)
      }
      makeObserverBottomPriority(VV) {
        this._remove(VV, !1), this._observers.push(VV)
      }
      notifyObservers(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = VV), !this._observers.length) return !0;
        const fV = this._eventState;
        fV.mask = XV, fV.target = PV, fV.currentTarget = tV, fV.skipNextObservers = !1, fV.lastReturnValue = VV, fV.userInfo = pV;
        for (const IV of this._observers)
          if (!IV._willBeUnregistered && (IV.mask & XV && (IV.unregisterOnNextCall && this._deferUnregister(IV), IV.scope ? fV.lastReturnValue = IV.callback.apply(IV.scope, [VV, fV]) : fV.lastReturnValue = IV.callback(VV, fV)), fV.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = XV), VV._willBeUnregistered) return;
        const tV = this._eventState;
        tV.mask = PV, tV.skipNextObservers = !1, VV.unregisterOnNextCall && this._deferUnregister(VV), VV.callback(XV, tV)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const VV = this._observers.pop();
          VV && (VV._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const VV = new IV;
        return VV._observers = this._observers.slice(0), VV
      }
      hasSpecificMask() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const XV of this._observers)
          if (XV.mask & VV || XV.mask === VV) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);