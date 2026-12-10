export const id = 304;
export const ids = [304];
export const modules = {
  41274: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41280);
    class ON {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    ON.Instances = [], ON.OnEnginesDisposedObservable = new tN.c, ON._LastCreatedScene = null, ON.UseFallbackTexture = !0, ON.FallbackTexture = ""
  },
  41269: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    class tN {
      static SetMatrixPrecision(NN) {
        if (tN.MatrixTrackPrecisionChange = !1, NN && !tN.MatrixUse64Bits && tN.MatrixTrackedMatrices)
          for (let nN = 0; nN < tN.MatrixTrackedMatrices.length; ++nN) {
            const NN = tN.MatrixTrackedMatrices[nN],
              eN = NN._m;
            NN._m = new Array(16);
            for (let nN = 0; nN < 16; ++nN) NN._m[nN] = eN[nN]
          }
        tN.MatrixUse64Bits = NN, tN.MatrixCurrentType = tN.MatrixUse64Bits ? Array : Float32Array, tN.MatrixTrackedMatrices = null
      }
    }
    tN.MatrixUse64Bits = !1, tN.MatrixTrackPrecisionChange = !0, tN.MatrixCurrentType = Float32Array, tN.MatrixTrackedMatrices = []
  },
  41297: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      f: () => FN,
      j: () => HN,
      k: () => tN,
      o: () => VN,
      q: () => uN
    });
    class tN {}

    function ON(NN) {
      NN.updateFlag = tN._UpdateFlagSeed++
    }

    function VN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const ON = NN.muN(),
        VN = nN.muN(),
        uN = ON[0],
        KN = ON[1],
        HN = ON[2],
        FN = ON[3],
        fN = ON[4],
        rN = ON[5],
        dN = ON[6],
        LN = ON[7],
        BN = ON[8],
        jN = ON[9],
        TN = ON[10],
        hN = ON[11],
        RN = ON[12],
        XN = ON[13],
        YN = ON[14],
        gN = ON[15],
        JN = VN[0],
        iN = VN[1],
        wN = VN[2],
        ZN = VN[3],
        bN = VN[4],
        GN = VN[5],
        sN = VN[6],
        cN = VN[7],
        oN = VN[8],
        yN = VN[9],
        CN = VN[10],
        MN = VN[11],
        DN = VN[12],
        pN = VN[13],
        vN = VN[14],
        IN = VN[15];
      eN[tN] = uN * JN + KN * bN + HN * oN + FN * DN, eN[tN + 1] = uN * iN + KN * GN + HN * yN + FN * pN, eN[tN + 2] = uN * wN + KN * sN + HN * CN + FN * vN, eN[tN + 3] = uN * ZN + KN * cN + HN * MN + FN * IN, eN[tN + 4] = fN * JN + rN * bN + dN * oN + LN * DN, eN[tN + 5] = fN * iN + rN * GN + dN * yN + LN * pN, eN[tN + 6] = fN * wN + rN * sN + dN * CN + LN * vN, eN[tN + 7] = fN * ZN + rN * cN + dN * MN + LN * IN, eN[tN + 8] = BN * JN + jN * bN + TN * oN + hN * DN, eN[tN + 9] = BN * iN + jN * GN + TN * yN + hN * pN, eN[tN + 10] = BN * wN + jN * sN + TN * CN + hN * vN, eN[tN + 11] = BN * ZN + jN * cN + TN * MN + hN * IN, eN[tN + 12] = RN * JN + XN * bN + YN * oN + gN * DN, eN[tN + 13] = RN * iN + XN * GN + YN * yN + gN * pN, eN[tN + 14] = RN * wN + XN * sN + YN * CN + gN * vN, eN[tN + 15] = RN * ZN + XN * cN + YN * MN + gN * IN
    }

    function uN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      VN(NN, nN, eN.muN(), tN), ON(eN)
    }

    function KN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const tN = NN.muN();
      nN[eN] = tN[0], nN[eN + 1] = tN[1], nN[eN + 2] = tN[2], nN[eN + 3] = tN[3], nN[eN + 4] = tN[4], nN[eN + 5] = tN[5], nN[eN + 6] = tN[6], nN[eN + 7] = tN[7], nN[eN + 8] = tN[8], nN[eN + 9] = tN[9], nN[eN + 10] = tN[10], nN[eN + 11] = tN[11], nN[eN + 12] = tN[12], nN[eN + 13] = tN[13], nN[eN + 14] = tN[14], nN[eN + 15] = tN[15]
    }

    function HN(NN, nN) {
      const eN = FN(NN, nN.muN());
      return eN && ON(nN), eN
    }

    function FN(NN, nN) {
      const eN = NN.muN(),
        tN = eN[0],
        ON = eN[1],
        VN = eN[2],
        uN = eN[3],
        KN = eN[4],
        HN = eN[5],
        FN = eN[6],
        fN = eN[7],
        rN = eN[8],
        dN = eN[9],
        LN = eN[10],
        BN = eN[11],
        jN = eN[12],
        TN = eN[13],
        hN = eN[14],
        RN = eN[15],
        XN = LN * RN - hN * BN,
        YN = dN * RN - TN * BN,
        gN = dN * hN - TN * LN,
        JN = rN * RN - jN * BN,
        iN = rN * hN - LN * jN,
        wN = rN * TN - jN * dN,
        ZN = +(HN * XN - FN * YN + fN * gN),
        bN = -(KN * XN - FN * JN + fN * iN),
        GN = +(KN * YN - HN * JN + fN * wN),
        sN = -(KN * gN - HN * iN + FN * wN),
        cN = tN * ZN + ON * bN + VN * GN + uN * sN;
      if (0 === cN) return !1;
      const oN = 1 / cN,
        yN = FN * RN - hN * fN,
        CN = HN * RN - TN * fN,
        MN = HN * hN - TN * FN,
        DN = KN * RN - jN * fN,
        pN = KN * hN - jN * FN,
        vN = KN * TN - jN * HN,
        IN = FN * BN - LN * fN,
        SN = HN * BN - dN * fN,
        kN = HN * LN - dN * FN,
        UN = KN * BN - rN * fN,
        QN = KN * LN - rN * FN,
        lN = KN * dN - rN * HN,
        xN = -(ON * XN - VN * YN + uN * gN),
        aN = +(tN * XN - VN * JN + uN * iN),
        PN = -(tN * YN - ON * JN + uN * wN),
        EN = +(tN * gN - ON * iN + VN * wN),
        mN = +(ON * yN - VN * CN + uN * MN),
        WN = -(tN * yN - VN * DN + uN * pN),
        zN = +(tN * CN - ON * DN + uN * vN),
        qN = -(tN * MN - ON * pN + VN * vN),
        AN = -(ON * IN - VN * SN + uN * kN),
        Nn = +(tN * IN - VN * UN + uN * QN),
        nn = -(tN * SN - ON * UN + uN * lN),
        en = +(tN * kN - ON * QN + VN * lN);
      return nN[0] = ZN * oN, nN[1] = xN * oN, nN[2] = mN * oN, nN[3] = AN * oN, nN[4] = bN * oN, nN[5] = aN * oN, nN[6] = WN * oN, nN[7] = Nn * oN, nN[8] = GN * oN, nN[9] = PN * oN, nN[10] = zN * oN, nN[11] = nn * oN, nN[12] = sN * oN, nN[13] = EN * oN, nN[14] = qN * oN, nN[15] = en * oN, !0
    }
    tN._UpdateFlagSeed = 0
  },
  41256: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => jN,
      f: () => BN,
      i: () => YN,
      m: () => hN,
      p: () => rN,
      q: () => dN,
      s: () => LN
    });
    var tN = eN(41263),
      ON = eN(41267),
      VN = eN(41269),
      uN = eN(41274),
      KN = eN(41289),
      HN = eN(41297),
      FN = eN(41304);
    const fN = NN => parseInt(NN.toString().replace(/\W/g, ""));
    class rN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = NN, this.y = nN
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let NN = fN(this.x);
        return NN = 397 * NN ^ fN(this.y), NN
      }
      toArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return NN[nN] = this.x, NN[nN + 1] = this.y, this
      }
      Br(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rN.FromArrayToRef(NN, nN, this), this
      }
      muN() {
        return [this.x, this.y]
      }
      bS(NN) {
        return this.x = NN.x, this.y = NN.y, this
      }
      RtN(NN, nN) {
        return this.x = NN, this.y = nN, this
      }
      set(NN, nN) {
        return this.RtN(NN, nN)
      }
      QeN(NN) {
        return this.RtN(NN, NN)
      }
      add(NN) {
        return new rN(this.x + NN.x, this.y + NN.y)
      }
      addToRef(NN, nN) {
        return nN.x = this.x + NN.x, nN.y = this.y + NN.y, nN
      }
      addInPlace(NN) {
        return this.x += NN.x, this.y += NN.y, this
      }
      addInPlaceFromFloats(NN, nN) {
        return this.x += NN, this.y += nN, this
      }
      addVector3(NN) {
        return new rN(this.x + NN.x, this.y + NN.y)
      }
      subtract(NN) {
        return new rN(this.x - NN.x, this.y - NN.y)
      }
      subtractToRef(NN, nN) {
        return nN.x = this.x - NN.x, nN.y = this.y - NN.y, nN
      }
      IFN(NN) {
        return this.x -= NN.x, this.y -= NN.y, this
      }
      multiplyInPlace(NN) {
        return this.x *= NN.x, this.y *= NN.y, this
      }
      multiply(NN) {
        return new rN(this.x * NN.x, this.y * NN.y)
      }
      multiplyToRef(NN, nN) {
        return nN.x = this.x * NN.x, nN.y = this.y * NN.y, nN
      }
      multiplyByFloats(NN, nN) {
        return new rN(this.x * NN, this.y * nN)
      }
      divide(NN) {
        return new rN(this.x / NN.x, this.y / NN.y)
      }
      divideToRef(NN, nN) {
        return nN.x = this.x / NN.x, nN.y = this.y / NN.y, nN
      }
      divideInPlace(NN) {
        return this.x = this.x / NN.x, this.y = this.y / NN.y, this
      }
      minimizeInPlace(NN) {
        return this.minimizeInPlaceFromFloats(NN.x, NN.y)
      }
      maximizeInPlace(NN) {
        return this.maximizeInPlaceFromFloats(NN.x, NN.y)
      }
      minimizeInPlaceFromFloats(NN, nN) {
        return this.x = Math.min(NN, this.x), this.y = Math.min(nN, this.y), this
      }
      maximizeInPlaceFromFloats(NN, nN) {
        return this.x = Math.max(NN, this.x), this.y = Math.max(nN, this.y), this
      }
      subtractFromFloats(NN, nN) {
        return new rN(this.x - NN, this.y - nN)
      }
      subtractFromFloatsToRef(NN, nN, eN) {
        return eN.x = this.x - NN, eN.y = this.y - nN, eN
      }
      TT() {
        return new rN(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(NN) {
        return NN.x = -this.x, NN.y = -this.y, NN
      }
      scaleInPlace(NN) {
        return this.x *= NN, this.y *= NN, this
      }
      scale(NN) {
        return new rN(this.x * NN, this.y * NN)
      }
      scaleToRef(NN, nN) {
        return nN.x = this.x * NN, nN.y = this.y * NN, nN
      }
      scaleAndAddToRef(NN, nN) {
        return nN.x += this.x * NN, nN.y += this.y * NN, nN
      }
      equals(NN) {
        return NN && this.x === NN.x && this.y === NN.y
      }
      equalsWithEpsilon(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.e;
        return NN && (0, KN.WithinEpsilon)(this.x, NN.x, nN) && (0, KN.WithinEpsilon)(this.y, NN.y, nN)
      }
      RfN(NN, nN) {
        return this.x === NN && this.y === nN
      }
      floor() {
        return new rN(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(NN) {
        return NN.x = Math.floor(this.x), NN.y = Math.floor(this.y), NN
      }
      fract() {
        return new rN(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(NN) {
        return NN.x = this.x - Math.floor(this.x), NN.y = this.y - Math.floor(this.y), NN
      }
      rotate(NN) {
        return this.rotateToRef(NN, new rN)
      }
      rotateToRef(NN, nN) {
        const eN = Math.cos(NN),
          tN = Math.sin(NN);
        return nN.x = eN * this.x - tN * this.y, nN.y = tN * this.x + eN * this.y, nN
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
      normalizeFromLength(NN) {
        return 0 === NN || 1 === NN ? this : this.scaleInPlace(1 / NN)
      }
      normalizeToNew() {
        const NN = new rN;
        return this.normalizeToRef(NN), NN
      }
      normalizeToRef(NN) {
        const nN = this.length();
        return 0 === nN || 1 === nN ? (NN.x = this.x, NN.y = this.y, NN) : this.scaleToRef(1 / nN, NN)
      }
      clone() {
        return new rN(this.x, this.y)
      }
      dot(NN) {
        return this.x * NN.x + this.y * NN.y
      }
      static Zero() {
        return new rN(0, 0)
      }
      static One() {
        return new rN(1, 1)
      }
      static Random() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new rN((0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN))
      }
      static RandomToRef() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).RtN((0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN))
      }
      static get ZeroReadOnly() {
        return rN._ZeroReadOnly
      }
      static FromArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new rN(NN[nN], NN[nN + 1])
      }
      static FromArrayToRef(NN, nN, eN) {
        return eN.x = NN[nN], eN.y = NN[nN + 1], eN
      }
      static FromFloatsToRef(NN, nN, eN) {
        return eN.RtN(NN, nN), eN
      }
      static CatmullRom(NN, nN, eN, tN, ON) {
        const VN = ON * ON,
          uN = ON * VN,
          KN = .5 * (2 * nN.x + (-NN.x + eN.x) * ON + (2 * NN.x - 5 * nN.x + 4 * eN.x - tN.x) * VN + (-NN.x + 3 * nN.x - 3 * eN.x + tN.x) * uN),
          HN = .5 * (2 * nN.y + (-NN.y + eN.y) * ON + (2 * NN.y - 5 * nN.y + 4 * eN.y - tN.y) * VN + (-NN.y + 3 * nN.y - 3 * eN.y + tN.y) * uN);
        return new rN(KN, HN)
      }
      static ClampToRef(NN, nN, eN, tN) {
        return tN.x = (0, KN.Clamp)(NN.x, nN.x, eN.x), tN.y = (0, KN.Clamp)(NN.y, nN.y, eN.y), tN
      }
      static Clamp(NN, nN, eN) {
        const tN = (0, KN.Clamp)(NN.x, nN.x, eN.x),
          ON = (0, KN.Clamp)(NN.y, nN.y, eN.y);
        return new rN(tN, ON)
      }
      static Hermite(NN, nN, eN, tN, ON) {
        const VN = ON * ON,
          uN = ON * VN,
          KN = 2 * uN - 3 * VN + 1,
          HN = -2 * uN + 3 * VN,
          FN = uN - 2 * VN + ON,
          fN = uN - VN,
          dN = NN.x * KN + eN.x * HN + nN.x * FN + tN.x * fN,
          LN = NN.y * KN + eN.y * HN + nN.y * FN + tN.y * fN;
        return new rN(dN, LN)
      }
      static Hermite1stDerivative(NN, nN, eN, tN, ON) {
        return this.Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, new rN)
      }
      static Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN) {
        const uN = ON * ON;
        return VN.x = 6 * (uN - ON) * NN.x + (3 * uN - 4 * ON + 1) * nN.x + 6 * (-uN + ON) * eN.x + (3 * uN - 2 * ON) * tN.x, VN.y = 6 * (uN - ON) * NN.y + (3 * uN - 4 * ON + 1) * nN.y + 6 * (-uN + ON) * eN.y + (3 * uN - 2 * ON) * tN.y, VN
      }
      static Lerp(NN, nN, eN) {
        return rN.LerpToRef(NN, nN, eN, new rN)
      }
      static LerpToRef(NN, nN, eN, tN) {
        return tN.x = NN.x + (nN.x - NN.x) * eN, tN.y = NN.y + (nN.y - NN.y) * eN, tN
      }
      static Dot(NN, nN) {
        return NN.x * nN.x + NN.y * nN.y
      }
      static Normalize(NN) {
        return rN.NormalizeToRef(NN, new rN)
      }
      static NormalizeToRef(NN, nN) {
        return NN.normalizeToRef(nN), nN
      }
      static Minimize(NN, nN) {
        const eN = NN.x < nN.x ? NN.x : nN.x,
          tN = NN.y < nN.y ? NN.y : nN.y;
        return new rN(eN, tN)
      }
      static Maximize(NN, nN) {
        const eN = NN.x > nN.x ? NN.x : nN.x,
          tN = NN.y > nN.y ? NN.y : nN.y;
        return new rN(eN, tN)
      }
      static Transform(NN, nN) {
        return rN.TransformToRef(NN, nN, new rN)
      }
      static TransformToRef(NN, nN, eN) {
        const tN = nN.m,
          ON = NN.x * tN[0] + NN.y * tN[4] + tN[12],
          VN = NN.x * tN[1] + NN.y * tN[5] + tN[13];
        return eN.x = ON, eN.y = VN, eN
      }
      static PointInTriangle(NN, nN, eN, tN) {
        const ON = .5 * (-eN.y * tN.x + nN.y * (-eN.x + tN.x) + nN.x * (eN.y - tN.y) + eN.x * tN.y),
          VN = ON < 0 ? -1 : 1,
          uN = (nN.y * tN.x - nN.x * tN.y + (tN.y - nN.y) * NN.x + (nN.x - tN.x) * NN.y) * VN,
          KN = (nN.x * eN.y - nN.y * eN.x + (nN.y - eN.y) * NN.x + (eN.x - nN.x) * NN.y) * VN;
        return uN > 0 && KN > 0 && uN + KN < 2 * ON * VN
      }
      static Distance(NN, nN) {
        return Math.sqrt(rN.DistanceSquared(NN, nN))
      }
      static DistanceSquared(NN, nN) {
        const eN = NN.x - nN.x,
          tN = NN.y - nN.y;
        return eN * eN + tN * tN
      }
      static Center(NN, nN) {
        return rN.CenterToRef(NN, nN, new rN)
      }
      static CenterToRef(NN, nN, eN) {
        return eN.RtN((NN.x + nN.x) / 2, (NN.y + nN.y) / 2)
      }
      static DistanceOfPointFromSegment(NN, nN, eN) {
        const tN = rN.DistanceSquared(nN, eN);
        if (0 === tN) return rN.Distance(NN, nN);
        const ON = eN.subtract(nN),
          VN = Math.max(0, Math.min(1, rN.Dot(NN.subtract(nN), ON) / tN)),
          uN = nN.add(ON.multiplyByFloats(VN, VN));
        return rN.Distance(NN, uN)
      }
    }
    rN._V8PerformanceHack = new rN(.5, .5), rN._ZeroReadOnly = rN.Zero();
    class dN {
      get x() {
        return this._x
      }
      set x(NN) {
        this._x = NN, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(NN) {
        this._y = NN, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(NN) {
        this._z = NN, this._isDirty = !0
      }
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = NN, this._y = nN, this._z = eN
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "AB"
      }
      getHashCode() {
        let NN = fN(this._x);
        return NN = 397 * NN ^ fN(this._y), NN = 397 * NN ^ fN(this._z), NN
      }
      muN() {
        return [this._x, this._y, this._z]
      }
      toArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return NN[nN] = this._x, NN[nN + 1] = this._y, NN[nN + 2] = this._z, this
      }
      Br(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return dN.FromArrayToRef(NN, nN, this), this
      }
      toQuaternion() {
        return BN.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(NN) {
        return this._x += NN._x, this._y += NN._y, this._z += NN._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(NN, nN, eN) {
        return this._x += NN, this._y += nN, this._z += eN, this._isDirty = !0, this
      }
      add(NN) {
        return new dN(this._x + NN._x, this._y + NN._y, this._z + NN._z)
      }
      addToRef(NN, nN) {
        return nN._x = this._x + NN._x, nN._y = this._y + NN._y, nN._z = this._z + NN._z, nN._isDirty = !0, nN
      }
      IFN(NN) {
        return this._x -= NN._x, this._y -= NN._y, this._z -= NN._z, this._isDirty = !0, this
      }
      subtract(NN) {
        return new dN(this._x - NN._x, this._y - NN._y, this._z - NN._z)
      }
      subtractToRef(NN, nN) {
        return this.subtractFromFloatsToRef(NN._x, NN._y, NN._z, nN)
      }
      subtractFromFloats(NN, nN, eN) {
        return new dN(this._x - NN, this._y - nN, this._z - eN)
      }
      subtractFromFloatsToRef(NN, nN, eN, tN) {
        return tN._x = this._x - NN, tN._y = this._y - nN, tN._z = this._z - eN, tN._isDirty = !0, tN
      }
      TT() {
        return new dN(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(NN) {
        return NN._x = -1 * this._x, NN._y = -1 * this._y, NN._z = -1 * this._z, NN._isDirty = !0, NN
      }
      scaleInPlace(NN) {
        return this._x *= NN, this._y *= NN, this._z *= NN, this._isDirty = !0, this
      }
      scale(NN) {
        return new dN(this._x * NN, this._y * NN, this._z * NN)
      }
      scaleToRef(NN, nN) {
        return nN._x = this._x * NN, nN._y = this._y * NN, nN._z = this._z * NN, nN._isDirty = !0, nN
      }
      getNormalToRef(NN) {
        const nN = this.length();
        let eN = Math.acos(this._y / nN);
        const tN = Math.atan2(this._z, this._x);
        eN > Math.PI / 2 ? eN -= Math.PI / 2 : eN += Math.PI / 2;
        const ON = nN * Math.sin(eN) * Math.cos(tN),
          VN = nN * Math.cos(eN),
          uN = nN * Math.sin(eN) * Math.sin(tN);
        return NN.set(ON, VN, uN), NN
      }
      applyRotationQuaternionToRef(NN, nN) {
        const eN = this._x,
          tN = this._y,
          ON = this._z,
          VN = NN._x,
          uN = NN._y,
          KN = NN._z,
          HN = NN._w,
          FN = 2 * (uN * ON - KN * tN),
          fN = 2 * (KN * eN - VN * ON),
          rN = 2 * (VN * tN - uN * eN);
        return nN._x = eN + HN * FN + uN * rN - KN * fN, nN._y = tN + HN * fN + KN * FN - VN * rN, nN._z = ON + HN * rN + VN * fN - uN * FN, nN._isDirty = !0, nN
      }
      applyRotationQuaternionInPlace(NN) {
        return this.applyRotationQuaternionToRef(NN, this)
      }
      applyRotationQuaternion(NN) {
        return this.applyRotationQuaternionToRef(NN, new dN)
      }
      scaleAndAddToRef(NN, nN) {
        return nN._x += this._x * NN, nN._y += this._y * NN, nN._z += this._z * NN, nN._isDirty = !0, nN
      }
      projectOnPlane(NN, nN) {
        return this.projectOnPlaneToRef(NN, nN, new dN)
      }
      projectOnPlaneToRef(NN, nN, eN) {
        const tN = NN.normal,
          ON = NN.d,
          VN = TN.AB[0];
        this.subtractToRef(nN, VN), VN.normalize();
        const uN = dN.Dot(VN, tN);
        if (Math.abs(uN) < 1e-10) eN.QeN(1 / 0);
        else {
          const NN = -(dN.Dot(nN, tN) + ON) / uN,
            KN = VN.scaleInPlace(NN);
          nN.addToRef(KN, eN)
        }
        return eN
      }
      equals(NN) {
        return NN && this._x === NN._x && this._y === NN._y && this._z === NN._z
      }
      equalsWithEpsilon(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.e;
        return NN && (0, KN.WithinEpsilon)(this._x, NN._x, nN) && (0, KN.WithinEpsilon)(this._y, NN._y, nN) && (0, KN.WithinEpsilon)(this._z, NN._z, nN)
      }
      RfN(NN, nN, eN) {
        return this._x === NN && this._y === nN && this._z === eN
      }
      multiplyInPlace(NN) {
        return this._x *= NN._x, this._y *= NN._y, this._z *= NN._z, this._isDirty = !0, this
      }
      multiply(NN) {
        return this.multiplyByFloats(NN._x, NN._y, NN._z)
      }
      multiplyToRef(NN, nN) {
        return nN._x = this._x * NN._x, nN._y = this._y * NN._y, nN._z = this._z * NN._z, nN._isDirty = !0, nN
      }
      multiplyByFloats(NN, nN, eN) {
        return new dN(this._x * NN, this._y * nN, this._z * eN)
      }
      divide(NN) {
        return new dN(this._x / NN._x, this._y / NN._y, this._z / NN._z)
      }
      divideToRef(NN, nN) {
        return nN._x = this._x / NN._x, nN._y = this._y / NN._y, nN._z = this._z / NN._z, nN._isDirty = !0, nN
      }
      divideInPlace(NN) {
        return this._x = this._x / NN._x, this._y = this._y / NN._y, this._z = this._z / NN._z, this._isDirty = !0, this
      }
      minimizeInPlace(NN) {
        return this.minimizeInPlaceFromFloats(NN._x, NN._y, NN._z)
      }
      maximizeInPlace(NN) {
        return this.maximizeInPlaceFromFloats(NN._x, NN._y, NN._z)
      }
      minimizeInPlaceFromFloats(NN, nN, eN) {
        return NN < this._x && (this.x = NN), nN < this._y && (this.y = nN), eN < this._z && (this.z = eN), this
      }
      maximizeInPlaceFromFloats(NN, nN, eN) {
        return NN > this._x && (this.x = NN), nN > this._y && (this.y = nN), eN > this._z && (this.z = eN), this
      }
      isNonUniformWithinEpsilon(NN) {
        const nN = Math.abs(this._x),
          eN = Math.abs(this._y);
        if (!(0, KN.WithinEpsilon)(nN, eN, NN)) return !0;
        const tN = Math.abs(this._z);
        return !(0, KN.WithinEpsilon)(nN, tN, NN) || !(0, KN.WithinEpsilon)(eN, tN, NN)
      }
      get isNonUniform() {
        const NN = Math.abs(this._x);
        if (NN !== Math.abs(this._y)) return !0;
        return NN !== Math.abs(this._z)
      }
      floorToRef(NN) {
        return NN._x = Math.floor(this._x), NN._y = Math.floor(this._y), NN._z = Math.floor(this._z), NN._isDirty = !0, NN
      }
      floor() {
        return new dN(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(NN) {
        return NN._x = this._x - Math.floor(this._x), NN._y = this._y - Math.floor(this._y), NN._z = this._z - Math.floor(this._z), NN._isDirty = !0, NN
      }
      fract() {
        return new dN(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(NN) {
        if ("xyz" === (NN = NN.toLowerCase())) return this;
        const nN = TN.AB[0].bS(this);
        return this.x = nN[NN[0]], this.y = nN[NN[1]], this.z = nN[NN[2]], this
      }
      rotateByQuaternionToRef(NN, nN) {
        return NN.toRotationMatrix(TN.Matrix[0]), dN.TransformCoordinatesToRef(this, TN.Matrix[0], nN), nN
      }
      rotateByQuaternionAroundPointToRef(NN, nN, eN) {
        return this.subtractToRef(nN, TN.AB[0]), TN.AB[0].rotateByQuaternionToRef(NN, TN.AB[0]), nN.addToRef(TN.AB[0], eN), eN
      }
      cross(NN) {
        return dN.CrossToRef(this, NN, new dN)
      }
      normalizeFromLength(NN) {
        return 0 === NN || 1 === NN ? this : this.scaleInPlace(1 / NN)
      }
      normalizeToNew() {
        return this.normalizeToRef(new dN)
      }
      normalizeToRef(NN) {
        const nN = this.length();
        return 0 === nN || 1 === nN ? (NN._x = this._x, NN._y = this._y, NN._z = this._z, NN._isDirty = !0, NN) : this.scaleToRef(1 / nN, NN)
      }
      clone() {
        return new dN(this._x, this._y, this._z)
      }
      bS(NN) {
        return this.RtN(NN._x, NN._y, NN._z)
      }
      RtN(NN, nN, eN) {
        return this._x = NN, this._y = nN, this._z = eN, this._isDirty = !0, this
      }
      set(NN, nN, eN) {
        return this.RtN(NN, nN, eN)
      }
      QeN(NN) {
        return this._x = this._y = this._z = NN, this._isDirty = !0, this
      }
      static GetClipFactor(NN, nN, eN, tN) {
        const ON = dN.Dot(NN, eN);
        return (ON - tN) / (ON - dN.Dot(nN, eN))
      }
      static GetAngleBetweenVectors(NN, nN, eN) {
        const tN = NN.normalizeToRef(TN.AB[1]),
          ON = nN.normalizeToRef(TN.AB[2]);
        let VN = dN.Dot(tN, ON);
        VN = (0, KN.Clamp)(VN, -1, 1);
        const uN = Math.acos(VN),
          HN = TN.AB[3];
        return dN.CrossToRef(tN, ON, HN), dN.Dot(HN, eN) > 0 ? isNaN(uN) ? 0 : uN : isNaN(uN) ? -Math.PI : -Math.acos(VN)
      }
      static GetAngleBetweenVectorsOnPlane(NN, nN, eN) {
        TN.AB[0].bS(NN);
        const tN = TN.AB[0];
        TN.AB[1].bS(nN);
        const ON = TN.AB[1];
        TN.AB[2].bS(eN);
        const VN = TN.AB[2],
          uN = TN.AB[3],
          HN = TN.AB[4];
        tN.normalize(), ON.normalize(), VN.normalize(), dN.CrossToRef(VN, tN, uN), dN.CrossToRef(uN, VN, HN);
        const FN = Math.atan2(dN.Dot(ON, uN), dN.Dot(ON, HN));
        return (0, KN.NormalizeRadians)(FN)
      }
      static PitchYawRollToMoveBetweenPointsToRef(NN, nN, eN) {
        const tN = hN.AB[0];
        return nN.subtractToRef(NN, tN), eN._y = Math.atan2(tN.x, tN.z) || 0, eN._x = Math.atan2(Math.sqrt(tN.x ** 2 + tN.z ** 2), tN.y) || 0, eN._z = 0, eN._isDirty = !0, eN
      }
      static PitchYawRollToMoveBetweenPoints(NN, nN) {
        const eN = dN.Zero();
        return dN.PitchYawRollToMoveBetweenPointsToRef(NN, nN, eN)
      }
      static SlerpToRef(NN, nN, eN, ON) {
        eN = (0, KN.Clamp)(eN, 0, 1);
        const VN = TN.AB[0],
          uN = TN.AB[1];
        VN.bS(NN);
        const HN = VN.length();
        VN.normalizeFromLength(HN), uN.bS(nN);
        const FN = uN.length();
        uN.normalizeFromLength(FN);
        const fN = dN.Dot(VN, uN);
        let rN, LN;
        if (fN < 1 - tN.e) {
          const NN = Math.acos(fN),
            nN = 1 / Math.sin(NN);
          rN = Math.sin((1 - eN) * NN) * nN, LN = Math.sin(eN * NN) * nN
        } else rN = 1 - eN, LN = eN;
        return VN.scaleInPlace(rN), uN.scaleInPlace(LN), ON.bS(VN).addInPlace(uN), ON.scaleInPlace((0, KN.Lerp)(HN, FN, eN)), ON
      }
      static SmoothToRef(NN, nN, eN, tN, ON) {
        return dN.SlerpToRef(NN, nN, 0 === tN ? 1 : eN / tN, ON), ON
      }
      static FromArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new dN(NN[nN], NN[nN + 1], NN[nN + 2])
      }
      static FromFloatArray(NN, nN) {
        return dN.FromArray(NN, nN)
      }
      static FromArrayToRef(NN, nN, eN) {
        return eN._x = NN[nN], eN._y = NN[nN + 1], eN._z = NN[nN + 2], eN._isDirty = !0, eN
      }
      static FromFloatArrayToRef(NN, nN, eN) {
        return dN.FromArrayToRef(NN, nN, eN)
      }
      static FromFloatsToRef(NN, nN, eN, tN) {
        return tN.RtN(NN, nN, eN), tN
      }
      static Zero() {
        return new dN(0, 0, 0)
      }
      static One() {
        return new dN(1, 1, 1)
      }
      static Up() {
        return new dN(0, 1, 0)
      }
      static get UpReadOnly() {
        return dN._UpReadOnly
      }
      static get DownReadOnly() {
        return dN._DownReadOnly
      }
      static get RightReadOnly() {
        return dN._RightReadOnly
      }
      static get LeftReadOnly() {
        return dN._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return dN._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return dN._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return dN._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return dN._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return dN._ZeroReadOnly
      }
      static get OneReadOnly() {
        return dN._OneReadOnly
      }
      static Down() {
        return new dN(0, -1, 0)
      }
      static Forward() {
        return new dN(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new dN(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new dN(1, 0, 0)
      }
      static Left() {
        return new dN(-1, 0, 0)
      }
      static Random() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new dN((0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN))
      }
      static RandomToRef() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).RtN((0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN))
      }
      static TransformCoordinates(NN, nN) {
        const eN = dN.Zero();
        return dN.TransformCoordinatesToRef(NN, nN, eN), eN
      }
      static TransformCoordinatesToRef(NN, nN, eN) {
        return dN.TransformCoordinatesFromFloatsToRef(NN._x, NN._y, NN._z, nN, eN), eN
      }
      static TransformCoordinatesFromFloatsToRef(NN, nN, eN, tN, ON) {
        const VN = tN.m,
          uN = NN * VN[0] + nN * VN[4] + eN * VN[8] + VN[12],
          KN = NN * VN[1] + nN * VN[5] + eN * VN[9] + VN[13],
          HN = NN * VN[2] + nN * VN[6] + eN * VN[10] + VN[14],
          FN = 1 / (NN * VN[3] + nN * VN[7] + eN * VN[11] + VN[15]);
        return ON._x = uN * FN, ON._y = KN * FN, ON._z = HN * FN, ON._isDirty = !0, ON
      }
      static TransformNormal(NN, nN) {
        const eN = dN.Zero();
        return dN.TransformNormalToRef(NN, nN, eN), eN
      }
      static TransformNormalToRef(NN, nN, eN) {
        return this.TransformNormalFromFloatsToRef(NN._x, NN._y, NN._z, nN, eN), eN
      }
      static TransformNormalFromFloatsToRef(NN, nN, eN, tN, ON) {
        const VN = tN.m;
        return ON._x = NN * VN[0] + nN * VN[4] + eN * VN[8], ON._y = NN * VN[1] + nN * VN[5] + eN * VN[9], ON._z = NN * VN[2] + nN * VN[6] + eN * VN[10], ON._isDirty = !0, ON
      }
      static CatmullRom(NN, nN, eN, tN, ON) {
        const VN = ON * ON,
          uN = ON * VN,
          KN = .5 * (2 * nN._x + (-NN._x + eN._x) * ON + (2 * NN._x - 5 * nN._x + 4 * eN._x - tN._x) * VN + (-NN._x + 3 * nN._x - 3 * eN._x + tN._x) * uN),
          HN = .5 * (2 * nN._y + (-NN._y + eN._y) * ON + (2 * NN._y - 5 * nN._y + 4 * eN._y - tN._y) * VN + (-NN._y + 3 * nN._y - 3 * eN._y + tN._y) * uN),
          FN = .5 * (2 * nN._z + (-NN._z + eN._z) * ON + (2 * NN._z - 5 * nN._z + 4 * eN._z - tN._z) * VN + (-NN._z + 3 * nN._z - 3 * eN._z + tN._z) * uN);
        return new dN(KN, HN, FN)
      }
      static Clamp(NN, nN, eN) {
        const tN = new dN;
        return dN.ClampToRef(NN, nN, eN, tN), tN
      }
      static ClampToRef(NN, nN, eN, tN) {
        let ON = NN._x;
        ON = ON > eN._x ? eN._x : ON, ON = ON < nN._x ? nN._x : ON;
        let VN = NN._y;
        VN = VN > eN._y ? eN._y : VN, VN = VN < nN._y ? nN._y : VN;
        let uN = NN._z;
        return uN = uN > eN._z ? eN._z : uN, uN = uN < nN._z ? nN._z : uN, tN.RtN(ON, VN, uN), tN
      }
      static CheckExtends(NN, nN, eN) {
        nN.minimizeInPlace(NN), eN.maximizeInPlace(NN)
      }
      static Hermite(NN, nN, eN, tN, ON) {
        const VN = ON * ON,
          uN = ON * VN,
          KN = 2 * uN - 3 * VN + 1,
          HN = -2 * uN + 3 * VN,
          FN = uN - 2 * VN + ON,
          fN = uN - VN,
          rN = NN._x * KN + eN._x * HN + nN._x * FN + tN._x * fN,
          LN = NN._y * KN + eN._y * HN + nN._y * FN + tN._y * fN,
          BN = NN._z * KN + eN._z * HN + nN._z * FN + tN._z * fN;
        return new dN(rN, LN, BN)
      }
      static Hermite1stDerivative(NN, nN, eN, tN, ON) {
        const VN = new dN;
        return this.Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN), VN
      }
      static Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN) {
        const uN = ON * ON;
        return VN._x = 6 * (uN - ON) * NN._x + (3 * uN - 4 * ON + 1) * nN._x + 6 * (-uN + ON) * eN._x + (3 * uN - 2 * ON) * tN._x, VN._y = 6 * (uN - ON) * NN._y + (3 * uN - 4 * ON + 1) * nN._y + 6 * (-uN + ON) * eN._y + (3 * uN - 2 * ON) * tN._y, VN._z = 6 * (uN - ON) * NN._z + (3 * uN - 4 * ON + 1) * nN._z + 6 * (-uN + ON) * eN._z + (3 * uN - 2 * ON) * tN._z, VN._isDirty = !0, VN
      }
      static Lerp(NN, nN, eN) {
        const tN = new dN(0, 0, 0);
        return dN.LerpToRef(NN, nN, eN, tN), tN
      }
      static LerpToRef(NN, nN, eN, tN) {
        return tN._x = NN._x + (nN._x - NN._x) * eN, tN._y = NN._y + (nN._y - NN._y) * eN, tN._z = NN._z + (nN._z - NN._z) * eN, tN._isDirty = !0, tN
      }
      static Dot(NN, nN) {
        return NN._x * nN._x + NN._y * nN._y + NN._z * nN._z
      }
      dot(NN) {
        return this._x * NN._x + this._y * NN._y + this._z * NN._z
      }
      static Cross(NN, nN) {
        const eN = new dN;
        return dN.CrossToRef(NN, nN, eN), eN
      }
      static CrossToRef(NN, nN, eN) {
        const tN = NN._y * nN._z - NN._z * nN._y,
          ON = NN._z * nN._x - NN._x * nN._z,
          VN = NN._x * nN._y - NN._y * nN._x;
        return eN.RtN(tN, ON, VN), eN
      }
      static Normalize(NN) {
        const nN = dN.Zero();
        return dN.NormalizeToRef(NN, nN), nN
      }
      static NormalizeToRef(NN, nN) {
        return NN.normalizeToRef(nN), nN
      }
      static Project(NN, nN, eN, tN) {
        const ON = new dN;
        return dN.ProjectToRef(NN, nN, eN, tN, ON), ON
      }
      static ProjectToRef(NN, nN, eN, tN, ON) {
        const VN = tN.width,
          KN = tN.height,
          HN = tN.x,
          FN = tN.y,
          fN = TN.Matrix[1],
          rN = uN.e.LastCreatedEngine?.isNDCHalfZRange,
          LN = rN ? 1 : .5,
          BN = rN ? 0 : .5;
        jN.FromValuesToRef(VN / 2, 0, 0, 0, 0, -KN / 2, 0, 0, 0, 0, LN, 0, HN + VN / 2, KN / 2 + FN, BN, 1, fN);
        const hN = TN.Matrix[0];
        return nN.multiplyToRef(eN, hN), hN.multiplyToRef(fN, hN), dN.TransformCoordinatesToRef(NN, hN, ON), ON
      }
      static Reflect(NN, nN) {
        return this.ReflectToRef(NN, nN, new dN)
      }
      static ReflectToRef(NN, nN, eN) {
        const tN = hN.AB[0];
        return tN.bS(nN).scaleInPlace(2 * dN.Dot(NN, nN)), eN.bS(NN).IFN(tN)
      }
      static UnprojectFromTransform(NN, nN, eN, tN, ON) {
        return this.Unproject(NN, nN, eN, tN, ON, jN.IdentityReadOnly)
      }
      static Unproject(NN, nN, eN, tN, ON, VN) {
        const uN = new dN;
        return dN.UnprojectToRef(NN, nN, eN, tN, ON, VN, uN), uN
      }
      static UnprojectToRef(NN, nN, eN, tN, ON, VN, uN) {
        return dN.UnprojectFloatsToRef(NN._x, NN._y, NN._z, nN, eN, tN, ON, VN, uN), uN
      }
      static UnprojectFloatsToRef(NN, nN, eN, tN, ON, VN, KN, HN, FN) {
        const fN = TN.Matrix[0];
        VN.multiplyToRef(KN, fN), fN.multiplyToRef(HN, fN), fN.invert();
        const rN = TN.AB[0];
        return rN.x = NN / tN * 2 - 1, rN.y = -(nN / ON * 2 - 1), uN.e.LastCreatedEngine?.isNDCHalfZRange ? rN.z = eN : rN.z = 2 * eN - 1, dN.TransformCoordinatesToRef(rN, fN, FN), FN
      }
      static Minimize(NN, nN) {
        const eN = new dN;
        return eN.bS(NN), eN.minimizeInPlace(nN), eN
      }
      static Maximize(NN, nN) {
        const eN = new dN;
        return eN.bS(NN), eN.maximizeInPlace(nN), eN
      }
      static Distance(NN, nN) {
        return Math.sqrt(dN.DistanceSquared(NN, nN))
      }
      static DistanceSquared(NN, nN) {
        const eN = NN._x - nN._x,
          tN = NN._y - nN._y,
          ON = NN._z - nN._z;
        return eN * eN + tN * tN + ON * ON
      }
      static ProjectOnTriangleToRef(NN, nN, eN, ON, VN) {
        const uN = TN.AB[0],
          HN = TN.AB[1],
          FN = TN.AB[2],
          fN = TN.AB[3],
          rN = TN.AB[4];
        eN.subtractToRef(nN, uN), ON.subtractToRef(nN, HN), ON.subtractToRef(eN, FN);
        const LN = uN.length(),
          BN = HN.length(),
          jN = FN.length();
        if (LN < tN.e || BN < tN.e || jN < tN.e) return VN.bS(nN), dN.Distance(NN, nN);
        NN.subtractToRef(nN, rN), dN.CrossToRef(uN, HN, fN);
        const hN = fN.length();
        if (hN < tN.e) return VN.bS(nN), dN.Distance(NN, nN);
        fN.normalizeFromLength(hN);
        let RN = rN.length();
        if (RN < tN.e) return VN.bS(nN), 0;
        rN.normalizeFromLength(RN);
        const XN = dN.Dot(fN, rN),
          YN = TN.AB[5],
          gN = TN.AB[6];
        YN.bS(fN).scaleInPlace(-RN * XN), gN.bS(NN).addInPlace(YN);
        const JN = TN.AB[4],
          iN = TN.AB[5],
          wN = TN.AB[7],
          ZN = TN.AB[8];
        JN.bS(uN).scaleInPlace(1 / LN), ZN.bS(HN).scaleInPlace(1 / BN), JN.addInPlace(ZN).scaleInPlace(-1), iN.bS(uN).scaleInPlace(-1 / LN), ZN.bS(FN).scaleInPlace(1 / jN), iN.addInPlace(ZN).scaleInPlace(-1), wN.bS(FN).scaleInPlace(-1 / jN), ZN.bS(HN).scaleInPlace(-1 / BN), wN.addInPlace(ZN).scaleInPlace(-1);
        const bN = TN.AB[9];
        let GN;
        bN.bS(gN).IFN(nN), dN.CrossToRef(JN, bN, ZN), GN = dN.Dot(ZN, fN);
        const sN = GN;
        bN.bS(gN).IFN(eN), dN.CrossToRef(iN, bN, ZN), GN = dN.Dot(ZN, fN);
        const cN = GN;
        bN.bS(gN).IFN(ON), dN.CrossToRef(wN, bN, ZN), GN = dN.Dot(ZN, fN);
        const oN = GN,
          yN = TN.AB[10];
        let CN, MN;
        sN > 0 && cN < 0 ? (yN.bS(uN), CN = nN, MN = eN) : cN > 0 && oN < 0 ? (yN.bS(FN), CN = eN, MN = ON) : (yN.bS(HN).scaleInPlace(-1), CN = ON, MN = nN);
        const DN = TN.AB[9],
          pN = TN.AB[4];
        CN.subtractToRef(gN, ZN), MN.subtractToRef(gN, DN), dN.CrossToRef(ZN, DN, pN);
        if (!(dN.Dot(pN, fN) < 0)) return VN.bS(gN), Math.abs(RN * XN);
        const vN = TN.AB[5];
        dN.CrossToRef(yN, pN, vN), vN.normalize();
        const IN = TN.AB[9];
        IN.bS(CN).IFN(gN);
        const SN = IN.length();
        if (SN < tN.e) return VN.bS(CN), dN.Distance(NN, CN);
        IN.normalizeFromLength(SN);
        const kN = dN.Dot(vN, IN),
          UN = TN.AB[7];
        UN.bS(gN).addInPlace(vN.scaleInPlace(SN * kN)), ZN.bS(UN).IFN(CN), RN = yN.length(), yN.normalizeFromLength(RN);
        let QN = dN.Dot(ZN, yN) / Math.max(RN, tN.e);
        return QN = (0, KN.Clamp)(QN, 0, 1), UN.bS(CN).addInPlace(yN.scaleInPlace(QN * RN)), VN.bS(UN), dN.Distance(NN, UN)
      }
      static Center(NN, nN) {
        return dN.CenterToRef(NN, nN, dN.Zero())
      }
      static CenterToRef(NN, nN, eN) {
        return eN.RtN((NN._x + nN._x) / 2, (NN._y + nN._y) / 2, (NN._z + nN._z) / 2)
      }
      static RotationFromAxis(NN, nN, eN) {
        const tN = new dN;
        return dN.RotationFromAxisToRef(NN, nN, eN, tN), tN
      }
      static RotationFromAxisToRef(NN, nN, eN, tN) {
        const ON = TN.Quaternion[0];
        return BN.RotationQuaternionFromAxisToRef(NN, nN, eN, ON), ON.toEulerAnglesToRef(tN), tN
      }
    }
    dN._V8PerformanceHack = new dN(.5, .5, .5), dN._UpReadOnly = dN.Up(), dN._DownReadOnly = dN.Down(), dN._LeftHandedForwardReadOnly = dN.Forward(!1), dN._RightHandedForwardReadOnly = dN.Forward(!0), dN._LeftHandedBackwardReadOnly = dN.Backward(!1), dN._RightHandedBackwardReadOnly = dN.Backward(!0), dN._RightReadOnly = dN.Right(), dN._LeftReadOnly = dN.Left(), dN._ZeroReadOnly = dN.Zero(), dN._OneReadOnly = dN.One();
    class LN {
      get x() {
        return this._x
      }
      set x(NN) {
        this._x = NN, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(NN) {
        this._y = NN, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(NN) {
        this._z = NN, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(NN) {
        this._w = NN, this._isDirty = !0
      }
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = NN, this._y = nN, this._z = eN, this._w = tN
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let NN = fN(this._x);
        return NN = 397 * NN ^ fN(this._y), NN = 397 * NN ^ fN(this._z), NN = 397 * NN ^ fN(this._w), NN
      }
      muN() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(NN, nN) {
        return void 0 === nN && (nN = 0), NN[nN] = this._x, NN[nN + 1] = this._y, NN[nN + 2] = this._z, NN[nN + 3] = this._w, this
      }
      Br(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return LN.FromArrayToRef(NN, nN, this), this
      }
      addInPlace(NN) {
        return this.x += NN._x, this.y += NN._y, this.z += NN._z, this.w += NN._w, this
      }
      addInPlaceFromFloats(NN, nN, eN, tN) {
        return this.x += NN, this.y += nN, this.z += eN, this.w += tN, this
      }
      add(NN) {
        return new LN(this._x + NN.x, this._y + NN.y, this._z + NN.z, this._w + NN.w)
      }
      addToRef(NN, nN) {
        return nN.x = this._x + NN.x, nN.y = this._y + NN.y, nN.z = this._z + NN.z, nN.w = this._w + NN.w, nN
      }
      IFN(NN) {
        return this.x -= NN.x, this.y -= NN.y, this.z -= NN.z, this.w -= NN.w, this
      }
      subtract(NN) {
        return new LN(this._x - NN.x, this._y - NN.y, this._z - NN.z, this._w - NN.w)
      }
      subtractToRef(NN, nN) {
        return nN.x = this._x - NN.x, nN.y = this._y - NN.y, nN.z = this._z - NN.z, nN.w = this._w - NN.w, nN
      }
      subtractFromFloats(NN, nN, eN, tN) {
        return new LN(this._x - NN, this._y - nN, this._z - eN, this._w - tN)
      }
      subtractFromFloatsToRef(NN, nN, eN, tN, ON) {
        return ON.x = this._x - NN, ON.y = this._y - nN, ON.z = this._z - eN, ON.w = this._w - tN, ON
      }
      TT() {
        return new LN(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(NN) {
        return NN.x = -this._x, NN.y = -this._y, NN.z = -this._z, NN.w = -this._w, NN
      }
      scaleInPlace(NN) {
        return this.x *= NN, this.y *= NN, this.z *= NN, this.w *= NN, this
      }
      scale(NN) {
        return new LN(this._x * NN, this._y * NN, this._z * NN, this._w * NN)
      }
      scaleToRef(NN, nN) {
        return nN.x = this._x * NN, nN.y = this._y * NN, nN.z = this._z * NN, nN.w = this._w * NN, nN
      }
      scaleAndAddToRef(NN, nN) {
        return nN.x += this._x * NN, nN.y += this._y * NN, nN.z += this._z * NN, nN.w += this._w * NN, nN
      }
      equals(NN) {
        return NN && this._x === NN.x && this._y === NN.y && this._z === NN.z && this._w === NN.w
      }
      equalsWithEpsilon(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.e;
        return NN && (0, KN.WithinEpsilon)(this._x, NN.x, nN) && (0, KN.WithinEpsilon)(this._y, NN.y, nN) && (0, KN.WithinEpsilon)(this._z, NN.z, nN) && (0, KN.WithinEpsilon)(this._w, NN.w, nN)
      }
      RfN(NN, nN, eN, tN) {
        return this._x === NN && this._y === nN && this._z === eN && this._w === tN
      }
      multiplyInPlace(NN) {
        return this.x *= NN.x, this.y *= NN.y, this.z *= NN.z, this.w *= NN.w, this
      }
      multiply(NN) {
        return new LN(this._x * NN.x, this._y * NN.y, this._z * NN.z, this._w * NN.w)
      }
      multiplyToRef(NN, nN) {
        return nN.x = this._x * NN.x, nN.y = this._y * NN.y, nN.z = this._z * NN.z, nN.w = this._w * NN.w, nN
      }
      multiplyByFloats(NN, nN, eN, tN) {
        return new LN(this._x * NN, this._y * nN, this._z * eN, this._w * tN)
      }
      divide(NN) {
        return new LN(this._x / NN.x, this._y / NN.y, this._z / NN.z, this._w / NN.w)
      }
      divideToRef(NN, nN) {
        return nN.x = this._x / NN.x, nN.y = this._y / NN.y, nN.z = this._z / NN.z, nN.w = this._w / NN.w, nN
      }
      divideInPlace(NN) {
        return this.divideToRef(NN, this)
      }
      minimizeInPlace(NN) {
        return NN.x < this._x && (this.x = NN.x), NN.y < this._y && (this.y = NN.y), NN.z < this._z && (this.z = NN.z), NN.w < this._w && (this.w = NN.w), this
      }
      maximizeInPlace(NN) {
        return NN.x > this._x && (this.x = NN.x), NN.y > this._y && (this.y = NN.y), NN.z > this._z && (this.z = NN.z), NN.w > this._w && (this.w = NN.w), this
      }
      minimizeInPlaceFromFloats(NN, nN, eN, tN) {
        return this.x = Math.min(NN, this._x), this.y = Math.min(nN, this._y), this.z = Math.min(eN, this._z), this.w = Math.min(tN, this._w), this
      }
      maximizeInPlaceFromFloats(NN, nN, eN, tN) {
        return this.x = Math.max(NN, this._x), this.y = Math.max(nN, this._y), this.z = Math.max(eN, this._z), this.w = Math.max(tN, this._w), this
      }
      floorToRef(NN) {
        return NN.x = Math.floor(this._x), NN.y = Math.floor(this._y), NN.z = Math.floor(this._z), NN.w = Math.floor(this._w), NN
      }
      floor() {
        return new LN(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(NN) {
        return NN.x = this._x - Math.floor(this._x), NN.y = this._y - Math.floor(this._y), NN.z = this._z - Math.floor(this._z), NN.w = this._w - Math.floor(this._w), NN
      }
      fract() {
        return new LN(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(NN) {
        return 0 === NN || 1 === NN ? this : this.scaleInPlace(1 / NN)
      }
      normalizeToNew() {
        return this.normalizeToRef(new LN)
      }
      normalizeToRef(NN) {
        const nN = this.length();
        return 0 === nN || 1 === nN ? (NN.x = this._x, NN.y = this._y, NN.z = this._z, NN.w = this._w, NN) : this.scaleToRef(1 / nN, NN)
      }
      toVector3() {
        return new dN(this._x, this._y, this._z)
      }
      clone() {
        return new LN(this._x, this._y, this._z, this._w)
      }
      bS(NN) {
        return this.x = NN.x, this.y = NN.y, this.z = NN.z, this.w = NN.w, this
      }
      RtN(NN, nN, eN, tN) {
        return this.x = NN, this.y = nN, this.z = eN, this.w = tN, this
      }
      set(NN, nN, eN, tN) {
        return this.RtN(NN, nN, eN, tN)
      }
      QeN(NN) {
        return this.x = this.y = this.z = this.w = NN, this
      }
      dot(NN) {
        return this._x * NN.x + this._y * NN.y + this._z * NN.z + this._w * NN.w
      }
      static FromArray(NN, nN) {
        return nN || (nN = 0), new LN(NN[nN], NN[nN + 1], NN[nN + 2], NN[nN + 3])
      }
      static FromArrayToRef(NN, nN, eN) {
        return eN.x = NN[nN], eN.y = NN[nN + 1], eN.z = NN[nN + 2], eN.w = NN[nN + 3], eN
      }
      static FromFloatArrayToRef(NN, nN, eN) {
        return LN.FromArrayToRef(NN, nN, eN), eN
      }
      static FromFloatsToRef(NN, nN, eN, tN, ON) {
        return ON.x = NN, ON.y = nN, ON.z = eN, ON.w = tN, ON
      }
      static Zero() {
        return new LN(0, 0, 0, 0)
      }
      static One() {
        return new LN(1, 1, 1, 1)
      }
      static Random() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new LN((0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN))
      }
      static RandomToRef() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        return eN.x = (0, KN.RandomRange)(NN, nN), eN.y = (0, KN.RandomRange)(NN, nN), eN.z = (0, KN.RandomRange)(NN, nN), eN.w = (0, KN.RandomRange)(NN, nN), eN
      }
      static Clamp(NN, nN, eN) {
        return LN.ClampToRef(NN, nN, eN, new LN)
      }
      static ClampToRef(NN, nN, eN, tN) {
        return tN.x = (0, KN.Clamp)(NN.x, nN.x, eN.x), tN.y = (0, KN.Clamp)(NN.y, nN.y, eN.y), tN.z = (0, KN.Clamp)(NN.z, nN.z, eN.z), tN.w = (0, KN.Clamp)(NN.w, nN.w, eN.w), tN
      }
      static CheckExtends(NN, nN, eN) {
        nN.minimizeInPlace(NN), eN.maximizeInPlace(NN)
      }
      static get ZeroReadOnly() {
        return LN._ZeroReadOnly
      }
      static Normalize(NN) {
        return LN.NormalizeToRef(NN, new LN)
      }
      static NormalizeToRef(NN, nN) {
        return NN.normalizeToRef(nN), nN
      }
      static Minimize(NN, nN) {
        const eN = new LN;
        return eN.bS(NN), eN.minimizeInPlace(nN), eN
      }
      static Maximize(NN, nN) {
        const eN = new LN;
        return eN.bS(NN), eN.maximizeInPlace(nN), eN
      }
      static Distance(NN, nN) {
        return Math.sqrt(LN.DistanceSquared(NN, nN))
      }
      static DistanceSquared(NN, nN) {
        const eN = NN.x - nN.x,
          tN = NN.y - nN.y,
          ON = NN.z - nN.z,
          VN = NN.w - nN.w;
        return eN * eN + tN * tN + ON * ON + VN * VN
      }
      static Center(NN, nN) {
        return LN.CenterToRef(NN, nN, new LN)
      }
      static CenterToRef(NN, nN, eN) {
        return eN.x = (NN.x + nN.x) / 2, eN.y = (NN.y + nN.y) / 2, eN.z = (NN.z + nN.z) / 2, eN.w = (NN.w + nN.w) / 2, eN
      }
      static TransformCoordinates(NN, nN) {
        return LN.TransformCoordinatesToRef(NN, nN, new LN)
      }
      static TransformCoordinatesToRef(NN, nN, eN) {
        return LN.TransformCoordinatesFromFloatsToRef(NN._x, NN._y, NN._z, nN, eN), eN
      }
      static TransformCoordinatesFromFloatsToRef(NN, nN, eN, tN, ON) {
        const VN = tN.m,
          uN = NN * VN[0] + nN * VN[4] + eN * VN[8] + VN[12],
          KN = NN * VN[1] + nN * VN[5] + eN * VN[9] + VN[13],
          HN = NN * VN[2] + nN * VN[6] + eN * VN[10] + VN[14],
          FN = NN * VN[3] + nN * VN[7] + eN * VN[11] + VN[15];
        return ON.x = uN, ON.y = KN, ON.z = HN, ON.w = FN, ON
      }
      static TransformNormal(NN, nN) {
        return LN.TransformNormalToRef(NN, nN, new LN)
      }
      static TransformNormalToRef(NN, nN, eN) {
        const tN = nN.m,
          ON = NN.x * tN[0] + NN.y * tN[4] + NN.z * tN[8],
          VN = NN.x * tN[1] + NN.y * tN[5] + NN.z * tN[9],
          uN = NN.x * tN[2] + NN.y * tN[6] + NN.z * tN[10];
        return eN.x = ON, eN.y = VN, eN.z = uN, eN.w = NN.w, eN
      }
      static TransformNormalFromFloatsToRef(NN, nN, eN, tN, ON, VN) {
        const uN = ON.m;
        return VN.x = NN * uN[0] + nN * uN[4] + eN * uN[8], VN.y = NN * uN[1] + nN * uN[5] + eN * uN[9], VN.z = NN * uN[2] + nN * uN[6] + eN * uN[10], VN.w = tN, VN
      }
      static FromVector3(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new LN(NN._x, NN._y, NN._z, nN)
      }
      static Dot(NN, nN) {
        return NN.x * nN.x + NN.y * nN.y + NN.z * nN.z + NN.w * nN.w
      }
    }
    LN._V8PerformanceHack = new LN(.5, .5, .5, .5), LN._ZeroReadOnly = LN.Zero();
    class BN {
      get x() {
        return this._x
      }
      set x(NN) {
        this._x = NN, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(NN) {
        this._y = NN, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(NN) {
        this._z = NN, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(NN) {
        this._w = NN, this._isDirty = !0
      }
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = NN, this._y = nN, this._z = eN, this._w = tN
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let NN = fN(this._x);
        return NN = 397 * NN ^ fN(this._y), NN = 397 * NN ^ fN(this._z), NN = 397 * NN ^ fN(this._w), NN
      }
      muN() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return NN[nN] = this._x, NN[nN + 1] = this._y, NN[nN + 2] = this._z, NN[nN + 3] = this._w, this
      }
      Br(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return BN.FromArrayToRef(NN, nN, this)
      }
      equals(NN) {
        return NN && this._x === NN._x && this._y === NN._y && this._z === NN._z && this._w === NN._w
      }
      equalsWithEpsilon(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.e;
        return NN && (0, KN.WithinEpsilon)(this._x, NN._x, nN) && (0, KN.WithinEpsilon)(this._y, NN._y, nN) && (0, KN.WithinEpsilon)(this._z, NN._z, nN) && (0, KN.WithinEpsilon)(this._w, NN._w, nN)
      }
      isApprox(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.e;
        return NN && ((0, KN.WithinEpsilon)(this._x, NN._x, nN) && (0, KN.WithinEpsilon)(this._y, NN._y, nN) && (0, KN.WithinEpsilon)(this._z, NN._z, nN) && (0, KN.WithinEpsilon)(this._w, NN._w, nN) || (0, KN.WithinEpsilon)(this._x, -NN._x, nN) && (0, KN.WithinEpsilon)(this._y, -NN._y, nN) && (0, KN.WithinEpsilon)(this._z, -NN._z, nN) && (0, KN.WithinEpsilon)(this._w, -NN._w, nN))
      }
      clone() {
        return new BN(this._x, this._y, this._z, this._w)
      }
      bS(NN) {
        return this._x = NN._x, this._y = NN._y, this._z = NN._z, this._w = NN._w, this._isDirty = !0, this
      }
      RtN(NN, nN, eN, tN) {
        return this._x = NN, this._y = nN, this._z = eN, this._w = tN, this._isDirty = !0, this
      }
      set(NN, nN, eN, tN) {
        return this.RtN(NN, nN, eN, tN)
      }
      QeN(NN) {
        return this.RtN(NN, NN, NN, NN)
      }
      add(NN) {
        return new BN(this._x + NN._x, this._y + NN._y, this._z + NN._z, this._w + NN._w)
      }
      addInPlace(NN) {
        return this._x += NN._x, this._y += NN._y, this._z += NN._z, this._w += NN._w, this._isDirty = !0, this
      }
      addToRef(NN, nN) {
        return nN._x = this._x + NN._x, nN._y = this._y + NN._y, nN._z = this._z + NN._z, nN._w = this._w + NN._w, nN._isDirty = !0, nN
      }
      addInPlaceFromFloats(NN, nN, eN, tN) {
        return this._x += NN, this._y += nN, this._z += eN, this._w += tN, this._isDirty = !0, this
      }
      subtractToRef(NN, nN) {
        return nN._x = this._x - NN._x, nN._y = this._y - NN._y, nN._z = this._z - NN._z, nN._w = this._w - NN._w, nN._isDirty = !0, nN
      }
      subtractFromFloats(NN, nN, eN, tN) {
        return this.subtractFromFloatsToRef(NN, nN, eN, tN, new BN)
      }
      subtractFromFloatsToRef(NN, nN, eN, tN, ON) {
        return ON._x = this._x - NN, ON._y = this._y - nN, ON._z = this._z - eN, ON._w = this._w - tN, ON._isDirty = !0, ON
      }
      subtract(NN) {
        return new BN(this._x - NN._x, this._y - NN._y, this._z - NN._z, this._w - NN._w)
      }
      IFN(NN) {
        return this._x -= NN._x, this._y -= NN._y, this._z -= NN._z, this._w -= NN._w, this._isDirty = !0, this
      }
      scale(NN) {
        return new BN(this._x * NN, this._y * NN, this._z * NN, this._w * NN)
      }
      scaleToRef(NN, nN) {
        return nN._x = this._x * NN, nN._y = this._y * NN, nN._z = this._z * NN, nN._w = this._w * NN, nN._isDirty = !0, nN
      }
      scaleInPlace(NN) {
        return this._x *= NN, this._y *= NN, this._z *= NN, this._w *= NN, this._isDirty = !0, this
      }
      scaleAndAddToRef(NN, nN) {
        return nN._x += this._x * NN, nN._y += this._y * NN, nN._z += this._z * NN, nN._w += this._w * NN, nN._isDirty = !0, nN
      }
      multiply(NN) {
        const nN = new BN(0, 0, 0, 1);
        return this.multiplyToRef(NN, nN), nN
      }
      multiplyToRef(NN, nN) {
        const eN = this._x * NN._w + this._y * NN._z - this._z * NN._y + this._w * NN._x,
          tN = -this._x * NN._z + this._y * NN._w + this._z * NN._x + this._w * NN._y,
          ON = this._x * NN._y - this._y * NN._x + this._z * NN._w + this._w * NN._z,
          VN = -this._x * NN._x - this._y * NN._y - this._z * NN._z + this._w * NN._w;
        return nN.RtN(eN, tN, ON, VN), nN
      }
      multiplyInPlace(NN) {
        return this.multiplyToRef(NN, this)
      }
      multiplyByFloats(NN, nN, eN, tN) {
        return this._x *= NN, this._y *= nN, this._z *= eN, this._w *= tN, this._isDirty = !0, this
      }
      divide(NN) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(NN, nN) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(NN) {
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
      TT() {
        return this.negateToRef(new BN)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(NN) {
        return NN._x = -this._x, NN._y = -this._y, NN._z = -this._z, NN._w = -this._w, NN._isDirty = !0, NN
      }
      RfN(NN, nN, eN, tN) {
        return this._x === NN && this._y === nN && this._z === eN && this._w === tN
      }
      floorToRef(NN) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(NN) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(NN) {
        return NN.RtN(-this._x, -this._y, -this._z, this._w), NN
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new BN(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const NN = this.conjugate(),
          nN = this.lengthSquared();
        return 0 == nN || 1 == nN || NN.scaleInPlace(1 / nN), NN
      }
      invertInPlace() {
        this.conjugateInPlace();
        const NN = this.lengthSquared();
        return 0 == NN || 1 == NN || this.scaleInPlace(1 / NN), this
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
      normalizeFromLength(NN) {
        return 0 === NN || 1 === NN ? this : this.scaleInPlace(1 / NN)
      }
      normalizeToNew() {
        const NN = new BN(0, 0, 0, 1);
        return this.normalizeToRef(NN), NN
      }
      normalizeToRef(NN) {
        const nN = this.length();
        return 0 === nN || 1 === nN ? NN.RtN(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / nN, NN)
      }
      toEulerAngles() {
        const NN = dN.Zero();
        return this.toEulerAnglesToRef(NN), NN
      }
      toEulerAnglesToRef(NN) {
        const nN = this._z,
          eN = this._x,
          tN = this._y,
          ON = this._w,
          VN = tN * nN - eN * ON,
          uN = .4999999;
        if (VN < -uN) NN._y = 2 * Math.atan2(tN, ON), NN._x = Math.PI / 2, NN._z = 0, NN._isDirty = !0;
        else if (VN > uN) NN._y = 2 * Math.atan2(tN, ON), NN._x = -Math.PI / 2, NN._z = 0, NN._isDirty = !0;
        else {
          const uN = ON * ON,
            KN = nN * nN,
            HN = eN * eN,
            FN = tN * tN;
          NN._z = Math.atan2(2 * (eN * tN + nN * ON), -KN - HN + FN + uN), NN._x = Math.asin(-2 * VN), NN._y = Math.atan2(2 * (nN * eN + tN * ON), KN - HN - FN + uN), NN._isDirty = !0
        }
        return NN
      }
      toAlphaBetaGammaToRef(NN) {
        const nN = this._z,
          eN = this._x,
          tN = this._y,
          ON = this._w,
          VN = Math.sqrt(eN * eN + tN * tN),
          uN = Math.sqrt(nN * nN + ON * ON),
          KN = 2 * Math.atan2(VN, uN),
          HN = 2 * Math.atan2(nN, ON),
          FN = 2 * Math.atan2(tN, eN),
          fN = (HN + FN) / 2,
          rN = (HN - FN) / 2;
        return NN.set(rN, KN, fN), NN
      }
      toRotationMatrix(NN) {
        return jN.FromQuaternionToRef(this, NN), NN
      }
      fromRotationMatrix(NN) {
        return BN.FromRotationMatrixToRef(NN, this), this
      }
      dot(NN) {
        return this._x * NN._x + this._y * NN._y + this._z * NN._z + this._w * NN._w
      }
      toAxisAngle() {
        const NN = dN.Zero();
        return {
          axis: NN,
          angle: this.toAxisAngleToRef(NN)
        }
      }
      toAxisAngleToRef(NN) {
        let nN;
        const eN = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          tN = this._w;
        return eN > 0 ? (nN = 2 * Math.atan2(eN, tN), NN.set(this._x / eN, this._y / eN, this._z / eN)) : (nN = 0, NN.set(1, 0, 0)), nN
      }
      static FromRotationMatrix(NN) {
        const nN = new BN;
        return BN.FromRotationMatrixToRef(NN, nN), nN
      }
      static FromRotationMatrixToRef(NN, nN) {
        const eN = NN.m,
          tN = eN[0],
          ON = eN[4],
          VN = eN[8],
          uN = eN[1],
          KN = eN[5],
          HN = eN[9],
          FN = eN[2],
          fN = eN[6],
          rN = eN[10],
          dN = tN + KN + rN;
        let LN;
        return dN > 0 ? (LN = .5 / Math.sqrt(dN + 1), nN._w = .25 / LN, nN._x = (fN - HN) * LN, nN._y = (VN - FN) * LN, nN._z = (uN - ON) * LN, nN._isDirty = !0) : tN > KN && tN > rN ? (LN = 2 * Math.sqrt(1 + tN - KN - rN), nN._w = (fN - HN) / LN, nN._x = .25 * LN, nN._y = (ON + uN) / LN, nN._z = (VN + FN) / LN, nN._isDirty = !0) : KN > rN ? (LN = 2 * Math.sqrt(1 + KN - tN - rN), nN._w = (VN - FN) / LN, nN._x = (ON + uN) / LN, nN._y = .25 * LN, nN._z = (HN + fN) / LN, nN._isDirty = !0) : (LN = 2 * Math.sqrt(1 + rN - tN - KN), nN._w = (uN - ON) / LN, nN._x = (VN + FN) / LN, nN._y = (HN + fN) / LN, nN._z = .25 * LN, nN._isDirty = !0), nN
      }
      static Dot(NN, nN) {
        return NN._x * nN._x + NN._y * nN._y + NN._z * nN._z + NN._w * nN._w
      }
      static AreClose(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const tN = BN.Dot(NN, nN);
        return 1 - tN * tN <= eN
      }
      static SmoothToRef(NN, nN, eN, tN, ON) {
        let VN = 0 === tN ? 1 : eN / tN;
        return VN = (0, KN.Clamp)(VN, 0, 1), BN.SlerpToRef(NN, nN, VN, ON), ON
      }
      static Zero() {
        return new BN(0, 0, 0, 0)
      }
      static Inverse(NN) {
        return new BN(-NN._x, -NN._y, -NN._z, NN._w)
      }
      static InverseToRef(NN, nN) {
        return nN.set(-NN._x, -NN._y, -NN._z, NN._w), nN
      }
      static Identity() {
        return new BN(0, 0, 0, 1)
      }
      static IsIdentity(NN) {
        return NN && 0 === NN._x && 0 === NN._y && 0 === NN._z && 1 === NN._w
      }
      static RotationAxis(NN, nN) {
        return BN.RotationAxisToRef(NN, nN, new BN)
      }
      static RotationAxisToRef(NN, nN, eN) {
        eN._w = Math.cos(nN / 2);
        const tN = Math.sin(nN / 2) / NN.length();
        return eN._x = NN._x * tN, eN._y = NN._y * tN, eN._z = NN._z * tN, eN._isDirty = !0, eN
      }
      static FromArray(NN, nN) {
        return nN || (nN = 0), new BN(NN[nN], NN[nN + 1], NN[nN + 2], NN[nN + 3])
      }
      static FromArrayToRef(NN, nN, eN) {
        return eN._x = NN[nN], eN._y = NN[nN + 1], eN._z = NN[nN + 2], eN._w = NN[nN + 3], eN._isDirty = !0, eN
      }
      static FromFloatsToRef(NN, nN, eN, tN, ON) {
        return ON.RtN(NN, nN, eN, tN), ON
      }
      static FromEulerAngles(NN, nN, eN) {
        const tN = new BN;
        return BN.RotationYawPitchRollToRef(nN, NN, eN, tN), tN
      }
      static FromEulerAnglesToRef(NN, nN, eN, tN) {
        return BN.RotationYawPitchRollToRef(nN, NN, eN, tN), tN
      }
      static FromEulerVector(NN) {
        const nN = new BN;
        return BN.RotationYawPitchRollToRef(NN._y, NN._x, NN._z, nN), nN
      }
      static FromEulerVectorToRef(NN, nN) {
        return BN.RotationYawPitchRollToRef(NN._y, NN._x, NN._z, nN), nN
      }
      static FromUnitVectorsToRef(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tN.e;
        const VN = dN.Dot(NN, nN) + 1;
        return VN < ON ? Math.abs(NN.x) > Math.abs(NN.z) ? eN.set(-NN.y, NN.x, 0, 0) : eN.set(0, -NN.z, NN.y, 0) : (dN.CrossToRef(NN, nN, hN.AB[0]), eN.set(hN.AB[0].x, hN.AB[0].y, hN.AB[0].z, VN)), eN.normalize()
      }
      static RotationYawPitchRoll(NN, nN, eN) {
        const tN = new BN;
        return BN.RotationYawPitchRollToRef(NN, nN, eN, tN), tN
      }
      static RotationYawPitchRollToRef(NN, nN, eN, tN) {
        const ON = .5 * eN,
          VN = .5 * nN,
          uN = .5 * NN,
          KN = Math.sin(ON),
          HN = Math.cos(ON),
          FN = Math.sin(VN),
          fN = Math.cos(VN),
          rN = Math.sin(uN),
          dN = Math.cos(uN);
        return tN._x = dN * FN * HN + rN * fN * KN, tN._y = rN * fN * HN - dN * FN * KN, tN._z = dN * fN * KN - rN * FN * HN, tN._w = dN * fN * HN + rN * FN * KN, tN._isDirty = !0, tN
      }
      static RotationAlphaBetaGamma(NN, nN, eN) {
        const tN = new BN;
        return BN.RotationAlphaBetaGammaToRef(NN, nN, eN, tN), tN
      }
      static RotationAlphaBetaGammaToRef(NN, nN, eN, tN) {
        const ON = .5 * (eN + NN),
          VN = .5 * (eN - NN),
          uN = .5 * nN;
        return tN._x = Math.cos(VN) * Math.sin(uN), tN._y = Math.sin(VN) * Math.sin(uN), tN._z = Math.sin(ON) * Math.cos(uN), tN._w = Math.cos(ON) * Math.cos(uN), tN._isDirty = !0, tN
      }
      static RotationQuaternionFromAxis(NN, nN, eN) {
        const tN = new BN(0, 0, 0, 0);
        return BN.RotationQuaternionFromAxisToRef(NN, nN, eN, tN), tN
      }
      static RotationQuaternionFromAxisToRef(NN, nN, eN, tN) {
        const ON = TN.Matrix[0];
        return NN = NN.normalizeToRef(TN.AB[0]), nN = nN.normalizeToRef(TN.AB[1]), eN = eN.normalizeToRef(TN.AB[2]), jN.FromXYZAxesToRef(NN, nN, eN, ON), BN.FromRotationMatrixToRef(ON, tN), tN
      }
      static FromLookDirectionLH(NN, nN) {
        const eN = new BN;
        return BN.FromLookDirectionLHToRef(NN, nN, eN), eN
      }
      static FromLookDirectionLHToRef(NN, nN, eN) {
        const tN = TN.Matrix[0];
        return jN.LookDirectionLHToRef(NN, nN, tN), BN.FromRotationMatrixToRef(tN, eN), eN
      }
      static FromLookDirectionRH(NN, nN) {
        const eN = new BN;
        return BN.FromLookDirectionRHToRef(NN, nN, eN), eN
      }
      static FromLookDirectionRHToRef(NN, nN, eN) {
        const tN = TN.Matrix[0];
        return jN.LookDirectionRHToRef(NN, nN, tN), BN.FromRotationMatrixToRef(tN, eN)
      }
      static Slerp(NN, nN, eN) {
        const tN = BN.Identity();
        return BN.SlerpToRef(NN, nN, eN, tN), tN
      }
      static SlerpToRef(NN, nN, eN, tN) {
        let ON, VN, uN = NN._x * nN._x + NN._y * nN._y + NN._z * nN._z + NN._w * nN._w,
          KN = !1;
        if (uN < 0 && (KN = !0, uN = -uN), uN > .999999) VN = 1 - eN, ON = KN ? -eN : eN;
        else {
          const NN = Math.acos(uN),
            nN = 1 / Math.sin(NN);
          VN = Math.sin((1 - eN) * NN) * nN, ON = KN ? -Math.sin(eN * NN) * nN : Math.sin(eN * NN) * nN
        }
        return tN._x = VN * NN._x + ON * nN._x, tN._y = VN * NN._y + ON * nN._y, tN._z = VN * NN._z + ON * nN._z, tN._w = VN * NN._w + ON * nN._w, tN._isDirty = !0, tN
      }
      static Hermite(NN, nN, eN, tN, ON) {
        const VN = ON * ON,
          uN = ON * VN,
          KN = 2 * uN - 3 * VN + 1,
          HN = -2 * uN + 3 * VN,
          FN = uN - 2 * VN + ON,
          fN = uN - VN,
          rN = NN._x * KN + eN._x * HN + nN._x * FN + tN._x * fN,
          dN = NN._y * KN + eN._y * HN + nN._y * FN + tN._y * fN,
          LN = NN._z * KN + eN._z * HN + nN._z * FN + tN._z * fN,
          jN = NN._w * KN + eN._w * HN + nN._w * FN + tN._w * fN;
        return new BN(rN, dN, LN, jN)
      }
      static Hermite1stDerivative(NN, nN, eN, tN, ON) {
        const VN = new BN;
        return this.Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN), VN
      }
      static Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN) {
        const uN = ON * ON;
        return VN._x = 6 * (uN - ON) * NN._x + (3 * uN - 4 * ON + 1) * nN._x + 6 * (-uN + ON) * eN._x + (3 * uN - 2 * ON) * tN._x, VN._y = 6 * (uN - ON) * NN._y + (3 * uN - 4 * ON + 1) * nN._y + 6 * (-uN + ON) * eN._y + (3 * uN - 2 * ON) * tN._y, VN._z = 6 * (uN - ON) * NN._z + (3 * uN - 4 * ON + 1) * nN._z + 6 * (-uN + ON) * eN._z + (3 * uN - 2 * ON) * tN._z, VN._w = 6 * (uN - ON) * NN._w + (3 * uN - 4 * ON + 1) * nN._w + 6 * (-uN + ON) * eN._w + (3 * uN - 2 * ON) * tN._w, VN._isDirty = !0, VN
      }
      static Normalize(NN) {
        const nN = BN.Zero();
        return BN.NormalizeToRef(NN, nN), nN
      }
      static NormalizeToRef(NN, nN) {
        return NN.normalizeToRef(nN), nN
      }
      static Clamp(NN, nN, eN) {
        const tN = new BN;
        return BN.ClampToRef(NN, nN, eN, tN), tN
      }
      static ClampToRef(NN, nN, eN, tN) {
        return tN.RtN((0, KN.Clamp)(NN.x, nN.x, eN.x), (0, KN.Clamp)(NN.y, nN.y, eN.y), (0, KN.Clamp)(NN.z, nN.z, eN.z), (0, KN.Clamp)(NN.w, nN.w, eN.w))
      }
      static Random() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new BN((0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN))
      }
      static RandomToRef() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).RtN((0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN), (0, KN.RandomRange)(NN, nN))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(NN, nN) {
        return Math.sqrt(BN.DistanceSquared(NN, nN))
      }
      static DistanceSquared(NN, nN) {
        const eN = NN.x - nN.x,
          tN = NN.y - nN.y,
          ON = NN.z - nN.z,
          VN = NN.w - nN.w;
        return eN * eN + tN * tN + ON * ON + VN * VN
      }
      static Center(NN, nN) {
        return BN.CenterToRef(NN, nN, BN.Zero())
      }
      static CenterToRef(NN, nN, eN) {
        return eN.RtN((NN.x + nN.x) / 2, (NN.y + nN.y) / 2, (NN.z + nN.z) / 2, (NN.w + nN.w) / 2)
      }
    }
    BN._V8PerformanceHack = new BN(.5, .5, .5, .5);
    class jN {
      static get Use64Bits() {
        return VN.e.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = HN.k._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = NN, this._isIdentity3x2 = NN || eN, this._isIdentityDirty = !this._isIdentity && nN, this._isIdentity3x2Dirty = !this._isIdentity3x2 && tN
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, VN.e.MatrixTrackPrecisionChange && VN.e.MatrixTrackedMatrices.push(this), this._m = new VN.e.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const NN = this._m;
          this._isIdentity = 1 === NN[0] && 0 === NN[1] && 0 === NN[2] && 0 === NN[3] && 0 === NN[4] && 1 === NN[5] && 0 === NN[6] && 0 === NN[7] && 0 === NN[8] && 0 === NN[9] && 1 === NN[10] && 0 === NN[11] && 0 === NN[12] && 0 === NN[13] && 0 === NN[14] && 1 === NN[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const NN = this._m,
          nN = NN[0],
          eN = NN[1],
          tN = NN[2],
          ON = NN[3],
          VN = NN[4],
          uN = NN[5],
          KN = NN[6],
          HN = NN[7],
          FN = NN[8],
          fN = NN[9],
          rN = NN[10],
          dN = NN[11],
          LN = NN[12],
          BN = NN[13],
          jN = NN[14],
          TN = NN[15],
          hN = rN * TN - jN * dN,
          RN = fN * TN - BN * dN,
          XN = fN * jN - BN * rN,
          YN = FN * TN - LN * dN,
          gN = FN * jN - rN * LN,
          JN = FN * BN - LN * fN;
        return nN * +(uN * hN - KN * RN + HN * XN) + eN * -(VN * hN - KN * YN + HN * gN) + tN * +(VN * RN - uN * YN + HN * JN) + ON * -(VN * XN - uN * gN + KN * JN)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!NN) return this._m;
        const eN = this._m;
        for (let tN = 0; tN < 16; tN++) NN[nN + tN] = eN[tN];
        return this
      }
      muN() {
        return this._m
      }
      Br(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return jN.FromArrayToRef(NN, nN, this)
      }
      RtN() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return jN.FromArrayToRef(nN, 0, this)
      }
      set() {
        const NN = this._m;
        for (let nN = 0; nN < 16; nN++) NN[nN] = nN < 0 || arguments.length <= nN ? void 0 : arguments[nN];
        return this.markAsUpdated(), this
      }
      QeN(NN) {
        const nN = this._m;
        for (let eN = 0; eN < 16; eN++) nN[eN] = NN;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return jN.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(NN) {
        const nN = new jN;
        return this.addToRef(NN, nN), nN
      }
      addToRef(NN, nN) {
        const eN = this._m,
          tN = nN._m,
          ON = NN.m;
        for (let VN = 0; VN < 16; VN++) tN[VN] = eN[VN] + ON[VN];
        return nN.markAsUpdated(), nN
      }
      addToSelf(NN) {
        const nN = this._m,
          eN = NN.m;
        return nN[0] += eN[0], nN[1] += eN[1], nN[2] += eN[2], nN[3] += eN[3], nN[4] += eN[4], nN[5] += eN[5], nN[6] += eN[6], nN[7] += eN[7], nN[8] += eN[8], nN[9] += eN[9], nN[10] += eN[10], nN[11] += eN[11], nN[12] += eN[12], nN[13] += eN[13], nN[14] += eN[14], nN[15] += eN[15], this.markAsUpdated(), this
      }
      addInPlace(NN) {
        const nN = this._m,
          eN = NN.m;
        for (let tN = 0; tN < 16; tN++) nN[tN] += eN[tN];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const NN = this._m;
        for (let nN = 0; nN < 16; nN++) NN[nN] += nN < 0 || arguments.length <= nN ? void 0 : arguments[nN];
        return this.markAsUpdated(), this
      }
      subtract(NN) {
        const nN = this._m,
          eN = NN.m;
        for (let tN = 0; tN < 16; tN++) nN[tN] -= eN[tN];
        return this.markAsUpdated(), this
      }
      subtractToRef(NN, nN) {
        const eN = this._m,
          tN = NN.m,
          ON = nN._m;
        for (let VN = 0; VN < 16; VN++) ON[VN] = eN[VN] - tN[VN];
        return nN.markAsUpdated(), nN
      }
      IFN(NN) {
        const nN = this._m,
          eN = NN.m;
        for (let tN = 0; tN < 16; tN++) nN[tN] -= eN[tN];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return this.subtractFromFloatsToRef(...nN, new jN)
      }
      subtractFromFloatsToRef() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        const tN = nN.pop(),
          ON = this._m,
          VN = tN._m,
          uN = nN;
        for (let KN = 0; KN < 16; KN++) VN[KN] = ON[KN] - uN[KN];
        return tN.markAsUpdated(), tN
      }
      invertToRef(NN) {
        return !0 === this._isIdentity ? (jN.IdentityToRef(NN), NN) : ((0, HN.f)(this, NN.muN()) ? NN.markAsUpdated() : NN.bS(this), NN)
      }
      addAtIndex(NN, nN) {
        return this._m[NN] += nN, this.markAsUpdated(), this
      }
      multiplyAtIndex(NN, nN) {
        return this._m[NN] *= nN, this.markAsUpdated(), this
      }
      setTranslationFromFloats(NN, nN, eN) {
        return this._m[12] = NN, this._m[13] = nN, this._m[14] = eN, this.markAsUpdated(), this
      }
      addTranslationFromFloats(NN, nN, eN) {
        return this._m[12] += NN, this._m[13] += nN, this._m[14] += eN, this.markAsUpdated(), this
      }
      setTranslation(NN) {
        return this.setTranslationFromFloats(NN._x, NN._y, NN._z)
      }
      getTranslation() {
        return new dN(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(NN) {
        return NN.x = this._m[12], NN.y = this._m[13], NN.z = this._m[14], NN
      }
      removeRotationAndScaling() {
        const NN = this.m;
        return jN.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, NN[12], NN[13], NN[14], NN[15], this), this._updateIdentityStatus(0 === NN[12] && 0 === NN[13] && 0 === NN[14] && 1 === NN[15]), this
      }
      bS(NN) {
        NN.copyToArray(this._m);
        const nN = NN;
        return this.updateFlag = nN.updateFlag, this._updateIdentityStatus(nN._isIdentity, nN._isIdentityDirty, nN._isIdentity3x2, nN._isIdentity3x2Dirty), this
      }
      copyToArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, HN.e)(this, NN, nN), this
      }
      multiply(NN) {
        const nN = new jN;
        return this.multiplyToRef(NN, nN), nN
      }
      multiplyInPlace(NN) {
        const nN = this._m,
          eN = NN.m;
        for (let tN = 0; tN < 16; tN++) nN[tN] *= eN[tN];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const NN = this._m;
        for (let nN = 0; nN < 16; nN++) NN[nN] *= nN < 0 || arguments.length <= nN ? void 0 : arguments[nN];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        const tN = nN.pop(),
          ON = this._m,
          VN = tN._m,
          uN = nN;
        for (let KN = 0; KN < 16; KN++) VN[KN] = ON[KN] * uN[KN];
        return tN.markAsUpdated(), tN
      }
      multiplyToRef(NN, nN) {
        return this._isIdentity ? (nN.bS(NN), nN) : NN._isIdentity ? (nN.bS(this), nN) : (this.multiplyToArray(NN, nN._m, 0), nN.markAsUpdated(), nN)
      }
      multiplyToArray(NN, nN, eN) {
        return (0, HN.o)(this, NN, nN, eN), this
      }
      divide(NN) {
        return this.divideToRef(NN, new jN)
      }
      divideToRef(NN, nN) {
        const eN = this._m,
          tN = NN.m,
          ON = nN._m;
        for (let VN = 0; VN < 16; VN++) ON[VN] = eN[VN] / tN[VN];
        return nN.markAsUpdated(), nN
      }
      divideInPlace(NN) {
        const nN = this._m,
          eN = NN.m;
        for (let tN = 0; tN < 16; tN++) nN[tN] /= eN[tN];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(NN) {
        const nN = this._m,
          eN = NN.m;
        for (let tN = 0; tN < 16; tN++) nN[tN] = Math.min(nN[tN], eN[tN]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const NN = this._m;
        for (let nN = 0; nN < 16; nN++) NN[nN] = Math.min(NN[nN], nN < 0 || arguments.length <= nN ? void 0 : arguments[nN]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(NN) {
        const nN = this._m,
          eN = NN.m;
        for (let tN = 0; tN < 16; tN++) nN[tN] = Math.max(nN[tN], eN[tN]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const NN = this._m;
        for (let nN = 0; nN < 16; nN++) NN[nN] = Math.max(NN[nN], nN < 0 || arguments.length <= nN ? void 0 : arguments[nN]);
        return this.markAsUpdated(), this
      }
      TT() {
        return this.negateToRef(new jN)
      }
      negateInPlace() {
        const NN = this._m;
        for (let nN = 0; nN < 16; nN++) NN[nN] = -NN[nN];
        return this.markAsUpdated(), this
      }
      negateToRef(NN) {
        const nN = this._m,
          eN = NN._m;
        for (let tN = 0; tN < 16; tN++) eN[tN] = -nN[tN];
        return NN.markAsUpdated(), NN
      }
      equals(NN) {
        const nN = NN;
        if (!nN) return !1;
        if ((this._isIdentity || nN._isIdentity) && !this._isIdentityDirty && !nN._isIdentityDirty) return this._isIdentity && nN._isIdentity;
        const eN = this.m,
          tN = nN.m;
        return eN[0] === tN[0] && eN[1] === tN[1] && eN[2] === tN[2] && eN[3] === tN[3] && eN[4] === tN[4] && eN[5] === tN[5] && eN[6] === tN[6] && eN[7] === tN[7] && eN[8] === tN[8] && eN[9] === tN[9] && eN[10] === tN[10] && eN[11] === tN[11] && eN[12] === tN[12] && eN[13] === tN[13] && eN[14] === tN[14] && eN[15] === tN[15]
      }
      equalsWithEpsilon(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = this._m,
          tN = NN.m;
        for (let ON = 0; ON < 16; ON++)
          if (!(0, KN.WithinEpsilon)(eN[ON], tN[ON], nN)) return !1;
        return !0
      }
      RfN() {
        const NN = this._m;
        for (let nN = 0; nN < 16; nN++)
          if (NN[nN] != (nN < 0 || arguments.length <= nN ? void 0 : arguments[nN])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new jN)
      }
      floorToRef(NN) {
        const nN = this._m,
          eN = NN._m;
        for (let tN = 0; tN < 16; tN++) eN[tN] = Math.floor(nN[tN]);
        return NN.markAsUpdated(), NN
      }
      fract() {
        return this.fractToRef(new jN)
      }
      fractToRef(NN) {
        const nN = this._m,
          eN = NN._m;
        for (let tN = 0; tN < 16; tN++) eN[tN] = nN[tN] - Math.floor(nN[tN]);
        return NN.markAsUpdated(), NN
      }
      clone() {
        const NN = new jN;
        return NN.bS(this), NN
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let NN = fN(this._m[0]);
        for (let nN = 1; nN < 16; nN++) NN = 397 * NN ^ fN(this._m[nN]);
        return NN
      }
      decomposeToTransformNode(NN) {
        return NN.rotationQuaternion = NN.rotationQuaternion || new BN, this.decompose(NN.pr, NN.rotationQuaternion, NN.position)
      }
      decompose(NN, nN, eN, tN) {
        let ON = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return eN && eN.QeN(0), NN && NN.QeN(1), nN && nN.RtN(0, 0, 0, 1), !0;
        const VN = this._m;
        if (eN && eN.RtN(VN[12], VN[13], VN[14]), (NN = NN || TN.AB[0]).x = Math.sqrt(VN[0] * VN[0] + VN[1] * VN[1] + VN[2] * VN[2]), NN.y = Math.sqrt(VN[4] * VN[4] + VN[5] * VN[5] + VN[6] * VN[6]), NN.z = Math.sqrt(VN[8] * VN[8] + VN[9] * VN[9] + VN[10] * VN[10]), tN) {
          const nN = (ON ? tN.absoluteScaling.x : tN.pr.x) < 0 ? -1 : 1,
            eN = (ON ? tN.absoluteScaling.y : tN.pr.y) < 0 ? -1 : 1,
            VN = (ON ? tN.absoluteScaling.z : tN.pr.z) < 0 ? -1 : 1;
          NN.x *= nN, NN.y *= eN, NN.z *= VN
        } else this.determinant() <= 0 && (NN.y *= -1);
        if (0 === NN._x || 0 === NN._y || 0 === NN._z) return nN && nN.RtN(0, 0, 0, 1), !1;
        if (nN) {
          const eN = 1 / NN._x,
            tN = 1 / NN._y,
            ON = 1 / NN._z;
          jN.FromValuesToRef(VN[0] * eN, VN[1] * eN, VN[2] * eN, 0, VN[4] * tN, VN[5] * tN, VN[6] * tN, 0, VN[8] * ON, VN[9] * ON, VN[10] * ON, 0, 0, 0, 0, 1, TN.Matrix[0]), BN.FromRotationMatrixToRef(TN.Matrix[0], nN)
        }
        return !0
      }
      getRow(NN) {
        if (NN < 0 || NN > 3) return null;
        const nN = 4 * NN;
        return new LN(this._m[nN + 0], this._m[nN + 1], this._m[nN + 2], this._m[nN + 3])
      }
      getRowToRef(NN, nN) {
        if (NN >= 0 && NN <= 3) {
          const eN = 4 * NN;
          nN.x = this._m[eN + 0], nN.y = this._m[eN + 1], nN.z = this._m[eN + 2], nN.w = this._m[eN + 3]
        }
        return nN
      }
      setRow(NN, nN) {
        return this.setRowFromFloats(NN, nN.x, nN.y, nN.z, nN.w)
      }
      transpose() {
        const NN = new jN;
        return jN.TransposeToRef(this, NN), NN
      }
      transposeToRef(NN) {
        return jN.TransposeToRef(this, NN), NN
      }
      setRowFromFloats(NN, nN, eN, tN, ON) {
        if (NN < 0 || NN > 3) return this;
        const VN = 4 * NN;
        return this._m[VN + 0] = nN, this._m[VN + 1] = eN, this._m[VN + 2] = tN, this._m[VN + 3] = ON, this.markAsUpdated(), this
      }
      scale(NN) {
        const nN = new jN;
        return this.scaleToRef(NN, nN), nN
      }
      scaleToRef(NN, nN) {
        for (let eN = 0; eN < 16; eN++) nN._m[eN] = this._m[eN] * NN;
        return nN.markAsUpdated(), nN
      }
      scaleAndAddToRef(NN, nN) {
        for (let eN = 0; eN < 16; eN++) nN._m[eN] += this._m[eN] * NN;
        return nN.markAsUpdated(), nN
      }
      scaleInPlace(NN) {
        const nN = this._m;
        for (let eN = 0; eN < 16; eN++) nN[eN] *= NN;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(NN) {
        const nN = TN.Matrix[0];
        this.invertToRef(nN), nN.transposeToRef(NN);
        const eN = NN._m;
        return jN.FromValuesToRef(eN[0], eN[1], eN[2], 0, eN[4], eN[5], eN[6], 0, eN[8], eN[9], eN[10], 0, 0, 0, 0, 1, NN), NN
      }
      getRotationMatrix() {
        const NN = new jN;
        return this.getRotationMatrixToRef(NN), NN
      }
      getRotationMatrixToRef(NN) {
        const nN = TN.AB[0];
        if (!this.decompose(nN)) return jN.IdentityToRef(NN), NN;
        const eN = this._m,
          tN = 1 / nN._x,
          ON = 1 / nN._y,
          VN = 1 / nN._z;
        return jN.FromValuesToRef(eN[0] * tN, eN[1] * tN, eN[2] * tN, 0, eN[4] * ON, eN[5] * ON, eN[6] * ON, 0, eN[8] * VN, eN[9] * VN, eN[10] * VN, 0, 0, 0, 0, 1, NN), NN
      }
      toggleModelMatrixHandInPlace() {
        const NN = this._m;
        return NN[2] *= -1, NN[6] *= -1, NN[8] *= -1, NN[9] *= -1, NN[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const NN = this._m;
        return NN[8] *= -1, NN[9] *= -1, NN[10] *= -1, NN[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(RN, this), this
      }
      static FromArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = new jN;
        return jN.FromArrayToRef(NN, nN, eN), eN
      }
      static FromArrayToRef(NN, nN, eN) {
        for (let tN = 0; tN < 16; tN++) eN._m[tN] = NN[tN + nN];
        return eN.markAsUpdated(), eN
      }
      static FromFloat32ArrayToRefScaled(NN, nN, eN, tN) {
        return tN._m[0] = NN[0 + nN] * eN, tN._m[1] = NN[1 + nN] * eN, tN._m[2] = NN[2 + nN] * eN, tN._m[3] = NN[3 + nN] * eN, tN._m[4] = NN[4 + nN] * eN, tN._m[5] = NN[5 + nN] * eN, tN._m[6] = NN[6 + nN] * eN, tN._m[7] = NN[7 + nN] * eN, tN._m[8] = NN[8 + nN] * eN, tN._m[9] = NN[9 + nN] * eN, tN._m[10] = NN[10 + nN] * eN, tN._m[11] = NN[11 + nN] * eN, tN._m[12] = NN[12 + nN] * eN, tN._m[13] = NN[13 + nN] * eN, tN._m[14] = NN[14 + nN] * eN, tN._m[15] = NN[15 + nN] * eN, tN.markAsUpdated(), tN
      }
      static get IdentityReadOnly() {
        return jN._IdentityReadOnly
      }
      static FromValuesToRef(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN) {
        const hN = TN._m;
        hN[0] = NN, hN[1] = nN, hN[2] = eN, hN[3] = tN, hN[4] = ON, hN[5] = VN, hN[6] = uN, hN[7] = KN, hN[8] = HN, hN[9] = FN, hN[10] = fN, hN[11] = rN, hN[12] = dN, hN[13] = LN, hN[14] = BN, hN[15] = jN, TN.markAsUpdated()
      }
      static FromValues(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, TN) {
        const hN = new jN,
          RN = hN._m;
        return RN[0] = NN, RN[1] = nN, RN[2] = eN, RN[3] = tN, RN[4] = ON, RN[5] = VN, RN[6] = uN, RN[7] = KN, RN[8] = HN, RN[9] = FN, RN[10] = fN, RN[11] = rN, RN[12] = dN, RN[13] = LN, RN[14] = BN, RN[15] = TN, hN.markAsUpdated(), hN
      }
      static Compose(NN, nN, eN) {
        const tN = new jN;
        return jN.ComposeToRef(NN, nN, eN, tN), tN
      }
      static ComposeToRef(NN, nN, eN, tN) {
        const ON = tN._m,
          VN = nN._x,
          uN = nN._y,
          KN = nN._z,
          HN = nN._w,
          FN = VN + VN,
          fN = uN + uN,
          rN = KN + KN,
          dN = VN * FN,
          LN = VN * fN,
          BN = VN * rN,
          jN = uN * fN,
          TN = uN * rN,
          hN = KN * rN,
          RN = HN * FN,
          XN = HN * fN,
          YN = HN * rN,
          gN = NN._x,
          JN = NN._y,
          iN = NN._z;
        return ON[0] = (1 - (jN + hN)) * gN, ON[1] = (LN + YN) * gN, ON[2] = (BN - XN) * gN, ON[3] = 0, ON[4] = (LN - YN) * JN, ON[5] = (1 - (dN + hN)) * JN, ON[6] = (TN + RN) * JN, ON[7] = 0, ON[8] = (BN + XN) * iN, ON[9] = (TN - RN) * iN, ON[10] = (1 - (dN + jN)) * iN, ON[11] = 0, ON[12] = eN._x, ON[13] = eN._y, ON[14] = eN._z, ON[15] = 1, tN.markAsUpdated(), tN
      }
      static Identity() {
        const NN = jN.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return NN._updateIdentityStatus(!0), NN
      }
      static IdentityToRef(NN) {
        return jN.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, NN), NN._updateIdentityStatus(!0), NN
      }
      static Zero() {
        const NN = jN.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return NN._updateIdentityStatus(!1), NN
      }
      static RotationX(NN) {
        const nN = new jN;
        return jN.RotationXToRef(NN, nN), nN
      }
      static Invert(NN) {
        const nN = new jN;
        return NN.invertToRef(nN), nN
      }
      static RotationXToRef(NN, nN) {
        const eN = Math.sin(NN),
          tN = Math.cos(NN);
        return jN.FromValuesToRef(1, 0, 0, 0, 0, tN, eN, 0, 0, -eN, tN, 0, 0, 0, 0, 1, nN), nN._updateIdentityStatus(1 === tN && 0 === eN), nN
      }
      static RotationY(NN) {
        const nN = new jN;
        return jN.RotationYToRef(NN, nN), nN
      }
      static RotationYToRef(NN, nN) {
        const eN = Math.sin(NN),
          tN = Math.cos(NN);
        return jN.FromValuesToRef(tN, 0, -eN, 0, 0, 1, 0, 0, eN, 0, tN, 0, 0, 0, 0, 1, nN), nN._updateIdentityStatus(1 === tN && 0 === eN), nN
      }
      static RotationZ(NN) {
        const nN = new jN;
        return jN.RotationZToRef(NN, nN), nN
      }
      static RotationZToRef(NN, nN) {
        const eN = Math.sin(NN),
          tN = Math.cos(NN);
        return jN.FromValuesToRef(tN, eN, 0, 0, -eN, tN, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, nN), nN._updateIdentityStatus(1 === tN && 0 === eN), nN
      }
      static RotationAxis(NN, nN) {
        const eN = new jN;
        return jN.RotationAxisToRef(NN, nN, eN), eN
      }
      static RotationAxisToRef(NN, nN, eN) {
        const tN = Math.sin(-nN),
          ON = Math.cos(-nN),
          VN = 1 - ON;
        NN = NN.normalizeToRef(TN.AB[0]);
        const uN = eN._m;
        return uN[0] = NN._x * NN._x * VN + ON, uN[1] = NN._x * NN._y * VN - NN._z * tN, uN[2] = NN._x * NN._z * VN + NN._y * tN, uN[3] = 0, uN[4] = NN._y * NN._x * VN + NN._z * tN, uN[5] = NN._y * NN._y * VN + ON, uN[6] = NN._y * NN._z * VN - NN._x * tN, uN[7] = 0, uN[8] = NN._z * NN._x * VN - NN._y * tN, uN[9] = NN._z * NN._y * VN + NN._x * tN, uN[10] = NN._z * NN._z * VN + ON, uN[11] = 0, uN[12] = 0, uN[13] = 0, uN[14] = 0, uN[15] = 1, eN.markAsUpdated(), eN
      }
      static RotationAlignToRef(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const VN = dN.Dot(nN, NN),
          uN = eN._m;
        if (VN < -1 + tN.e) uN[0] = -1, uN[1] = 0, uN[2] = 0, uN[3] = 0, uN[4] = 0, uN[5] = ON ? 1 : -1, uN[6] = 0, uN[7] = 0, uN[8] = 0, uN[9] = 0, uN[10] = ON ? -1 : 1, uN[11] = 0;
        else {
          const eN = dN.Cross(nN, NN),
            tN = 1 / (1 + VN);
          uN[0] = eN._x * eN._x * tN + VN, uN[1] = eN._y * eN._x * tN - eN._z, uN[2] = eN._z * eN._x * tN + eN._y, uN[3] = 0, uN[4] = eN._x * eN._y * tN + eN._z, uN[5] = eN._y * eN._y * tN + VN, uN[6] = eN._z * eN._y * tN - eN._x, uN[7] = 0, uN[8] = eN._x * eN._z * tN - eN._y, uN[9] = eN._y * eN._z * tN + eN._x, uN[10] = eN._z * eN._z * tN + VN, uN[11] = 0
        }
        return uN[12] = 0, uN[13] = 0, uN[14] = 0, uN[15] = 1, eN.markAsUpdated(), eN
      }
      static RotationYawPitchRoll(NN, nN, eN) {
        const tN = new jN;
        return jN.RotationYawPitchRollToRef(NN, nN, eN, tN), tN
      }
      static RotationYawPitchRollToRef(NN, nN, eN, tN) {
        return BN.RotationYawPitchRollToRef(NN, nN, eN, TN.Quaternion[0]), TN.Quaternion[0].toRotationMatrix(tN), tN
      }
      static Scaling(NN, nN, eN) {
        const tN = new jN;
        return jN.ScalingToRef(NN, nN, eN, tN), tN
      }
      static ScalingToRef(NN, nN, eN, tN) {
        return jN.FromValuesToRef(NN, 0, 0, 0, 0, nN, 0, 0, 0, 0, eN, 0, 0, 0, 0, 1, tN), tN._updateIdentityStatus(1 === NN && 1 === nN && 1 === eN), tN
      }
      static Translation(NN, nN, eN) {
        const tN = new jN;
        return jN.TranslationToRef(NN, nN, eN, tN), tN
      }
      static TranslationToRef(NN, nN, eN, tN) {
        return jN.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, NN, nN, eN, 1, tN), tN._updateIdentityStatus(0 === NN && 0 === nN && 0 === eN), tN
      }
      static Lerp(NN, nN, eN) {
        const tN = new jN;
        return jN.LerpToRef(NN, nN, eN, tN), tN
      }
      static LerpToRef(NN, nN, eN, tN) {
        const ON = tN._m,
          VN = NN.m,
          uN = nN.m;
        for (let KN = 0; KN < 16; KN++) ON[KN] = VN[KN] * (1 - eN) + uN[KN] * eN;
        return tN.markAsUpdated(), tN
      }
      static DecomposeLerp(NN, nN, eN) {
        const tN = new jN;
        return jN.DecomposeLerpToRef(NN, nN, eN, tN), tN
      }
      static DecomposeLerpToRef(NN, nN, eN, tN) {
        const ON = TN.AB[0],
          VN = TN.Quaternion[0],
          uN = TN.AB[1];
        NN.decompose(ON, VN, uN);
        const KN = TN.AB[2],
          HN = TN.Quaternion[1],
          FN = TN.AB[3];
        nN.decompose(KN, HN, FN);
        const fN = TN.AB[4];
        dN.LerpToRef(ON, KN, eN, fN);
        const rN = TN.Quaternion[2];
        BN.SlerpToRef(VN, HN, eN, rN);
        const LN = TN.AB[5];
        return dN.LerpToRef(uN, FN, eN, LN), jN.ComposeToRef(fN, rN, LN, tN), tN
      }
      static LookAtLH(NN, nN, eN) {
        const tN = new jN;
        return jN.LookAtLHToRef(NN, nN, eN, tN), tN
      }
      static LookAtLHToRef(NN, nN, eN, tN) {
        const ON = TN.AB[0],
          VN = TN.AB[1],
          uN = TN.AB[2];
        nN.subtractToRef(NN, uN), uN.normalize(), dN.CrossToRef(eN, uN, ON);
        const KN = ON.lengthSquared();
        0 === KN ? ON.x = 1 : ON.normalizeFromLength(Math.sqrt(KN)), dN.CrossToRef(uN, ON, VN), VN.normalize();
        const HN = -dN.Dot(ON, NN),
          FN = -dN.Dot(VN, NN),
          fN = -dN.Dot(uN, NN);
        return jN.FromValuesToRef(ON._x, VN._x, uN._x, 0, ON._y, VN._y, uN._y, 0, ON._z, VN._z, uN._z, 0, HN, FN, fN, 1, tN), tN
      }
      static LookAtRH(NN, nN, eN) {
        const tN = new jN;
        return jN.LookAtRHToRef(NN, nN, eN, tN), tN
      }
      static LookAtRHToRef(NN, nN, eN, tN) {
        const ON = TN.AB[0],
          VN = TN.AB[1],
          uN = TN.AB[2];
        NN.subtractToRef(nN, uN), uN.normalize(), dN.CrossToRef(eN, uN, ON);
        const KN = ON.lengthSquared();
        0 === KN ? ON.x = 1 : ON.normalizeFromLength(Math.sqrt(KN)), dN.CrossToRef(uN, ON, VN), VN.normalize();
        const HN = -dN.Dot(ON, NN),
          FN = -dN.Dot(VN, NN),
          fN = -dN.Dot(uN, NN);
        return jN.FromValuesToRef(ON._x, VN._x, uN._x, 0, ON._y, VN._y, uN._y, 0, ON._z, VN._z, uN._z, 0, HN, FN, fN, 1, tN), tN
      }
      static LookDirectionLH(NN, nN) {
        const eN = new jN;
        return jN.LookDirectionLHToRef(NN, nN, eN), eN
      }
      static LookDirectionLHToRef(NN, nN, eN) {
        const tN = TN.AB[0];
        tN.bS(NN), tN.scaleInPlace(-1);
        const ON = TN.AB[1];
        return dN.CrossToRef(nN, tN, ON), jN.FromValuesToRef(ON._x, ON._y, ON._z, 0, nN._x, nN._y, nN._z, 0, tN._x, tN._y, tN._z, 0, 0, 0, 0, 1, eN), eN
      }
      static LookDirectionRH(NN, nN) {
        const eN = new jN;
        return jN.LookDirectionRHToRef(NN, nN, eN), eN
      }
      static LookDirectionRHToRef(NN, nN, eN) {
        const tN = TN.AB[2];
        return dN.CrossToRef(nN, NN, tN), jN.FromValuesToRef(tN._x, tN._y, tN._z, 0, nN._x, nN._y, nN._z, 0, NN._x, NN._y, NN._z, 0, 0, 0, 0, 1, eN), eN
      }
      static OrthoLH(NN, nN, eN, tN, ON) {
        const VN = new jN;
        return jN.OrthoLHToRef(NN, nN, eN, tN, VN, ON), VN
      }
      static OrthoLHToRef(NN, nN, eN, tN, ON, VN) {
        const uN = 2 / NN,
          KN = 2 / nN,
          HN = 2 / (tN - eN),
          FN = -(tN + eN) / (tN - eN);
        return jN.FromValuesToRef(uN, 0, 0, 0, 0, KN, 0, 0, 0, 0, HN, 0, 0, 0, FN, 1, ON), VN && ON.multiplyToRef(RN, ON), ON._updateIdentityStatus(1 === uN && 1 === KN && 1 === HN && 0 === FN), ON
      }
      static OrthoOffCenterLH(NN, nN, eN, tN, ON, VN, uN) {
        const KN = new jN;
        return jN.OrthoOffCenterLHToRef(NN, nN, eN, tN, ON, VN, KN, uN), KN
      }
      static OrthoOffCenterLHToRef(NN, nN, eN, tN, ON, VN, uN, KN) {
        const HN = 2 / (nN - NN),
          FN = 2 / (tN - eN),
          fN = 2 / (VN - ON),
          rN = -(VN + ON) / (VN - ON),
          dN = (NN + nN) / (NN - nN),
          LN = (tN + eN) / (eN - tN);
        return jN.FromValuesToRef(HN, 0, 0, 0, 0, FN, 0, 0, 0, 0, fN, 0, dN, LN, rN, 1, uN), KN && uN.multiplyToRef(RN, uN), uN.markAsUpdated(), uN
      }
      static ObliqueOffCenterLHToRef(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
        const rN = -uN * Math.cos(KN),
          dN = -uN * Math.sin(KN);
        return jN.TranslationToRef(0, 0, -HN, TN.Matrix[1]), jN.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, rN, dN, 1, 0, 0, 0, 0, 1, TN.Matrix[0]), TN.Matrix[1].multiplyToRef(TN.Matrix[0], TN.Matrix[0]), jN.TranslationToRef(0, 0, HN, TN.Matrix[1]), TN.Matrix[0].multiplyToRef(TN.Matrix[1], TN.Matrix[0]), jN.OrthoOffCenterLHToRef(NN, nN, eN, tN, ON, VN, FN, fN), TN.Matrix[0].multiplyToRef(FN, FN), FN
      }
      static OrthoOffCenterRH(NN, nN, eN, tN, ON, VN, uN) {
        const KN = new jN;
        return jN.OrthoOffCenterRHToRef(NN, nN, eN, tN, ON, VN, KN, uN), KN
      }
      static OrthoOffCenterRHToRef(NN, nN, eN, tN, ON, VN, uN, KN) {
        return jN.OrthoOffCenterLHToRef(NN, nN, eN, tN, ON, VN, uN, KN), uN._m[10] *= -1, uN
      }
      static ObliqueOffCenterRHToRef(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
        const rN = uN * Math.cos(KN),
          dN = uN * Math.sin(KN);
        return jN.TranslationToRef(0, 0, HN, TN.Matrix[1]), jN.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, rN, dN, 1, 0, 0, 0, 0, 1, TN.Matrix[0]), TN.Matrix[1].multiplyToRef(TN.Matrix[0], TN.Matrix[0]), jN.TranslationToRef(0, 0, -HN, TN.Matrix[1]), TN.Matrix[0].multiplyToRef(TN.Matrix[1], TN.Matrix[0]), jN.OrthoOffCenterRHToRef(NN, nN, eN, tN, ON, VN, FN, fN), TN.Matrix[0].multiplyToRef(FN, FN), FN
      }
      static PerspectiveLH(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const uN = new jN,
          KN = 2 * eN / NN,
          HN = 2 * eN / nN,
          FN = (tN + eN) / (tN - eN),
          fN = -2 * tN * eN / (tN - eN),
          rN = Math.tan(VN);
        return jN.FromValuesToRef(KN, 0, 0, 0, 0, HN, 0, rN, 0, 0, FN, 1, 0, 0, fN, 0, uN), ON && uN.multiplyToRef(RN, uN), uN._updateIdentityStatus(!1), uN
      }
      static PerspectiveFovLH(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const KN = new jN;
        return jN.PerspectiveFovLHToRef(NN, nN, eN, tN, KN, !0, ON, VN, uN), KN
      }
      static PerspectiveFovLHToRef(NN, nN, eN, tN, ON) {
        let VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uN = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          HN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const FN = eN,
          fN = tN,
          rN = 1 / Math.tan(.5 * NN),
          dN = VN ? rN / nN : rN,
          LN = VN ? rN : rN * nN,
          BN = HN && 0 === FN ? -1 : 0 !== fN ? (fN + FN) / (fN - FN) : 1,
          TN = HN && 0 === FN ? 2 * fN : 0 !== fN ? -2 * fN * FN / (fN - FN) : -2 * FN,
          hN = Math.tan(KN);
        return jN.FromValuesToRef(dN, 0, 0, 0, 0, LN, 0, hN, 0, 0, BN, 1, 0, 0, TN, 0, ON), uN && ON.multiplyToRef(RN, ON), ON._updateIdentityStatus(!1), ON
      }
      static PerspectiveFovReverseLHToRef(NN, nN, eN, tN, ON) {
        let VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uN = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const HN = 1 / Math.tan(.5 * NN),
          FN = VN ? HN / nN : HN,
          fN = VN ? HN : HN * nN,
          rN = Math.tan(KN);
        return jN.FromValuesToRef(FN, 0, 0, 0, 0, fN, 0, rN, 0, 0, -eN, 1, 0, 0, 1, 0, ON), uN && ON.multiplyToRef(RN, ON), ON._updateIdentityStatus(!1), ON
      }
      static PerspectiveFovRH(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const KN = new jN;
        return jN.PerspectiveFovRHToRef(NN, nN, eN, tN, KN, !0, ON, VN, uN), KN
      }
      static PerspectiveFovRHToRef(NN, nN, eN, tN, ON) {
        let VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uN = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          HN = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const FN = eN,
          fN = tN,
          rN = 1 / Math.tan(.5 * NN),
          dN = VN ? rN / nN : rN,
          LN = VN ? rN : rN * nN,
          BN = HN && 0 === FN ? 1 : 0 !== fN ? -(fN + FN) / (fN - FN) : -1,
          TN = HN && 0 === FN ? 2 * fN : 0 !== fN ? -2 * fN * FN / (fN - FN) : -2 * FN,
          hN = Math.tan(KN);
        return jN.FromValuesToRef(dN, 0, 0, 0, 0, LN, 0, hN, 0, 0, BN, -1, 0, 0, TN, 0, ON), uN && ON.multiplyToRef(RN, ON), ON._updateIdentityStatus(!1), ON
      }
      static PerspectiveFovReverseRHToRef(NN, nN, eN, tN, ON) {
        let VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          uN = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const HN = 1 / Math.tan(.5 * NN),
          FN = VN ? HN / nN : HN,
          fN = VN ? HN : HN * nN,
          rN = Math.tan(KN);
        return jN.FromValuesToRef(FN, 0, 0, 0, 0, fN, 0, rN, 0, 0, -eN, -1, 0, 0, -1, 0, ON), uN && ON.multiplyToRef(RN, ON), ON._updateIdentityStatus(!1), ON
      }
      static GetFinalMatrix(NN, nN, eN, tN, ON, VN) {
        const uN = NN.width,
          KN = NN.height,
          HN = NN.x,
          FN = NN.y,
          fN = jN.FromValues(uN / 2, 0, 0, 0, 0, -KN / 2, 0, 0, 0, 0, VN - ON, 0, HN + uN / 2, KN / 2 + FN, ON, 1),
          rN = new jN;
        return nN.multiplyToRef(eN, rN), rN.multiplyToRef(tN, rN), rN.multiplyToRef(fN, rN)
      }
      static GetAsMatrix2x2(NN) {
        const nN = NN.m,
          eN = [nN[0], nN[1], nN[4], nN[5]];
        return VN.e.MatrixUse64Bits ? eN : new Float32Array(eN)
      }
      static GetAsMatrix3x3(NN) {
        const nN = NN.m,
          eN = [nN[0], nN[1], nN[2], nN[4], nN[5], nN[6], nN[8], nN[9], nN[10]];
        return VN.e.MatrixUse64Bits ? eN : new Float32Array(eN)
      }
      static Transpose(NN) {
        const nN = new jN;
        return jN.TransposeToRef(NN, nN), nN
      }
      static TransposeToRef(NN, nN) {
        const eN = NN.m,
          tN = eN[0],
          ON = eN[4],
          VN = eN[8],
          uN = eN[12],
          KN = eN[1],
          HN = eN[5],
          FN = eN[9],
          fN = eN[13],
          rN = eN[2],
          dN = eN[6],
          LN = eN[10],
          BN = eN[14],
          jN = eN[3],
          TN = eN[7],
          hN = eN[11],
          RN = eN[15],
          XN = nN._m;
        return XN[0] = tN, XN[1] = ON, XN[2] = VN, XN[3] = uN, XN[4] = KN, XN[5] = HN, XN[6] = FN, XN[7] = fN, XN[8] = rN, XN[9] = dN, XN[10] = LN, XN[11] = BN, XN[12] = jN, XN[13] = TN, XN[14] = hN, XN[15] = RN, nN.markAsUpdated(), nN._updateIdentityStatus(NN._isIdentity, NN._isIdentityDirty), nN
      }
      static Reflection(NN) {
        const nN = new jN;
        return jN.ReflectionToRef(NN, nN), nN
      }
      static ReflectionToRef(NN, nN) {
        NN.normalize();
        const eN = NN.normal.x,
          tN = NN.normal.y,
          ON = NN.normal.z,
          VN = -2 * eN,
          uN = -2 * tN,
          KN = -2 * ON;
        return jN.FromValuesToRef(VN * eN + 1, uN * eN, KN * eN, 0, VN * tN, uN * tN + 1, KN * tN, 0, VN * ON, uN * ON, KN * ON + 1, 0, VN * NN.d, uN * NN.d, KN * NN.d, 1, nN), nN
      }
      static FromXYZAxesToRef(NN, nN, eN, tN) {
        return jN.FromValuesToRef(NN._x, NN._y, NN._z, 0, nN._x, nN._y, nN._z, 0, eN._x, eN._y, eN._z, 0, 0, 0, 0, 1, tN), tN
      }
      static FromQuaternionToRef(NN, nN) {
        const eN = NN._x * NN._x,
          tN = NN._y * NN._y,
          ON = NN._z * NN._z,
          VN = NN._x * NN._y,
          uN = NN._z * NN._w,
          KN = NN._z * NN._x,
          HN = NN._y * NN._w,
          FN = NN._y * NN._z,
          fN = NN._x * NN._w;
        return nN._m[0] = 1 - 2 * (tN + ON), nN._m[1] = 2 * (VN + uN), nN._m[2] = 2 * (KN - HN), nN._m[3] = 0, nN._m[4] = 2 * (VN - uN), nN._m[5] = 1 - 2 * (ON + eN), nN._m[6] = 2 * (FN + fN), nN._m[7] = 0, nN._m[8] = 2 * (KN + HN), nN._m[9] = 2 * (FN - fN), nN._m[10] = 1 - 2 * (tN + eN), nN._m[11] = 0, nN._m[12] = 0, nN._m[13] = 0, nN._m[14] = 0, nN._m[15] = 1, nN.markAsUpdated(), nN
      }
    }
    jN._IdentityReadOnly = jN.Identity();
    class TN {}
    TN.AB = (0, ON.i)(11, dN.Zero), TN.Matrix = (0, ON.i)(2, jN.Identity), TN.Quaternion = (0, ON.i)(3, BN.Zero);
    class hN {}
    hN.Vector2 = (0, ON.i)(3, rN.Zero), hN.AB = (0, ON.i)(13, dN.Zero), hN.Vector4 = (0, ON.i)(3, LN.Zero), hN.Quaternion = (0, ON.i)(3, BN.Zero), hN.Matrix = (0, ON.i)(8, jN.Identity);
    const RN = jN.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let XN = !1;

    function YN() {
      XN || (XN = !0, Object.defineProperties(rN.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(dN.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(LN.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(BN.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(jN.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, FN.e)("BABYLON.Vector2", rN), (0, FN.e)("BABYLON.Vector3", dN), (0, FN.e)("BABYLON.Vector4", LN), (0, FN.e)("BABYLON.Matrix", jN))
    }
  },
  41280: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    const tN = "undefined" !== typeof WeakRef;
    class ON {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(NN, nN, eN, tN)
      }
      initialize(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = NN, this.skipNextObservers = nN, this.target = eN, this.currentTarget = tN, this
      }
    }
    class VN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = NN, this.mask = nN, this.scope = eN, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(NN)
      }
    }
    class uN {
      static FromPromise(NN, nN) {
        const eN = new uN;
        return NN.then((NN => {
          eN.notifyObservers(NN)
        })).catch((NN => {
          if (!nN) throw NN;
          nN.notifyObservers(NN)
        })), eN
      }
      get observers() {
        return this._observers
      }
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = nN, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new ON(0), NN && (this._onObserverAdded = NN)
      }
      add(NN) {
        let nN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!NN) return null;
        const ON = new VN(NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        ON.unregisterOnNextCall = eN, nN ? this._observers.unshift(ON) : this._observers.push(ON), this._onObserverAdded && this._onObserverAdded(ON), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(ON, this._lastNotifiedValue);
        const uN = tN ? new WeakRef(this) : {
          deref: () => this
        };
        return ON._remove = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const nN = uN.deref();
          nN && (NN ? nN.remove(ON) : nN._remove(ON))
        }, ON
      }
      addOnce(NN) {
        return this.add(NN, void 0, void 0, void 0, !0)
      }
      remove(NN) {
        if (!NN) return !1;
        NN._remove = null;
        return -1 !== this._observers.indexOf(NN) && (this._deferUnregister(NN), !0)
      }
      removeCallback(NN, nN) {
        for (let eN = 0; eN < this._observers.length; eN++) {
          const tN = this._observers[eN];
          if (!tN._willBeUnregistered && (tN.callback === NN && (!nN || nN === tN.scope))) return this._deferUnregister(tN), !0
        }
        return !1
      }
      _deferUnregister(NN) {
        NN._willBeUnregistered || (this._numObserversMarkedAsDeleted++, NN.unregisterOnNextCall = !1, NN._willBeUnregistered = !0, setTimeout((() => {
          this._remove(NN)
        }), 0))
      }
      _remove(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!NN) return !1;
        const eN = this._observers.indexOf(NN);
        return -1 !== eN && (nN && this._numObserversMarkedAsDeleted--, this._observers.splice(eN, 1), !0)
      }
      makeObserverTopPriority(NN) {
        this._remove(NN, !1), this._observers.unshift(NN)
      }
      makeObserverBottomPriority(NN) {
        this._remove(NN, !1), this._observers.push(NN)
      }
      notifyObservers(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = NN), !this._observers.length) return !0;
        const VN = this._eventState;
        VN.mask = nN, VN.target = eN, VN.currentTarget = tN, VN.skipNextObservers = !1, VN.lastReturnValue = NN, VN.userInfo = ON;
        for (const uN of this._observers)
          if (!uN._willBeUnregistered && (uN.mask & nN && (uN.unregisterOnNextCall && this._deferUnregister(uN), uN.scope ? VN.lastReturnValue = uN.callback.apply(uN.scope, [NN, VN]) : VN.lastReturnValue = uN.callback(NN, VN)), VN.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = nN), NN._willBeUnregistered) return;
        const tN = this._eventState;
        tN.mask = eN, tN.skipNextObservers = !1, NN.unregisterOnNextCall && this._deferUnregister(NN), NN.callback(nN, tN)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const NN = this._observers.pop();
          NN && (NN._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const NN = new uN;
        return NN._observers = this._observers.slice(0), NN
      }
      hasSpecificMask() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const nN of this._observers)
          if (nN.mask & NN || nN.mask === NN) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);