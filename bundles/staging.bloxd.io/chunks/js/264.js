export const id = 264;
export const ids = [264];
export const modules = {
  38570: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(38578);
    class qt {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    qt.Instances = [], qt.OnEnginesDisposedObservable = new dt.d, qt._LastCreatedScene = null, qt.UseFallbackTexture = !0, qt.FallbackTexture = ""
  },
  38566: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt
    });
    class dt {
      static SetMatrixPrecision(tt) {
        if (dt.MatrixTrackPrecisionChange = !1, tt && !dt.MatrixUse64Bits && dt.MatrixTrackedMatrices)
          for (let jt = 0; jt < dt.MatrixTrackedMatrices.length; ++jt) {
            const tt = dt.MatrixTrackedMatrices[jt],
              bt = tt._m;
            tt._m = new Array(16);
            for (let jt = 0; jt < 16; ++jt) tt._m[jt] = bt[jt]
          }
        dt.MatrixUse64Bits = tt, dt.MatrixCurrentType = dt.MatrixUse64Bits ? Array : Float32Array, dt.MatrixTrackedMatrices = null
      }
    }
    dt.MatrixUse64Bits = !1, dt.MatrixTrackPrecisionChange = !0, dt.MatrixCurrentType = Float32Array, dt.MatrixTrackedMatrices = []
  },
  38586: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt,
      i: () => Ct,
      l: () => Qt,
      n: () => dt,
      q: () => Kt,
      s: () => Wt
    });
    class dt {}

    function qt(tt) {
      tt.updateFlag = dt._UpdateFlagSeed++
    }

    function Kt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const qt = tt.RKt(),
        Kt = jt.RKt(),
        Wt = qt[0],
        Dt = qt[1],
        Qt = qt[2],
        Ct = qt[3],
        Jt = qt[4],
        Vt = qt[5],
        pt = qt[6],
        It = qt[7],
        Tt = qt[8],
        nt = qt[9],
        ot = qt[10],
        rt = qt[11],
        it = qt[12],
        Rt = qt[13],
        zt = qt[14],
        lt = qt[15],
        Bt = Kt[0],
        Yt = Kt[1],
        Nt = Kt[2],
        vt = Kt[3],
        Ot = Kt[4],
        St = Kt[5],
        Mt = Kt[6],
        Ht = Kt[7],
        ct = Kt[8],
        st = Kt[9],
        mt = Kt[10],
        et = Kt[11],
        Ut = Kt[12],
        Gt = Kt[13],
        xt = Kt[14],
        ht = Kt[15];
      bt[dt] = Wt * Bt + Dt * Ot + Qt * ct + Ct * Ut, bt[dt + 1] = Wt * Yt + Dt * St + Qt * st + Ct * Gt, bt[dt + 2] = Wt * Nt + Dt * Mt + Qt * mt + Ct * xt, bt[dt + 3] = Wt * vt + Dt * Ht + Qt * et + Ct * ht, bt[dt + 4] = Jt * Bt + Vt * Ot + pt * ct + It * Ut, bt[dt + 5] = Jt * Yt + Vt * St + pt * st + It * Gt, bt[dt + 6] = Jt * Nt + Vt * Mt + pt * mt + It * xt, bt[dt + 7] = Jt * vt + Vt * Ht + pt * et + It * ht, bt[dt + 8] = Tt * Bt + nt * Ot + ot * ct + rt * Ut, bt[dt + 9] = Tt * Yt + nt * St + ot * st + rt * Gt, bt[dt + 10] = Tt * Nt + nt * Mt + ot * mt + rt * xt, bt[dt + 11] = Tt * vt + nt * Ht + ot * et + rt * ht, bt[dt + 12] = it * Bt + Rt * Ot + zt * ct + lt * Ut, bt[dt + 13] = it * Yt + Rt * St + zt * st + lt * Gt, bt[dt + 14] = it * Nt + Rt * Mt + zt * mt + lt * xt, bt[dt + 15] = it * vt + Rt * Ht + zt * et + lt * ht
    }

    function Wt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Kt(tt, jt, bt.RKt(), dt), qt(bt)
    }

    function Dt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const dt = tt.RKt();
      jt[bt] = dt[0], jt[bt + 1] = dt[1], jt[bt + 2] = dt[2], jt[bt + 3] = dt[3], jt[bt + 4] = dt[4], jt[bt + 5] = dt[5], jt[bt + 6] = dt[6], jt[bt + 7] = dt[7], jt[bt + 8] = dt[8], jt[bt + 9] = dt[9], jt[bt + 10] = dt[10], jt[bt + 11] = dt[11], jt[bt + 12] = dt[12], jt[bt + 13] = dt[13], jt[bt + 14] = dt[14], jt[bt + 15] = dt[15]
    }

    function Qt(tt, jt) {
      const bt = Ct(tt, jt.RKt());
      return bt && qt(jt), bt
    }

    function Ct(tt, jt) {
      const bt = tt.RKt(),
        dt = bt[0],
        qt = bt[1],
        Kt = bt[2],
        Wt = bt[3],
        Dt = bt[4],
        Qt = bt[5],
        Ct = bt[6],
        Jt = bt[7],
        Vt = bt[8],
        pt = bt[9],
        It = bt[10],
        Tt = bt[11],
        nt = bt[12],
        ot = bt[13],
        rt = bt[14],
        it = bt[15],
        Rt = It * it - rt * Tt,
        zt = pt * it - ot * Tt,
        lt = pt * rt - ot * It,
        Bt = Vt * it - nt * Tt,
        Yt = Vt * rt - It * nt,
        Nt = Vt * ot - nt * pt,
        vt = +(Qt * Rt - Ct * zt + Jt * lt),
        Ot = -(Dt * Rt - Ct * Bt + Jt * Yt),
        St = +(Dt * zt - Qt * Bt + Jt * Nt),
        Mt = -(Dt * lt - Qt * Yt + Ct * Nt),
        Ht = dt * vt + qt * Ot + Kt * St + Wt * Mt;
      if (0 === Ht) return !1;
      const ct = 1 / Ht,
        st = Ct * it - rt * Jt,
        mt = Qt * it - ot * Jt,
        et = Qt * rt - ot * Ct,
        Ut = Dt * it - nt * Jt,
        Gt = Dt * rt - nt * Ct,
        xt = Dt * ot - nt * Qt,
        ht = Ct * Tt - It * Jt,
        Zt = Qt * Tt - pt * Jt,
        Pt = Qt * It - pt * Ct,
        ut = Dt * Tt - Vt * Jt,
        gt = Dt * It - Vt * Ct,
        Xt = Dt * pt - Vt * Qt,
        Et = -(qt * Rt - Kt * zt + Wt * lt),
        Ft = +(dt * Rt - Kt * Bt + Wt * Yt),
        yt = -(dt * zt - qt * Bt + Wt * Nt),
        Lt = +(dt * lt - qt * Yt + Kt * Nt),
        kt = +(qt * st - Kt * mt + Wt * et),
        ft = -(dt * st - Kt * Ut + Wt * Gt),
        wt = +(dt * mt - qt * Ut + Wt * xt),
        At = -(dt * et - qt * Gt + Kt * xt),
        tj = -(qt * ht - Kt * Zt + Wt * Pt),
        jj = +(dt * ht - Kt * ut + Wt * gt),
        bj = -(dt * Zt - qt * ut + Wt * Xt),
        dj = +(dt * Pt - qt * gt + Kt * Xt);
      return jt[0] = vt * ct, jt[1] = Et * ct, jt[2] = kt * ct, jt[3] = tj * ct, jt[4] = Ot * ct, jt[5] = Ft * ct, jt[6] = ft * ct, jt[7] = jj * ct, jt[8] = St * ct, jt[9] = yt * ct, jt[10] = wt * ct, jt[11] = bj * ct, jt[12] = Mt * ct, jt[13] = Lt * ct, jt[14] = At * ct, jt[15] = dj * ct, !0
    }
    dt._UpdateFlagSeed = 0
  },
  38548: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => nt,
      e: () => Tt,
      g: () => zt,
      j: () => rt,
      n: () => Vt,
      o: () => pt,
      s: () => It
    });
    var dt = bt(38553),
      qt = bt(38561),
      Kt = bt(38566),
      Wt = bt(38570),
      Dt = bt(38584),
      Qt = bt(38586),
      Ct = bt(38591);
    const Jt = tt => parseInt(tt.toString().replace(/\W/g, ""));
    class Vt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = tt, this.y = jt
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let tt = Jt(this.x);
        return tt = 397 * tt ^ Jt(this.y), tt
      }
      toArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[jt] = this.x, tt[jt + 1] = this.y, this
      }
      wC(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Vt.FromArrayToRef(tt, jt, this), this
      }
      RKt() {
        return [this.x, this.y]
      }
      Tm(tt) {
        return this.x = tt.x, this.y = tt.y, this
      }
      ljt(tt, jt) {
        return this.x = tt, this.y = jt, this
      }
      set(tt, jt) {
        return this.ljt(tt, jt)
      }
      Ett(tt) {
        return this.ljt(tt, tt)
      }
      add(tt) {
        return new Vt(this.x + tt.x, this.y + tt.y)
      }
      addToRef(tt, jt) {
        return jt.x = this.x + tt.x, jt.y = this.y + tt.y, jt
      }
      addInPlace(tt) {
        return this.x += tt.x, this.y += tt.y, this
      }
      addInPlaceFromFloats(tt, jt) {
        return this.x += tt, this.y += jt, this
      }
      addVector3(tt) {
        return new Vt(this.x + tt.x, this.y + tt.y)
      }
      subtract(tt) {
        return new Vt(this.x - tt.x, this.y - tt.y)
      }
      subtractToRef(tt, jt) {
        return jt.x = this.x - tt.x, jt.y = this.y - tt.y, jt
      }
      GKt(tt) {
        return this.x -= tt.x, this.y -= tt.y, this
      }
      multiplyInPlace(tt) {
        return this.x *= tt.x, this.y *= tt.y, this
      }
      multiply(tt) {
        return new Vt(this.x * tt.x, this.y * tt.y)
      }
      multiplyToRef(tt, jt) {
        return jt.x = this.x * tt.x, jt.y = this.y * tt.y, jt
      }
      multiplyByFloats(tt, jt) {
        return new Vt(this.x * tt, this.y * jt)
      }
      divide(tt) {
        return new Vt(this.x / tt.x, this.y / tt.y)
      }
      divideToRef(tt, jt) {
        return jt.x = this.x / tt.x, jt.y = this.y / tt.y, jt
      }
      divideInPlace(tt) {
        return this.x = this.x / tt.x, this.y = this.y / tt.y, this
      }
      minimizeInPlace(tt) {
        return this.minimizeInPlaceFromFloats(tt.x, tt.y)
      }
      maximizeInPlace(tt) {
        return this.maximizeInPlaceFromFloats(tt.x, tt.y)
      }
      minimizeInPlaceFromFloats(tt, jt) {
        return this.x = Math.min(tt, this.x), this.y = Math.min(jt, this.y), this
      }
      maximizeInPlaceFromFloats(tt, jt) {
        return this.x = Math.max(tt, this.x), this.y = Math.max(jt, this.y), this
      }
      subtractFromFloats(tt, jt) {
        return new Vt(this.x - tt, this.y - jt)
      }
      subtractFromFloatsToRef(tt, jt, bt) {
        return bt.x = this.x - tt, bt.y = this.y - jt, bt
      }
      kT() {
        return new Vt(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(tt) {
        return tt.x = -this.x, tt.y = -this.y, tt
      }
      scaleInPlace(tt) {
        return this.x *= tt, this.y *= tt, this
      }
      scale(tt) {
        return new Vt(this.x * tt, this.y * tt)
      }
      scaleToRef(tt, jt) {
        return jt.x = this.x * tt, jt.y = this.y * tt, jt
      }
      scaleAndAddToRef(tt, jt) {
        return jt.x += this.x * tt, jt.y += this.y * tt, jt
      }
      equals(tt) {
        return tt && this.x === tt.x && this.y === tt.y
      }
      equalsWithEpsilon(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.b;
        return tt && (0, Dt.WithinEpsilon)(this.x, tt.x, jt) && (0, Dt.WithinEpsilon)(this.y, tt.y, jt)
      }
      Aat(tt, jt) {
        return this.x === tt && this.y === jt
      }
      floor() {
        return new Vt(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(tt) {
        return tt.x = Math.floor(this.x), tt.y = Math.floor(this.y), tt
      }
      fract() {
        return new Vt(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(tt) {
        return tt.x = this.x - Math.floor(this.x), tt.y = this.y - Math.floor(this.y), tt
      }
      rotate(tt) {
        return this.rotateToRef(tt, new Vt)
      }
      rotateToRef(tt, jt) {
        const bt = Math.cos(tt),
          dt = Math.sin(tt);
        return jt.x = bt * this.x - dt * this.y, jt.y = dt * this.x + bt * this.y, jt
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
      normalizeFromLength(tt) {
        return 0 === tt || 1 === tt ? this : this.scaleInPlace(1 / tt)
      }
      normalizeToNew() {
        const tt = new Vt;
        return this.normalizeToRef(tt), tt
      }
      normalizeToRef(tt) {
        const jt = this.length();
        return 0 === jt || 1 === jt ? (tt.x = this.x, tt.y = this.y, tt) : this.scaleToRef(1 / jt, tt)
      }
      clone() {
        return new Vt(this.x, this.y)
      }
      dot(tt) {
        return this.x * tt.x + this.y * tt.y
      }
      static Zero() {
        return new Vt(0, 0)
      }
      static One() {
        return new Vt(1, 1)
      }
      static Random() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Vt((0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt))
      }
      static RandomToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).ljt((0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt))
      }
      static get ZeroReadOnly() {
        return Vt._ZeroReadOnly
      }
      static FromArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Vt(tt[jt], tt[jt + 1])
      }
      static FromArrayToRef(tt, jt, bt) {
        return bt.x = tt[jt], bt.y = tt[jt + 1], bt
      }
      static FromFloatsToRef(tt, jt, bt) {
        return bt.ljt(tt, jt), bt
      }
      static CatmullRom(tt, jt, bt, dt, qt) {
        const Kt = qt * qt,
          Wt = qt * Kt,
          Dt = .5 * (2 * jt.x + (-tt.x + bt.x) * qt + (2 * tt.x - 5 * jt.x + 4 * bt.x - dt.x) * Kt + (-tt.x + 3 * jt.x - 3 * bt.x + dt.x) * Wt),
          Qt = .5 * (2 * jt.y + (-tt.y + bt.y) * qt + (2 * tt.y - 5 * jt.y + 4 * bt.y - dt.y) * Kt + (-tt.y + 3 * jt.y - 3 * bt.y + dt.y) * Wt);
        return new Vt(Dt, Qt)
      }
      static ClampToRef(tt, jt, bt, dt) {
        return dt.x = (0, Dt.Clamp)(tt.x, jt.x, bt.x), dt.y = (0, Dt.Clamp)(tt.y, jt.y, bt.y), dt
      }
      static Clamp(tt, jt, bt) {
        const dt = (0, Dt.Clamp)(tt.x, jt.x, bt.x),
          qt = (0, Dt.Clamp)(tt.y, jt.y, bt.y);
        return new Vt(dt, qt)
      }
      static Hermite(tt, jt, bt, dt, qt) {
        const Kt = qt * qt,
          Wt = qt * Kt,
          Dt = 2 * Wt - 3 * Kt + 1,
          Qt = -2 * Wt + 3 * Kt,
          Ct = Wt - 2 * Kt + qt,
          Jt = Wt - Kt,
          pt = tt.x * Dt + bt.x * Qt + jt.x * Ct + dt.x * Jt,
          It = tt.y * Dt + bt.y * Qt + jt.y * Ct + dt.y * Jt;
        return new Vt(pt, It)
      }
      static Hermite1stDerivative(tt, jt, bt, dt, qt) {
        return this.Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, new Vt)
      }
      static Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt) {
        const Wt = qt * qt;
        return Kt.x = 6 * (Wt - qt) * tt.x + (3 * Wt - 4 * qt + 1) * jt.x + 6 * (-Wt + qt) * bt.x + (3 * Wt - 2 * qt) * dt.x, Kt.y = 6 * (Wt - qt) * tt.y + (3 * Wt - 4 * qt + 1) * jt.y + 6 * (-Wt + qt) * bt.y + (3 * Wt - 2 * qt) * dt.y, Kt
      }
      static Lerp(tt, jt, bt) {
        return Vt.LerpToRef(tt, jt, bt, new Vt)
      }
      static LerpToRef(tt, jt, bt, dt) {
        return dt.x = tt.x + (jt.x - tt.x) * bt, dt.y = tt.y + (jt.y - tt.y) * bt, dt
      }
      static Dot(tt, jt) {
        return tt.x * jt.x + tt.y * jt.y
      }
      static Normalize(tt) {
        return Vt.NormalizeToRef(tt, new Vt)
      }
      static NormalizeToRef(tt, jt) {
        return tt.normalizeToRef(jt), jt
      }
      static Minimize(tt, jt) {
        const bt = tt.x < jt.x ? tt.x : jt.x,
          dt = tt.y < jt.y ? tt.y : jt.y;
        return new Vt(bt, dt)
      }
      static Maximize(tt, jt) {
        const bt = tt.x > jt.x ? tt.x : jt.x,
          dt = tt.y > jt.y ? tt.y : jt.y;
        return new Vt(bt, dt)
      }
      static Transform(tt, jt) {
        return Vt.TransformToRef(tt, jt, new Vt)
      }
      static TransformToRef(tt, jt, bt) {
        const dt = jt.m,
          qt = tt.x * dt[0] + tt.y * dt[4] + dt[12],
          Kt = tt.x * dt[1] + tt.y * dt[5] + dt[13];
        return bt.x = qt, bt.y = Kt, bt
      }
      static PointInTriangle(tt, jt, bt, dt) {
        const qt = .5 * (-bt.y * dt.x + jt.y * (-bt.x + dt.x) + jt.x * (bt.y - dt.y) + bt.x * dt.y),
          Kt = qt < 0 ? -1 : 1,
          Wt = (jt.y * dt.x - jt.x * dt.y + (dt.y - jt.y) * tt.x + (jt.x - dt.x) * tt.y) * Kt,
          Dt = (jt.x * bt.y - jt.y * bt.x + (jt.y - bt.y) * tt.x + (bt.x - jt.x) * tt.y) * Kt;
        return Wt > 0 && Dt > 0 && Wt + Dt < 2 * qt * Kt
      }
      static Distance(tt, jt) {
        return Math.sqrt(Vt.DistanceSquared(tt, jt))
      }
      static DistanceSquared(tt, jt) {
        const bt = tt.x - jt.x,
          dt = tt.y - jt.y;
        return bt * bt + dt * dt
      }
      static Center(tt, jt) {
        return Vt.CenterToRef(tt, jt, new Vt)
      }
      static CenterToRef(tt, jt, bt) {
        return bt.ljt((tt.x + jt.x) / 2, (tt.y + jt.y) / 2)
      }
      static DistanceOfPointFromSegment(tt, jt, bt) {
        const dt = Vt.DistanceSquared(jt, bt);
        if (0 === dt) return Vt.Distance(tt, jt);
        const qt = bt.subtract(jt),
          Kt = Math.max(0, Math.min(1, Vt.Dot(tt.subtract(jt), qt) / dt)),
          Wt = jt.add(qt.multiplyByFloats(Kt, Kt));
        return Vt.Distance(tt, Wt)
      }
    }
    Vt._V8PerformanceHack = new Vt(.5, .5), Vt._ZeroReadOnly = Vt.Zero();
    class pt {
      get x() {
        return this._x
      }
      set x(tt) {
        this._x = tt, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(tt) {
        this._y = tt, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(tt) {
        this._z = tt, this._isDirty = !0
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = tt, this._y = jt, this._z = bt
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "sI"
      }
      getHashCode() {
        let tt = Jt(this._x);
        return tt = 397 * tt ^ Jt(this._y), tt = 397 * tt ^ Jt(this._z), tt
      }
      RKt() {
        return [this._x, this._y, this._z]
      }
      toArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[jt] = this._x, tt[jt + 1] = this._y, tt[jt + 2] = this._z, this
      }
      wC(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return pt.FromArrayToRef(tt, jt, this), this
      }
      toQuaternion() {
        return Tt.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(tt) {
        return this._x += tt._x, this._y += tt._y, this._z += tt._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(tt, jt, bt) {
        return this._x += tt, this._y += jt, this._z += bt, this._isDirty = !0, this
      }
      add(tt) {
        return new pt(this._x + tt._x, this._y + tt._y, this._z + tt._z)
      }
      addToRef(tt, jt) {
        return jt._x = this._x + tt._x, jt._y = this._y + tt._y, jt._z = this._z + tt._z, jt._isDirty = !0, jt
      }
      GKt(tt) {
        return this._x -= tt._x, this._y -= tt._y, this._z -= tt._z, this._isDirty = !0, this
      }
      subtract(tt) {
        return new pt(this._x - tt._x, this._y - tt._y, this._z - tt._z)
      }
      subtractToRef(tt, jt) {
        return this.subtractFromFloatsToRef(tt._x, tt._y, tt._z, jt)
      }
      subtractFromFloats(tt, jt, bt) {
        return new pt(this._x - tt, this._y - jt, this._z - bt)
      }
      subtractFromFloatsToRef(tt, jt, bt, dt) {
        return dt._x = this._x - tt, dt._y = this._y - jt, dt._z = this._z - bt, dt._isDirty = !0, dt
      }
      kT() {
        return new pt(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(tt) {
        return tt._x = -1 * this._x, tt._y = -1 * this._y, tt._z = -1 * this._z, tt._isDirty = !0, tt
      }
      scaleInPlace(tt) {
        return this._x *= tt, this._y *= tt, this._z *= tt, this._isDirty = !0, this
      }
      scale(tt) {
        return new pt(this._x * tt, this._y * tt, this._z * tt)
      }
      scaleToRef(tt, jt) {
        return jt._x = this._x * tt, jt._y = this._y * tt, jt._z = this._z * tt, jt._isDirty = !0, jt
      }
      getNormalToRef(tt) {
        const jt = this.length();
        let bt = Math.acos(this._y / jt);
        const dt = Math.atan2(this._z, this._x);
        bt > Math.PI / 2 ? bt -= Math.PI / 2 : bt += Math.PI / 2;
        const qt = jt * Math.sin(bt) * Math.cos(dt),
          Kt = jt * Math.cos(bt),
          Wt = jt * Math.sin(bt) * Math.sin(dt);
        return tt.set(qt, Kt, Wt), tt
      }
      applyRotationQuaternionToRef(tt, jt) {
        const bt = this._x,
          dt = this._y,
          qt = this._z,
          Kt = tt._x,
          Wt = tt._y,
          Dt = tt._z,
          Qt = tt._w,
          Ct = 2 * (Wt * qt - Dt * dt),
          Jt = 2 * (Dt * bt - Kt * qt),
          Vt = 2 * (Kt * dt - Wt * bt);
        return jt._x = bt + Qt * Ct + Wt * Vt - Dt * Jt, jt._y = dt + Qt * Jt + Dt * Ct - Kt * Vt, jt._z = qt + Qt * Vt + Kt * Jt - Wt * Ct, jt._isDirty = !0, jt
      }
      applyRotationQuaternionInPlace(tt) {
        return this.applyRotationQuaternionToRef(tt, this)
      }
      applyRotationQuaternion(tt) {
        return this.applyRotationQuaternionToRef(tt, new pt)
      }
      scaleAndAddToRef(tt, jt) {
        return jt._x += this._x * tt, jt._y += this._y * tt, jt._z += this._z * tt, jt._isDirty = !0, jt
      }
      projectOnPlane(tt, jt) {
        return this.projectOnPlaneToRef(tt, jt, new pt)
      }
      projectOnPlaneToRef(tt, jt, bt) {
        const dt = tt.normal,
          qt = tt.d,
          Kt = ot.sI[0];
        this.subtractToRef(jt, Kt), Kt.normalize();
        const Wt = pt.Dot(Kt, dt);
        if (Math.abs(Wt) < 1e-10) bt.Ett(1 / 0);
        else {
          const tt = -(pt.Dot(jt, dt) + qt) / Wt,
            Dt = Kt.scaleInPlace(tt);
          jt.addToRef(Dt, bt)
        }
        return bt
      }
      equals(tt) {
        return tt && this._x === tt._x && this._y === tt._y && this._z === tt._z
      }
      equalsWithEpsilon(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.b;
        return tt && (0, Dt.WithinEpsilon)(this._x, tt._x, jt) && (0, Dt.WithinEpsilon)(this._y, tt._y, jt) && (0, Dt.WithinEpsilon)(this._z, tt._z, jt)
      }
      Aat(tt, jt, bt) {
        return this._x === tt && this._y === jt && this._z === bt
      }
      multiplyInPlace(tt) {
        return this._x *= tt._x, this._y *= tt._y, this._z *= tt._z, this._isDirty = !0, this
      }
      multiply(tt) {
        return this.multiplyByFloats(tt._x, tt._y, tt._z)
      }
      multiplyToRef(tt, jt) {
        return jt._x = this._x * tt._x, jt._y = this._y * tt._y, jt._z = this._z * tt._z, jt._isDirty = !0, jt
      }
      multiplyByFloats(tt, jt, bt) {
        return new pt(this._x * tt, this._y * jt, this._z * bt)
      }
      divide(tt) {
        return new pt(this._x / tt._x, this._y / tt._y, this._z / tt._z)
      }
      divideToRef(tt, jt) {
        return jt._x = this._x / tt._x, jt._y = this._y / tt._y, jt._z = this._z / tt._z, jt._isDirty = !0, jt
      }
      divideInPlace(tt) {
        return this._x = this._x / tt._x, this._y = this._y / tt._y, this._z = this._z / tt._z, this._isDirty = !0, this
      }
      minimizeInPlace(tt) {
        return this.minimizeInPlaceFromFloats(tt._x, tt._y, tt._z)
      }
      maximizeInPlace(tt) {
        return this.maximizeInPlaceFromFloats(tt._x, tt._y, tt._z)
      }
      minimizeInPlaceFromFloats(tt, jt, bt) {
        return tt < this._x && (this.x = tt), jt < this._y && (this.y = jt), bt < this._z && (this.z = bt), this
      }
      maximizeInPlaceFromFloats(tt, jt, bt) {
        return tt > this._x && (this.x = tt), jt > this._y && (this.y = jt), bt > this._z && (this.z = bt), this
      }
      isNonUniformWithinEpsilon(tt) {
        const jt = Math.abs(this._x),
          bt = Math.abs(this._y);
        if (!(0, Dt.WithinEpsilon)(jt, bt, tt)) return !0;
        const dt = Math.abs(this._z);
        return !(0, Dt.WithinEpsilon)(jt, dt, tt) || !(0, Dt.WithinEpsilon)(bt, dt, tt)
      }
      get isNonUniform() {
        const tt = Math.abs(this._x);
        if (tt !== Math.abs(this._y)) return !0;
        return tt !== Math.abs(this._z)
      }
      floorToRef(tt) {
        return tt._x = Math.floor(this._x), tt._y = Math.floor(this._y), tt._z = Math.floor(this._z), tt._isDirty = !0, tt
      }
      floor() {
        return new pt(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(tt) {
        return tt._x = this._x - Math.floor(this._x), tt._y = this._y - Math.floor(this._y), tt._z = this._z - Math.floor(this._z), tt._isDirty = !0, tt
      }
      fract() {
        return new pt(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(tt) {
        if ("xyz" === (tt = tt.toLowerCase())) return this;
        const jt = ot.sI[0].Tm(this);
        return this.x = jt[tt[0]], this.y = jt[tt[1]], this.z = jt[tt[2]], this
      }
      rotateByQuaternionToRef(tt, jt) {
        return tt.toRotationMatrix(ot.Matrix[0]), pt.TransformCoordinatesToRef(this, ot.Matrix[0], jt), jt
      }
      rotateByQuaternionAroundPointToRef(tt, jt, bt) {
        return this.subtractToRef(jt, ot.sI[0]), ot.sI[0].rotateByQuaternionToRef(tt, ot.sI[0]), jt.addToRef(ot.sI[0], bt), bt
      }
      cross(tt) {
        return pt.CrossToRef(this, tt, new pt)
      }
      normalizeFromLength(tt) {
        return 0 === tt || 1 === tt ? this : this.scaleInPlace(1 / tt)
      }
      normalizeToNew() {
        return this.normalizeToRef(new pt)
      }
      normalizeToRef(tt) {
        const jt = this.length();
        return 0 === jt || 1 === jt ? (tt._x = this._x, tt._y = this._y, tt._z = this._z, tt._isDirty = !0, tt) : this.scaleToRef(1 / jt, tt)
      }
      clone() {
        return new pt(this._x, this._y, this._z)
      }
      Tm(tt) {
        return this.ljt(tt._x, tt._y, tt._z)
      }
      ljt(tt, jt, bt) {
        return this._x = tt, this._y = jt, this._z = bt, this._isDirty = !0, this
      }
      set(tt, jt, bt) {
        return this.ljt(tt, jt, bt)
      }
      Ett(tt) {
        return this._x = this._y = this._z = tt, this._isDirty = !0, this
      }
      static GetClipFactor(tt, jt, bt, dt) {
        const qt = pt.Dot(tt, bt);
        return (qt - dt) / (qt - pt.Dot(jt, bt))
      }
      static GetAngleBetweenVectors(tt, jt, bt) {
        const dt = tt.normalizeToRef(ot.sI[1]),
          qt = jt.normalizeToRef(ot.sI[2]);
        let Kt = pt.Dot(dt, qt);
        Kt = (0, Dt.Clamp)(Kt, -1, 1);
        const Wt = Math.acos(Kt),
          Qt = ot.sI[3];
        return pt.CrossToRef(dt, qt, Qt), pt.Dot(Qt, bt) > 0 ? isNaN(Wt) ? 0 : Wt : isNaN(Wt) ? -Math.PI : -Math.acos(Kt)
      }
      static GetAngleBetweenVectorsOnPlane(tt, jt, bt) {
        ot.sI[0].Tm(tt);
        const dt = ot.sI[0];
        ot.sI[1].Tm(jt);
        const qt = ot.sI[1];
        ot.sI[2].Tm(bt);
        const Kt = ot.sI[2],
          Wt = ot.sI[3],
          Qt = ot.sI[4];
        dt.normalize(), qt.normalize(), Kt.normalize(), pt.CrossToRef(Kt, dt, Wt), pt.CrossToRef(Wt, Kt, Qt);
        const Ct = Math.atan2(pt.Dot(qt, Wt), pt.Dot(qt, Qt));
        return (0, Dt.NormalizeRadians)(Ct)
      }
      static PitchYawRollToMoveBetweenPointsToRef(tt, jt, bt) {
        const dt = rt.sI[0];
        return jt.subtractToRef(tt, dt), bt._y = Math.atan2(dt.x, dt.z) || 0, bt._x = Math.atan2(Math.sqrt(dt.x ** 2 + dt.z ** 2), dt.y) || 0, bt._z = 0, bt._isDirty = !0, bt
      }
      static PitchYawRollToMoveBetweenPoints(tt, jt) {
        const bt = pt.Zero();
        return pt.PitchYawRollToMoveBetweenPointsToRef(tt, jt, bt)
      }
      static SlerpToRef(tt, jt, bt, qt) {
        bt = (0, Dt.Clamp)(bt, 0, 1);
        const Kt = ot.sI[0],
          Wt = ot.sI[1];
        Kt.Tm(tt);
        const Qt = Kt.length();
        Kt.normalizeFromLength(Qt), Wt.Tm(jt);
        const Ct = Wt.length();
        Wt.normalizeFromLength(Ct);
        const Jt = pt.Dot(Kt, Wt);
        let Vt, It;
        if (Jt < 1 - dt.b) {
          const tt = Math.acos(Jt),
            jt = 1 / Math.sin(tt);
          Vt = Math.sin((1 - bt) * tt) * jt, It = Math.sin(bt * tt) * jt
        } else Vt = 1 - bt, It = bt;
        return Kt.scaleInPlace(Vt), Wt.scaleInPlace(It), qt.Tm(Kt).addInPlace(Wt), qt.scaleInPlace((0, Dt.Lerp)(Qt, Ct, bt)), qt
      }
      static SmoothToRef(tt, jt, bt, dt, qt) {
        return pt.SlerpToRef(tt, jt, 0 === dt ? 1 : bt / dt, qt), qt
      }
      static FromArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new pt(tt[jt], tt[jt + 1], tt[jt + 2])
      }
      static FromFloatArray(tt, jt) {
        return pt.FromArray(tt, jt)
      }
      static FromArrayToRef(tt, jt, bt) {
        return bt._x = tt[jt], bt._y = tt[jt + 1], bt._z = tt[jt + 2], bt._isDirty = !0, bt
      }
      static FromFloatArrayToRef(tt, jt, bt) {
        return pt.FromArrayToRef(tt, jt, bt)
      }
      static FromFloatsToRef(tt, jt, bt, dt) {
        return dt.ljt(tt, jt, bt), dt
      }
      static Zero() {
        return new pt(0, 0, 0)
      }
      static One() {
        return new pt(1, 1, 1)
      }
      static Up() {
        return new pt(0, 1, 0)
      }
      static get UpReadOnly() {
        return pt._UpReadOnly
      }
      static get DownReadOnly() {
        return pt._DownReadOnly
      }
      static get RightReadOnly() {
        return pt._RightReadOnly
      }
      static get LeftReadOnly() {
        return pt._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return pt._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return pt._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return pt._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return pt._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return pt._ZeroReadOnly
      }
      static get OneReadOnly() {
        return pt._OneReadOnly
      }
      static Down() {
        return new pt(0, -1, 0)
      }
      static Forward() {
        return new pt(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new pt(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new pt(1, 0, 0)
      }
      static Left() {
        return new pt(-1, 0, 0)
      }
      static Random() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new pt((0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt))
      }
      static RandomToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).ljt((0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt))
      }
      static TransformCoordinates(tt, jt) {
        const bt = pt.Zero();
        return pt.TransformCoordinatesToRef(tt, jt, bt), bt
      }
      static TransformCoordinatesToRef(tt, jt, bt) {
        return pt.TransformCoordinatesFromFloatsToRef(tt._x, tt._y, tt._z, jt, bt), bt
      }
      static TransformCoordinatesFromFloatsToRef(tt, jt, bt, dt, qt) {
        const Kt = dt.m,
          Wt = tt * Kt[0] + jt * Kt[4] + bt * Kt[8] + Kt[12],
          Dt = tt * Kt[1] + jt * Kt[5] + bt * Kt[9] + Kt[13],
          Qt = tt * Kt[2] + jt * Kt[6] + bt * Kt[10] + Kt[14],
          Ct = 1 / (tt * Kt[3] + jt * Kt[7] + bt * Kt[11] + Kt[15]);
        return qt._x = Wt * Ct, qt._y = Dt * Ct, qt._z = Qt * Ct, qt._isDirty = !0, qt
      }
      static TransformNormal(tt, jt) {
        const bt = pt.Zero();
        return pt.TransformNormalToRef(tt, jt, bt), bt
      }
      static TransformNormalToRef(tt, jt, bt) {
        return this.TransformNormalFromFloatsToRef(tt._x, tt._y, tt._z, jt, bt), bt
      }
      static TransformNormalFromFloatsToRef(tt, jt, bt, dt, qt) {
        const Kt = dt.m;
        return qt._x = tt * Kt[0] + jt * Kt[4] + bt * Kt[8], qt._y = tt * Kt[1] + jt * Kt[5] + bt * Kt[9], qt._z = tt * Kt[2] + jt * Kt[6] + bt * Kt[10], qt._isDirty = !0, qt
      }
      static CatmullRom(tt, jt, bt, dt, qt) {
        const Kt = qt * qt,
          Wt = qt * Kt,
          Dt = .5 * (2 * jt._x + (-tt._x + bt._x) * qt + (2 * tt._x - 5 * jt._x + 4 * bt._x - dt._x) * Kt + (-tt._x + 3 * jt._x - 3 * bt._x + dt._x) * Wt),
          Qt = .5 * (2 * jt._y + (-tt._y + bt._y) * qt + (2 * tt._y - 5 * jt._y + 4 * bt._y - dt._y) * Kt + (-tt._y + 3 * jt._y - 3 * bt._y + dt._y) * Wt),
          Ct = .5 * (2 * jt._z + (-tt._z + bt._z) * qt + (2 * tt._z - 5 * jt._z + 4 * bt._z - dt._z) * Kt + (-tt._z + 3 * jt._z - 3 * bt._z + dt._z) * Wt);
        return new pt(Dt, Qt, Ct)
      }
      static Clamp(tt, jt, bt) {
        const dt = new pt;
        return pt.ClampToRef(tt, jt, bt, dt), dt
      }
      static ClampToRef(tt, jt, bt, dt) {
        let qt = tt._x;
        qt = qt > bt._x ? bt._x : qt, qt = qt < jt._x ? jt._x : qt;
        let Kt = tt._y;
        Kt = Kt > bt._y ? bt._y : Kt, Kt = Kt < jt._y ? jt._y : Kt;
        let Wt = tt._z;
        return Wt = Wt > bt._z ? bt._z : Wt, Wt = Wt < jt._z ? jt._z : Wt, dt.ljt(qt, Kt, Wt), dt
      }
      static CheckExtends(tt, jt, bt) {
        jt.minimizeInPlace(tt), bt.maximizeInPlace(tt)
      }
      static Hermite(tt, jt, bt, dt, qt) {
        const Kt = qt * qt,
          Wt = qt * Kt,
          Dt = 2 * Wt - 3 * Kt + 1,
          Qt = -2 * Wt + 3 * Kt,
          Ct = Wt - 2 * Kt + qt,
          Jt = Wt - Kt,
          Vt = tt._x * Dt + bt._x * Qt + jt._x * Ct + dt._x * Jt,
          It = tt._y * Dt + bt._y * Qt + jt._y * Ct + dt._y * Jt,
          Tt = tt._z * Dt + bt._z * Qt + jt._z * Ct + dt._z * Jt;
        return new pt(Vt, It, Tt)
      }
      static Hermite1stDerivative(tt, jt, bt, dt, qt) {
        const Kt = new pt;
        return this.Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt), Kt
      }
      static Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt) {
        const Wt = qt * qt;
        return Kt._x = 6 * (Wt - qt) * tt._x + (3 * Wt - 4 * qt + 1) * jt._x + 6 * (-Wt + qt) * bt._x + (3 * Wt - 2 * qt) * dt._x, Kt._y = 6 * (Wt - qt) * tt._y + (3 * Wt - 4 * qt + 1) * jt._y + 6 * (-Wt + qt) * bt._y + (3 * Wt - 2 * qt) * dt._y, Kt._z = 6 * (Wt - qt) * tt._z + (3 * Wt - 4 * qt + 1) * jt._z + 6 * (-Wt + qt) * bt._z + (3 * Wt - 2 * qt) * dt._z, Kt._isDirty = !0, Kt
      }
      static Lerp(tt, jt, bt) {
        const dt = new pt(0, 0, 0);
        return pt.LerpToRef(tt, jt, bt, dt), dt
      }
      static LerpToRef(tt, jt, bt, dt) {
        return dt._x = tt._x + (jt._x - tt._x) * bt, dt._y = tt._y + (jt._y - tt._y) * bt, dt._z = tt._z + (jt._z - tt._z) * bt, dt._isDirty = !0, dt
      }
      static Dot(tt, jt) {
        return tt._x * jt._x + tt._y * jt._y + tt._z * jt._z
      }
      dot(tt) {
        return this._x * tt._x + this._y * tt._y + this._z * tt._z
      }
      static Cross(tt, jt) {
        const bt = new pt;
        return pt.CrossToRef(tt, jt, bt), bt
      }
      static CrossToRef(tt, jt, bt) {
        const dt = tt._y * jt._z - tt._z * jt._y,
          qt = tt._z * jt._x - tt._x * jt._z,
          Kt = tt._x * jt._y - tt._y * jt._x;
        return bt.ljt(dt, qt, Kt), bt
      }
      static Normalize(tt) {
        const jt = pt.Zero();
        return pt.NormalizeToRef(tt, jt), jt
      }
      static NormalizeToRef(tt, jt) {
        return tt.normalizeToRef(jt), jt
      }
      static Project(tt, jt, bt, dt) {
        const qt = new pt;
        return pt.ProjectToRef(tt, jt, bt, dt, qt), qt
      }
      static ProjectToRef(tt, jt, bt, dt, qt) {
        const Kt = dt.width,
          Dt = dt.height,
          Qt = dt.x,
          Ct = dt.y,
          Jt = ot.Matrix[1],
          Vt = Wt.d.LastCreatedEngine?.isNDCHalfZRange,
          It = Vt ? 1 : .5,
          Tt = Vt ? 0 : .5;
        nt.FromValuesToRef(Kt / 2, 0, 0, 0, 0, -Dt / 2, 0, 0, 0, 0, It, 0, Qt + Kt / 2, Dt / 2 + Ct, Tt, 1, Jt);
        const rt = ot.Matrix[0];
        return jt.multiplyToRef(bt, rt), rt.multiplyToRef(Jt, rt), pt.TransformCoordinatesToRef(tt, rt, qt), qt
      }
      static Reflect(tt, jt) {
        return this.ReflectToRef(tt, jt, new pt)
      }
      static ReflectToRef(tt, jt, bt) {
        const dt = rt.sI[0];
        return dt.Tm(jt).scaleInPlace(2 * pt.Dot(tt, jt)), bt.Tm(tt).GKt(dt)
      }
      static UnprojectFromTransform(tt, jt, bt, dt, qt) {
        return this.Unproject(tt, jt, bt, dt, qt, nt.IdentityReadOnly)
      }
      static Unproject(tt, jt, bt, dt, qt, Kt) {
        const Wt = new pt;
        return pt.UnprojectToRef(tt, jt, bt, dt, qt, Kt, Wt), Wt
      }
      static UnprojectToRef(tt, jt, bt, dt, qt, Kt, Wt) {
        return pt.UnprojectFloatsToRef(tt._x, tt._y, tt._z, jt, bt, dt, qt, Kt, Wt), Wt
      }
      static UnprojectFloatsToRef(tt, jt, bt, dt, qt, Kt, Dt, Qt, Ct) {
        const Jt = ot.Matrix[0];
        Kt.multiplyToRef(Dt, Jt), Jt.multiplyToRef(Qt, Jt), Jt.invert();
        const Vt = ot.sI[0];
        return Vt.x = tt / dt * 2 - 1, Vt.y = -(jt / qt * 2 - 1), Wt.d.LastCreatedEngine?.isNDCHalfZRange ? Vt.z = bt : Vt.z = 2 * bt - 1, pt.TransformCoordinatesToRef(Vt, Jt, Ct), Ct
      }
      static Minimize(tt, jt) {
        const bt = new pt;
        return bt.Tm(tt), bt.minimizeInPlace(jt), bt
      }
      static Maximize(tt, jt) {
        const bt = new pt;
        return bt.Tm(tt), bt.maximizeInPlace(jt), bt
      }
      static Distance(tt, jt) {
        return Math.sqrt(pt.DistanceSquared(tt, jt))
      }
      static DistanceSquared(tt, jt) {
        const bt = tt._x - jt._x,
          dt = tt._y - jt._y,
          qt = tt._z - jt._z;
        return bt * bt + dt * dt + qt * qt
      }
      static ProjectOnTriangleToRef(tt, jt, bt, qt, Kt) {
        const Wt = ot.sI[0],
          Qt = ot.sI[1],
          Ct = ot.sI[2],
          Jt = ot.sI[3],
          Vt = ot.sI[4];
        bt.subtractToRef(jt, Wt), qt.subtractToRef(jt, Qt), qt.subtractToRef(bt, Ct);
        const It = Wt.length(),
          Tt = Qt.length(),
          nt = Ct.length();
        if (It < dt.b || Tt < dt.b || nt < dt.b) return Kt.Tm(jt), pt.Distance(tt, jt);
        tt.subtractToRef(jt, Vt), pt.CrossToRef(Wt, Qt, Jt);
        const rt = Jt.length();
        if (rt < dt.b) return Kt.Tm(jt), pt.Distance(tt, jt);
        Jt.normalizeFromLength(rt);
        let it = Vt.length();
        if (it < dt.b) return Kt.Tm(jt), 0;
        Vt.normalizeFromLength(it);
        const Rt = pt.Dot(Jt, Vt),
          zt = ot.sI[5],
          lt = ot.sI[6];
        zt.Tm(Jt).scaleInPlace(-it * Rt), lt.Tm(tt).addInPlace(zt);
        const Bt = ot.sI[4],
          Yt = ot.sI[5],
          Nt = ot.sI[7],
          vt = ot.sI[8];
        Bt.Tm(Wt).scaleInPlace(1 / It), vt.Tm(Qt).scaleInPlace(1 / Tt), Bt.addInPlace(vt).scaleInPlace(-1), Yt.Tm(Wt).scaleInPlace(-1 / It), vt.Tm(Ct).scaleInPlace(1 / nt), Yt.addInPlace(vt).scaleInPlace(-1), Nt.Tm(Ct).scaleInPlace(-1 / nt), vt.Tm(Qt).scaleInPlace(-1 / Tt), Nt.addInPlace(vt).scaleInPlace(-1);
        const Ot = ot.sI[9];
        let St;
        Ot.Tm(lt).GKt(jt), pt.CrossToRef(Bt, Ot, vt), St = pt.Dot(vt, Jt);
        const Mt = St;
        Ot.Tm(lt).GKt(bt), pt.CrossToRef(Yt, Ot, vt), St = pt.Dot(vt, Jt);
        const Ht = St;
        Ot.Tm(lt).GKt(qt), pt.CrossToRef(Nt, Ot, vt), St = pt.Dot(vt, Jt);
        const ct = St,
          st = ot.sI[10];
        let mt, et;
        Mt > 0 && Ht < 0 ? (st.Tm(Wt), mt = jt, et = bt) : Ht > 0 && ct < 0 ? (st.Tm(Ct), mt = bt, et = qt) : (st.Tm(Qt).scaleInPlace(-1), mt = qt, et = jt);
        const Ut = ot.sI[9],
          Gt = ot.sI[4];
        mt.subtractToRef(lt, vt), et.subtractToRef(lt, Ut), pt.CrossToRef(vt, Ut, Gt);
        if (!(pt.Dot(Gt, Jt) < 0)) return Kt.Tm(lt), Math.abs(it * Rt);
        const xt = ot.sI[5];
        pt.CrossToRef(st, Gt, xt), xt.normalize();
        const ht = ot.sI[9];
        ht.Tm(mt).GKt(lt);
        const Zt = ht.length();
        if (Zt < dt.b) return Kt.Tm(mt), pt.Distance(tt, mt);
        ht.normalizeFromLength(Zt);
        const Pt = pt.Dot(xt, ht),
          ut = ot.sI[7];
        ut.Tm(lt).addInPlace(xt.scaleInPlace(Zt * Pt)), vt.Tm(ut).GKt(mt), it = st.length(), st.normalizeFromLength(it);
        let gt = pt.Dot(vt, st) / Math.max(it, dt.b);
        return gt = (0, Dt.Clamp)(gt, 0, 1), ut.Tm(mt).addInPlace(st.scaleInPlace(gt * it)), Kt.Tm(ut), pt.Distance(tt, ut)
      }
      static Center(tt, jt) {
        return pt.CenterToRef(tt, jt, pt.Zero())
      }
      static CenterToRef(tt, jt, bt) {
        return bt.ljt((tt._x + jt._x) / 2, (tt._y + jt._y) / 2, (tt._z + jt._z) / 2)
      }
      static RotationFromAxis(tt, jt, bt) {
        const dt = new pt;
        return pt.RotationFromAxisToRef(tt, jt, bt, dt), dt
      }
      static RotationFromAxisToRef(tt, jt, bt, dt) {
        const qt = ot.Quaternion[0];
        return Tt.RotationQuaternionFromAxisToRef(tt, jt, bt, qt), qt.toEulerAnglesToRef(dt), dt
      }
    }
    pt._V8PerformanceHack = new pt(.5, .5, .5), pt._UpReadOnly = pt.Up(), pt._DownReadOnly = pt.Down(), pt._LeftHandedForwardReadOnly = pt.Forward(!1), pt._RightHandedForwardReadOnly = pt.Forward(!0), pt._LeftHandedBackwardReadOnly = pt.Backward(!1), pt._RightHandedBackwardReadOnly = pt.Backward(!0), pt._RightReadOnly = pt.Right(), pt._LeftReadOnly = pt.Left(), pt._ZeroReadOnly = pt.Zero(), pt._OneReadOnly = pt.One();
    class It {
      get x() {
        return this._x
      }
      set x(tt) {
        this._x = tt, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(tt) {
        this._y = tt, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(tt) {
        this._z = tt, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(tt) {
        this._w = tt, this._isDirty = !0
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = tt, this._y = jt, this._z = bt, this._w = dt
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let tt = Jt(this._x);
        return tt = 397 * tt ^ Jt(this._y), tt = 397 * tt ^ Jt(this._z), tt = 397 * tt ^ Jt(this._w), tt
      }
      RKt() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(tt, jt) {
        return void 0 === jt && (jt = 0), tt[jt] = this._x, tt[jt + 1] = this._y, tt[jt + 2] = this._z, tt[jt + 3] = this._w, this
      }
      wC(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return It.FromArrayToRef(tt, jt, this), this
      }
      addInPlace(tt) {
        return this.x += tt._x, this.y += tt._y, this.z += tt._z, this.w += tt._w, this
      }
      addInPlaceFromFloats(tt, jt, bt, dt) {
        return this.x += tt, this.y += jt, this.z += bt, this.w += dt, this
      }
      add(tt) {
        return new It(this._x + tt.x, this._y + tt.y, this._z + tt.z, this._w + tt.w)
      }
      addToRef(tt, jt) {
        return jt.x = this._x + tt.x, jt.y = this._y + tt.y, jt.z = this._z + tt.z, jt.w = this._w + tt.w, jt
      }
      GKt(tt) {
        return this.x -= tt.x, this.y -= tt.y, this.z -= tt.z, this.w -= tt.w, this
      }
      subtract(tt) {
        return new It(this._x - tt.x, this._y - tt.y, this._z - tt.z, this._w - tt.w)
      }
      subtractToRef(tt, jt) {
        return jt.x = this._x - tt.x, jt.y = this._y - tt.y, jt.z = this._z - tt.z, jt.w = this._w - tt.w, jt
      }
      subtractFromFloats(tt, jt, bt, dt) {
        return new It(this._x - tt, this._y - jt, this._z - bt, this._w - dt)
      }
      subtractFromFloatsToRef(tt, jt, bt, dt, qt) {
        return qt.x = this._x - tt, qt.y = this._y - jt, qt.z = this._z - bt, qt.w = this._w - dt, qt
      }
      kT() {
        return new It(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(tt) {
        return tt.x = -this._x, tt.y = -this._y, tt.z = -this._z, tt.w = -this._w, tt
      }
      scaleInPlace(tt) {
        return this.x *= tt, this.y *= tt, this.z *= tt, this.w *= tt, this
      }
      scale(tt) {
        return new It(this._x * tt, this._y * tt, this._z * tt, this._w * tt)
      }
      scaleToRef(tt, jt) {
        return jt.x = this._x * tt, jt.y = this._y * tt, jt.z = this._z * tt, jt.w = this._w * tt, jt
      }
      scaleAndAddToRef(tt, jt) {
        return jt.x += this._x * tt, jt.y += this._y * tt, jt.z += this._z * tt, jt.w += this._w * tt, jt
      }
      equals(tt) {
        return tt && this._x === tt.x && this._y === tt.y && this._z === tt.z && this._w === tt.w
      }
      equalsWithEpsilon(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.b;
        return tt && (0, Dt.WithinEpsilon)(this._x, tt.x, jt) && (0, Dt.WithinEpsilon)(this._y, tt.y, jt) && (0, Dt.WithinEpsilon)(this._z, tt.z, jt) && (0, Dt.WithinEpsilon)(this._w, tt.w, jt)
      }
      Aat(tt, jt, bt, dt) {
        return this._x === tt && this._y === jt && this._z === bt && this._w === dt
      }
      multiplyInPlace(tt) {
        return this.x *= tt.x, this.y *= tt.y, this.z *= tt.z, this.w *= tt.w, this
      }
      multiply(tt) {
        return new It(this._x * tt.x, this._y * tt.y, this._z * tt.z, this._w * tt.w)
      }
      multiplyToRef(tt, jt) {
        return jt.x = this._x * tt.x, jt.y = this._y * tt.y, jt.z = this._z * tt.z, jt.w = this._w * tt.w, jt
      }
      multiplyByFloats(tt, jt, bt, dt) {
        return new It(this._x * tt, this._y * jt, this._z * bt, this._w * dt)
      }
      divide(tt) {
        return new It(this._x / tt.x, this._y / tt.y, this._z / tt.z, this._w / tt.w)
      }
      divideToRef(tt, jt) {
        return jt.x = this._x / tt.x, jt.y = this._y / tt.y, jt.z = this._z / tt.z, jt.w = this._w / tt.w, jt
      }
      divideInPlace(tt) {
        return this.divideToRef(tt, this)
      }
      minimizeInPlace(tt) {
        return tt.x < this._x && (this.x = tt.x), tt.y < this._y && (this.y = tt.y), tt.z < this._z && (this.z = tt.z), tt.w < this._w && (this.w = tt.w), this
      }
      maximizeInPlace(tt) {
        return tt.x > this._x && (this.x = tt.x), tt.y > this._y && (this.y = tt.y), tt.z > this._z && (this.z = tt.z), tt.w > this._w && (this.w = tt.w), this
      }
      minimizeInPlaceFromFloats(tt, jt, bt, dt) {
        return this.x = Math.min(tt, this._x), this.y = Math.min(jt, this._y), this.z = Math.min(bt, this._z), this.w = Math.min(dt, this._w), this
      }
      maximizeInPlaceFromFloats(tt, jt, bt, dt) {
        return this.x = Math.max(tt, this._x), this.y = Math.max(jt, this._y), this.z = Math.max(bt, this._z), this.w = Math.max(dt, this._w), this
      }
      floorToRef(tt) {
        return tt.x = Math.floor(this._x), tt.y = Math.floor(this._y), tt.z = Math.floor(this._z), tt.w = Math.floor(this._w), tt
      }
      floor() {
        return new It(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(tt) {
        return tt.x = this._x - Math.floor(this._x), tt.y = this._y - Math.floor(this._y), tt.z = this._z - Math.floor(this._z), tt.w = this._w - Math.floor(this._w), tt
      }
      fract() {
        return new It(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(tt) {
        return 0 === tt || 1 === tt ? this : this.scaleInPlace(1 / tt)
      }
      normalizeToNew() {
        return this.normalizeToRef(new It)
      }
      normalizeToRef(tt) {
        const jt = this.length();
        return 0 === jt || 1 === jt ? (tt.x = this._x, tt.y = this._y, tt.z = this._z, tt.w = this._w, tt) : this.scaleToRef(1 / jt, tt)
      }
      toVector3() {
        return new pt(this._x, this._y, this._z)
      }
      clone() {
        return new It(this._x, this._y, this._z, this._w)
      }
      Tm(tt) {
        return this.x = tt.x, this.y = tt.y, this.z = tt.z, this.w = tt.w, this
      }
      ljt(tt, jt, bt, dt) {
        return this.x = tt, this.y = jt, this.z = bt, this.w = dt, this
      }
      set(tt, jt, bt, dt) {
        return this.ljt(tt, jt, bt, dt)
      }
      Ett(tt) {
        return this.x = this.y = this.z = this.w = tt, this
      }
      dot(tt) {
        return this._x * tt.x + this._y * tt.y + this._z * tt.z + this._w * tt.w
      }
      static FromArray(tt, jt) {
        return jt || (jt = 0), new It(tt[jt], tt[jt + 1], tt[jt + 2], tt[jt + 3])
      }
      static FromArrayToRef(tt, jt, bt) {
        return bt.x = tt[jt], bt.y = tt[jt + 1], bt.z = tt[jt + 2], bt.w = tt[jt + 3], bt
      }
      static FromFloatArrayToRef(tt, jt, bt) {
        return It.FromArrayToRef(tt, jt, bt), bt
      }
      static FromFloatsToRef(tt, jt, bt, dt, qt) {
        return qt.x = tt, qt.y = jt, qt.z = bt, qt.w = dt, qt
      }
      static Zero() {
        return new It(0, 0, 0, 0)
      }
      static One() {
        return new It(1, 1, 1, 1)
      }
      static Random() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new It((0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt))
      }
      static RandomToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        return bt.x = (0, Dt.RandomRange)(tt, jt), bt.y = (0, Dt.RandomRange)(tt, jt), bt.z = (0, Dt.RandomRange)(tt, jt), bt.w = (0, Dt.RandomRange)(tt, jt), bt
      }
      static Clamp(tt, jt, bt) {
        return It.ClampToRef(tt, jt, bt, new It)
      }
      static ClampToRef(tt, jt, bt, dt) {
        return dt.x = (0, Dt.Clamp)(tt.x, jt.x, bt.x), dt.y = (0, Dt.Clamp)(tt.y, jt.y, bt.y), dt.z = (0, Dt.Clamp)(tt.z, jt.z, bt.z), dt.w = (0, Dt.Clamp)(tt.w, jt.w, bt.w), dt
      }
      static CheckExtends(tt, jt, bt) {
        jt.minimizeInPlace(tt), bt.maximizeInPlace(tt)
      }
      static get ZeroReadOnly() {
        return It._ZeroReadOnly
      }
      static Normalize(tt) {
        return It.NormalizeToRef(tt, new It)
      }
      static NormalizeToRef(tt, jt) {
        return tt.normalizeToRef(jt), jt
      }
      static Minimize(tt, jt) {
        const bt = new It;
        return bt.Tm(tt), bt.minimizeInPlace(jt), bt
      }
      static Maximize(tt, jt) {
        const bt = new It;
        return bt.Tm(tt), bt.maximizeInPlace(jt), bt
      }
      static Distance(tt, jt) {
        return Math.sqrt(It.DistanceSquared(tt, jt))
      }
      static DistanceSquared(tt, jt) {
        const bt = tt.x - jt.x,
          dt = tt.y - jt.y,
          qt = tt.z - jt.z,
          Kt = tt.w - jt.w;
        return bt * bt + dt * dt + qt * qt + Kt * Kt
      }
      static Center(tt, jt) {
        return It.CenterToRef(tt, jt, new It)
      }
      static CenterToRef(tt, jt, bt) {
        return bt.x = (tt.x + jt.x) / 2, bt.y = (tt.y + jt.y) / 2, bt.z = (tt.z + jt.z) / 2, bt.w = (tt.w + jt.w) / 2, bt
      }
      static TransformCoordinates(tt, jt) {
        return It.TransformCoordinatesToRef(tt, jt, new It)
      }
      static TransformCoordinatesToRef(tt, jt, bt) {
        return It.TransformCoordinatesFromFloatsToRef(tt._x, tt._y, tt._z, jt, bt), bt
      }
      static TransformCoordinatesFromFloatsToRef(tt, jt, bt, dt, qt) {
        const Kt = dt.m,
          Wt = tt * Kt[0] + jt * Kt[4] + bt * Kt[8] + Kt[12],
          Dt = tt * Kt[1] + jt * Kt[5] + bt * Kt[9] + Kt[13],
          Qt = tt * Kt[2] + jt * Kt[6] + bt * Kt[10] + Kt[14],
          Ct = tt * Kt[3] + jt * Kt[7] + bt * Kt[11] + Kt[15];
        return qt.x = Wt, qt.y = Dt, qt.z = Qt, qt.w = Ct, qt
      }
      static TransformNormal(tt, jt) {
        return It.TransformNormalToRef(tt, jt, new It)
      }
      static TransformNormalToRef(tt, jt, bt) {
        const dt = jt.m,
          qt = tt.x * dt[0] + tt.y * dt[4] + tt.z * dt[8],
          Kt = tt.x * dt[1] + tt.y * dt[5] + tt.z * dt[9],
          Wt = tt.x * dt[2] + tt.y * dt[6] + tt.z * dt[10];
        return bt.x = qt, bt.y = Kt, bt.z = Wt, bt.w = tt.w, bt
      }
      static TransformNormalFromFloatsToRef(tt, jt, bt, dt, qt, Kt) {
        const Wt = qt.m;
        return Kt.x = tt * Wt[0] + jt * Wt[4] + bt * Wt[8], Kt.y = tt * Wt[1] + jt * Wt[5] + bt * Wt[9], Kt.z = tt * Wt[2] + jt * Wt[6] + bt * Wt[10], Kt.w = dt, Kt
      }
      static FromVector3(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new It(tt._x, tt._y, tt._z, jt)
      }
      static Dot(tt, jt) {
        return tt.x * jt.x + tt.y * jt.y + tt.z * jt.z + tt.w * jt.w
      }
    }
    It._V8PerformanceHack = new It(.5, .5, .5, .5), It._ZeroReadOnly = It.Zero();
    class Tt {
      get x() {
        return this._x
      }
      set x(tt) {
        this._x = tt, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(tt) {
        this._y = tt, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(tt) {
        this._z = tt, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(tt) {
        this._w = tt, this._isDirty = !0
      }
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = tt, this._y = jt, this._z = bt, this._w = dt
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let tt = Jt(this._x);
        return tt = 397 * tt ^ Jt(this._y), tt = 397 * tt ^ Jt(this._z), tt = 397 * tt ^ Jt(this._w), tt
      }
      RKt() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[jt] = this._x, tt[jt + 1] = this._y, tt[jt + 2] = this._z, tt[jt + 3] = this._w, this
      }
      wC(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Tt.FromArrayToRef(tt, jt, this)
      }
      equals(tt) {
        return tt && this._x === tt._x && this._y === tt._y && this._z === tt._z && this._w === tt._w
      }
      equalsWithEpsilon(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.b;
        return tt && (0, Dt.WithinEpsilon)(this._x, tt._x, jt) && (0, Dt.WithinEpsilon)(this._y, tt._y, jt) && (0, Dt.WithinEpsilon)(this._z, tt._z, jt) && (0, Dt.WithinEpsilon)(this._w, tt._w, jt)
      }
      isApprox(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt.b;
        return tt && ((0, Dt.WithinEpsilon)(this._x, tt._x, jt) && (0, Dt.WithinEpsilon)(this._y, tt._y, jt) && (0, Dt.WithinEpsilon)(this._z, tt._z, jt) && (0, Dt.WithinEpsilon)(this._w, tt._w, jt) || (0, Dt.WithinEpsilon)(this._x, -tt._x, jt) && (0, Dt.WithinEpsilon)(this._y, -tt._y, jt) && (0, Dt.WithinEpsilon)(this._z, -tt._z, jt) && (0, Dt.WithinEpsilon)(this._w, -tt._w, jt))
      }
      clone() {
        return new Tt(this._x, this._y, this._z, this._w)
      }
      Tm(tt) {
        return this._x = tt._x, this._y = tt._y, this._z = tt._z, this._w = tt._w, this._isDirty = !0, this
      }
      ljt(tt, jt, bt, dt) {
        return this._x = tt, this._y = jt, this._z = bt, this._w = dt, this._isDirty = !0, this
      }
      set(tt, jt, bt, dt) {
        return this.ljt(tt, jt, bt, dt)
      }
      Ett(tt) {
        return this.ljt(tt, tt, tt, tt)
      }
      add(tt) {
        return new Tt(this._x + tt._x, this._y + tt._y, this._z + tt._z, this._w + tt._w)
      }
      addInPlace(tt) {
        return this._x += tt._x, this._y += tt._y, this._z += tt._z, this._w += tt._w, this._isDirty = !0, this
      }
      addToRef(tt, jt) {
        return jt._x = this._x + tt._x, jt._y = this._y + tt._y, jt._z = this._z + tt._z, jt._w = this._w + tt._w, jt._isDirty = !0, jt
      }
      addInPlaceFromFloats(tt, jt, bt, dt) {
        return this._x += tt, this._y += jt, this._z += bt, this._w += dt, this._isDirty = !0, this
      }
      subtractToRef(tt, jt) {
        return jt._x = this._x - tt._x, jt._y = this._y - tt._y, jt._z = this._z - tt._z, jt._w = this._w - tt._w, jt._isDirty = !0, jt
      }
      subtractFromFloats(tt, jt, bt, dt) {
        return this.subtractFromFloatsToRef(tt, jt, bt, dt, new Tt)
      }
      subtractFromFloatsToRef(tt, jt, bt, dt, qt) {
        return qt._x = this._x - tt, qt._y = this._y - jt, qt._z = this._z - bt, qt._w = this._w - dt, qt._isDirty = !0, qt
      }
      subtract(tt) {
        return new Tt(this._x - tt._x, this._y - tt._y, this._z - tt._z, this._w - tt._w)
      }
      GKt(tt) {
        return this._x -= tt._x, this._y -= tt._y, this._z -= tt._z, this._w -= tt._w, this._isDirty = !0, this
      }
      scale(tt) {
        return new Tt(this._x * tt, this._y * tt, this._z * tt, this._w * tt)
      }
      scaleToRef(tt, jt) {
        return jt._x = this._x * tt, jt._y = this._y * tt, jt._z = this._z * tt, jt._w = this._w * tt, jt._isDirty = !0, jt
      }
      scaleInPlace(tt) {
        return this._x *= tt, this._y *= tt, this._z *= tt, this._w *= tt, this._isDirty = !0, this
      }
      scaleAndAddToRef(tt, jt) {
        return jt._x += this._x * tt, jt._y += this._y * tt, jt._z += this._z * tt, jt._w += this._w * tt, jt._isDirty = !0, jt
      }
      multiply(tt) {
        const jt = new Tt(0, 0, 0, 1);
        return this.multiplyToRef(tt, jt), jt
      }
      multiplyToRef(tt, jt) {
        const bt = this._x * tt._w + this._y * tt._z - this._z * tt._y + this._w * tt._x,
          dt = -this._x * tt._z + this._y * tt._w + this._z * tt._x + this._w * tt._y,
          qt = this._x * tt._y - this._y * tt._x + this._z * tt._w + this._w * tt._z,
          Kt = -this._x * tt._x - this._y * tt._y - this._z * tt._z + this._w * tt._w;
        return jt.ljt(bt, dt, qt, Kt), jt
      }
      multiplyInPlace(tt) {
        return this.multiplyToRef(tt, this)
      }
      multiplyByFloats(tt, jt, bt, dt) {
        return this._x *= tt, this._y *= jt, this._z *= bt, this._w *= dt, this._isDirty = !0, this
      }
      divide(tt) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(tt, jt) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(tt) {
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
      kT() {
        return this.negateToRef(new Tt)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(tt) {
        return tt._x = -this._x, tt._y = -this._y, tt._z = -this._z, tt._w = -this._w, tt._isDirty = !0, tt
      }
      Aat(tt, jt, bt, dt) {
        return this._x === tt && this._y === jt && this._z === bt && this._w === dt
      }
      floorToRef(tt) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(tt) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(tt) {
        return tt.ljt(-this._x, -this._y, -this._z, this._w), tt
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new Tt(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const tt = this.conjugate(),
          jt = this.lengthSquared();
        return 0 == jt || 1 == jt || tt.scaleInPlace(1 / jt), tt
      }
      invertInPlace() {
        this.conjugateInPlace();
        const tt = this.lengthSquared();
        return 0 == tt || 1 == tt || this.scaleInPlace(1 / tt), this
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
      normalizeFromLength(tt) {
        return 0 === tt || 1 === tt ? this : this.scaleInPlace(1 / tt)
      }
      normalizeToNew() {
        const tt = new Tt(0, 0, 0, 1);
        return this.normalizeToRef(tt), tt
      }
      normalizeToRef(tt) {
        const jt = this.length();
        return 0 === jt || 1 === jt ? tt.ljt(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / jt, tt)
      }
      toEulerAngles() {
        const tt = pt.Zero();
        return this.toEulerAnglesToRef(tt), tt
      }
      toEulerAnglesToRef(tt) {
        const jt = this._z,
          bt = this._x,
          dt = this._y,
          qt = this._w,
          Kt = dt * jt - bt * qt,
          Wt = .4999999;
        if (Kt < -Wt) tt._y = 2 * Math.atan2(dt, qt), tt._x = Math.PI / 2, tt._z = 0, tt._isDirty = !0;
        else if (Kt > Wt) tt._y = 2 * Math.atan2(dt, qt), tt._x = -Math.PI / 2, tt._z = 0, tt._isDirty = !0;
        else {
          const Wt = qt * qt,
            Dt = jt * jt,
            Qt = bt * bt,
            Ct = dt * dt;
          tt._z = Math.atan2(2 * (bt * dt + jt * qt), -Dt - Qt + Ct + Wt), tt._x = Math.asin(-2 * Kt), tt._y = Math.atan2(2 * (jt * bt + dt * qt), Dt - Qt - Ct + Wt), tt._isDirty = !0
        }
        return tt
      }
      toAlphaBetaGammaToRef(tt) {
        const jt = this._z,
          bt = this._x,
          dt = this._y,
          qt = this._w,
          Kt = Math.sqrt(bt * bt + dt * dt),
          Wt = Math.sqrt(jt * jt + qt * qt),
          Dt = 2 * Math.atan2(Kt, Wt),
          Qt = 2 * Math.atan2(jt, qt),
          Ct = 2 * Math.atan2(dt, bt),
          Jt = (Qt + Ct) / 2,
          Vt = (Qt - Ct) / 2;
        return tt.set(Vt, Dt, Jt), tt
      }
      toRotationMatrix(tt) {
        return nt.FromQuaternionToRef(this, tt), tt
      }
      fromRotationMatrix(tt) {
        return Tt.FromRotationMatrixToRef(tt, this), this
      }
      dot(tt) {
        return this._x * tt._x + this._y * tt._y + this._z * tt._z + this._w * tt._w
      }
      toAxisAngle() {
        const tt = pt.Zero();
        return {
          axis: tt,
          angle: this.toAxisAngleToRef(tt)
        }
      }
      toAxisAngleToRef(tt) {
        let jt;
        const bt = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          dt = this._w;
        return bt > 0 ? (jt = 2 * Math.atan2(bt, dt), tt.set(this._x / bt, this._y / bt, this._z / bt)) : (jt = 0, tt.set(1, 0, 0)), jt
      }
      static FromRotationMatrix(tt) {
        const jt = new Tt;
        return Tt.FromRotationMatrixToRef(tt, jt), jt
      }
      static FromRotationMatrixToRef(tt, jt) {
        const bt = tt.m,
          dt = bt[0],
          qt = bt[4],
          Kt = bt[8],
          Wt = bt[1],
          Dt = bt[5],
          Qt = bt[9],
          Ct = bt[2],
          Jt = bt[6],
          Vt = bt[10],
          pt = dt + Dt + Vt;
        let It;
        return pt > 0 ? (It = .5 / Math.sqrt(pt + 1), jt._w = .25 / It, jt._x = (Jt - Qt) * It, jt._y = (Kt - Ct) * It, jt._z = (Wt - qt) * It, jt._isDirty = !0) : dt > Dt && dt > Vt ? (It = 2 * Math.sqrt(1 + dt - Dt - Vt), jt._w = (Jt - Qt) / It, jt._x = .25 * It, jt._y = (qt + Wt) / It, jt._z = (Kt + Ct) / It, jt._isDirty = !0) : Dt > Vt ? (It = 2 * Math.sqrt(1 + Dt - dt - Vt), jt._w = (Kt - Ct) / It, jt._x = (qt + Wt) / It, jt._y = .25 * It, jt._z = (Qt + Jt) / It, jt._isDirty = !0) : (It = 2 * Math.sqrt(1 + Vt - dt - Dt), jt._w = (Wt - qt) / It, jt._x = (Kt + Ct) / It, jt._y = (Qt + Jt) / It, jt._z = .25 * It, jt._isDirty = !0), jt
      }
      static Dot(tt, jt) {
        return tt._x * jt._x + tt._y * jt._y + tt._z * jt._z + tt._w * jt._w
      }
      static AreClose(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const dt = Tt.Dot(tt, jt);
        return 1 - dt * dt <= bt
      }
      static SmoothToRef(tt, jt, bt, dt, qt) {
        let Kt = 0 === dt ? 1 : bt / dt;
        return Kt = (0, Dt.Clamp)(Kt, 0, 1), Tt.SlerpToRef(tt, jt, Kt, qt), qt
      }
      static Zero() {
        return new Tt(0, 0, 0, 0)
      }
      static Inverse(tt) {
        return new Tt(-tt._x, -tt._y, -tt._z, tt._w)
      }
      static InverseToRef(tt, jt) {
        return jt.set(-tt._x, -tt._y, -tt._z, tt._w), jt
      }
      static Identity() {
        return new Tt(0, 0, 0, 1)
      }
      static IsIdentity(tt) {
        return tt && 0 === tt._x && 0 === tt._y && 0 === tt._z && 1 === tt._w
      }
      static RotationAxis(tt, jt) {
        return Tt.RotationAxisToRef(tt, jt, new Tt)
      }
      static RotationAxisToRef(tt, jt, bt) {
        bt._w = Math.cos(jt / 2);
        const dt = Math.sin(jt / 2) / tt.length();
        return bt._x = tt._x * dt, bt._y = tt._y * dt, bt._z = tt._z * dt, bt._isDirty = !0, bt
      }
      static FromArray(tt, jt) {
        return jt || (jt = 0), new Tt(tt[jt], tt[jt + 1], tt[jt + 2], tt[jt + 3])
      }
      static FromArrayToRef(tt, jt, bt) {
        return bt._x = tt[jt], bt._y = tt[jt + 1], bt._z = tt[jt + 2], bt._w = tt[jt + 3], bt._isDirty = !0, bt
      }
      static FromFloatsToRef(tt, jt, bt, dt, qt) {
        return qt.ljt(tt, jt, bt, dt), qt
      }
      static FromEulerAngles(tt, jt, bt) {
        const dt = new Tt;
        return Tt.RotationYawPitchRollToRef(jt, tt, bt, dt), dt
      }
      static FromEulerAnglesToRef(tt, jt, bt, dt) {
        return Tt.RotationYawPitchRollToRef(jt, tt, bt, dt), dt
      }
      static FromEulerVector(tt) {
        const jt = new Tt;
        return Tt.RotationYawPitchRollToRef(tt._y, tt._x, tt._z, jt), jt
      }
      static FromEulerVectorToRef(tt, jt) {
        return Tt.RotationYawPitchRollToRef(tt._y, tt._x, tt._z, jt), jt
      }
      static FromUnitVectorsToRef(tt, jt, bt) {
        let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dt.b;
        const Kt = pt.Dot(tt, jt) + 1;
        return Kt < qt ? Math.abs(tt.x) > Math.abs(tt.z) ? bt.set(-tt.y, tt.x, 0, 0) : bt.set(0, -tt.z, tt.y, 0) : (pt.CrossToRef(tt, jt, rt.sI[0]), bt.set(rt.sI[0].x, rt.sI[0].y, rt.sI[0].z, Kt)), bt.normalize()
      }
      static RotationYawPitchRoll(tt, jt, bt) {
        const dt = new Tt;
        return Tt.RotationYawPitchRollToRef(tt, jt, bt, dt), dt
      }
      static RotationYawPitchRollToRef(tt, jt, bt, dt) {
        const qt = .5 * bt,
          Kt = .5 * jt,
          Wt = .5 * tt,
          Dt = Math.sin(qt),
          Qt = Math.cos(qt),
          Ct = Math.sin(Kt),
          Jt = Math.cos(Kt),
          Vt = Math.sin(Wt),
          pt = Math.cos(Wt);
        return dt._x = pt * Ct * Qt + Vt * Jt * Dt, dt._y = Vt * Jt * Qt - pt * Ct * Dt, dt._z = pt * Jt * Dt - Vt * Ct * Qt, dt._w = pt * Jt * Qt + Vt * Ct * Dt, dt._isDirty = !0, dt
      }
      static RotationAlphaBetaGamma(tt, jt, bt) {
        const dt = new Tt;
        return Tt.RotationAlphaBetaGammaToRef(tt, jt, bt, dt), dt
      }
      static RotationAlphaBetaGammaToRef(tt, jt, bt, dt) {
        const qt = .5 * (bt + tt),
          Kt = .5 * (bt - tt),
          Wt = .5 * jt;
        return dt._x = Math.cos(Kt) * Math.sin(Wt), dt._y = Math.sin(Kt) * Math.sin(Wt), dt._z = Math.sin(qt) * Math.cos(Wt), dt._w = Math.cos(qt) * Math.cos(Wt), dt._isDirty = !0, dt
      }
      static RotationQuaternionFromAxis(tt, jt, bt) {
        const dt = new Tt(0, 0, 0, 0);
        return Tt.RotationQuaternionFromAxisToRef(tt, jt, bt, dt), dt
      }
      static RotationQuaternionFromAxisToRef(tt, jt, bt, dt) {
        const qt = ot.Matrix[0];
        return tt = tt.normalizeToRef(ot.sI[0]), jt = jt.normalizeToRef(ot.sI[1]), bt = bt.normalizeToRef(ot.sI[2]), nt.FromXYZAxesToRef(tt, jt, bt, qt), Tt.FromRotationMatrixToRef(qt, dt), dt
      }
      static FromLookDirectionLH(tt, jt) {
        const bt = new Tt;
        return Tt.FromLookDirectionLHToRef(tt, jt, bt), bt
      }
      static FromLookDirectionLHToRef(tt, jt, bt) {
        const dt = ot.Matrix[0];
        return nt.LookDirectionLHToRef(tt, jt, dt), Tt.FromRotationMatrixToRef(dt, bt), bt
      }
      static FromLookDirectionRH(tt, jt) {
        const bt = new Tt;
        return Tt.FromLookDirectionRHToRef(tt, jt, bt), bt
      }
      static FromLookDirectionRHToRef(tt, jt, bt) {
        const dt = ot.Matrix[0];
        return nt.LookDirectionRHToRef(tt, jt, dt), Tt.FromRotationMatrixToRef(dt, bt)
      }
      static Slerp(tt, jt, bt) {
        const dt = Tt.Identity();
        return Tt.SlerpToRef(tt, jt, bt, dt), dt
      }
      static SlerpToRef(tt, jt, bt, dt) {
        let qt, Kt, Wt = tt._x * jt._x + tt._y * jt._y + tt._z * jt._z + tt._w * jt._w,
          Dt = !1;
        if (Wt < 0 && (Dt = !0, Wt = -Wt), Wt > .999999) Kt = 1 - bt, qt = Dt ? -bt : bt;
        else {
          const tt = Math.acos(Wt),
            jt = 1 / Math.sin(tt);
          Kt = Math.sin((1 - bt) * tt) * jt, qt = Dt ? -Math.sin(bt * tt) * jt : Math.sin(bt * tt) * jt
        }
        return dt._x = Kt * tt._x + qt * jt._x, dt._y = Kt * tt._y + qt * jt._y, dt._z = Kt * tt._z + qt * jt._z, dt._w = Kt * tt._w + qt * jt._w, dt._isDirty = !0, dt
      }
      static Hermite(tt, jt, bt, dt, qt) {
        const Kt = qt * qt,
          Wt = qt * Kt,
          Dt = 2 * Wt - 3 * Kt + 1,
          Qt = -2 * Wt + 3 * Kt,
          Ct = Wt - 2 * Kt + qt,
          Jt = Wt - Kt,
          Vt = tt._x * Dt + bt._x * Qt + jt._x * Ct + dt._x * Jt,
          pt = tt._y * Dt + bt._y * Qt + jt._y * Ct + dt._y * Jt,
          It = tt._z * Dt + bt._z * Qt + jt._z * Ct + dt._z * Jt,
          nt = tt._w * Dt + bt._w * Qt + jt._w * Ct + dt._w * Jt;
        return new Tt(Vt, pt, It, nt)
      }
      static Hermite1stDerivative(tt, jt, bt, dt, qt) {
        const Kt = new Tt;
        return this.Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt), Kt
      }
      static Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt) {
        const Wt = qt * qt;
        return Kt._x = 6 * (Wt - qt) * tt._x + (3 * Wt - 4 * qt + 1) * jt._x + 6 * (-Wt + qt) * bt._x + (3 * Wt - 2 * qt) * dt._x, Kt._y = 6 * (Wt - qt) * tt._y + (3 * Wt - 4 * qt + 1) * jt._y + 6 * (-Wt + qt) * bt._y + (3 * Wt - 2 * qt) * dt._y, Kt._z = 6 * (Wt - qt) * tt._z + (3 * Wt - 4 * qt + 1) * jt._z + 6 * (-Wt + qt) * bt._z + (3 * Wt - 2 * qt) * dt._z, Kt._w = 6 * (Wt - qt) * tt._w + (3 * Wt - 4 * qt + 1) * jt._w + 6 * (-Wt + qt) * bt._w + (3 * Wt - 2 * qt) * dt._w, Kt._isDirty = !0, Kt
      }
      static Normalize(tt) {
        const jt = Tt.Zero();
        return Tt.NormalizeToRef(tt, jt), jt
      }
      static NormalizeToRef(tt, jt) {
        return tt.normalizeToRef(jt), jt
      }
      static Clamp(tt, jt, bt) {
        const dt = new Tt;
        return Tt.ClampToRef(tt, jt, bt, dt), dt
      }
      static ClampToRef(tt, jt, bt, dt) {
        return dt.ljt((0, Dt.Clamp)(tt.x, jt.x, bt.x), (0, Dt.Clamp)(tt.y, jt.y, bt.y), (0, Dt.Clamp)(tt.z, jt.z, bt.z), (0, Dt.Clamp)(tt.w, jt.w, bt.w))
      }
      static Random() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Tt((0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt))
      }
      static RandomToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).ljt((0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt), (0, Dt.RandomRange)(tt, jt))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(tt, jt) {
        return Math.sqrt(Tt.DistanceSquared(tt, jt))
      }
      static DistanceSquared(tt, jt) {
        const bt = tt.x - jt.x,
          dt = tt.y - jt.y,
          qt = tt.z - jt.z,
          Kt = tt.w - jt.w;
        return bt * bt + dt * dt + qt * qt + Kt * Kt
      }
      static Center(tt, jt) {
        return Tt.CenterToRef(tt, jt, Tt.Zero())
      }
      static CenterToRef(tt, jt, bt) {
        return bt.ljt((tt.x + jt.x) / 2, (tt.y + jt.y) / 2, (tt.z + jt.z) / 2, (tt.w + jt.w) / 2)
      }
    }
    Tt._V8PerformanceHack = new Tt(.5, .5, .5, .5);
    class nt {
      static get Use64Bits() {
        return Kt.b.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = Qt.n._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = tt, this._isIdentity3x2 = tt || bt, this._isIdentityDirty = !this._isIdentity && jt, this._isIdentity3x2Dirty = !this._isIdentity3x2 && dt
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Kt.b.MatrixTrackPrecisionChange && Kt.b.MatrixTrackedMatrices.push(this), this._m = new Kt.b.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const tt = this._m;
          this._isIdentity = 1 === tt[0] && 0 === tt[1] && 0 === tt[2] && 0 === tt[3] && 0 === tt[4] && 1 === tt[5] && 0 === tt[6] && 0 === tt[7] && 0 === tt[8] && 0 === tt[9] && 1 === tt[10] && 0 === tt[11] && 0 === tt[12] && 0 === tt[13] && 0 === tt[14] && 1 === tt[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const tt = this._m,
          jt = tt[0],
          bt = tt[1],
          dt = tt[2],
          qt = tt[3],
          Kt = tt[4],
          Wt = tt[5],
          Dt = tt[6],
          Qt = tt[7],
          Ct = tt[8],
          Jt = tt[9],
          Vt = tt[10],
          pt = tt[11],
          It = tt[12],
          Tt = tt[13],
          nt = tt[14],
          ot = tt[15],
          rt = Vt * ot - nt * pt,
          it = Jt * ot - Tt * pt,
          Rt = Jt * nt - Tt * Vt,
          zt = Ct * ot - It * pt,
          lt = Ct * nt - Vt * It,
          Bt = Ct * Tt - It * Jt;
        return jt * +(Wt * rt - Dt * it + Qt * Rt) + bt * -(Kt * rt - Dt * zt + Qt * lt) + dt * +(Kt * it - Wt * zt + Qt * Bt) + qt * -(Kt * Rt - Wt * lt + Dt * Bt)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!tt) return this._m;
        const bt = this._m;
        for (let dt = 0; dt < 16; dt++) tt[jt + dt] = bt[dt];
        return this
      }
      RKt() {
        return this._m
      }
      wC(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return nt.FromArrayToRef(tt, jt, this)
      }
      ljt() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return nt.FromArrayToRef(jt, 0, this)
      }
      set() {
        const tt = this._m;
        for (let jt = 0; jt < 16; jt++) tt[jt] = jt < 0 || arguments.length <= jt ? void 0 : arguments[jt];
        return this.markAsUpdated(), this
      }
      Ett(tt) {
        const jt = this._m;
        for (let bt = 0; bt < 16; bt++) jt[bt] = tt;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return nt.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(tt) {
        const jt = new nt;
        return this.addToRef(tt, jt), jt
      }
      addToRef(tt, jt) {
        const bt = this._m,
          dt = jt._m,
          qt = tt.m;
        for (let Kt = 0; Kt < 16; Kt++) dt[Kt] = bt[Kt] + qt[Kt];
        return jt.markAsUpdated(), jt
      }
      addToSelf(tt) {
        const jt = this._m,
          bt = tt.m;
        return jt[0] += bt[0], jt[1] += bt[1], jt[2] += bt[2], jt[3] += bt[3], jt[4] += bt[4], jt[5] += bt[5], jt[6] += bt[6], jt[7] += bt[7], jt[8] += bt[8], jt[9] += bt[9], jt[10] += bt[10], jt[11] += bt[11], jt[12] += bt[12], jt[13] += bt[13], jt[14] += bt[14], jt[15] += bt[15], this.markAsUpdated(), this
      }
      addInPlace(tt) {
        const jt = this._m,
          bt = tt.m;
        for (let dt = 0; dt < 16; dt++) jt[dt] += bt[dt];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const tt = this._m;
        for (let jt = 0; jt < 16; jt++) tt[jt] += jt < 0 || arguments.length <= jt ? void 0 : arguments[jt];
        return this.markAsUpdated(), this
      }
      subtract(tt) {
        const jt = this._m,
          bt = tt.m;
        for (let dt = 0; dt < 16; dt++) jt[dt] -= bt[dt];
        return this.markAsUpdated(), this
      }
      subtractToRef(tt, jt) {
        const bt = this._m,
          dt = tt.m,
          qt = jt._m;
        for (let Kt = 0; Kt < 16; Kt++) qt[Kt] = bt[Kt] - dt[Kt];
        return jt.markAsUpdated(), jt
      }
      GKt(tt) {
        const jt = this._m,
          bt = tt.m;
        for (let dt = 0; dt < 16; dt++) jt[dt] -= bt[dt];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return this.subtractFromFloatsToRef(...jt, new nt)
      }
      subtractFromFloatsToRef() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        const dt = jt.pop(),
          qt = this._m,
          Kt = dt._m,
          Wt = jt;
        for (let Dt = 0; Dt < 16; Dt++) Kt[Dt] = qt[Dt] - Wt[Dt];
        return dt.markAsUpdated(), dt
      }
      invertToRef(tt) {
        return !0 === this._isIdentity ? (nt.IdentityToRef(tt), tt) : ((0, Qt.i)(this, tt.RKt()) ? tt.markAsUpdated() : tt.Tm(this), tt)
      }
      addAtIndex(tt, jt) {
        return this._m[tt] += jt, this.markAsUpdated(), this
      }
      multiplyAtIndex(tt, jt) {
        return this._m[tt] *= jt, this.markAsUpdated(), this
      }
      setTranslationFromFloats(tt, jt, bt) {
        return this._m[12] = tt, this._m[13] = jt, this._m[14] = bt, this.markAsUpdated(), this
      }
      addTranslationFromFloats(tt, jt, bt) {
        return this._m[12] += tt, this._m[13] += jt, this._m[14] += bt, this.markAsUpdated(), this
      }
      setTranslation(tt) {
        return this.setTranslationFromFloats(tt._x, tt._y, tt._z)
      }
      getTranslation() {
        return new pt(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(tt) {
        return tt.x = this._m[12], tt.y = this._m[13], tt.z = this._m[14], tt
      }
      removeRotationAndScaling() {
        const tt = this.m;
        return nt.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tt[12], tt[13], tt[14], tt[15], this), this._updateIdentityStatus(0 === tt[12] && 0 === tt[13] && 0 === tt[14] && 1 === tt[15]), this
      }
      Tm(tt) {
        tt.copyToArray(this._m);
        const jt = tt;
        return this.updateFlag = jt.updateFlag, this._updateIdentityStatus(jt._isIdentity, jt._isIdentityDirty, jt._isIdentity3x2, jt._isIdentity3x2Dirty), this
      }
      copyToArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, Qt.e)(this, tt, jt), this
      }
      multiply(tt) {
        const jt = new nt;
        return this.multiplyToRef(tt, jt), jt
      }
      multiplyInPlace(tt) {
        const jt = this._m,
          bt = tt.m;
        for (let dt = 0; dt < 16; dt++) jt[dt] *= bt[dt];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const tt = this._m;
        for (let jt = 0; jt < 16; jt++) tt[jt] *= jt < 0 || arguments.length <= jt ? void 0 : arguments[jt];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        const dt = jt.pop(),
          qt = this._m,
          Kt = dt._m,
          Wt = jt;
        for (let Dt = 0; Dt < 16; Dt++) Kt[Dt] = qt[Dt] * Wt[Dt];
        return dt.markAsUpdated(), dt
      }
      multiplyToRef(tt, jt) {
        return this._isIdentity ? (jt.Tm(tt), jt) : tt._isIdentity ? (jt.Tm(this), jt) : (this.multiplyToArray(tt, jt._m, 0), jt.markAsUpdated(), jt)
      }
      multiplyToArray(tt, jt, bt) {
        return (0, Qt.q)(this, tt, jt, bt), this
      }
      divide(tt) {
        return this.divideToRef(tt, new nt)
      }
      divideToRef(tt, jt) {
        const bt = this._m,
          dt = tt.m,
          qt = jt._m;
        for (let Kt = 0; Kt < 16; Kt++) qt[Kt] = bt[Kt] / dt[Kt];
        return jt.markAsUpdated(), jt
      }
      divideInPlace(tt) {
        const jt = this._m,
          bt = tt.m;
        for (let dt = 0; dt < 16; dt++) jt[dt] /= bt[dt];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(tt) {
        const jt = this._m,
          bt = tt.m;
        for (let dt = 0; dt < 16; dt++) jt[dt] = Math.min(jt[dt], bt[dt]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const tt = this._m;
        for (let jt = 0; jt < 16; jt++) tt[jt] = Math.min(tt[jt], jt < 0 || arguments.length <= jt ? void 0 : arguments[jt]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(tt) {
        const jt = this._m,
          bt = tt.m;
        for (let dt = 0; dt < 16; dt++) jt[dt] = Math.max(jt[dt], bt[dt]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const tt = this._m;
        for (let jt = 0; jt < 16; jt++) tt[jt] = Math.max(tt[jt], jt < 0 || arguments.length <= jt ? void 0 : arguments[jt]);
        return this.markAsUpdated(), this
      }
      kT() {
        return this.negateToRef(new nt)
      }
      negateInPlace() {
        const tt = this._m;
        for (let jt = 0; jt < 16; jt++) tt[jt] = -tt[jt];
        return this.markAsUpdated(), this
      }
      negateToRef(tt) {
        const jt = this._m,
          bt = tt._m;
        for (let dt = 0; dt < 16; dt++) bt[dt] = -jt[dt];
        return tt.markAsUpdated(), tt
      }
      equals(tt) {
        const jt = tt;
        if (!jt) return !1;
        if ((this._isIdentity || jt._isIdentity) && !this._isIdentityDirty && !jt._isIdentityDirty) return this._isIdentity && jt._isIdentity;
        const bt = this.m,
          dt = jt.m;
        return bt[0] === dt[0] && bt[1] === dt[1] && bt[2] === dt[2] && bt[3] === dt[3] && bt[4] === dt[4] && bt[5] === dt[5] && bt[6] === dt[6] && bt[7] === dt[7] && bt[8] === dt[8] && bt[9] === dt[9] && bt[10] === dt[10] && bt[11] === dt[11] && bt[12] === dt[12] && bt[13] === dt[13] && bt[14] === dt[14] && bt[15] === dt[15]
      }
      equalsWithEpsilon(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = this._m,
          dt = tt.m;
        for (let qt = 0; qt < 16; qt++)
          if (!(0, Dt.WithinEpsilon)(bt[qt], dt[qt], jt)) return !1;
        return !0
      }
      Aat() {
        const tt = this._m;
        for (let jt = 0; jt < 16; jt++)
          if (tt[jt] != (jt < 0 || arguments.length <= jt ? void 0 : arguments[jt])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new nt)
      }
      floorToRef(tt) {
        const jt = this._m,
          bt = tt._m;
        for (let dt = 0; dt < 16; dt++) bt[dt] = Math.floor(jt[dt]);
        return tt.markAsUpdated(), tt
      }
      fract() {
        return this.fractToRef(new nt)
      }
      fractToRef(tt) {
        const jt = this._m,
          bt = tt._m;
        for (let dt = 0; dt < 16; dt++) bt[dt] = jt[dt] - Math.floor(jt[dt]);
        return tt.markAsUpdated(), tt
      }
      clone() {
        const tt = new nt;
        return tt.Tm(this), tt
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let tt = Jt(this._m[0]);
        for (let jt = 1; jt < 16; jt++) tt = 397 * tt ^ Jt(this._m[jt]);
        return tt
      }
      decomposeToTransformNode(tt) {
        return tt.rotationQuaternion = tt.rotationQuaternion || new Tt, this.decompose(tt.iJ, tt.rotationQuaternion, tt.position)
      }
      decompose(tt, jt, bt, dt) {
        let qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return bt && bt.Ett(0), tt && tt.Ett(1), jt && jt.ljt(0, 0, 0, 1), !0;
        const Kt = this._m;
        if (bt && bt.ljt(Kt[12], Kt[13], Kt[14]), (tt = tt || ot.sI[0]).x = Math.sqrt(Kt[0] * Kt[0] + Kt[1] * Kt[1] + Kt[2] * Kt[2]), tt.y = Math.sqrt(Kt[4] * Kt[4] + Kt[5] * Kt[5] + Kt[6] * Kt[6]), tt.z = Math.sqrt(Kt[8] * Kt[8] + Kt[9] * Kt[9] + Kt[10] * Kt[10]), dt) {
          const jt = (qt ? dt.absoluteScaling.x : dt.iJ.x) < 0 ? -1 : 1,
            bt = (qt ? dt.absoluteScaling.y : dt.iJ.y) < 0 ? -1 : 1,
            Kt = (qt ? dt.absoluteScaling.z : dt.iJ.z) < 0 ? -1 : 1;
          tt.x *= jt, tt.y *= bt, tt.z *= Kt
        } else this.determinant() <= 0 && (tt.y *= -1);
        if (0 === tt._x || 0 === tt._y || 0 === tt._z) return jt && jt.ljt(0, 0, 0, 1), !1;
        if (jt) {
          const bt = 1 / tt._x,
            dt = 1 / tt._y,
            qt = 1 / tt._z;
          nt.FromValuesToRef(Kt[0] * bt, Kt[1] * bt, Kt[2] * bt, 0, Kt[4] * dt, Kt[5] * dt, Kt[6] * dt, 0, Kt[8] * qt, Kt[9] * qt, Kt[10] * qt, 0, 0, 0, 0, 1, ot.Matrix[0]), Tt.FromRotationMatrixToRef(ot.Matrix[0], jt)
        }
        return !0
      }
      getRow(tt) {
        if (tt < 0 || tt > 3) return null;
        const jt = 4 * tt;
        return new It(this._m[jt + 0], this._m[jt + 1], this._m[jt + 2], this._m[jt + 3])
      }
      getRowToRef(tt, jt) {
        if (tt >= 0 && tt <= 3) {
          const bt = 4 * tt;
          jt.x = this._m[bt + 0], jt.y = this._m[bt + 1], jt.z = this._m[bt + 2], jt.w = this._m[bt + 3]
        }
        return jt
      }
      setRow(tt, jt) {
        return this.setRowFromFloats(tt, jt.x, jt.y, jt.z, jt.w)
      }
      transpose() {
        const tt = new nt;
        return nt.TransposeToRef(this, tt), tt
      }
      transposeToRef(tt) {
        return nt.TransposeToRef(this, tt), tt
      }
      setRowFromFloats(tt, jt, bt, dt, qt) {
        if (tt < 0 || tt > 3) return this;
        const Kt = 4 * tt;
        return this._m[Kt + 0] = jt, this._m[Kt + 1] = bt, this._m[Kt + 2] = dt, this._m[Kt + 3] = qt, this.markAsUpdated(), this
      }
      scale(tt) {
        const jt = new nt;
        return this.scaleToRef(tt, jt), jt
      }
      scaleToRef(tt, jt) {
        for (let bt = 0; bt < 16; bt++) jt._m[bt] = this._m[bt] * tt;
        return jt.markAsUpdated(), jt
      }
      scaleAndAddToRef(tt, jt) {
        for (let bt = 0; bt < 16; bt++) jt._m[bt] += this._m[bt] * tt;
        return jt.markAsUpdated(), jt
      }
      scaleInPlace(tt) {
        const jt = this._m;
        for (let bt = 0; bt < 16; bt++) jt[bt] *= tt;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(tt) {
        const jt = ot.Matrix[0];
        this.invertToRef(jt), jt.transposeToRef(tt);
        const bt = tt._m;
        return nt.FromValuesToRef(bt[0], bt[1], bt[2], 0, bt[4], bt[5], bt[6], 0, bt[8], bt[9], bt[10], 0, 0, 0, 0, 1, tt), tt
      }
      getRotationMatrix() {
        const tt = new nt;
        return this.getRotationMatrixToRef(tt), tt
      }
      getRotationMatrixToRef(tt) {
        const jt = ot.sI[0];
        if (!this.decompose(jt)) return nt.IdentityToRef(tt), tt;
        const bt = this._m,
          dt = 1 / jt._x,
          qt = 1 / jt._y,
          Kt = 1 / jt._z;
        return nt.FromValuesToRef(bt[0] * dt, bt[1] * dt, bt[2] * dt, 0, bt[4] * qt, bt[5] * qt, bt[6] * qt, 0, bt[8] * Kt, bt[9] * Kt, bt[10] * Kt, 0, 0, 0, 0, 1, tt), tt
      }
      toggleModelMatrixHandInPlace() {
        const tt = this._m;
        return tt[2] *= -1, tt[6] *= -1, tt[8] *= -1, tt[9] *= -1, tt[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const tt = this._m;
        return tt[8] *= -1, tt[9] *= -1, tt[10] *= -1, tt[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(it, this), this
      }
      static FromArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const bt = new nt;
        return nt.FromArrayToRef(tt, jt, bt), bt
      }
      static FromArrayToRef(tt, jt, bt) {
        for (let dt = 0; dt < 16; dt++) bt._m[dt] = tt[dt + jt];
        return bt.markAsUpdated(), bt
      }
      static FromFloat32ArrayToRefScaled(tt, jt, bt, dt) {
        return dt._m[0] = tt[0 + jt] * bt, dt._m[1] = tt[1 + jt] * bt, dt._m[2] = tt[2 + jt] * bt, dt._m[3] = tt[3 + jt] * bt, dt._m[4] = tt[4 + jt] * bt, dt._m[5] = tt[5 + jt] * bt, dt._m[6] = tt[6 + jt] * bt, dt._m[7] = tt[7 + jt] * bt, dt._m[8] = tt[8 + jt] * bt, dt._m[9] = tt[9 + jt] * bt, dt._m[10] = tt[10 + jt] * bt, dt._m[11] = tt[11 + jt] * bt, dt._m[12] = tt[12 + jt] * bt, dt._m[13] = tt[13 + jt] * bt, dt._m[14] = tt[14 + jt] * bt, dt._m[15] = tt[15 + jt] * bt, dt.markAsUpdated(), dt
      }
      static get IdentityReadOnly() {
        return nt._IdentityReadOnly
      }
      static FromValuesToRef(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot) {
        const rt = ot._m;
        rt[0] = tt, rt[1] = jt, rt[2] = bt, rt[3] = dt, rt[4] = qt, rt[5] = Kt, rt[6] = Wt, rt[7] = Dt, rt[8] = Qt, rt[9] = Ct, rt[10] = Jt, rt[11] = Vt, rt[12] = pt, rt[13] = It, rt[14] = Tt, rt[15] = nt, ot.markAsUpdated()
      }
      static FromValues(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, ot) {
        const rt = new nt,
          it = rt._m;
        return it[0] = tt, it[1] = jt, it[2] = bt, it[3] = dt, it[4] = qt, it[5] = Kt, it[6] = Wt, it[7] = Dt, it[8] = Qt, it[9] = Ct, it[10] = Jt, it[11] = Vt, it[12] = pt, it[13] = It, it[14] = Tt, it[15] = ot, rt.markAsUpdated(), rt
      }
      static Compose(tt, jt, bt) {
        const dt = new nt;
        return nt.ComposeToRef(tt, jt, bt, dt), dt
      }
      static ComposeToRef(tt, jt, bt, dt) {
        const qt = dt._m,
          Kt = jt._x,
          Wt = jt._y,
          Dt = jt._z,
          Qt = jt._w,
          Ct = Kt + Kt,
          Jt = Wt + Wt,
          Vt = Dt + Dt,
          pt = Kt * Ct,
          It = Kt * Jt,
          Tt = Kt * Vt,
          nt = Wt * Jt,
          ot = Wt * Vt,
          rt = Dt * Vt,
          it = Qt * Ct,
          Rt = Qt * Jt,
          zt = Qt * Vt,
          lt = tt._x,
          Bt = tt._y,
          Yt = tt._z;
        return qt[0] = (1 - (nt + rt)) * lt, qt[1] = (It + zt) * lt, qt[2] = (Tt - Rt) * lt, qt[3] = 0, qt[4] = (It - zt) * Bt, qt[5] = (1 - (pt + rt)) * Bt, qt[6] = (ot + it) * Bt, qt[7] = 0, qt[8] = (Tt + Rt) * Yt, qt[9] = (ot - it) * Yt, qt[10] = (1 - (pt + nt)) * Yt, qt[11] = 0, qt[12] = bt._x, qt[13] = bt._y, qt[14] = bt._z, qt[15] = 1, dt.markAsUpdated(), dt
      }
      static Identity() {
        const tt = nt.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return tt._updateIdentityStatus(!0), tt
      }
      static IdentityToRef(tt) {
        return nt.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, tt), tt._updateIdentityStatus(!0), tt
      }
      static Zero() {
        const tt = nt.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return tt._updateIdentityStatus(!1), tt
      }
      static RotationX(tt) {
        const jt = new nt;
        return nt.RotationXToRef(tt, jt), jt
      }
      static Invert(tt) {
        const jt = new nt;
        return tt.invertToRef(jt), jt
      }
      static RotationXToRef(tt, jt) {
        const bt = Math.sin(tt),
          dt = Math.cos(tt);
        return nt.FromValuesToRef(1, 0, 0, 0, 0, dt, bt, 0, 0, -bt, dt, 0, 0, 0, 0, 1, jt), jt._updateIdentityStatus(1 === dt && 0 === bt), jt
      }
      static RotationY(tt) {
        const jt = new nt;
        return nt.RotationYToRef(tt, jt), jt
      }
      static RotationYToRef(tt, jt) {
        const bt = Math.sin(tt),
          dt = Math.cos(tt);
        return nt.FromValuesToRef(dt, 0, -bt, 0, 0, 1, 0, 0, bt, 0, dt, 0, 0, 0, 0, 1, jt), jt._updateIdentityStatus(1 === dt && 0 === bt), jt
      }
      static RotationZ(tt) {
        const jt = new nt;
        return nt.RotationZToRef(tt, jt), jt
      }
      static RotationZToRef(tt, jt) {
        const bt = Math.sin(tt),
          dt = Math.cos(tt);
        return nt.FromValuesToRef(dt, bt, 0, 0, -bt, dt, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, jt), jt._updateIdentityStatus(1 === dt && 0 === bt), jt
      }
      static RotationAxis(tt, jt) {
        const bt = new nt;
        return nt.RotationAxisToRef(tt, jt, bt), bt
      }
      static RotationAxisToRef(tt, jt, bt) {
        const dt = Math.sin(-jt),
          qt = Math.cos(-jt),
          Kt = 1 - qt;
        tt = tt.normalizeToRef(ot.sI[0]);
        const Wt = bt._m;
        return Wt[0] = tt._x * tt._x * Kt + qt, Wt[1] = tt._x * tt._y * Kt - tt._z * dt, Wt[2] = tt._x * tt._z * Kt + tt._y * dt, Wt[3] = 0, Wt[4] = tt._y * tt._x * Kt + tt._z * dt, Wt[5] = tt._y * tt._y * Kt + qt, Wt[6] = tt._y * tt._z * Kt - tt._x * dt, Wt[7] = 0, Wt[8] = tt._z * tt._x * Kt - tt._y * dt, Wt[9] = tt._z * tt._y * Kt + tt._x * dt, Wt[10] = tt._z * tt._z * Kt + qt, Wt[11] = 0, Wt[12] = 0, Wt[13] = 0, Wt[14] = 0, Wt[15] = 1, bt.markAsUpdated(), bt
      }
      static RotationAlignToRef(tt, jt, bt) {
        let qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kt = pt.Dot(jt, tt),
          Wt = bt._m;
        if (Kt < -1 + dt.b) Wt[0] = -1, Wt[1] = 0, Wt[2] = 0, Wt[3] = 0, Wt[4] = 0, Wt[5] = qt ? 1 : -1, Wt[6] = 0, Wt[7] = 0, Wt[8] = 0, Wt[9] = 0, Wt[10] = qt ? -1 : 1, Wt[11] = 0;
        else {
          const bt = pt.Cross(jt, tt),
            dt = 1 / (1 + Kt);
          Wt[0] = bt._x * bt._x * dt + Kt, Wt[1] = bt._y * bt._x * dt - bt._z, Wt[2] = bt._z * bt._x * dt + bt._y, Wt[3] = 0, Wt[4] = bt._x * bt._y * dt + bt._z, Wt[5] = bt._y * bt._y * dt + Kt, Wt[6] = bt._z * bt._y * dt - bt._x, Wt[7] = 0, Wt[8] = bt._x * bt._z * dt - bt._y, Wt[9] = bt._y * bt._z * dt + bt._x, Wt[10] = bt._z * bt._z * dt + Kt, Wt[11] = 0
        }
        return Wt[12] = 0, Wt[13] = 0, Wt[14] = 0, Wt[15] = 1, bt.markAsUpdated(), bt
      }
      static RotationYawPitchRoll(tt, jt, bt) {
        const dt = new nt;
        return nt.RotationYawPitchRollToRef(tt, jt, bt, dt), dt
      }
      static RotationYawPitchRollToRef(tt, jt, bt, dt) {
        return Tt.RotationYawPitchRollToRef(tt, jt, bt, ot.Quaternion[0]), ot.Quaternion[0].toRotationMatrix(dt), dt
      }
      static Scaling(tt, jt, bt) {
        const dt = new nt;
        return nt.ScalingToRef(tt, jt, bt, dt), dt
      }
      static ScalingToRef(tt, jt, bt, dt) {
        return nt.FromValuesToRef(tt, 0, 0, 0, 0, jt, 0, 0, 0, 0, bt, 0, 0, 0, 0, 1, dt), dt._updateIdentityStatus(1 === tt && 1 === jt && 1 === bt), dt
      }
      static Translation(tt, jt, bt) {
        const dt = new nt;
        return nt.TranslationToRef(tt, jt, bt, dt), dt
      }
      static TranslationToRef(tt, jt, bt, dt) {
        return nt.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tt, jt, bt, 1, dt), dt._updateIdentityStatus(0 === tt && 0 === jt && 0 === bt), dt
      }
      static Lerp(tt, jt, bt) {
        const dt = new nt;
        return nt.LerpToRef(tt, jt, bt, dt), dt
      }
      static LerpToRef(tt, jt, bt, dt) {
        const qt = dt._m,
          Kt = tt.m,
          Wt = jt.m;
        for (let Dt = 0; Dt < 16; Dt++) qt[Dt] = Kt[Dt] * (1 - bt) + Wt[Dt] * bt;
        return dt.markAsUpdated(), dt
      }
      static DecomposeLerp(tt, jt, bt) {
        const dt = new nt;
        return nt.DecomposeLerpToRef(tt, jt, bt, dt), dt
      }
      static DecomposeLerpToRef(tt, jt, bt, dt) {
        const qt = ot.sI[0],
          Kt = ot.Quaternion[0],
          Wt = ot.sI[1];
        tt.decompose(qt, Kt, Wt);
        const Dt = ot.sI[2],
          Qt = ot.Quaternion[1],
          Ct = ot.sI[3];
        jt.decompose(Dt, Qt, Ct);
        const Jt = ot.sI[4];
        pt.LerpToRef(qt, Dt, bt, Jt);
        const Vt = ot.Quaternion[2];
        Tt.SlerpToRef(Kt, Qt, bt, Vt);
        const It = ot.sI[5];
        return pt.LerpToRef(Wt, Ct, bt, It), nt.ComposeToRef(Jt, Vt, It, dt), dt
      }
      static LookAtLH(tt, jt, bt) {
        const dt = new nt;
        return nt.LookAtLHToRef(tt, jt, bt, dt), dt
      }
      static LookAtLHToRef(tt, jt, bt, dt) {
        const qt = ot.sI[0],
          Kt = ot.sI[1],
          Wt = ot.sI[2];
        jt.subtractToRef(tt, Wt), Wt.normalize(), pt.CrossToRef(bt, Wt, qt);
        const Dt = qt.lengthSquared();
        0 === Dt ? qt.x = 1 : qt.normalizeFromLength(Math.sqrt(Dt)), pt.CrossToRef(Wt, qt, Kt), Kt.normalize();
        const Qt = -pt.Dot(qt, tt),
          Ct = -pt.Dot(Kt, tt),
          Jt = -pt.Dot(Wt, tt);
        return nt.FromValuesToRef(qt._x, Kt._x, Wt._x, 0, qt._y, Kt._y, Wt._y, 0, qt._z, Kt._z, Wt._z, 0, Qt, Ct, Jt, 1, dt), dt
      }
      static LookAtRH(tt, jt, bt) {
        const dt = new nt;
        return nt.LookAtRHToRef(tt, jt, bt, dt), dt
      }
      static LookAtRHToRef(tt, jt, bt, dt) {
        const qt = ot.sI[0],
          Kt = ot.sI[1],
          Wt = ot.sI[2];
        tt.subtractToRef(jt, Wt), Wt.normalize(), pt.CrossToRef(bt, Wt, qt);
        const Dt = qt.lengthSquared();
        0 === Dt ? qt.x = 1 : qt.normalizeFromLength(Math.sqrt(Dt)), pt.CrossToRef(Wt, qt, Kt), Kt.normalize();
        const Qt = -pt.Dot(qt, tt),
          Ct = -pt.Dot(Kt, tt),
          Jt = -pt.Dot(Wt, tt);
        return nt.FromValuesToRef(qt._x, Kt._x, Wt._x, 0, qt._y, Kt._y, Wt._y, 0, qt._z, Kt._z, Wt._z, 0, Qt, Ct, Jt, 1, dt), dt
      }
      static LookDirectionLH(tt, jt) {
        const bt = new nt;
        return nt.LookDirectionLHToRef(tt, jt, bt), bt
      }
      static LookDirectionLHToRef(tt, jt, bt) {
        const dt = ot.sI[0];
        dt.Tm(tt), dt.scaleInPlace(-1);
        const qt = ot.sI[1];
        return pt.CrossToRef(jt, dt, qt), nt.FromValuesToRef(qt._x, qt._y, qt._z, 0, jt._x, jt._y, jt._z, 0, dt._x, dt._y, dt._z, 0, 0, 0, 0, 1, bt), bt
      }
      static LookDirectionRH(tt, jt) {
        const bt = new nt;
        return nt.LookDirectionRHToRef(tt, jt, bt), bt
      }
      static LookDirectionRHToRef(tt, jt, bt) {
        const dt = ot.sI[2];
        return pt.CrossToRef(jt, tt, dt), nt.FromValuesToRef(dt._x, dt._y, dt._z, 0, jt._x, jt._y, jt._z, 0, tt._x, tt._y, tt._z, 0, 0, 0, 0, 1, bt), bt
      }
      static OrthoLH(tt, jt, bt, dt, qt) {
        const Kt = new nt;
        return nt.OrthoLHToRef(tt, jt, bt, dt, Kt, qt), Kt
      }
      static OrthoLHToRef(tt, jt, bt, dt, qt, Kt) {
        const Wt = 2 / tt,
          Dt = 2 / jt,
          Qt = 2 / (dt - bt),
          Ct = -(dt + bt) / (dt - bt);
        return nt.FromValuesToRef(Wt, 0, 0, 0, 0, Dt, 0, 0, 0, 0, Qt, 0, 0, 0, Ct, 1, qt), Kt && qt.multiplyToRef(it, qt), qt._updateIdentityStatus(1 === Wt && 1 === Dt && 1 === Qt && 0 === Ct), qt
      }
      static OrthoOffCenterLH(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = new nt;
        return nt.OrthoOffCenterLHToRef(tt, jt, bt, dt, qt, Kt, Dt, Wt), Dt
      }
      static OrthoOffCenterLHToRef(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        const Qt = 2 / (jt - tt),
          Ct = 2 / (dt - bt),
          Jt = 2 / (Kt - qt),
          Vt = -(Kt + qt) / (Kt - qt),
          pt = (tt + jt) / (tt - jt),
          It = (dt + bt) / (bt - dt);
        return nt.FromValuesToRef(Qt, 0, 0, 0, 0, Ct, 0, 0, 0, 0, Jt, 0, pt, It, Vt, 1, Wt), Dt && Wt.multiplyToRef(it, Wt), Wt.markAsUpdated(), Wt
      }
      static ObliqueOffCenterLHToRef(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
        const Vt = -Wt * Math.cos(Dt),
          pt = -Wt * Math.sin(Dt);
        return nt.TranslationToRef(0, 0, -Qt, ot.Matrix[1]), nt.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Vt, pt, 1, 0, 0, 0, 0, 1, ot.Matrix[0]), ot.Matrix[1].multiplyToRef(ot.Matrix[0], ot.Matrix[0]), nt.TranslationToRef(0, 0, Qt, ot.Matrix[1]), ot.Matrix[0].multiplyToRef(ot.Matrix[1], ot.Matrix[0]), nt.OrthoOffCenterLHToRef(tt, jt, bt, dt, qt, Kt, Ct, Jt), ot.Matrix[0].multiplyToRef(Ct, Ct), Ct
      }
      static OrthoOffCenterRH(tt, jt, bt, dt, qt, Kt, Wt) {
        const Dt = new nt;
        return nt.OrthoOffCenterRHToRef(tt, jt, bt, dt, qt, Kt, Dt, Wt), Dt
      }
      static OrthoOffCenterRHToRef(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
        return nt.OrthoOffCenterLHToRef(tt, jt, bt, dt, qt, Kt, Wt, Dt), Wt._m[10] *= -1, Wt
      }
      static ObliqueOffCenterRHToRef(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
        const Vt = Wt * Math.cos(Dt),
          pt = Wt * Math.sin(Dt);
        return nt.TranslationToRef(0, 0, Qt, ot.Matrix[1]), nt.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Vt, pt, 1, 0, 0, 0, 0, 1, ot.Matrix[0]), ot.Matrix[1].multiplyToRef(ot.Matrix[0], ot.Matrix[0]), nt.TranslationToRef(0, 0, -Qt, ot.Matrix[1]), ot.Matrix[0].multiplyToRef(ot.Matrix[1], ot.Matrix[0]), nt.OrthoOffCenterRHToRef(tt, jt, bt, dt, qt, Kt, Ct, Jt), ot.Matrix[0].multiplyToRef(Ct, Ct), Ct
      }
      static PerspectiveLH(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Wt = new nt,
          Dt = 2 * bt / tt,
          Qt = 2 * bt / jt,
          Ct = (dt + bt) / (dt - bt),
          Jt = -2 * dt * bt / (dt - bt),
          Vt = Math.tan(Kt);
        return nt.FromValuesToRef(Dt, 0, 0, 0, 0, Qt, 0, Vt, 0, 0, Ct, 1, 0, 0, Jt, 0, Wt), qt && Wt.multiplyToRef(it, Wt), Wt._updateIdentityStatus(!1), Wt
      }
      static PerspectiveFovLH(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Dt = new nt;
        return nt.PerspectiveFovLHToRef(tt, jt, bt, dt, Dt, !0, qt, Kt, Wt), Dt
      }
      static PerspectiveFovLHToRef(tt, jt, bt, dt, qt) {
        let Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Wt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Qt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Ct = bt,
          Jt = dt,
          Vt = 1 / Math.tan(.5 * tt),
          pt = Kt ? Vt / jt : Vt,
          It = Kt ? Vt : Vt * jt,
          Tt = Qt && 0 === Ct ? -1 : 0 !== Jt ? (Jt + Ct) / (Jt - Ct) : 1,
          ot = Qt && 0 === Ct ? 2 * Jt : 0 !== Jt ? -2 * Jt * Ct / (Jt - Ct) : -2 * Ct,
          rt = Math.tan(Dt);
        return nt.FromValuesToRef(pt, 0, 0, 0, 0, It, 0, rt, 0, 0, Tt, 1, 0, 0, ot, 0, qt), Wt && qt.multiplyToRef(it, qt), qt._updateIdentityStatus(!1), qt
      }
      static PerspectiveFovReverseLHToRef(tt, jt, bt, dt, qt) {
        let Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Wt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Qt = 1 / Math.tan(.5 * tt),
          Ct = Kt ? Qt / jt : Qt,
          Jt = Kt ? Qt : Qt * jt,
          Vt = Math.tan(Dt);
        return nt.FromValuesToRef(Ct, 0, 0, 0, 0, Jt, 0, Vt, 0, 0, -bt, 1, 0, 0, 1, 0, qt), Wt && qt.multiplyToRef(it, qt), qt._updateIdentityStatus(!1), qt
      }
      static PerspectiveFovRH(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Wt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Dt = new nt;
        return nt.PerspectiveFovRHToRef(tt, jt, bt, dt, Dt, !0, qt, Kt, Wt), Dt
      }
      static PerspectiveFovRHToRef(tt, jt, bt, dt, qt) {
        let Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Wt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Qt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Ct = bt,
          Jt = dt,
          Vt = 1 / Math.tan(.5 * tt),
          pt = Kt ? Vt / jt : Vt,
          It = Kt ? Vt : Vt * jt,
          Tt = Qt && 0 === Ct ? 1 : 0 !== Jt ? -(Jt + Ct) / (Jt - Ct) : -1,
          ot = Qt && 0 === Ct ? 2 * Jt : 0 !== Jt ? -2 * Jt * Ct / (Jt - Ct) : -2 * Ct,
          rt = Math.tan(Dt);
        return nt.FromValuesToRef(pt, 0, 0, 0, 0, It, 0, rt, 0, 0, Tt, -1, 0, 0, ot, 0, qt), Wt && qt.multiplyToRef(it, qt), qt._updateIdentityStatus(!1), qt
      }
      static PerspectiveFovReverseRHToRef(tt, jt, bt, dt, qt) {
        let Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Wt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Qt = 1 / Math.tan(.5 * tt),
          Ct = Kt ? Qt / jt : Qt,
          Jt = Kt ? Qt : Qt * jt,
          Vt = Math.tan(Dt);
        return nt.FromValuesToRef(Ct, 0, 0, 0, 0, Jt, 0, Vt, 0, 0, -bt, -1, 0, 0, -1, 0, qt), Wt && qt.multiplyToRef(it, qt), qt._updateIdentityStatus(!1), qt
      }
      static GetFinalMatrix(tt, jt, bt, dt, qt, Kt) {
        const Wt = tt.width,
          Dt = tt.height,
          Qt = tt.x,
          Ct = tt.y,
          Jt = nt.FromValues(Wt / 2, 0, 0, 0, 0, -Dt / 2, 0, 0, 0, 0, Kt - qt, 0, Qt + Wt / 2, Dt / 2 + Ct, qt, 1),
          Vt = new nt;
        return jt.multiplyToRef(bt, Vt), Vt.multiplyToRef(dt, Vt), Vt.multiplyToRef(Jt, Vt)
      }
      static GetAsMatrix2x2(tt) {
        const jt = tt.m,
          bt = [jt[0], jt[1], jt[4], jt[5]];
        return Kt.b.MatrixUse64Bits ? bt : new Float32Array(bt)
      }
      static GetAsMatrix3x3(tt) {
        const jt = tt.m,
          bt = [jt[0], jt[1], jt[2], jt[4], jt[5], jt[6], jt[8], jt[9], jt[10]];
        return Kt.b.MatrixUse64Bits ? bt : new Float32Array(bt)
      }
      static Transpose(tt) {
        const jt = new nt;
        return nt.TransposeToRef(tt, jt), jt
      }
      static TransposeToRef(tt, jt) {
        const bt = tt.m,
          dt = bt[0],
          qt = bt[4],
          Kt = bt[8],
          Wt = bt[12],
          Dt = bt[1],
          Qt = bt[5],
          Ct = bt[9],
          Jt = bt[13],
          Vt = bt[2],
          pt = bt[6],
          It = bt[10],
          Tt = bt[14],
          nt = bt[3],
          ot = bt[7],
          rt = bt[11],
          it = bt[15],
          Rt = jt._m;
        return Rt[0] = dt, Rt[1] = qt, Rt[2] = Kt, Rt[3] = Wt, Rt[4] = Dt, Rt[5] = Qt, Rt[6] = Ct, Rt[7] = Jt, Rt[8] = Vt, Rt[9] = pt, Rt[10] = It, Rt[11] = Tt, Rt[12] = nt, Rt[13] = ot, Rt[14] = rt, Rt[15] = it, jt.markAsUpdated(), jt._updateIdentityStatus(tt._isIdentity, tt._isIdentityDirty), jt
      }
      static Reflection(tt) {
        const jt = new nt;
        return nt.ReflectionToRef(tt, jt), jt
      }
      static ReflectionToRef(tt, jt) {
        tt.normalize();
        const bt = tt.normal.x,
          dt = tt.normal.y,
          qt = tt.normal.z,
          Kt = -2 * bt,
          Wt = -2 * dt,
          Dt = -2 * qt;
        return nt.FromValuesToRef(Kt * bt + 1, Wt * bt, Dt * bt, 0, Kt * dt, Wt * dt + 1, Dt * dt, 0, Kt * qt, Wt * qt, Dt * qt + 1, 0, Kt * tt.d, Wt * tt.d, Dt * tt.d, 1, jt), jt
      }
      static FromXYZAxesToRef(tt, jt, bt, dt) {
        return nt.FromValuesToRef(tt._x, tt._y, tt._z, 0, jt._x, jt._y, jt._z, 0, bt._x, bt._y, bt._z, 0, 0, 0, 0, 1, dt), dt
      }
      static FromQuaternionToRef(tt, jt) {
        const bt = tt._x * tt._x,
          dt = tt._y * tt._y,
          qt = tt._z * tt._z,
          Kt = tt._x * tt._y,
          Wt = tt._z * tt._w,
          Dt = tt._z * tt._x,
          Qt = tt._y * tt._w,
          Ct = tt._y * tt._z,
          Jt = tt._x * tt._w;
        return jt._m[0] = 1 - 2 * (dt + qt), jt._m[1] = 2 * (Kt + Wt), jt._m[2] = 2 * (Dt - Qt), jt._m[3] = 0, jt._m[4] = 2 * (Kt - Wt), jt._m[5] = 1 - 2 * (qt + bt), jt._m[6] = 2 * (Ct + Jt), jt._m[7] = 0, jt._m[8] = 2 * (Dt + Qt), jt._m[9] = 2 * (Ct - Jt), jt._m[10] = 1 - 2 * (dt + bt), jt._m[11] = 0, jt._m[12] = 0, jt._m[13] = 0, jt._m[14] = 0, jt._m[15] = 1, jt.markAsUpdated(), jt
      }
    }
    nt._IdentityReadOnly = nt.Identity();
    class ot {}
    ot.sI = (0, qt.g)(11, pt.Zero), ot.Matrix = (0, qt.g)(2, nt.Identity), ot.Quaternion = (0, qt.g)(3, Tt.Zero);
    class rt {}
    rt.Vector2 = (0, qt.g)(3, Vt.Zero), rt.sI = (0, qt.g)(13, pt.Zero), rt.Vector4 = (0, qt.g)(3, It.Zero), rt.Quaternion = (0, qt.g)(3, Tt.Zero), rt.Matrix = (0, qt.g)(8, nt.Identity);
    const it = nt.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let Rt = !1;

    function zt() {
      Rt || (Rt = !0, Object.defineProperties(Vt.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(pt.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(It.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Tt.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(nt.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, Ct.g)("BABYLON.Vector2", Vt), (0, Ct.g)("BABYLON.Vector3", pt), (0, Ct.g)("BABYLON.Vector4", It), (0, Ct.g)("BABYLON.Matrix", nt))
    }
  },
  38578: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    const dt = "undefined" !== typeof WeakRef;
    class qt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(tt, jt, bt, dt)
      }
      initialize(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = tt, this.skipNextObservers = jt, this.target = bt, this.currentTarget = dt, this
      }
    }
    class Kt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = tt, this.mask = jt, this.scope = bt, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(tt)
      }
    }
    class Wt {
      static FromPromise(tt, jt) {
        const bt = new Wt;
        return tt.then((tt => {
          bt.notifyObservers(tt)
        })).catch((tt => {
          if (!jt) throw tt;
          jt.notifyObservers(tt)
        })), bt
      }
      get observers() {
        return this._observers
      }
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = jt, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new qt(0), tt && (this._onObserverAdded = tt)
      }
      add(tt) {
        let jt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!tt) return null;
        const qt = new Kt(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        qt.unregisterOnNextCall = bt, jt ? this._observers.unshift(qt) : this._observers.push(qt), this._onObserverAdded && this._onObserverAdded(qt), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(qt, this._lastNotifiedValue);
        const Wt = dt ? new WeakRef(this) : {
          deref: () => this
        };
        return qt._remove = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const jt = Wt.deref();
          jt && (tt ? jt.remove(qt) : jt._remove(qt))
        }, qt
      }
      addOnce(tt) {
        return this.add(tt, void 0, void 0, void 0, !0)
      }
      remove(tt) {
        if (!tt) return !1;
        tt._remove = null;
        return -1 !== this._observers.indexOf(tt) && (this._deferUnregister(tt), !0)
      }
      removeCallback(tt, jt) {
        for (let bt = 0; bt < this._observers.length; bt++) {
          const dt = this._observers[bt];
          if (!dt._willBeUnregistered && (dt.callback === tt && (!jt || jt === dt.scope))) return this._deferUnregister(dt), !0
        }
        return !1
      }
      _deferUnregister(tt) {
        tt._willBeUnregistered || (this._numObserversMarkedAsDeleted++, tt.unregisterOnNextCall = !1, tt._willBeUnregistered = !0, setTimeout((() => {
          this._remove(tt)
        }), 0))
      }
      _remove(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tt) return !1;
        const bt = this._observers.indexOf(tt);
        return -1 !== bt && (jt && this._numObserversMarkedAsDeleted--, this._observers.splice(bt, 1), !0)
      }
      makeObserverTopPriority(tt) {
        this._remove(tt, !1), this._observers.unshift(tt)
      }
      makeObserverBottomPriority(tt) {
        this._remove(tt, !1), this._observers.push(tt)
      }
      notifyObservers(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = tt), !this._observers.length) return !0;
        const Kt = this._eventState;
        Kt.mask = jt, Kt.target = bt, Kt.currentTarget = dt, Kt.skipNextObservers = !1, Kt.lastReturnValue = tt, Kt.userInfo = qt;
        for (const Wt of this._observers)
          if (!Wt._willBeUnregistered && (Wt.mask & jt && (Wt.unregisterOnNextCall && this._deferUnregister(Wt), Wt.scope ? Kt.lastReturnValue = Wt.callback.apply(Wt.scope, [tt, Kt]) : Kt.lastReturnValue = Wt.callback(tt, Kt)), Kt.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = jt), tt._willBeUnregistered) return;
        const dt = this._eventState;
        dt.mask = bt, dt.skipNextObservers = !1, tt.unregisterOnNextCall && this._deferUnregister(tt), tt.callback(jt, dt)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const tt = this._observers.pop();
          tt && (tt._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const tt = new Wt;
        return tt._observers = this._observers.slice(0), tt
      }
      hasSpecificMask() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const jt of this._observers)
          if (jt.mask & tt || jt.mask === tt) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);