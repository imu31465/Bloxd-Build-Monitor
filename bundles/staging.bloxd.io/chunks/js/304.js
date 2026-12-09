export const id = 304;
export const ids = [304];
export const modules = {
  41251: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(41258);
    class Rt {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Rt.Instances = [], Rt.OnEnginesDisposedObservable = new Lt.c, Rt._LastCreatedScene = null, Rt.UseFallbackTexture = !0, Rt.FallbackTexture = ""
  },
  41246: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      static SetMatrixPrecision(tt) {
        if (Lt.MatrixTrackPrecisionChange = !1, tt && !Lt.MatrixUse64Bits && Lt.MatrixTrackedMatrices)
          for (let pt = 0; pt < Lt.MatrixTrackedMatrices.length; ++pt) {
            const tt = Lt.MatrixTrackedMatrices[pt],
              ht = tt._m;
            tt._m = new Array(16);
            for (let pt = 0; pt < 16; ++pt) tt._m[pt] = ht[pt]
          }
        Lt.MatrixUse64Bits = tt, Lt.MatrixCurrentType = Lt.MatrixUse64Bits ? Array : Float32Array, Lt.MatrixTrackedMatrices = null
      }
    }
    Lt.MatrixUse64Bits = !1, Lt.MatrixTrackPrecisionChange = !0, Lt.MatrixCurrentType = Float32Array, Lt.MatrixTrackedMatrices = []
  },
  41274: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      f: () => et,
      i: () => Gt,
      m: () => Lt,
      q: () => At,
      t: () => bt
    });
    class Lt {}

    function Rt(tt) {
      tt.updateFlag = Lt._UpdateFlagSeed++
    }

    function At(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Rt = tt.bUt(),
        At = pt.bUt(),
        bt = Rt[0],
        Ut = Rt[1],
        Gt = Rt[2],
        et = Rt[3],
        kt = Rt[4],
        mt = Rt[5],
        Tt = Rt[6],
        Ot = Rt[7],
        rt = Rt[8],
        ft = Rt[9],
        Kt = Rt[10],
        it = Rt[11],
        qt = Rt[12],
        ot = Rt[13],
        It = Rt[14],
        Qt = Rt[15],
        Yt = At[0],
        Bt = At[1],
        Dt = At[2],
        Mt = At[3],
        Ct = At[4],
        jt = At[5],
        lt = At[6],
        Xt = At[7],
        st = At[8],
        dt = At[9],
        Wt = At[10],
        ut = At[11],
        Pt = At[12],
        gt = At[13],
        Ft = At[14],
        nt = At[15];
      ht[Lt] = bt * Yt + Ut * Ct + Gt * st + et * Pt, ht[Lt + 1] = bt * Bt + Ut * jt + Gt * dt + et * gt, ht[Lt + 2] = bt * Dt + Ut * lt + Gt * Wt + et * Ft, ht[Lt + 3] = bt * Mt + Ut * Xt + Gt * ut + et * nt, ht[Lt + 4] = kt * Yt + mt * Ct + Tt * st + Ot * Pt, ht[Lt + 5] = kt * Bt + mt * jt + Tt * dt + Ot * gt, ht[Lt + 6] = kt * Dt + mt * lt + Tt * Wt + Ot * Ft, ht[Lt + 7] = kt * Mt + mt * Xt + Tt * ut + Ot * nt, ht[Lt + 8] = rt * Yt + ft * Ct + Kt * st + it * Pt, ht[Lt + 9] = rt * Bt + ft * jt + Kt * dt + it * gt, ht[Lt + 10] = rt * Dt + ft * lt + Kt * Wt + it * Ft, ht[Lt + 11] = rt * Mt + ft * Xt + Kt * ut + it * nt, ht[Lt + 12] = qt * Yt + ot * Ct + It * st + Qt * Pt, ht[Lt + 13] = qt * Bt + ot * jt + It * dt + Qt * gt, ht[Lt + 14] = qt * Dt + ot * lt + It * Wt + Qt * Ft, ht[Lt + 15] = qt * Mt + ot * Xt + It * ut + Qt * nt
    }

    function bt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      At(tt, pt, ht.bUt(), Lt), Rt(ht)
    }

    function Ut(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Lt = tt.bUt();
      pt[ht] = Lt[0], pt[ht + 1] = Lt[1], pt[ht + 2] = Lt[2], pt[ht + 3] = Lt[3], pt[ht + 4] = Lt[4], pt[ht + 5] = Lt[5], pt[ht + 6] = Lt[6], pt[ht + 7] = Lt[7], pt[ht + 8] = Lt[8], pt[ht + 9] = Lt[9], pt[ht + 10] = Lt[10], pt[ht + 11] = Lt[11], pt[ht + 12] = Lt[12], pt[ht + 13] = Lt[13], pt[ht + 14] = Lt[14], pt[ht + 15] = Lt[15]
    }

    function Gt(tt, pt) {
      const ht = et(tt, pt.bUt());
      return ht && Rt(pt), ht
    }

    function et(tt, pt) {
      const ht = tt.bUt(),
        Lt = ht[0],
        Rt = ht[1],
        At = ht[2],
        bt = ht[3],
        Ut = ht[4],
        Gt = ht[5],
        et = ht[6],
        kt = ht[7],
        mt = ht[8],
        Tt = ht[9],
        Ot = ht[10],
        rt = ht[11],
        ft = ht[12],
        Kt = ht[13],
        it = ht[14],
        qt = ht[15],
        ot = Ot * qt - it * rt,
        It = Tt * qt - Kt * rt,
        Qt = Tt * it - Kt * Ot,
        Yt = mt * qt - ft * rt,
        Bt = mt * it - Ot * ft,
        Dt = mt * Kt - ft * Tt,
        Mt = +(Gt * ot - et * It + kt * Qt),
        Ct = -(Ut * ot - et * Yt + kt * Bt),
        jt = +(Ut * It - Gt * Yt + kt * Dt),
        lt = -(Ut * Qt - Gt * Bt + et * Dt),
        Xt = Lt * Mt + Rt * Ct + At * jt + bt * lt;
      if (0 === Xt) return !1;
      const st = 1 / Xt,
        dt = et * qt - it * kt,
        Wt = Gt * qt - Kt * kt,
        ut = Gt * it - Kt * et,
        Pt = Ut * qt - ft * kt,
        gt = Ut * it - ft * et,
        Ft = Ut * Kt - ft * Gt,
        nt = et * rt - Ot * kt,
        vt = Gt * rt - Tt * kt,
        Zt = Gt * Ot - Tt * et,
        yt = Ut * rt - mt * kt,
        Nt = Ut * Ot - mt * et,
        wt = Ut * Tt - mt * Gt,
        xt = -(Rt * ot - At * It + bt * Qt),
        Ht = +(Lt * ot - At * Yt + bt * Bt),
        Vt = -(Lt * It - Rt * Yt + bt * Dt),
        ct = +(Lt * Qt - Rt * Bt + At * Dt),
        zt = +(Rt * dt - At * Wt + bt * ut),
        Et = -(Lt * dt - At * Pt + bt * gt),
        St = +(Lt * Wt - Rt * Pt + bt * Ft),
        Jt = -(Lt * ut - Rt * gt + At * Ft),
        tp = -(Rt * nt - At * vt + bt * Zt),
        pp = +(Lt * nt - At * yt + bt * Nt),
        hp = -(Lt * vt - Rt * yt + bt * wt),
        Lp = +(Lt * Zt - Rt * Nt + At * wt);
      return pt[0] = Mt * st, pt[1] = xt * st, pt[2] = zt * st, pt[3] = tp * st, pt[4] = Ct * st, pt[5] = Ht * st, pt[6] = Et * st, pt[7] = pp * st, pt[8] = jt * st, pt[9] = Vt * st, pt[10] = St * st, pt[11] = hp * st, pt[12] = lt * st, pt[13] = ct * st, pt[14] = Jt * st, pt[15] = Lp * st, !0
    }
    Lt._UpdateFlagSeed = 0
  },
  41225: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => ft,
      g: () => rt,
      k: () => It,
      n: () => it,
      p: () => mt,
      s: () => Tt,
      w: () => Ot
    });
    var Lt = ht(41232),
      Rt = ht(41239),
      At = ht(41246),
      bt = ht(41251),
      Ut = ht(41267),
      Gt = ht(41274),
      et = ht(41278);
    const kt = tt => parseInt(tt.toString().replace(/\W/g, ""));
    class mt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = tt, this.y = pt
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let tt = kt(this.x);
        return tt = 397 * tt ^ kt(this.y), tt
      }
      toArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[pt] = this.x, tt[pt + 1] = this.y, this
      }
      Gm(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return mt.FromArrayToRef(tt, pt, this), this
      }
      bUt() {
        return [this.x, this.y]
      }
      Jw(tt) {
        return this.x = tt.x, this.y = tt.y, this
      }
      MLt(tt, pt) {
        return this.x = tt, this.y = pt, this
      }
      set(tt, pt) {
        return this.MLt(tt, pt)
      }
      Eht(tt) {
        return this.MLt(tt, tt)
      }
      add(tt) {
        return new mt(this.x + tt.x, this.y + tt.y)
      }
      addToRef(tt, pt) {
        return pt.x = this.x + tt.x, pt.y = this.y + tt.y, pt
      }
      addInPlace(tt) {
        return this.x += tt.x, this.y += tt.y, this
      }
      addInPlaceFromFloats(tt, pt) {
        return this.x += tt, this.y += pt, this
      }
      addVector3(tt) {
        return new mt(this.x + tt.x, this.y + tt.y)
      }
      subtract(tt) {
        return new mt(this.x - tt.x, this.y - tt.y)
      }
      subtractToRef(tt, pt) {
        return pt.x = this.x - tt.x, pt.y = this.y - tt.y, pt
      }
      Ikt(tt) {
        return this.x -= tt.x, this.y -= tt.y, this
      }
      multiplyInPlace(tt) {
        return this.x *= tt.x, this.y *= tt.y, this
      }
      multiply(tt) {
        return new mt(this.x * tt.x, this.y * tt.y)
      }
      multiplyToRef(tt, pt) {
        return pt.x = this.x * tt.x, pt.y = this.y * tt.y, pt
      }
      multiplyByFloats(tt, pt) {
        return new mt(this.x * tt, this.y * pt)
      }
      divide(tt) {
        return new mt(this.x / tt.x, this.y / tt.y)
      }
      divideToRef(tt, pt) {
        return pt.x = this.x / tt.x, pt.y = this.y / tt.y, pt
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
      minimizeInPlaceFromFloats(tt, pt) {
        return this.x = Math.min(tt, this.x), this.y = Math.min(pt, this.y), this
      }
      maximizeInPlaceFromFloats(tt, pt) {
        return this.x = Math.max(tt, this.x), this.y = Math.max(pt, this.y), this
      }
      subtractFromFloats(tt, pt) {
        return new mt(this.x - tt, this.y - pt)
      }
      subtractFromFloatsToRef(tt, pt, ht) {
        return ht.x = this.x - tt, ht.y = this.y - pt, ht
      }
      Of() {
        return new mt(-this.x, -this.y)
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
        return new mt(this.x * tt, this.y * tt)
      }
      scaleToRef(tt, pt) {
        return pt.x = this.x * tt, pt.y = this.y * tt, pt
      }
      scaleAndAddToRef(tt, pt) {
        return pt.x += this.x * tt, pt.y += this.y * tt, pt
      }
      equals(tt) {
        return tt && this.x === tt.x && this.y === tt.y
      }
      equalsWithEpsilon(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.d;
        return tt && (0, Ut.WithinEpsilon)(this.x, tt.x, pt) && (0, Ut.WithinEpsilon)(this.y, tt.y, pt)
      }
      Jkt(tt, pt) {
        return this.x === tt && this.y === pt
      }
      floor() {
        return new mt(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(tt) {
        return tt.x = Math.floor(this.x), tt.y = Math.floor(this.y), tt
      }
      fract() {
        return new mt(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(tt) {
        return tt.x = this.x - Math.floor(this.x), tt.y = this.y - Math.floor(this.y), tt
      }
      rotate(tt) {
        return this.rotateToRef(tt, new mt)
      }
      rotateToRef(tt, pt) {
        const ht = Math.cos(tt),
          Lt = Math.sin(tt);
        return pt.x = ht * this.x - Lt * this.y, pt.y = Lt * this.x + ht * this.y, pt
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
        const tt = new mt;
        return this.normalizeToRef(tt), tt
      }
      normalizeToRef(tt) {
        const pt = this.length();
        return 0 === pt || 1 === pt ? (tt.x = this.x, tt.y = this.y, tt) : this.scaleToRef(1 / pt, tt)
      }
      clone() {
        return new mt(this.x, this.y)
      }
      dot(tt) {
        return this.x * tt.x + this.y * tt.y
      }
      static Zero() {
        return new mt(0, 0)
      }
      static One() {
        return new mt(1, 1)
      }
      static Random() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new mt((0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt))
      }
      static RandomToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).MLt((0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt))
      }
      static get ZeroReadOnly() {
        return mt._ZeroReadOnly
      }
      static FromArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new mt(tt[pt], tt[pt + 1])
      }
      static FromArrayToRef(tt, pt, ht) {
        return ht.x = tt[pt], ht.y = tt[pt + 1], ht
      }
      static FromFloatsToRef(tt, pt, ht) {
        return ht.MLt(tt, pt), ht
      }
      static CatmullRom(tt, pt, ht, Lt, Rt) {
        const At = Rt * Rt,
          bt = Rt * At,
          Ut = .5 * (2 * pt.x + (-tt.x + ht.x) * Rt + (2 * tt.x - 5 * pt.x + 4 * ht.x - Lt.x) * At + (-tt.x + 3 * pt.x - 3 * ht.x + Lt.x) * bt),
          Gt = .5 * (2 * pt.y + (-tt.y + ht.y) * Rt + (2 * tt.y - 5 * pt.y + 4 * ht.y - Lt.y) * At + (-tt.y + 3 * pt.y - 3 * ht.y + Lt.y) * bt);
        return new mt(Ut, Gt)
      }
      static ClampToRef(tt, pt, ht, Lt) {
        return Lt.x = (0, Ut.Clamp)(tt.x, pt.x, ht.x), Lt.y = (0, Ut.Clamp)(tt.y, pt.y, ht.y), Lt
      }
      static Clamp(tt, pt, ht) {
        const Lt = (0, Ut.Clamp)(tt.x, pt.x, ht.x),
          Rt = (0, Ut.Clamp)(tt.y, pt.y, ht.y);
        return new mt(Lt, Rt)
      }
      static Hermite(tt, pt, ht, Lt, Rt) {
        const At = Rt * Rt,
          bt = Rt * At,
          Ut = 2 * bt - 3 * At + 1,
          Gt = -2 * bt + 3 * At,
          et = bt - 2 * At + Rt,
          kt = bt - At,
          Tt = tt.x * Ut + ht.x * Gt + pt.x * et + Lt.x * kt,
          Ot = tt.y * Ut + ht.y * Gt + pt.y * et + Lt.y * kt;
        return new mt(Tt, Ot)
      }
      static Hermite1stDerivative(tt, pt, ht, Lt, Rt) {
        return this.Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, new mt)
      }
      static Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At) {
        const bt = Rt * Rt;
        return At.x = 6 * (bt - Rt) * tt.x + (3 * bt - 4 * Rt + 1) * pt.x + 6 * (-bt + Rt) * ht.x + (3 * bt - 2 * Rt) * Lt.x, At.y = 6 * (bt - Rt) * tt.y + (3 * bt - 4 * Rt + 1) * pt.y + 6 * (-bt + Rt) * ht.y + (3 * bt - 2 * Rt) * Lt.y, At
      }
      static Lerp(tt, pt, ht) {
        return mt.LerpToRef(tt, pt, ht, new mt)
      }
      static LerpToRef(tt, pt, ht, Lt) {
        return Lt.x = tt.x + (pt.x - tt.x) * ht, Lt.y = tt.y + (pt.y - tt.y) * ht, Lt
      }
      static Dot(tt, pt) {
        return tt.x * pt.x + tt.y * pt.y
      }
      static Normalize(tt) {
        return mt.NormalizeToRef(tt, new mt)
      }
      static NormalizeToRef(tt, pt) {
        return tt.normalizeToRef(pt), pt
      }
      static Minimize(tt, pt) {
        const ht = tt.x < pt.x ? tt.x : pt.x,
          Lt = tt.y < pt.y ? tt.y : pt.y;
        return new mt(ht, Lt)
      }
      static Maximize(tt, pt) {
        const ht = tt.x > pt.x ? tt.x : pt.x,
          Lt = tt.y > pt.y ? tt.y : pt.y;
        return new mt(ht, Lt)
      }
      static Transform(tt, pt) {
        return mt.TransformToRef(tt, pt, new mt)
      }
      static TransformToRef(tt, pt, ht) {
        const Lt = pt.m,
          Rt = tt.x * Lt[0] + tt.y * Lt[4] + Lt[12],
          At = tt.x * Lt[1] + tt.y * Lt[5] + Lt[13];
        return ht.x = Rt, ht.y = At, ht
      }
      static PointInTriangle(tt, pt, ht, Lt) {
        const Rt = .5 * (-ht.y * Lt.x + pt.y * (-ht.x + Lt.x) + pt.x * (ht.y - Lt.y) + ht.x * Lt.y),
          At = Rt < 0 ? -1 : 1,
          bt = (pt.y * Lt.x - pt.x * Lt.y + (Lt.y - pt.y) * tt.x + (pt.x - Lt.x) * tt.y) * At,
          Ut = (pt.x * ht.y - pt.y * ht.x + (pt.y - ht.y) * tt.x + (ht.x - pt.x) * tt.y) * At;
        return bt > 0 && Ut > 0 && bt + Ut < 2 * Rt * At
      }
      static Distance(tt, pt) {
        return Math.sqrt(mt.DistanceSquared(tt, pt))
      }
      static DistanceSquared(tt, pt) {
        const ht = tt.x - pt.x,
          Lt = tt.y - pt.y;
        return ht * ht + Lt * Lt
      }
      static Center(tt, pt) {
        return mt.CenterToRef(tt, pt, new mt)
      }
      static CenterToRef(tt, pt, ht) {
        return ht.MLt((tt.x + pt.x) / 2, (tt.y + pt.y) / 2)
      }
      static DistanceOfPointFromSegment(tt, pt, ht) {
        const Lt = mt.DistanceSquared(pt, ht);
        if (0 === Lt) return mt.Distance(tt, pt);
        const Rt = ht.subtract(pt),
          At = Math.max(0, Math.min(1, mt.Dot(tt.subtract(pt), Rt) / Lt)),
          bt = pt.add(Rt.multiplyByFloats(At, At));
        return mt.Distance(tt, bt)
      }
    }
    mt._V8PerformanceHack = new mt(.5, .5), mt._ZeroReadOnly = mt.Zero();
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
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = tt, this._y = pt, this._z = ht
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "ar"
      }
      getHashCode() {
        let tt = kt(this._x);
        return tt = 397 * tt ^ kt(this._y), tt = 397 * tt ^ kt(this._z), tt
      }
      bUt() {
        return [this._x, this._y, this._z]
      }
      toArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[pt] = this._x, tt[pt + 1] = this._y, tt[pt + 2] = this._z, this
      }
      Gm(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Tt.FromArrayToRef(tt, pt, this), this
      }
      toQuaternion() {
        return rt.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(tt) {
        return this._x += tt._x, this._y += tt._y, this._z += tt._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(tt, pt, ht) {
        return this._x += tt, this._y += pt, this._z += ht, this._isDirty = !0, this
      }
      add(tt) {
        return new Tt(this._x + tt._x, this._y + tt._y, this._z + tt._z)
      }
      addToRef(tt, pt) {
        return pt._x = this._x + tt._x, pt._y = this._y + tt._y, pt._z = this._z + tt._z, pt._isDirty = !0, pt
      }
      Ikt(tt) {
        return this._x -= tt._x, this._y -= tt._y, this._z -= tt._z, this._isDirty = !0, this
      }
      subtract(tt) {
        return new Tt(this._x - tt._x, this._y - tt._y, this._z - tt._z)
      }
      subtractToRef(tt, pt) {
        return this.subtractFromFloatsToRef(tt._x, tt._y, tt._z, pt)
      }
      subtractFromFloats(tt, pt, ht) {
        return new Tt(this._x - tt, this._y - pt, this._z - ht)
      }
      subtractFromFloatsToRef(tt, pt, ht, Lt) {
        return Lt._x = this._x - tt, Lt._y = this._y - pt, Lt._z = this._z - ht, Lt._isDirty = !0, Lt
      }
      Of() {
        return new Tt(-this._x, -this._y, -this._z)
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
        return new Tt(this._x * tt, this._y * tt, this._z * tt)
      }
      scaleToRef(tt, pt) {
        return pt._x = this._x * tt, pt._y = this._y * tt, pt._z = this._z * tt, pt._isDirty = !0, pt
      }
      getNormalToRef(tt) {
        const pt = this.length();
        let ht = Math.acos(this._y / pt);
        const Lt = Math.atan2(this._z, this._x);
        ht > Math.PI / 2 ? ht -= Math.PI / 2 : ht += Math.PI / 2;
        const Rt = pt * Math.sin(ht) * Math.cos(Lt),
          At = pt * Math.cos(ht),
          bt = pt * Math.sin(ht) * Math.sin(Lt);
        return tt.set(Rt, At, bt), tt
      }
      applyRotationQuaternionToRef(tt, pt) {
        const ht = this._x,
          Lt = this._y,
          Rt = this._z,
          At = tt._x,
          bt = tt._y,
          Ut = tt._z,
          Gt = tt._w,
          et = 2 * (bt * Rt - Ut * Lt),
          kt = 2 * (Ut * ht - At * Rt),
          mt = 2 * (At * Lt - bt * ht);
        return pt._x = ht + Gt * et + bt * mt - Ut * kt, pt._y = Lt + Gt * kt + Ut * et - At * mt, pt._z = Rt + Gt * mt + At * kt - bt * et, pt._isDirty = !0, pt
      }
      applyRotationQuaternionInPlace(tt) {
        return this.applyRotationQuaternionToRef(tt, this)
      }
      applyRotationQuaternion(tt) {
        return this.applyRotationQuaternionToRef(tt, new Tt)
      }
      scaleAndAddToRef(tt, pt) {
        return pt._x += this._x * tt, pt._y += this._y * tt, pt._z += this._z * tt, pt._isDirty = !0, pt
      }
      projectOnPlane(tt, pt) {
        return this.projectOnPlaneToRef(tt, pt, new Tt)
      }
      projectOnPlaneToRef(tt, pt, ht) {
        const Lt = tt.normal,
          Rt = tt.d,
          At = Kt.ar[0];
        this.subtractToRef(pt, At), At.normalize();
        const bt = Tt.Dot(At, Lt);
        if (Math.abs(bt) < 1e-10) ht.Eht(1 / 0);
        else {
          const tt = -(Tt.Dot(pt, Lt) + Rt) / bt,
            Ut = At.scaleInPlace(tt);
          pt.addToRef(Ut, ht)
        }
        return ht
      }
      equals(tt) {
        return tt && this._x === tt._x && this._y === tt._y && this._z === tt._z
      }
      equalsWithEpsilon(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.d;
        return tt && (0, Ut.WithinEpsilon)(this._x, tt._x, pt) && (0, Ut.WithinEpsilon)(this._y, tt._y, pt) && (0, Ut.WithinEpsilon)(this._z, tt._z, pt)
      }
      Jkt(tt, pt, ht) {
        return this._x === tt && this._y === pt && this._z === ht
      }
      multiplyInPlace(tt) {
        return this._x *= tt._x, this._y *= tt._y, this._z *= tt._z, this._isDirty = !0, this
      }
      multiply(tt) {
        return this.multiplyByFloats(tt._x, tt._y, tt._z)
      }
      multiplyToRef(tt, pt) {
        return pt._x = this._x * tt._x, pt._y = this._y * tt._y, pt._z = this._z * tt._z, pt._isDirty = !0, pt
      }
      multiplyByFloats(tt, pt, ht) {
        return new Tt(this._x * tt, this._y * pt, this._z * ht)
      }
      divide(tt) {
        return new Tt(this._x / tt._x, this._y / tt._y, this._z / tt._z)
      }
      divideToRef(tt, pt) {
        return pt._x = this._x / tt._x, pt._y = this._y / tt._y, pt._z = this._z / tt._z, pt._isDirty = !0, pt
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
      minimizeInPlaceFromFloats(tt, pt, ht) {
        return tt < this._x && (this.x = tt), pt < this._y && (this.y = pt), ht < this._z && (this.z = ht), this
      }
      maximizeInPlaceFromFloats(tt, pt, ht) {
        return tt > this._x && (this.x = tt), pt > this._y && (this.y = pt), ht > this._z && (this.z = ht), this
      }
      isNonUniformWithinEpsilon(tt) {
        const pt = Math.abs(this._x),
          ht = Math.abs(this._y);
        if (!(0, Ut.WithinEpsilon)(pt, ht, tt)) return !0;
        const Lt = Math.abs(this._z);
        return !(0, Ut.WithinEpsilon)(pt, Lt, tt) || !(0, Ut.WithinEpsilon)(ht, Lt, tt)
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
        return new Tt(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(tt) {
        return tt._x = this._x - Math.floor(this._x), tt._y = this._y - Math.floor(this._y), tt._z = this._z - Math.floor(this._z), tt._isDirty = !0, tt
      }
      fract() {
        return new Tt(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
        const pt = Kt.ar[0].Jw(this);
        return this.x = pt[tt[0]], this.y = pt[tt[1]], this.z = pt[tt[2]], this
      }
      rotateByQuaternionToRef(tt, pt) {
        return tt.toRotationMatrix(Kt.Matrix[0]), Tt.TransformCoordinatesToRef(this, Kt.Matrix[0], pt), pt
      }
      rotateByQuaternionAroundPointToRef(tt, pt, ht) {
        return this.subtractToRef(pt, Kt.ar[0]), Kt.ar[0].rotateByQuaternionToRef(tt, Kt.ar[0]), pt.addToRef(Kt.ar[0], ht), ht
      }
      cross(tt) {
        return Tt.CrossToRef(this, tt, new Tt)
      }
      normalizeFromLength(tt) {
        return 0 === tt || 1 === tt ? this : this.scaleInPlace(1 / tt)
      }
      normalizeToNew() {
        return this.normalizeToRef(new Tt)
      }
      normalizeToRef(tt) {
        const pt = this.length();
        return 0 === pt || 1 === pt ? (tt._x = this._x, tt._y = this._y, tt._z = this._z, tt._isDirty = !0, tt) : this.scaleToRef(1 / pt, tt)
      }
      clone() {
        return new Tt(this._x, this._y, this._z)
      }
      Jw(tt) {
        return this.MLt(tt._x, tt._y, tt._z)
      }
      MLt(tt, pt, ht) {
        return this._x = tt, this._y = pt, this._z = ht, this._isDirty = !0, this
      }
      set(tt, pt, ht) {
        return this.MLt(tt, pt, ht)
      }
      Eht(tt) {
        return this._x = this._y = this._z = tt, this._isDirty = !0, this
      }
      static GetClipFactor(tt, pt, ht, Lt) {
        const Rt = Tt.Dot(tt, ht);
        return (Rt - Lt) / (Rt - Tt.Dot(pt, ht))
      }
      static GetAngleBetweenVectors(tt, pt, ht) {
        const Lt = tt.normalizeToRef(Kt.ar[1]),
          Rt = pt.normalizeToRef(Kt.ar[2]);
        let At = Tt.Dot(Lt, Rt);
        At = (0, Ut.Clamp)(At, -1, 1);
        const bt = Math.acos(At),
          Gt = Kt.ar[3];
        return Tt.CrossToRef(Lt, Rt, Gt), Tt.Dot(Gt, ht) > 0 ? isNaN(bt) ? 0 : bt : isNaN(bt) ? -Math.PI : -Math.acos(At)
      }
      static GetAngleBetweenVectorsOnPlane(tt, pt, ht) {
        Kt.ar[0].Jw(tt);
        const Lt = Kt.ar[0];
        Kt.ar[1].Jw(pt);
        const Rt = Kt.ar[1];
        Kt.ar[2].Jw(ht);
        const At = Kt.ar[2],
          bt = Kt.ar[3],
          Gt = Kt.ar[4];
        Lt.normalize(), Rt.normalize(), At.normalize(), Tt.CrossToRef(At, Lt, bt), Tt.CrossToRef(bt, At, Gt);
        const et = Math.atan2(Tt.Dot(Rt, bt), Tt.Dot(Rt, Gt));
        return (0, Ut.NormalizeRadians)(et)
      }
      static PitchYawRollToMoveBetweenPointsToRef(tt, pt, ht) {
        const Lt = it.ar[0];
        return pt.subtractToRef(tt, Lt), ht._y = Math.atan2(Lt.x, Lt.z) || 0, ht._x = Math.atan2(Math.sqrt(Lt.x ** 2 + Lt.z ** 2), Lt.y) || 0, ht._z = 0, ht._isDirty = !0, ht
      }
      static PitchYawRollToMoveBetweenPoints(tt, pt) {
        const ht = Tt.Zero();
        return Tt.PitchYawRollToMoveBetweenPointsToRef(tt, pt, ht)
      }
      static SlerpToRef(tt, pt, ht, Rt) {
        ht = (0, Ut.Clamp)(ht, 0, 1);
        const At = Kt.ar[0],
          bt = Kt.ar[1];
        At.Jw(tt);
        const Gt = At.length();
        At.normalizeFromLength(Gt), bt.Jw(pt);
        const et = bt.length();
        bt.normalizeFromLength(et);
        const kt = Tt.Dot(At, bt);
        let mt, Ot;
        if (kt < 1 - Lt.d) {
          const tt = Math.acos(kt),
            pt = 1 / Math.sin(tt);
          mt = Math.sin((1 - ht) * tt) * pt, Ot = Math.sin(ht * tt) * pt
        } else mt = 1 - ht, Ot = ht;
        return At.scaleInPlace(mt), bt.scaleInPlace(Ot), Rt.Jw(At).addInPlace(bt), Rt.scaleInPlace((0, Ut.Lerp)(Gt, et, ht)), Rt
      }
      static SmoothToRef(tt, pt, ht, Lt, Rt) {
        return Tt.SlerpToRef(tt, pt, 0 === Lt ? 1 : ht / Lt, Rt), Rt
      }
      static FromArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Tt(tt[pt], tt[pt + 1], tt[pt + 2])
      }
      static FromFloatArray(tt, pt) {
        return Tt.FromArray(tt, pt)
      }
      static FromArrayToRef(tt, pt, ht) {
        return ht._x = tt[pt], ht._y = tt[pt + 1], ht._z = tt[pt + 2], ht._isDirty = !0, ht
      }
      static FromFloatArrayToRef(tt, pt, ht) {
        return Tt.FromArrayToRef(tt, pt, ht)
      }
      static FromFloatsToRef(tt, pt, ht, Lt) {
        return Lt.MLt(tt, pt, ht), Lt
      }
      static Zero() {
        return new Tt(0, 0, 0)
      }
      static One() {
        return new Tt(1, 1, 1)
      }
      static Up() {
        return new Tt(0, 1, 0)
      }
      static get UpReadOnly() {
        return Tt._UpReadOnly
      }
      static get DownReadOnly() {
        return Tt._DownReadOnly
      }
      static get RightReadOnly() {
        return Tt._RightReadOnly
      }
      static get LeftReadOnly() {
        return Tt._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return Tt._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return Tt._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return Tt._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return Tt._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return Tt._ZeroReadOnly
      }
      static get OneReadOnly() {
        return Tt._OneReadOnly
      }
      static Down() {
        return new Tt(0, -1, 0)
      }
      static Forward() {
        return new Tt(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new Tt(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new Tt(1, 0, 0)
      }
      static Left() {
        return new Tt(-1, 0, 0)
      }
      static Random() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Tt((0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt))
      }
      static RandomToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).MLt((0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt))
      }
      static TransformCoordinates(tt, pt) {
        const ht = Tt.Zero();
        return Tt.TransformCoordinatesToRef(tt, pt, ht), ht
      }
      static TransformCoordinatesToRef(tt, pt, ht) {
        return Tt.TransformCoordinatesFromFloatsToRef(tt._x, tt._y, tt._z, pt, ht), ht
      }
      static TransformCoordinatesFromFloatsToRef(tt, pt, ht, Lt, Rt) {
        const At = Lt.m,
          bt = tt * At[0] + pt * At[4] + ht * At[8] + At[12],
          Ut = tt * At[1] + pt * At[5] + ht * At[9] + At[13],
          Gt = tt * At[2] + pt * At[6] + ht * At[10] + At[14],
          et = 1 / (tt * At[3] + pt * At[7] + ht * At[11] + At[15]);
        return Rt._x = bt * et, Rt._y = Ut * et, Rt._z = Gt * et, Rt._isDirty = !0, Rt
      }
      static TransformNormal(tt, pt) {
        const ht = Tt.Zero();
        return Tt.TransformNormalToRef(tt, pt, ht), ht
      }
      static TransformNormalToRef(tt, pt, ht) {
        return this.TransformNormalFromFloatsToRef(tt._x, tt._y, tt._z, pt, ht), ht
      }
      static TransformNormalFromFloatsToRef(tt, pt, ht, Lt, Rt) {
        const At = Lt.m;
        return Rt._x = tt * At[0] + pt * At[4] + ht * At[8], Rt._y = tt * At[1] + pt * At[5] + ht * At[9], Rt._z = tt * At[2] + pt * At[6] + ht * At[10], Rt._isDirty = !0, Rt
      }
      static CatmullRom(tt, pt, ht, Lt, Rt) {
        const At = Rt * Rt,
          bt = Rt * At,
          Ut = .5 * (2 * pt._x + (-tt._x + ht._x) * Rt + (2 * tt._x - 5 * pt._x + 4 * ht._x - Lt._x) * At + (-tt._x + 3 * pt._x - 3 * ht._x + Lt._x) * bt),
          Gt = .5 * (2 * pt._y + (-tt._y + ht._y) * Rt + (2 * tt._y - 5 * pt._y + 4 * ht._y - Lt._y) * At + (-tt._y + 3 * pt._y - 3 * ht._y + Lt._y) * bt),
          et = .5 * (2 * pt._z + (-tt._z + ht._z) * Rt + (2 * tt._z - 5 * pt._z + 4 * ht._z - Lt._z) * At + (-tt._z + 3 * pt._z - 3 * ht._z + Lt._z) * bt);
        return new Tt(Ut, Gt, et)
      }
      static Clamp(tt, pt, ht) {
        const Lt = new Tt;
        return Tt.ClampToRef(tt, pt, ht, Lt), Lt
      }
      static ClampToRef(tt, pt, ht, Lt) {
        let Rt = tt._x;
        Rt = Rt > ht._x ? ht._x : Rt, Rt = Rt < pt._x ? pt._x : Rt;
        let At = tt._y;
        At = At > ht._y ? ht._y : At, At = At < pt._y ? pt._y : At;
        let bt = tt._z;
        return bt = bt > ht._z ? ht._z : bt, bt = bt < pt._z ? pt._z : bt, Lt.MLt(Rt, At, bt), Lt
      }
      static CheckExtends(tt, pt, ht) {
        pt.minimizeInPlace(tt), ht.maximizeInPlace(tt)
      }
      static Hermite(tt, pt, ht, Lt, Rt) {
        const At = Rt * Rt,
          bt = Rt * At,
          Ut = 2 * bt - 3 * At + 1,
          Gt = -2 * bt + 3 * At,
          et = bt - 2 * At + Rt,
          kt = bt - At,
          mt = tt._x * Ut + ht._x * Gt + pt._x * et + Lt._x * kt,
          Ot = tt._y * Ut + ht._y * Gt + pt._y * et + Lt._y * kt,
          rt = tt._z * Ut + ht._z * Gt + pt._z * et + Lt._z * kt;
        return new Tt(mt, Ot, rt)
      }
      static Hermite1stDerivative(tt, pt, ht, Lt, Rt) {
        const At = new Tt;
        return this.Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At), At
      }
      static Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At) {
        const bt = Rt * Rt;
        return At._x = 6 * (bt - Rt) * tt._x + (3 * bt - 4 * Rt + 1) * pt._x + 6 * (-bt + Rt) * ht._x + (3 * bt - 2 * Rt) * Lt._x, At._y = 6 * (bt - Rt) * tt._y + (3 * bt - 4 * Rt + 1) * pt._y + 6 * (-bt + Rt) * ht._y + (3 * bt - 2 * Rt) * Lt._y, At._z = 6 * (bt - Rt) * tt._z + (3 * bt - 4 * Rt + 1) * pt._z + 6 * (-bt + Rt) * ht._z + (3 * bt - 2 * Rt) * Lt._z, At._isDirty = !0, At
      }
      static Lerp(tt, pt, ht) {
        const Lt = new Tt(0, 0, 0);
        return Tt.LerpToRef(tt, pt, ht, Lt), Lt
      }
      static LerpToRef(tt, pt, ht, Lt) {
        return Lt._x = tt._x + (pt._x - tt._x) * ht, Lt._y = tt._y + (pt._y - tt._y) * ht, Lt._z = tt._z + (pt._z - tt._z) * ht, Lt._isDirty = !0, Lt
      }
      static Dot(tt, pt) {
        return tt._x * pt._x + tt._y * pt._y + tt._z * pt._z
      }
      dot(tt) {
        return this._x * tt._x + this._y * tt._y + this._z * tt._z
      }
      static Cross(tt, pt) {
        const ht = new Tt;
        return Tt.CrossToRef(tt, pt, ht), ht
      }
      static CrossToRef(tt, pt, ht) {
        const Lt = tt._y * pt._z - tt._z * pt._y,
          Rt = tt._z * pt._x - tt._x * pt._z,
          At = tt._x * pt._y - tt._y * pt._x;
        return ht.MLt(Lt, Rt, At), ht
      }
      static Normalize(tt) {
        const pt = Tt.Zero();
        return Tt.NormalizeToRef(tt, pt), pt
      }
      static NormalizeToRef(tt, pt) {
        return tt.normalizeToRef(pt), pt
      }
      static Project(tt, pt, ht, Lt) {
        const Rt = new Tt;
        return Tt.ProjectToRef(tt, pt, ht, Lt, Rt), Rt
      }
      static ProjectToRef(tt, pt, ht, Lt, Rt) {
        const At = Lt.width,
          Ut = Lt.height,
          Gt = Lt.x,
          et = Lt.y,
          kt = Kt.Matrix[1],
          mt = bt.d.LastCreatedEngine?.isNDCHalfZRange,
          Ot = mt ? 1 : .5,
          rt = mt ? 0 : .5;
        ft.FromValuesToRef(At / 2, 0, 0, 0, 0, -Ut / 2, 0, 0, 0, 0, Ot, 0, Gt + At / 2, Ut / 2 + et, rt, 1, kt);
        const it = Kt.Matrix[0];
        return pt.multiplyToRef(ht, it), it.multiplyToRef(kt, it), Tt.TransformCoordinatesToRef(tt, it, Rt), Rt
      }
      static Reflect(tt, pt) {
        return this.ReflectToRef(tt, pt, new Tt)
      }
      static ReflectToRef(tt, pt, ht) {
        const Lt = it.ar[0];
        return Lt.Jw(pt).scaleInPlace(2 * Tt.Dot(tt, pt)), ht.Jw(tt).Ikt(Lt)
      }
      static UnprojectFromTransform(tt, pt, ht, Lt, Rt) {
        return this.Unproject(tt, pt, ht, Lt, Rt, ft.IdentityReadOnly)
      }
      static Unproject(tt, pt, ht, Lt, Rt, At) {
        const bt = new Tt;
        return Tt.UnprojectToRef(tt, pt, ht, Lt, Rt, At, bt), bt
      }
      static UnprojectToRef(tt, pt, ht, Lt, Rt, At, bt) {
        return Tt.UnprojectFloatsToRef(tt._x, tt._y, tt._z, pt, ht, Lt, Rt, At, bt), bt
      }
      static UnprojectFloatsToRef(tt, pt, ht, Lt, Rt, At, Ut, Gt, et) {
        const kt = Kt.Matrix[0];
        At.multiplyToRef(Ut, kt), kt.multiplyToRef(Gt, kt), kt.invert();
        const mt = Kt.ar[0];
        return mt.x = tt / Lt * 2 - 1, mt.y = -(pt / Rt * 2 - 1), bt.d.LastCreatedEngine?.isNDCHalfZRange ? mt.z = ht : mt.z = 2 * ht - 1, Tt.TransformCoordinatesToRef(mt, kt, et), et
      }
      static Minimize(tt, pt) {
        const ht = new Tt;
        return ht.Jw(tt), ht.minimizeInPlace(pt), ht
      }
      static Maximize(tt, pt) {
        const ht = new Tt;
        return ht.Jw(tt), ht.maximizeInPlace(pt), ht
      }
      static Distance(tt, pt) {
        return Math.sqrt(Tt.DistanceSquared(tt, pt))
      }
      static DistanceSquared(tt, pt) {
        const ht = tt._x - pt._x,
          Lt = tt._y - pt._y,
          Rt = tt._z - pt._z;
        return ht * ht + Lt * Lt + Rt * Rt
      }
      static ProjectOnTriangleToRef(tt, pt, ht, Rt, At) {
        const bt = Kt.ar[0],
          Gt = Kt.ar[1],
          et = Kt.ar[2],
          kt = Kt.ar[3],
          mt = Kt.ar[4];
        ht.subtractToRef(pt, bt), Rt.subtractToRef(pt, Gt), Rt.subtractToRef(ht, et);
        const Ot = bt.length(),
          rt = Gt.length(),
          ft = et.length();
        if (Ot < Lt.d || rt < Lt.d || ft < Lt.d) return At.Jw(pt), Tt.Distance(tt, pt);
        tt.subtractToRef(pt, mt), Tt.CrossToRef(bt, Gt, kt);
        const it = kt.length();
        if (it < Lt.d) return At.Jw(pt), Tt.Distance(tt, pt);
        kt.normalizeFromLength(it);
        let qt = mt.length();
        if (qt < Lt.d) return At.Jw(pt), 0;
        mt.normalizeFromLength(qt);
        const ot = Tt.Dot(kt, mt),
          It = Kt.ar[5],
          Qt = Kt.ar[6];
        It.Jw(kt).scaleInPlace(-qt * ot), Qt.Jw(tt).addInPlace(It);
        const Yt = Kt.ar[4],
          Bt = Kt.ar[5],
          Dt = Kt.ar[7],
          Mt = Kt.ar[8];
        Yt.Jw(bt).scaleInPlace(1 / Ot), Mt.Jw(Gt).scaleInPlace(1 / rt), Yt.addInPlace(Mt).scaleInPlace(-1), Bt.Jw(bt).scaleInPlace(-1 / Ot), Mt.Jw(et).scaleInPlace(1 / ft), Bt.addInPlace(Mt).scaleInPlace(-1), Dt.Jw(et).scaleInPlace(-1 / ft), Mt.Jw(Gt).scaleInPlace(-1 / rt), Dt.addInPlace(Mt).scaleInPlace(-1);
        const Ct = Kt.ar[9];
        let jt;
        Ct.Jw(Qt).Ikt(pt), Tt.CrossToRef(Yt, Ct, Mt), jt = Tt.Dot(Mt, kt);
        const lt = jt;
        Ct.Jw(Qt).Ikt(ht), Tt.CrossToRef(Bt, Ct, Mt), jt = Tt.Dot(Mt, kt);
        const Xt = jt;
        Ct.Jw(Qt).Ikt(Rt), Tt.CrossToRef(Dt, Ct, Mt), jt = Tt.Dot(Mt, kt);
        const st = jt,
          dt = Kt.ar[10];
        let Wt, ut;
        lt > 0 && Xt < 0 ? (dt.Jw(bt), Wt = pt, ut = ht) : Xt > 0 && st < 0 ? (dt.Jw(et), Wt = ht, ut = Rt) : (dt.Jw(Gt).scaleInPlace(-1), Wt = Rt, ut = pt);
        const Pt = Kt.ar[9],
          gt = Kt.ar[4];
        Wt.subtractToRef(Qt, Mt), ut.subtractToRef(Qt, Pt), Tt.CrossToRef(Mt, Pt, gt);
        if (!(Tt.Dot(gt, kt) < 0)) return At.Jw(Qt), Math.abs(qt * ot);
        const Ft = Kt.ar[5];
        Tt.CrossToRef(dt, gt, Ft), Ft.normalize();
        const nt = Kt.ar[9];
        nt.Jw(Wt).Ikt(Qt);
        const vt = nt.length();
        if (vt < Lt.d) return At.Jw(Wt), Tt.Distance(tt, Wt);
        nt.normalizeFromLength(vt);
        const Zt = Tt.Dot(Ft, nt),
          yt = Kt.ar[7];
        yt.Jw(Qt).addInPlace(Ft.scaleInPlace(vt * Zt)), Mt.Jw(yt).Ikt(Wt), qt = dt.length(), dt.normalizeFromLength(qt);
        let Nt = Tt.Dot(Mt, dt) / Math.max(qt, Lt.d);
        return Nt = (0, Ut.Clamp)(Nt, 0, 1), yt.Jw(Wt).addInPlace(dt.scaleInPlace(Nt * qt)), At.Jw(yt), Tt.Distance(tt, yt)
      }
      static Center(tt, pt) {
        return Tt.CenterToRef(tt, pt, Tt.Zero())
      }
      static CenterToRef(tt, pt, ht) {
        return ht.MLt((tt._x + pt._x) / 2, (tt._y + pt._y) / 2, (tt._z + pt._z) / 2)
      }
      static RotationFromAxis(tt, pt, ht) {
        const Lt = new Tt;
        return Tt.RotationFromAxisToRef(tt, pt, ht, Lt), Lt
      }
      static RotationFromAxisToRef(tt, pt, ht, Lt) {
        const Rt = Kt.Quaternion[0];
        return rt.RotationQuaternionFromAxisToRef(tt, pt, ht, Rt), Rt.toEulerAnglesToRef(Lt), Lt
      }
    }
    Tt._V8PerformanceHack = new Tt(.5, .5, .5), Tt._UpReadOnly = Tt.Up(), Tt._DownReadOnly = Tt.Down(), Tt._LeftHandedForwardReadOnly = Tt.Forward(!1), Tt._RightHandedForwardReadOnly = Tt.Forward(!0), Tt._LeftHandedBackwardReadOnly = Tt.Backward(!1), Tt._RightHandedBackwardReadOnly = Tt.Backward(!0), Tt._RightReadOnly = Tt.Right(), Tt._LeftReadOnly = Tt.Left(), Tt._ZeroReadOnly = Tt.Zero(), Tt._OneReadOnly = Tt.One();
    class Ot {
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
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = tt, this._y = pt, this._z = ht, this._w = Lt
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let tt = kt(this._x);
        return tt = 397 * tt ^ kt(this._y), tt = 397 * tt ^ kt(this._z), tt = 397 * tt ^ kt(this._w), tt
      }
      bUt() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(tt, pt) {
        return void 0 === pt && (pt = 0), tt[pt] = this._x, tt[pt + 1] = this._y, tt[pt + 2] = this._z, tt[pt + 3] = this._w, this
      }
      Gm(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ot.FromArrayToRef(tt, pt, this), this
      }
      addInPlace(tt) {
        return this.x += tt._x, this.y += tt._y, this.z += tt._z, this.w += tt._w, this
      }
      addInPlaceFromFloats(tt, pt, ht, Lt) {
        return this.x += tt, this.y += pt, this.z += ht, this.w += Lt, this
      }
      add(tt) {
        return new Ot(this._x + tt.x, this._y + tt.y, this._z + tt.z, this._w + tt.w)
      }
      addToRef(tt, pt) {
        return pt.x = this._x + tt.x, pt.y = this._y + tt.y, pt.z = this._z + tt.z, pt.w = this._w + tt.w, pt
      }
      Ikt(tt) {
        return this.x -= tt.x, this.y -= tt.y, this.z -= tt.z, this.w -= tt.w, this
      }
      subtract(tt) {
        return new Ot(this._x - tt.x, this._y - tt.y, this._z - tt.z, this._w - tt.w)
      }
      subtractToRef(tt, pt) {
        return pt.x = this._x - tt.x, pt.y = this._y - tt.y, pt.z = this._z - tt.z, pt.w = this._w - tt.w, pt
      }
      subtractFromFloats(tt, pt, ht, Lt) {
        return new Ot(this._x - tt, this._y - pt, this._z - ht, this._w - Lt)
      }
      subtractFromFloatsToRef(tt, pt, ht, Lt, Rt) {
        return Rt.x = this._x - tt, Rt.y = this._y - pt, Rt.z = this._z - ht, Rt.w = this._w - Lt, Rt
      }
      Of() {
        return new Ot(-this._x, -this._y, -this._z, -this._w)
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
        return new Ot(this._x * tt, this._y * tt, this._z * tt, this._w * tt)
      }
      scaleToRef(tt, pt) {
        return pt.x = this._x * tt, pt.y = this._y * tt, pt.z = this._z * tt, pt.w = this._w * tt, pt
      }
      scaleAndAddToRef(tt, pt) {
        return pt.x += this._x * tt, pt.y += this._y * tt, pt.z += this._z * tt, pt.w += this._w * tt, pt
      }
      equals(tt) {
        return tt && this._x === tt.x && this._y === tt.y && this._z === tt.z && this._w === tt.w
      }
      equalsWithEpsilon(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.d;
        return tt && (0, Ut.WithinEpsilon)(this._x, tt.x, pt) && (0, Ut.WithinEpsilon)(this._y, tt.y, pt) && (0, Ut.WithinEpsilon)(this._z, tt.z, pt) && (0, Ut.WithinEpsilon)(this._w, tt.w, pt)
      }
      Jkt(tt, pt, ht, Lt) {
        return this._x === tt && this._y === pt && this._z === ht && this._w === Lt
      }
      multiplyInPlace(tt) {
        return this.x *= tt.x, this.y *= tt.y, this.z *= tt.z, this.w *= tt.w, this
      }
      multiply(tt) {
        return new Ot(this._x * tt.x, this._y * tt.y, this._z * tt.z, this._w * tt.w)
      }
      multiplyToRef(tt, pt) {
        return pt.x = this._x * tt.x, pt.y = this._y * tt.y, pt.z = this._z * tt.z, pt.w = this._w * tt.w, pt
      }
      multiplyByFloats(tt, pt, ht, Lt) {
        return new Ot(this._x * tt, this._y * pt, this._z * ht, this._w * Lt)
      }
      divide(tt) {
        return new Ot(this._x / tt.x, this._y / tt.y, this._z / tt.z, this._w / tt.w)
      }
      divideToRef(tt, pt) {
        return pt.x = this._x / tt.x, pt.y = this._y / tt.y, pt.z = this._z / tt.z, pt.w = this._w / tt.w, pt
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
      minimizeInPlaceFromFloats(tt, pt, ht, Lt) {
        return this.x = Math.min(tt, this._x), this.y = Math.min(pt, this._y), this.z = Math.min(ht, this._z), this.w = Math.min(Lt, this._w), this
      }
      maximizeInPlaceFromFloats(tt, pt, ht, Lt) {
        return this.x = Math.max(tt, this._x), this.y = Math.max(pt, this._y), this.z = Math.max(ht, this._z), this.w = Math.max(Lt, this._w), this
      }
      floorToRef(tt) {
        return tt.x = Math.floor(this._x), tt.y = Math.floor(this._y), tt.z = Math.floor(this._z), tt.w = Math.floor(this._w), tt
      }
      floor() {
        return new Ot(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(tt) {
        return tt.x = this._x - Math.floor(this._x), tt.y = this._y - Math.floor(this._y), tt.z = this._z - Math.floor(this._z), tt.w = this._w - Math.floor(this._w), tt
      }
      fract() {
        return new Ot(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
        return this.normalizeToRef(new Ot)
      }
      normalizeToRef(tt) {
        const pt = this.length();
        return 0 === pt || 1 === pt ? (tt.x = this._x, tt.y = this._y, tt.z = this._z, tt.w = this._w, tt) : this.scaleToRef(1 / pt, tt)
      }
      toVector3() {
        return new Tt(this._x, this._y, this._z)
      }
      clone() {
        return new Ot(this._x, this._y, this._z, this._w)
      }
      Jw(tt) {
        return this.x = tt.x, this.y = tt.y, this.z = tt.z, this.w = tt.w, this
      }
      MLt(tt, pt, ht, Lt) {
        return this.x = tt, this.y = pt, this.z = ht, this.w = Lt, this
      }
      set(tt, pt, ht, Lt) {
        return this.MLt(tt, pt, ht, Lt)
      }
      Eht(tt) {
        return this.x = this.y = this.z = this.w = tt, this
      }
      dot(tt) {
        return this._x * tt.x + this._y * tt.y + this._z * tt.z + this._w * tt.w
      }
      static FromArray(tt, pt) {
        return pt || (pt = 0), new Ot(tt[pt], tt[pt + 1], tt[pt + 2], tt[pt + 3])
      }
      static FromArrayToRef(tt, pt, ht) {
        return ht.x = tt[pt], ht.y = tt[pt + 1], ht.z = tt[pt + 2], ht.w = tt[pt + 3], ht
      }
      static FromFloatArrayToRef(tt, pt, ht) {
        return Ot.FromArrayToRef(tt, pt, ht), ht
      }
      static FromFloatsToRef(tt, pt, ht, Lt, Rt) {
        return Rt.x = tt, Rt.y = pt, Rt.z = ht, Rt.w = Lt, Rt
      }
      static Zero() {
        return new Ot(0, 0, 0, 0)
      }
      static One() {
        return new Ot(1, 1, 1, 1)
      }
      static Random() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ot((0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt))
      }
      static RandomToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        return ht.x = (0, Ut.RandomRange)(tt, pt), ht.y = (0, Ut.RandomRange)(tt, pt), ht.z = (0, Ut.RandomRange)(tt, pt), ht.w = (0, Ut.RandomRange)(tt, pt), ht
      }
      static Clamp(tt, pt, ht) {
        return Ot.ClampToRef(tt, pt, ht, new Ot)
      }
      static ClampToRef(tt, pt, ht, Lt) {
        return Lt.x = (0, Ut.Clamp)(tt.x, pt.x, ht.x), Lt.y = (0, Ut.Clamp)(tt.y, pt.y, ht.y), Lt.z = (0, Ut.Clamp)(tt.z, pt.z, ht.z), Lt.w = (0, Ut.Clamp)(tt.w, pt.w, ht.w), Lt
      }
      static CheckExtends(tt, pt, ht) {
        pt.minimizeInPlace(tt), ht.maximizeInPlace(tt)
      }
      static get ZeroReadOnly() {
        return Ot._ZeroReadOnly
      }
      static Normalize(tt) {
        return Ot.NormalizeToRef(tt, new Ot)
      }
      static NormalizeToRef(tt, pt) {
        return tt.normalizeToRef(pt), pt
      }
      static Minimize(tt, pt) {
        const ht = new Ot;
        return ht.Jw(tt), ht.minimizeInPlace(pt), ht
      }
      static Maximize(tt, pt) {
        const ht = new Ot;
        return ht.Jw(tt), ht.maximizeInPlace(pt), ht
      }
      static Distance(tt, pt) {
        return Math.sqrt(Ot.DistanceSquared(tt, pt))
      }
      static DistanceSquared(tt, pt) {
        const ht = tt.x - pt.x,
          Lt = tt.y - pt.y,
          Rt = tt.z - pt.z,
          At = tt.w - pt.w;
        return ht * ht + Lt * Lt + Rt * Rt + At * At
      }
      static Center(tt, pt) {
        return Ot.CenterToRef(tt, pt, new Ot)
      }
      static CenterToRef(tt, pt, ht) {
        return ht.x = (tt.x + pt.x) / 2, ht.y = (tt.y + pt.y) / 2, ht.z = (tt.z + pt.z) / 2, ht.w = (tt.w + pt.w) / 2, ht
      }
      static TransformCoordinates(tt, pt) {
        return Ot.TransformCoordinatesToRef(tt, pt, new Ot)
      }
      static TransformCoordinatesToRef(tt, pt, ht) {
        return Ot.TransformCoordinatesFromFloatsToRef(tt._x, tt._y, tt._z, pt, ht), ht
      }
      static TransformCoordinatesFromFloatsToRef(tt, pt, ht, Lt, Rt) {
        const At = Lt.m,
          bt = tt * At[0] + pt * At[4] + ht * At[8] + At[12],
          Ut = tt * At[1] + pt * At[5] + ht * At[9] + At[13],
          Gt = tt * At[2] + pt * At[6] + ht * At[10] + At[14],
          et = tt * At[3] + pt * At[7] + ht * At[11] + At[15];
        return Rt.x = bt, Rt.y = Ut, Rt.z = Gt, Rt.w = et, Rt
      }
      static TransformNormal(tt, pt) {
        return Ot.TransformNormalToRef(tt, pt, new Ot)
      }
      static TransformNormalToRef(tt, pt, ht) {
        const Lt = pt.m,
          Rt = tt.x * Lt[0] + tt.y * Lt[4] + tt.z * Lt[8],
          At = tt.x * Lt[1] + tt.y * Lt[5] + tt.z * Lt[9],
          bt = tt.x * Lt[2] + tt.y * Lt[6] + tt.z * Lt[10];
        return ht.x = Rt, ht.y = At, ht.z = bt, ht.w = tt.w, ht
      }
      static TransformNormalFromFloatsToRef(tt, pt, ht, Lt, Rt, At) {
        const bt = Rt.m;
        return At.x = tt * bt[0] + pt * bt[4] + ht * bt[8], At.y = tt * bt[1] + pt * bt[5] + ht * bt[9], At.z = tt * bt[2] + pt * bt[6] + ht * bt[10], At.w = Lt, At
      }
      static FromVector3(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ot(tt._x, tt._y, tt._z, pt)
      }
      static Dot(tt, pt) {
        return tt.x * pt.x + tt.y * pt.y + tt.z * pt.z + tt.w * pt.w
      }
    }
    Ot._V8PerformanceHack = new Ot(.5, .5, .5, .5), Ot._ZeroReadOnly = Ot.Zero();
    class rt {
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
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = tt, this._y = pt, this._z = ht, this._w = Lt
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let tt = kt(this._x);
        return tt = 397 * tt ^ kt(this._y), tt = 397 * tt ^ kt(this._z), tt = 397 * tt ^ kt(this._w), tt
      }
      bUt() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[pt] = this._x, tt[pt + 1] = this._y, tt[pt + 2] = this._z, tt[pt + 3] = this._w, this
      }
      Gm(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rt.FromArrayToRef(tt, pt, this)
      }
      equals(tt) {
        return tt && this._x === tt._x && this._y === tt._y && this._z === tt._z && this._w === tt._w
      }
      equalsWithEpsilon(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.d;
        return tt && (0, Ut.WithinEpsilon)(this._x, tt._x, pt) && (0, Ut.WithinEpsilon)(this._y, tt._y, pt) && (0, Ut.WithinEpsilon)(this._z, tt._z, pt) && (0, Ut.WithinEpsilon)(this._w, tt._w, pt)
      }
      isApprox(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.d;
        return tt && ((0, Ut.WithinEpsilon)(this._x, tt._x, pt) && (0, Ut.WithinEpsilon)(this._y, tt._y, pt) && (0, Ut.WithinEpsilon)(this._z, tt._z, pt) && (0, Ut.WithinEpsilon)(this._w, tt._w, pt) || (0, Ut.WithinEpsilon)(this._x, -tt._x, pt) && (0, Ut.WithinEpsilon)(this._y, -tt._y, pt) && (0, Ut.WithinEpsilon)(this._z, -tt._z, pt) && (0, Ut.WithinEpsilon)(this._w, -tt._w, pt))
      }
      clone() {
        return new rt(this._x, this._y, this._z, this._w)
      }
      Jw(tt) {
        return this._x = tt._x, this._y = tt._y, this._z = tt._z, this._w = tt._w, this._isDirty = !0, this
      }
      MLt(tt, pt, ht, Lt) {
        return this._x = tt, this._y = pt, this._z = ht, this._w = Lt, this._isDirty = !0, this
      }
      set(tt, pt, ht, Lt) {
        return this.MLt(tt, pt, ht, Lt)
      }
      Eht(tt) {
        return this.MLt(tt, tt, tt, tt)
      }
      add(tt) {
        return new rt(this._x + tt._x, this._y + tt._y, this._z + tt._z, this._w + tt._w)
      }
      addInPlace(tt) {
        return this._x += tt._x, this._y += tt._y, this._z += tt._z, this._w += tt._w, this._isDirty = !0, this
      }
      addToRef(tt, pt) {
        return pt._x = this._x + tt._x, pt._y = this._y + tt._y, pt._z = this._z + tt._z, pt._w = this._w + tt._w, pt._isDirty = !0, pt
      }
      addInPlaceFromFloats(tt, pt, ht, Lt) {
        return this._x += tt, this._y += pt, this._z += ht, this._w += Lt, this._isDirty = !0, this
      }
      subtractToRef(tt, pt) {
        return pt._x = this._x - tt._x, pt._y = this._y - tt._y, pt._z = this._z - tt._z, pt._w = this._w - tt._w, pt._isDirty = !0, pt
      }
      subtractFromFloats(tt, pt, ht, Lt) {
        return this.subtractFromFloatsToRef(tt, pt, ht, Lt, new rt)
      }
      subtractFromFloatsToRef(tt, pt, ht, Lt, Rt) {
        return Rt._x = this._x - tt, Rt._y = this._y - pt, Rt._z = this._z - ht, Rt._w = this._w - Lt, Rt._isDirty = !0, Rt
      }
      subtract(tt) {
        return new rt(this._x - tt._x, this._y - tt._y, this._z - tt._z, this._w - tt._w)
      }
      Ikt(tt) {
        return this._x -= tt._x, this._y -= tt._y, this._z -= tt._z, this._w -= tt._w, this._isDirty = !0, this
      }
      scale(tt) {
        return new rt(this._x * tt, this._y * tt, this._z * tt, this._w * tt)
      }
      scaleToRef(tt, pt) {
        return pt._x = this._x * tt, pt._y = this._y * tt, pt._z = this._z * tt, pt._w = this._w * tt, pt._isDirty = !0, pt
      }
      scaleInPlace(tt) {
        return this._x *= tt, this._y *= tt, this._z *= tt, this._w *= tt, this._isDirty = !0, this
      }
      scaleAndAddToRef(tt, pt) {
        return pt._x += this._x * tt, pt._y += this._y * tt, pt._z += this._z * tt, pt._w += this._w * tt, pt._isDirty = !0, pt
      }
      multiply(tt) {
        const pt = new rt(0, 0, 0, 1);
        return this.multiplyToRef(tt, pt), pt
      }
      multiplyToRef(tt, pt) {
        const ht = this._x * tt._w + this._y * tt._z - this._z * tt._y + this._w * tt._x,
          Lt = -this._x * tt._z + this._y * tt._w + this._z * tt._x + this._w * tt._y,
          Rt = this._x * tt._y - this._y * tt._x + this._z * tt._w + this._w * tt._z,
          At = -this._x * tt._x - this._y * tt._y - this._z * tt._z + this._w * tt._w;
        return pt.MLt(ht, Lt, Rt, At), pt
      }
      multiplyInPlace(tt) {
        return this.multiplyToRef(tt, this)
      }
      multiplyByFloats(tt, pt, ht, Lt) {
        return this._x *= tt, this._y *= pt, this._z *= ht, this._w *= Lt, this._isDirty = !0, this
      }
      divide(tt) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(tt, pt) {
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
      Of() {
        return this.negateToRef(new rt)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(tt) {
        return tt._x = -this._x, tt._y = -this._y, tt._z = -this._z, tt._w = -this._w, tt._isDirty = !0, tt
      }
      Jkt(tt, pt, ht, Lt) {
        return this._x === tt && this._y === pt && this._z === ht && this._w === Lt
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
        return tt.MLt(-this._x, -this._y, -this._z, this._w), tt
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new rt(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const tt = this.conjugate(),
          pt = this.lengthSquared();
        return 0 == pt || 1 == pt || tt.scaleInPlace(1 / pt), tt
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
        const tt = new rt(0, 0, 0, 1);
        return this.normalizeToRef(tt), tt
      }
      normalizeToRef(tt) {
        const pt = this.length();
        return 0 === pt || 1 === pt ? tt.MLt(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / pt, tt)
      }
      toEulerAngles() {
        const tt = Tt.Zero();
        return this.toEulerAnglesToRef(tt), tt
      }
      toEulerAnglesToRef(tt) {
        const pt = this._z,
          ht = this._x,
          Lt = this._y,
          Rt = this._w,
          At = Lt * pt - ht * Rt,
          bt = .4999999;
        if (At < -bt) tt._y = 2 * Math.atan2(Lt, Rt), tt._x = Math.PI / 2, tt._z = 0, tt._isDirty = !0;
        else if (At > bt) tt._y = 2 * Math.atan2(Lt, Rt), tt._x = -Math.PI / 2, tt._z = 0, tt._isDirty = !0;
        else {
          const bt = Rt * Rt,
            Ut = pt * pt,
            Gt = ht * ht,
            et = Lt * Lt;
          tt._z = Math.atan2(2 * (ht * Lt + pt * Rt), -Ut - Gt + et + bt), tt._x = Math.asin(-2 * At), tt._y = Math.atan2(2 * (pt * ht + Lt * Rt), Ut - Gt - et + bt), tt._isDirty = !0
        }
        return tt
      }
      toAlphaBetaGammaToRef(tt) {
        const pt = this._z,
          ht = this._x,
          Lt = this._y,
          Rt = this._w,
          At = Math.sqrt(ht * ht + Lt * Lt),
          bt = Math.sqrt(pt * pt + Rt * Rt),
          Ut = 2 * Math.atan2(At, bt),
          Gt = 2 * Math.atan2(pt, Rt),
          et = 2 * Math.atan2(Lt, ht),
          kt = (Gt + et) / 2,
          mt = (Gt - et) / 2;
        return tt.set(mt, Ut, kt), tt
      }
      toRotationMatrix(tt) {
        return ft.FromQuaternionToRef(this, tt), tt
      }
      fromRotationMatrix(tt) {
        return rt.FromRotationMatrixToRef(tt, this), this
      }
      dot(tt) {
        return this._x * tt._x + this._y * tt._y + this._z * tt._z + this._w * tt._w
      }
      toAxisAngle() {
        const tt = Tt.Zero();
        return {
          axis: tt,
          angle: this.toAxisAngleToRef(tt)
        }
      }
      toAxisAngleToRef(tt) {
        let pt;
        const ht = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          Lt = this._w;
        return ht > 0 ? (pt = 2 * Math.atan2(ht, Lt), tt.set(this._x / ht, this._y / ht, this._z / ht)) : (pt = 0, tt.set(1, 0, 0)), pt
      }
      static FromRotationMatrix(tt) {
        const pt = new rt;
        return rt.FromRotationMatrixToRef(tt, pt), pt
      }
      static FromRotationMatrixToRef(tt, pt) {
        const ht = tt.m,
          Lt = ht[0],
          Rt = ht[4],
          At = ht[8],
          bt = ht[1],
          Ut = ht[5],
          Gt = ht[9],
          et = ht[2],
          kt = ht[6],
          mt = ht[10],
          Tt = Lt + Ut + mt;
        let Ot;
        return Tt > 0 ? (Ot = .5 / Math.sqrt(Tt + 1), pt._w = .25 / Ot, pt._x = (kt - Gt) * Ot, pt._y = (At - et) * Ot, pt._z = (bt - Rt) * Ot, pt._isDirty = !0) : Lt > Ut && Lt > mt ? (Ot = 2 * Math.sqrt(1 + Lt - Ut - mt), pt._w = (kt - Gt) / Ot, pt._x = .25 * Ot, pt._y = (Rt + bt) / Ot, pt._z = (At + et) / Ot, pt._isDirty = !0) : Ut > mt ? (Ot = 2 * Math.sqrt(1 + Ut - Lt - mt), pt._w = (At - et) / Ot, pt._x = (Rt + bt) / Ot, pt._y = .25 * Ot, pt._z = (Gt + kt) / Ot, pt._isDirty = !0) : (Ot = 2 * Math.sqrt(1 + mt - Lt - Ut), pt._w = (bt - Rt) / Ot, pt._x = (At + et) / Ot, pt._y = (Gt + kt) / Ot, pt._z = .25 * Ot, pt._isDirty = !0), pt
      }
      static Dot(tt, pt) {
        return tt._x * pt._x + tt._y * pt._y + tt._z * pt._z + tt._w * pt._w
      }
      static AreClose(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const Lt = rt.Dot(tt, pt);
        return 1 - Lt * Lt <= ht
      }
      static SmoothToRef(tt, pt, ht, Lt, Rt) {
        let At = 0 === Lt ? 1 : ht / Lt;
        return At = (0, Ut.Clamp)(At, 0, 1), rt.SlerpToRef(tt, pt, At, Rt), Rt
      }
      static Zero() {
        return new rt(0, 0, 0, 0)
      }
      static Inverse(tt) {
        return new rt(-tt._x, -tt._y, -tt._z, tt._w)
      }
      static InverseToRef(tt, pt) {
        return pt.set(-tt._x, -tt._y, -tt._z, tt._w), pt
      }
      static Identity() {
        return new rt(0, 0, 0, 1)
      }
      static IsIdentity(tt) {
        return tt && 0 === tt._x && 0 === tt._y && 0 === tt._z && 1 === tt._w
      }
      static RotationAxis(tt, pt) {
        return rt.RotationAxisToRef(tt, pt, new rt)
      }
      static RotationAxisToRef(tt, pt, ht) {
        ht._w = Math.cos(pt / 2);
        const Lt = Math.sin(pt / 2) / tt.length();
        return ht._x = tt._x * Lt, ht._y = tt._y * Lt, ht._z = tt._z * Lt, ht._isDirty = !0, ht
      }
      static FromArray(tt, pt) {
        return pt || (pt = 0), new rt(tt[pt], tt[pt + 1], tt[pt + 2], tt[pt + 3])
      }
      static FromArrayToRef(tt, pt, ht) {
        return ht._x = tt[pt], ht._y = tt[pt + 1], ht._z = tt[pt + 2], ht._w = tt[pt + 3], ht._isDirty = !0, ht
      }
      static FromFloatsToRef(tt, pt, ht, Lt, Rt) {
        return Rt.MLt(tt, pt, ht, Lt), Rt
      }
      static FromEulerAngles(tt, pt, ht) {
        const Lt = new rt;
        return rt.RotationYawPitchRollToRef(pt, tt, ht, Lt), Lt
      }
      static FromEulerAnglesToRef(tt, pt, ht, Lt) {
        return rt.RotationYawPitchRollToRef(pt, tt, ht, Lt), Lt
      }
      static FromEulerVector(tt) {
        const pt = new rt;
        return rt.RotationYawPitchRollToRef(tt._y, tt._x, tt._z, pt), pt
      }
      static FromEulerVectorToRef(tt, pt) {
        return rt.RotationYawPitchRollToRef(tt._y, tt._x, tt._z, pt), pt
      }
      static FromUnitVectorsToRef(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lt.d;
        const At = Tt.Dot(tt, pt) + 1;
        return At < Rt ? Math.abs(tt.x) > Math.abs(tt.z) ? ht.set(-tt.y, tt.x, 0, 0) : ht.set(0, -tt.z, tt.y, 0) : (Tt.CrossToRef(tt, pt, it.ar[0]), ht.set(it.ar[0].x, it.ar[0].y, it.ar[0].z, At)), ht.normalize()
      }
      static RotationYawPitchRoll(tt, pt, ht) {
        const Lt = new rt;
        return rt.RotationYawPitchRollToRef(tt, pt, ht, Lt), Lt
      }
      static RotationYawPitchRollToRef(tt, pt, ht, Lt) {
        const Rt = .5 * ht,
          At = .5 * pt,
          bt = .5 * tt,
          Ut = Math.sin(Rt),
          Gt = Math.cos(Rt),
          et = Math.sin(At),
          kt = Math.cos(At),
          mt = Math.sin(bt),
          Tt = Math.cos(bt);
        return Lt._x = Tt * et * Gt + mt * kt * Ut, Lt._y = mt * kt * Gt - Tt * et * Ut, Lt._z = Tt * kt * Ut - mt * et * Gt, Lt._w = Tt * kt * Gt + mt * et * Ut, Lt._isDirty = !0, Lt
      }
      static RotationAlphaBetaGamma(tt, pt, ht) {
        const Lt = new rt;
        return rt.RotationAlphaBetaGammaToRef(tt, pt, ht, Lt), Lt
      }
      static RotationAlphaBetaGammaToRef(tt, pt, ht, Lt) {
        const Rt = .5 * (ht + tt),
          At = .5 * (ht - tt),
          bt = .5 * pt;
        return Lt._x = Math.cos(At) * Math.sin(bt), Lt._y = Math.sin(At) * Math.sin(bt), Lt._z = Math.sin(Rt) * Math.cos(bt), Lt._w = Math.cos(Rt) * Math.cos(bt), Lt._isDirty = !0, Lt
      }
      static RotationQuaternionFromAxis(tt, pt, ht) {
        const Lt = new rt(0, 0, 0, 0);
        return rt.RotationQuaternionFromAxisToRef(tt, pt, ht, Lt), Lt
      }
      static RotationQuaternionFromAxisToRef(tt, pt, ht, Lt) {
        const Rt = Kt.Matrix[0];
        return tt = tt.normalizeToRef(Kt.ar[0]), pt = pt.normalizeToRef(Kt.ar[1]), ht = ht.normalizeToRef(Kt.ar[2]), ft.FromXYZAxesToRef(tt, pt, ht, Rt), rt.FromRotationMatrixToRef(Rt, Lt), Lt
      }
      static FromLookDirectionLH(tt, pt) {
        const ht = new rt;
        return rt.FromLookDirectionLHToRef(tt, pt, ht), ht
      }
      static FromLookDirectionLHToRef(tt, pt, ht) {
        const Lt = Kt.Matrix[0];
        return ft.LookDirectionLHToRef(tt, pt, Lt), rt.FromRotationMatrixToRef(Lt, ht), ht
      }
      static FromLookDirectionRH(tt, pt) {
        const ht = new rt;
        return rt.FromLookDirectionRHToRef(tt, pt, ht), ht
      }
      static FromLookDirectionRHToRef(tt, pt, ht) {
        const Lt = Kt.Matrix[0];
        return ft.LookDirectionRHToRef(tt, pt, Lt), rt.FromRotationMatrixToRef(Lt, ht)
      }
      static Slerp(tt, pt, ht) {
        const Lt = rt.Identity();
        return rt.SlerpToRef(tt, pt, ht, Lt), Lt
      }
      static SlerpToRef(tt, pt, ht, Lt) {
        let Rt, At, bt = tt._x * pt._x + tt._y * pt._y + tt._z * pt._z + tt._w * pt._w,
          Ut = !1;
        if (bt < 0 && (Ut = !0, bt = -bt), bt > .999999) At = 1 - ht, Rt = Ut ? -ht : ht;
        else {
          const tt = Math.acos(bt),
            pt = 1 / Math.sin(tt);
          At = Math.sin((1 - ht) * tt) * pt, Rt = Ut ? -Math.sin(ht * tt) * pt : Math.sin(ht * tt) * pt
        }
        return Lt._x = At * tt._x + Rt * pt._x, Lt._y = At * tt._y + Rt * pt._y, Lt._z = At * tt._z + Rt * pt._z, Lt._w = At * tt._w + Rt * pt._w, Lt._isDirty = !0, Lt
      }
      static Hermite(tt, pt, ht, Lt, Rt) {
        const At = Rt * Rt,
          bt = Rt * At,
          Ut = 2 * bt - 3 * At + 1,
          Gt = -2 * bt + 3 * At,
          et = bt - 2 * At + Rt,
          kt = bt - At,
          mt = tt._x * Ut + ht._x * Gt + pt._x * et + Lt._x * kt,
          Tt = tt._y * Ut + ht._y * Gt + pt._y * et + Lt._y * kt,
          Ot = tt._z * Ut + ht._z * Gt + pt._z * et + Lt._z * kt,
          ft = tt._w * Ut + ht._w * Gt + pt._w * et + Lt._w * kt;
        return new rt(mt, Tt, Ot, ft)
      }
      static Hermite1stDerivative(tt, pt, ht, Lt, Rt) {
        const At = new rt;
        return this.Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At), At
      }
      static Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At) {
        const bt = Rt * Rt;
        return At._x = 6 * (bt - Rt) * tt._x + (3 * bt - 4 * Rt + 1) * pt._x + 6 * (-bt + Rt) * ht._x + (3 * bt - 2 * Rt) * Lt._x, At._y = 6 * (bt - Rt) * tt._y + (3 * bt - 4 * Rt + 1) * pt._y + 6 * (-bt + Rt) * ht._y + (3 * bt - 2 * Rt) * Lt._y, At._z = 6 * (bt - Rt) * tt._z + (3 * bt - 4 * Rt + 1) * pt._z + 6 * (-bt + Rt) * ht._z + (3 * bt - 2 * Rt) * Lt._z, At._w = 6 * (bt - Rt) * tt._w + (3 * bt - 4 * Rt + 1) * pt._w + 6 * (-bt + Rt) * ht._w + (3 * bt - 2 * Rt) * Lt._w, At._isDirty = !0, At
      }
      static Normalize(tt) {
        const pt = rt.Zero();
        return rt.NormalizeToRef(tt, pt), pt
      }
      static NormalizeToRef(tt, pt) {
        return tt.normalizeToRef(pt), pt
      }
      static Clamp(tt, pt, ht) {
        const Lt = new rt;
        return rt.ClampToRef(tt, pt, ht, Lt), Lt
      }
      static ClampToRef(tt, pt, ht, Lt) {
        return Lt.MLt((0, Ut.Clamp)(tt.x, pt.x, ht.x), (0, Ut.Clamp)(tt.y, pt.y, ht.y), (0, Ut.Clamp)(tt.z, pt.z, ht.z), (0, Ut.Clamp)(tt.w, pt.w, ht.w))
      }
      static Random() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new rt((0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt))
      }
      static RandomToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).MLt((0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt), (0, Ut.RandomRange)(tt, pt))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(tt, pt) {
        return Math.sqrt(rt.DistanceSquared(tt, pt))
      }
      static DistanceSquared(tt, pt) {
        const ht = tt.x - pt.x,
          Lt = tt.y - pt.y,
          Rt = tt.z - pt.z,
          At = tt.w - pt.w;
        return ht * ht + Lt * Lt + Rt * Rt + At * At
      }
      static Center(tt, pt) {
        return rt.CenterToRef(tt, pt, rt.Zero())
      }
      static CenterToRef(tt, pt, ht) {
        return ht.MLt((tt.x + pt.x) / 2, (tt.y + pt.y) / 2, (tt.z + pt.z) / 2, (tt.w + pt.w) / 2)
      }
    }
    rt._V8PerformanceHack = new rt(.5, .5, .5, .5);
    class ft {
      static get Use64Bits() {
        return At.d.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = Gt.m._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Lt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = tt, this._isIdentity3x2 = tt || ht, this._isIdentityDirty = !this._isIdentity && pt, this._isIdentity3x2Dirty = !this._isIdentity3x2 && Lt
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, At.d.MatrixTrackPrecisionChange && At.d.MatrixTrackedMatrices.push(this), this._m = new At.d.MatrixCurrentType(16), this.markAsUpdated()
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
          pt = tt[0],
          ht = tt[1],
          Lt = tt[2],
          Rt = tt[3],
          At = tt[4],
          bt = tt[5],
          Ut = tt[6],
          Gt = tt[7],
          et = tt[8],
          kt = tt[9],
          mt = tt[10],
          Tt = tt[11],
          Ot = tt[12],
          rt = tt[13],
          ft = tt[14],
          Kt = tt[15],
          it = mt * Kt - ft * Tt,
          qt = kt * Kt - rt * Tt,
          ot = kt * ft - rt * mt,
          It = et * Kt - Ot * Tt,
          Qt = et * ft - mt * Ot,
          Yt = et * rt - Ot * kt;
        return pt * +(bt * it - Ut * qt + Gt * ot) + ht * -(At * it - Ut * It + Gt * Qt) + Lt * +(At * qt - bt * It + Gt * Yt) + Rt * -(At * ot - bt * Qt + Ut * Yt)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!tt) return this._m;
        const ht = this._m;
        for (let Lt = 0; Lt < 16; Lt++) tt[pt + Lt] = ht[Lt];
        return this
      }
      bUt() {
        return this._m
      }
      Gm(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ft.FromArrayToRef(tt, pt, this)
      }
      MLt() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return ft.FromArrayToRef(pt, 0, this)
      }
      set() {
        const tt = this._m;
        for (let pt = 0; pt < 16; pt++) tt[pt] = pt < 0 || arguments.length <= pt ? void 0 : arguments[pt];
        return this.markAsUpdated(), this
      }
      Eht(tt) {
        const pt = this._m;
        for (let ht = 0; ht < 16; ht++) pt[ht] = tt;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return ft.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(tt) {
        const pt = new ft;
        return this.addToRef(tt, pt), pt
      }
      addToRef(tt, pt) {
        const ht = this._m,
          Lt = pt._m,
          Rt = tt.m;
        for (let At = 0; At < 16; At++) Lt[At] = ht[At] + Rt[At];
        return pt.markAsUpdated(), pt
      }
      addToSelf(tt) {
        const pt = this._m,
          ht = tt.m;
        return pt[0] += ht[0], pt[1] += ht[1], pt[2] += ht[2], pt[3] += ht[3], pt[4] += ht[4], pt[5] += ht[5], pt[6] += ht[6], pt[7] += ht[7], pt[8] += ht[8], pt[9] += ht[9], pt[10] += ht[10], pt[11] += ht[11], pt[12] += ht[12], pt[13] += ht[13], pt[14] += ht[14], pt[15] += ht[15], this.markAsUpdated(), this
      }
      addInPlace(tt) {
        const pt = this._m,
          ht = tt.m;
        for (let Lt = 0; Lt < 16; Lt++) pt[Lt] += ht[Lt];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const tt = this._m;
        for (let pt = 0; pt < 16; pt++) tt[pt] += pt < 0 || arguments.length <= pt ? void 0 : arguments[pt];
        return this.markAsUpdated(), this
      }
      subtract(tt) {
        const pt = this._m,
          ht = tt.m;
        for (let Lt = 0; Lt < 16; Lt++) pt[Lt] -= ht[Lt];
        return this.markAsUpdated(), this
      }
      subtractToRef(tt, pt) {
        const ht = this._m,
          Lt = tt.m,
          Rt = pt._m;
        for (let At = 0; At < 16; At++) Rt[At] = ht[At] - Lt[At];
        return pt.markAsUpdated(), pt
      }
      Ikt(tt) {
        const pt = this._m,
          ht = tt.m;
        for (let Lt = 0; Lt < 16; Lt++) pt[Lt] -= ht[Lt];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return this.subtractFromFloatsToRef(...pt, new ft)
      }
      subtractFromFloatsToRef() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        const Lt = pt.pop(),
          Rt = this._m,
          At = Lt._m,
          bt = pt;
        for (let Ut = 0; Ut < 16; Ut++) At[Ut] = Rt[Ut] - bt[Ut];
        return Lt.markAsUpdated(), Lt
      }
      invertToRef(tt) {
        return !0 === this._isIdentity ? (ft.IdentityToRef(tt), tt) : ((0, Gt.f)(this, tt.bUt()) ? tt.markAsUpdated() : tt.Jw(this), tt)
      }
      addAtIndex(tt, pt) {
        return this._m[tt] += pt, this.markAsUpdated(), this
      }
      multiplyAtIndex(tt, pt) {
        return this._m[tt] *= pt, this.markAsUpdated(), this
      }
      setTranslationFromFloats(tt, pt, ht) {
        return this._m[12] = tt, this._m[13] = pt, this._m[14] = ht, this.markAsUpdated(), this
      }
      addTranslationFromFloats(tt, pt, ht) {
        return this._m[12] += tt, this._m[13] += pt, this._m[14] += ht, this.markAsUpdated(), this
      }
      setTranslation(tt) {
        return this.setTranslationFromFloats(tt._x, tt._y, tt._z)
      }
      getTranslation() {
        return new Tt(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(tt) {
        return tt.x = this._m[12], tt.y = this._m[13], tt.z = this._m[14], tt
      }
      removeRotationAndScaling() {
        const tt = this.m;
        return ft.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tt[12], tt[13], tt[14], tt[15], this), this._updateIdentityStatus(0 === tt[12] && 0 === tt[13] && 0 === tt[14] && 1 === tt[15]), this
      }
      Jw(tt) {
        tt.copyToArray(this._m);
        const pt = tt;
        return this.updateFlag = pt.updateFlag, this._updateIdentityStatus(pt._isIdentity, pt._isIdentityDirty, pt._isIdentity3x2, pt._isIdentity3x2Dirty), this
      }
      copyToArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, Gt.d)(this, tt, pt), this
      }
      multiply(tt) {
        const pt = new ft;
        return this.multiplyToRef(tt, pt), pt
      }
      multiplyInPlace(tt) {
        const pt = this._m,
          ht = tt.m;
        for (let Lt = 0; Lt < 16; Lt++) pt[Lt] *= ht[Lt];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const tt = this._m;
        for (let pt = 0; pt < 16; pt++) tt[pt] *= pt < 0 || arguments.length <= pt ? void 0 : arguments[pt];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        const Lt = pt.pop(),
          Rt = this._m,
          At = Lt._m,
          bt = pt;
        for (let Ut = 0; Ut < 16; Ut++) At[Ut] = Rt[Ut] * bt[Ut];
        return Lt.markAsUpdated(), Lt
      }
      multiplyToRef(tt, pt) {
        return this._isIdentity ? (pt.Jw(tt), pt) : tt._isIdentity ? (pt.Jw(this), pt) : (this.multiplyToArray(tt, pt._m, 0), pt.markAsUpdated(), pt)
      }
      multiplyToArray(tt, pt, ht) {
        return (0, Gt.q)(this, tt, pt, ht), this
      }
      divide(tt) {
        return this.divideToRef(tt, new ft)
      }
      divideToRef(tt, pt) {
        const ht = this._m,
          Lt = tt.m,
          Rt = pt._m;
        for (let At = 0; At < 16; At++) Rt[At] = ht[At] / Lt[At];
        return pt.markAsUpdated(), pt
      }
      divideInPlace(tt) {
        const pt = this._m,
          ht = tt.m;
        for (let Lt = 0; Lt < 16; Lt++) pt[Lt] /= ht[Lt];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(tt) {
        const pt = this._m,
          ht = tt.m;
        for (let Lt = 0; Lt < 16; Lt++) pt[Lt] = Math.min(pt[Lt], ht[Lt]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const tt = this._m;
        for (let pt = 0; pt < 16; pt++) tt[pt] = Math.min(tt[pt], pt < 0 || arguments.length <= pt ? void 0 : arguments[pt]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(tt) {
        const pt = this._m,
          ht = tt.m;
        for (let Lt = 0; Lt < 16; Lt++) pt[Lt] = Math.max(pt[Lt], ht[Lt]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const tt = this._m;
        for (let pt = 0; pt < 16; pt++) tt[pt] = Math.max(tt[pt], pt < 0 || arguments.length <= pt ? void 0 : arguments[pt]);
        return this.markAsUpdated(), this
      }
      Of() {
        return this.negateToRef(new ft)
      }
      negateInPlace() {
        const tt = this._m;
        for (let pt = 0; pt < 16; pt++) tt[pt] = -tt[pt];
        return this.markAsUpdated(), this
      }
      negateToRef(tt) {
        const pt = this._m,
          ht = tt._m;
        for (let Lt = 0; Lt < 16; Lt++) ht[Lt] = -pt[Lt];
        return tt.markAsUpdated(), tt
      }
      equals(tt) {
        const pt = tt;
        if (!pt) return !1;
        if ((this._isIdentity || pt._isIdentity) && !this._isIdentityDirty && !pt._isIdentityDirty) return this._isIdentity && pt._isIdentity;
        const ht = this.m,
          Lt = pt.m;
        return ht[0] === Lt[0] && ht[1] === Lt[1] && ht[2] === Lt[2] && ht[3] === Lt[3] && ht[4] === Lt[4] && ht[5] === Lt[5] && ht[6] === Lt[6] && ht[7] === Lt[7] && ht[8] === Lt[8] && ht[9] === Lt[9] && ht[10] === Lt[10] && ht[11] === Lt[11] && ht[12] === Lt[12] && ht[13] === Lt[13] && ht[14] === Lt[14] && ht[15] === Lt[15]
      }
      equalsWithEpsilon(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = this._m,
          Lt = tt.m;
        for (let Rt = 0; Rt < 16; Rt++)
          if (!(0, Ut.WithinEpsilon)(ht[Rt], Lt[Rt], pt)) return !1;
        return !0
      }
      Jkt() {
        const tt = this._m;
        for (let pt = 0; pt < 16; pt++)
          if (tt[pt] != (pt < 0 || arguments.length <= pt ? void 0 : arguments[pt])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new ft)
      }
      floorToRef(tt) {
        const pt = this._m,
          ht = tt._m;
        for (let Lt = 0; Lt < 16; Lt++) ht[Lt] = Math.floor(pt[Lt]);
        return tt.markAsUpdated(), tt
      }
      fract() {
        return this.fractToRef(new ft)
      }
      fractToRef(tt) {
        const pt = this._m,
          ht = tt._m;
        for (let Lt = 0; Lt < 16; Lt++) ht[Lt] = pt[Lt] - Math.floor(pt[Lt]);
        return tt.markAsUpdated(), tt
      }
      clone() {
        const tt = new ft;
        return tt.Jw(this), tt
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let tt = kt(this._m[0]);
        for (let pt = 1; pt < 16; pt++) tt = 397 * tt ^ kt(this._m[pt]);
        return tt
      }
      decomposeToTransformNode(tt) {
        return tt.rotationQuaternion = tt.rotationQuaternion || new rt, this.decompose(tt.sm, tt.rotationQuaternion, tt.position)
      }
      decompose(tt, pt, ht, Lt) {
        let Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return ht && ht.Eht(0), tt && tt.Eht(1), pt && pt.MLt(0, 0, 0, 1), !0;
        const At = this._m;
        if (ht && ht.MLt(At[12], At[13], At[14]), (tt = tt || Kt.ar[0]).x = Math.sqrt(At[0] * At[0] + At[1] * At[1] + At[2] * At[2]), tt.y = Math.sqrt(At[4] * At[4] + At[5] * At[5] + At[6] * At[6]), tt.z = Math.sqrt(At[8] * At[8] + At[9] * At[9] + At[10] * At[10]), Lt) {
          const pt = (Rt ? Lt.absoluteScaling.x : Lt.sm.x) < 0 ? -1 : 1,
            ht = (Rt ? Lt.absoluteScaling.y : Lt.sm.y) < 0 ? -1 : 1,
            At = (Rt ? Lt.absoluteScaling.z : Lt.sm.z) < 0 ? -1 : 1;
          tt.x *= pt, tt.y *= ht, tt.z *= At
        } else this.determinant() <= 0 && (tt.y *= -1);
        if (0 === tt._x || 0 === tt._y || 0 === tt._z) return pt && pt.MLt(0, 0, 0, 1), !1;
        if (pt) {
          const ht = 1 / tt._x,
            Lt = 1 / tt._y,
            Rt = 1 / tt._z;
          ft.FromValuesToRef(At[0] * ht, At[1] * ht, At[2] * ht, 0, At[4] * Lt, At[5] * Lt, At[6] * Lt, 0, At[8] * Rt, At[9] * Rt, At[10] * Rt, 0, 0, 0, 0, 1, Kt.Matrix[0]), rt.FromRotationMatrixToRef(Kt.Matrix[0], pt)
        }
        return !0
      }
      getRow(tt) {
        if (tt < 0 || tt > 3) return null;
        const pt = 4 * tt;
        return new Ot(this._m[pt + 0], this._m[pt + 1], this._m[pt + 2], this._m[pt + 3])
      }
      getRowToRef(tt, pt) {
        if (tt >= 0 && tt <= 3) {
          const ht = 4 * tt;
          pt.x = this._m[ht + 0], pt.y = this._m[ht + 1], pt.z = this._m[ht + 2], pt.w = this._m[ht + 3]
        }
        return pt
      }
      setRow(tt, pt) {
        return this.setRowFromFloats(tt, pt.x, pt.y, pt.z, pt.w)
      }
      transpose() {
        const tt = new ft;
        return ft.TransposeToRef(this, tt), tt
      }
      transposeToRef(tt) {
        return ft.TransposeToRef(this, tt), tt
      }
      setRowFromFloats(tt, pt, ht, Lt, Rt) {
        if (tt < 0 || tt > 3) return this;
        const At = 4 * tt;
        return this._m[At + 0] = pt, this._m[At + 1] = ht, this._m[At + 2] = Lt, this._m[At + 3] = Rt, this.markAsUpdated(), this
      }
      scale(tt) {
        const pt = new ft;
        return this.scaleToRef(tt, pt), pt
      }
      scaleToRef(tt, pt) {
        for (let ht = 0; ht < 16; ht++) pt._m[ht] = this._m[ht] * tt;
        return pt.markAsUpdated(), pt
      }
      scaleAndAddToRef(tt, pt) {
        for (let ht = 0; ht < 16; ht++) pt._m[ht] += this._m[ht] * tt;
        return pt.markAsUpdated(), pt
      }
      scaleInPlace(tt) {
        const pt = this._m;
        for (let ht = 0; ht < 16; ht++) pt[ht] *= tt;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(tt) {
        const pt = Kt.Matrix[0];
        this.invertToRef(pt), pt.transposeToRef(tt);
        const ht = tt._m;
        return ft.FromValuesToRef(ht[0], ht[1], ht[2], 0, ht[4], ht[5], ht[6], 0, ht[8], ht[9], ht[10], 0, 0, 0, 0, 1, tt), tt
      }
      getRotationMatrix() {
        const tt = new ft;
        return this.getRotationMatrixToRef(tt), tt
      }
      getRotationMatrixToRef(tt) {
        const pt = Kt.ar[0];
        if (!this.decompose(pt)) return ft.IdentityToRef(tt), tt;
        const ht = this._m,
          Lt = 1 / pt._x,
          Rt = 1 / pt._y,
          At = 1 / pt._z;
        return ft.FromValuesToRef(ht[0] * Lt, ht[1] * Lt, ht[2] * Lt, 0, ht[4] * Rt, ht[5] * Rt, ht[6] * Rt, 0, ht[8] * At, ht[9] * At, ht[10] * At, 0, 0, 0, 0, 1, tt), tt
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
        return this.multiplyToRef(qt, this), this
      }
      static FromArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = new ft;
        return ft.FromArrayToRef(tt, pt, ht), ht
      }
      static FromArrayToRef(tt, pt, ht) {
        for (let Lt = 0; Lt < 16; Lt++) ht._m[Lt] = tt[Lt + pt];
        return ht.markAsUpdated(), ht
      }
      static FromFloat32ArrayToRefScaled(tt, pt, ht, Lt) {
        return Lt._m[0] = tt[0 + pt] * ht, Lt._m[1] = tt[1 + pt] * ht, Lt._m[2] = tt[2 + pt] * ht, Lt._m[3] = tt[3 + pt] * ht, Lt._m[4] = tt[4 + pt] * ht, Lt._m[5] = tt[5 + pt] * ht, Lt._m[6] = tt[6 + pt] * ht, Lt._m[7] = tt[7 + pt] * ht, Lt._m[8] = tt[8 + pt] * ht, Lt._m[9] = tt[9 + pt] * ht, Lt._m[10] = tt[10 + pt] * ht, Lt._m[11] = tt[11 + pt] * ht, Lt._m[12] = tt[12 + pt] * ht, Lt._m[13] = tt[13 + pt] * ht, Lt._m[14] = tt[14 + pt] * ht, Lt._m[15] = tt[15 + pt] * ht, Lt.markAsUpdated(), Lt
      }
      static get IdentityReadOnly() {
        return ft._IdentityReadOnly
      }
      static FromValuesToRef(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt) {
        const it = Kt._m;
        it[0] = tt, it[1] = pt, it[2] = ht, it[3] = Lt, it[4] = Rt, it[5] = At, it[6] = bt, it[7] = Ut, it[8] = Gt, it[9] = et, it[10] = kt, it[11] = mt, it[12] = Tt, it[13] = Ot, it[14] = rt, it[15] = ft, Kt.markAsUpdated()
      }
      static FromValues(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, Kt) {
        const it = new ft,
          qt = it._m;
        return qt[0] = tt, qt[1] = pt, qt[2] = ht, qt[3] = Lt, qt[4] = Rt, qt[5] = At, qt[6] = bt, qt[7] = Ut, qt[8] = Gt, qt[9] = et, qt[10] = kt, qt[11] = mt, qt[12] = Tt, qt[13] = Ot, qt[14] = rt, qt[15] = Kt, it.markAsUpdated(), it
      }
      static Compose(tt, pt, ht) {
        const Lt = new ft;
        return ft.ComposeToRef(tt, pt, ht, Lt), Lt
      }
      static ComposeToRef(tt, pt, ht, Lt) {
        const Rt = Lt._m,
          At = pt._x,
          bt = pt._y,
          Ut = pt._z,
          Gt = pt._w,
          et = At + At,
          kt = bt + bt,
          mt = Ut + Ut,
          Tt = At * et,
          Ot = At * kt,
          rt = At * mt,
          ft = bt * kt,
          Kt = bt * mt,
          it = Ut * mt,
          qt = Gt * et,
          ot = Gt * kt,
          It = Gt * mt,
          Qt = tt._x,
          Yt = tt._y,
          Bt = tt._z;
        return Rt[0] = (1 - (ft + it)) * Qt, Rt[1] = (Ot + It) * Qt, Rt[2] = (rt - ot) * Qt, Rt[3] = 0, Rt[4] = (Ot - It) * Yt, Rt[5] = (1 - (Tt + it)) * Yt, Rt[6] = (Kt + qt) * Yt, Rt[7] = 0, Rt[8] = (rt + ot) * Bt, Rt[9] = (Kt - qt) * Bt, Rt[10] = (1 - (Tt + ft)) * Bt, Rt[11] = 0, Rt[12] = ht._x, Rt[13] = ht._y, Rt[14] = ht._z, Rt[15] = 1, Lt.markAsUpdated(), Lt
      }
      static Identity() {
        const tt = ft.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return tt._updateIdentityStatus(!0), tt
      }
      static IdentityToRef(tt) {
        return ft.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, tt), tt._updateIdentityStatus(!0), tt
      }
      static Zero() {
        const tt = ft.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return tt._updateIdentityStatus(!1), tt
      }
      static RotationX(tt) {
        const pt = new ft;
        return ft.RotationXToRef(tt, pt), pt
      }
      static Invert(tt) {
        const pt = new ft;
        return tt.invertToRef(pt), pt
      }
      static RotationXToRef(tt, pt) {
        const ht = Math.sin(tt),
          Lt = Math.cos(tt);
        return ft.FromValuesToRef(1, 0, 0, 0, 0, Lt, ht, 0, 0, -ht, Lt, 0, 0, 0, 0, 1, pt), pt._updateIdentityStatus(1 === Lt && 0 === ht), pt
      }
      static RotationY(tt) {
        const pt = new ft;
        return ft.RotationYToRef(tt, pt), pt
      }
      static RotationYToRef(tt, pt) {
        const ht = Math.sin(tt),
          Lt = Math.cos(tt);
        return ft.FromValuesToRef(Lt, 0, -ht, 0, 0, 1, 0, 0, ht, 0, Lt, 0, 0, 0, 0, 1, pt), pt._updateIdentityStatus(1 === Lt && 0 === ht), pt
      }
      static RotationZ(tt) {
        const pt = new ft;
        return ft.RotationZToRef(tt, pt), pt
      }
      static RotationZToRef(tt, pt) {
        const ht = Math.sin(tt),
          Lt = Math.cos(tt);
        return ft.FromValuesToRef(Lt, ht, 0, 0, -ht, Lt, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, pt), pt._updateIdentityStatus(1 === Lt && 0 === ht), pt
      }
      static RotationAxis(tt, pt) {
        const ht = new ft;
        return ft.RotationAxisToRef(tt, pt, ht), ht
      }
      static RotationAxisToRef(tt, pt, ht) {
        const Lt = Math.sin(-pt),
          Rt = Math.cos(-pt),
          At = 1 - Rt;
        tt = tt.normalizeToRef(Kt.ar[0]);
        const bt = ht._m;
        return bt[0] = tt._x * tt._x * At + Rt, bt[1] = tt._x * tt._y * At - tt._z * Lt, bt[2] = tt._x * tt._z * At + tt._y * Lt, bt[3] = 0, bt[4] = tt._y * tt._x * At + tt._z * Lt, bt[5] = tt._y * tt._y * At + Rt, bt[6] = tt._y * tt._z * At - tt._x * Lt, bt[7] = 0, bt[8] = tt._z * tt._x * At - tt._y * Lt, bt[9] = tt._z * tt._y * At + tt._x * Lt, bt[10] = tt._z * tt._z * At + Rt, bt[11] = 0, bt[12] = 0, bt[13] = 0, bt[14] = 0, bt[15] = 1, ht.markAsUpdated(), ht
      }
      static RotationAlignToRef(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const At = Tt.Dot(pt, tt),
          bt = ht._m;
        if (At < -1 + Lt.d) bt[0] = -1, bt[1] = 0, bt[2] = 0, bt[3] = 0, bt[4] = 0, bt[5] = Rt ? 1 : -1, bt[6] = 0, bt[7] = 0, bt[8] = 0, bt[9] = 0, bt[10] = Rt ? -1 : 1, bt[11] = 0;
        else {
          const ht = Tt.Cross(pt, tt),
            Lt = 1 / (1 + At);
          bt[0] = ht._x * ht._x * Lt + At, bt[1] = ht._y * ht._x * Lt - ht._z, bt[2] = ht._z * ht._x * Lt + ht._y, bt[3] = 0, bt[4] = ht._x * ht._y * Lt + ht._z, bt[5] = ht._y * ht._y * Lt + At, bt[6] = ht._z * ht._y * Lt - ht._x, bt[7] = 0, bt[8] = ht._x * ht._z * Lt - ht._y, bt[9] = ht._y * ht._z * Lt + ht._x, bt[10] = ht._z * ht._z * Lt + At, bt[11] = 0
        }
        return bt[12] = 0, bt[13] = 0, bt[14] = 0, bt[15] = 1, ht.markAsUpdated(), ht
      }
      static RotationYawPitchRoll(tt, pt, ht) {
        const Lt = new ft;
        return ft.RotationYawPitchRollToRef(tt, pt, ht, Lt), Lt
      }
      static RotationYawPitchRollToRef(tt, pt, ht, Lt) {
        return rt.RotationYawPitchRollToRef(tt, pt, ht, Kt.Quaternion[0]), Kt.Quaternion[0].toRotationMatrix(Lt), Lt
      }
      static Scaling(tt, pt, ht) {
        const Lt = new ft;
        return ft.ScalingToRef(tt, pt, ht, Lt), Lt
      }
      static ScalingToRef(tt, pt, ht, Lt) {
        return ft.FromValuesToRef(tt, 0, 0, 0, 0, pt, 0, 0, 0, 0, ht, 0, 0, 0, 0, 1, Lt), Lt._updateIdentityStatus(1 === tt && 1 === pt && 1 === ht), Lt
      }
      static Translation(tt, pt, ht) {
        const Lt = new ft;
        return ft.TranslationToRef(tt, pt, ht, Lt), Lt
      }
      static TranslationToRef(tt, pt, ht, Lt) {
        return ft.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tt, pt, ht, 1, Lt), Lt._updateIdentityStatus(0 === tt && 0 === pt && 0 === ht), Lt
      }
      static Lerp(tt, pt, ht) {
        const Lt = new ft;
        return ft.LerpToRef(tt, pt, ht, Lt), Lt
      }
      static LerpToRef(tt, pt, ht, Lt) {
        const Rt = Lt._m,
          At = tt.m,
          bt = pt.m;
        for (let Ut = 0; Ut < 16; Ut++) Rt[Ut] = At[Ut] * (1 - ht) + bt[Ut] * ht;
        return Lt.markAsUpdated(), Lt
      }
      static DecomposeLerp(tt, pt, ht) {
        const Lt = new ft;
        return ft.DecomposeLerpToRef(tt, pt, ht, Lt), Lt
      }
      static DecomposeLerpToRef(tt, pt, ht, Lt) {
        const Rt = Kt.ar[0],
          At = Kt.Quaternion[0],
          bt = Kt.ar[1];
        tt.decompose(Rt, At, bt);
        const Ut = Kt.ar[2],
          Gt = Kt.Quaternion[1],
          et = Kt.ar[3];
        pt.decompose(Ut, Gt, et);
        const kt = Kt.ar[4];
        Tt.LerpToRef(Rt, Ut, ht, kt);
        const mt = Kt.Quaternion[2];
        rt.SlerpToRef(At, Gt, ht, mt);
        const Ot = Kt.ar[5];
        return Tt.LerpToRef(bt, et, ht, Ot), ft.ComposeToRef(kt, mt, Ot, Lt), Lt
      }
      static LookAtLH(tt, pt, ht) {
        const Lt = new ft;
        return ft.LookAtLHToRef(tt, pt, ht, Lt), Lt
      }
      static LookAtLHToRef(tt, pt, ht, Lt) {
        const Rt = Kt.ar[0],
          At = Kt.ar[1],
          bt = Kt.ar[2];
        pt.subtractToRef(tt, bt), bt.normalize(), Tt.CrossToRef(ht, bt, Rt);
        const Ut = Rt.lengthSquared();
        0 === Ut ? Rt.x = 1 : Rt.normalizeFromLength(Math.sqrt(Ut)), Tt.CrossToRef(bt, Rt, At), At.normalize();
        const Gt = -Tt.Dot(Rt, tt),
          et = -Tt.Dot(At, tt),
          kt = -Tt.Dot(bt, tt);
        return ft.FromValuesToRef(Rt._x, At._x, bt._x, 0, Rt._y, At._y, bt._y, 0, Rt._z, At._z, bt._z, 0, Gt, et, kt, 1, Lt), Lt
      }
      static LookAtRH(tt, pt, ht) {
        const Lt = new ft;
        return ft.LookAtRHToRef(tt, pt, ht, Lt), Lt
      }
      static LookAtRHToRef(tt, pt, ht, Lt) {
        const Rt = Kt.ar[0],
          At = Kt.ar[1],
          bt = Kt.ar[2];
        tt.subtractToRef(pt, bt), bt.normalize(), Tt.CrossToRef(ht, bt, Rt);
        const Ut = Rt.lengthSquared();
        0 === Ut ? Rt.x = 1 : Rt.normalizeFromLength(Math.sqrt(Ut)), Tt.CrossToRef(bt, Rt, At), At.normalize();
        const Gt = -Tt.Dot(Rt, tt),
          et = -Tt.Dot(At, tt),
          kt = -Tt.Dot(bt, tt);
        return ft.FromValuesToRef(Rt._x, At._x, bt._x, 0, Rt._y, At._y, bt._y, 0, Rt._z, At._z, bt._z, 0, Gt, et, kt, 1, Lt), Lt
      }
      static LookDirectionLH(tt, pt) {
        const ht = new ft;
        return ft.LookDirectionLHToRef(tt, pt, ht), ht
      }
      static LookDirectionLHToRef(tt, pt, ht) {
        const Lt = Kt.ar[0];
        Lt.Jw(tt), Lt.scaleInPlace(-1);
        const Rt = Kt.ar[1];
        return Tt.CrossToRef(pt, Lt, Rt), ft.FromValuesToRef(Rt._x, Rt._y, Rt._z, 0, pt._x, pt._y, pt._z, 0, Lt._x, Lt._y, Lt._z, 0, 0, 0, 0, 1, ht), ht
      }
      static LookDirectionRH(tt, pt) {
        const ht = new ft;
        return ft.LookDirectionRHToRef(tt, pt, ht), ht
      }
      static LookDirectionRHToRef(tt, pt, ht) {
        const Lt = Kt.ar[2];
        return Tt.CrossToRef(pt, tt, Lt), ft.FromValuesToRef(Lt._x, Lt._y, Lt._z, 0, pt._x, pt._y, pt._z, 0, tt._x, tt._y, tt._z, 0, 0, 0, 0, 1, ht), ht
      }
      static OrthoLH(tt, pt, ht, Lt, Rt) {
        const At = new ft;
        return ft.OrthoLHToRef(tt, pt, ht, Lt, At, Rt), At
      }
      static OrthoLHToRef(tt, pt, ht, Lt, Rt, At) {
        const bt = 2 / tt,
          Ut = 2 / pt,
          Gt = 2 / (Lt - ht),
          et = -(Lt + ht) / (Lt - ht);
        return ft.FromValuesToRef(bt, 0, 0, 0, 0, Ut, 0, 0, 0, 0, Gt, 0, 0, 0, et, 1, Rt), At && Rt.multiplyToRef(qt, Rt), Rt._updateIdentityStatus(1 === bt && 1 === Ut && 1 === Gt && 0 === et), Rt
      }
      static OrthoOffCenterLH(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = new ft;
        return ft.OrthoOffCenterLHToRef(tt, pt, ht, Lt, Rt, At, Ut, bt), Ut
      }
      static OrthoOffCenterLHToRef(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        const Gt = 2 / (pt - tt),
          et = 2 / (Lt - ht),
          kt = 2 / (At - Rt),
          mt = -(At + Rt) / (At - Rt),
          Tt = (tt + pt) / (tt - pt),
          Ot = (Lt + ht) / (ht - Lt);
        return ft.FromValuesToRef(Gt, 0, 0, 0, 0, et, 0, 0, 0, 0, kt, 0, Tt, Ot, mt, 1, bt), Ut && bt.multiplyToRef(qt, bt), bt.markAsUpdated(), bt
      }
      static ObliqueOffCenterLHToRef(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
        const mt = -bt * Math.cos(Ut),
          Tt = -bt * Math.sin(Ut);
        return ft.TranslationToRef(0, 0, -Gt, Kt.Matrix[1]), ft.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, mt, Tt, 1, 0, 0, 0, 0, 1, Kt.Matrix[0]), Kt.Matrix[1].multiplyToRef(Kt.Matrix[0], Kt.Matrix[0]), ft.TranslationToRef(0, 0, Gt, Kt.Matrix[1]), Kt.Matrix[0].multiplyToRef(Kt.Matrix[1], Kt.Matrix[0]), ft.OrthoOffCenterLHToRef(tt, pt, ht, Lt, Rt, At, et, kt), Kt.Matrix[0].multiplyToRef(et, et), et
      }
      static OrthoOffCenterRH(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = new ft;
        return ft.OrthoOffCenterRHToRef(tt, pt, ht, Lt, Rt, At, Ut, bt), Ut
      }
      static OrthoOffCenterRHToRef(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        return ft.OrthoOffCenterLHToRef(tt, pt, ht, Lt, Rt, At, bt, Ut), bt._m[10] *= -1, bt
      }
      static ObliqueOffCenterRHToRef(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
        const mt = bt * Math.cos(Ut),
          Tt = bt * Math.sin(Ut);
        return ft.TranslationToRef(0, 0, Gt, Kt.Matrix[1]), ft.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, mt, Tt, 1, 0, 0, 0, 0, 1, Kt.Matrix[0]), Kt.Matrix[1].multiplyToRef(Kt.Matrix[0], Kt.Matrix[0]), ft.TranslationToRef(0, 0, -Gt, Kt.Matrix[1]), Kt.Matrix[0].multiplyToRef(Kt.Matrix[1], Kt.Matrix[0]), ft.OrthoOffCenterRHToRef(tt, pt, ht, Lt, Rt, At, et, kt), Kt.Matrix[0].multiplyToRef(et, et), et
      }
      static PerspectiveLH(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const bt = new ft,
          Ut = 2 * ht / tt,
          Gt = 2 * ht / pt,
          et = (Lt + ht) / (Lt - ht),
          kt = -2 * Lt * ht / (Lt - ht),
          mt = Math.tan(At);
        return ft.FromValuesToRef(Ut, 0, 0, 0, 0, Gt, 0, mt, 0, 0, et, 1, 0, 0, kt, 0, bt), Rt && bt.multiplyToRef(qt, bt), bt._updateIdentityStatus(!1), bt
      }
      static PerspectiveFovLH(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Ut = new ft;
        return ft.PerspectiveFovLHToRef(tt, pt, ht, Lt, Ut, !0, Rt, At, bt), Ut
      }
      static PerspectiveFovLHToRef(tt, pt, ht, Lt, Rt) {
        let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const et = ht,
          kt = Lt,
          mt = 1 / Math.tan(.5 * tt),
          Tt = At ? mt / pt : mt,
          Ot = At ? mt : mt * pt,
          rt = Gt && 0 === et ? -1 : 0 !== kt ? (kt + et) / (kt - et) : 1,
          Kt = Gt && 0 === et ? 2 * kt : 0 !== kt ? -2 * kt * et / (kt - et) : -2 * et,
          it = Math.tan(Ut);
        return ft.FromValuesToRef(Tt, 0, 0, 0, 0, Ot, 0, it, 0, 0, rt, 1, 0, 0, Kt, 0, Rt), bt && Rt.multiplyToRef(qt, Rt), Rt._updateIdentityStatus(!1), Rt
      }
      static PerspectiveFovReverseLHToRef(tt, pt, ht, Lt, Rt) {
        let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Gt = 1 / Math.tan(.5 * tt),
          et = At ? Gt / pt : Gt,
          kt = At ? Gt : Gt * pt,
          mt = Math.tan(Ut);
        return ft.FromValuesToRef(et, 0, 0, 0, 0, kt, 0, mt, 0, 0, -ht, 1, 0, 0, 1, 0, Rt), bt && Rt.multiplyToRef(qt, Rt), Rt._updateIdentityStatus(!1), Rt
      }
      static PerspectiveFovRH(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Ut = new ft;
        return ft.PerspectiveFovRHToRef(tt, pt, ht, Lt, Ut, !0, Rt, At, bt), Ut
      }
      static PerspectiveFovRHToRef(tt, pt, ht, Lt, Rt) {
        let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const et = ht,
          kt = Lt,
          mt = 1 / Math.tan(.5 * tt),
          Tt = At ? mt / pt : mt,
          Ot = At ? mt : mt * pt,
          rt = Gt && 0 === et ? 1 : 0 !== kt ? -(kt + et) / (kt - et) : -1,
          Kt = Gt && 0 === et ? 2 * kt : 0 !== kt ? -2 * kt * et / (kt - et) : -2 * et,
          it = Math.tan(Ut);
        return ft.FromValuesToRef(Tt, 0, 0, 0, 0, Ot, 0, it, 0, 0, rt, -1, 0, 0, Kt, 0, Rt), bt && Rt.multiplyToRef(qt, Rt), Rt._updateIdentityStatus(!1), Rt
      }
      static PerspectiveFovReverseRHToRef(tt, pt, ht, Lt, Rt) {
        let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bt = arguments.length > 6 ? arguments[6] : void 0,
          Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Gt = 1 / Math.tan(.5 * tt),
          et = At ? Gt / pt : Gt,
          kt = At ? Gt : Gt * pt,
          mt = Math.tan(Ut);
        return ft.FromValuesToRef(et, 0, 0, 0, 0, kt, 0, mt, 0, 0, -ht, -1, 0, 0, -1, 0, Rt), bt && Rt.multiplyToRef(qt, Rt), Rt._updateIdentityStatus(!1), Rt
      }
      static GetFinalMatrix(tt, pt, ht, Lt, Rt, At) {
        const bt = tt.width,
          Ut = tt.height,
          Gt = tt.x,
          et = tt.y,
          kt = ft.FromValues(bt / 2, 0, 0, 0, 0, -Ut / 2, 0, 0, 0, 0, At - Rt, 0, Gt + bt / 2, Ut / 2 + et, Rt, 1),
          mt = new ft;
        return pt.multiplyToRef(ht, mt), mt.multiplyToRef(Lt, mt), mt.multiplyToRef(kt, mt)
      }
      static GetAsMatrix2x2(tt) {
        const pt = tt.m,
          ht = [pt[0], pt[1], pt[4], pt[5]];
        return At.d.MatrixUse64Bits ? ht : new Float32Array(ht)
      }
      static GetAsMatrix3x3(tt) {
        const pt = tt.m,
          ht = [pt[0], pt[1], pt[2], pt[4], pt[5], pt[6], pt[8], pt[9], pt[10]];
        return At.d.MatrixUse64Bits ? ht : new Float32Array(ht)
      }
      static Transpose(tt) {
        const pt = new ft;
        return ft.TransposeToRef(tt, pt), pt
      }
      static TransposeToRef(tt, pt) {
        const ht = tt.m,
          Lt = ht[0],
          Rt = ht[4],
          At = ht[8],
          bt = ht[12],
          Ut = ht[1],
          Gt = ht[5],
          et = ht[9],
          kt = ht[13],
          mt = ht[2],
          Tt = ht[6],
          Ot = ht[10],
          rt = ht[14],
          ft = ht[3],
          Kt = ht[7],
          it = ht[11],
          qt = ht[15],
          ot = pt._m;
        return ot[0] = Lt, ot[1] = Rt, ot[2] = At, ot[3] = bt, ot[4] = Ut, ot[5] = Gt, ot[6] = et, ot[7] = kt, ot[8] = mt, ot[9] = Tt, ot[10] = Ot, ot[11] = rt, ot[12] = ft, ot[13] = Kt, ot[14] = it, ot[15] = qt, pt.markAsUpdated(), pt._updateIdentityStatus(tt._isIdentity, tt._isIdentityDirty), pt
      }
      static Reflection(tt) {
        const pt = new ft;
        return ft.ReflectionToRef(tt, pt), pt
      }
      static ReflectionToRef(tt, pt) {
        tt.normalize();
        const ht = tt.normal.x,
          Lt = tt.normal.y,
          Rt = tt.normal.z,
          At = -2 * ht,
          bt = -2 * Lt,
          Ut = -2 * Rt;
        return ft.FromValuesToRef(At * ht + 1, bt * ht, Ut * ht, 0, At * Lt, bt * Lt + 1, Ut * Lt, 0, At * Rt, bt * Rt, Ut * Rt + 1, 0, At * tt.d, bt * tt.d, Ut * tt.d, 1, pt), pt
      }
      static FromXYZAxesToRef(tt, pt, ht, Lt) {
        return ft.FromValuesToRef(tt._x, tt._y, tt._z, 0, pt._x, pt._y, pt._z, 0, ht._x, ht._y, ht._z, 0, 0, 0, 0, 1, Lt), Lt
      }
      static FromQuaternionToRef(tt, pt) {
        const ht = tt._x * tt._x,
          Lt = tt._y * tt._y,
          Rt = tt._z * tt._z,
          At = tt._x * tt._y,
          bt = tt._z * tt._w,
          Ut = tt._z * tt._x,
          Gt = tt._y * tt._w,
          et = tt._y * tt._z,
          kt = tt._x * tt._w;
        return pt._m[0] = 1 - 2 * (Lt + Rt), pt._m[1] = 2 * (At + bt), pt._m[2] = 2 * (Ut - Gt), pt._m[3] = 0, pt._m[4] = 2 * (At - bt), pt._m[5] = 1 - 2 * (Rt + ht), pt._m[6] = 2 * (et + kt), pt._m[7] = 0, pt._m[8] = 2 * (Ut + Gt), pt._m[9] = 2 * (et - kt), pt._m[10] = 1 - 2 * (Lt + ht), pt._m[11] = 0, pt._m[12] = 0, pt._m[13] = 0, pt._m[14] = 0, pt._m[15] = 1, pt.markAsUpdated(), pt
      }
    }
    ft._IdentityReadOnly = ft.Identity();
    class Kt {}
    Kt.ar = (0, Rt.f)(11, Tt.Zero), Kt.Matrix = (0, Rt.f)(2, ft.Identity), Kt.Quaternion = (0, Rt.f)(3, rt.Zero);
    class it {}
    it.Vector2 = (0, Rt.f)(3, mt.Zero), it.ar = (0, Rt.f)(13, Tt.Zero), it.Vector4 = (0, Rt.f)(3, Ot.Zero), it.Quaternion = (0, Rt.f)(3, rt.Zero), it.Matrix = (0, Rt.f)(8, ft.Identity);
    const qt = ft.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let ot = !1;

    function It() {
      ot || (ot = !0, Object.defineProperties(mt.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Tt.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ot.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(rt.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ft.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, et.e)("BABYLON.Vector2", mt), (0, et.e)("BABYLON.Vector3", Tt), (0, et.e)("BABYLON.Vector4", Ot), (0, et.e)("BABYLON.Matrix", ft))
    }
  },
  41258: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    const Lt = "undefined" !== typeof WeakRef;
    class Rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(tt, pt, ht, Lt)
      }
      initialize(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = tt, this.skipNextObservers = pt, this.target = ht, this.currentTarget = Lt, this
      }
    }
    class At {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = tt, this.mask = pt, this.scope = ht, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(tt)
      }
    }
    class bt {
      static FromPromise(tt, pt) {
        const ht = new bt;
        return tt.then((tt => {
          ht.notifyObservers(tt)
        })).catch((tt => {
          if (!pt) throw tt;
          pt.notifyObservers(tt)
        })), ht
      }
      get observers() {
        return this._observers
      }
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = pt, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Rt(0), tt && (this._onObserverAdded = tt)
      }
      add(tt) {
        let pt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ht = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!tt) return null;
        const Rt = new At(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Rt.unregisterOnNextCall = ht, pt ? this._observers.unshift(Rt) : this._observers.push(Rt), this._onObserverAdded && this._onObserverAdded(Rt), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Rt, this._lastNotifiedValue);
        const bt = Lt ? new WeakRef(this) : {
          deref: () => this
        };
        return Rt._remove = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const pt = bt.deref();
          pt && (tt ? pt.remove(Rt) : pt._remove(Rt))
        }, Rt
      }
      addOnce(tt) {
        return this.add(tt, void 0, void 0, void 0, !0)
      }
      remove(tt) {
        if (!tt) return !1;
        tt._remove = null;
        return -1 !== this._observers.indexOf(tt) && (this._deferUnregister(tt), !0)
      }
      removeCallback(tt, pt) {
        for (let ht = 0; ht < this._observers.length; ht++) {
          const Lt = this._observers[ht];
          if (!Lt._willBeUnregistered && (Lt.callback === tt && (!pt || pt === Lt.scope))) return this._deferUnregister(Lt), !0
        }
        return !1
      }
      _deferUnregister(tt) {
        tt._willBeUnregistered || (this._numObserversMarkedAsDeleted++, tt.unregisterOnNextCall = !1, tt._willBeUnregistered = !0, setTimeout((() => {
          this._remove(tt)
        }), 0))
      }
      _remove(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tt) return !1;
        const ht = this._observers.indexOf(tt);
        return -1 !== ht && (pt && this._numObserversMarkedAsDeleted--, this._observers.splice(ht, 1), !0)
      }
      makeObserverTopPriority(tt) {
        this._remove(tt, !1), this._observers.unshift(tt)
      }
      makeObserverBottomPriority(tt) {
        this._remove(tt, !1), this._observers.push(tt)
      }
      notifyObservers(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = tt), !this._observers.length) return !0;
        const At = this._eventState;
        At.mask = pt, At.target = ht, At.currentTarget = Lt, At.skipNextObservers = !1, At.lastReturnValue = tt, At.userInfo = Rt;
        for (const bt of this._observers)
          if (!bt._willBeUnregistered && (bt.mask & pt && (bt.unregisterOnNextCall && this._deferUnregister(bt), bt.scope ? At.lastReturnValue = bt.callback.apply(bt.scope, [tt, At]) : At.lastReturnValue = bt.callback(tt, At)), At.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = pt), tt._willBeUnregistered) return;
        const Lt = this._eventState;
        Lt.mask = ht, Lt.skipNextObservers = !1, tt.unregisterOnNextCall && this._deferUnregister(tt), tt.callback(pt, Lt)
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
        const tt = new bt;
        return tt._observers = this._observers.slice(0), tt
      }
      hasSpecificMask() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const pt of this._observers)
          if (pt.mask & tt || pt.mask === tt) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);