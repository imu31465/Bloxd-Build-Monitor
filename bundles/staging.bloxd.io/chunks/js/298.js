export const id = 298;
export const ids = [298];
export const modules = {
  40988: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(40997);
    class fP {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    fP.Instances = [], fP.OnEnginesDisposedObservable = new AP.b, fP._LastCreatedScene = null, fP.UseFallbackTexture = !0, fP.FallbackTexture = ""
  },
  40984: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      static SetMatrixPrecision(PP) {
        if (AP.MatrixTrackPrecisionChange = !1, PP && !AP.MatrixUse64Bits && AP.MatrixTrackedMatrices)
          for (let JP = 0; JP < AP.MatrixTrackedMatrices.length; ++JP) {
            const PP = AP.MatrixTrackedMatrices[JP],
              RP = PP._m;
            PP._m = new Array(16);
            for (let JP = 0; JP < 16; ++JP) PP._m[JP] = RP[JP]
          }
        AP.MatrixUse64Bits = PP, AP.MatrixCurrentType = AP.MatrixUse64Bits ? Array : Float32Array, AP.MatrixTrackedMatrices = null
      }
    }
    AP.MatrixUse64Bits = !1, AP.MatrixTrackPrecisionChange = !0, AP.MatrixCurrentType = Float32Array, AP.MatrixTrackedMatrices = []
  },
  41007: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => wP,
      f: () => lP,
      h: () => AP,
      i: () => sP,
      m: () => SP
    });
    class AP {}

    function fP(PP) {
      PP.updateFlag = AP._UpdateFlagSeed++
    }

    function sP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const fP = PP.sGP(),
        sP = JP.sGP(),
        SP = fP[0],
        GP = fP[1],
        lP = fP[2],
        wP = fP[3],
        IP = fP[4],
        gP = fP[5],
        jP = fP[6],
        vP = fP[7],
        yP = fP[8],
        zP = fP[9],
        pP = fP[10],
        xP = fP[11],
        LP = fP[12],
        HP = fP[13],
        ZP = fP[14],
        nP = fP[15],
        DP = sP[0],
        TP = sP[1],
        hP = sP[2],
        aP = sP[3],
        YP = sP[4],
        iP = sP[5],
        WP = sP[6],
        mP = sP[7],
        OP = sP[8],
        rP = sP[9],
        XP = sP[10],
        oP = sP[11],
        NP = sP[12],
        cP = sP[13],
        FP = sP[14],
        kP = sP[15];
      RP[AP] = SP * DP + GP * YP + lP * OP + wP * NP, RP[AP + 1] = SP * TP + GP * iP + lP * rP + wP * cP, RP[AP + 2] = SP * hP + GP * WP + lP * XP + wP * FP, RP[AP + 3] = SP * aP + GP * mP + lP * oP + wP * kP, RP[AP + 4] = IP * DP + gP * YP + jP * OP + vP * NP, RP[AP + 5] = IP * TP + gP * iP + jP * rP + vP * cP, RP[AP + 6] = IP * hP + gP * WP + jP * XP + vP * FP, RP[AP + 7] = IP * aP + gP * mP + jP * oP + vP * kP, RP[AP + 8] = yP * DP + zP * YP + pP * OP + xP * NP, RP[AP + 9] = yP * TP + zP * iP + pP * rP + xP * cP, RP[AP + 10] = yP * hP + zP * WP + pP * XP + xP * FP, RP[AP + 11] = yP * aP + zP * mP + pP * oP + xP * kP, RP[AP + 12] = LP * DP + HP * YP + ZP * OP + nP * NP, RP[AP + 13] = LP * TP + HP * iP + ZP * rP + nP * cP, RP[AP + 14] = LP * hP + HP * WP + ZP * XP + nP * FP, RP[AP + 15] = LP * aP + HP * mP + ZP * oP + nP * kP
    }

    function SP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      sP(PP, JP, RP.sGP(), AP), fP(RP)
    }

    function GP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const AP = PP.sGP();
      JP[RP] = AP[0], JP[RP + 1] = AP[1], JP[RP + 2] = AP[2], JP[RP + 3] = AP[3], JP[RP + 4] = AP[4], JP[RP + 5] = AP[5], JP[RP + 6] = AP[6], JP[RP + 7] = AP[7], JP[RP + 8] = AP[8], JP[RP + 9] = AP[9], JP[RP + 10] = AP[10], JP[RP + 11] = AP[11], JP[RP + 12] = AP[12], JP[RP + 13] = AP[13], JP[RP + 14] = AP[14], JP[RP + 15] = AP[15]
    }

    function lP(PP, JP) {
      const RP = wP(PP, JP.sGP());
      return RP && fP(JP), RP
    }

    function wP(PP, JP) {
      const RP = PP.sGP(),
        AP = RP[0],
        fP = RP[1],
        sP = RP[2],
        SP = RP[3],
        GP = RP[4],
        lP = RP[5],
        wP = RP[6],
        IP = RP[7],
        gP = RP[8],
        jP = RP[9],
        vP = RP[10],
        yP = RP[11],
        zP = RP[12],
        pP = RP[13],
        xP = RP[14],
        LP = RP[15],
        HP = vP * LP - xP * yP,
        ZP = jP * LP - pP * yP,
        nP = jP * xP - pP * vP,
        DP = gP * LP - zP * yP,
        TP = gP * xP - vP * zP,
        hP = gP * pP - zP * jP,
        aP = +(lP * HP - wP * ZP + IP * nP),
        YP = -(GP * HP - wP * DP + IP * TP),
        iP = +(GP * ZP - lP * DP + IP * hP),
        WP = -(GP * nP - lP * TP + wP * hP),
        mP = AP * aP + fP * YP + sP * iP + SP * WP;
      if (0 === mP) return !1;
      const OP = 1 / mP,
        rP = wP * LP - xP * IP,
        XP = lP * LP - pP * IP,
        oP = lP * xP - pP * wP,
        NP = GP * LP - zP * IP,
        cP = GP * xP - zP * wP,
        FP = GP * pP - zP * lP,
        kP = wP * yP - vP * IP,
        qP = lP * yP - jP * IP,
        eP = lP * vP - jP * wP,
        dP = GP * yP - gP * IP,
        KP = GP * vP - gP * wP,
        BP = GP * jP - gP * lP,
        QP = -(fP * HP - sP * ZP + SP * nP),
        CP = +(AP * HP - sP * DP + SP * TP),
        MP = -(AP * ZP - fP * DP + SP * hP),
        UP = +(AP * nP - fP * TP + sP * hP),
        tP = +(fP * rP - sP * XP + SP * oP),
        bP = -(AP * rP - sP * NP + SP * cP),
        VP = +(AP * XP - fP * NP + SP * FP),
        EP = -(AP * oP - fP * cP + sP * FP),
        uP = -(fP * kP - sP * qP + SP * eP),
        PJ = +(AP * kP - sP * dP + SP * KP),
        JJ = -(AP * qP - fP * dP + SP * BP),
        RJ = +(AP * eP - fP * KP + sP * BP);
      return JP[0] = aP * OP, JP[1] = QP * OP, JP[2] = tP * OP, JP[3] = uP * OP, JP[4] = YP * OP, JP[5] = CP * OP, JP[6] = bP * OP, JP[7] = PJ * OP, JP[8] = iP * OP, JP[9] = MP * OP, JP[10] = VP * OP, JP[11] = JJ * OP, JP[12] = WP * OP, JP[13] = UP * OP, JP[14] = EP * OP, JP[15] = RJ * OP, !0
    }
    AP._UpdateFlagSeed = 0
  },
  40968: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => zP,
      g: () => yP,
      j: () => ZP,
      m: () => xP,
      o: () => gP,
      s: () => jP,
      v: () => vP
    });
    var AP = RP(40976),
      fP = RP(40981),
      sP = RP(40984),
      SP = RP(40988),
      GP = RP(41003),
      lP = RP(41007),
      wP = RP(41014);
    const IP = PP => parseInt(PP.toString().replace(/\W/g, ""));
    class gP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = PP, this.y = JP
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let PP = IP(this.x);
        return PP = 397 * PP ^ IP(this.y), PP
      }
      toArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return PP[JP] = this.x, PP[JP + 1] = this.y, this
      }
      gg(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return gP.FromArrayToRef(PP, JP, this), this
      }
      sGP() {
        return [this.x, this.y]
      }
      Wk(PP) {
        return this.x = PP.x, this.y = PP.y, this
      }
      nAP(PP, JP) {
        return this.x = PP, this.y = JP, this
      }
      set(PP, JP) {
        return this.nAP(PP, JP)
      }
      BRP(PP) {
        return this.nAP(PP, PP)
      }
      add(PP) {
        return new gP(this.x + PP.x, this.y + PP.y)
      }
      addToRef(PP, JP) {
        return JP.x = this.x + PP.x, JP.y = this.y + PP.y, JP
      }
      addInPlace(PP) {
        return this.x += PP.x, this.y += PP.y, this
      }
      addInPlaceFromFloats(PP, JP) {
        return this.x += PP, this.y += JP, this
      }
      addVector3(PP) {
        return new gP(this.x + PP.x, this.y + PP.y)
      }
      subtract(PP) {
        return new gP(this.x - PP.x, this.y - PP.y)
      }
      subtractToRef(PP, JP) {
        return JP.x = this.x - PP.x, JP.y = this.y - PP.y, JP
      }
      DIP(PP) {
        return this.x -= PP.x, this.y -= PP.y, this
      }
      multiplyInPlace(PP) {
        return this.x *= PP.x, this.y *= PP.y, this
      }
      multiply(PP) {
        return new gP(this.x * PP.x, this.y * PP.y)
      }
      multiplyToRef(PP, JP) {
        return JP.x = this.x * PP.x, JP.y = this.y * PP.y, JP
      }
      multiplyByFloats(PP, JP) {
        return new gP(this.x * PP, this.y * JP)
      }
      divide(PP) {
        return new gP(this.x / PP.x, this.y / PP.y)
      }
      divideToRef(PP, JP) {
        return JP.x = this.x / PP.x, JP.y = this.y / PP.y, JP
      }
      divideInPlace(PP) {
        return this.x = this.x / PP.x, this.y = this.y / PP.y, this
      }
      minimizeInPlace(PP) {
        return this.minimizeInPlaceFromFloats(PP.x, PP.y)
      }
      maximizeInPlace(PP) {
        return this.maximizeInPlaceFromFloats(PP.x, PP.y)
      }
      minimizeInPlaceFromFloats(PP, JP) {
        return this.x = Math.min(PP, this.x), this.y = Math.min(JP, this.y), this
      }
      maximizeInPlaceFromFloats(PP, JP) {
        return this.x = Math.max(PP, this.x), this.y = Math.max(JP, this.y), this
      }
      subtractFromFloats(PP, JP) {
        return new gP(this.x - PP, this.y - JP)
      }
      subtractFromFloatsToRef(PP, JP, RP) {
        return RP.x = this.x - PP, RP.y = this.y - JP, RP
      }
      By() {
        return new gP(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(PP) {
        return PP.x = -this.x, PP.y = -this.y, PP
      }
      scaleInPlace(PP) {
        return this.x *= PP, this.y *= PP, this
      }
      scale(PP) {
        return new gP(this.x * PP, this.y * PP)
      }
      scaleToRef(PP, JP) {
        return JP.x = this.x * PP, JP.y = this.y * PP, JP
      }
      scaleAndAddToRef(PP, JP) {
        return JP.x += this.x * PP, JP.y += this.y * PP, JP
      }
      equals(PP) {
        return PP && this.x === PP.x && this.y === PP.y
      }
      equalsWithEpsilon(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
        return PP && (0, GP.WithinEpsilon)(this.x, PP.x, JP) && (0, GP.WithinEpsilon)(this.y, PP.y, JP)
      }
      GgP(PP, JP) {
        return this.x === PP && this.y === JP
      }
      floor() {
        return new gP(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(PP) {
        return PP.x = Math.floor(this.x), PP.y = Math.floor(this.y), PP
      }
      fract() {
        return new gP(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(PP) {
        return PP.x = this.x - Math.floor(this.x), PP.y = this.y - Math.floor(this.y), PP
      }
      rotate(PP) {
        return this.rotateToRef(PP, new gP)
      }
      rotateToRef(PP, JP) {
        const RP = Math.cos(PP),
          AP = Math.sin(PP);
        return JP.x = RP * this.x - AP * this.y, JP.y = AP * this.x + RP * this.y, JP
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
      normalizeFromLength(PP) {
        return 0 === PP || 1 === PP ? this : this.scaleInPlace(1 / PP)
      }
      normalizeToNew() {
        const PP = new gP;
        return this.normalizeToRef(PP), PP
      }
      normalizeToRef(PP) {
        const JP = this.length();
        return 0 === JP || 1 === JP ? (PP.x = this.x, PP.y = this.y, PP) : this.scaleToRef(1 / JP, PP)
      }
      clone() {
        return new gP(this.x, this.y)
      }
      dot(PP) {
        return this.x * PP.x + this.y * PP.y
      }
      static Zero() {
        return new gP(0, 0)
      }
      static One() {
        return new gP(1, 1)
      }
      static Random() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new gP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
      }
      static RandomToRef() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).nAP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
      }
      static get ZeroReadOnly() {
        return gP._ZeroReadOnly
      }
      static FromArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new gP(PP[JP], PP[JP + 1])
      }
      static FromArrayToRef(PP, JP, RP) {
        return RP.x = PP[JP], RP.y = PP[JP + 1], RP
      }
      static FromFloatsToRef(PP, JP, RP) {
        return RP.nAP(PP, JP), RP
      }
      static CatmullRom(PP, JP, RP, AP, fP) {
        const sP = fP * fP,
          SP = fP * sP,
          GP = .5 * (2 * JP.x + (-PP.x + RP.x) * fP + (2 * PP.x - 5 * JP.x + 4 * RP.x - AP.x) * sP + (-PP.x + 3 * JP.x - 3 * RP.x + AP.x) * SP),
          lP = .5 * (2 * JP.y + (-PP.y + RP.y) * fP + (2 * PP.y - 5 * JP.y + 4 * RP.y - AP.y) * sP + (-PP.y + 3 * JP.y - 3 * RP.y + AP.y) * SP);
        return new gP(GP, lP)
      }
      static ClampToRef(PP, JP, RP, AP) {
        return AP.x = (0, GP.Clamp)(PP.x, JP.x, RP.x), AP.y = (0, GP.Clamp)(PP.y, JP.y, RP.y), AP
      }
      static Clamp(PP, JP, RP) {
        const AP = (0, GP.Clamp)(PP.x, JP.x, RP.x),
          fP = (0, GP.Clamp)(PP.y, JP.y, RP.y);
        return new gP(AP, fP)
      }
      static Hermite(PP, JP, RP, AP, fP) {
        const sP = fP * fP,
          SP = fP * sP,
          GP = 2 * SP - 3 * sP + 1,
          lP = -2 * SP + 3 * sP,
          wP = SP - 2 * sP + fP,
          IP = SP - sP,
          jP = PP.x * GP + RP.x * lP + JP.x * wP + AP.x * IP,
          vP = PP.y * GP + RP.y * lP + JP.y * wP + AP.y * IP;
        return new gP(jP, vP)
      }
      static Hermite1stDerivative(PP, JP, RP, AP, fP) {
        return this.Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, new gP)
      }
      static Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP) {
        const SP = fP * fP;
        return sP.x = 6 * (SP - fP) * PP.x + (3 * SP - 4 * fP + 1) * JP.x + 6 * (-SP + fP) * RP.x + (3 * SP - 2 * fP) * AP.x, sP.y = 6 * (SP - fP) * PP.y + (3 * SP - 4 * fP + 1) * JP.y + 6 * (-SP + fP) * RP.y + (3 * SP - 2 * fP) * AP.y, sP
      }
      static Lerp(PP, JP, RP) {
        return gP.LerpToRef(PP, JP, RP, new gP)
      }
      static LerpToRef(PP, JP, RP, AP) {
        return AP.x = PP.x + (JP.x - PP.x) * RP, AP.y = PP.y + (JP.y - PP.y) * RP, AP
      }
      static Dot(PP, JP) {
        return PP.x * JP.x + PP.y * JP.y
      }
      static Normalize(PP) {
        return gP.NormalizeToRef(PP, new gP)
      }
      static NormalizeToRef(PP, JP) {
        return PP.normalizeToRef(JP), JP
      }
      static Minimize(PP, JP) {
        const RP = PP.x < JP.x ? PP.x : JP.x,
          AP = PP.y < JP.y ? PP.y : JP.y;
        return new gP(RP, AP)
      }
      static Maximize(PP, JP) {
        const RP = PP.x > JP.x ? PP.x : JP.x,
          AP = PP.y > JP.y ? PP.y : JP.y;
        return new gP(RP, AP)
      }
      static Transform(PP, JP) {
        return gP.TransformToRef(PP, JP, new gP)
      }
      static TransformToRef(PP, JP, RP) {
        const AP = JP.m,
          fP = PP.x * AP[0] + PP.y * AP[4] + AP[12],
          sP = PP.x * AP[1] + PP.y * AP[5] + AP[13];
        return RP.x = fP, RP.y = sP, RP
      }
      static PointInTriangle(PP, JP, RP, AP) {
        const fP = .5 * (-RP.y * AP.x + JP.y * (-RP.x + AP.x) + JP.x * (RP.y - AP.y) + RP.x * AP.y),
          sP = fP < 0 ? -1 : 1,
          SP = (JP.y * AP.x - JP.x * AP.y + (AP.y - JP.y) * PP.x + (JP.x - AP.x) * PP.y) * sP,
          GP = (JP.x * RP.y - JP.y * RP.x + (JP.y - RP.y) * PP.x + (RP.x - JP.x) * PP.y) * sP;
        return SP > 0 && GP > 0 && SP + GP < 2 * fP * sP
      }
      static Distance(PP, JP) {
        return Math.sqrt(gP.DistanceSquared(PP, JP))
      }
      static DistanceSquared(PP, JP) {
        const RP = PP.x - JP.x,
          AP = PP.y - JP.y;
        return RP * RP + AP * AP
      }
      static Center(PP, JP) {
        return gP.CenterToRef(PP, JP, new gP)
      }
      static CenterToRef(PP, JP, RP) {
        return RP.nAP((PP.x + JP.x) / 2, (PP.y + JP.y) / 2)
      }
      static DistanceOfPointFromSegment(PP, JP, RP) {
        const AP = gP.DistanceSquared(JP, RP);
        if (0 === AP) return gP.Distance(PP, JP);
        const fP = RP.subtract(JP),
          sP = Math.max(0, Math.min(1, gP.Dot(PP.subtract(JP), fP) / AP)),
          SP = JP.add(fP.multiplyByFloats(sP, sP));
        return gP.Distance(PP, SP)
      }
    }
    gP._V8PerformanceHack = new gP(.5, .5), gP._ZeroReadOnly = gP.Zero();
    class jP {
      get x() {
        return this._x
      }
      set x(PP) {
        this._x = PP, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(PP) {
        this._y = PP, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(PP) {
        this._z = PP, this._isDirty = !0
      }
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = PP, this._y = JP, this._z = RP
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "Cy"
      }
      getHashCode() {
        let PP = IP(this._x);
        return PP = 397 * PP ^ IP(this._y), PP = 397 * PP ^ IP(this._z), PP
      }
      sGP() {
        return [this._x, this._y, this._z]
      }
      toArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return PP[JP] = this._x, PP[JP + 1] = this._y, PP[JP + 2] = this._z, this
      }
      gg(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return jP.FromArrayToRef(PP, JP, this), this
      }
      toQuaternion() {
        return yP.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(PP) {
        return this._x += PP._x, this._y += PP._y, this._z += PP._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(PP, JP, RP) {
        return this._x += PP, this._y += JP, this._z += RP, this._isDirty = !0, this
      }
      add(PP) {
        return new jP(this._x + PP._x, this._y + PP._y, this._z + PP._z)
      }
      addToRef(PP, JP) {
        return JP._x = this._x + PP._x, JP._y = this._y + PP._y, JP._z = this._z + PP._z, JP._isDirty = !0, JP
      }
      DIP(PP) {
        return this._x -= PP._x, this._y -= PP._y, this._z -= PP._z, this._isDirty = !0, this
      }
      subtract(PP) {
        return new jP(this._x - PP._x, this._y - PP._y, this._z - PP._z)
      }
      subtractToRef(PP, JP) {
        return this.subtractFromFloatsToRef(PP._x, PP._y, PP._z, JP)
      }
      subtractFromFloats(PP, JP, RP) {
        return new jP(this._x - PP, this._y - JP, this._z - RP)
      }
      subtractFromFloatsToRef(PP, JP, RP, AP) {
        return AP._x = this._x - PP, AP._y = this._y - JP, AP._z = this._z - RP, AP._isDirty = !0, AP
      }
      By() {
        return new jP(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(PP) {
        return PP._x = -1 * this._x, PP._y = -1 * this._y, PP._z = -1 * this._z, PP._isDirty = !0, PP
      }
      scaleInPlace(PP) {
        return this._x *= PP, this._y *= PP, this._z *= PP, this._isDirty = !0, this
      }
      scale(PP) {
        return new jP(this._x * PP, this._y * PP, this._z * PP)
      }
      scaleToRef(PP, JP) {
        return JP._x = this._x * PP, JP._y = this._y * PP, JP._z = this._z * PP, JP._isDirty = !0, JP
      }
      getNormalToRef(PP) {
        const JP = this.length();
        let RP = Math.acos(this._y / JP);
        const AP = Math.atan2(this._z, this._x);
        RP > Math.PI / 2 ? RP -= Math.PI / 2 : RP += Math.PI / 2;
        const fP = JP * Math.sin(RP) * Math.cos(AP),
          sP = JP * Math.cos(RP),
          SP = JP * Math.sin(RP) * Math.sin(AP);
        return PP.set(fP, sP, SP), PP
      }
      applyRotationQuaternionToRef(PP, JP) {
        const RP = this._x,
          AP = this._y,
          fP = this._z,
          sP = PP._x,
          SP = PP._y,
          GP = PP._z,
          lP = PP._w,
          wP = 2 * (SP * fP - GP * AP),
          IP = 2 * (GP * RP - sP * fP),
          gP = 2 * (sP * AP - SP * RP);
        return JP._x = RP + lP * wP + SP * gP - GP * IP, JP._y = AP + lP * IP + GP * wP - sP * gP, JP._z = fP + lP * gP + sP * IP - SP * wP, JP._isDirty = !0, JP
      }
      applyRotationQuaternionInPlace(PP) {
        return this.applyRotationQuaternionToRef(PP, this)
      }
      applyRotationQuaternion(PP) {
        return this.applyRotationQuaternionToRef(PP, new jP)
      }
      scaleAndAddToRef(PP, JP) {
        return JP._x += this._x * PP, JP._y += this._y * PP, JP._z += this._z * PP, JP._isDirty = !0, JP
      }
      projectOnPlane(PP, JP) {
        return this.projectOnPlaneToRef(PP, JP, new jP)
      }
      projectOnPlaneToRef(PP, JP, RP) {
        const AP = PP.normal,
          fP = PP.d,
          sP = pP.Cy[0];
        this.subtractToRef(JP, sP), sP.normalize();
        const SP = jP.Dot(sP, AP);
        if (Math.abs(SP) < 1e-10) RP.BRP(1 / 0);
        else {
          const PP = -(jP.Dot(JP, AP) + fP) / SP,
            GP = sP.scaleInPlace(PP);
          JP.addToRef(GP, RP)
        }
        return RP
      }
      equals(PP) {
        return PP && this._x === PP._x && this._y === PP._y && this._z === PP._z
      }
      equalsWithEpsilon(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
        return PP && (0, GP.WithinEpsilon)(this._x, PP._x, JP) && (0, GP.WithinEpsilon)(this._y, PP._y, JP) && (0, GP.WithinEpsilon)(this._z, PP._z, JP)
      }
      GgP(PP, JP, RP) {
        return this._x === PP && this._y === JP && this._z === RP
      }
      multiplyInPlace(PP) {
        return this._x *= PP._x, this._y *= PP._y, this._z *= PP._z, this._isDirty = !0, this
      }
      multiply(PP) {
        return this.multiplyByFloats(PP._x, PP._y, PP._z)
      }
      multiplyToRef(PP, JP) {
        return JP._x = this._x * PP._x, JP._y = this._y * PP._y, JP._z = this._z * PP._z, JP._isDirty = !0, JP
      }
      multiplyByFloats(PP, JP, RP) {
        return new jP(this._x * PP, this._y * JP, this._z * RP)
      }
      divide(PP) {
        return new jP(this._x / PP._x, this._y / PP._y, this._z / PP._z)
      }
      divideToRef(PP, JP) {
        return JP._x = this._x / PP._x, JP._y = this._y / PP._y, JP._z = this._z / PP._z, JP._isDirty = !0, JP
      }
      divideInPlace(PP) {
        return this._x = this._x / PP._x, this._y = this._y / PP._y, this._z = this._z / PP._z, this._isDirty = !0, this
      }
      minimizeInPlace(PP) {
        return this.minimizeInPlaceFromFloats(PP._x, PP._y, PP._z)
      }
      maximizeInPlace(PP) {
        return this.maximizeInPlaceFromFloats(PP._x, PP._y, PP._z)
      }
      minimizeInPlaceFromFloats(PP, JP, RP) {
        return PP < this._x && (this.x = PP), JP < this._y && (this.y = JP), RP < this._z && (this.z = RP), this
      }
      maximizeInPlaceFromFloats(PP, JP, RP) {
        return PP > this._x && (this.x = PP), JP > this._y && (this.y = JP), RP > this._z && (this.z = RP), this
      }
      isNonUniformWithinEpsilon(PP) {
        const JP = Math.abs(this._x),
          RP = Math.abs(this._y);
        if (!(0, GP.WithinEpsilon)(JP, RP, PP)) return !0;
        const AP = Math.abs(this._z);
        return !(0, GP.WithinEpsilon)(JP, AP, PP) || !(0, GP.WithinEpsilon)(RP, AP, PP)
      }
      get isNonUniform() {
        const PP = Math.abs(this._x);
        if (PP !== Math.abs(this._y)) return !0;
        return PP !== Math.abs(this._z)
      }
      floorToRef(PP) {
        return PP._x = Math.floor(this._x), PP._y = Math.floor(this._y), PP._z = Math.floor(this._z), PP._isDirty = !0, PP
      }
      floor() {
        return new jP(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(PP) {
        return PP._x = this._x - Math.floor(this._x), PP._y = this._y - Math.floor(this._y), PP._z = this._z - Math.floor(this._z), PP._isDirty = !0, PP
      }
      fract() {
        return new jP(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(PP) {
        if ("xyz" === (PP = PP.toLowerCase())) return this;
        const JP = pP.Cy[0].Wk(this);
        return this.x = JP[PP[0]], this.y = JP[PP[1]], this.z = JP[PP[2]], this
      }
      rotateByQuaternionToRef(PP, JP) {
        return PP.toRotationMatrix(pP.Matrix[0]), jP.TransformCoordinatesToRef(this, pP.Matrix[0], JP), JP
      }
      rotateByQuaternionAroundPointToRef(PP, JP, RP) {
        return this.subtractToRef(JP, pP.Cy[0]), pP.Cy[0].rotateByQuaternionToRef(PP, pP.Cy[0]), JP.addToRef(pP.Cy[0], RP), RP
      }
      cross(PP) {
        return jP.CrossToRef(this, PP, new jP)
      }
      normalizeFromLength(PP) {
        return 0 === PP || 1 === PP ? this : this.scaleInPlace(1 / PP)
      }
      normalizeToNew() {
        return this.normalizeToRef(new jP)
      }
      normalizeToRef(PP) {
        const JP = this.length();
        return 0 === JP || 1 === JP ? (PP._x = this._x, PP._y = this._y, PP._z = this._z, PP._isDirty = !0, PP) : this.scaleToRef(1 / JP, PP)
      }
      clone() {
        return new jP(this._x, this._y, this._z)
      }
      Wk(PP) {
        return this.nAP(PP._x, PP._y, PP._z)
      }
      nAP(PP, JP, RP) {
        return this._x = PP, this._y = JP, this._z = RP, this._isDirty = !0, this
      }
      set(PP, JP, RP) {
        return this.nAP(PP, JP, RP)
      }
      BRP(PP) {
        return this._x = this._y = this._z = PP, this._isDirty = !0, this
      }
      static GetClipFactor(PP, JP, RP, AP) {
        const fP = jP.Dot(PP, RP);
        return (fP - AP) / (fP - jP.Dot(JP, RP))
      }
      static GetAngleBetweenVectors(PP, JP, RP) {
        const AP = PP.normalizeToRef(pP.Cy[1]),
          fP = JP.normalizeToRef(pP.Cy[2]);
        let sP = jP.Dot(AP, fP);
        sP = (0, GP.Clamp)(sP, -1, 1);
        const SP = Math.acos(sP),
          lP = pP.Cy[3];
        return jP.CrossToRef(AP, fP, lP), jP.Dot(lP, RP) > 0 ? isNaN(SP) ? 0 : SP : isNaN(SP) ? -Math.PI : -Math.acos(sP)
      }
      static GetAngleBetweenVectorsOnPlane(PP, JP, RP) {
        pP.Cy[0].Wk(PP);
        const AP = pP.Cy[0];
        pP.Cy[1].Wk(JP);
        const fP = pP.Cy[1];
        pP.Cy[2].Wk(RP);
        const sP = pP.Cy[2],
          SP = pP.Cy[3],
          lP = pP.Cy[4];
        AP.normalize(), fP.normalize(), sP.normalize(), jP.CrossToRef(sP, AP, SP), jP.CrossToRef(SP, sP, lP);
        const wP = Math.atan2(jP.Dot(fP, SP), jP.Dot(fP, lP));
        return (0, GP.NormalizeRadians)(wP)
      }
      static PitchYawRollToMoveBetweenPointsToRef(PP, JP, RP) {
        const AP = xP.Cy[0];
        return JP.subtractToRef(PP, AP), RP._y = Math.atan2(AP.x, AP.z) || 0, RP._x = Math.atan2(Math.sqrt(AP.x ** 2 + AP.z ** 2), AP.y) || 0, RP._z = 0, RP._isDirty = !0, RP
      }
      static PitchYawRollToMoveBetweenPoints(PP, JP) {
        const RP = jP.Zero();
        return jP.PitchYawRollToMoveBetweenPointsToRef(PP, JP, RP)
      }
      static SlerpToRef(PP, JP, RP, fP) {
        RP = (0, GP.Clamp)(RP, 0, 1);
        const sP = pP.Cy[0],
          SP = pP.Cy[1];
        sP.Wk(PP);
        const lP = sP.length();
        sP.normalizeFromLength(lP), SP.Wk(JP);
        const wP = SP.length();
        SP.normalizeFromLength(wP);
        const IP = jP.Dot(sP, SP);
        let gP, vP;
        if (IP < 1 - AP.e) {
          const PP = Math.acos(IP),
            JP = 1 / Math.sin(PP);
          gP = Math.sin((1 - RP) * PP) * JP, vP = Math.sin(RP * PP) * JP
        } else gP = 1 - RP, vP = RP;
        return sP.scaleInPlace(gP), SP.scaleInPlace(vP), fP.Wk(sP).addInPlace(SP), fP.scaleInPlace((0, GP.Lerp)(lP, wP, RP)), fP
      }
      static SmoothToRef(PP, JP, RP, AP, fP) {
        return jP.SlerpToRef(PP, JP, 0 === AP ? 1 : RP / AP, fP), fP
      }
      static FromArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new jP(PP[JP], PP[JP + 1], PP[JP + 2])
      }
      static FromFloatArray(PP, JP) {
        return jP.FromArray(PP, JP)
      }
      static FromArrayToRef(PP, JP, RP) {
        return RP._x = PP[JP], RP._y = PP[JP + 1], RP._z = PP[JP + 2], RP._isDirty = !0, RP
      }
      static FromFloatArrayToRef(PP, JP, RP) {
        return jP.FromArrayToRef(PP, JP, RP)
      }
      static FromFloatsToRef(PP, JP, RP, AP) {
        return AP.nAP(PP, JP, RP), AP
      }
      static Zero() {
        return new jP(0, 0, 0)
      }
      static One() {
        return new jP(1, 1, 1)
      }
      static Up() {
        return new jP(0, 1, 0)
      }
      static get UpReadOnly() {
        return jP._UpReadOnly
      }
      static get DownReadOnly() {
        return jP._DownReadOnly
      }
      static get RightReadOnly() {
        return jP._RightReadOnly
      }
      static get LeftReadOnly() {
        return jP._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return jP._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return jP._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return jP._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return jP._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return jP._ZeroReadOnly
      }
      static get OneReadOnly() {
        return jP._OneReadOnly
      }
      static Down() {
        return new jP(0, -1, 0)
      }
      static Forward() {
        return new jP(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new jP(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new jP(1, 0, 0)
      }
      static Left() {
        return new jP(-1, 0, 0)
      }
      static Random() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new jP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
      }
      static RandomToRef() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).nAP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
      }
      static TransformCoordinates(PP, JP) {
        const RP = jP.Zero();
        return jP.TransformCoordinatesToRef(PP, JP, RP), RP
      }
      static TransformCoordinatesToRef(PP, JP, RP) {
        return jP.TransformCoordinatesFromFloatsToRef(PP._x, PP._y, PP._z, JP, RP), RP
      }
      static TransformCoordinatesFromFloatsToRef(PP, JP, RP, AP, fP) {
        const sP = AP.m,
          SP = PP * sP[0] + JP * sP[4] + RP * sP[8] + sP[12],
          GP = PP * sP[1] + JP * sP[5] + RP * sP[9] + sP[13],
          lP = PP * sP[2] + JP * sP[6] + RP * sP[10] + sP[14],
          wP = 1 / (PP * sP[3] + JP * sP[7] + RP * sP[11] + sP[15]);
        return fP._x = SP * wP, fP._y = GP * wP, fP._z = lP * wP, fP._isDirty = !0, fP
      }
      static TransformNormal(PP, JP) {
        const RP = jP.Zero();
        return jP.TransformNormalToRef(PP, JP, RP), RP
      }
      static TransformNormalToRef(PP, JP, RP) {
        return this.TransformNormalFromFloatsToRef(PP._x, PP._y, PP._z, JP, RP), RP
      }
      static TransformNormalFromFloatsToRef(PP, JP, RP, AP, fP) {
        const sP = AP.m;
        return fP._x = PP * sP[0] + JP * sP[4] + RP * sP[8], fP._y = PP * sP[1] + JP * sP[5] + RP * sP[9], fP._z = PP * sP[2] + JP * sP[6] + RP * sP[10], fP._isDirty = !0, fP
      }
      static CatmullRom(PP, JP, RP, AP, fP) {
        const sP = fP * fP,
          SP = fP * sP,
          GP = .5 * (2 * JP._x + (-PP._x + RP._x) * fP + (2 * PP._x - 5 * JP._x + 4 * RP._x - AP._x) * sP + (-PP._x + 3 * JP._x - 3 * RP._x + AP._x) * SP),
          lP = .5 * (2 * JP._y + (-PP._y + RP._y) * fP + (2 * PP._y - 5 * JP._y + 4 * RP._y - AP._y) * sP + (-PP._y + 3 * JP._y - 3 * RP._y + AP._y) * SP),
          wP = .5 * (2 * JP._z + (-PP._z + RP._z) * fP + (2 * PP._z - 5 * JP._z + 4 * RP._z - AP._z) * sP + (-PP._z + 3 * JP._z - 3 * RP._z + AP._z) * SP);
        return new jP(GP, lP, wP)
      }
      static Clamp(PP, JP, RP) {
        const AP = new jP;
        return jP.ClampToRef(PP, JP, RP, AP), AP
      }
      static ClampToRef(PP, JP, RP, AP) {
        let fP = PP._x;
        fP = fP > RP._x ? RP._x : fP, fP = fP < JP._x ? JP._x : fP;
        let sP = PP._y;
        sP = sP > RP._y ? RP._y : sP, sP = sP < JP._y ? JP._y : sP;
        let SP = PP._z;
        return SP = SP > RP._z ? RP._z : SP, SP = SP < JP._z ? JP._z : SP, AP.nAP(fP, sP, SP), AP
      }
      static CheckExtends(PP, JP, RP) {
        JP.minimizeInPlace(PP), RP.maximizeInPlace(PP)
      }
      static Hermite(PP, JP, RP, AP, fP) {
        const sP = fP * fP,
          SP = fP * sP,
          GP = 2 * SP - 3 * sP + 1,
          lP = -2 * SP + 3 * sP,
          wP = SP - 2 * sP + fP,
          IP = SP - sP,
          gP = PP._x * GP + RP._x * lP + JP._x * wP + AP._x * IP,
          vP = PP._y * GP + RP._y * lP + JP._y * wP + AP._y * IP,
          yP = PP._z * GP + RP._z * lP + JP._z * wP + AP._z * IP;
        return new jP(gP, vP, yP)
      }
      static Hermite1stDerivative(PP, JP, RP, AP, fP) {
        const sP = new jP;
        return this.Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP), sP
      }
      static Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP) {
        const SP = fP * fP;
        return sP._x = 6 * (SP - fP) * PP._x + (3 * SP - 4 * fP + 1) * JP._x + 6 * (-SP + fP) * RP._x + (3 * SP - 2 * fP) * AP._x, sP._y = 6 * (SP - fP) * PP._y + (3 * SP - 4 * fP + 1) * JP._y + 6 * (-SP + fP) * RP._y + (3 * SP - 2 * fP) * AP._y, sP._z = 6 * (SP - fP) * PP._z + (3 * SP - 4 * fP + 1) * JP._z + 6 * (-SP + fP) * RP._z + (3 * SP - 2 * fP) * AP._z, sP._isDirty = !0, sP
      }
      static Lerp(PP, JP, RP) {
        const AP = new jP(0, 0, 0);
        return jP.LerpToRef(PP, JP, RP, AP), AP
      }
      static LerpToRef(PP, JP, RP, AP) {
        return AP._x = PP._x + (JP._x - PP._x) * RP, AP._y = PP._y + (JP._y - PP._y) * RP, AP._z = PP._z + (JP._z - PP._z) * RP, AP._isDirty = !0, AP
      }
      static Dot(PP, JP) {
        return PP._x * JP._x + PP._y * JP._y + PP._z * JP._z
      }
      dot(PP) {
        return this._x * PP._x + this._y * PP._y + this._z * PP._z
      }
      static Cross(PP, JP) {
        const RP = new jP;
        return jP.CrossToRef(PP, JP, RP), RP
      }
      static CrossToRef(PP, JP, RP) {
        const AP = PP._y * JP._z - PP._z * JP._y,
          fP = PP._z * JP._x - PP._x * JP._z,
          sP = PP._x * JP._y - PP._y * JP._x;
        return RP.nAP(AP, fP, sP), RP
      }
      static Normalize(PP) {
        const JP = jP.Zero();
        return jP.NormalizeToRef(PP, JP), JP
      }
      static NormalizeToRef(PP, JP) {
        return PP.normalizeToRef(JP), JP
      }
      static Project(PP, JP, RP, AP) {
        const fP = new jP;
        return jP.ProjectToRef(PP, JP, RP, AP, fP), fP
      }
      static ProjectToRef(PP, JP, RP, AP, fP) {
        const sP = AP.width,
          GP = AP.height,
          lP = AP.x,
          wP = AP.y,
          IP = pP.Matrix[1],
          gP = SP.b.LastCreatedEngine?.isNDCHalfZRange,
          vP = gP ? 1 : .5,
          yP = gP ? 0 : .5;
        zP.FromValuesToRef(sP / 2, 0, 0, 0, 0, -GP / 2, 0, 0, 0, 0, vP, 0, lP + sP / 2, GP / 2 + wP, yP, 1, IP);
        const xP = pP.Matrix[0];
        return JP.multiplyToRef(RP, xP), xP.multiplyToRef(IP, xP), jP.TransformCoordinatesToRef(PP, xP, fP), fP
      }
      static Reflect(PP, JP) {
        return this.ReflectToRef(PP, JP, new jP)
      }
      static ReflectToRef(PP, JP, RP) {
        const AP = xP.Cy[0];
        return AP.Wk(JP).scaleInPlace(2 * jP.Dot(PP, JP)), RP.Wk(PP).DIP(AP)
      }
      static UnprojectFromTransform(PP, JP, RP, AP, fP) {
        return this.Unproject(PP, JP, RP, AP, fP, zP.IdentityReadOnly)
      }
      static Unproject(PP, JP, RP, AP, fP, sP) {
        const SP = new jP;
        return jP.UnprojectToRef(PP, JP, RP, AP, fP, sP, SP), SP
      }
      static UnprojectToRef(PP, JP, RP, AP, fP, sP, SP) {
        return jP.UnprojectFloatsToRef(PP._x, PP._y, PP._z, JP, RP, AP, fP, sP, SP), SP
      }
      static UnprojectFloatsToRef(PP, JP, RP, AP, fP, sP, GP, lP, wP) {
        const IP = pP.Matrix[0];
        sP.multiplyToRef(GP, IP), IP.multiplyToRef(lP, IP), IP.invert();
        const gP = pP.Cy[0];
        return gP.x = PP / AP * 2 - 1, gP.y = -(JP / fP * 2 - 1), SP.b.LastCreatedEngine?.isNDCHalfZRange ? gP.z = RP : gP.z = 2 * RP - 1, jP.TransformCoordinatesToRef(gP, IP, wP), wP
      }
      static Minimize(PP, JP) {
        const RP = new jP;
        return RP.Wk(PP), RP.minimizeInPlace(JP), RP
      }
      static Maximize(PP, JP) {
        const RP = new jP;
        return RP.Wk(PP), RP.maximizeInPlace(JP), RP
      }
      static Distance(PP, JP) {
        return Math.sqrt(jP.DistanceSquared(PP, JP))
      }
      static DistanceSquared(PP, JP) {
        const RP = PP._x - JP._x,
          AP = PP._y - JP._y,
          fP = PP._z - JP._z;
        return RP * RP + AP * AP + fP * fP
      }
      static ProjectOnTriangleToRef(PP, JP, RP, fP, sP) {
        const SP = pP.Cy[0],
          lP = pP.Cy[1],
          wP = pP.Cy[2],
          IP = pP.Cy[3],
          gP = pP.Cy[4];
        RP.subtractToRef(JP, SP), fP.subtractToRef(JP, lP), fP.subtractToRef(RP, wP);
        const vP = SP.length(),
          yP = lP.length(),
          zP = wP.length();
        if (vP < AP.e || yP < AP.e || zP < AP.e) return sP.Wk(JP), jP.Distance(PP, JP);
        PP.subtractToRef(JP, gP), jP.CrossToRef(SP, lP, IP);
        const xP = IP.length();
        if (xP < AP.e) return sP.Wk(JP), jP.Distance(PP, JP);
        IP.normalizeFromLength(xP);
        let LP = gP.length();
        if (LP < AP.e) return sP.Wk(JP), 0;
        gP.normalizeFromLength(LP);
        const HP = jP.Dot(IP, gP),
          ZP = pP.Cy[5],
          nP = pP.Cy[6];
        ZP.Wk(IP).scaleInPlace(-LP * HP), nP.Wk(PP).addInPlace(ZP);
        const DP = pP.Cy[4],
          TP = pP.Cy[5],
          hP = pP.Cy[7],
          aP = pP.Cy[8];
        DP.Wk(SP).scaleInPlace(1 / vP), aP.Wk(lP).scaleInPlace(1 / yP), DP.addInPlace(aP).scaleInPlace(-1), TP.Wk(SP).scaleInPlace(-1 / vP), aP.Wk(wP).scaleInPlace(1 / zP), TP.addInPlace(aP).scaleInPlace(-1), hP.Wk(wP).scaleInPlace(-1 / zP), aP.Wk(lP).scaleInPlace(-1 / yP), hP.addInPlace(aP).scaleInPlace(-1);
        const YP = pP.Cy[9];
        let iP;
        YP.Wk(nP).DIP(JP), jP.CrossToRef(DP, YP, aP), iP = jP.Dot(aP, IP);
        const WP = iP;
        YP.Wk(nP).DIP(RP), jP.CrossToRef(TP, YP, aP), iP = jP.Dot(aP, IP);
        const mP = iP;
        YP.Wk(nP).DIP(fP), jP.CrossToRef(hP, YP, aP), iP = jP.Dot(aP, IP);
        const OP = iP,
          rP = pP.Cy[10];
        let XP, oP;
        WP > 0 && mP < 0 ? (rP.Wk(SP), XP = JP, oP = RP) : mP > 0 && OP < 0 ? (rP.Wk(wP), XP = RP, oP = fP) : (rP.Wk(lP).scaleInPlace(-1), XP = fP, oP = JP);
        const NP = pP.Cy[9],
          cP = pP.Cy[4];
        XP.subtractToRef(nP, aP), oP.subtractToRef(nP, NP), jP.CrossToRef(aP, NP, cP);
        if (!(jP.Dot(cP, IP) < 0)) return sP.Wk(nP), Math.abs(LP * HP);
        const FP = pP.Cy[5];
        jP.CrossToRef(rP, cP, FP), FP.normalize();
        const kP = pP.Cy[9];
        kP.Wk(XP).DIP(nP);
        const qP = kP.length();
        if (qP < AP.e) return sP.Wk(XP), jP.Distance(PP, XP);
        kP.normalizeFromLength(qP);
        const eP = jP.Dot(FP, kP),
          dP = pP.Cy[7];
        dP.Wk(nP).addInPlace(FP.scaleInPlace(qP * eP)), aP.Wk(dP).DIP(XP), LP = rP.length(), rP.normalizeFromLength(LP);
        let KP = jP.Dot(aP, rP) / Math.max(LP, AP.e);
        return KP = (0, GP.Clamp)(KP, 0, 1), dP.Wk(XP).addInPlace(rP.scaleInPlace(KP * LP)), sP.Wk(dP), jP.Distance(PP, dP)
      }
      static Center(PP, JP) {
        return jP.CenterToRef(PP, JP, jP.Zero())
      }
      static CenterToRef(PP, JP, RP) {
        return RP.nAP((PP._x + JP._x) / 2, (PP._y + JP._y) / 2, (PP._z + JP._z) / 2)
      }
      static RotationFromAxis(PP, JP, RP) {
        const AP = new jP;
        return jP.RotationFromAxisToRef(PP, JP, RP, AP), AP
      }
      static RotationFromAxisToRef(PP, JP, RP, AP) {
        const fP = pP.Quaternion[0];
        return yP.RotationQuaternionFromAxisToRef(PP, JP, RP, fP), fP.toEulerAnglesToRef(AP), AP
      }
    }
    jP._V8PerformanceHack = new jP(.5, .5, .5), jP._UpReadOnly = jP.Up(), jP._DownReadOnly = jP.Down(), jP._LeftHandedForwardReadOnly = jP.Forward(!1), jP._RightHandedForwardReadOnly = jP.Forward(!0), jP._LeftHandedBackwardReadOnly = jP.Backward(!1), jP._RightHandedBackwardReadOnly = jP.Backward(!0), jP._RightReadOnly = jP.Right(), jP._LeftReadOnly = jP.Left(), jP._ZeroReadOnly = jP.Zero(), jP._OneReadOnly = jP.One();
    class vP {
      get x() {
        return this._x
      }
      set x(PP) {
        this._x = PP, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(PP) {
        this._y = PP, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(PP) {
        this._z = PP, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(PP) {
        this._w = PP, this._isDirty = !0
      }
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = PP, this._y = JP, this._z = RP, this._w = AP
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let PP = IP(this._x);
        return PP = 397 * PP ^ IP(this._y), PP = 397 * PP ^ IP(this._z), PP = 397 * PP ^ IP(this._w), PP
      }
      sGP() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(PP, JP) {
        return void 0 === JP && (JP = 0), PP[JP] = this._x, PP[JP + 1] = this._y, PP[JP + 2] = this._z, PP[JP + 3] = this._w, this
      }
      gg(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return vP.FromArrayToRef(PP, JP, this), this
      }
      addInPlace(PP) {
        return this.x += PP._x, this.y += PP._y, this.z += PP._z, this.w += PP._w, this
      }
      addInPlaceFromFloats(PP, JP, RP, AP) {
        return this.x += PP, this.y += JP, this.z += RP, this.w += AP, this
      }
      add(PP) {
        return new vP(this._x + PP.x, this._y + PP.y, this._z + PP.z, this._w + PP.w)
      }
      addToRef(PP, JP) {
        return JP.x = this._x + PP.x, JP.y = this._y + PP.y, JP.z = this._z + PP.z, JP.w = this._w + PP.w, JP
      }
      DIP(PP) {
        return this.x -= PP.x, this.y -= PP.y, this.z -= PP.z, this.w -= PP.w, this
      }
      subtract(PP) {
        return new vP(this._x - PP.x, this._y - PP.y, this._z - PP.z, this._w - PP.w)
      }
      subtractToRef(PP, JP) {
        return JP.x = this._x - PP.x, JP.y = this._y - PP.y, JP.z = this._z - PP.z, JP.w = this._w - PP.w, JP
      }
      subtractFromFloats(PP, JP, RP, AP) {
        return new vP(this._x - PP, this._y - JP, this._z - RP, this._w - AP)
      }
      subtractFromFloatsToRef(PP, JP, RP, AP, fP) {
        return fP.x = this._x - PP, fP.y = this._y - JP, fP.z = this._z - RP, fP.w = this._w - AP, fP
      }
      By() {
        return new vP(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(PP) {
        return PP.x = -this._x, PP.y = -this._y, PP.z = -this._z, PP.w = -this._w, PP
      }
      scaleInPlace(PP) {
        return this.x *= PP, this.y *= PP, this.z *= PP, this.w *= PP, this
      }
      scale(PP) {
        return new vP(this._x * PP, this._y * PP, this._z * PP, this._w * PP)
      }
      scaleToRef(PP, JP) {
        return JP.x = this._x * PP, JP.y = this._y * PP, JP.z = this._z * PP, JP.w = this._w * PP, JP
      }
      scaleAndAddToRef(PP, JP) {
        return JP.x += this._x * PP, JP.y += this._y * PP, JP.z += this._z * PP, JP.w += this._w * PP, JP
      }
      equals(PP) {
        return PP && this._x === PP.x && this._y === PP.y && this._z === PP.z && this._w === PP.w
      }
      equalsWithEpsilon(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
        return PP && (0, GP.WithinEpsilon)(this._x, PP.x, JP) && (0, GP.WithinEpsilon)(this._y, PP.y, JP) && (0, GP.WithinEpsilon)(this._z, PP.z, JP) && (0, GP.WithinEpsilon)(this._w, PP.w, JP)
      }
      GgP(PP, JP, RP, AP) {
        return this._x === PP && this._y === JP && this._z === RP && this._w === AP
      }
      multiplyInPlace(PP) {
        return this.x *= PP.x, this.y *= PP.y, this.z *= PP.z, this.w *= PP.w, this
      }
      multiply(PP) {
        return new vP(this._x * PP.x, this._y * PP.y, this._z * PP.z, this._w * PP.w)
      }
      multiplyToRef(PP, JP) {
        return JP.x = this._x * PP.x, JP.y = this._y * PP.y, JP.z = this._z * PP.z, JP.w = this._w * PP.w, JP
      }
      multiplyByFloats(PP, JP, RP, AP) {
        return new vP(this._x * PP, this._y * JP, this._z * RP, this._w * AP)
      }
      divide(PP) {
        return new vP(this._x / PP.x, this._y / PP.y, this._z / PP.z, this._w / PP.w)
      }
      divideToRef(PP, JP) {
        return JP.x = this._x / PP.x, JP.y = this._y / PP.y, JP.z = this._z / PP.z, JP.w = this._w / PP.w, JP
      }
      divideInPlace(PP) {
        return this.divideToRef(PP, this)
      }
      minimizeInPlace(PP) {
        return PP.x < this._x && (this.x = PP.x), PP.y < this._y && (this.y = PP.y), PP.z < this._z && (this.z = PP.z), PP.w < this._w && (this.w = PP.w), this
      }
      maximizeInPlace(PP) {
        return PP.x > this._x && (this.x = PP.x), PP.y > this._y && (this.y = PP.y), PP.z > this._z && (this.z = PP.z), PP.w > this._w && (this.w = PP.w), this
      }
      minimizeInPlaceFromFloats(PP, JP, RP, AP) {
        return this.x = Math.min(PP, this._x), this.y = Math.min(JP, this._y), this.z = Math.min(RP, this._z), this.w = Math.min(AP, this._w), this
      }
      maximizeInPlaceFromFloats(PP, JP, RP, AP) {
        return this.x = Math.max(PP, this._x), this.y = Math.max(JP, this._y), this.z = Math.max(RP, this._z), this.w = Math.max(AP, this._w), this
      }
      floorToRef(PP) {
        return PP.x = Math.floor(this._x), PP.y = Math.floor(this._y), PP.z = Math.floor(this._z), PP.w = Math.floor(this._w), PP
      }
      floor() {
        return new vP(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(PP) {
        return PP.x = this._x - Math.floor(this._x), PP.y = this._y - Math.floor(this._y), PP.z = this._z - Math.floor(this._z), PP.w = this._w - Math.floor(this._w), PP
      }
      fract() {
        return new vP(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(PP) {
        return 0 === PP || 1 === PP ? this : this.scaleInPlace(1 / PP)
      }
      normalizeToNew() {
        return this.normalizeToRef(new vP)
      }
      normalizeToRef(PP) {
        const JP = this.length();
        return 0 === JP || 1 === JP ? (PP.x = this._x, PP.y = this._y, PP.z = this._z, PP.w = this._w, PP) : this.scaleToRef(1 / JP, PP)
      }
      toVector3() {
        return new jP(this._x, this._y, this._z)
      }
      clone() {
        return new vP(this._x, this._y, this._z, this._w)
      }
      Wk(PP) {
        return this.x = PP.x, this.y = PP.y, this.z = PP.z, this.w = PP.w, this
      }
      nAP(PP, JP, RP, AP) {
        return this.x = PP, this.y = JP, this.z = RP, this.w = AP, this
      }
      set(PP, JP, RP, AP) {
        return this.nAP(PP, JP, RP, AP)
      }
      BRP(PP) {
        return this.x = this.y = this.z = this.w = PP, this
      }
      dot(PP) {
        return this._x * PP.x + this._y * PP.y + this._z * PP.z + this._w * PP.w
      }
      static FromArray(PP, JP) {
        return JP || (JP = 0), new vP(PP[JP], PP[JP + 1], PP[JP + 2], PP[JP + 3])
      }
      static FromArrayToRef(PP, JP, RP) {
        return RP.x = PP[JP], RP.y = PP[JP + 1], RP.z = PP[JP + 2], RP.w = PP[JP + 3], RP
      }
      static FromFloatArrayToRef(PP, JP, RP) {
        return vP.FromArrayToRef(PP, JP, RP), RP
      }
      static FromFloatsToRef(PP, JP, RP, AP, fP) {
        return fP.x = PP, fP.y = JP, fP.z = RP, fP.w = AP, fP
      }
      static Zero() {
        return new vP(0, 0, 0, 0)
      }
      static One() {
        return new vP(1, 1, 1, 1)
      }
      static Random() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new vP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
      }
      static RandomToRef() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        return RP.x = (0, GP.RandomRange)(PP, JP), RP.y = (0, GP.RandomRange)(PP, JP), RP.z = (0, GP.RandomRange)(PP, JP), RP.w = (0, GP.RandomRange)(PP, JP), RP
      }
      static Clamp(PP, JP, RP) {
        return vP.ClampToRef(PP, JP, RP, new vP)
      }
      static ClampToRef(PP, JP, RP, AP) {
        return AP.x = (0, GP.Clamp)(PP.x, JP.x, RP.x), AP.y = (0, GP.Clamp)(PP.y, JP.y, RP.y), AP.z = (0, GP.Clamp)(PP.z, JP.z, RP.z), AP.w = (0, GP.Clamp)(PP.w, JP.w, RP.w), AP
      }
      static CheckExtends(PP, JP, RP) {
        JP.minimizeInPlace(PP), RP.maximizeInPlace(PP)
      }
      static get ZeroReadOnly() {
        return vP._ZeroReadOnly
      }
      static Normalize(PP) {
        return vP.NormalizeToRef(PP, new vP)
      }
      static NormalizeToRef(PP, JP) {
        return PP.normalizeToRef(JP), JP
      }
      static Minimize(PP, JP) {
        const RP = new vP;
        return RP.Wk(PP), RP.minimizeInPlace(JP), RP
      }
      static Maximize(PP, JP) {
        const RP = new vP;
        return RP.Wk(PP), RP.maximizeInPlace(JP), RP
      }
      static Distance(PP, JP) {
        return Math.sqrt(vP.DistanceSquared(PP, JP))
      }
      static DistanceSquared(PP, JP) {
        const RP = PP.x - JP.x,
          AP = PP.y - JP.y,
          fP = PP.z - JP.z,
          sP = PP.w - JP.w;
        return RP * RP + AP * AP + fP * fP + sP * sP
      }
      static Center(PP, JP) {
        return vP.CenterToRef(PP, JP, new vP)
      }
      static CenterToRef(PP, JP, RP) {
        return RP.x = (PP.x + JP.x) / 2, RP.y = (PP.y + JP.y) / 2, RP.z = (PP.z + JP.z) / 2, RP.w = (PP.w + JP.w) / 2, RP
      }
      static TransformCoordinates(PP, JP) {
        return vP.TransformCoordinatesToRef(PP, JP, new vP)
      }
      static TransformCoordinatesToRef(PP, JP, RP) {
        return vP.TransformCoordinatesFromFloatsToRef(PP._x, PP._y, PP._z, JP, RP), RP
      }
      static TransformCoordinatesFromFloatsToRef(PP, JP, RP, AP, fP) {
        const sP = AP.m,
          SP = PP * sP[0] + JP * sP[4] + RP * sP[8] + sP[12],
          GP = PP * sP[1] + JP * sP[5] + RP * sP[9] + sP[13],
          lP = PP * sP[2] + JP * sP[6] + RP * sP[10] + sP[14],
          wP = PP * sP[3] + JP * sP[7] + RP * sP[11] + sP[15];
        return fP.x = SP, fP.y = GP, fP.z = lP, fP.w = wP, fP
      }
      static TransformNormal(PP, JP) {
        return vP.TransformNormalToRef(PP, JP, new vP)
      }
      static TransformNormalToRef(PP, JP, RP) {
        const AP = JP.m,
          fP = PP.x * AP[0] + PP.y * AP[4] + PP.z * AP[8],
          sP = PP.x * AP[1] + PP.y * AP[5] + PP.z * AP[9],
          SP = PP.x * AP[2] + PP.y * AP[6] + PP.z * AP[10];
        return RP.x = fP, RP.y = sP, RP.z = SP, RP.w = PP.w, RP
      }
      static TransformNormalFromFloatsToRef(PP, JP, RP, AP, fP, sP) {
        const SP = fP.m;
        return sP.x = PP * SP[0] + JP * SP[4] + RP * SP[8], sP.y = PP * SP[1] + JP * SP[5] + RP * SP[9], sP.z = PP * SP[2] + JP * SP[6] + RP * SP[10], sP.w = AP, sP
      }
      static FromVector3(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new vP(PP._x, PP._y, PP._z, JP)
      }
      static Dot(PP, JP) {
        return PP.x * JP.x + PP.y * JP.y + PP.z * JP.z + PP.w * JP.w
      }
    }
    vP._V8PerformanceHack = new vP(.5, .5, .5, .5), vP._ZeroReadOnly = vP.Zero();
    class yP {
      get x() {
        return this._x
      }
      set x(PP) {
        this._x = PP, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(PP) {
        this._y = PP, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(PP) {
        this._z = PP, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(PP) {
        this._w = PP, this._isDirty = !0
      }
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = PP, this._y = JP, this._z = RP, this._w = AP
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let PP = IP(this._x);
        return PP = 397 * PP ^ IP(this._y), PP = 397 * PP ^ IP(this._z), PP = 397 * PP ^ IP(this._w), PP
      }
      sGP() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return PP[JP] = this._x, PP[JP + 1] = this._y, PP[JP + 2] = this._z, PP[JP + 3] = this._w, this
      }
      gg(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return yP.FromArrayToRef(PP, JP, this)
      }
      equals(PP) {
        return PP && this._x === PP._x && this._y === PP._y && this._z === PP._z && this._w === PP._w
      }
      equalsWithEpsilon(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
        return PP && (0, GP.WithinEpsilon)(this._x, PP._x, JP) && (0, GP.WithinEpsilon)(this._y, PP._y, JP) && (0, GP.WithinEpsilon)(this._z, PP._z, JP) && (0, GP.WithinEpsilon)(this._w, PP._w, JP)
      }
      isApprox(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.e;
        return PP && ((0, GP.WithinEpsilon)(this._x, PP._x, JP) && (0, GP.WithinEpsilon)(this._y, PP._y, JP) && (0, GP.WithinEpsilon)(this._z, PP._z, JP) && (0, GP.WithinEpsilon)(this._w, PP._w, JP) || (0, GP.WithinEpsilon)(this._x, -PP._x, JP) && (0, GP.WithinEpsilon)(this._y, -PP._y, JP) && (0, GP.WithinEpsilon)(this._z, -PP._z, JP) && (0, GP.WithinEpsilon)(this._w, -PP._w, JP))
      }
      clone() {
        return new yP(this._x, this._y, this._z, this._w)
      }
      Wk(PP) {
        return this._x = PP._x, this._y = PP._y, this._z = PP._z, this._w = PP._w, this._isDirty = !0, this
      }
      nAP(PP, JP, RP, AP) {
        return this._x = PP, this._y = JP, this._z = RP, this._w = AP, this._isDirty = !0, this
      }
      set(PP, JP, RP, AP) {
        return this.nAP(PP, JP, RP, AP)
      }
      BRP(PP) {
        return this.nAP(PP, PP, PP, PP)
      }
      add(PP) {
        return new yP(this._x + PP._x, this._y + PP._y, this._z + PP._z, this._w + PP._w)
      }
      addInPlace(PP) {
        return this._x += PP._x, this._y += PP._y, this._z += PP._z, this._w += PP._w, this._isDirty = !0, this
      }
      addToRef(PP, JP) {
        return JP._x = this._x + PP._x, JP._y = this._y + PP._y, JP._z = this._z + PP._z, JP._w = this._w + PP._w, JP._isDirty = !0, JP
      }
      addInPlaceFromFloats(PP, JP, RP, AP) {
        return this._x += PP, this._y += JP, this._z += RP, this._w += AP, this._isDirty = !0, this
      }
      subtractToRef(PP, JP) {
        return JP._x = this._x - PP._x, JP._y = this._y - PP._y, JP._z = this._z - PP._z, JP._w = this._w - PP._w, JP._isDirty = !0, JP
      }
      subtractFromFloats(PP, JP, RP, AP) {
        return this.subtractFromFloatsToRef(PP, JP, RP, AP, new yP)
      }
      subtractFromFloatsToRef(PP, JP, RP, AP, fP) {
        return fP._x = this._x - PP, fP._y = this._y - JP, fP._z = this._z - RP, fP._w = this._w - AP, fP._isDirty = !0, fP
      }
      subtract(PP) {
        return new yP(this._x - PP._x, this._y - PP._y, this._z - PP._z, this._w - PP._w)
      }
      DIP(PP) {
        return this._x -= PP._x, this._y -= PP._y, this._z -= PP._z, this._w -= PP._w, this._isDirty = !0, this
      }
      scale(PP) {
        return new yP(this._x * PP, this._y * PP, this._z * PP, this._w * PP)
      }
      scaleToRef(PP, JP) {
        return JP._x = this._x * PP, JP._y = this._y * PP, JP._z = this._z * PP, JP._w = this._w * PP, JP._isDirty = !0, JP
      }
      scaleInPlace(PP) {
        return this._x *= PP, this._y *= PP, this._z *= PP, this._w *= PP, this._isDirty = !0, this
      }
      scaleAndAddToRef(PP, JP) {
        return JP._x += this._x * PP, JP._y += this._y * PP, JP._z += this._z * PP, JP._w += this._w * PP, JP._isDirty = !0, JP
      }
      multiply(PP) {
        const JP = new yP(0, 0, 0, 1);
        return this.multiplyToRef(PP, JP), JP
      }
      multiplyToRef(PP, JP) {
        const RP = this._x * PP._w + this._y * PP._z - this._z * PP._y + this._w * PP._x,
          AP = -this._x * PP._z + this._y * PP._w + this._z * PP._x + this._w * PP._y,
          fP = this._x * PP._y - this._y * PP._x + this._z * PP._w + this._w * PP._z,
          sP = -this._x * PP._x - this._y * PP._y - this._z * PP._z + this._w * PP._w;
        return JP.nAP(RP, AP, fP, sP), JP
      }
      multiplyInPlace(PP) {
        return this.multiplyToRef(PP, this)
      }
      multiplyByFloats(PP, JP, RP, AP) {
        return this._x *= PP, this._y *= JP, this._z *= RP, this._w *= AP, this._isDirty = !0, this
      }
      divide(PP) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(PP, JP) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(PP) {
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
      By() {
        return this.negateToRef(new yP)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(PP) {
        return PP._x = -this._x, PP._y = -this._y, PP._z = -this._z, PP._w = -this._w, PP._isDirty = !0, PP
      }
      GgP(PP, JP, RP, AP) {
        return this._x === PP && this._y === JP && this._z === RP && this._w === AP
      }
      floorToRef(PP) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(PP) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(PP) {
        return PP.nAP(-this._x, -this._y, -this._z, this._w), PP
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new yP(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const PP = this.conjugate(),
          JP = this.lengthSquared();
        return 0 == JP || 1 == JP || PP.scaleInPlace(1 / JP), PP
      }
      invertInPlace() {
        this.conjugateInPlace();
        const PP = this.lengthSquared();
        return 0 == PP || 1 == PP || this.scaleInPlace(1 / PP), this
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
      normalizeFromLength(PP) {
        return 0 === PP || 1 === PP ? this : this.scaleInPlace(1 / PP)
      }
      normalizeToNew() {
        const PP = new yP(0, 0, 0, 1);
        return this.normalizeToRef(PP), PP
      }
      normalizeToRef(PP) {
        const JP = this.length();
        return 0 === JP || 1 === JP ? PP.nAP(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / JP, PP)
      }
      toEulerAngles() {
        const PP = jP.Zero();
        return this.toEulerAnglesToRef(PP), PP
      }
      toEulerAnglesToRef(PP) {
        const JP = this._z,
          RP = this._x,
          AP = this._y,
          fP = this._w,
          sP = AP * JP - RP * fP,
          SP = .4999999;
        if (sP < -SP) PP._y = 2 * Math.atan2(AP, fP), PP._x = Math.PI / 2, PP._z = 0, PP._isDirty = !0;
        else if (sP > SP) PP._y = 2 * Math.atan2(AP, fP), PP._x = -Math.PI / 2, PP._z = 0, PP._isDirty = !0;
        else {
          const SP = fP * fP,
            GP = JP * JP,
            lP = RP * RP,
            wP = AP * AP;
          PP._z = Math.atan2(2 * (RP * AP + JP * fP), -GP - lP + wP + SP), PP._x = Math.asin(-2 * sP), PP._y = Math.atan2(2 * (JP * RP + AP * fP), GP - lP - wP + SP), PP._isDirty = !0
        }
        return PP
      }
      toAlphaBetaGammaToRef(PP) {
        const JP = this._z,
          RP = this._x,
          AP = this._y,
          fP = this._w,
          sP = Math.sqrt(RP * RP + AP * AP),
          SP = Math.sqrt(JP * JP + fP * fP),
          GP = 2 * Math.atan2(sP, SP),
          lP = 2 * Math.atan2(JP, fP),
          wP = 2 * Math.atan2(AP, RP),
          IP = (lP + wP) / 2,
          gP = (lP - wP) / 2;
        return PP.set(gP, GP, IP), PP
      }
      toRotationMatrix(PP) {
        return zP.FromQuaternionToRef(this, PP), PP
      }
      fromRotationMatrix(PP) {
        return yP.FromRotationMatrixToRef(PP, this), this
      }
      dot(PP) {
        return this._x * PP._x + this._y * PP._y + this._z * PP._z + this._w * PP._w
      }
      toAxisAngle() {
        const PP = jP.Zero();
        return {
          axis: PP,
          angle: this.toAxisAngleToRef(PP)
        }
      }
      toAxisAngleToRef(PP) {
        let JP;
        const RP = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          AP = this._w;
        return RP > 0 ? (JP = 2 * Math.atan2(RP, AP), PP.set(this._x / RP, this._y / RP, this._z / RP)) : (JP = 0, PP.set(1, 0, 0)), JP
      }
      static FromRotationMatrix(PP) {
        const JP = new yP;
        return yP.FromRotationMatrixToRef(PP, JP), JP
      }
      static FromRotationMatrixToRef(PP, JP) {
        const RP = PP.m,
          AP = RP[0],
          fP = RP[4],
          sP = RP[8],
          SP = RP[1],
          GP = RP[5],
          lP = RP[9],
          wP = RP[2],
          IP = RP[6],
          gP = RP[10],
          jP = AP + GP + gP;
        let vP;
        return jP > 0 ? (vP = .5 / Math.sqrt(jP + 1), JP._w = .25 / vP, JP._x = (IP - lP) * vP, JP._y = (sP - wP) * vP, JP._z = (SP - fP) * vP, JP._isDirty = !0) : AP > GP && AP > gP ? (vP = 2 * Math.sqrt(1 + AP - GP - gP), JP._w = (IP - lP) / vP, JP._x = .25 * vP, JP._y = (fP + SP) / vP, JP._z = (sP + wP) / vP, JP._isDirty = !0) : GP > gP ? (vP = 2 * Math.sqrt(1 + GP - AP - gP), JP._w = (sP - wP) / vP, JP._x = (fP + SP) / vP, JP._y = .25 * vP, JP._z = (lP + IP) / vP, JP._isDirty = !0) : (vP = 2 * Math.sqrt(1 + gP - AP - GP), JP._w = (SP - fP) / vP, JP._x = (sP + wP) / vP, JP._y = (lP + IP) / vP, JP._z = .25 * vP, JP._isDirty = !0), JP
      }
      static Dot(PP, JP) {
        return PP._x * JP._x + PP._y * JP._y + PP._z * JP._z + PP._w * JP._w
      }
      static AreClose(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const AP = yP.Dot(PP, JP);
        return 1 - AP * AP <= RP
      }
      static SmoothToRef(PP, JP, RP, AP, fP) {
        let sP = 0 === AP ? 1 : RP / AP;
        return sP = (0, GP.Clamp)(sP, 0, 1), yP.SlerpToRef(PP, JP, sP, fP), fP
      }
      static Zero() {
        return new yP(0, 0, 0, 0)
      }
      static Inverse(PP) {
        return new yP(-PP._x, -PP._y, -PP._z, PP._w)
      }
      static InverseToRef(PP, JP) {
        return JP.set(-PP._x, -PP._y, -PP._z, PP._w), JP
      }
      static Identity() {
        return new yP(0, 0, 0, 1)
      }
      static IsIdentity(PP) {
        return PP && 0 === PP._x && 0 === PP._y && 0 === PP._z && 1 === PP._w
      }
      static RotationAxis(PP, JP) {
        return yP.RotationAxisToRef(PP, JP, new yP)
      }
      static RotationAxisToRef(PP, JP, RP) {
        RP._w = Math.cos(JP / 2);
        const AP = Math.sin(JP / 2) / PP.length();
        return RP._x = PP._x * AP, RP._y = PP._y * AP, RP._z = PP._z * AP, RP._isDirty = !0, RP
      }
      static FromArray(PP, JP) {
        return JP || (JP = 0), new yP(PP[JP], PP[JP + 1], PP[JP + 2], PP[JP + 3])
      }
      static FromArrayToRef(PP, JP, RP) {
        return RP._x = PP[JP], RP._y = PP[JP + 1], RP._z = PP[JP + 2], RP._w = PP[JP + 3], RP._isDirty = !0, RP
      }
      static FromFloatsToRef(PP, JP, RP, AP, fP) {
        return fP.nAP(PP, JP, RP, AP), fP
      }
      static FromEulerAngles(PP, JP, RP) {
        const AP = new yP;
        return yP.RotationYawPitchRollToRef(JP, PP, RP, AP), AP
      }
      static FromEulerAnglesToRef(PP, JP, RP, AP) {
        return yP.RotationYawPitchRollToRef(JP, PP, RP, AP), AP
      }
      static FromEulerVector(PP) {
        const JP = new yP;
        return yP.RotationYawPitchRollToRef(PP._y, PP._x, PP._z, JP), JP
      }
      static FromEulerVectorToRef(PP, JP) {
        return yP.RotationYawPitchRollToRef(PP._y, PP._x, PP._z, JP), JP
      }
      static FromUnitVectorsToRef(PP, JP, RP) {
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AP.e;
        const sP = jP.Dot(PP, JP) + 1;
        return sP < fP ? Math.abs(PP.x) > Math.abs(PP.z) ? RP.set(-PP.y, PP.x, 0, 0) : RP.set(0, -PP.z, PP.y, 0) : (jP.CrossToRef(PP, JP, xP.Cy[0]), RP.set(xP.Cy[0].x, xP.Cy[0].y, xP.Cy[0].z, sP)), RP.normalize()
      }
      static RotationYawPitchRoll(PP, JP, RP) {
        const AP = new yP;
        return yP.RotationYawPitchRollToRef(PP, JP, RP, AP), AP
      }
      static RotationYawPitchRollToRef(PP, JP, RP, AP) {
        const fP = .5 * RP,
          sP = .5 * JP,
          SP = .5 * PP,
          GP = Math.sin(fP),
          lP = Math.cos(fP),
          wP = Math.sin(sP),
          IP = Math.cos(sP),
          gP = Math.sin(SP),
          jP = Math.cos(SP);
        return AP._x = jP * wP * lP + gP * IP * GP, AP._y = gP * IP * lP - jP * wP * GP, AP._z = jP * IP * GP - gP * wP * lP, AP._w = jP * IP * lP + gP * wP * GP, AP._isDirty = !0, AP
      }
      static RotationAlphaBetaGamma(PP, JP, RP) {
        const AP = new yP;
        return yP.RotationAlphaBetaGammaToRef(PP, JP, RP, AP), AP
      }
      static RotationAlphaBetaGammaToRef(PP, JP, RP, AP) {
        const fP = .5 * (RP + PP),
          sP = .5 * (RP - PP),
          SP = .5 * JP;
        return AP._x = Math.cos(sP) * Math.sin(SP), AP._y = Math.sin(sP) * Math.sin(SP), AP._z = Math.sin(fP) * Math.cos(SP), AP._w = Math.cos(fP) * Math.cos(SP), AP._isDirty = !0, AP
      }
      static RotationQuaternionFromAxis(PP, JP, RP) {
        const AP = new yP(0, 0, 0, 0);
        return yP.RotationQuaternionFromAxisToRef(PP, JP, RP, AP), AP
      }
      static RotationQuaternionFromAxisToRef(PP, JP, RP, AP) {
        const fP = pP.Matrix[0];
        return PP = PP.normalizeToRef(pP.Cy[0]), JP = JP.normalizeToRef(pP.Cy[1]), RP = RP.normalizeToRef(pP.Cy[2]), zP.FromXYZAxesToRef(PP, JP, RP, fP), yP.FromRotationMatrixToRef(fP, AP), AP
      }
      static FromLookDirectionLH(PP, JP) {
        const RP = new yP;
        return yP.FromLookDirectionLHToRef(PP, JP, RP), RP
      }
      static FromLookDirectionLHToRef(PP, JP, RP) {
        const AP = pP.Matrix[0];
        return zP.LookDirectionLHToRef(PP, JP, AP), yP.FromRotationMatrixToRef(AP, RP), RP
      }
      static FromLookDirectionRH(PP, JP) {
        const RP = new yP;
        return yP.FromLookDirectionRHToRef(PP, JP, RP), RP
      }
      static FromLookDirectionRHToRef(PP, JP, RP) {
        const AP = pP.Matrix[0];
        return zP.LookDirectionRHToRef(PP, JP, AP), yP.FromRotationMatrixToRef(AP, RP)
      }
      static Slerp(PP, JP, RP) {
        const AP = yP.Identity();
        return yP.SlerpToRef(PP, JP, RP, AP), AP
      }
      static SlerpToRef(PP, JP, RP, AP) {
        let fP, sP, SP = PP._x * JP._x + PP._y * JP._y + PP._z * JP._z + PP._w * JP._w,
          GP = !1;
        if (SP < 0 && (GP = !0, SP = -SP), SP > .999999) sP = 1 - RP, fP = GP ? -RP : RP;
        else {
          const PP = Math.acos(SP),
            JP = 1 / Math.sin(PP);
          sP = Math.sin((1 - RP) * PP) * JP, fP = GP ? -Math.sin(RP * PP) * JP : Math.sin(RP * PP) * JP
        }
        return AP._x = sP * PP._x + fP * JP._x, AP._y = sP * PP._y + fP * JP._y, AP._z = sP * PP._z + fP * JP._z, AP._w = sP * PP._w + fP * JP._w, AP._isDirty = !0, AP
      }
      static Hermite(PP, JP, RP, AP, fP) {
        const sP = fP * fP,
          SP = fP * sP,
          GP = 2 * SP - 3 * sP + 1,
          lP = -2 * SP + 3 * sP,
          wP = SP - 2 * sP + fP,
          IP = SP - sP,
          gP = PP._x * GP + RP._x * lP + JP._x * wP + AP._x * IP,
          jP = PP._y * GP + RP._y * lP + JP._y * wP + AP._y * IP,
          vP = PP._z * GP + RP._z * lP + JP._z * wP + AP._z * IP,
          zP = PP._w * GP + RP._w * lP + JP._w * wP + AP._w * IP;
        return new yP(gP, jP, vP, zP)
      }
      static Hermite1stDerivative(PP, JP, RP, AP, fP) {
        const sP = new yP;
        return this.Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP), sP
      }
      static Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP) {
        const SP = fP * fP;
        return sP._x = 6 * (SP - fP) * PP._x + (3 * SP - 4 * fP + 1) * JP._x + 6 * (-SP + fP) * RP._x + (3 * SP - 2 * fP) * AP._x, sP._y = 6 * (SP - fP) * PP._y + (3 * SP - 4 * fP + 1) * JP._y + 6 * (-SP + fP) * RP._y + (3 * SP - 2 * fP) * AP._y, sP._z = 6 * (SP - fP) * PP._z + (3 * SP - 4 * fP + 1) * JP._z + 6 * (-SP + fP) * RP._z + (3 * SP - 2 * fP) * AP._z, sP._w = 6 * (SP - fP) * PP._w + (3 * SP - 4 * fP + 1) * JP._w + 6 * (-SP + fP) * RP._w + (3 * SP - 2 * fP) * AP._w, sP._isDirty = !0, sP
      }
      static Normalize(PP) {
        const JP = yP.Zero();
        return yP.NormalizeToRef(PP, JP), JP
      }
      static NormalizeToRef(PP, JP) {
        return PP.normalizeToRef(JP), JP
      }
      static Clamp(PP, JP, RP) {
        const AP = new yP;
        return yP.ClampToRef(PP, JP, RP, AP), AP
      }
      static ClampToRef(PP, JP, RP, AP) {
        return AP.nAP((0, GP.Clamp)(PP.x, JP.x, RP.x), (0, GP.Clamp)(PP.y, JP.y, RP.y), (0, GP.Clamp)(PP.z, JP.z, RP.z), (0, GP.Clamp)(PP.w, JP.w, RP.w))
      }
      static Random() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new yP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
      }
      static RandomToRef() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).nAP((0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP), (0, GP.RandomRange)(PP, JP))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(PP, JP) {
        return Math.sqrt(yP.DistanceSquared(PP, JP))
      }
      static DistanceSquared(PP, JP) {
        const RP = PP.x - JP.x,
          AP = PP.y - JP.y,
          fP = PP.z - JP.z,
          sP = PP.w - JP.w;
        return RP * RP + AP * AP + fP * fP + sP * sP
      }
      static Center(PP, JP) {
        return yP.CenterToRef(PP, JP, yP.Zero())
      }
      static CenterToRef(PP, JP, RP) {
        return RP.nAP((PP.x + JP.x) / 2, (PP.y + JP.y) / 2, (PP.z + JP.z) / 2, (PP.w + JP.w) / 2)
      }
    }
    yP._V8PerformanceHack = new yP(.5, .5, .5, .5);
    class zP {
      static get Use64Bits() {
        return sP.e.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = lP.h._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = PP, this._isIdentity3x2 = PP || RP, this._isIdentityDirty = !this._isIdentity && JP, this._isIdentity3x2Dirty = !this._isIdentity3x2 && AP
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, sP.e.MatrixTrackPrecisionChange && sP.e.MatrixTrackedMatrices.push(this), this._m = new sP.e.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const PP = this._m;
          this._isIdentity = 1 === PP[0] && 0 === PP[1] && 0 === PP[2] && 0 === PP[3] && 0 === PP[4] && 1 === PP[5] && 0 === PP[6] && 0 === PP[7] && 0 === PP[8] && 0 === PP[9] && 1 === PP[10] && 0 === PP[11] && 0 === PP[12] && 0 === PP[13] && 0 === PP[14] && 1 === PP[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const PP = this._m,
          JP = PP[0],
          RP = PP[1],
          AP = PP[2],
          fP = PP[3],
          sP = PP[4],
          SP = PP[5],
          GP = PP[6],
          lP = PP[7],
          wP = PP[8],
          IP = PP[9],
          gP = PP[10],
          jP = PP[11],
          vP = PP[12],
          yP = PP[13],
          zP = PP[14],
          pP = PP[15],
          xP = gP * pP - zP * jP,
          LP = IP * pP - yP * jP,
          HP = IP * zP - yP * gP,
          ZP = wP * pP - vP * jP,
          nP = wP * zP - gP * vP,
          DP = wP * yP - vP * IP;
        return JP * +(SP * xP - GP * LP + lP * HP) + RP * -(sP * xP - GP * ZP + lP * nP) + AP * +(sP * LP - SP * ZP + lP * DP) + fP * -(sP * HP - SP * nP + GP * DP)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!PP) return this._m;
        const RP = this._m;
        for (let AP = 0; AP < 16; AP++) PP[JP + AP] = RP[AP];
        return this
      }
      sGP() {
        return this._m
      }
      gg(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return zP.FromArrayToRef(PP, JP, this)
      }
      nAP() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return zP.FromArrayToRef(JP, 0, this)
      }
      set() {
        const PP = this._m;
        for (let JP = 0; JP < 16; JP++) PP[JP] = JP < 0 || arguments.length <= JP ? void 0 : arguments[JP];
        return this.markAsUpdated(), this
      }
      BRP(PP) {
        const JP = this._m;
        for (let RP = 0; RP < 16; RP++) JP[RP] = PP;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return zP.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(PP) {
        const JP = new zP;
        return this.addToRef(PP, JP), JP
      }
      addToRef(PP, JP) {
        const RP = this._m,
          AP = JP._m,
          fP = PP.m;
        for (let sP = 0; sP < 16; sP++) AP[sP] = RP[sP] + fP[sP];
        return JP.markAsUpdated(), JP
      }
      addToSelf(PP) {
        const JP = this._m,
          RP = PP.m;
        return JP[0] += RP[0], JP[1] += RP[1], JP[2] += RP[2], JP[3] += RP[3], JP[4] += RP[4], JP[5] += RP[5], JP[6] += RP[6], JP[7] += RP[7], JP[8] += RP[8], JP[9] += RP[9], JP[10] += RP[10], JP[11] += RP[11], JP[12] += RP[12], JP[13] += RP[13], JP[14] += RP[14], JP[15] += RP[15], this.markAsUpdated(), this
      }
      addInPlace(PP) {
        const JP = this._m,
          RP = PP.m;
        for (let AP = 0; AP < 16; AP++) JP[AP] += RP[AP];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const PP = this._m;
        for (let JP = 0; JP < 16; JP++) PP[JP] += JP < 0 || arguments.length <= JP ? void 0 : arguments[JP];
        return this.markAsUpdated(), this
      }
      subtract(PP) {
        const JP = this._m,
          RP = PP.m;
        for (let AP = 0; AP < 16; AP++) JP[AP] -= RP[AP];
        return this.markAsUpdated(), this
      }
      subtractToRef(PP, JP) {
        const RP = this._m,
          AP = PP.m,
          fP = JP._m;
        for (let sP = 0; sP < 16; sP++) fP[sP] = RP[sP] - AP[sP];
        return JP.markAsUpdated(), JP
      }
      DIP(PP) {
        const JP = this._m,
          RP = PP.m;
        for (let AP = 0; AP < 16; AP++) JP[AP] -= RP[AP];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return this.subtractFromFloatsToRef(...JP, new zP)
      }
      subtractFromFloatsToRef() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        const AP = JP.pop(),
          fP = this._m,
          sP = AP._m,
          SP = JP;
        for (let GP = 0; GP < 16; GP++) sP[GP] = fP[GP] - SP[GP];
        return AP.markAsUpdated(), AP
      }
      invertToRef(PP) {
        return !0 === this._isIdentity ? (zP.IdentityToRef(PP), PP) : ((0, lP.e)(this, PP.sGP()) ? PP.markAsUpdated() : PP.Wk(this), PP)
      }
      addAtIndex(PP, JP) {
        return this._m[PP] += JP, this.markAsUpdated(), this
      }
      multiplyAtIndex(PP, JP) {
        return this._m[PP] *= JP, this.markAsUpdated(), this
      }
      setTranslationFromFloats(PP, JP, RP) {
        return this._m[12] = PP, this._m[13] = JP, this._m[14] = RP, this.markAsUpdated(), this
      }
      addTranslationFromFloats(PP, JP, RP) {
        return this._m[12] += PP, this._m[13] += JP, this._m[14] += RP, this.markAsUpdated(), this
      }
      setTranslation(PP) {
        return this.setTranslationFromFloats(PP._x, PP._y, PP._z)
      }
      getTranslation() {
        return new jP(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(PP) {
        return PP.x = this._m[12], PP.y = this._m[13], PP.z = this._m[14], PP
      }
      removeRotationAndScaling() {
        const PP = this.m;
        return zP.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, PP[12], PP[13], PP[14], PP[15], this), this._updateIdentityStatus(0 === PP[12] && 0 === PP[13] && 0 === PP[14] && 1 === PP[15]), this
      }
      Wk(PP) {
        PP.copyToArray(this._m);
        const JP = PP;
        return this.updateFlag = JP.updateFlag, this._updateIdentityStatus(JP._isIdentity, JP._isIdentityDirty, JP._isIdentity3x2, JP._isIdentity3x2Dirty), this
      }
      copyToArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, lP.d)(this, PP, JP), this
      }
      multiply(PP) {
        const JP = new zP;
        return this.multiplyToRef(PP, JP), JP
      }
      multiplyInPlace(PP) {
        const JP = this._m,
          RP = PP.m;
        for (let AP = 0; AP < 16; AP++) JP[AP] *= RP[AP];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const PP = this._m;
        for (let JP = 0; JP < 16; JP++) PP[JP] *= JP < 0 || arguments.length <= JP ? void 0 : arguments[JP];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        const AP = JP.pop(),
          fP = this._m,
          sP = AP._m,
          SP = JP;
        for (let GP = 0; GP < 16; GP++) sP[GP] = fP[GP] * SP[GP];
        return AP.markAsUpdated(), AP
      }
      multiplyToRef(PP, JP) {
        return this._isIdentity ? (JP.Wk(PP), JP) : PP._isIdentity ? (JP.Wk(this), JP) : (this.multiplyToArray(PP, JP._m, 0), JP.markAsUpdated(), JP)
      }
      multiplyToArray(PP, JP, RP) {
        return (0, lP.i)(this, PP, JP, RP), this
      }
      divide(PP) {
        return this.divideToRef(PP, new zP)
      }
      divideToRef(PP, JP) {
        const RP = this._m,
          AP = PP.m,
          fP = JP._m;
        for (let sP = 0; sP < 16; sP++) fP[sP] = RP[sP] / AP[sP];
        return JP.markAsUpdated(), JP
      }
      divideInPlace(PP) {
        const JP = this._m,
          RP = PP.m;
        for (let AP = 0; AP < 16; AP++) JP[AP] /= RP[AP];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(PP) {
        const JP = this._m,
          RP = PP.m;
        for (let AP = 0; AP < 16; AP++) JP[AP] = Math.min(JP[AP], RP[AP]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const PP = this._m;
        for (let JP = 0; JP < 16; JP++) PP[JP] = Math.min(PP[JP], JP < 0 || arguments.length <= JP ? void 0 : arguments[JP]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(PP) {
        const JP = this._m,
          RP = PP.m;
        for (let AP = 0; AP < 16; AP++) JP[AP] = Math.max(JP[AP], RP[AP]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const PP = this._m;
        for (let JP = 0; JP < 16; JP++) PP[JP] = Math.max(PP[JP], JP < 0 || arguments.length <= JP ? void 0 : arguments[JP]);
        return this.markAsUpdated(), this
      }
      By() {
        return this.negateToRef(new zP)
      }
      negateInPlace() {
        const PP = this._m;
        for (let JP = 0; JP < 16; JP++) PP[JP] = -PP[JP];
        return this.markAsUpdated(), this
      }
      negateToRef(PP) {
        const JP = this._m,
          RP = PP._m;
        for (let AP = 0; AP < 16; AP++) RP[AP] = -JP[AP];
        return PP.markAsUpdated(), PP
      }
      equals(PP) {
        const JP = PP;
        if (!JP) return !1;
        if ((this._isIdentity || JP._isIdentity) && !this._isIdentityDirty && !JP._isIdentityDirty) return this._isIdentity && JP._isIdentity;
        const RP = this.m,
          AP = JP.m;
        return RP[0] === AP[0] && RP[1] === AP[1] && RP[2] === AP[2] && RP[3] === AP[3] && RP[4] === AP[4] && RP[5] === AP[5] && RP[6] === AP[6] && RP[7] === AP[7] && RP[8] === AP[8] && RP[9] === AP[9] && RP[10] === AP[10] && RP[11] === AP[11] && RP[12] === AP[12] && RP[13] === AP[13] && RP[14] === AP[14] && RP[15] === AP[15]
      }
      equalsWithEpsilon(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = this._m,
          AP = PP.m;
        for (let fP = 0; fP < 16; fP++)
          if (!(0, GP.WithinEpsilon)(RP[fP], AP[fP], JP)) return !1;
        return !0
      }
      GgP() {
        const PP = this._m;
        for (let JP = 0; JP < 16; JP++)
          if (PP[JP] != (JP < 0 || arguments.length <= JP ? void 0 : arguments[JP])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new zP)
      }
      floorToRef(PP) {
        const JP = this._m,
          RP = PP._m;
        for (let AP = 0; AP < 16; AP++) RP[AP] = Math.floor(JP[AP]);
        return PP.markAsUpdated(), PP
      }
      fract() {
        return this.fractToRef(new zP)
      }
      fractToRef(PP) {
        const JP = this._m,
          RP = PP._m;
        for (let AP = 0; AP < 16; AP++) RP[AP] = JP[AP] - Math.floor(JP[AP]);
        return PP.markAsUpdated(), PP
      }
      clone() {
        const PP = new zP;
        return PP.Wk(this), PP
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let PP = IP(this._m[0]);
        for (let JP = 1; JP < 16; JP++) PP = 397 * PP ^ IP(this._m[JP]);
        return PP
      }
      decomposeToTransformNode(PP) {
        return PP.rotationQuaternion = PP.rotationQuaternion || new yP, this.decompose(PP.rg, PP.rotationQuaternion, PP.position)
      }
      decompose(PP, JP, RP, AP) {
        let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return RP && RP.BRP(0), PP && PP.BRP(1), JP && JP.nAP(0, 0, 0, 1), !0;
        const sP = this._m;
        if (RP && RP.nAP(sP[12], sP[13], sP[14]), (PP = PP || pP.Cy[0]).x = Math.sqrt(sP[0] * sP[0] + sP[1] * sP[1] + sP[2] * sP[2]), PP.y = Math.sqrt(sP[4] * sP[4] + sP[5] * sP[5] + sP[6] * sP[6]), PP.z = Math.sqrt(sP[8] * sP[8] + sP[9] * sP[9] + sP[10] * sP[10]), AP) {
          const JP = (fP ? AP.absoluteScaling.x : AP.rg.x) < 0 ? -1 : 1,
            RP = (fP ? AP.absoluteScaling.y : AP.rg.y) < 0 ? -1 : 1,
            sP = (fP ? AP.absoluteScaling.z : AP.rg.z) < 0 ? -1 : 1;
          PP.x *= JP, PP.y *= RP, PP.z *= sP
        } else this.determinant() <= 0 && (PP.y *= -1);
        if (0 === PP._x || 0 === PP._y || 0 === PP._z) return JP && JP.nAP(0, 0, 0, 1), !1;
        if (JP) {
          const RP = 1 / PP._x,
            AP = 1 / PP._y,
            fP = 1 / PP._z;
          zP.FromValuesToRef(sP[0] * RP, sP[1] * RP, sP[2] * RP, 0, sP[4] * AP, sP[5] * AP, sP[6] * AP, 0, sP[8] * fP, sP[9] * fP, sP[10] * fP, 0, 0, 0, 0, 1, pP.Matrix[0]), yP.FromRotationMatrixToRef(pP.Matrix[0], JP)
        }
        return !0
      }
      getRow(PP) {
        if (PP < 0 || PP > 3) return null;
        const JP = 4 * PP;
        return new vP(this._m[JP + 0], this._m[JP + 1], this._m[JP + 2], this._m[JP + 3])
      }
      getRowToRef(PP, JP) {
        if (PP >= 0 && PP <= 3) {
          const RP = 4 * PP;
          JP.x = this._m[RP + 0], JP.y = this._m[RP + 1], JP.z = this._m[RP + 2], JP.w = this._m[RP + 3]
        }
        return JP
      }
      setRow(PP, JP) {
        return this.setRowFromFloats(PP, JP.x, JP.y, JP.z, JP.w)
      }
      transpose() {
        const PP = new zP;
        return zP.TransposeToRef(this, PP), PP
      }
      transposeToRef(PP) {
        return zP.TransposeToRef(this, PP), PP
      }
      setRowFromFloats(PP, JP, RP, AP, fP) {
        if (PP < 0 || PP > 3) return this;
        const sP = 4 * PP;
        return this._m[sP + 0] = JP, this._m[sP + 1] = RP, this._m[sP + 2] = AP, this._m[sP + 3] = fP, this.markAsUpdated(), this
      }
      scale(PP) {
        const JP = new zP;
        return this.scaleToRef(PP, JP), JP
      }
      scaleToRef(PP, JP) {
        for (let RP = 0; RP < 16; RP++) JP._m[RP] = this._m[RP] * PP;
        return JP.markAsUpdated(), JP
      }
      scaleAndAddToRef(PP, JP) {
        for (let RP = 0; RP < 16; RP++) JP._m[RP] += this._m[RP] * PP;
        return JP.markAsUpdated(), JP
      }
      scaleInPlace(PP) {
        const JP = this._m;
        for (let RP = 0; RP < 16; RP++) JP[RP] *= PP;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(PP) {
        const JP = pP.Matrix[0];
        this.invertToRef(JP), JP.transposeToRef(PP);
        const RP = PP._m;
        return zP.FromValuesToRef(RP[0], RP[1], RP[2], 0, RP[4], RP[5], RP[6], 0, RP[8], RP[9], RP[10], 0, 0, 0, 0, 1, PP), PP
      }
      getRotationMatrix() {
        const PP = new zP;
        return this.getRotationMatrixToRef(PP), PP
      }
      getRotationMatrixToRef(PP) {
        const JP = pP.Cy[0];
        if (!this.decompose(JP)) return zP.IdentityToRef(PP), PP;
        const RP = this._m,
          AP = 1 / JP._x,
          fP = 1 / JP._y,
          sP = 1 / JP._z;
        return zP.FromValuesToRef(RP[0] * AP, RP[1] * AP, RP[2] * AP, 0, RP[4] * fP, RP[5] * fP, RP[6] * fP, 0, RP[8] * sP, RP[9] * sP, RP[10] * sP, 0, 0, 0, 0, 1, PP), PP
      }
      toggleModelMatrixHandInPlace() {
        const PP = this._m;
        return PP[2] *= -1, PP[6] *= -1, PP[8] *= -1, PP[9] *= -1, PP[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const PP = this._m;
        return PP[8] *= -1, PP[9] *= -1, PP[10] *= -1, PP[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(LP, this), this
      }
      static FromArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = new zP;
        return zP.FromArrayToRef(PP, JP, RP), RP
      }
      static FromArrayToRef(PP, JP, RP) {
        for (let AP = 0; AP < 16; AP++) RP._m[AP] = PP[AP + JP];
        return RP.markAsUpdated(), RP
      }
      static FromFloat32ArrayToRefScaled(PP, JP, RP, AP) {
        return AP._m[0] = PP[0 + JP] * RP, AP._m[1] = PP[1 + JP] * RP, AP._m[2] = PP[2 + JP] * RP, AP._m[3] = PP[3 + JP] * RP, AP._m[4] = PP[4 + JP] * RP, AP._m[5] = PP[5 + JP] * RP, AP._m[6] = PP[6 + JP] * RP, AP._m[7] = PP[7 + JP] * RP, AP._m[8] = PP[8 + JP] * RP, AP._m[9] = PP[9 + JP] * RP, AP._m[10] = PP[10 + JP] * RP, AP._m[11] = PP[11 + JP] * RP, AP._m[12] = PP[12 + JP] * RP, AP._m[13] = PP[13 + JP] * RP, AP._m[14] = PP[14 + JP] * RP, AP._m[15] = PP[15 + JP] * RP, AP.markAsUpdated(), AP
      }
      static get IdentityReadOnly() {
        return zP._IdentityReadOnly
      }
      static FromValuesToRef(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP) {
        const xP = pP._m;
        xP[0] = PP, xP[1] = JP, xP[2] = RP, xP[3] = AP, xP[4] = fP, xP[5] = sP, xP[6] = SP, xP[7] = GP, xP[8] = lP, xP[9] = wP, xP[10] = IP, xP[11] = gP, xP[12] = jP, xP[13] = vP, xP[14] = yP, xP[15] = zP, pP.markAsUpdated()
      }
      static FromValues(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, pP) {
        const xP = new zP,
          LP = xP._m;
        return LP[0] = PP, LP[1] = JP, LP[2] = RP, LP[3] = AP, LP[4] = fP, LP[5] = sP, LP[6] = SP, LP[7] = GP, LP[8] = lP, LP[9] = wP, LP[10] = IP, LP[11] = gP, LP[12] = jP, LP[13] = vP, LP[14] = yP, LP[15] = pP, xP.markAsUpdated(), xP
      }
      static Compose(PP, JP, RP) {
        const AP = new zP;
        return zP.ComposeToRef(PP, JP, RP, AP), AP
      }
      static ComposeToRef(PP, JP, RP, AP) {
        const fP = AP._m,
          sP = JP._x,
          SP = JP._y,
          GP = JP._z,
          lP = JP._w,
          wP = sP + sP,
          IP = SP + SP,
          gP = GP + GP,
          jP = sP * wP,
          vP = sP * IP,
          yP = sP * gP,
          zP = SP * IP,
          pP = SP * gP,
          xP = GP * gP,
          LP = lP * wP,
          HP = lP * IP,
          ZP = lP * gP,
          nP = PP._x,
          DP = PP._y,
          TP = PP._z;
        return fP[0] = (1 - (zP + xP)) * nP, fP[1] = (vP + ZP) * nP, fP[2] = (yP - HP) * nP, fP[3] = 0, fP[4] = (vP - ZP) * DP, fP[5] = (1 - (jP + xP)) * DP, fP[6] = (pP + LP) * DP, fP[7] = 0, fP[8] = (yP + HP) * TP, fP[9] = (pP - LP) * TP, fP[10] = (1 - (jP + zP)) * TP, fP[11] = 0, fP[12] = RP._x, fP[13] = RP._y, fP[14] = RP._z, fP[15] = 1, AP.markAsUpdated(), AP
      }
      static Identity() {
        const PP = zP.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return PP._updateIdentityStatus(!0), PP
      }
      static IdentityToRef(PP) {
        return zP.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, PP), PP._updateIdentityStatus(!0), PP
      }
      static Zero() {
        const PP = zP.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return PP._updateIdentityStatus(!1), PP
      }
      static RotationX(PP) {
        const JP = new zP;
        return zP.RotationXToRef(PP, JP), JP
      }
      static Invert(PP) {
        const JP = new zP;
        return PP.invertToRef(JP), JP
      }
      static RotationXToRef(PP, JP) {
        const RP = Math.sin(PP),
          AP = Math.cos(PP);
        return zP.FromValuesToRef(1, 0, 0, 0, 0, AP, RP, 0, 0, -RP, AP, 0, 0, 0, 0, 1, JP), JP._updateIdentityStatus(1 === AP && 0 === RP), JP
      }
      static RotationY(PP) {
        const JP = new zP;
        return zP.RotationYToRef(PP, JP), JP
      }
      static RotationYToRef(PP, JP) {
        const RP = Math.sin(PP),
          AP = Math.cos(PP);
        return zP.FromValuesToRef(AP, 0, -RP, 0, 0, 1, 0, 0, RP, 0, AP, 0, 0, 0, 0, 1, JP), JP._updateIdentityStatus(1 === AP && 0 === RP), JP
      }
      static RotationZ(PP) {
        const JP = new zP;
        return zP.RotationZToRef(PP, JP), JP
      }
      static RotationZToRef(PP, JP) {
        const RP = Math.sin(PP),
          AP = Math.cos(PP);
        return zP.FromValuesToRef(AP, RP, 0, 0, -RP, AP, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, JP), JP._updateIdentityStatus(1 === AP && 0 === RP), JP
      }
      static RotationAxis(PP, JP) {
        const RP = new zP;
        return zP.RotationAxisToRef(PP, JP, RP), RP
      }
      static RotationAxisToRef(PP, JP, RP) {
        const AP = Math.sin(-JP),
          fP = Math.cos(-JP),
          sP = 1 - fP;
        PP = PP.normalizeToRef(pP.Cy[0]);
        const SP = RP._m;
        return SP[0] = PP._x * PP._x * sP + fP, SP[1] = PP._x * PP._y * sP - PP._z * AP, SP[2] = PP._x * PP._z * sP + PP._y * AP, SP[3] = 0, SP[4] = PP._y * PP._x * sP + PP._z * AP, SP[5] = PP._y * PP._y * sP + fP, SP[6] = PP._y * PP._z * sP - PP._x * AP, SP[7] = 0, SP[8] = PP._z * PP._x * sP - PP._y * AP, SP[9] = PP._z * PP._y * sP + PP._x * AP, SP[10] = PP._z * PP._z * sP + fP, SP[11] = 0, SP[12] = 0, SP[13] = 0, SP[14] = 0, SP[15] = 1, RP.markAsUpdated(), RP
      }
      static RotationAlignToRef(PP, JP, RP) {
        let fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sP = jP.Dot(JP, PP),
          SP = RP._m;
        if (sP < -1 + AP.e) SP[0] = -1, SP[1] = 0, SP[2] = 0, SP[3] = 0, SP[4] = 0, SP[5] = fP ? 1 : -1, SP[6] = 0, SP[7] = 0, SP[8] = 0, SP[9] = 0, SP[10] = fP ? -1 : 1, SP[11] = 0;
        else {
          const RP = jP.Cross(JP, PP),
            AP = 1 / (1 + sP);
          SP[0] = RP._x * RP._x * AP + sP, SP[1] = RP._y * RP._x * AP - RP._z, SP[2] = RP._z * RP._x * AP + RP._y, SP[3] = 0, SP[4] = RP._x * RP._y * AP + RP._z, SP[5] = RP._y * RP._y * AP + sP, SP[6] = RP._z * RP._y * AP - RP._x, SP[7] = 0, SP[8] = RP._x * RP._z * AP - RP._y, SP[9] = RP._y * RP._z * AP + RP._x, SP[10] = RP._z * RP._z * AP + sP, SP[11] = 0
        }
        return SP[12] = 0, SP[13] = 0, SP[14] = 0, SP[15] = 1, RP.markAsUpdated(), RP
      }
      static RotationYawPitchRoll(PP, JP, RP) {
        const AP = new zP;
        return zP.RotationYawPitchRollToRef(PP, JP, RP, AP), AP
      }
      static RotationYawPitchRollToRef(PP, JP, RP, AP) {
        return yP.RotationYawPitchRollToRef(PP, JP, RP, pP.Quaternion[0]), pP.Quaternion[0].toRotationMatrix(AP), AP
      }
      static Scaling(PP, JP, RP) {
        const AP = new zP;
        return zP.ScalingToRef(PP, JP, RP, AP), AP
      }
      static ScalingToRef(PP, JP, RP, AP) {
        return zP.FromValuesToRef(PP, 0, 0, 0, 0, JP, 0, 0, 0, 0, RP, 0, 0, 0, 0, 1, AP), AP._updateIdentityStatus(1 === PP && 1 === JP && 1 === RP), AP
      }
      static Translation(PP, JP, RP) {
        const AP = new zP;
        return zP.TranslationToRef(PP, JP, RP, AP), AP
      }
      static TranslationToRef(PP, JP, RP, AP) {
        return zP.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, PP, JP, RP, 1, AP), AP._updateIdentityStatus(0 === PP && 0 === JP && 0 === RP), AP
      }
      static Lerp(PP, JP, RP) {
        const AP = new zP;
        return zP.LerpToRef(PP, JP, RP, AP), AP
      }
      static LerpToRef(PP, JP, RP, AP) {
        const fP = AP._m,
          sP = PP.m,
          SP = JP.m;
        for (let GP = 0; GP < 16; GP++) fP[GP] = sP[GP] * (1 - RP) + SP[GP] * RP;
        return AP.markAsUpdated(), AP
      }
      static DecomposeLerp(PP, JP, RP) {
        const AP = new zP;
        return zP.DecomposeLerpToRef(PP, JP, RP, AP), AP
      }
      static DecomposeLerpToRef(PP, JP, RP, AP) {
        const fP = pP.Cy[0],
          sP = pP.Quaternion[0],
          SP = pP.Cy[1];
        PP.decompose(fP, sP, SP);
        const GP = pP.Cy[2],
          lP = pP.Quaternion[1],
          wP = pP.Cy[3];
        JP.decompose(GP, lP, wP);
        const IP = pP.Cy[4];
        jP.LerpToRef(fP, GP, RP, IP);
        const gP = pP.Quaternion[2];
        yP.SlerpToRef(sP, lP, RP, gP);
        const vP = pP.Cy[5];
        return jP.LerpToRef(SP, wP, RP, vP), zP.ComposeToRef(IP, gP, vP, AP), AP
      }
      static LookAtLH(PP, JP, RP) {
        const AP = new zP;
        return zP.LookAtLHToRef(PP, JP, RP, AP), AP
      }
      static LookAtLHToRef(PP, JP, RP, AP) {
        const fP = pP.Cy[0],
          sP = pP.Cy[1],
          SP = pP.Cy[2];
        JP.subtractToRef(PP, SP), SP.normalize(), jP.CrossToRef(RP, SP, fP);
        const GP = fP.lengthSquared();
        0 === GP ? fP.x = 1 : fP.normalizeFromLength(Math.sqrt(GP)), jP.CrossToRef(SP, fP, sP), sP.normalize();
        const lP = -jP.Dot(fP, PP),
          wP = -jP.Dot(sP, PP),
          IP = -jP.Dot(SP, PP);
        return zP.FromValuesToRef(fP._x, sP._x, SP._x, 0, fP._y, sP._y, SP._y, 0, fP._z, sP._z, SP._z, 0, lP, wP, IP, 1, AP), AP
      }
      static LookAtRH(PP, JP, RP) {
        const AP = new zP;
        return zP.LookAtRHToRef(PP, JP, RP, AP), AP
      }
      static LookAtRHToRef(PP, JP, RP, AP) {
        const fP = pP.Cy[0],
          sP = pP.Cy[1],
          SP = pP.Cy[2];
        PP.subtractToRef(JP, SP), SP.normalize(), jP.CrossToRef(RP, SP, fP);
        const GP = fP.lengthSquared();
        0 === GP ? fP.x = 1 : fP.normalizeFromLength(Math.sqrt(GP)), jP.CrossToRef(SP, fP, sP), sP.normalize();
        const lP = -jP.Dot(fP, PP),
          wP = -jP.Dot(sP, PP),
          IP = -jP.Dot(SP, PP);
        return zP.FromValuesToRef(fP._x, sP._x, SP._x, 0, fP._y, sP._y, SP._y, 0, fP._z, sP._z, SP._z, 0, lP, wP, IP, 1, AP), AP
      }
      static LookDirectionLH(PP, JP) {
        const RP = new zP;
        return zP.LookDirectionLHToRef(PP, JP, RP), RP
      }
      static LookDirectionLHToRef(PP, JP, RP) {
        const AP = pP.Cy[0];
        AP.Wk(PP), AP.scaleInPlace(-1);
        const fP = pP.Cy[1];
        return jP.CrossToRef(JP, AP, fP), zP.FromValuesToRef(fP._x, fP._y, fP._z, 0, JP._x, JP._y, JP._z, 0, AP._x, AP._y, AP._z, 0, 0, 0, 0, 1, RP), RP
      }
      static LookDirectionRH(PP, JP) {
        const RP = new zP;
        return zP.LookDirectionRHToRef(PP, JP, RP), RP
      }
      static LookDirectionRHToRef(PP, JP, RP) {
        const AP = pP.Cy[2];
        return jP.CrossToRef(JP, PP, AP), zP.FromValuesToRef(AP._x, AP._y, AP._z, 0, JP._x, JP._y, JP._z, 0, PP._x, PP._y, PP._z, 0, 0, 0, 0, 1, RP), RP
      }
      static OrthoLH(PP, JP, RP, AP, fP) {
        const sP = new zP;
        return zP.OrthoLHToRef(PP, JP, RP, AP, sP, fP), sP
      }
      static OrthoLHToRef(PP, JP, RP, AP, fP, sP) {
        const SP = 2 / PP,
          GP = 2 / JP,
          lP = 2 / (AP - RP),
          wP = -(AP + RP) / (AP - RP);
        return zP.FromValuesToRef(SP, 0, 0, 0, 0, GP, 0, 0, 0, 0, lP, 0, 0, 0, wP, 1, fP), sP && fP.multiplyToRef(LP, fP), fP._updateIdentityStatus(1 === SP && 1 === GP && 1 === lP && 0 === wP), fP
      }
      static OrthoOffCenterLH(PP, JP, RP, AP, fP, sP, SP) {
        const GP = new zP;
        return zP.OrthoOffCenterLHToRef(PP, JP, RP, AP, fP, sP, GP, SP), GP
      }
      static OrthoOffCenterLHToRef(PP, JP, RP, AP, fP, sP, SP, GP) {
        const lP = 2 / (JP - PP),
          wP = 2 / (AP - RP),
          IP = 2 / (sP - fP),
          gP = -(sP + fP) / (sP - fP),
          jP = (PP + JP) / (PP - JP),
          vP = (AP + RP) / (RP - AP);
        return zP.FromValuesToRef(lP, 0, 0, 0, 0, wP, 0, 0, 0, 0, IP, 0, jP, vP, gP, 1, SP), GP && SP.multiplyToRef(LP, SP), SP.markAsUpdated(), SP
      }
      static ObliqueOffCenterLHToRef(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
        const gP = -SP * Math.cos(GP),
          jP = -SP * Math.sin(GP);
        return zP.TranslationToRef(0, 0, -lP, pP.Matrix[1]), zP.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, gP, jP, 1, 0, 0, 0, 0, 1, pP.Matrix[0]), pP.Matrix[1].multiplyToRef(pP.Matrix[0], pP.Matrix[0]), zP.TranslationToRef(0, 0, lP, pP.Matrix[1]), pP.Matrix[0].multiplyToRef(pP.Matrix[1], pP.Matrix[0]), zP.OrthoOffCenterLHToRef(PP, JP, RP, AP, fP, sP, wP, IP), pP.Matrix[0].multiplyToRef(wP, wP), wP
      }
      static OrthoOffCenterRH(PP, JP, RP, AP, fP, sP, SP) {
        const GP = new zP;
        return zP.OrthoOffCenterRHToRef(PP, JP, RP, AP, fP, sP, GP, SP), GP
      }
      static OrthoOffCenterRHToRef(PP, JP, RP, AP, fP, sP, SP, GP) {
        return zP.OrthoOffCenterLHToRef(PP, JP, RP, AP, fP, sP, SP, GP), SP._m[10] *= -1, SP
      }
      static ObliqueOffCenterRHToRef(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
        const gP = SP * Math.cos(GP),
          jP = SP * Math.sin(GP);
        return zP.TranslationToRef(0, 0, lP, pP.Matrix[1]), zP.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, gP, jP, 1, 0, 0, 0, 0, 1, pP.Matrix[0]), pP.Matrix[1].multiplyToRef(pP.Matrix[0], pP.Matrix[0]), zP.TranslationToRef(0, 0, -lP, pP.Matrix[1]), pP.Matrix[0].multiplyToRef(pP.Matrix[1], pP.Matrix[0]), zP.OrthoOffCenterRHToRef(PP, JP, RP, AP, fP, sP, wP, IP), pP.Matrix[0].multiplyToRef(wP, wP), wP
      }
      static PerspectiveLH(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const SP = new zP,
          GP = 2 * RP / PP,
          lP = 2 * RP / JP,
          wP = (AP + RP) / (AP - RP),
          IP = -2 * AP * RP / (AP - RP),
          gP = Math.tan(sP);
        return zP.FromValuesToRef(GP, 0, 0, 0, 0, lP, 0, gP, 0, 0, wP, 1, 0, 0, IP, 0, SP), fP && SP.multiplyToRef(LP, SP), SP._updateIdentityStatus(!1), SP
      }
      static PerspectiveFovLH(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const GP = new zP;
        return zP.PerspectiveFovLHToRef(PP, JP, RP, AP, GP, !0, fP, sP, SP), GP
      }
      static PerspectiveFovLHToRef(PP, JP, RP, AP, fP) {
        let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          SP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const wP = RP,
          IP = AP,
          gP = 1 / Math.tan(.5 * PP),
          jP = sP ? gP / JP : gP,
          vP = sP ? gP : gP * JP,
          yP = lP && 0 === wP ? -1 : 0 !== IP ? (IP + wP) / (IP - wP) : 1,
          pP = lP && 0 === wP ? 2 * IP : 0 !== IP ? -2 * IP * wP / (IP - wP) : -2 * wP,
          xP = Math.tan(GP);
        return zP.FromValuesToRef(jP, 0, 0, 0, 0, vP, 0, xP, 0, 0, yP, 1, 0, 0, pP, 0, fP), SP && fP.multiplyToRef(LP, fP), fP._updateIdentityStatus(!1), fP
      }
      static PerspectiveFovReverseLHToRef(PP, JP, RP, AP, fP) {
        let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          SP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const lP = 1 / Math.tan(.5 * PP),
          wP = sP ? lP / JP : lP,
          IP = sP ? lP : lP * JP,
          gP = Math.tan(GP);
        return zP.FromValuesToRef(wP, 0, 0, 0, 0, IP, 0, gP, 0, 0, -RP, 1, 0, 0, 1, 0, fP), SP && fP.multiplyToRef(LP, fP), fP._updateIdentityStatus(!1), fP
      }
      static PerspectiveFovRH(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const GP = new zP;
        return zP.PerspectiveFovRHToRef(PP, JP, RP, AP, GP, !0, fP, sP, SP), GP
      }
      static PerspectiveFovRHToRef(PP, JP, RP, AP, fP) {
        let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          SP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const wP = RP,
          IP = AP,
          gP = 1 / Math.tan(.5 * PP),
          jP = sP ? gP / JP : gP,
          vP = sP ? gP : gP * JP,
          yP = lP && 0 === wP ? 1 : 0 !== IP ? -(IP + wP) / (IP - wP) : -1,
          pP = lP && 0 === wP ? 2 * IP : 0 !== IP ? -2 * IP * wP / (IP - wP) : -2 * wP,
          xP = Math.tan(GP);
        return zP.FromValuesToRef(jP, 0, 0, 0, 0, vP, 0, xP, 0, 0, yP, -1, 0, 0, pP, 0, fP), SP && fP.multiplyToRef(LP, fP), fP._updateIdentityStatus(!1), fP
      }
      static PerspectiveFovReverseRHToRef(PP, JP, RP, AP, fP) {
        let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          SP = arguments.length > 6 ? arguments[6] : void 0,
          GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const lP = 1 / Math.tan(.5 * PP),
          wP = sP ? lP / JP : lP,
          IP = sP ? lP : lP * JP,
          gP = Math.tan(GP);
        return zP.FromValuesToRef(wP, 0, 0, 0, 0, IP, 0, gP, 0, 0, -RP, -1, 0, 0, -1, 0, fP), SP && fP.multiplyToRef(LP, fP), fP._updateIdentityStatus(!1), fP
      }
      static GetFinalMatrix(PP, JP, RP, AP, fP, sP) {
        const SP = PP.width,
          GP = PP.height,
          lP = PP.x,
          wP = PP.y,
          IP = zP.FromValues(SP / 2, 0, 0, 0, 0, -GP / 2, 0, 0, 0, 0, sP - fP, 0, lP + SP / 2, GP / 2 + wP, fP, 1),
          gP = new zP;
        return JP.multiplyToRef(RP, gP), gP.multiplyToRef(AP, gP), gP.multiplyToRef(IP, gP)
      }
      static GetAsMatrix2x2(PP) {
        const JP = PP.m,
          RP = [JP[0], JP[1], JP[4], JP[5]];
        return sP.e.MatrixUse64Bits ? RP : new Float32Array(RP)
      }
      static GetAsMatrix3x3(PP) {
        const JP = PP.m,
          RP = [JP[0], JP[1], JP[2], JP[4], JP[5], JP[6], JP[8], JP[9], JP[10]];
        return sP.e.MatrixUse64Bits ? RP : new Float32Array(RP)
      }
      static Transpose(PP) {
        const JP = new zP;
        return zP.TransposeToRef(PP, JP), JP
      }
      static TransposeToRef(PP, JP) {
        const RP = PP.m,
          AP = RP[0],
          fP = RP[4],
          sP = RP[8],
          SP = RP[12],
          GP = RP[1],
          lP = RP[5],
          wP = RP[9],
          IP = RP[13],
          gP = RP[2],
          jP = RP[6],
          vP = RP[10],
          yP = RP[14],
          zP = RP[3],
          pP = RP[7],
          xP = RP[11],
          LP = RP[15],
          HP = JP._m;
        return HP[0] = AP, HP[1] = fP, HP[2] = sP, HP[3] = SP, HP[4] = GP, HP[5] = lP, HP[6] = wP, HP[7] = IP, HP[8] = gP, HP[9] = jP, HP[10] = vP, HP[11] = yP, HP[12] = zP, HP[13] = pP, HP[14] = xP, HP[15] = LP, JP.markAsUpdated(), JP._updateIdentityStatus(PP._isIdentity, PP._isIdentityDirty), JP
      }
      static Reflection(PP) {
        const JP = new zP;
        return zP.ReflectionToRef(PP, JP), JP
      }
      static ReflectionToRef(PP, JP) {
        PP.normalize();
        const RP = PP.normal.x,
          AP = PP.normal.y,
          fP = PP.normal.z,
          sP = -2 * RP,
          SP = -2 * AP,
          GP = -2 * fP;
        return zP.FromValuesToRef(sP * RP + 1, SP * RP, GP * RP, 0, sP * AP, SP * AP + 1, GP * AP, 0, sP * fP, SP * fP, GP * fP + 1, 0, sP * PP.d, SP * PP.d, GP * PP.d, 1, JP), JP
      }
      static FromXYZAxesToRef(PP, JP, RP, AP) {
        return zP.FromValuesToRef(PP._x, PP._y, PP._z, 0, JP._x, JP._y, JP._z, 0, RP._x, RP._y, RP._z, 0, 0, 0, 0, 1, AP), AP
      }
      static FromQuaternionToRef(PP, JP) {
        const RP = PP._x * PP._x,
          AP = PP._y * PP._y,
          fP = PP._z * PP._z,
          sP = PP._x * PP._y,
          SP = PP._z * PP._w,
          GP = PP._z * PP._x,
          lP = PP._y * PP._w,
          wP = PP._y * PP._z,
          IP = PP._x * PP._w;
        return JP._m[0] = 1 - 2 * (AP + fP), JP._m[1] = 2 * (sP + SP), JP._m[2] = 2 * (GP - lP), JP._m[3] = 0, JP._m[4] = 2 * (sP - SP), JP._m[5] = 1 - 2 * (fP + RP), JP._m[6] = 2 * (wP + IP), JP._m[7] = 0, JP._m[8] = 2 * (GP + lP), JP._m[9] = 2 * (wP - IP), JP._m[10] = 1 - 2 * (AP + RP), JP._m[11] = 0, JP._m[12] = 0, JP._m[13] = 0, JP._m[14] = 0, JP._m[15] = 1, JP.markAsUpdated(), JP
      }
    }
    zP._IdentityReadOnly = zP.Identity();
    class pP {}
    pP.Cy = (0, fP.e)(11, jP.Zero), pP.Matrix = (0, fP.e)(2, zP.Identity), pP.Quaternion = (0, fP.e)(3, yP.Zero);
    class xP {}
    xP.Vector2 = (0, fP.e)(3, gP.Zero), xP.Cy = (0, fP.e)(13, jP.Zero), xP.Vector4 = (0, fP.e)(3, vP.Zero), xP.Quaternion = (0, fP.e)(3, yP.Zero), xP.Matrix = (0, fP.e)(8, zP.Identity);
    const LP = zP.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let HP = !1;

    function ZP() {
      HP || (HP = !0, Object.defineProperties(gP.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(jP.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(vP.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(yP.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(zP.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, wP.f)("BABYLON.Vector2", gP), (0, wP.f)("BABYLON.Vector3", jP), (0, wP.f)("BABYLON.Vector4", vP), (0, wP.f)("BABYLON.Matrix", zP))
    }
  },
  40997: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    const AP = "undefined" !== typeof WeakRef;
    class fP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(PP, JP, RP, AP)
      }
      initialize(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = PP, this.skipNextObservers = JP, this.target = RP, this.currentTarget = AP, this
      }
    }
    class sP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = PP, this.mask = JP, this.scope = RP, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(PP)
      }
    }
    class SP {
      static FromPromise(PP, JP) {
        const RP = new SP;
        return PP.then((PP => {
          RP.notifyObservers(PP)
        })).catch((PP => {
          if (!JP) throw PP;
          JP.notifyObservers(PP)
        })), RP
      }
      get observers() {
        return this._observers
      }
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = JP, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fP(0), PP && (this._onObserverAdded = PP)
      }
      add(PP) {
        let JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          RP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!PP) return null;
        const fP = new sP(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        fP.unregisterOnNextCall = RP, JP ? this._observers.unshift(fP) : this._observers.push(fP), this._onObserverAdded && this._onObserverAdded(fP), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(fP, this._lastNotifiedValue);
        const SP = AP ? new WeakRef(this) : {
          deref: () => this
        };
        return fP._remove = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const JP = SP.deref();
          JP && (PP ? JP.remove(fP) : JP._remove(fP))
        }, fP
      }
      addOnce(PP) {
        return this.add(PP, void 0, void 0, void 0, !0)
      }
      remove(PP) {
        if (!PP) return !1;
        PP._remove = null;
        return -1 !== this._observers.indexOf(PP) && (this._deferUnregister(PP), !0)
      }
      removeCallback(PP, JP) {
        for (let RP = 0; RP < this._observers.length; RP++) {
          const AP = this._observers[RP];
          if (!AP._willBeUnregistered && (AP.callback === PP && (!JP || JP === AP.scope))) return this._deferUnregister(AP), !0
        }
        return !1
      }
      _deferUnregister(PP) {
        PP._willBeUnregistered || (this._numObserversMarkedAsDeleted++, PP.unregisterOnNextCall = !1, PP._willBeUnregistered = !0, setTimeout((() => {
          this._remove(PP)
        }), 0))
      }
      _remove(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!PP) return !1;
        const RP = this._observers.indexOf(PP);
        return -1 !== RP && (JP && this._numObserversMarkedAsDeleted--, this._observers.splice(RP, 1), !0)
      }
      makeObserverTopPriority(PP) {
        this._remove(PP, !1), this._observers.unshift(PP)
      }
      makeObserverBottomPriority(PP) {
        this._remove(PP, !1), this._observers.push(PP)
      }
      notifyObservers(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = PP), !this._observers.length) return !0;
        const sP = this._eventState;
        sP.mask = JP, sP.target = RP, sP.currentTarget = AP, sP.skipNextObservers = !1, sP.lastReturnValue = PP, sP.userInfo = fP;
        for (const SP of this._observers)
          if (!SP._willBeUnregistered && (SP.mask & JP && (SP.unregisterOnNextCall && this._deferUnregister(SP), SP.scope ? sP.lastReturnValue = SP.callback.apply(SP.scope, [PP, sP]) : sP.lastReturnValue = SP.callback(PP, sP)), sP.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = JP), PP._willBeUnregistered) return;
        const AP = this._eventState;
        AP.mask = RP, AP.skipNextObservers = !1, PP.unregisterOnNextCall && this._deferUnregister(PP), PP.callback(JP, AP)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const PP = this._observers.pop();
          PP && (PP._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const PP = new SP;
        return PP._observers = this._observers.slice(0), PP
      }
      hasSpecificMask() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const JP of this._observers)
          if (JP.mask & PP || JP.mask === PP) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);