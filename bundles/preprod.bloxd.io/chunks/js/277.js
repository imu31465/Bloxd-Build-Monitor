export const id = 277;
export const ids = [277];
export const modules = {
  39427: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(39429);
    class oF {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    oF.Instances = [], oF.OnEnginesDisposedObservable = new HF.d, oF._LastCreatedScene = null, oF.UseFallbackTexture = !0, oF.FallbackTexture = ""
  },
  39424: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      static SetMatrixPrecision(FF) {
        if (HF.MatrixTrackPrecisionChange = !1, FF && !HF.MatrixUse64Bits && HF.MatrixTrackedMatrices)
          for (let jF = 0; jF < HF.MatrixTrackedMatrices.length; ++jF) {
            const FF = HF.MatrixTrackedMatrices[jF],
              pF = FF._m;
            FF._m = new Array(16);
            for (let jF = 0; jF < 16; ++jF) FF._m[jF] = pF[jF]
          }
        HF.MatrixUse64Bits = FF, HF.MatrixCurrentType = HF.MatrixUse64Bits ? Array : Float32Array, HF.MatrixTrackedMatrices = null
      }
    }
    HF.MatrixUse64Bits = !1, HF.MatrixTrackPrecisionChange = !0, HF.MatrixCurrentType = Float32Array, HF.MatrixTrackedMatrices = []
  },
  39437: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      i: () => zF,
      m: () => KF,
      n: () => HF,
      p: () => vF,
      t: () => WF
    });
    class HF {}

    function oF(FF) {
      FF.updateFlag = HF._UpdateFlagSeed++
    }

    function vF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const oF = FF.RvF(),
        vF = jF.RvF(),
        WF = oF[0],
        tF = oF[1],
        KF = oF[2],
        zF = oF[3],
        CF = oF[4],
        qF = oF[5],
        gF = oF[6],
        iF = oF[7],
        lF = oF[8],
        sF = oF[9],
        ZF = oF[10],
        yF = oF[11],
        JF = oF[12],
        RF = oF[13],
        DF = oF[14],
        hF = oF[15],
        bF = vF[0],
        OF = vF[1],
        YF = vF[2],
        XF = vF[3],
        QF = vF[4],
        mF = vF[5],
        IF = vF[6],
        MF = vF[7],
        TF = vF[8],
        LF = vF[9],
        xF = vF[10],
        fF = vF[11],
        aF = vF[12],
        VF = vF[13],
        EF = vF[14],
        dF = vF[15];
      pF[HF] = WF * bF + tF * QF + KF * TF + zF * aF, pF[HF + 1] = WF * OF + tF * mF + KF * LF + zF * VF, pF[HF + 2] = WF * YF + tF * IF + KF * xF + zF * EF, pF[HF + 3] = WF * XF + tF * MF + KF * fF + zF * dF, pF[HF + 4] = CF * bF + qF * QF + gF * TF + iF * aF, pF[HF + 5] = CF * OF + qF * mF + gF * LF + iF * VF, pF[HF + 6] = CF * YF + qF * IF + gF * xF + iF * EF, pF[HF + 7] = CF * XF + qF * MF + gF * fF + iF * dF, pF[HF + 8] = lF * bF + sF * QF + ZF * TF + yF * aF, pF[HF + 9] = lF * OF + sF * mF + ZF * LF + yF * VF, pF[HF + 10] = lF * YF + sF * IF + ZF * xF + yF * EF, pF[HF + 11] = lF * XF + sF * MF + ZF * fF + yF * dF, pF[HF + 12] = JF * bF + RF * QF + DF * TF + hF * aF, pF[HF + 13] = JF * OF + RF * mF + DF * LF + hF * VF, pF[HF + 14] = JF * YF + RF * IF + DF * xF + hF * EF, pF[HF + 15] = JF * XF + RF * MF + DF * fF + hF * dF
    }

    function WF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      vF(FF, jF, pF.RvF(), HF), oF(pF)
    }

    function tF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const HF = FF.RvF();
      jF[pF] = HF[0], jF[pF + 1] = HF[1], jF[pF + 2] = HF[2], jF[pF + 3] = HF[3], jF[pF + 4] = HF[4], jF[pF + 5] = HF[5], jF[pF + 6] = HF[6], jF[pF + 7] = HF[7], jF[pF + 8] = HF[8], jF[pF + 9] = HF[9], jF[pF + 10] = HF[10], jF[pF + 11] = HF[11], jF[pF + 12] = HF[12], jF[pF + 13] = HF[13], jF[pF + 14] = HF[14], jF[pF + 15] = HF[15]
    }

    function KF(FF, jF) {
      const pF = zF(FF, jF.RvF());
      return pF && oF(jF), pF
    }

    function zF(FF, jF) {
      const pF = FF.RvF(),
        HF = pF[0],
        oF = pF[1],
        vF = pF[2],
        WF = pF[3],
        tF = pF[4],
        KF = pF[5],
        zF = pF[6],
        CF = pF[7],
        qF = pF[8],
        gF = pF[9],
        iF = pF[10],
        lF = pF[11],
        sF = pF[12],
        ZF = pF[13],
        yF = pF[14],
        JF = pF[15],
        RF = iF * JF - yF * lF,
        DF = gF * JF - ZF * lF,
        hF = gF * yF - ZF * iF,
        bF = qF * JF - sF * lF,
        OF = qF * yF - iF * sF,
        YF = qF * ZF - sF * gF,
        XF = +(KF * RF - zF * DF + CF * hF),
        QF = -(tF * RF - zF * bF + CF * OF),
        mF = +(tF * DF - KF * bF + CF * YF),
        IF = -(tF * hF - KF * OF + zF * YF),
        MF = HF * XF + oF * QF + vF * mF + WF * IF;
      if (0 === MF) return !1;
      const TF = 1 / MF,
        LF = zF * JF - yF * CF,
        xF = KF * JF - ZF * CF,
        fF = KF * yF - ZF * zF,
        aF = tF * JF - sF * CF,
        VF = tF * yF - sF * zF,
        EF = tF * ZF - sF * KF,
        dF = zF * lF - iF * CF,
        nF = KF * lF - gF * CF,
        BF = KF * iF - gF * zF,
        AF = tF * lF - qF * CF,
        UF = tF * iF - qF * zF,
        eF = tF * gF - qF * KF,
        GF = -(oF * RF - vF * DF + WF * hF),
        SF = +(HF * RF - vF * bF + WF * OF),
        wF = -(HF * DF - oF * bF + WF * YF),
        cF = +(HF * hF - oF * OF + vF * YF),
        uF = +(oF * LF - vF * xF + WF * fF),
        rF = -(HF * LF - vF * aF + WF * VF),
        kF = +(HF * xF - oF * aF + WF * EF),
        PF = -(HF * fF - oF * VF + vF * EF),
        NF = -(oF * dF - vF * nF + WF * BF),
        Fj = +(HF * dF - vF * AF + WF * UF),
        jj = -(HF * nF - oF * AF + WF * eF),
        pj = +(HF * BF - oF * UF + vF * eF);
      return jF[0] = XF * TF, jF[1] = GF * TF, jF[2] = uF * TF, jF[3] = NF * TF, jF[4] = QF * TF, jF[5] = SF * TF, jF[6] = rF * TF, jF[7] = Fj * TF, jF[8] = mF * TF, jF[9] = wF * TF, jF[10] = kF * TF, jF[11] = jj * TF, jF[12] = IF * TF, jF[13] = cF * TF, jF[14] = PF * TF, jF[15] = pj * TF, !0
    }
    HF._UpdateFlagSeed = 0
  },
  39410: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => sF,
      f: () => lF,
      i: () => DF,
      m: () => yF,
      o: () => qF,
      q: () => gF,
      r: () => iF
    });
    var HF = pF(39416),
      oF = pF(39420),
      vF = pF(39424),
      WF = pF(39427),
      tF = pF(39433),
      KF = pF(39437),
      zF = pF(39443);
    const CF = FF => parseInt(FF.toString().replace(/\W/g, ""));
    class qF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = FF, this.y = jF
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let FF = CF(this.x);
        return FF = 397 * FF ^ CF(this.y), FF
      }
      toArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[jF] = this.x, FF[jF + 1] = this.y, this
      }
      vq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return qF.FromArrayToRef(FF, jF, this), this
      }
      RvF() {
        return [this.x, this.y]
      }
      wT(FF) {
        return this.x = FF.x, this.y = FF.y, this
      }
      FpF(FF, jF) {
        return this.x = FF, this.y = jF, this
      }
      set(FF, jF) {
        return this.FpF(FF, jF)
      }
      OjF(FF) {
        return this.FpF(FF, FF)
      }
      add(FF) {
        return new qF(this.x + FF.x, this.y + FF.y)
      }
      addToRef(FF, jF) {
        return jF.x = this.x + FF.x, jF.y = this.y + FF.y, jF
      }
      addInPlace(FF) {
        return this.x += FF.x, this.y += FF.y, this
      }
      addInPlaceFromFloats(FF, jF) {
        return this.x += FF, this.y += jF, this
      }
      addVector3(FF) {
        return new qF(this.x + FF.x, this.y + FF.y)
      }
      subtract(FF) {
        return new qF(this.x - FF.x, this.y - FF.y)
      }
      subtractToRef(FF, jF) {
        return jF.x = this.x - FF.x, jF.y = this.y - FF.y, jF
      }
      ZKF(FF) {
        return this.x -= FF.x, this.y -= FF.y, this
      }
      multiplyInPlace(FF) {
        return this.x *= FF.x, this.y *= FF.y, this
      }
      multiply(FF) {
        return new qF(this.x * FF.x, this.y * FF.y)
      }
      multiplyToRef(FF, jF) {
        return jF.x = this.x * FF.x, jF.y = this.y * FF.y, jF
      }
      multiplyByFloats(FF, jF) {
        return new qF(this.x * FF, this.y * jF)
      }
      divide(FF) {
        return new qF(this.x / FF.x, this.y / FF.y)
      }
      divideToRef(FF, jF) {
        return jF.x = this.x / FF.x, jF.y = this.y / FF.y, jF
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
      minimizeInPlaceFromFloats(FF, jF) {
        return this.x = Math.min(FF, this.x), this.y = Math.min(jF, this.y), this
      }
      maximizeInPlaceFromFloats(FF, jF) {
        return this.x = Math.max(FF, this.x), this.y = Math.max(jF, this.y), this
      }
      subtractFromFloats(FF, jF) {
        return new qF(this.x - FF, this.y - jF)
      }
      subtractFromFloatsToRef(FF, jF, pF) {
        return pF.x = this.x - FF, pF.y = this.y - jF, pF
      }
      wi() {
        return new qF(-this.x, -this.y)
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
        return new qF(this.x * FF, this.y * FF)
      }
      scaleToRef(FF, jF) {
        return jF.x = this.x * FF, jF.y = this.y * FF, jF
      }
      scaleAndAddToRef(FF, jF) {
        return jF.x += this.x * FF, jF.y += this.y * FF, jF
      }
      equals(FF) {
        return FF && this.x === FF.x && this.y === FF.y
      }
      equalsWithEpsilon(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.b;
        return FF && (0, tF.WithinEpsilon)(this.x, FF.x, jF) && (0, tF.WithinEpsilon)(this.y, FF.y, jF)
      }
      wKF(FF, jF) {
        return this.x === FF && this.y === jF
      }
      floor() {
        return new qF(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(FF) {
        return FF.x = Math.floor(this.x), FF.y = Math.floor(this.y), FF
      }
      fract() {
        return new qF(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(FF) {
        return FF.x = this.x - Math.floor(this.x), FF.y = this.y - Math.floor(this.y), FF
      }
      rotate(FF) {
        return this.rotateToRef(FF, new qF)
      }
      rotateToRef(FF, jF) {
        const pF = Math.cos(FF),
          HF = Math.sin(FF);
        return jF.x = pF * this.x - HF * this.y, jF.y = HF * this.x + pF * this.y, jF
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
        const FF = new qF;
        return this.normalizeToRef(FF), FF
      }
      normalizeToRef(FF) {
        const jF = this.length();
        return 0 === jF || 1 === jF ? (FF.x = this.x, FF.y = this.y, FF) : this.scaleToRef(1 / jF, FF)
      }
      clone() {
        return new qF(this.x, this.y)
      }
      dot(FF) {
        return this.x * FF.x + this.y * FF.y
      }
      static Zero() {
        return new qF(0, 0)
      }
      static One() {
        return new qF(1, 1)
      }
      static Random() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new qF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
      }
      static RandomToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).FpF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
      }
      static get ZeroReadOnly() {
        return qF._ZeroReadOnly
      }
      static FromArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new qF(FF[jF], FF[jF + 1])
      }
      static FromArrayToRef(FF, jF, pF) {
        return pF.x = FF[jF], pF.y = FF[jF + 1], pF
      }
      static FromFloatsToRef(FF, jF, pF) {
        return pF.FpF(FF, jF), pF
      }
      static CatmullRom(FF, jF, pF, HF, oF) {
        const vF = oF * oF,
          WF = oF * vF,
          tF = .5 * (2 * jF.x + (-FF.x + pF.x) * oF + (2 * FF.x - 5 * jF.x + 4 * pF.x - HF.x) * vF + (-FF.x + 3 * jF.x - 3 * pF.x + HF.x) * WF),
          KF = .5 * (2 * jF.y + (-FF.y + pF.y) * oF + (2 * FF.y - 5 * jF.y + 4 * pF.y - HF.y) * vF + (-FF.y + 3 * jF.y - 3 * pF.y + HF.y) * WF);
        return new qF(tF, KF)
      }
      static ClampToRef(FF, jF, pF, HF) {
        return HF.x = (0, tF.Clamp)(FF.x, jF.x, pF.x), HF.y = (0, tF.Clamp)(FF.y, jF.y, pF.y), HF
      }
      static Clamp(FF, jF, pF) {
        const HF = (0, tF.Clamp)(FF.x, jF.x, pF.x),
          oF = (0, tF.Clamp)(FF.y, jF.y, pF.y);
        return new qF(HF, oF)
      }
      static Hermite(FF, jF, pF, HF, oF) {
        const vF = oF * oF,
          WF = oF * vF,
          tF = 2 * WF - 3 * vF + 1,
          KF = -2 * WF + 3 * vF,
          zF = WF - 2 * vF + oF,
          CF = WF - vF,
          gF = FF.x * tF + pF.x * KF + jF.x * zF + HF.x * CF,
          iF = FF.y * tF + pF.y * KF + jF.y * zF + HF.y * CF;
        return new qF(gF, iF)
      }
      static Hermite1stDerivative(FF, jF, pF, HF, oF) {
        return this.Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, new qF)
      }
      static Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF) {
        const WF = oF * oF;
        return vF.x = 6 * (WF - oF) * FF.x + (3 * WF - 4 * oF + 1) * jF.x + 6 * (-WF + oF) * pF.x + (3 * WF - 2 * oF) * HF.x, vF.y = 6 * (WF - oF) * FF.y + (3 * WF - 4 * oF + 1) * jF.y + 6 * (-WF + oF) * pF.y + (3 * WF - 2 * oF) * HF.y, vF
      }
      static Lerp(FF, jF, pF) {
        return qF.LerpToRef(FF, jF, pF, new qF)
      }
      static LerpToRef(FF, jF, pF, HF) {
        return HF.x = FF.x + (jF.x - FF.x) * pF, HF.y = FF.y + (jF.y - FF.y) * pF, HF
      }
      static Dot(FF, jF) {
        return FF.x * jF.x + FF.y * jF.y
      }
      static Normalize(FF) {
        return qF.NormalizeToRef(FF, new qF)
      }
      static NormalizeToRef(FF, jF) {
        return FF.normalizeToRef(jF), jF
      }
      static Minimize(FF, jF) {
        const pF = FF.x < jF.x ? FF.x : jF.x,
          HF = FF.y < jF.y ? FF.y : jF.y;
        return new qF(pF, HF)
      }
      static Maximize(FF, jF) {
        const pF = FF.x > jF.x ? FF.x : jF.x,
          HF = FF.y > jF.y ? FF.y : jF.y;
        return new qF(pF, HF)
      }
      static Transform(FF, jF) {
        return qF.TransformToRef(FF, jF, new qF)
      }
      static TransformToRef(FF, jF, pF) {
        const HF = jF.m,
          oF = FF.x * HF[0] + FF.y * HF[4] + HF[12],
          vF = FF.x * HF[1] + FF.y * HF[5] + HF[13];
        return pF.x = oF, pF.y = vF, pF
      }
      static PointInTriangle(FF, jF, pF, HF) {
        const oF = .5 * (-pF.y * HF.x + jF.y * (-pF.x + HF.x) + jF.x * (pF.y - HF.y) + pF.x * HF.y),
          vF = oF < 0 ? -1 : 1,
          WF = (jF.y * HF.x - jF.x * HF.y + (HF.y - jF.y) * FF.x + (jF.x - HF.x) * FF.y) * vF,
          tF = (jF.x * pF.y - jF.y * pF.x + (jF.y - pF.y) * FF.x + (pF.x - jF.x) * FF.y) * vF;
        return WF > 0 && tF > 0 && WF + tF < 2 * oF * vF
      }
      static Distance(FF, jF) {
        return Math.sqrt(qF.DistanceSquared(FF, jF))
      }
      static DistanceSquared(FF, jF) {
        const pF = FF.x - jF.x,
          HF = FF.y - jF.y;
        return pF * pF + HF * HF
      }
      static Center(FF, jF) {
        return qF.CenterToRef(FF, jF, new qF)
      }
      static CenterToRef(FF, jF, pF) {
        return pF.FpF((FF.x + jF.x) / 2, (FF.y + jF.y) / 2)
      }
      static DistanceOfPointFromSegment(FF, jF, pF) {
        const HF = qF.DistanceSquared(jF, pF);
        if (0 === HF) return qF.Distance(FF, jF);
        const oF = pF.subtract(jF),
          vF = Math.max(0, Math.min(1, qF.Dot(FF.subtract(jF), oF) / HF)),
          WF = jF.add(oF.multiplyByFloats(vF, vF));
        return qF.Distance(FF, WF)
      }
    }
    qF._V8PerformanceHack = new qF(.5, .5), qF._ZeroReadOnly = qF.Zero();
    class gF {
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
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = FF, this._y = jF, this._z = pF
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "wl"
      }
      getHashCode() {
        let FF = CF(this._x);
        return FF = 397 * FF ^ CF(this._y), FF = 397 * FF ^ CF(this._z), FF
      }
      RvF() {
        return [this._x, this._y, this._z]
      }
      toArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[jF] = this._x, FF[jF + 1] = this._y, FF[jF + 2] = this._z, this
      }
      vq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return gF.FromArrayToRef(FF, jF, this), this
      }
      toQuaternion() {
        return lF.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(FF) {
        return this._x += FF._x, this._y += FF._y, this._z += FF._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(FF, jF, pF) {
        return this._x += FF, this._y += jF, this._z += pF, this._isDirty = !0, this
      }
      add(FF) {
        return new gF(this._x + FF._x, this._y + FF._y, this._z + FF._z)
      }
      addToRef(FF, jF) {
        return jF._x = this._x + FF._x, jF._y = this._y + FF._y, jF._z = this._z + FF._z, jF._isDirty = !0, jF
      }
      ZKF(FF) {
        return this._x -= FF._x, this._y -= FF._y, this._z -= FF._z, this._isDirty = !0, this
      }
      subtract(FF) {
        return new gF(this._x - FF._x, this._y - FF._y, this._z - FF._z)
      }
      subtractToRef(FF, jF) {
        return this.subtractFromFloatsToRef(FF._x, FF._y, FF._z, jF)
      }
      subtractFromFloats(FF, jF, pF) {
        return new gF(this._x - FF, this._y - jF, this._z - pF)
      }
      subtractFromFloatsToRef(FF, jF, pF, HF) {
        return HF._x = this._x - FF, HF._y = this._y - jF, HF._z = this._z - pF, HF._isDirty = !0, HF
      }
      wi() {
        return new gF(-this._x, -this._y, -this._z)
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
        return new gF(this._x * FF, this._y * FF, this._z * FF)
      }
      scaleToRef(FF, jF) {
        return jF._x = this._x * FF, jF._y = this._y * FF, jF._z = this._z * FF, jF._isDirty = !0, jF
      }
      getNormalToRef(FF) {
        const jF = this.length();
        let pF = Math.acos(this._y / jF);
        const HF = Math.atan2(this._z, this._x);
        pF > Math.PI / 2 ? pF -= Math.PI / 2 : pF += Math.PI / 2;
        const oF = jF * Math.sin(pF) * Math.cos(HF),
          vF = jF * Math.cos(pF),
          WF = jF * Math.sin(pF) * Math.sin(HF);
        return FF.set(oF, vF, WF), FF
      }
      applyRotationQuaternionToRef(FF, jF) {
        const pF = this._x,
          HF = this._y,
          oF = this._z,
          vF = FF._x,
          WF = FF._y,
          tF = FF._z,
          KF = FF._w,
          zF = 2 * (WF * oF - tF * HF),
          CF = 2 * (tF * pF - vF * oF),
          qF = 2 * (vF * HF - WF * pF);
        return jF._x = pF + KF * zF + WF * qF - tF * CF, jF._y = HF + KF * CF + tF * zF - vF * qF, jF._z = oF + KF * qF + vF * CF - WF * zF, jF._isDirty = !0, jF
      }
      applyRotationQuaternionInPlace(FF) {
        return this.applyRotationQuaternionToRef(FF, this)
      }
      applyRotationQuaternion(FF) {
        return this.applyRotationQuaternionToRef(FF, new gF)
      }
      scaleAndAddToRef(FF, jF) {
        return jF._x += this._x * FF, jF._y += this._y * FF, jF._z += this._z * FF, jF._isDirty = !0, jF
      }
      projectOnPlane(FF, jF) {
        return this.projectOnPlaneToRef(FF, jF, new gF)
      }
      projectOnPlaneToRef(FF, jF, pF) {
        const HF = FF.normal,
          oF = FF.d,
          vF = ZF.wl[0];
        this.subtractToRef(jF, vF), vF.normalize();
        const WF = gF.Dot(vF, HF);
        if (Math.abs(WF) < 1e-10) pF.OjF(1 / 0);
        else {
          const FF = -(gF.Dot(jF, HF) + oF) / WF,
            tF = vF.scaleInPlace(FF);
          jF.addToRef(tF, pF)
        }
        return pF
      }
      equals(FF) {
        return FF && this._x === FF._x && this._y === FF._y && this._z === FF._z
      }
      equalsWithEpsilon(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.b;
        return FF && (0, tF.WithinEpsilon)(this._x, FF._x, jF) && (0, tF.WithinEpsilon)(this._y, FF._y, jF) && (0, tF.WithinEpsilon)(this._z, FF._z, jF)
      }
      wKF(FF, jF, pF) {
        return this._x === FF && this._y === jF && this._z === pF
      }
      multiplyInPlace(FF) {
        return this._x *= FF._x, this._y *= FF._y, this._z *= FF._z, this._isDirty = !0, this
      }
      multiply(FF) {
        return this.multiplyByFloats(FF._x, FF._y, FF._z)
      }
      multiplyToRef(FF, jF) {
        return jF._x = this._x * FF._x, jF._y = this._y * FF._y, jF._z = this._z * FF._z, jF._isDirty = !0, jF
      }
      multiplyByFloats(FF, jF, pF) {
        return new gF(this._x * FF, this._y * jF, this._z * pF)
      }
      divide(FF) {
        return new gF(this._x / FF._x, this._y / FF._y, this._z / FF._z)
      }
      divideToRef(FF, jF) {
        return jF._x = this._x / FF._x, jF._y = this._y / FF._y, jF._z = this._z / FF._z, jF._isDirty = !0, jF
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
      minimizeInPlaceFromFloats(FF, jF, pF) {
        return FF < this._x && (this.x = FF), jF < this._y && (this.y = jF), pF < this._z && (this.z = pF), this
      }
      maximizeInPlaceFromFloats(FF, jF, pF) {
        return FF > this._x && (this.x = FF), jF > this._y && (this.y = jF), pF > this._z && (this.z = pF), this
      }
      isNonUniformWithinEpsilon(FF) {
        const jF = Math.abs(this._x),
          pF = Math.abs(this._y);
        if (!(0, tF.WithinEpsilon)(jF, pF, FF)) return !0;
        const HF = Math.abs(this._z);
        return !(0, tF.WithinEpsilon)(jF, HF, FF) || !(0, tF.WithinEpsilon)(pF, HF, FF)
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
        return new gF(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(FF) {
        return FF._x = this._x - Math.floor(this._x), FF._y = this._y - Math.floor(this._y), FF._z = this._z - Math.floor(this._z), FF._isDirty = !0, FF
      }
      fract() {
        return new gF(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
        const jF = ZF.wl[0].wT(this);
        return this.x = jF[FF[0]], this.y = jF[FF[1]], this.z = jF[FF[2]], this
      }
      rotateByQuaternionToRef(FF, jF) {
        return FF.toRotationMatrix(ZF.Matrix[0]), gF.TransformCoordinatesToRef(this, ZF.Matrix[0], jF), jF
      }
      rotateByQuaternionAroundPointToRef(FF, jF, pF) {
        return this.subtractToRef(jF, ZF.wl[0]), ZF.wl[0].rotateByQuaternionToRef(FF, ZF.wl[0]), jF.addToRef(ZF.wl[0], pF), pF
      }
      cross(FF) {
        return gF.CrossToRef(this, FF, new gF)
      }
      normalizeFromLength(FF) {
        return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
      }
      normalizeToNew() {
        return this.normalizeToRef(new gF)
      }
      normalizeToRef(FF) {
        const jF = this.length();
        return 0 === jF || 1 === jF ? (FF._x = this._x, FF._y = this._y, FF._z = this._z, FF._isDirty = !0, FF) : this.scaleToRef(1 / jF, FF)
      }
      clone() {
        return new gF(this._x, this._y, this._z)
      }
      wT(FF) {
        return this.FpF(FF._x, FF._y, FF._z)
      }
      FpF(FF, jF, pF) {
        return this._x = FF, this._y = jF, this._z = pF, this._isDirty = !0, this
      }
      set(FF, jF, pF) {
        return this.FpF(FF, jF, pF)
      }
      OjF(FF) {
        return this._x = this._y = this._z = FF, this._isDirty = !0, this
      }
      static GetClipFactor(FF, jF, pF, HF) {
        const oF = gF.Dot(FF, pF);
        return (oF - HF) / (oF - gF.Dot(jF, pF))
      }
      static GetAngleBetweenVectors(FF, jF, pF) {
        const HF = FF.normalizeToRef(ZF.wl[1]),
          oF = jF.normalizeToRef(ZF.wl[2]);
        let vF = gF.Dot(HF, oF);
        vF = (0, tF.Clamp)(vF, -1, 1);
        const WF = Math.acos(vF),
          KF = ZF.wl[3];
        return gF.CrossToRef(HF, oF, KF), gF.Dot(KF, pF) > 0 ? isNaN(WF) ? 0 : WF : isNaN(WF) ? -Math.PI : -Math.acos(vF)
      }
      static GetAngleBetweenVectorsOnPlane(FF, jF, pF) {
        ZF.wl[0].wT(FF);
        const HF = ZF.wl[0];
        ZF.wl[1].wT(jF);
        const oF = ZF.wl[1];
        ZF.wl[2].wT(pF);
        const vF = ZF.wl[2],
          WF = ZF.wl[3],
          KF = ZF.wl[4];
        HF.normalize(), oF.normalize(), vF.normalize(), gF.CrossToRef(vF, HF, WF), gF.CrossToRef(WF, vF, KF);
        const zF = Math.atan2(gF.Dot(oF, WF), gF.Dot(oF, KF));
        return (0, tF.NormalizeRadians)(zF)
      }
      static PitchYawRollToMoveBetweenPointsToRef(FF, jF, pF) {
        const HF = yF.wl[0];
        return jF.subtractToRef(FF, HF), pF._y = Math.atan2(HF.x, HF.z) || 0, pF._x = Math.atan2(Math.sqrt(HF.x ** 2 + HF.z ** 2), HF.y) || 0, pF._z = 0, pF._isDirty = !0, pF
      }
      static PitchYawRollToMoveBetweenPoints(FF, jF) {
        const pF = gF.Zero();
        return gF.PitchYawRollToMoveBetweenPointsToRef(FF, jF, pF)
      }
      static SlerpToRef(FF, jF, pF, oF) {
        pF = (0, tF.Clamp)(pF, 0, 1);
        const vF = ZF.wl[0],
          WF = ZF.wl[1];
        vF.wT(FF);
        const KF = vF.length();
        vF.normalizeFromLength(KF), WF.wT(jF);
        const zF = WF.length();
        WF.normalizeFromLength(zF);
        const CF = gF.Dot(vF, WF);
        let qF, iF;
        if (CF < 1 - HF.b) {
          const FF = Math.acos(CF),
            jF = 1 / Math.sin(FF);
          qF = Math.sin((1 - pF) * FF) * jF, iF = Math.sin(pF * FF) * jF
        } else qF = 1 - pF, iF = pF;
        return vF.scaleInPlace(qF), WF.scaleInPlace(iF), oF.wT(vF).addInPlace(WF), oF.scaleInPlace((0, tF.Lerp)(KF, zF, pF)), oF
      }
      static SmoothToRef(FF, jF, pF, HF, oF) {
        return gF.SlerpToRef(FF, jF, 0 === HF ? 1 : pF / HF, oF), oF
      }
      static FromArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new gF(FF[jF], FF[jF + 1], FF[jF + 2])
      }
      static FromFloatArray(FF, jF) {
        return gF.FromArray(FF, jF)
      }
      static FromArrayToRef(FF, jF, pF) {
        return pF._x = FF[jF], pF._y = FF[jF + 1], pF._z = FF[jF + 2], pF._isDirty = !0, pF
      }
      static FromFloatArrayToRef(FF, jF, pF) {
        return gF.FromArrayToRef(FF, jF, pF)
      }
      static FromFloatsToRef(FF, jF, pF, HF) {
        return HF.FpF(FF, jF, pF), HF
      }
      static Zero() {
        return new gF(0, 0, 0)
      }
      static One() {
        return new gF(1, 1, 1)
      }
      static Up() {
        return new gF(0, 1, 0)
      }
      static get UpReadOnly() {
        return gF._UpReadOnly
      }
      static get DownReadOnly() {
        return gF._DownReadOnly
      }
      static get RightReadOnly() {
        return gF._RightReadOnly
      }
      static get LeftReadOnly() {
        return gF._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return gF._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return gF._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return gF._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return gF._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return gF._ZeroReadOnly
      }
      static get OneReadOnly() {
        return gF._OneReadOnly
      }
      static Down() {
        return new gF(0, -1, 0)
      }
      static Forward() {
        return new gF(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new gF(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new gF(1, 0, 0)
      }
      static Left() {
        return new gF(-1, 0, 0)
      }
      static Random() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new gF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
      }
      static RandomToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).FpF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
      }
      static TransformCoordinates(FF, jF) {
        const pF = gF.Zero();
        return gF.TransformCoordinatesToRef(FF, jF, pF), pF
      }
      static TransformCoordinatesToRef(FF, jF, pF) {
        return gF.TransformCoordinatesFromFloatsToRef(FF._x, FF._y, FF._z, jF, pF), pF
      }
      static TransformCoordinatesFromFloatsToRef(FF, jF, pF, HF, oF) {
        const vF = HF.m,
          WF = FF * vF[0] + jF * vF[4] + pF * vF[8] + vF[12],
          tF = FF * vF[1] + jF * vF[5] + pF * vF[9] + vF[13],
          KF = FF * vF[2] + jF * vF[6] + pF * vF[10] + vF[14],
          zF = 1 / (FF * vF[3] + jF * vF[7] + pF * vF[11] + vF[15]);
        return oF._x = WF * zF, oF._y = tF * zF, oF._z = KF * zF, oF._isDirty = !0, oF
      }
      static TransformNormal(FF, jF) {
        const pF = gF.Zero();
        return gF.TransformNormalToRef(FF, jF, pF), pF
      }
      static TransformNormalToRef(FF, jF, pF) {
        return this.TransformNormalFromFloatsToRef(FF._x, FF._y, FF._z, jF, pF), pF
      }
      static TransformNormalFromFloatsToRef(FF, jF, pF, HF, oF) {
        const vF = HF.m;
        return oF._x = FF * vF[0] + jF * vF[4] + pF * vF[8], oF._y = FF * vF[1] + jF * vF[5] + pF * vF[9], oF._z = FF * vF[2] + jF * vF[6] + pF * vF[10], oF._isDirty = !0, oF
      }
      static CatmullRom(FF, jF, pF, HF, oF) {
        const vF = oF * oF,
          WF = oF * vF,
          tF = .5 * (2 * jF._x + (-FF._x + pF._x) * oF + (2 * FF._x - 5 * jF._x + 4 * pF._x - HF._x) * vF + (-FF._x + 3 * jF._x - 3 * pF._x + HF._x) * WF),
          KF = .5 * (2 * jF._y + (-FF._y + pF._y) * oF + (2 * FF._y - 5 * jF._y + 4 * pF._y - HF._y) * vF + (-FF._y + 3 * jF._y - 3 * pF._y + HF._y) * WF),
          zF = .5 * (2 * jF._z + (-FF._z + pF._z) * oF + (2 * FF._z - 5 * jF._z + 4 * pF._z - HF._z) * vF + (-FF._z + 3 * jF._z - 3 * pF._z + HF._z) * WF);
        return new gF(tF, KF, zF)
      }
      static Clamp(FF, jF, pF) {
        const HF = new gF;
        return gF.ClampToRef(FF, jF, pF, HF), HF
      }
      static ClampToRef(FF, jF, pF, HF) {
        let oF = FF._x;
        oF = oF > pF._x ? pF._x : oF, oF = oF < jF._x ? jF._x : oF;
        let vF = FF._y;
        vF = vF > pF._y ? pF._y : vF, vF = vF < jF._y ? jF._y : vF;
        let WF = FF._z;
        return WF = WF > pF._z ? pF._z : WF, WF = WF < jF._z ? jF._z : WF, HF.FpF(oF, vF, WF), HF
      }
      static CheckExtends(FF, jF, pF) {
        jF.minimizeInPlace(FF), pF.maximizeInPlace(FF)
      }
      static Hermite(FF, jF, pF, HF, oF) {
        const vF = oF * oF,
          WF = oF * vF,
          tF = 2 * WF - 3 * vF + 1,
          KF = -2 * WF + 3 * vF,
          zF = WF - 2 * vF + oF,
          CF = WF - vF,
          qF = FF._x * tF + pF._x * KF + jF._x * zF + HF._x * CF,
          iF = FF._y * tF + pF._y * KF + jF._y * zF + HF._y * CF,
          lF = FF._z * tF + pF._z * KF + jF._z * zF + HF._z * CF;
        return new gF(qF, iF, lF)
      }
      static Hermite1stDerivative(FF, jF, pF, HF, oF) {
        const vF = new gF;
        return this.Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF), vF
      }
      static Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF) {
        const WF = oF * oF;
        return vF._x = 6 * (WF - oF) * FF._x + (3 * WF - 4 * oF + 1) * jF._x + 6 * (-WF + oF) * pF._x + (3 * WF - 2 * oF) * HF._x, vF._y = 6 * (WF - oF) * FF._y + (3 * WF - 4 * oF + 1) * jF._y + 6 * (-WF + oF) * pF._y + (3 * WF - 2 * oF) * HF._y, vF._z = 6 * (WF - oF) * FF._z + (3 * WF - 4 * oF + 1) * jF._z + 6 * (-WF + oF) * pF._z + (3 * WF - 2 * oF) * HF._z, vF._isDirty = !0, vF
      }
      static Lerp(FF, jF, pF) {
        const HF = new gF(0, 0, 0);
        return gF.LerpToRef(FF, jF, pF, HF), HF
      }
      static LerpToRef(FF, jF, pF, HF) {
        return HF._x = FF._x + (jF._x - FF._x) * pF, HF._y = FF._y + (jF._y - FF._y) * pF, HF._z = FF._z + (jF._z - FF._z) * pF, HF._isDirty = !0, HF
      }
      static Dot(FF, jF) {
        return FF._x * jF._x + FF._y * jF._y + FF._z * jF._z
      }
      dot(FF) {
        return this._x * FF._x + this._y * FF._y + this._z * FF._z
      }
      static Cross(FF, jF) {
        const pF = new gF;
        return gF.CrossToRef(FF, jF, pF), pF
      }
      static CrossToRef(FF, jF, pF) {
        const HF = FF._y * jF._z - FF._z * jF._y,
          oF = FF._z * jF._x - FF._x * jF._z,
          vF = FF._x * jF._y - FF._y * jF._x;
        return pF.FpF(HF, oF, vF), pF
      }
      static Normalize(FF) {
        const jF = gF.Zero();
        return gF.NormalizeToRef(FF, jF), jF
      }
      static NormalizeToRef(FF, jF) {
        return FF.normalizeToRef(jF), jF
      }
      static Project(FF, jF, pF, HF) {
        const oF = new gF;
        return gF.ProjectToRef(FF, jF, pF, HF, oF), oF
      }
      static ProjectToRef(FF, jF, pF, HF, oF) {
        const vF = HF.width,
          tF = HF.height,
          KF = HF.x,
          zF = HF.y,
          CF = ZF.Matrix[1],
          qF = WF.e.LastCreatedEngine?.isNDCHalfZRange,
          iF = qF ? 1 : .5,
          lF = qF ? 0 : .5;
        sF.FromValuesToRef(vF / 2, 0, 0, 0, 0, -tF / 2, 0, 0, 0, 0, iF, 0, KF + vF / 2, tF / 2 + zF, lF, 1, CF);
        const yF = ZF.Matrix[0];
        return jF.multiplyToRef(pF, yF), yF.multiplyToRef(CF, yF), gF.TransformCoordinatesToRef(FF, yF, oF), oF
      }
      static Reflect(FF, jF) {
        return this.ReflectToRef(FF, jF, new gF)
      }
      static ReflectToRef(FF, jF, pF) {
        const HF = yF.wl[0];
        return HF.wT(jF).scaleInPlace(2 * gF.Dot(FF, jF)), pF.wT(FF).ZKF(HF)
      }
      static UnprojectFromTransform(FF, jF, pF, HF, oF) {
        return this.Unproject(FF, jF, pF, HF, oF, sF.IdentityReadOnly)
      }
      static Unproject(FF, jF, pF, HF, oF, vF) {
        const WF = new gF;
        return gF.UnprojectToRef(FF, jF, pF, HF, oF, vF, WF), WF
      }
      static UnprojectToRef(FF, jF, pF, HF, oF, vF, WF) {
        return gF.UnprojectFloatsToRef(FF._x, FF._y, FF._z, jF, pF, HF, oF, vF, WF), WF
      }
      static UnprojectFloatsToRef(FF, jF, pF, HF, oF, vF, tF, KF, zF) {
        const CF = ZF.Matrix[0];
        vF.multiplyToRef(tF, CF), CF.multiplyToRef(KF, CF), CF.invert();
        const qF = ZF.wl[0];
        return qF.x = FF / HF * 2 - 1, qF.y = -(jF / oF * 2 - 1), WF.e.LastCreatedEngine?.isNDCHalfZRange ? qF.z = pF : qF.z = 2 * pF - 1, gF.TransformCoordinatesToRef(qF, CF, zF), zF
      }
      static Minimize(FF, jF) {
        const pF = new gF;
        return pF.wT(FF), pF.minimizeInPlace(jF), pF
      }
      static Maximize(FF, jF) {
        const pF = new gF;
        return pF.wT(FF), pF.maximizeInPlace(jF), pF
      }
      static Distance(FF, jF) {
        return Math.sqrt(gF.DistanceSquared(FF, jF))
      }
      static DistanceSquared(FF, jF) {
        const pF = FF._x - jF._x,
          HF = FF._y - jF._y,
          oF = FF._z - jF._z;
        return pF * pF + HF * HF + oF * oF
      }
      static ProjectOnTriangleToRef(FF, jF, pF, oF, vF) {
        const WF = ZF.wl[0],
          KF = ZF.wl[1],
          zF = ZF.wl[2],
          CF = ZF.wl[3],
          qF = ZF.wl[4];
        pF.subtractToRef(jF, WF), oF.subtractToRef(jF, KF), oF.subtractToRef(pF, zF);
        const iF = WF.length(),
          lF = KF.length(),
          sF = zF.length();
        if (iF < HF.b || lF < HF.b || sF < HF.b) return vF.wT(jF), gF.Distance(FF, jF);
        FF.subtractToRef(jF, qF), gF.CrossToRef(WF, KF, CF);
        const yF = CF.length();
        if (yF < HF.b) return vF.wT(jF), gF.Distance(FF, jF);
        CF.normalizeFromLength(yF);
        let JF = qF.length();
        if (JF < HF.b) return vF.wT(jF), 0;
        qF.normalizeFromLength(JF);
        const RF = gF.Dot(CF, qF),
          DF = ZF.wl[5],
          hF = ZF.wl[6];
        DF.wT(CF).scaleInPlace(-JF * RF), hF.wT(FF).addInPlace(DF);
        const bF = ZF.wl[4],
          OF = ZF.wl[5],
          YF = ZF.wl[7],
          XF = ZF.wl[8];
        bF.wT(WF).scaleInPlace(1 / iF), XF.wT(KF).scaleInPlace(1 / lF), bF.addInPlace(XF).scaleInPlace(-1), OF.wT(WF).scaleInPlace(-1 / iF), XF.wT(zF).scaleInPlace(1 / sF), OF.addInPlace(XF).scaleInPlace(-1), YF.wT(zF).scaleInPlace(-1 / sF), XF.wT(KF).scaleInPlace(-1 / lF), YF.addInPlace(XF).scaleInPlace(-1);
        const QF = ZF.wl[9];
        let mF;
        QF.wT(hF).ZKF(jF), gF.CrossToRef(bF, QF, XF), mF = gF.Dot(XF, CF);
        const IF = mF;
        QF.wT(hF).ZKF(pF), gF.CrossToRef(OF, QF, XF), mF = gF.Dot(XF, CF);
        const MF = mF;
        QF.wT(hF).ZKF(oF), gF.CrossToRef(YF, QF, XF), mF = gF.Dot(XF, CF);
        const TF = mF,
          LF = ZF.wl[10];
        let xF, fF;
        IF > 0 && MF < 0 ? (LF.wT(WF), xF = jF, fF = pF) : MF > 0 && TF < 0 ? (LF.wT(zF), xF = pF, fF = oF) : (LF.wT(KF).scaleInPlace(-1), xF = oF, fF = jF);
        const aF = ZF.wl[9],
          VF = ZF.wl[4];
        xF.subtractToRef(hF, XF), fF.subtractToRef(hF, aF), gF.CrossToRef(XF, aF, VF);
        if (!(gF.Dot(VF, CF) < 0)) return vF.wT(hF), Math.abs(JF * RF);
        const EF = ZF.wl[5];
        gF.CrossToRef(LF, VF, EF), EF.normalize();
        const dF = ZF.wl[9];
        dF.wT(xF).ZKF(hF);
        const nF = dF.length();
        if (nF < HF.b) return vF.wT(xF), gF.Distance(FF, xF);
        dF.normalizeFromLength(nF);
        const BF = gF.Dot(EF, dF),
          AF = ZF.wl[7];
        AF.wT(hF).addInPlace(EF.scaleInPlace(nF * BF)), XF.wT(AF).ZKF(xF), JF = LF.length(), LF.normalizeFromLength(JF);
        let UF = gF.Dot(XF, LF) / Math.max(JF, HF.b);
        return UF = (0, tF.Clamp)(UF, 0, 1), AF.wT(xF).addInPlace(LF.scaleInPlace(UF * JF)), vF.wT(AF), gF.Distance(FF, AF)
      }
      static Center(FF, jF) {
        return gF.CenterToRef(FF, jF, gF.Zero())
      }
      static CenterToRef(FF, jF, pF) {
        return pF.FpF((FF._x + jF._x) / 2, (FF._y + jF._y) / 2, (FF._z + jF._z) / 2)
      }
      static RotationFromAxis(FF, jF, pF) {
        const HF = new gF;
        return gF.RotationFromAxisToRef(FF, jF, pF, HF), HF
      }
      static RotationFromAxisToRef(FF, jF, pF, HF) {
        const oF = ZF.Quaternion[0];
        return lF.RotationQuaternionFromAxisToRef(FF, jF, pF, oF), oF.toEulerAnglesToRef(HF), HF
      }
    }
    gF._V8PerformanceHack = new gF(.5, .5, .5), gF._UpReadOnly = gF.Up(), gF._DownReadOnly = gF.Down(), gF._LeftHandedForwardReadOnly = gF.Forward(!1), gF._RightHandedForwardReadOnly = gF.Forward(!0), gF._LeftHandedBackwardReadOnly = gF.Backward(!1), gF._RightHandedBackwardReadOnly = gF.Backward(!0), gF._RightReadOnly = gF.Right(), gF._LeftReadOnly = gF.Left(), gF._ZeroReadOnly = gF.Zero(), gF._OneReadOnly = gF.One();
    class iF {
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
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = FF, this._y = jF, this._z = pF, this._w = HF
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let FF = CF(this._x);
        return FF = 397 * FF ^ CF(this._y), FF = 397 * FF ^ CF(this._z), FF = 397 * FF ^ CF(this._w), FF
      }
      RvF() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(FF, jF) {
        return void 0 === jF && (jF = 0), FF[jF] = this._x, FF[jF + 1] = this._y, FF[jF + 2] = this._z, FF[jF + 3] = this._w, this
      }
      vq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return iF.FromArrayToRef(FF, jF, this), this
      }
      addInPlace(FF) {
        return this.x += FF._x, this.y += FF._y, this.z += FF._z, this.w += FF._w, this
      }
      addInPlaceFromFloats(FF, jF, pF, HF) {
        return this.x += FF, this.y += jF, this.z += pF, this.w += HF, this
      }
      add(FF) {
        return new iF(this._x + FF.x, this._y + FF.y, this._z + FF.z, this._w + FF.w)
      }
      addToRef(FF, jF) {
        return jF.x = this._x + FF.x, jF.y = this._y + FF.y, jF.z = this._z + FF.z, jF.w = this._w + FF.w, jF
      }
      ZKF(FF) {
        return this.x -= FF.x, this.y -= FF.y, this.z -= FF.z, this.w -= FF.w, this
      }
      subtract(FF) {
        return new iF(this._x - FF.x, this._y - FF.y, this._z - FF.z, this._w - FF.w)
      }
      subtractToRef(FF, jF) {
        return jF.x = this._x - FF.x, jF.y = this._y - FF.y, jF.z = this._z - FF.z, jF.w = this._w - FF.w, jF
      }
      subtractFromFloats(FF, jF, pF, HF) {
        return new iF(this._x - FF, this._y - jF, this._z - pF, this._w - HF)
      }
      subtractFromFloatsToRef(FF, jF, pF, HF, oF) {
        return oF.x = this._x - FF, oF.y = this._y - jF, oF.z = this._z - pF, oF.w = this._w - HF, oF
      }
      wi() {
        return new iF(-this._x, -this._y, -this._z, -this._w)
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
        return new iF(this._x * FF, this._y * FF, this._z * FF, this._w * FF)
      }
      scaleToRef(FF, jF) {
        return jF.x = this._x * FF, jF.y = this._y * FF, jF.z = this._z * FF, jF.w = this._w * FF, jF
      }
      scaleAndAddToRef(FF, jF) {
        return jF.x += this._x * FF, jF.y += this._y * FF, jF.z += this._z * FF, jF.w += this._w * FF, jF
      }
      equals(FF) {
        return FF && this._x === FF.x && this._y === FF.y && this._z === FF.z && this._w === FF.w
      }
      equalsWithEpsilon(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.b;
        return FF && (0, tF.WithinEpsilon)(this._x, FF.x, jF) && (0, tF.WithinEpsilon)(this._y, FF.y, jF) && (0, tF.WithinEpsilon)(this._z, FF.z, jF) && (0, tF.WithinEpsilon)(this._w, FF.w, jF)
      }
      wKF(FF, jF, pF, HF) {
        return this._x === FF && this._y === jF && this._z === pF && this._w === HF
      }
      multiplyInPlace(FF) {
        return this.x *= FF.x, this.y *= FF.y, this.z *= FF.z, this.w *= FF.w, this
      }
      multiply(FF) {
        return new iF(this._x * FF.x, this._y * FF.y, this._z * FF.z, this._w * FF.w)
      }
      multiplyToRef(FF, jF) {
        return jF.x = this._x * FF.x, jF.y = this._y * FF.y, jF.z = this._z * FF.z, jF.w = this._w * FF.w, jF
      }
      multiplyByFloats(FF, jF, pF, HF) {
        return new iF(this._x * FF, this._y * jF, this._z * pF, this._w * HF)
      }
      divide(FF) {
        return new iF(this._x / FF.x, this._y / FF.y, this._z / FF.z, this._w / FF.w)
      }
      divideToRef(FF, jF) {
        return jF.x = this._x / FF.x, jF.y = this._y / FF.y, jF.z = this._z / FF.z, jF.w = this._w / FF.w, jF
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
      minimizeInPlaceFromFloats(FF, jF, pF, HF) {
        return this.x = Math.min(FF, this._x), this.y = Math.min(jF, this._y), this.z = Math.min(pF, this._z), this.w = Math.min(HF, this._w), this
      }
      maximizeInPlaceFromFloats(FF, jF, pF, HF) {
        return this.x = Math.max(FF, this._x), this.y = Math.max(jF, this._y), this.z = Math.max(pF, this._z), this.w = Math.max(HF, this._w), this
      }
      floorToRef(FF) {
        return FF.x = Math.floor(this._x), FF.y = Math.floor(this._y), FF.z = Math.floor(this._z), FF.w = Math.floor(this._w), FF
      }
      floor() {
        return new iF(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(FF) {
        return FF.x = this._x - Math.floor(this._x), FF.y = this._y - Math.floor(this._y), FF.z = this._z - Math.floor(this._z), FF.w = this._w - Math.floor(this._w), FF
      }
      fract() {
        return new iF(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
        return this.normalizeToRef(new iF)
      }
      normalizeToRef(FF) {
        const jF = this.length();
        return 0 === jF || 1 === jF ? (FF.x = this._x, FF.y = this._y, FF.z = this._z, FF.w = this._w, FF) : this.scaleToRef(1 / jF, FF)
      }
      toVector3() {
        return new gF(this._x, this._y, this._z)
      }
      clone() {
        return new iF(this._x, this._y, this._z, this._w)
      }
      wT(FF) {
        return this.x = FF.x, this.y = FF.y, this.z = FF.z, this.w = FF.w, this
      }
      FpF(FF, jF, pF, HF) {
        return this.x = FF, this.y = jF, this.z = pF, this.w = HF, this
      }
      set(FF, jF, pF, HF) {
        return this.FpF(FF, jF, pF, HF)
      }
      OjF(FF) {
        return this.x = this.y = this.z = this.w = FF, this
      }
      dot(FF) {
        return this._x * FF.x + this._y * FF.y + this._z * FF.z + this._w * FF.w
      }
      static FromArray(FF, jF) {
        return jF || (jF = 0), new iF(FF[jF], FF[jF + 1], FF[jF + 2], FF[jF + 3])
      }
      static FromArrayToRef(FF, jF, pF) {
        return pF.x = FF[jF], pF.y = FF[jF + 1], pF.z = FF[jF + 2], pF.w = FF[jF + 3], pF
      }
      static FromFloatArrayToRef(FF, jF, pF) {
        return iF.FromArrayToRef(FF, jF, pF), pF
      }
      static FromFloatsToRef(FF, jF, pF, HF, oF) {
        return oF.x = FF, oF.y = jF, oF.z = pF, oF.w = HF, oF
      }
      static Zero() {
        return new iF(0, 0, 0, 0)
      }
      static One() {
        return new iF(1, 1, 1, 1)
      }
      static Random() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new iF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
      }
      static RandomToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        return pF.x = (0, tF.RandomRange)(FF, jF), pF.y = (0, tF.RandomRange)(FF, jF), pF.z = (0, tF.RandomRange)(FF, jF), pF.w = (0, tF.RandomRange)(FF, jF), pF
      }
      static Clamp(FF, jF, pF) {
        return iF.ClampToRef(FF, jF, pF, new iF)
      }
      static ClampToRef(FF, jF, pF, HF) {
        return HF.x = (0, tF.Clamp)(FF.x, jF.x, pF.x), HF.y = (0, tF.Clamp)(FF.y, jF.y, pF.y), HF.z = (0, tF.Clamp)(FF.z, jF.z, pF.z), HF.w = (0, tF.Clamp)(FF.w, jF.w, pF.w), HF
      }
      static CheckExtends(FF, jF, pF) {
        jF.minimizeInPlace(FF), pF.maximizeInPlace(FF)
      }
      static get ZeroReadOnly() {
        return iF._ZeroReadOnly
      }
      static Normalize(FF) {
        return iF.NormalizeToRef(FF, new iF)
      }
      static NormalizeToRef(FF, jF) {
        return FF.normalizeToRef(jF), jF
      }
      static Minimize(FF, jF) {
        const pF = new iF;
        return pF.wT(FF), pF.minimizeInPlace(jF), pF
      }
      static Maximize(FF, jF) {
        const pF = new iF;
        return pF.wT(FF), pF.maximizeInPlace(jF), pF
      }
      static Distance(FF, jF) {
        return Math.sqrt(iF.DistanceSquared(FF, jF))
      }
      static DistanceSquared(FF, jF) {
        const pF = FF.x - jF.x,
          HF = FF.y - jF.y,
          oF = FF.z - jF.z,
          vF = FF.w - jF.w;
        return pF * pF + HF * HF + oF * oF + vF * vF
      }
      static Center(FF, jF) {
        return iF.CenterToRef(FF, jF, new iF)
      }
      static CenterToRef(FF, jF, pF) {
        return pF.x = (FF.x + jF.x) / 2, pF.y = (FF.y + jF.y) / 2, pF.z = (FF.z + jF.z) / 2, pF.w = (FF.w + jF.w) / 2, pF
      }
      static TransformCoordinates(FF, jF) {
        return iF.TransformCoordinatesToRef(FF, jF, new iF)
      }
      static TransformCoordinatesToRef(FF, jF, pF) {
        return iF.TransformCoordinatesFromFloatsToRef(FF._x, FF._y, FF._z, jF, pF), pF
      }
      static TransformCoordinatesFromFloatsToRef(FF, jF, pF, HF, oF) {
        const vF = HF.m,
          WF = FF * vF[0] + jF * vF[4] + pF * vF[8] + vF[12],
          tF = FF * vF[1] + jF * vF[5] + pF * vF[9] + vF[13],
          KF = FF * vF[2] + jF * vF[6] + pF * vF[10] + vF[14],
          zF = FF * vF[3] + jF * vF[7] + pF * vF[11] + vF[15];
        return oF.x = WF, oF.y = tF, oF.z = KF, oF.w = zF, oF
      }
      static TransformNormal(FF, jF) {
        return iF.TransformNormalToRef(FF, jF, new iF)
      }
      static TransformNormalToRef(FF, jF, pF) {
        const HF = jF.m,
          oF = FF.x * HF[0] + FF.y * HF[4] + FF.z * HF[8],
          vF = FF.x * HF[1] + FF.y * HF[5] + FF.z * HF[9],
          WF = FF.x * HF[2] + FF.y * HF[6] + FF.z * HF[10];
        return pF.x = oF, pF.y = vF, pF.z = WF, pF.w = FF.w, pF
      }
      static TransformNormalFromFloatsToRef(FF, jF, pF, HF, oF, vF) {
        const WF = oF.m;
        return vF.x = FF * WF[0] + jF * WF[4] + pF * WF[8], vF.y = FF * WF[1] + jF * WF[5] + pF * WF[9], vF.z = FF * WF[2] + jF * WF[6] + pF * WF[10], vF.w = HF, vF
      }
      static FromVector3(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new iF(FF._x, FF._y, FF._z, jF)
      }
      static Dot(FF, jF) {
        return FF.x * jF.x + FF.y * jF.y + FF.z * jF.z + FF.w * jF.w
      }
    }
    iF._V8PerformanceHack = new iF(.5, .5, .5, .5), iF._ZeroReadOnly = iF.Zero();
    class lF {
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
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = FF, this._y = jF, this._z = pF, this._w = HF
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let FF = CF(this._x);
        return FF = 397 * FF ^ CF(this._y), FF = 397 * FF ^ CF(this._z), FF = 397 * FF ^ CF(this._w), FF
      }
      RvF() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[jF] = this._x, FF[jF + 1] = this._y, FF[jF + 2] = this._z, FF[jF + 3] = this._w, this
      }
      vq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return lF.FromArrayToRef(FF, jF, this)
      }
      equals(FF) {
        return FF && this._x === FF._x && this._y === FF._y && this._z === FF._z && this._w === FF._w
      }
      equalsWithEpsilon(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.b;
        return FF && (0, tF.WithinEpsilon)(this._x, FF._x, jF) && (0, tF.WithinEpsilon)(this._y, FF._y, jF) && (0, tF.WithinEpsilon)(this._z, FF._z, jF) && (0, tF.WithinEpsilon)(this._w, FF._w, jF)
      }
      isApprox(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.b;
        return FF && ((0, tF.WithinEpsilon)(this._x, FF._x, jF) && (0, tF.WithinEpsilon)(this._y, FF._y, jF) && (0, tF.WithinEpsilon)(this._z, FF._z, jF) && (0, tF.WithinEpsilon)(this._w, FF._w, jF) || (0, tF.WithinEpsilon)(this._x, -FF._x, jF) && (0, tF.WithinEpsilon)(this._y, -FF._y, jF) && (0, tF.WithinEpsilon)(this._z, -FF._z, jF) && (0, tF.WithinEpsilon)(this._w, -FF._w, jF))
      }
      clone() {
        return new lF(this._x, this._y, this._z, this._w)
      }
      wT(FF) {
        return this._x = FF._x, this._y = FF._y, this._z = FF._z, this._w = FF._w, this._isDirty = !0, this
      }
      FpF(FF, jF, pF, HF) {
        return this._x = FF, this._y = jF, this._z = pF, this._w = HF, this._isDirty = !0, this
      }
      set(FF, jF, pF, HF) {
        return this.FpF(FF, jF, pF, HF)
      }
      OjF(FF) {
        return this.FpF(FF, FF, FF, FF)
      }
      add(FF) {
        return new lF(this._x + FF._x, this._y + FF._y, this._z + FF._z, this._w + FF._w)
      }
      addInPlace(FF) {
        return this._x += FF._x, this._y += FF._y, this._z += FF._z, this._w += FF._w, this._isDirty = !0, this
      }
      addToRef(FF, jF) {
        return jF._x = this._x + FF._x, jF._y = this._y + FF._y, jF._z = this._z + FF._z, jF._w = this._w + FF._w, jF._isDirty = !0, jF
      }
      addInPlaceFromFloats(FF, jF, pF, HF) {
        return this._x += FF, this._y += jF, this._z += pF, this._w += HF, this._isDirty = !0, this
      }
      subtractToRef(FF, jF) {
        return jF._x = this._x - FF._x, jF._y = this._y - FF._y, jF._z = this._z - FF._z, jF._w = this._w - FF._w, jF._isDirty = !0, jF
      }
      subtractFromFloats(FF, jF, pF, HF) {
        return this.subtractFromFloatsToRef(FF, jF, pF, HF, new lF)
      }
      subtractFromFloatsToRef(FF, jF, pF, HF, oF) {
        return oF._x = this._x - FF, oF._y = this._y - jF, oF._z = this._z - pF, oF._w = this._w - HF, oF._isDirty = !0, oF
      }
      subtract(FF) {
        return new lF(this._x - FF._x, this._y - FF._y, this._z - FF._z, this._w - FF._w)
      }
      ZKF(FF) {
        return this._x -= FF._x, this._y -= FF._y, this._z -= FF._z, this._w -= FF._w, this._isDirty = !0, this
      }
      scale(FF) {
        return new lF(this._x * FF, this._y * FF, this._z * FF, this._w * FF)
      }
      scaleToRef(FF, jF) {
        return jF._x = this._x * FF, jF._y = this._y * FF, jF._z = this._z * FF, jF._w = this._w * FF, jF._isDirty = !0, jF
      }
      scaleInPlace(FF) {
        return this._x *= FF, this._y *= FF, this._z *= FF, this._w *= FF, this._isDirty = !0, this
      }
      scaleAndAddToRef(FF, jF) {
        return jF._x += this._x * FF, jF._y += this._y * FF, jF._z += this._z * FF, jF._w += this._w * FF, jF._isDirty = !0, jF
      }
      multiply(FF) {
        const jF = new lF(0, 0, 0, 1);
        return this.multiplyToRef(FF, jF), jF
      }
      multiplyToRef(FF, jF) {
        const pF = this._x * FF._w + this._y * FF._z - this._z * FF._y + this._w * FF._x,
          HF = -this._x * FF._z + this._y * FF._w + this._z * FF._x + this._w * FF._y,
          oF = this._x * FF._y - this._y * FF._x + this._z * FF._w + this._w * FF._z,
          vF = -this._x * FF._x - this._y * FF._y - this._z * FF._z + this._w * FF._w;
        return jF.FpF(pF, HF, oF, vF), jF
      }
      multiplyInPlace(FF) {
        return this.multiplyToRef(FF, this)
      }
      multiplyByFloats(FF, jF, pF, HF) {
        return this._x *= FF, this._y *= jF, this._z *= pF, this._w *= HF, this._isDirty = !0, this
      }
      divide(FF) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(FF, jF) {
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
      wi() {
        return this.negateToRef(new lF)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(FF) {
        return FF._x = -this._x, FF._y = -this._y, FF._z = -this._z, FF._w = -this._w, FF._isDirty = !0, FF
      }
      wKF(FF, jF, pF, HF) {
        return this._x === FF && this._y === jF && this._z === pF && this._w === HF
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
        return FF.FpF(-this._x, -this._y, -this._z, this._w), FF
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new lF(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const FF = this.conjugate(),
          jF = this.lengthSquared();
        return 0 == jF || 1 == jF || FF.scaleInPlace(1 / jF), FF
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
        const FF = new lF(0, 0, 0, 1);
        return this.normalizeToRef(FF), FF
      }
      normalizeToRef(FF) {
        const jF = this.length();
        return 0 === jF || 1 === jF ? FF.FpF(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / jF, FF)
      }
      toEulerAngles() {
        const FF = gF.Zero();
        return this.toEulerAnglesToRef(FF), FF
      }
      toEulerAnglesToRef(FF) {
        const jF = this._z,
          pF = this._x,
          HF = this._y,
          oF = this._w,
          vF = HF * jF - pF * oF,
          WF = .4999999;
        if (vF < -WF) FF._y = 2 * Math.atan2(HF, oF), FF._x = Math.PI / 2, FF._z = 0, FF._isDirty = !0;
        else if (vF > WF) FF._y = 2 * Math.atan2(HF, oF), FF._x = -Math.PI / 2, FF._z = 0, FF._isDirty = !0;
        else {
          const WF = oF * oF,
            tF = jF * jF,
            KF = pF * pF,
            zF = HF * HF;
          FF._z = Math.atan2(2 * (pF * HF + jF * oF), -tF - KF + zF + WF), FF._x = Math.asin(-2 * vF), FF._y = Math.atan2(2 * (jF * pF + HF * oF), tF - KF - zF + WF), FF._isDirty = !0
        }
        return FF
      }
      toAlphaBetaGammaToRef(FF) {
        const jF = this._z,
          pF = this._x,
          HF = this._y,
          oF = this._w,
          vF = Math.sqrt(pF * pF + HF * HF),
          WF = Math.sqrt(jF * jF + oF * oF),
          tF = 2 * Math.atan2(vF, WF),
          KF = 2 * Math.atan2(jF, oF),
          zF = 2 * Math.atan2(HF, pF),
          CF = (KF + zF) / 2,
          qF = (KF - zF) / 2;
        return FF.set(qF, tF, CF), FF
      }
      toRotationMatrix(FF) {
        return sF.FromQuaternionToRef(this, FF), FF
      }
      fromRotationMatrix(FF) {
        return lF.FromRotationMatrixToRef(FF, this), this
      }
      dot(FF) {
        return this._x * FF._x + this._y * FF._y + this._z * FF._z + this._w * FF._w
      }
      toAxisAngle() {
        const FF = gF.Zero();
        return {
          axis: FF,
          angle: this.toAxisAngleToRef(FF)
        }
      }
      toAxisAngleToRef(FF) {
        let jF;
        const pF = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          HF = this._w;
        return pF > 0 ? (jF = 2 * Math.atan2(pF, HF), FF.set(this._x / pF, this._y / pF, this._z / pF)) : (jF = 0, FF.set(1, 0, 0)), jF
      }
      static FromRotationMatrix(FF) {
        const jF = new lF;
        return lF.FromRotationMatrixToRef(FF, jF), jF
      }
      static FromRotationMatrixToRef(FF, jF) {
        const pF = FF.m,
          HF = pF[0],
          oF = pF[4],
          vF = pF[8],
          WF = pF[1],
          tF = pF[5],
          KF = pF[9],
          zF = pF[2],
          CF = pF[6],
          qF = pF[10],
          gF = HF + tF + qF;
        let iF;
        return gF > 0 ? (iF = .5 / Math.sqrt(gF + 1), jF._w = .25 / iF, jF._x = (CF - KF) * iF, jF._y = (vF - zF) * iF, jF._z = (WF - oF) * iF, jF._isDirty = !0) : HF > tF && HF > qF ? (iF = 2 * Math.sqrt(1 + HF - tF - qF), jF._w = (CF - KF) / iF, jF._x = .25 * iF, jF._y = (oF + WF) / iF, jF._z = (vF + zF) / iF, jF._isDirty = !0) : tF > qF ? (iF = 2 * Math.sqrt(1 + tF - HF - qF), jF._w = (vF - zF) / iF, jF._x = (oF + WF) / iF, jF._y = .25 * iF, jF._z = (KF + CF) / iF, jF._isDirty = !0) : (iF = 2 * Math.sqrt(1 + qF - HF - tF), jF._w = (WF - oF) / iF, jF._x = (vF + zF) / iF, jF._y = (KF + CF) / iF, jF._z = .25 * iF, jF._isDirty = !0), jF
      }
      static Dot(FF, jF) {
        return FF._x * jF._x + FF._y * jF._y + FF._z * jF._z + FF._w * jF._w
      }
      static AreClose(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const HF = lF.Dot(FF, jF);
        return 1 - HF * HF <= pF
      }
      static SmoothToRef(FF, jF, pF, HF, oF) {
        let vF = 0 === HF ? 1 : pF / HF;
        return vF = (0, tF.Clamp)(vF, 0, 1), lF.SlerpToRef(FF, jF, vF, oF), oF
      }
      static Zero() {
        return new lF(0, 0, 0, 0)
      }
      static Inverse(FF) {
        return new lF(-FF._x, -FF._y, -FF._z, FF._w)
      }
      static InverseToRef(FF, jF) {
        return jF.set(-FF._x, -FF._y, -FF._z, FF._w), jF
      }
      static Identity() {
        return new lF(0, 0, 0, 1)
      }
      static IsIdentity(FF) {
        return FF && 0 === FF._x && 0 === FF._y && 0 === FF._z && 1 === FF._w
      }
      static RotationAxis(FF, jF) {
        return lF.RotationAxisToRef(FF, jF, new lF)
      }
      static RotationAxisToRef(FF, jF, pF) {
        pF._w = Math.cos(jF / 2);
        const HF = Math.sin(jF / 2) / FF.length();
        return pF._x = FF._x * HF, pF._y = FF._y * HF, pF._z = FF._z * HF, pF._isDirty = !0, pF
      }
      static FromArray(FF, jF) {
        return jF || (jF = 0), new lF(FF[jF], FF[jF + 1], FF[jF + 2], FF[jF + 3])
      }
      static FromArrayToRef(FF, jF, pF) {
        return pF._x = FF[jF], pF._y = FF[jF + 1], pF._z = FF[jF + 2], pF._w = FF[jF + 3], pF._isDirty = !0, pF
      }
      static FromFloatsToRef(FF, jF, pF, HF, oF) {
        return oF.FpF(FF, jF, pF, HF), oF
      }
      static FromEulerAngles(FF, jF, pF) {
        const HF = new lF;
        return lF.RotationYawPitchRollToRef(jF, FF, pF, HF), HF
      }
      static FromEulerAnglesToRef(FF, jF, pF, HF) {
        return lF.RotationYawPitchRollToRef(jF, FF, pF, HF), HF
      }
      static FromEulerVector(FF) {
        const jF = new lF;
        return lF.RotationYawPitchRollToRef(FF._y, FF._x, FF._z, jF), jF
      }
      static FromEulerVectorToRef(FF, jF) {
        return lF.RotationYawPitchRollToRef(FF._y, FF._x, FF._z, jF), jF
      }
      static FromUnitVectorsToRef(FF, jF, pF) {
        let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HF.b;
        const vF = gF.Dot(FF, jF) + 1;
        return vF < oF ? Math.abs(FF.x) > Math.abs(FF.z) ? pF.set(-FF.y, FF.x, 0, 0) : pF.set(0, -FF.z, FF.y, 0) : (gF.CrossToRef(FF, jF, yF.wl[0]), pF.set(yF.wl[0].x, yF.wl[0].y, yF.wl[0].z, vF)), pF.normalize()
      }
      static RotationYawPitchRoll(FF, jF, pF) {
        const HF = new lF;
        return lF.RotationYawPitchRollToRef(FF, jF, pF, HF), HF
      }
      static RotationYawPitchRollToRef(FF, jF, pF, HF) {
        const oF = .5 * pF,
          vF = .5 * jF,
          WF = .5 * FF,
          tF = Math.sin(oF),
          KF = Math.cos(oF),
          zF = Math.sin(vF),
          CF = Math.cos(vF),
          qF = Math.sin(WF),
          gF = Math.cos(WF);
        return HF._x = gF * zF * KF + qF * CF * tF, HF._y = qF * CF * KF - gF * zF * tF, HF._z = gF * CF * tF - qF * zF * KF, HF._w = gF * CF * KF + qF * zF * tF, HF._isDirty = !0, HF
      }
      static RotationAlphaBetaGamma(FF, jF, pF) {
        const HF = new lF;
        return lF.RotationAlphaBetaGammaToRef(FF, jF, pF, HF), HF
      }
      static RotationAlphaBetaGammaToRef(FF, jF, pF, HF) {
        const oF = .5 * (pF + FF),
          vF = .5 * (pF - FF),
          WF = .5 * jF;
        return HF._x = Math.cos(vF) * Math.sin(WF), HF._y = Math.sin(vF) * Math.sin(WF), HF._z = Math.sin(oF) * Math.cos(WF), HF._w = Math.cos(oF) * Math.cos(WF), HF._isDirty = !0, HF
      }
      static RotationQuaternionFromAxis(FF, jF, pF) {
        const HF = new lF(0, 0, 0, 0);
        return lF.RotationQuaternionFromAxisToRef(FF, jF, pF, HF), HF
      }
      static RotationQuaternionFromAxisToRef(FF, jF, pF, HF) {
        const oF = ZF.Matrix[0];
        return FF = FF.normalizeToRef(ZF.wl[0]), jF = jF.normalizeToRef(ZF.wl[1]), pF = pF.normalizeToRef(ZF.wl[2]), sF.FromXYZAxesToRef(FF, jF, pF, oF), lF.FromRotationMatrixToRef(oF, HF), HF
      }
      static FromLookDirectionLH(FF, jF) {
        const pF = new lF;
        return lF.FromLookDirectionLHToRef(FF, jF, pF), pF
      }
      static FromLookDirectionLHToRef(FF, jF, pF) {
        const HF = ZF.Matrix[0];
        return sF.LookDirectionLHToRef(FF, jF, HF), lF.FromRotationMatrixToRef(HF, pF), pF
      }
      static FromLookDirectionRH(FF, jF) {
        const pF = new lF;
        return lF.FromLookDirectionRHToRef(FF, jF, pF), pF
      }
      static FromLookDirectionRHToRef(FF, jF, pF) {
        const HF = ZF.Matrix[0];
        return sF.LookDirectionRHToRef(FF, jF, HF), lF.FromRotationMatrixToRef(HF, pF)
      }
      static Slerp(FF, jF, pF) {
        const HF = lF.Identity();
        return lF.SlerpToRef(FF, jF, pF, HF), HF
      }
      static SlerpToRef(FF, jF, pF, HF) {
        let oF, vF, WF = FF._x * jF._x + FF._y * jF._y + FF._z * jF._z + FF._w * jF._w,
          tF = !1;
        if (WF < 0 && (tF = !0, WF = -WF), WF > .999999) vF = 1 - pF, oF = tF ? -pF : pF;
        else {
          const FF = Math.acos(WF),
            jF = 1 / Math.sin(FF);
          vF = Math.sin((1 - pF) * FF) * jF, oF = tF ? -Math.sin(pF * FF) * jF : Math.sin(pF * FF) * jF
        }
        return HF._x = vF * FF._x + oF * jF._x, HF._y = vF * FF._y + oF * jF._y, HF._z = vF * FF._z + oF * jF._z, HF._w = vF * FF._w + oF * jF._w, HF._isDirty = !0, HF
      }
      static Hermite(FF, jF, pF, HF, oF) {
        const vF = oF * oF,
          WF = oF * vF,
          tF = 2 * WF - 3 * vF + 1,
          KF = -2 * WF + 3 * vF,
          zF = WF - 2 * vF + oF,
          CF = WF - vF,
          qF = FF._x * tF + pF._x * KF + jF._x * zF + HF._x * CF,
          gF = FF._y * tF + pF._y * KF + jF._y * zF + HF._y * CF,
          iF = FF._z * tF + pF._z * KF + jF._z * zF + HF._z * CF,
          sF = FF._w * tF + pF._w * KF + jF._w * zF + HF._w * CF;
        return new lF(qF, gF, iF, sF)
      }
      static Hermite1stDerivative(FF, jF, pF, HF, oF) {
        const vF = new lF;
        return this.Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF), vF
      }
      static Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF) {
        const WF = oF * oF;
        return vF._x = 6 * (WF - oF) * FF._x + (3 * WF - 4 * oF + 1) * jF._x + 6 * (-WF + oF) * pF._x + (3 * WF - 2 * oF) * HF._x, vF._y = 6 * (WF - oF) * FF._y + (3 * WF - 4 * oF + 1) * jF._y + 6 * (-WF + oF) * pF._y + (3 * WF - 2 * oF) * HF._y, vF._z = 6 * (WF - oF) * FF._z + (3 * WF - 4 * oF + 1) * jF._z + 6 * (-WF + oF) * pF._z + (3 * WF - 2 * oF) * HF._z, vF._w = 6 * (WF - oF) * FF._w + (3 * WF - 4 * oF + 1) * jF._w + 6 * (-WF + oF) * pF._w + (3 * WF - 2 * oF) * HF._w, vF._isDirty = !0, vF
      }
      static Normalize(FF) {
        const jF = lF.Zero();
        return lF.NormalizeToRef(FF, jF), jF
      }
      static NormalizeToRef(FF, jF) {
        return FF.normalizeToRef(jF), jF
      }
      static Clamp(FF, jF, pF) {
        const HF = new lF;
        return lF.ClampToRef(FF, jF, pF, HF), HF
      }
      static ClampToRef(FF, jF, pF, HF) {
        return HF.FpF((0, tF.Clamp)(FF.x, jF.x, pF.x), (0, tF.Clamp)(FF.y, jF.y, pF.y), (0, tF.Clamp)(FF.z, jF.z, pF.z), (0, tF.Clamp)(FF.w, jF.w, pF.w))
      }
      static Random() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new lF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
      }
      static RandomToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).FpF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(FF, jF) {
        return Math.sqrt(lF.DistanceSquared(FF, jF))
      }
      static DistanceSquared(FF, jF) {
        const pF = FF.x - jF.x,
          HF = FF.y - jF.y,
          oF = FF.z - jF.z,
          vF = FF.w - jF.w;
        return pF * pF + HF * HF + oF * oF + vF * vF
      }
      static Center(FF, jF) {
        return lF.CenterToRef(FF, jF, lF.Zero())
      }
      static CenterToRef(FF, jF, pF) {
        return pF.FpF((FF.x + jF.x) / 2, (FF.y + jF.y) / 2, (FF.z + jF.z) / 2, (FF.w + jF.w) / 2)
      }
    }
    lF._V8PerformanceHack = new lF(.5, .5, .5, .5);
    class sF {
      static get Use64Bits() {
        return vF.d.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = KF.n._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = FF, this._isIdentity3x2 = FF || pF, this._isIdentityDirty = !this._isIdentity && jF, this._isIdentity3x2Dirty = !this._isIdentity3x2 && HF
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, vF.d.MatrixTrackPrecisionChange && vF.d.MatrixTrackedMatrices.push(this), this._m = new vF.d.MatrixCurrentType(16), this.markAsUpdated()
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
          jF = FF[0],
          pF = FF[1],
          HF = FF[2],
          oF = FF[3],
          vF = FF[4],
          WF = FF[5],
          tF = FF[6],
          KF = FF[7],
          zF = FF[8],
          CF = FF[9],
          qF = FF[10],
          gF = FF[11],
          iF = FF[12],
          lF = FF[13],
          sF = FF[14],
          ZF = FF[15],
          yF = qF * ZF - sF * gF,
          JF = CF * ZF - lF * gF,
          RF = CF * sF - lF * qF,
          DF = zF * ZF - iF * gF,
          hF = zF * sF - qF * iF,
          bF = zF * lF - iF * CF;
        return jF * +(WF * yF - tF * JF + KF * RF) + pF * -(vF * yF - tF * DF + KF * hF) + HF * +(vF * JF - WF * DF + KF * bF) + oF * -(vF * RF - WF * hF + tF * bF)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!FF) return this._m;
        const pF = this._m;
        for (let HF = 0; HF < 16; HF++) FF[jF + HF] = pF[HF];
        return this
      }
      RvF() {
        return this._m
      }
      vq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return sF.FromArrayToRef(FF, jF, this)
      }
      FpF() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        return sF.FromArrayToRef(jF, 0, this)
      }
      set() {
        const FF = this._m;
        for (let jF = 0; jF < 16; jF++) FF[jF] = jF < 0 || arguments.length <= jF ? void 0 : arguments[jF];
        return this.markAsUpdated(), this
      }
      OjF(FF) {
        const jF = this._m;
        for (let pF = 0; pF < 16; pF++) jF[pF] = FF;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return sF.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(FF) {
        const jF = new sF;
        return this.addToRef(FF, jF), jF
      }
      addToRef(FF, jF) {
        const pF = this._m,
          HF = jF._m,
          oF = FF.m;
        for (let vF = 0; vF < 16; vF++) HF[vF] = pF[vF] + oF[vF];
        return jF.markAsUpdated(), jF
      }
      addToSelf(FF) {
        const jF = this._m,
          pF = FF.m;
        return jF[0] += pF[0], jF[1] += pF[1], jF[2] += pF[2], jF[3] += pF[3], jF[4] += pF[4], jF[5] += pF[5], jF[6] += pF[6], jF[7] += pF[7], jF[8] += pF[8], jF[9] += pF[9], jF[10] += pF[10], jF[11] += pF[11], jF[12] += pF[12], jF[13] += pF[13], jF[14] += pF[14], jF[15] += pF[15], this.markAsUpdated(), this
      }
      addInPlace(FF) {
        const jF = this._m,
          pF = FF.m;
        for (let HF = 0; HF < 16; HF++) jF[HF] += pF[HF];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const FF = this._m;
        for (let jF = 0; jF < 16; jF++) FF[jF] += jF < 0 || arguments.length <= jF ? void 0 : arguments[jF];
        return this.markAsUpdated(), this
      }
      subtract(FF) {
        const jF = this._m,
          pF = FF.m;
        for (let HF = 0; HF < 16; HF++) jF[HF] -= pF[HF];
        return this.markAsUpdated(), this
      }
      subtractToRef(FF, jF) {
        const pF = this._m,
          HF = FF.m,
          oF = jF._m;
        for (let vF = 0; vF < 16; vF++) oF[vF] = pF[vF] - HF[vF];
        return jF.markAsUpdated(), jF
      }
      ZKF(FF) {
        const jF = this._m,
          pF = FF.m;
        for (let HF = 0; HF < 16; HF++) jF[HF] -= pF[HF];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        return this.subtractFromFloatsToRef(...jF, new sF)
      }
      subtractFromFloatsToRef() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        const HF = jF.pop(),
          oF = this._m,
          vF = HF._m,
          WF = jF;
        for (let tF = 0; tF < 16; tF++) vF[tF] = oF[tF] - WF[tF];
        return HF.markAsUpdated(), HF
      }
      invertToRef(FF) {
        return !0 === this._isIdentity ? (sF.IdentityToRef(FF), FF) : ((0, KF.i)(this, FF.RvF()) ? FF.markAsUpdated() : FF.wT(this), FF)
      }
      addAtIndex(FF, jF) {
        return this._m[FF] += jF, this.markAsUpdated(), this
      }
      multiplyAtIndex(FF, jF) {
        return this._m[FF] *= jF, this.markAsUpdated(), this
      }
      setTranslationFromFloats(FF, jF, pF) {
        return this._m[12] = FF, this._m[13] = jF, this._m[14] = pF, this.markAsUpdated(), this
      }
      addTranslationFromFloats(FF, jF, pF) {
        return this._m[12] += FF, this._m[13] += jF, this._m[14] += pF, this.markAsUpdated(), this
      }
      setTranslation(FF) {
        return this.setTranslationFromFloats(FF._x, FF._y, FF._z)
      }
      getTranslation() {
        return new gF(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(FF) {
        return FF.x = this._m[12], FF.y = this._m[13], FF.z = this._m[14], FF
      }
      removeRotationAndScaling() {
        const FF = this.m;
        return sF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF[12], FF[13], FF[14], FF[15], this), this._updateIdentityStatus(0 === FF[12] && 0 === FF[13] && 0 === FF[14] && 1 === FF[15]), this
      }
      wT(FF) {
        FF.copyToArray(this._m);
        const jF = FF;
        return this.updateFlag = jF.updateFlag, this._updateIdentityStatus(jF._isIdentity, jF._isIdentityDirty, jF._isIdentity3x2, jF._isIdentity3x2Dirty), this
      }
      copyToArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, KF.e)(this, FF, jF), this
      }
      multiply(FF) {
        const jF = new sF;
        return this.multiplyToRef(FF, jF), jF
      }
      multiplyInPlace(FF) {
        const jF = this._m,
          pF = FF.m;
        for (let HF = 0; HF < 16; HF++) jF[HF] *= pF[HF];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const FF = this._m;
        for (let jF = 0; jF < 16; jF++) FF[jF] *= jF < 0 || arguments.length <= jF ? void 0 : arguments[jF];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        const HF = jF.pop(),
          oF = this._m,
          vF = HF._m,
          WF = jF;
        for (let tF = 0; tF < 16; tF++) vF[tF] = oF[tF] * WF[tF];
        return HF.markAsUpdated(), HF
      }
      multiplyToRef(FF, jF) {
        return this._isIdentity ? (jF.wT(FF), jF) : FF._isIdentity ? (jF.wT(this), jF) : (this.multiplyToArray(FF, jF._m, 0), jF.markAsUpdated(), jF)
      }
      multiplyToArray(FF, jF, pF) {
        return (0, KF.p)(this, FF, jF, pF), this
      }
      divide(FF) {
        return this.divideToRef(FF, new sF)
      }
      divideToRef(FF, jF) {
        const pF = this._m,
          HF = FF.m,
          oF = jF._m;
        for (let vF = 0; vF < 16; vF++) oF[vF] = pF[vF] / HF[vF];
        return jF.markAsUpdated(), jF
      }
      divideInPlace(FF) {
        const jF = this._m,
          pF = FF.m;
        for (let HF = 0; HF < 16; HF++) jF[HF] /= pF[HF];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(FF) {
        const jF = this._m,
          pF = FF.m;
        for (let HF = 0; HF < 16; HF++) jF[HF] = Math.min(jF[HF], pF[HF]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const FF = this._m;
        for (let jF = 0; jF < 16; jF++) FF[jF] = Math.min(FF[jF], jF < 0 || arguments.length <= jF ? void 0 : arguments[jF]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(FF) {
        const jF = this._m,
          pF = FF.m;
        for (let HF = 0; HF < 16; HF++) jF[HF] = Math.max(jF[HF], pF[HF]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const FF = this._m;
        for (let jF = 0; jF < 16; jF++) FF[jF] = Math.max(FF[jF], jF < 0 || arguments.length <= jF ? void 0 : arguments[jF]);
        return this.markAsUpdated(), this
      }
      wi() {
        return this.negateToRef(new sF)
      }
      negateInPlace() {
        const FF = this._m;
        for (let jF = 0; jF < 16; jF++) FF[jF] = -FF[jF];
        return this.markAsUpdated(), this
      }
      negateToRef(FF) {
        const jF = this._m,
          pF = FF._m;
        for (let HF = 0; HF < 16; HF++) pF[HF] = -jF[HF];
        return FF.markAsUpdated(), FF
      }
      equals(FF) {
        const jF = FF;
        if (!jF) return !1;
        if ((this._isIdentity || jF._isIdentity) && !this._isIdentityDirty && !jF._isIdentityDirty) return this._isIdentity && jF._isIdentity;
        const pF = this.m,
          HF = jF.m;
        return pF[0] === HF[0] && pF[1] === HF[1] && pF[2] === HF[2] && pF[3] === HF[3] && pF[4] === HF[4] && pF[5] === HF[5] && pF[6] === HF[6] && pF[7] === HF[7] && pF[8] === HF[8] && pF[9] === HF[9] && pF[10] === HF[10] && pF[11] === HF[11] && pF[12] === HF[12] && pF[13] === HF[13] && pF[14] === HF[14] && pF[15] === HF[15]
      }
      equalsWithEpsilon(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = this._m,
          HF = FF.m;
        for (let oF = 0; oF < 16; oF++)
          if (!(0, tF.WithinEpsilon)(pF[oF], HF[oF], jF)) return !1;
        return !0
      }
      wKF() {
        const FF = this._m;
        for (let jF = 0; jF < 16; jF++)
          if (FF[jF] != (jF < 0 || arguments.length <= jF ? void 0 : arguments[jF])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new sF)
      }
      floorToRef(FF) {
        const jF = this._m,
          pF = FF._m;
        for (let HF = 0; HF < 16; HF++) pF[HF] = Math.floor(jF[HF]);
        return FF.markAsUpdated(), FF
      }
      fract() {
        return this.fractToRef(new sF)
      }
      fractToRef(FF) {
        const jF = this._m,
          pF = FF._m;
        for (let HF = 0; HF < 16; HF++) pF[HF] = jF[HF] - Math.floor(jF[HF]);
        return FF.markAsUpdated(), FF
      }
      clone() {
        const FF = new sF;
        return FF.wT(this), FF
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let FF = CF(this._m[0]);
        for (let jF = 1; jF < 16; jF++) FF = 397 * FF ^ CF(this._m[jF]);
        return FF
      }
      decomposeToTransformNode(FF) {
        return FF.rotationQuaternion = FF.rotationQuaternion || new lF, this.decompose(FF.Xq, FF.rotationQuaternion, FF.position)
      }
      decompose(FF, jF, pF, HF) {
        let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return pF && pF.OjF(0), FF && FF.OjF(1), jF && jF.FpF(0, 0, 0, 1), !0;
        const vF = this._m;
        if (pF && pF.FpF(vF[12], vF[13], vF[14]), (FF = FF || ZF.wl[0]).x = Math.sqrt(vF[0] * vF[0] + vF[1] * vF[1] + vF[2] * vF[2]), FF.y = Math.sqrt(vF[4] * vF[4] + vF[5] * vF[5] + vF[6] * vF[6]), FF.z = Math.sqrt(vF[8] * vF[8] + vF[9] * vF[9] + vF[10] * vF[10]), HF) {
          const jF = (oF ? HF.absoluteScaling.x : HF.Xq.x) < 0 ? -1 : 1,
            pF = (oF ? HF.absoluteScaling.y : HF.Xq.y) < 0 ? -1 : 1,
            vF = (oF ? HF.absoluteScaling.z : HF.Xq.z) < 0 ? -1 : 1;
          FF.x *= jF, FF.y *= pF, FF.z *= vF
        } else this.determinant() <= 0 && (FF.y *= -1);
        if (0 === FF._x || 0 === FF._y || 0 === FF._z) return jF && jF.FpF(0, 0, 0, 1), !1;
        if (jF) {
          const pF = 1 / FF._x,
            HF = 1 / FF._y,
            oF = 1 / FF._z;
          sF.FromValuesToRef(vF[0] * pF, vF[1] * pF, vF[2] * pF, 0, vF[4] * HF, vF[5] * HF, vF[6] * HF, 0, vF[8] * oF, vF[9] * oF, vF[10] * oF, 0, 0, 0, 0, 1, ZF.Matrix[0]), lF.FromRotationMatrixToRef(ZF.Matrix[0], jF)
        }
        return !0
      }
      getRow(FF) {
        if (FF < 0 || FF > 3) return null;
        const jF = 4 * FF;
        return new iF(this._m[jF + 0], this._m[jF + 1], this._m[jF + 2], this._m[jF + 3])
      }
      getRowToRef(FF, jF) {
        if (FF >= 0 && FF <= 3) {
          const pF = 4 * FF;
          jF.x = this._m[pF + 0], jF.y = this._m[pF + 1], jF.z = this._m[pF + 2], jF.w = this._m[pF + 3]
        }
        return jF
      }
      setRow(FF, jF) {
        return this.setRowFromFloats(FF, jF.x, jF.y, jF.z, jF.w)
      }
      transpose() {
        const FF = new sF;
        return sF.TransposeToRef(this, FF), FF
      }
      transposeToRef(FF) {
        return sF.TransposeToRef(this, FF), FF
      }
      setRowFromFloats(FF, jF, pF, HF, oF) {
        if (FF < 0 || FF > 3) return this;
        const vF = 4 * FF;
        return this._m[vF + 0] = jF, this._m[vF + 1] = pF, this._m[vF + 2] = HF, this._m[vF + 3] = oF, this.markAsUpdated(), this
      }
      scale(FF) {
        const jF = new sF;
        return this.scaleToRef(FF, jF), jF
      }
      scaleToRef(FF, jF) {
        for (let pF = 0; pF < 16; pF++) jF._m[pF] = this._m[pF] * FF;
        return jF.markAsUpdated(), jF
      }
      scaleAndAddToRef(FF, jF) {
        for (let pF = 0; pF < 16; pF++) jF._m[pF] += this._m[pF] * FF;
        return jF.markAsUpdated(), jF
      }
      scaleInPlace(FF) {
        const jF = this._m;
        for (let pF = 0; pF < 16; pF++) jF[pF] *= FF;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(FF) {
        const jF = ZF.Matrix[0];
        this.invertToRef(jF), jF.transposeToRef(FF);
        const pF = FF._m;
        return sF.FromValuesToRef(pF[0], pF[1], pF[2], 0, pF[4], pF[5], pF[6], 0, pF[8], pF[9], pF[10], 0, 0, 0, 0, 1, FF), FF
      }
      getRotationMatrix() {
        const FF = new sF;
        return this.getRotationMatrixToRef(FF), FF
      }
      getRotationMatrixToRef(FF) {
        const jF = ZF.wl[0];
        if (!this.decompose(jF)) return sF.IdentityToRef(FF), FF;
        const pF = this._m,
          HF = 1 / jF._x,
          oF = 1 / jF._y,
          vF = 1 / jF._z;
        return sF.FromValuesToRef(pF[0] * HF, pF[1] * HF, pF[2] * HF, 0, pF[4] * oF, pF[5] * oF, pF[6] * oF, 0, pF[8] * vF, pF[9] * vF, pF[10] * vF, 0, 0, 0, 0, 1, FF), FF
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
        return this.multiplyToRef(JF, this), this
      }
      static FromArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = new sF;
        return sF.FromArrayToRef(FF, jF, pF), pF
      }
      static FromArrayToRef(FF, jF, pF) {
        for (let HF = 0; HF < 16; HF++) pF._m[HF] = FF[HF + jF];
        return pF.markAsUpdated(), pF
      }
      static FromFloat32ArrayToRefScaled(FF, jF, pF, HF) {
        return HF._m[0] = FF[0 + jF] * pF, HF._m[1] = FF[1 + jF] * pF, HF._m[2] = FF[2 + jF] * pF, HF._m[3] = FF[3 + jF] * pF, HF._m[4] = FF[4 + jF] * pF, HF._m[5] = FF[5 + jF] * pF, HF._m[6] = FF[6 + jF] * pF, HF._m[7] = FF[7 + jF] * pF, HF._m[8] = FF[8 + jF] * pF, HF._m[9] = FF[9 + jF] * pF, HF._m[10] = FF[10 + jF] * pF, HF._m[11] = FF[11 + jF] * pF, HF._m[12] = FF[12 + jF] * pF, HF._m[13] = FF[13 + jF] * pF, HF._m[14] = FF[14 + jF] * pF, HF._m[15] = FF[15 + jF] * pF, HF.markAsUpdated(), HF
      }
      static get IdentityReadOnly() {
        return sF._IdentityReadOnly
      }
      static FromValuesToRef(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF) {
        const yF = ZF._m;
        yF[0] = FF, yF[1] = jF, yF[2] = pF, yF[3] = HF, yF[4] = oF, yF[5] = vF, yF[6] = WF, yF[7] = tF, yF[8] = KF, yF[9] = zF, yF[10] = CF, yF[11] = qF, yF[12] = gF, yF[13] = iF, yF[14] = lF, yF[15] = sF, ZF.markAsUpdated()
      }
      static FromValues(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, ZF) {
        const yF = new sF,
          JF = yF._m;
        return JF[0] = FF, JF[1] = jF, JF[2] = pF, JF[3] = HF, JF[4] = oF, JF[5] = vF, JF[6] = WF, JF[7] = tF, JF[8] = KF, JF[9] = zF, JF[10] = CF, JF[11] = qF, JF[12] = gF, JF[13] = iF, JF[14] = lF, JF[15] = ZF, yF.markAsUpdated(), yF
      }
      static Compose(FF, jF, pF) {
        const HF = new sF;
        return sF.ComposeToRef(FF, jF, pF, HF), HF
      }
      static ComposeToRef(FF, jF, pF, HF) {
        const oF = HF._m,
          vF = jF._x,
          WF = jF._y,
          tF = jF._z,
          KF = jF._w,
          zF = vF + vF,
          CF = WF + WF,
          qF = tF + tF,
          gF = vF * zF,
          iF = vF * CF,
          lF = vF * qF,
          sF = WF * CF,
          ZF = WF * qF,
          yF = tF * qF,
          JF = KF * zF,
          RF = KF * CF,
          DF = KF * qF,
          hF = FF._x,
          bF = FF._y,
          OF = FF._z;
        return oF[0] = (1 - (sF + yF)) * hF, oF[1] = (iF + DF) * hF, oF[2] = (lF - RF) * hF, oF[3] = 0, oF[4] = (iF - DF) * bF, oF[5] = (1 - (gF + yF)) * bF, oF[6] = (ZF + JF) * bF, oF[7] = 0, oF[8] = (lF + RF) * OF, oF[9] = (ZF - JF) * OF, oF[10] = (1 - (gF + sF)) * OF, oF[11] = 0, oF[12] = pF._x, oF[13] = pF._y, oF[14] = pF._z, oF[15] = 1, HF.markAsUpdated(), HF
      }
      static Identity() {
        const FF = sF.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return FF._updateIdentityStatus(!0), FF
      }
      static IdentityToRef(FF) {
        return sF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, FF), FF._updateIdentityStatus(!0), FF
      }
      static Zero() {
        const FF = sF.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return FF._updateIdentityStatus(!1), FF
      }
      static RotationX(FF) {
        const jF = new sF;
        return sF.RotationXToRef(FF, jF), jF
      }
      static Invert(FF) {
        const jF = new sF;
        return FF.invertToRef(jF), jF
      }
      static RotationXToRef(FF, jF) {
        const pF = Math.sin(FF),
          HF = Math.cos(FF);
        return sF.FromValuesToRef(1, 0, 0, 0, 0, HF, pF, 0, 0, -pF, HF, 0, 0, 0, 0, 1, jF), jF._updateIdentityStatus(1 === HF && 0 === pF), jF
      }
      static RotationY(FF) {
        const jF = new sF;
        return sF.RotationYToRef(FF, jF), jF
      }
      static RotationYToRef(FF, jF) {
        const pF = Math.sin(FF),
          HF = Math.cos(FF);
        return sF.FromValuesToRef(HF, 0, -pF, 0, 0, 1, 0, 0, pF, 0, HF, 0, 0, 0, 0, 1, jF), jF._updateIdentityStatus(1 === HF && 0 === pF), jF
      }
      static RotationZ(FF) {
        const jF = new sF;
        return sF.RotationZToRef(FF, jF), jF
      }
      static RotationZToRef(FF, jF) {
        const pF = Math.sin(FF),
          HF = Math.cos(FF);
        return sF.FromValuesToRef(HF, pF, 0, 0, -pF, HF, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, jF), jF._updateIdentityStatus(1 === HF && 0 === pF), jF
      }
      static RotationAxis(FF, jF) {
        const pF = new sF;
        return sF.RotationAxisToRef(FF, jF, pF), pF
      }
      static RotationAxisToRef(FF, jF, pF) {
        const HF = Math.sin(-jF),
          oF = Math.cos(-jF),
          vF = 1 - oF;
        FF = FF.normalizeToRef(ZF.wl[0]);
        const WF = pF._m;
        return WF[0] = FF._x * FF._x * vF + oF, WF[1] = FF._x * FF._y * vF - FF._z * HF, WF[2] = FF._x * FF._z * vF + FF._y * HF, WF[3] = 0, WF[4] = FF._y * FF._x * vF + FF._z * HF, WF[5] = FF._y * FF._y * vF + oF, WF[6] = FF._y * FF._z * vF - FF._x * HF, WF[7] = 0, WF[8] = FF._z * FF._x * vF - FF._y * HF, WF[9] = FF._z * FF._y * vF + FF._x * HF, WF[10] = FF._z * FF._z * vF + oF, WF[11] = 0, WF[12] = 0, WF[13] = 0, WF[14] = 0, WF[15] = 1, pF.markAsUpdated(), pF
      }
      static RotationAlignToRef(FF, jF, pF) {
        let oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const vF = gF.Dot(jF, FF),
          WF = pF._m;
        if (vF < -1 + HF.b) WF[0] = -1, WF[1] = 0, WF[2] = 0, WF[3] = 0, WF[4] = 0, WF[5] = oF ? 1 : -1, WF[6] = 0, WF[7] = 0, WF[8] = 0, WF[9] = 0, WF[10] = oF ? -1 : 1, WF[11] = 0;
        else {
          const pF = gF.Cross(jF, FF),
            HF = 1 / (1 + vF);
          WF[0] = pF._x * pF._x * HF + vF, WF[1] = pF._y * pF._x * HF - pF._z, WF[2] = pF._z * pF._x * HF + pF._y, WF[3] = 0, WF[4] = pF._x * pF._y * HF + pF._z, WF[5] = pF._y * pF._y * HF + vF, WF[6] = pF._z * pF._y * HF - pF._x, WF[7] = 0, WF[8] = pF._x * pF._z * HF - pF._y, WF[9] = pF._y * pF._z * HF + pF._x, WF[10] = pF._z * pF._z * HF + vF, WF[11] = 0
        }
        return WF[12] = 0, WF[13] = 0, WF[14] = 0, WF[15] = 1, pF.markAsUpdated(), pF
      }
      static RotationYawPitchRoll(FF, jF, pF) {
        const HF = new sF;
        return sF.RotationYawPitchRollToRef(FF, jF, pF, HF), HF
      }
      static RotationYawPitchRollToRef(FF, jF, pF, HF) {
        return lF.RotationYawPitchRollToRef(FF, jF, pF, ZF.Quaternion[0]), ZF.Quaternion[0].toRotationMatrix(HF), HF
      }
      static Scaling(FF, jF, pF) {
        const HF = new sF;
        return sF.ScalingToRef(FF, jF, pF, HF), HF
      }
      static ScalingToRef(FF, jF, pF, HF) {
        return sF.FromValuesToRef(FF, 0, 0, 0, 0, jF, 0, 0, 0, 0, pF, 0, 0, 0, 0, 1, HF), HF._updateIdentityStatus(1 === FF && 1 === jF && 1 === pF), HF
      }
      static Translation(FF, jF, pF) {
        const HF = new sF;
        return sF.TranslationToRef(FF, jF, pF, HF), HF
      }
      static TranslationToRef(FF, jF, pF, HF) {
        return sF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, FF, jF, pF, 1, HF), HF._updateIdentityStatus(0 === FF && 0 === jF && 0 === pF), HF
      }
      static Lerp(FF, jF, pF) {
        const HF = new sF;
        return sF.LerpToRef(FF, jF, pF, HF), HF
      }
      static LerpToRef(FF, jF, pF, HF) {
        const oF = HF._m,
          vF = FF.m,
          WF = jF.m;
        for (let tF = 0; tF < 16; tF++) oF[tF] = vF[tF] * (1 - pF) + WF[tF] * pF;
        return HF.markAsUpdated(), HF
      }
      static DecomposeLerp(FF, jF, pF) {
        const HF = new sF;
        return sF.DecomposeLerpToRef(FF, jF, pF, HF), HF
      }
      static DecomposeLerpToRef(FF, jF, pF, HF) {
        const oF = ZF.wl[0],
          vF = ZF.Quaternion[0],
          WF = ZF.wl[1];
        FF.decompose(oF, vF, WF);
        const tF = ZF.wl[2],
          KF = ZF.Quaternion[1],
          zF = ZF.wl[3];
        jF.decompose(tF, KF, zF);
        const CF = ZF.wl[4];
        gF.LerpToRef(oF, tF, pF, CF);
        const qF = ZF.Quaternion[2];
        lF.SlerpToRef(vF, KF, pF, qF);
        const iF = ZF.wl[5];
        return gF.LerpToRef(WF, zF, pF, iF), sF.ComposeToRef(CF, qF, iF, HF), HF
      }
      static LookAtLH(FF, jF, pF) {
        const HF = new sF;
        return sF.LookAtLHToRef(FF, jF, pF, HF), HF
      }
      static LookAtLHToRef(FF, jF, pF, HF) {
        const oF = ZF.wl[0],
          vF = ZF.wl[1],
          WF = ZF.wl[2];
        jF.subtractToRef(FF, WF), WF.normalize(), gF.CrossToRef(pF, WF, oF);
        const tF = oF.lengthSquared();
        0 === tF ? oF.x = 1 : oF.normalizeFromLength(Math.sqrt(tF)), gF.CrossToRef(WF, oF, vF), vF.normalize();
        const KF = -gF.Dot(oF, FF),
          zF = -gF.Dot(vF, FF),
          CF = -gF.Dot(WF, FF);
        return sF.FromValuesToRef(oF._x, vF._x, WF._x, 0, oF._y, vF._y, WF._y, 0, oF._z, vF._z, WF._z, 0, KF, zF, CF, 1, HF), HF
      }
      static LookAtRH(FF, jF, pF) {
        const HF = new sF;
        return sF.LookAtRHToRef(FF, jF, pF, HF), HF
      }
      static LookAtRHToRef(FF, jF, pF, HF) {
        const oF = ZF.wl[0],
          vF = ZF.wl[1],
          WF = ZF.wl[2];
        FF.subtractToRef(jF, WF), WF.normalize(), gF.CrossToRef(pF, WF, oF);
        const tF = oF.lengthSquared();
        0 === tF ? oF.x = 1 : oF.normalizeFromLength(Math.sqrt(tF)), gF.CrossToRef(WF, oF, vF), vF.normalize();
        const KF = -gF.Dot(oF, FF),
          zF = -gF.Dot(vF, FF),
          CF = -gF.Dot(WF, FF);
        return sF.FromValuesToRef(oF._x, vF._x, WF._x, 0, oF._y, vF._y, WF._y, 0, oF._z, vF._z, WF._z, 0, KF, zF, CF, 1, HF), HF
      }
      static LookDirectionLH(FF, jF) {
        const pF = new sF;
        return sF.LookDirectionLHToRef(FF, jF, pF), pF
      }
      static LookDirectionLHToRef(FF, jF, pF) {
        const HF = ZF.wl[0];
        HF.wT(FF), HF.scaleInPlace(-1);
        const oF = ZF.wl[1];
        return gF.CrossToRef(jF, HF, oF), sF.FromValuesToRef(oF._x, oF._y, oF._z, 0, jF._x, jF._y, jF._z, 0, HF._x, HF._y, HF._z, 0, 0, 0, 0, 1, pF), pF
      }
      static LookDirectionRH(FF, jF) {
        const pF = new sF;
        return sF.LookDirectionRHToRef(FF, jF, pF), pF
      }
      static LookDirectionRHToRef(FF, jF, pF) {
        const HF = ZF.wl[2];
        return gF.CrossToRef(jF, FF, HF), sF.FromValuesToRef(HF._x, HF._y, HF._z, 0, jF._x, jF._y, jF._z, 0, FF._x, FF._y, FF._z, 0, 0, 0, 0, 1, pF), pF
      }
      static OrthoLH(FF, jF, pF, HF, oF) {
        const vF = new sF;
        return sF.OrthoLHToRef(FF, jF, pF, HF, vF, oF), vF
      }
      static OrthoLHToRef(FF, jF, pF, HF, oF, vF) {
        const WF = 2 / FF,
          tF = 2 / jF,
          KF = 2 / (HF - pF),
          zF = -(HF + pF) / (HF - pF);
        return sF.FromValuesToRef(WF, 0, 0, 0, 0, tF, 0, 0, 0, 0, KF, 0, 0, 0, zF, 1, oF), vF && oF.multiplyToRef(JF, oF), oF._updateIdentityStatus(1 === WF && 1 === tF && 1 === KF && 0 === zF), oF
      }
      static OrthoOffCenterLH(FF, jF, pF, HF, oF, vF, WF) {
        const tF = new sF;
        return sF.OrthoOffCenterLHToRef(FF, jF, pF, HF, oF, vF, tF, WF), tF
      }
      static OrthoOffCenterLHToRef(FF, jF, pF, HF, oF, vF, WF, tF) {
        const KF = 2 / (jF - FF),
          zF = 2 / (HF - pF),
          CF = 2 / (vF - oF),
          qF = -(vF + oF) / (vF - oF),
          gF = (FF + jF) / (FF - jF),
          iF = (HF + pF) / (pF - HF);
        return sF.FromValuesToRef(KF, 0, 0, 0, 0, zF, 0, 0, 0, 0, CF, 0, gF, iF, qF, 1, WF), tF && WF.multiplyToRef(JF, WF), WF.markAsUpdated(), WF
      }
      static ObliqueOffCenterLHToRef(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
        const qF = -WF * Math.cos(tF),
          gF = -WF * Math.sin(tF);
        return sF.TranslationToRef(0, 0, -KF, ZF.Matrix[1]), sF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, qF, gF, 1, 0, 0, 0, 0, 1, ZF.Matrix[0]), ZF.Matrix[1].multiplyToRef(ZF.Matrix[0], ZF.Matrix[0]), sF.TranslationToRef(0, 0, KF, ZF.Matrix[1]), ZF.Matrix[0].multiplyToRef(ZF.Matrix[1], ZF.Matrix[0]), sF.OrthoOffCenterLHToRef(FF, jF, pF, HF, oF, vF, zF, CF), ZF.Matrix[0].multiplyToRef(zF, zF), zF
      }
      static OrthoOffCenterRH(FF, jF, pF, HF, oF, vF, WF) {
        const tF = new sF;
        return sF.OrthoOffCenterRHToRef(FF, jF, pF, HF, oF, vF, tF, WF), tF
      }
      static OrthoOffCenterRHToRef(FF, jF, pF, HF, oF, vF, WF, tF) {
        return sF.OrthoOffCenterLHToRef(FF, jF, pF, HF, oF, vF, WF, tF), WF._m[10] *= -1, WF
      }
      static ObliqueOffCenterRHToRef(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
        const qF = WF * Math.cos(tF),
          gF = WF * Math.sin(tF);
        return sF.TranslationToRef(0, 0, KF, ZF.Matrix[1]), sF.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, qF, gF, 1, 0, 0, 0, 0, 1, ZF.Matrix[0]), ZF.Matrix[1].multiplyToRef(ZF.Matrix[0], ZF.Matrix[0]), sF.TranslationToRef(0, 0, -KF, ZF.Matrix[1]), ZF.Matrix[0].multiplyToRef(ZF.Matrix[1], ZF.Matrix[0]), sF.OrthoOffCenterRHToRef(FF, jF, pF, HF, oF, vF, zF, CF), ZF.Matrix[0].multiplyToRef(zF, zF), zF
      }
      static PerspectiveLH(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const WF = new sF,
          tF = 2 * pF / FF,
          KF = 2 * pF / jF,
          zF = (HF + pF) / (HF - pF),
          CF = -2 * HF * pF / (HF - pF),
          qF = Math.tan(vF);
        return sF.FromValuesToRef(tF, 0, 0, 0, 0, KF, 0, qF, 0, 0, zF, 1, 0, 0, CF, 0, WF), oF && WF.multiplyToRef(JF, WF), WF._updateIdentityStatus(!1), WF
      }
      static PerspectiveFovLH(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const tF = new sF;
        return sF.PerspectiveFovLHToRef(FF, jF, pF, HF, tF, !0, oF, vF, WF), tF
      }
      static PerspectiveFovLHToRef(FF, jF, pF, HF, oF) {
        let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const zF = pF,
          CF = HF,
          qF = 1 / Math.tan(.5 * FF),
          gF = vF ? qF / jF : qF,
          iF = vF ? qF : qF * jF,
          lF = KF && 0 === zF ? -1 : 0 !== CF ? (CF + zF) / (CF - zF) : 1,
          ZF = KF && 0 === zF ? 2 * CF : 0 !== CF ? -2 * CF * zF / (CF - zF) : -2 * zF,
          yF = Math.tan(tF);
        return sF.FromValuesToRef(gF, 0, 0, 0, 0, iF, 0, yF, 0, 0, lF, 1, 0, 0, ZF, 0, oF), WF && oF.multiplyToRef(JF, oF), oF._updateIdentityStatus(!1), oF
      }
      static PerspectiveFovReverseLHToRef(FF, jF, pF, HF, oF) {
        let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const KF = 1 / Math.tan(.5 * FF),
          zF = vF ? KF / jF : KF,
          CF = vF ? KF : KF * jF,
          qF = Math.tan(tF);
        return sF.FromValuesToRef(zF, 0, 0, 0, 0, CF, 0, qF, 0, 0, -pF, 1, 0, 0, 1, 0, oF), WF && oF.multiplyToRef(JF, oF), oF._updateIdentityStatus(!1), oF
      }
      static PerspectiveFovRH(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const tF = new sF;
        return sF.PerspectiveFovRHToRef(FF, jF, pF, HF, tF, !0, oF, vF, WF), tF
      }
      static PerspectiveFovRHToRef(FF, jF, pF, HF, oF) {
        let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const zF = pF,
          CF = HF,
          qF = 1 / Math.tan(.5 * FF),
          gF = vF ? qF / jF : qF,
          iF = vF ? qF : qF * jF,
          lF = KF && 0 === zF ? 1 : 0 !== CF ? -(CF + zF) / (CF - zF) : -1,
          ZF = KF && 0 === zF ? 2 * CF : 0 !== CF ? -2 * CF * zF / (CF - zF) : -2 * zF,
          yF = Math.tan(tF);
        return sF.FromValuesToRef(gF, 0, 0, 0, 0, iF, 0, yF, 0, 0, lF, -1, 0, 0, ZF, 0, oF), WF && oF.multiplyToRef(JF, oF), oF._updateIdentityStatus(!1), oF
      }
      static PerspectiveFovReverseRHToRef(FF, jF, pF, HF, oF) {
        let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          WF = arguments.length > 6 ? arguments[6] : void 0,
          tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const KF = 1 / Math.tan(.5 * FF),
          zF = vF ? KF / jF : KF,
          CF = vF ? KF : KF * jF,
          qF = Math.tan(tF);
        return sF.FromValuesToRef(zF, 0, 0, 0, 0, CF, 0, qF, 0, 0, -pF, -1, 0, 0, -1, 0, oF), WF && oF.multiplyToRef(JF, oF), oF._updateIdentityStatus(!1), oF
      }
      static GetFinalMatrix(FF, jF, pF, HF, oF, vF) {
        const WF = FF.width,
          tF = FF.height,
          KF = FF.x,
          zF = FF.y,
          CF = sF.FromValues(WF / 2, 0, 0, 0, 0, -tF / 2, 0, 0, 0, 0, vF - oF, 0, KF + WF / 2, tF / 2 + zF, oF, 1),
          qF = new sF;
        return jF.multiplyToRef(pF, qF), qF.multiplyToRef(HF, qF), qF.multiplyToRef(CF, qF)
      }
      static GetAsMatrix2x2(FF) {
        const jF = FF.m,
          pF = [jF[0], jF[1], jF[4], jF[5]];
        return vF.d.MatrixUse64Bits ? pF : new Float32Array(pF)
      }
      static GetAsMatrix3x3(FF) {
        const jF = FF.m,
          pF = [jF[0], jF[1], jF[2], jF[4], jF[5], jF[6], jF[8], jF[9], jF[10]];
        return vF.d.MatrixUse64Bits ? pF : new Float32Array(pF)
      }
      static Transpose(FF) {
        const jF = new sF;
        return sF.TransposeToRef(FF, jF), jF
      }
      static TransposeToRef(FF, jF) {
        const pF = FF.m,
          HF = pF[0],
          oF = pF[4],
          vF = pF[8],
          WF = pF[12],
          tF = pF[1],
          KF = pF[5],
          zF = pF[9],
          CF = pF[13],
          qF = pF[2],
          gF = pF[6],
          iF = pF[10],
          lF = pF[14],
          sF = pF[3],
          ZF = pF[7],
          yF = pF[11],
          JF = pF[15],
          RF = jF._m;
        return RF[0] = HF, RF[1] = oF, RF[2] = vF, RF[3] = WF, RF[4] = tF, RF[5] = KF, RF[6] = zF, RF[7] = CF, RF[8] = qF, RF[9] = gF, RF[10] = iF, RF[11] = lF, RF[12] = sF, RF[13] = ZF, RF[14] = yF, RF[15] = JF, jF.markAsUpdated(), jF._updateIdentityStatus(FF._isIdentity, FF._isIdentityDirty), jF
      }
      static Reflection(FF) {
        const jF = new sF;
        return sF.ReflectionToRef(FF, jF), jF
      }
      static ReflectionToRef(FF, jF) {
        FF.normalize();
        const pF = FF.normal.x,
          HF = FF.normal.y,
          oF = FF.normal.z,
          vF = -2 * pF,
          WF = -2 * HF,
          tF = -2 * oF;
        return sF.FromValuesToRef(vF * pF + 1, WF * pF, tF * pF, 0, vF * HF, WF * HF + 1, tF * HF, 0, vF * oF, WF * oF, tF * oF + 1, 0, vF * FF.d, WF * FF.d, tF * FF.d, 1, jF), jF
      }
      static FromXYZAxesToRef(FF, jF, pF, HF) {
        return sF.FromValuesToRef(FF._x, FF._y, FF._z, 0, jF._x, jF._y, jF._z, 0, pF._x, pF._y, pF._z, 0, 0, 0, 0, 1, HF), HF
      }
      static FromQuaternionToRef(FF, jF) {
        const pF = FF._x * FF._x,
          HF = FF._y * FF._y,
          oF = FF._z * FF._z,
          vF = FF._x * FF._y,
          WF = FF._z * FF._w,
          tF = FF._z * FF._x,
          KF = FF._y * FF._w,
          zF = FF._y * FF._z,
          CF = FF._x * FF._w;
        return jF._m[0] = 1 - 2 * (HF + oF), jF._m[1] = 2 * (vF + WF), jF._m[2] = 2 * (tF - KF), jF._m[3] = 0, jF._m[4] = 2 * (vF - WF), jF._m[5] = 1 - 2 * (oF + pF), jF._m[6] = 2 * (zF + CF), jF._m[7] = 0, jF._m[8] = 2 * (tF + KF), jF._m[9] = 2 * (zF - CF), jF._m[10] = 1 - 2 * (HF + pF), jF._m[11] = 0, jF._m[12] = 0, jF._m[13] = 0, jF._m[14] = 0, jF._m[15] = 1, jF.markAsUpdated(), jF
      }
    }
    sF._IdentityReadOnly = sF.Identity();
    class ZF {}
    ZF.wl = (0, oF.f)(11, gF.Zero), ZF.Matrix = (0, oF.f)(2, sF.Identity), ZF.Quaternion = (0, oF.f)(3, lF.Zero);
    class yF {}
    yF.Vector2 = (0, oF.f)(3, qF.Zero), yF.wl = (0, oF.f)(13, gF.Zero), yF.Vector4 = (0, oF.f)(3, iF.Zero), yF.Quaternion = (0, oF.f)(3, lF.Zero), yF.Matrix = (0, oF.f)(8, sF.Identity);
    const JF = sF.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let RF = !1;

    function DF() {
      RF || (RF = !0, Object.defineProperties(qF.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(gF.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(iF.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(lF.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(sF.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, zF.d)("BABYLON.Vector2", qF), (0, zF.d)("BABYLON.Vector3", gF), (0, zF.d)("BABYLON.Vector4", iF), (0, zF.d)("BABYLON.Matrix", sF))
    }
  },
  39429: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    const HF = "undefined" !== typeof WeakRef;
    class oF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(FF, jF, pF, HF)
      }
      initialize(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = FF, this.skipNextObservers = jF, this.target = pF, this.currentTarget = HF, this
      }
    }
    class vF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = FF, this.mask = jF, this.scope = pF, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(FF)
      }
    }
    class WF {
      static FromPromise(FF, jF) {
        const pF = new WF;
        return FF.then((FF => {
          pF.notifyObservers(FF)
        })).catch((FF => {
          if (!jF) throw FF;
          jF.notifyObservers(FF)
        })), pF
      }
      get observers() {
        return this._observers
      }
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = jF, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new oF(0), FF && (this._onObserverAdded = FF)
      }
      add(FF) {
        let jF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!FF) return null;
        const oF = new vF(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        oF.unregisterOnNextCall = pF, jF ? this._observers.unshift(oF) : this._observers.push(oF), this._onObserverAdded && this._onObserverAdded(oF), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(oF, this._lastNotifiedValue);
        const WF = HF ? new WeakRef(this) : {
          deref: () => this
        };
        return oF._remove = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const jF = WF.deref();
          jF && (FF ? jF.remove(oF) : jF._remove(oF))
        }, oF
      }
      addOnce(FF) {
        return this.add(FF, void 0, void 0, void 0, !0)
      }
      remove(FF) {
        if (!FF) return !1;
        FF._remove = null;
        return -1 !== this._observers.indexOf(FF) && (this._deferUnregister(FF), !0)
      }
      removeCallback(FF, jF) {
        for (let pF = 0; pF < this._observers.length; pF++) {
          const HF = this._observers[pF];
          if (!HF._willBeUnregistered && (HF.callback === FF && (!jF || jF === HF.scope))) return this._deferUnregister(HF), !0
        }
        return !1
      }
      _deferUnregister(FF) {
        FF._willBeUnregistered || (this._numObserversMarkedAsDeleted++, FF.unregisterOnNextCall = !1, FF._willBeUnregistered = !0, setTimeout((() => {
          this._remove(FF)
        }), 0))
      }
      _remove(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!FF) return !1;
        const pF = this._observers.indexOf(FF);
        return -1 !== pF && (jF && this._numObserversMarkedAsDeleted--, this._observers.splice(pF, 1), !0)
      }
      makeObserverTopPriority(FF) {
        this._remove(FF, !1), this._observers.unshift(FF)
      }
      makeObserverBottomPriority(FF) {
        this._remove(FF, !1), this._observers.push(FF)
      }
      notifyObservers(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 ? arguments[3] : void 0,
          oF = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = FF), !this._observers.length) return !0;
        const vF = this._eventState;
        vF.mask = jF, vF.target = pF, vF.currentTarget = HF, vF.skipNextObservers = !1, vF.lastReturnValue = FF, vF.userInfo = oF;
        for (const WF of this._observers)
          if (!WF._willBeUnregistered && (WF.mask & jF && (WF.unregisterOnNextCall && this._deferUnregister(WF), WF.scope ? vF.lastReturnValue = WF.callback.apply(WF.scope, [FF, vF]) : vF.lastReturnValue = WF.callback(FF, vF)), vF.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = jF), FF._willBeUnregistered) return;
        const HF = this._eventState;
        HF.mask = pF, HF.skipNextObservers = !1, FF.unregisterOnNextCall && this._deferUnregister(FF), FF.callback(jF, HF)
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
        const FF = new WF;
        return FF._observers = this._observers.slice(0), FF
      }
      hasSpecificMask() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const jF of this._observers)
          if (jF.mask & FF || jF.mask === FF) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);