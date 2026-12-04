export const id = 290;
export const ids = [290];
export const modules = {
  40091: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(40093);
    class as {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    as.Instances = [], as.OnEnginesDisposedObservable = new Ps.d, as._LastCreatedScene = null, as.UseFallbackTexture = !0, as.FallbackTexture = ""
  },
  40086: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    class Ps {
      static SetMatrixPrecision(ss) {
        if (Ps.MatrixTrackPrecisionChange = !1, ss && !Ps.MatrixUse64Bits && Ps.MatrixTrackedMatrices)
          for (let Ms = 0; Ms < Ps.MatrixTrackedMatrices.length; ++Ms) {
            const ss = Ps.MatrixTrackedMatrices[Ms],
              qs = ss._m;
            ss._m = new Array(16);
            for (let Ms = 0; Ms < 16; ++Ms) ss._m[Ms] = qs[Ms]
          }
        Ps.MatrixUse64Bits = ss, Ps.MatrixCurrentType = Ps.MatrixUse64Bits ? Array : Float32Array, Ps.MatrixTrackedMatrices = null
      }
    }
    Ps.MatrixUse64Bits = !1, Ps.MatrixTrackPrecisionChange = !0, Ps.MatrixCurrentType = Float32Array, Ps.MatrixTrackedMatrices = []
  },
  40110: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      f: () => Fs,
      i: () => vs,
      m: () => Ps,
      o: () => Ys,
      q: () => bs
    });
    class Ps {}

    function as(ss) {
      ss.updateFlag = Ps._UpdateFlagSeed++
    }

    function Ys(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const as = ss.mbs(),
        Ys = Ms.mbs(),
        bs = as[0],
        gs = as[1],
        vs = as[2],
        Fs = as[3],
        zs = as[4],
        Xs = as[5],
        ds = as[6],
        os = as[7],
        Bs = as[8],
        Os = as[9],
        is = as[10],
        Ds = as[11],
        ts = as[12],
        Gs = as[13],
        Zs = as[14],
        Us = as[15],
        Qs = Ys[0],
        Ws = Ys[1],
        Es = Ys[2],
        cs = Ys[3],
        Ss = Ys[4],
        ps = Ys[5],
        Hs = Ys[6],
        Ks = Ys[7],
        ns = Ys[8],
        Is = Ys[9],
        ks = Ys[10],
        xs = Ys[11],
        Ls = Ys[12],
        Ts = Ys[13],
        ls = Ys[14],
        As = Ys[15];
      qs[Ps] = bs * Qs + gs * Ss + vs * ns + Fs * Ls, qs[Ps + 1] = bs * Ws + gs * ps + vs * Is + Fs * Ts, qs[Ps + 2] = bs * Es + gs * Hs + vs * ks + Fs * ls, qs[Ps + 3] = bs * cs + gs * Ks + vs * xs + Fs * As, qs[Ps + 4] = zs * Qs + Xs * Ss + ds * ns + os * Ls, qs[Ps + 5] = zs * Ws + Xs * ps + ds * Is + os * Ts, qs[Ps + 6] = zs * Es + Xs * Hs + ds * ks + os * ls, qs[Ps + 7] = zs * cs + Xs * Ks + ds * xs + os * As, qs[Ps + 8] = Bs * Qs + Os * Ss + is * ns + Ds * Ls, qs[Ps + 9] = Bs * Ws + Os * ps + is * Is + Ds * Ts, qs[Ps + 10] = Bs * Es + Os * Hs + is * ks + Ds * ls, qs[Ps + 11] = Bs * cs + Os * Ks + is * xs + Ds * As, qs[Ps + 12] = ts * Qs + Gs * Ss + Zs * ns + Us * Ls, qs[Ps + 13] = ts * Ws + Gs * ps + Zs * Is + Us * Ts, qs[Ps + 14] = ts * Es + Gs * Hs + Zs * ks + Us * ls, qs[Ps + 15] = ts * cs + Gs * Ks + Zs * xs + Us * As
    }

    function bs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Ys(ss, Ms, qs.mbs(), Ps), as(qs)
    }

    function gs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Ps = ss.mbs();
      Ms[qs] = Ps[0], Ms[qs + 1] = Ps[1], Ms[qs + 2] = Ps[2], Ms[qs + 3] = Ps[3], Ms[qs + 4] = Ps[4], Ms[qs + 5] = Ps[5], Ms[qs + 6] = Ps[6], Ms[qs + 7] = Ps[7], Ms[qs + 8] = Ps[8], Ms[qs + 9] = Ps[9], Ms[qs + 10] = Ps[10], Ms[qs + 11] = Ps[11], Ms[qs + 12] = Ps[12], Ms[qs + 13] = Ps[13], Ms[qs + 14] = Ps[14], Ms[qs + 15] = Ps[15]
    }

    function vs(ss, Ms) {
      const qs = Fs(ss, Ms.mbs());
      return qs && as(Ms), qs
    }

    function Fs(ss, Ms) {
      const qs = ss.mbs(),
        Ps = qs[0],
        as = qs[1],
        Ys = qs[2],
        bs = qs[3],
        gs = qs[4],
        vs = qs[5],
        Fs = qs[6],
        zs = qs[7],
        Xs = qs[8],
        ds = qs[9],
        os = qs[10],
        Bs = qs[11],
        Os = qs[12],
        is = qs[13],
        Ds = qs[14],
        ts = qs[15],
        Gs = os * ts - Ds * Bs,
        Zs = ds * ts - is * Bs,
        Us = ds * Ds - is * os,
        Qs = Xs * ts - Os * Bs,
        Ws = Xs * Ds - os * Os,
        Es = Xs * is - Os * ds,
        cs = +(vs * Gs - Fs * Zs + zs * Us),
        Ss = -(gs * Gs - Fs * Qs + zs * Ws),
        ps = +(gs * Zs - vs * Qs + zs * Es),
        Hs = -(gs * Us - vs * Ws + Fs * Es),
        Ks = Ps * cs + as * Ss + Ys * ps + bs * Hs;
      if (0 === Ks) return !1;
      const ns = 1 / Ks,
        Is = Fs * ts - Ds * zs,
        ks = vs * ts - is * zs,
        xs = vs * Ds - is * Fs,
        Ls = gs * ts - Os * zs,
        Ts = gs * Ds - Os * Fs,
        ls = gs * is - Os * vs,
        As = Fs * Bs - os * zs,
        fs = vs * Bs - ds * zs,
        Rs = vs * os - ds * Fs,
        ys = gs * Bs - Xs * zs,
        Cs = gs * os - Xs * Fs,
        es = gs * ds - Xs * vs,
        hs = -(as * Gs - Ys * Zs + bs * Us),
        Ns = +(Ps * Gs - Ys * Qs + bs * Ws),
        us = -(Ps * Zs - as * Qs + bs * Es),
        Vs = +(Ps * Us - as * Ws + Ys * Es),
        ws = +(as * Is - Ys * ks + bs * xs),
        rs = -(Ps * Is - Ys * Ls + bs * Ts),
        ms = +(Ps * ks - as * Ls + bs * ls),
        sM = -(Ps * xs - as * Ts + Ys * ls),
        MM = -(as * As - Ys * fs + bs * Rs),
        qM = +(Ps * As - Ys * ys + bs * Cs),
        PM = -(Ps * fs - as * ys + bs * es),
        aM = +(Ps * Rs - as * Cs + Ys * es);
      return Ms[0] = cs * ns, Ms[1] = hs * ns, Ms[2] = ws * ns, Ms[3] = MM * ns, Ms[4] = Ss * ns, Ms[5] = Ns * ns, Ms[6] = rs * ns, Ms[7] = qM * ns, Ms[8] = ps * ns, Ms[9] = us * ns, Ms[10] = ms * ns, Ms[11] = PM * ns, Ms[12] = Hs * ns, Ms[13] = Vs * ns, Ms[14] = sM * ns, Ms[15] = aM * ns, !0
    }
    Ps._UpdateFlagSeed = 0
  },
  40067: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Os,
      f: () => Bs,
      g: () => Zs,
      i: () => Ds,
      k: () => Xs,
      l: () => ds,
      o: () => os
    });
    var Ps = qs(40076),
      as = qs(40078),
      Ys = qs(40086),
      bs = qs(40091),
      gs = qs(40101),
      vs = qs(40110),
      Fs = qs(40115);
    const zs = ss => parseInt(ss.toString().replace(/\W/g, ""));
    class Xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = ss, this.y = Ms
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let ss = zs(this.x);
        return ss = 397 * ss ^ zs(this.y), ss
      }
      toArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Ms] = this.x, ss[Ms + 1] = this.y, this
      }
      Nz(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Xs.FromArrayToRef(ss, Ms, this), this
      }
      mbs() {
        return [this.x, this.y]
      }
      uL(ss) {
        return this.x = ss.x, this.y = ss.y, this
      }
      BPs(ss, Ms) {
        return this.x = ss, this.y = Ms, this
      }
      set(ss, Ms) {
        return this.BPs(ss, Ms)
      }
      lqs(ss) {
        return this.BPs(ss, ss)
      }
      add(ss) {
        return new Xs(this.x + ss.x, this.y + ss.y)
      }
      addToRef(ss, Ms) {
        return Ms.x = this.x + ss.x, Ms.y = this.y + ss.y, Ms
      }
      addInPlace(ss) {
        return this.x += ss.x, this.y += ss.y, this
      }
      addInPlaceFromFloats(ss, Ms) {
        return this.x += ss, this.y += Ms, this
      }
      addVector3(ss) {
        return new Xs(this.x + ss.x, this.y + ss.y)
      }
      subtract(ss) {
        return new Xs(this.x - ss.x, this.y - ss.y)
      }
      subtractToRef(ss, Ms) {
        return Ms.x = this.x - ss.x, Ms.y = this.y - ss.y, Ms
      }
      Mzs(ss) {
        return this.x -= ss.x, this.y -= ss.y, this
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this
      }
      multiply(ss) {
        return new Xs(this.x * ss.x, this.y * ss.y)
      }
      multiplyToRef(ss, Ms) {
        return Ms.x = this.x * ss.x, Ms.y = this.y * ss.y, Ms
      }
      multiplyByFloats(ss, Ms) {
        return new Xs(this.x * ss, this.y * Ms)
      }
      divide(ss) {
        return new Xs(this.x / ss.x, this.y / ss.y)
      }
      divideToRef(ss, Ms) {
        return Ms.x = this.x / ss.x, Ms.y = this.y / ss.y, Ms
      }
      divideInPlace(ss) {
        return this.x = this.x / ss.x, this.y = this.y / ss.y, this
      }
      minimizeInPlace(ss) {
        return this.minimizeInPlaceFromFloats(ss.x, ss.y)
      }
      maximizeInPlace(ss) {
        return this.maximizeInPlaceFromFloats(ss.x, ss.y)
      }
      minimizeInPlaceFromFloats(ss, Ms) {
        return this.x = Math.min(ss, this.x), this.y = Math.min(Ms, this.y), this
      }
      maximizeInPlaceFromFloats(ss, Ms) {
        return this.x = Math.max(ss, this.x), this.y = Math.max(Ms, this.y), this
      }
      subtractFromFloats(ss, Ms) {
        return new Xs(this.x - ss, this.y - Ms)
      }
      subtractFromFloatsToRef(ss, Ms, qs) {
        return qs.x = this.x - ss, qs.y = this.y - Ms, qs
      }
      zJ() {
        return new Xs(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(ss) {
        return ss.x = -this.x, ss.y = -this.y, ss
      }
      scaleInPlace(ss) {
        return this.x *= ss, this.y *= ss, this
      }
      scale(ss) {
        return new Xs(this.x * ss, this.y * ss)
      }
      scaleToRef(ss, Ms) {
        return Ms.x = this.x * ss, Ms.y = this.y * ss, Ms
      }
      scaleAndAddToRef(ss, Ms) {
        return Ms.x += this.x * ss, Ms.y += this.y * ss, Ms
      }
      equals(ss) {
        return ss && this.x === ss.x && this.y === ss.y
      }
      equalsWithEpsilon(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.c;
        return ss && (0, gs.WithinEpsilon)(this.x, ss.x, Ms) && (0, gs.WithinEpsilon)(this.y, ss.y, Ms)
      }
      Izs(ss, Ms) {
        return this.x === ss && this.y === Ms
      }
      floor() {
        return new Xs(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this.x), ss.y = Math.floor(this.y), ss
      }
      fract() {
        return new Xs(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(ss) {
        return ss.x = this.x - Math.floor(this.x), ss.y = this.y - Math.floor(this.y), ss
      }
      rotate(ss) {
        return this.rotateToRef(ss, new Xs)
      }
      rotateToRef(ss, Ms) {
        const qs = Math.cos(ss),
          Ps = Math.sin(ss);
        return Ms.x = qs * this.x - Ps * this.y, Ms.y = Ps * this.x + qs * this.y, Ms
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
      normalizeFromLength(ss) {
        return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
      }
      normalizeToNew() {
        const ss = new Xs;
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const Ms = this.length();
        return 0 === Ms || 1 === Ms ? (ss.x = this.x, ss.y = this.y, ss) : this.scaleToRef(1 / Ms, ss)
      }
      clone() {
        return new Xs(this.x, this.y)
      }
      dot(ss) {
        return this.x * ss.x + this.y * ss.y
      }
      static Zero() {
        return new Xs(0, 0)
      }
      static One() {
        return new Xs(1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Xs((0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).BPs((0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms))
      }
      static get ZeroReadOnly() {
        return Xs._ZeroReadOnly
      }
      static FromArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Xs(ss[Ms], ss[Ms + 1])
      }
      static FromArrayToRef(ss, Ms, qs) {
        return qs.x = ss[Ms], qs.y = ss[Ms + 1], qs
      }
      static FromFloatsToRef(ss, Ms, qs) {
        return qs.BPs(ss, Ms), qs
      }
      static CatmullRom(ss, Ms, qs, Ps, as) {
        const Ys = as * as,
          bs = as * Ys,
          gs = .5 * (2 * Ms.x + (-ss.x + qs.x) * as + (2 * ss.x - 5 * Ms.x + 4 * qs.x - Ps.x) * Ys + (-ss.x + 3 * Ms.x - 3 * qs.x + Ps.x) * bs),
          vs = .5 * (2 * Ms.y + (-ss.y + qs.y) * as + (2 * ss.y - 5 * Ms.y + 4 * qs.y - Ps.y) * Ys + (-ss.y + 3 * Ms.y - 3 * qs.y + Ps.y) * bs);
        return new Xs(gs, vs)
      }
      static ClampToRef(ss, Ms, qs, Ps) {
        return Ps.x = (0, gs.Clamp)(ss.x, Ms.x, qs.x), Ps.y = (0, gs.Clamp)(ss.y, Ms.y, qs.y), Ps
      }
      static Clamp(ss, Ms, qs) {
        const Ps = (0, gs.Clamp)(ss.x, Ms.x, qs.x),
          as = (0, gs.Clamp)(ss.y, Ms.y, qs.y);
        return new Xs(Ps, as)
      }
      static Hermite(ss, Ms, qs, Ps, as) {
        const Ys = as * as,
          bs = as * Ys,
          gs = 2 * bs - 3 * Ys + 1,
          vs = -2 * bs + 3 * Ys,
          Fs = bs - 2 * Ys + as,
          zs = bs - Ys,
          ds = ss.x * gs + qs.x * vs + Ms.x * Fs + Ps.x * zs,
          os = ss.y * gs + qs.y * vs + Ms.y * Fs + Ps.y * zs;
        return new Xs(ds, os)
      }
      static Hermite1stDerivative(ss, Ms, qs, Ps, as) {
        return this.Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, new Xs)
      }
      static Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys) {
        const bs = as * as;
        return Ys.x = 6 * (bs - as) * ss.x + (3 * bs - 4 * as + 1) * Ms.x + 6 * (-bs + as) * qs.x + (3 * bs - 2 * as) * Ps.x, Ys.y = 6 * (bs - as) * ss.y + (3 * bs - 4 * as + 1) * Ms.y + 6 * (-bs + as) * qs.y + (3 * bs - 2 * as) * Ps.y, Ys
      }
      static Lerp(ss, Ms, qs) {
        return Xs.LerpToRef(ss, Ms, qs, new Xs)
      }
      static LerpToRef(ss, Ms, qs, Ps) {
        return Ps.x = ss.x + (Ms.x - ss.x) * qs, Ps.y = ss.y + (Ms.y - ss.y) * qs, Ps
      }
      static Dot(ss, Ms) {
        return ss.x * Ms.x + ss.y * Ms.y
      }
      static Normalize(ss) {
        return Xs.NormalizeToRef(ss, new Xs)
      }
      static NormalizeToRef(ss, Ms) {
        return ss.normalizeToRef(Ms), Ms
      }
      static Minimize(ss, Ms) {
        const qs = ss.x < Ms.x ? ss.x : Ms.x,
          Ps = ss.y < Ms.y ? ss.y : Ms.y;
        return new Xs(qs, Ps)
      }
      static Maximize(ss, Ms) {
        const qs = ss.x > Ms.x ? ss.x : Ms.x,
          Ps = ss.y > Ms.y ? ss.y : Ms.y;
        return new Xs(qs, Ps)
      }
      static Transform(ss, Ms) {
        return Xs.TransformToRef(ss, Ms, new Xs)
      }
      static TransformToRef(ss, Ms, qs) {
        const Ps = Ms.m,
          as = ss.x * Ps[0] + ss.y * Ps[4] + Ps[12],
          Ys = ss.x * Ps[1] + ss.y * Ps[5] + Ps[13];
        return qs.x = as, qs.y = Ys, qs
      }
      static PointInTriangle(ss, Ms, qs, Ps) {
        const as = .5 * (-qs.y * Ps.x + Ms.y * (-qs.x + Ps.x) + Ms.x * (qs.y - Ps.y) + qs.x * Ps.y),
          Ys = as < 0 ? -1 : 1,
          bs = (Ms.y * Ps.x - Ms.x * Ps.y + (Ps.y - Ms.y) * ss.x + (Ms.x - Ps.x) * ss.y) * Ys,
          gs = (Ms.x * qs.y - Ms.y * qs.x + (Ms.y - qs.y) * ss.x + (qs.x - Ms.x) * ss.y) * Ys;
        return bs > 0 && gs > 0 && bs + gs < 2 * as * Ys
      }
      static Distance(ss, Ms) {
        return Math.sqrt(Xs.DistanceSquared(ss, Ms))
      }
      static DistanceSquared(ss, Ms) {
        const qs = ss.x - Ms.x,
          Ps = ss.y - Ms.y;
        return qs * qs + Ps * Ps
      }
      static Center(ss, Ms) {
        return Xs.CenterToRef(ss, Ms, new Xs)
      }
      static CenterToRef(ss, Ms, qs) {
        return qs.BPs((ss.x + Ms.x) / 2, (ss.y + Ms.y) / 2)
      }
      static DistanceOfPointFromSegment(ss, Ms, qs) {
        const Ps = Xs.DistanceSquared(Ms, qs);
        if (0 === Ps) return Xs.Distance(ss, Ms);
        const as = qs.subtract(Ms),
          Ys = Math.max(0, Math.min(1, Xs.Dot(ss.subtract(Ms), as) / Ps)),
          bs = Ms.add(as.multiplyByFloats(Ys, Ys));
        return Xs.Distance(ss, bs)
      }
    }
    Xs._V8PerformanceHack = new Xs(.5, .5), Xs._ZeroReadOnly = Xs.Zero();
    class ds {
      get x() {
        return this._x
      }
      set x(ss) {
        this._x = ss, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(ss) {
        this._y = ss, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(ss) {
        this._z = ss, this._isDirty = !0
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = ss, this._y = Ms, this._z = qs
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "uB"
      }
      getHashCode() {
        let ss = zs(this._x);
        return ss = 397 * ss ^ zs(this._y), ss = 397 * ss ^ zs(this._z), ss
      }
      mbs() {
        return [this._x, this._y, this._z]
      }
      toArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Ms] = this._x, ss[Ms + 1] = this._y, ss[Ms + 2] = this._z, this
      }
      Nz(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ds.FromArrayToRef(ss, Ms, this), this
      }
      toQuaternion() {
        return Bs.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(ss, Ms, qs) {
        return this._x += ss, this._y += Ms, this._z += qs, this._isDirty = !0, this
      }
      add(ss) {
        return new ds(this._x + ss._x, this._y + ss._y, this._z + ss._z)
      }
      addToRef(ss, Ms) {
        return Ms._x = this._x + ss._x, Ms._y = this._y + ss._y, Ms._z = this._z + ss._z, Ms._isDirty = !0, Ms
      }
      Mzs(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._isDirty = !0, this
      }
      subtract(ss) {
        return new ds(this._x - ss._x, this._y - ss._y, this._z - ss._z)
      }
      subtractToRef(ss, Ms) {
        return this.subtractFromFloatsToRef(ss._x, ss._y, ss._z, Ms)
      }
      subtractFromFloats(ss, Ms, qs) {
        return new ds(this._x - ss, this._y - Ms, this._z - qs)
      }
      subtractFromFloatsToRef(ss, Ms, qs, Ps) {
        return Ps._x = this._x - ss, Ps._y = this._y - Ms, Ps._z = this._z - qs, Ps._isDirty = !0, Ps
      }
      zJ() {
        return new ds(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(ss) {
        return ss._x = -1 * this._x, ss._y = -1 * this._y, ss._z = -1 * this._z, ss._isDirty = !0, ss
      }
      scaleInPlace(ss) {
        return this._x *= ss, this._y *= ss, this._z *= ss, this._isDirty = !0, this
      }
      scale(ss) {
        return new ds(this._x * ss, this._y * ss, this._z * ss)
      }
      scaleToRef(ss, Ms) {
        return Ms._x = this._x * ss, Ms._y = this._y * ss, Ms._z = this._z * ss, Ms._isDirty = !0, Ms
      }
      getNormalToRef(ss) {
        const Ms = this.length();
        let qs = Math.acos(this._y / Ms);
        const Ps = Math.atan2(this._z, this._x);
        qs > Math.PI / 2 ? qs -= Math.PI / 2 : qs += Math.PI / 2;
        const as = Ms * Math.sin(qs) * Math.cos(Ps),
          Ys = Ms * Math.cos(qs),
          bs = Ms * Math.sin(qs) * Math.sin(Ps);
        return ss.set(as, Ys, bs), ss
      }
      applyRotationQuaternionToRef(ss, Ms) {
        const qs = this._x,
          Ps = this._y,
          as = this._z,
          Ys = ss._x,
          bs = ss._y,
          gs = ss._z,
          vs = ss._w,
          Fs = 2 * (bs * as - gs * Ps),
          zs = 2 * (gs * qs - Ys * as),
          Xs = 2 * (Ys * Ps - bs * qs);
        return Ms._x = qs + vs * Fs + bs * Xs - gs * zs, Ms._y = Ps + vs * zs + gs * Fs - Ys * Xs, Ms._z = as + vs * Xs + Ys * zs - bs * Fs, Ms._isDirty = !0, Ms
      }
      applyRotationQuaternionInPlace(ss) {
        return this.applyRotationQuaternionToRef(ss, this)
      }
      applyRotationQuaternion(ss) {
        return this.applyRotationQuaternionToRef(ss, new ds)
      }
      scaleAndAddToRef(ss, Ms) {
        return Ms._x += this._x * ss, Ms._y += this._y * ss, Ms._z += this._z * ss, Ms._isDirty = !0, Ms
      }
      projectOnPlane(ss, Ms) {
        return this.projectOnPlaneToRef(ss, Ms, new ds)
      }
      projectOnPlaneToRef(ss, Ms, qs) {
        const Ps = ss.normal,
          as = ss.d,
          Ys = is.uB[0];
        this.subtractToRef(Ms, Ys), Ys.normalize();
        const bs = ds.Dot(Ys, Ps);
        if (Math.abs(bs) < 1e-10) qs.lqs(1 / 0);
        else {
          const ss = -(ds.Dot(Ms, Ps) + as) / bs,
            gs = Ys.scaleInPlace(ss);
          Ms.addToRef(gs, qs)
        }
        return qs
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z
      }
      equalsWithEpsilon(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.c;
        return ss && (0, gs.WithinEpsilon)(this._x, ss._x, Ms) && (0, gs.WithinEpsilon)(this._y, ss._y, Ms) && (0, gs.WithinEpsilon)(this._z, ss._z, Ms)
      }
      Izs(ss, Ms, qs) {
        return this._x === ss && this._y === Ms && this._z === qs
      }
      multiplyInPlace(ss) {
        return this._x *= ss._x, this._y *= ss._y, this._z *= ss._z, this._isDirty = !0, this
      }
      multiply(ss) {
        return this.multiplyByFloats(ss._x, ss._y, ss._z)
      }
      multiplyToRef(ss, Ms) {
        return Ms._x = this._x * ss._x, Ms._y = this._y * ss._y, Ms._z = this._z * ss._z, Ms._isDirty = !0, Ms
      }
      multiplyByFloats(ss, Ms, qs) {
        return new ds(this._x * ss, this._y * Ms, this._z * qs)
      }
      divide(ss) {
        return new ds(this._x / ss._x, this._y / ss._y, this._z / ss._z)
      }
      divideToRef(ss, Ms) {
        return Ms._x = this._x / ss._x, Ms._y = this._y / ss._y, Ms._z = this._z / ss._z, Ms._isDirty = !0, Ms
      }
      divideInPlace(ss) {
        return this._x = this._x / ss._x, this._y = this._y / ss._y, this._z = this._z / ss._z, this._isDirty = !0, this
      }
      minimizeInPlace(ss) {
        return this.minimizeInPlaceFromFloats(ss._x, ss._y, ss._z)
      }
      maximizeInPlace(ss) {
        return this.maximizeInPlaceFromFloats(ss._x, ss._y, ss._z)
      }
      minimizeInPlaceFromFloats(ss, Ms, qs) {
        return ss < this._x && (this.x = ss), Ms < this._y && (this.y = Ms), qs < this._z && (this.z = qs), this
      }
      maximizeInPlaceFromFloats(ss, Ms, qs) {
        return ss > this._x && (this.x = ss), Ms > this._y && (this.y = Ms), qs > this._z && (this.z = qs), this
      }
      isNonUniformWithinEpsilon(ss) {
        const Ms = Math.abs(this._x),
          qs = Math.abs(this._y);
        if (!(0, gs.WithinEpsilon)(Ms, qs, ss)) return !0;
        const Ps = Math.abs(this._z);
        return !(0, gs.WithinEpsilon)(Ms, Ps, ss) || !(0, gs.WithinEpsilon)(qs, Ps, ss)
      }
      get isNonUniform() {
        const ss = Math.abs(this._x);
        if (ss !== Math.abs(this._y)) return !0;
        return ss !== Math.abs(this._z)
      }
      floorToRef(ss) {
        return ss._x = Math.floor(this._x), ss._y = Math.floor(this._y), ss._z = Math.floor(this._z), ss._isDirty = !0, ss
      }
      floor() {
        return new ds(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(ss) {
        return ss._x = this._x - Math.floor(this._x), ss._y = this._y - Math.floor(this._y), ss._z = this._z - Math.floor(this._z), ss._isDirty = !0, ss
      }
      fract() {
        return new ds(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(ss) {
        if ("xyz" === (ss = ss.toLowerCase())) return this;
        const Ms = is.uB[0].uL(this);
        return this.x = Ms[ss[0]], this.y = Ms[ss[1]], this.z = Ms[ss[2]], this
      }
      rotateByQuaternionToRef(ss, Ms) {
        return ss.toRotationMatrix(is.Matrix[0]), ds.TransformCoordinatesToRef(this, is.Matrix[0], Ms), Ms
      }
      rotateByQuaternionAroundPointToRef(ss, Ms, qs) {
        return this.subtractToRef(Ms, is.uB[0]), is.uB[0].rotateByQuaternionToRef(ss, is.uB[0]), Ms.addToRef(is.uB[0], qs), qs
      }
      cross(ss) {
        return ds.CrossToRef(this, ss, new ds)
      }
      normalizeFromLength(ss) {
        return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
      }
      normalizeToNew() {
        return this.normalizeToRef(new ds)
      }
      normalizeToRef(ss) {
        const Ms = this.length();
        return 0 === Ms || 1 === Ms ? (ss._x = this._x, ss._y = this._y, ss._z = this._z, ss._isDirty = !0, ss) : this.scaleToRef(1 / Ms, ss)
      }
      clone() {
        return new ds(this._x, this._y, this._z)
      }
      uL(ss) {
        return this.BPs(ss._x, ss._y, ss._z)
      }
      BPs(ss, Ms, qs) {
        return this._x = ss, this._y = Ms, this._z = qs, this._isDirty = !0, this
      }
      set(ss, Ms, qs) {
        return this.BPs(ss, Ms, qs)
      }
      lqs(ss) {
        return this._x = this._y = this._z = ss, this._isDirty = !0, this
      }
      static GetClipFactor(ss, Ms, qs, Ps) {
        const as = ds.Dot(ss, qs);
        return (as - Ps) / (as - ds.Dot(Ms, qs))
      }
      static GetAngleBetweenVectors(ss, Ms, qs) {
        const Ps = ss.normalizeToRef(is.uB[1]),
          as = Ms.normalizeToRef(is.uB[2]);
        let Ys = ds.Dot(Ps, as);
        Ys = (0, gs.Clamp)(Ys, -1, 1);
        const bs = Math.acos(Ys),
          vs = is.uB[3];
        return ds.CrossToRef(Ps, as, vs), ds.Dot(vs, qs) > 0 ? isNaN(bs) ? 0 : bs : isNaN(bs) ? -Math.PI : -Math.acos(Ys)
      }
      static GetAngleBetweenVectorsOnPlane(ss, Ms, qs) {
        is.uB[0].uL(ss);
        const Ps = is.uB[0];
        is.uB[1].uL(Ms);
        const as = is.uB[1];
        is.uB[2].uL(qs);
        const Ys = is.uB[2],
          bs = is.uB[3],
          vs = is.uB[4];
        Ps.normalize(), as.normalize(), Ys.normalize(), ds.CrossToRef(Ys, Ps, bs), ds.CrossToRef(bs, Ys, vs);
        const Fs = Math.atan2(ds.Dot(as, bs), ds.Dot(as, vs));
        return (0, gs.NormalizeRadians)(Fs)
      }
      static PitchYawRollToMoveBetweenPointsToRef(ss, Ms, qs) {
        const Ps = Ds.uB[0];
        return Ms.subtractToRef(ss, Ps), qs._y = Math.atan2(Ps.x, Ps.z) || 0, qs._x = Math.atan2(Math.sqrt(Ps.x ** 2 + Ps.z ** 2), Ps.y) || 0, qs._z = 0, qs._isDirty = !0, qs
      }
      static PitchYawRollToMoveBetweenPoints(ss, Ms) {
        const qs = ds.Zero();
        return ds.PitchYawRollToMoveBetweenPointsToRef(ss, Ms, qs)
      }
      static SlerpToRef(ss, Ms, qs, as) {
        qs = (0, gs.Clamp)(qs, 0, 1);
        const Ys = is.uB[0],
          bs = is.uB[1];
        Ys.uL(ss);
        const vs = Ys.length();
        Ys.normalizeFromLength(vs), bs.uL(Ms);
        const Fs = bs.length();
        bs.normalizeFromLength(Fs);
        const zs = ds.Dot(Ys, bs);
        let Xs, os;
        if (zs < 1 - Ps.c) {
          const ss = Math.acos(zs),
            Ms = 1 / Math.sin(ss);
          Xs = Math.sin((1 - qs) * ss) * Ms, os = Math.sin(qs * ss) * Ms
        } else Xs = 1 - qs, os = qs;
        return Ys.scaleInPlace(Xs), bs.scaleInPlace(os), as.uL(Ys).addInPlace(bs), as.scaleInPlace((0, gs.Lerp)(vs, Fs, qs)), as
      }
      static SmoothToRef(ss, Ms, qs, Ps, as) {
        return ds.SlerpToRef(ss, Ms, 0 === Ps ? 1 : qs / Ps, as), as
      }
      static FromArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ds(ss[Ms], ss[Ms + 1], ss[Ms + 2])
      }
      static FromFloatArray(ss, Ms) {
        return ds.FromArray(ss, Ms)
      }
      static FromArrayToRef(ss, Ms, qs) {
        return qs._x = ss[Ms], qs._y = ss[Ms + 1], qs._z = ss[Ms + 2], qs._isDirty = !0, qs
      }
      static FromFloatArrayToRef(ss, Ms, qs) {
        return ds.FromArrayToRef(ss, Ms, qs)
      }
      static FromFloatsToRef(ss, Ms, qs, Ps) {
        return Ps.BPs(ss, Ms, qs), Ps
      }
      static Zero() {
        return new ds(0, 0, 0)
      }
      static One() {
        return new ds(1, 1, 1)
      }
      static Up() {
        return new ds(0, 1, 0)
      }
      static get UpReadOnly() {
        return ds._UpReadOnly
      }
      static get DownReadOnly() {
        return ds._DownReadOnly
      }
      static get RightReadOnly() {
        return ds._RightReadOnly
      }
      static get LeftReadOnly() {
        return ds._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return ds._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return ds._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return ds._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return ds._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return ds._ZeroReadOnly
      }
      static get OneReadOnly() {
        return ds._OneReadOnly
      }
      static Down() {
        return new ds(0, -1, 0)
      }
      static Forward() {
        return new ds(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new ds(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new ds(1, 0, 0)
      }
      static Left() {
        return new ds(-1, 0, 0)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ds((0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).BPs((0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms))
      }
      static TransformCoordinates(ss, Ms) {
        const qs = ds.Zero();
        return ds.TransformCoordinatesToRef(ss, Ms, qs), qs
      }
      static TransformCoordinatesToRef(ss, Ms, qs) {
        return ds.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, Ms, qs), qs
      }
      static TransformCoordinatesFromFloatsToRef(ss, Ms, qs, Ps, as) {
        const Ys = Ps.m,
          bs = ss * Ys[0] + Ms * Ys[4] + qs * Ys[8] + Ys[12],
          gs = ss * Ys[1] + Ms * Ys[5] + qs * Ys[9] + Ys[13],
          vs = ss * Ys[2] + Ms * Ys[6] + qs * Ys[10] + Ys[14],
          Fs = 1 / (ss * Ys[3] + Ms * Ys[7] + qs * Ys[11] + Ys[15]);
        return as._x = bs * Fs, as._y = gs * Fs, as._z = vs * Fs, as._isDirty = !0, as
      }
      static TransformNormal(ss, Ms) {
        const qs = ds.Zero();
        return ds.TransformNormalToRef(ss, Ms, qs), qs
      }
      static TransformNormalToRef(ss, Ms, qs) {
        return this.TransformNormalFromFloatsToRef(ss._x, ss._y, ss._z, Ms, qs), qs
      }
      static TransformNormalFromFloatsToRef(ss, Ms, qs, Ps, as) {
        const Ys = Ps.m;
        return as._x = ss * Ys[0] + Ms * Ys[4] + qs * Ys[8], as._y = ss * Ys[1] + Ms * Ys[5] + qs * Ys[9], as._z = ss * Ys[2] + Ms * Ys[6] + qs * Ys[10], as._isDirty = !0, as
      }
      static CatmullRom(ss, Ms, qs, Ps, as) {
        const Ys = as * as,
          bs = as * Ys,
          gs = .5 * (2 * Ms._x + (-ss._x + qs._x) * as + (2 * ss._x - 5 * Ms._x + 4 * qs._x - Ps._x) * Ys + (-ss._x + 3 * Ms._x - 3 * qs._x + Ps._x) * bs),
          vs = .5 * (2 * Ms._y + (-ss._y + qs._y) * as + (2 * ss._y - 5 * Ms._y + 4 * qs._y - Ps._y) * Ys + (-ss._y + 3 * Ms._y - 3 * qs._y + Ps._y) * bs),
          Fs = .5 * (2 * Ms._z + (-ss._z + qs._z) * as + (2 * ss._z - 5 * Ms._z + 4 * qs._z - Ps._z) * Ys + (-ss._z + 3 * Ms._z - 3 * qs._z + Ps._z) * bs);
        return new ds(gs, vs, Fs)
      }
      static Clamp(ss, Ms, qs) {
        const Ps = new ds;
        return ds.ClampToRef(ss, Ms, qs, Ps), Ps
      }
      static ClampToRef(ss, Ms, qs, Ps) {
        let as = ss._x;
        as = as > qs._x ? qs._x : as, as = as < Ms._x ? Ms._x : as;
        let Ys = ss._y;
        Ys = Ys > qs._y ? qs._y : Ys, Ys = Ys < Ms._y ? Ms._y : Ys;
        let bs = ss._z;
        return bs = bs > qs._z ? qs._z : bs, bs = bs < Ms._z ? Ms._z : bs, Ps.BPs(as, Ys, bs), Ps
      }
      static CheckExtends(ss, Ms, qs) {
        Ms.minimizeInPlace(ss), qs.maximizeInPlace(ss)
      }
      static Hermite(ss, Ms, qs, Ps, as) {
        const Ys = as * as,
          bs = as * Ys,
          gs = 2 * bs - 3 * Ys + 1,
          vs = -2 * bs + 3 * Ys,
          Fs = bs - 2 * Ys + as,
          zs = bs - Ys,
          Xs = ss._x * gs + qs._x * vs + Ms._x * Fs + Ps._x * zs,
          os = ss._y * gs + qs._y * vs + Ms._y * Fs + Ps._y * zs,
          Bs = ss._z * gs + qs._z * vs + Ms._z * Fs + Ps._z * zs;
        return new ds(Xs, os, Bs)
      }
      static Hermite1stDerivative(ss, Ms, qs, Ps, as) {
        const Ys = new ds;
        return this.Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys), Ys
      }
      static Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys) {
        const bs = as * as;
        return Ys._x = 6 * (bs - as) * ss._x + (3 * bs - 4 * as + 1) * Ms._x + 6 * (-bs + as) * qs._x + (3 * bs - 2 * as) * Ps._x, Ys._y = 6 * (bs - as) * ss._y + (3 * bs - 4 * as + 1) * Ms._y + 6 * (-bs + as) * qs._y + (3 * bs - 2 * as) * Ps._y, Ys._z = 6 * (bs - as) * ss._z + (3 * bs - 4 * as + 1) * Ms._z + 6 * (-bs + as) * qs._z + (3 * bs - 2 * as) * Ps._z, Ys._isDirty = !0, Ys
      }
      static Lerp(ss, Ms, qs) {
        const Ps = new ds(0, 0, 0);
        return ds.LerpToRef(ss, Ms, qs, Ps), Ps
      }
      static LerpToRef(ss, Ms, qs, Ps) {
        return Ps._x = ss._x + (Ms._x - ss._x) * qs, Ps._y = ss._y + (Ms._y - ss._y) * qs, Ps._z = ss._z + (Ms._z - ss._z) * qs, Ps._isDirty = !0, Ps
      }
      static Dot(ss, Ms) {
        return ss._x * Ms._x + ss._y * Ms._y + ss._z * Ms._z
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z
      }
      static Cross(ss, Ms) {
        const qs = new ds;
        return ds.CrossToRef(ss, Ms, qs), qs
      }
      static CrossToRef(ss, Ms, qs) {
        const Ps = ss._y * Ms._z - ss._z * Ms._y,
          as = ss._z * Ms._x - ss._x * Ms._z,
          Ys = ss._x * Ms._y - ss._y * Ms._x;
        return qs.BPs(Ps, as, Ys), qs
      }
      static Normalize(ss) {
        const Ms = ds.Zero();
        return ds.NormalizeToRef(ss, Ms), Ms
      }
      static NormalizeToRef(ss, Ms) {
        return ss.normalizeToRef(Ms), Ms
      }
      static Project(ss, Ms, qs, Ps) {
        const as = new ds;
        return ds.ProjectToRef(ss, Ms, qs, Ps, as), as
      }
      static ProjectToRef(ss, Ms, qs, Ps, as) {
        const Ys = Ps.width,
          gs = Ps.height,
          vs = Ps.x,
          Fs = Ps.y,
          zs = is.Matrix[1],
          Xs = bs.d.LastCreatedEngine?.isNDCHalfZRange,
          os = Xs ? 1 : .5,
          Bs = Xs ? 0 : .5;
        Os.FromValuesToRef(Ys / 2, 0, 0, 0, 0, -gs / 2, 0, 0, 0, 0, os, 0, vs + Ys / 2, gs / 2 + Fs, Bs, 1, zs);
        const Ds = is.Matrix[0];
        return Ms.multiplyToRef(qs, Ds), Ds.multiplyToRef(zs, Ds), ds.TransformCoordinatesToRef(ss, Ds, as), as
      }
      static Reflect(ss, Ms) {
        return this.ReflectToRef(ss, Ms, new ds)
      }
      static ReflectToRef(ss, Ms, qs) {
        const Ps = Ds.uB[0];
        return Ps.uL(Ms).scaleInPlace(2 * ds.Dot(ss, Ms)), qs.uL(ss).Mzs(Ps)
      }
      static UnprojectFromTransform(ss, Ms, qs, Ps, as) {
        return this.Unproject(ss, Ms, qs, Ps, as, Os.IdentityReadOnly)
      }
      static Unproject(ss, Ms, qs, Ps, as, Ys) {
        const bs = new ds;
        return ds.UnprojectToRef(ss, Ms, qs, Ps, as, Ys, bs), bs
      }
      static UnprojectToRef(ss, Ms, qs, Ps, as, Ys, bs) {
        return ds.UnprojectFloatsToRef(ss._x, ss._y, ss._z, Ms, qs, Ps, as, Ys, bs), bs
      }
      static UnprojectFloatsToRef(ss, Ms, qs, Ps, as, Ys, gs, vs, Fs) {
        const zs = is.Matrix[0];
        Ys.multiplyToRef(gs, zs), zs.multiplyToRef(vs, zs), zs.invert();
        const Xs = is.uB[0];
        return Xs.x = ss / Ps * 2 - 1, Xs.y = -(Ms / as * 2 - 1), bs.d.LastCreatedEngine?.isNDCHalfZRange ? Xs.z = qs : Xs.z = 2 * qs - 1, ds.TransformCoordinatesToRef(Xs, zs, Fs), Fs
      }
      static Minimize(ss, Ms) {
        const qs = new ds;
        return qs.uL(ss), qs.minimizeInPlace(Ms), qs
      }
      static Maximize(ss, Ms) {
        const qs = new ds;
        return qs.uL(ss), qs.maximizeInPlace(Ms), qs
      }
      static Distance(ss, Ms) {
        return Math.sqrt(ds.DistanceSquared(ss, Ms))
      }
      static DistanceSquared(ss, Ms) {
        const qs = ss._x - Ms._x,
          Ps = ss._y - Ms._y,
          as = ss._z - Ms._z;
        return qs * qs + Ps * Ps + as * as
      }
      static ProjectOnTriangleToRef(ss, Ms, qs, as, Ys) {
        const bs = is.uB[0],
          vs = is.uB[1],
          Fs = is.uB[2],
          zs = is.uB[3],
          Xs = is.uB[4];
        qs.subtractToRef(Ms, bs), as.subtractToRef(Ms, vs), as.subtractToRef(qs, Fs);
        const os = bs.length(),
          Bs = vs.length(),
          Os = Fs.length();
        if (os < Ps.c || Bs < Ps.c || Os < Ps.c) return Ys.uL(Ms), ds.Distance(ss, Ms);
        ss.subtractToRef(Ms, Xs), ds.CrossToRef(bs, vs, zs);
        const Ds = zs.length();
        if (Ds < Ps.c) return Ys.uL(Ms), ds.Distance(ss, Ms);
        zs.normalizeFromLength(Ds);
        let ts = Xs.length();
        if (ts < Ps.c) return Ys.uL(Ms), 0;
        Xs.normalizeFromLength(ts);
        const Gs = ds.Dot(zs, Xs),
          Zs = is.uB[5],
          Us = is.uB[6];
        Zs.uL(zs).scaleInPlace(-ts * Gs), Us.uL(ss).addInPlace(Zs);
        const Qs = is.uB[4],
          Ws = is.uB[5],
          Es = is.uB[7],
          cs = is.uB[8];
        Qs.uL(bs).scaleInPlace(1 / os), cs.uL(vs).scaleInPlace(1 / Bs), Qs.addInPlace(cs).scaleInPlace(-1), Ws.uL(bs).scaleInPlace(-1 / os), cs.uL(Fs).scaleInPlace(1 / Os), Ws.addInPlace(cs).scaleInPlace(-1), Es.uL(Fs).scaleInPlace(-1 / Os), cs.uL(vs).scaleInPlace(-1 / Bs), Es.addInPlace(cs).scaleInPlace(-1);
        const Ss = is.uB[9];
        let ps;
        Ss.uL(Us).Mzs(Ms), ds.CrossToRef(Qs, Ss, cs), ps = ds.Dot(cs, zs);
        const Hs = ps;
        Ss.uL(Us).Mzs(qs), ds.CrossToRef(Ws, Ss, cs), ps = ds.Dot(cs, zs);
        const Ks = ps;
        Ss.uL(Us).Mzs(as), ds.CrossToRef(Es, Ss, cs), ps = ds.Dot(cs, zs);
        const ns = ps,
          Is = is.uB[10];
        let ks, xs;
        Hs > 0 && Ks < 0 ? (Is.uL(bs), ks = Ms, xs = qs) : Ks > 0 && ns < 0 ? (Is.uL(Fs), ks = qs, xs = as) : (Is.uL(vs).scaleInPlace(-1), ks = as, xs = Ms);
        const Ls = is.uB[9],
          Ts = is.uB[4];
        ks.subtractToRef(Us, cs), xs.subtractToRef(Us, Ls), ds.CrossToRef(cs, Ls, Ts);
        if (!(ds.Dot(Ts, zs) < 0)) return Ys.uL(Us), Math.abs(ts * Gs);
        const ls = is.uB[5];
        ds.CrossToRef(Is, Ts, ls), ls.normalize();
        const As = is.uB[9];
        As.uL(ks).Mzs(Us);
        const fs = As.length();
        if (fs < Ps.c) return Ys.uL(ks), ds.Distance(ss, ks);
        As.normalizeFromLength(fs);
        const Rs = ds.Dot(ls, As),
          ys = is.uB[7];
        ys.uL(Us).addInPlace(ls.scaleInPlace(fs * Rs)), cs.uL(ys).Mzs(ks), ts = Is.length(), Is.normalizeFromLength(ts);
        let Cs = ds.Dot(cs, Is) / Math.max(ts, Ps.c);
        return Cs = (0, gs.Clamp)(Cs, 0, 1), ys.uL(ks).addInPlace(Is.scaleInPlace(Cs * ts)), Ys.uL(ys), ds.Distance(ss, ys)
      }
      static Center(ss, Ms) {
        return ds.CenterToRef(ss, Ms, ds.Zero())
      }
      static CenterToRef(ss, Ms, qs) {
        return qs.BPs((ss._x + Ms._x) / 2, (ss._y + Ms._y) / 2, (ss._z + Ms._z) / 2)
      }
      static RotationFromAxis(ss, Ms, qs) {
        const Ps = new ds;
        return ds.RotationFromAxisToRef(ss, Ms, qs, Ps), Ps
      }
      static RotationFromAxisToRef(ss, Ms, qs, Ps) {
        const as = is.Quaternion[0];
        return Bs.RotationQuaternionFromAxisToRef(ss, Ms, qs, as), as.toEulerAnglesToRef(Ps), Ps
      }
    }
    ds._V8PerformanceHack = new ds(.5, .5, .5), ds._UpReadOnly = ds.Up(), ds._DownReadOnly = ds.Down(), ds._LeftHandedForwardReadOnly = ds.Forward(!1), ds._RightHandedForwardReadOnly = ds.Forward(!0), ds._LeftHandedBackwardReadOnly = ds.Backward(!1), ds._RightHandedBackwardReadOnly = ds.Backward(!0), ds._RightReadOnly = ds.Right(), ds._LeftReadOnly = ds.Left(), ds._ZeroReadOnly = ds.Zero(), ds._OneReadOnly = ds.One();
    class os {
      get x() {
        return this._x
      }
      set x(ss) {
        this._x = ss, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(ss) {
        this._y = ss, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(ss) {
        this._z = ss, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(ss) {
        this._w = ss, this._isDirty = !0
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = ss, this._y = Ms, this._z = qs, this._w = Ps
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let ss = zs(this._x);
        return ss = 397 * ss ^ zs(this._y), ss = 397 * ss ^ zs(this._z), ss = 397 * ss ^ zs(this._w), ss
      }
      mbs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss, Ms) {
        return void 0 === Ms && (Ms = 0), ss[Ms] = this._x, ss[Ms + 1] = this._y, ss[Ms + 2] = this._z, ss[Ms + 3] = this._w, this
      }
      Nz(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return os.FromArrayToRef(ss, Ms, this), this
      }
      addInPlace(ss) {
        return this.x += ss._x, this.y += ss._y, this.z += ss._z, this.w += ss._w, this
      }
      addInPlaceFromFloats(ss, Ms, qs, Ps) {
        return this.x += ss, this.y += Ms, this.z += qs, this.w += Ps, this
      }
      add(ss) {
        return new os(this._x + ss.x, this._y + ss.y, this._z + ss.z, this._w + ss.w)
      }
      addToRef(ss, Ms) {
        return Ms.x = this._x + ss.x, Ms.y = this._y + ss.y, Ms.z = this._z + ss.z, Ms.w = this._w + ss.w, Ms
      }
      Mzs(ss) {
        return this.x -= ss.x, this.y -= ss.y, this.z -= ss.z, this.w -= ss.w, this
      }
      subtract(ss) {
        return new os(this._x - ss.x, this._y - ss.y, this._z - ss.z, this._w - ss.w)
      }
      subtractToRef(ss, Ms) {
        return Ms.x = this._x - ss.x, Ms.y = this._y - ss.y, Ms.z = this._z - ss.z, Ms.w = this._w - ss.w, Ms
      }
      subtractFromFloats(ss, Ms, qs, Ps) {
        return new os(this._x - ss, this._y - Ms, this._z - qs, this._w - Ps)
      }
      subtractFromFloatsToRef(ss, Ms, qs, Ps, as) {
        return as.x = this._x - ss, as.y = this._y - Ms, as.z = this._z - qs, as.w = this._w - Ps, as
      }
      zJ() {
        return new os(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(ss) {
        return ss.x = -this._x, ss.y = -this._y, ss.z = -this._z, ss.w = -this._w, ss
      }
      scaleInPlace(ss) {
        return this.x *= ss, this.y *= ss, this.z *= ss, this.w *= ss, this
      }
      scale(ss) {
        return new os(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, Ms) {
        return Ms.x = this._x * ss, Ms.y = this._y * ss, Ms.z = this._z * ss, Ms.w = this._w * ss, Ms
      }
      scaleAndAddToRef(ss, Ms) {
        return Ms.x += this._x * ss, Ms.y += this._y * ss, Ms.z += this._z * ss, Ms.w += this._w * ss, Ms
      }
      equals(ss) {
        return ss && this._x === ss.x && this._y === ss.y && this._z === ss.z && this._w === ss.w
      }
      equalsWithEpsilon(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.c;
        return ss && (0, gs.WithinEpsilon)(this._x, ss.x, Ms) && (0, gs.WithinEpsilon)(this._y, ss.y, Ms) && (0, gs.WithinEpsilon)(this._z, ss.z, Ms) && (0, gs.WithinEpsilon)(this._w, ss.w, Ms)
      }
      Izs(ss, Ms, qs, Ps) {
        return this._x === ss && this._y === Ms && this._z === qs && this._w === Ps
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this.z *= ss.z, this.w *= ss.w, this
      }
      multiply(ss) {
        return new os(this._x * ss.x, this._y * ss.y, this._z * ss.z, this._w * ss.w)
      }
      multiplyToRef(ss, Ms) {
        return Ms.x = this._x * ss.x, Ms.y = this._y * ss.y, Ms.z = this._z * ss.z, Ms.w = this._w * ss.w, Ms
      }
      multiplyByFloats(ss, Ms, qs, Ps) {
        return new os(this._x * ss, this._y * Ms, this._z * qs, this._w * Ps)
      }
      divide(ss) {
        return new os(this._x / ss.x, this._y / ss.y, this._z / ss.z, this._w / ss.w)
      }
      divideToRef(ss, Ms) {
        return Ms.x = this._x / ss.x, Ms.y = this._y / ss.y, Ms.z = this._z / ss.z, Ms.w = this._w / ss.w, Ms
      }
      divideInPlace(ss) {
        return this.divideToRef(ss, this)
      }
      minimizeInPlace(ss) {
        return ss.x < this._x && (this.x = ss.x), ss.y < this._y && (this.y = ss.y), ss.z < this._z && (this.z = ss.z), ss.w < this._w && (this.w = ss.w), this
      }
      maximizeInPlace(ss) {
        return ss.x > this._x && (this.x = ss.x), ss.y > this._y && (this.y = ss.y), ss.z > this._z && (this.z = ss.z), ss.w > this._w && (this.w = ss.w), this
      }
      minimizeInPlaceFromFloats(ss, Ms, qs, Ps) {
        return this.x = Math.min(ss, this._x), this.y = Math.min(Ms, this._y), this.z = Math.min(qs, this._z), this.w = Math.min(Ps, this._w), this
      }
      maximizeInPlaceFromFloats(ss, Ms, qs, Ps) {
        return this.x = Math.max(ss, this._x), this.y = Math.max(Ms, this._y), this.z = Math.max(qs, this._z), this.w = Math.max(Ps, this._w), this
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this._x), ss.y = Math.floor(this._y), ss.z = Math.floor(this._z), ss.w = Math.floor(this._w), ss
      }
      floor() {
        return new os(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(ss) {
        return ss.x = this._x - Math.floor(this._x), ss.y = this._y - Math.floor(this._y), ss.z = this._z - Math.floor(this._z), ss.w = this._w - Math.floor(this._w), ss
      }
      fract() {
        return new os(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(ss) {
        return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
      }
      normalizeToNew() {
        return this.normalizeToRef(new os)
      }
      normalizeToRef(ss) {
        const Ms = this.length();
        return 0 === Ms || 1 === Ms ? (ss.x = this._x, ss.y = this._y, ss.z = this._z, ss.w = this._w, ss) : this.scaleToRef(1 / Ms, ss)
      }
      toVector3() {
        return new ds(this._x, this._y, this._z)
      }
      clone() {
        return new os(this._x, this._y, this._z, this._w)
      }
      uL(ss) {
        return this.x = ss.x, this.y = ss.y, this.z = ss.z, this.w = ss.w, this
      }
      BPs(ss, Ms, qs, Ps) {
        return this.x = ss, this.y = Ms, this.z = qs, this.w = Ps, this
      }
      set(ss, Ms, qs, Ps) {
        return this.BPs(ss, Ms, qs, Ps)
      }
      lqs(ss) {
        return this.x = this.y = this.z = this.w = ss, this
      }
      dot(ss) {
        return this._x * ss.x + this._y * ss.y + this._z * ss.z + this._w * ss.w
      }
      static FromArray(ss, Ms) {
        return Ms || (Ms = 0), new os(ss[Ms], ss[Ms + 1], ss[Ms + 2], ss[Ms + 3])
      }
      static FromArrayToRef(ss, Ms, qs) {
        return qs.x = ss[Ms], qs.y = ss[Ms + 1], qs.z = ss[Ms + 2], qs.w = ss[Ms + 3], qs
      }
      static FromFloatArrayToRef(ss, Ms, qs) {
        return os.FromArrayToRef(ss, Ms, qs), qs
      }
      static FromFloatsToRef(ss, Ms, qs, Ps, as) {
        return as.x = ss, as.y = Ms, as.z = qs, as.w = Ps, as
      }
      static Zero() {
        return new os(0, 0, 0, 0)
      }
      static One() {
        return new os(1, 1, 1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new os((0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        return qs.x = (0, gs.RandomRange)(ss, Ms), qs.y = (0, gs.RandomRange)(ss, Ms), qs.z = (0, gs.RandomRange)(ss, Ms), qs.w = (0, gs.RandomRange)(ss, Ms), qs
      }
      static Clamp(ss, Ms, qs) {
        return os.ClampToRef(ss, Ms, qs, new os)
      }
      static ClampToRef(ss, Ms, qs, Ps) {
        return Ps.x = (0, gs.Clamp)(ss.x, Ms.x, qs.x), Ps.y = (0, gs.Clamp)(ss.y, Ms.y, qs.y), Ps.z = (0, gs.Clamp)(ss.z, Ms.z, qs.z), Ps.w = (0, gs.Clamp)(ss.w, Ms.w, qs.w), Ps
      }
      static CheckExtends(ss, Ms, qs) {
        Ms.minimizeInPlace(ss), qs.maximizeInPlace(ss)
      }
      static get ZeroReadOnly() {
        return os._ZeroReadOnly
      }
      static Normalize(ss) {
        return os.NormalizeToRef(ss, new os)
      }
      static NormalizeToRef(ss, Ms) {
        return ss.normalizeToRef(Ms), Ms
      }
      static Minimize(ss, Ms) {
        const qs = new os;
        return qs.uL(ss), qs.minimizeInPlace(Ms), qs
      }
      static Maximize(ss, Ms) {
        const qs = new os;
        return qs.uL(ss), qs.maximizeInPlace(Ms), qs
      }
      static Distance(ss, Ms) {
        return Math.sqrt(os.DistanceSquared(ss, Ms))
      }
      static DistanceSquared(ss, Ms) {
        const qs = ss.x - Ms.x,
          Ps = ss.y - Ms.y,
          as = ss.z - Ms.z,
          Ys = ss.w - Ms.w;
        return qs * qs + Ps * Ps + as * as + Ys * Ys
      }
      static Center(ss, Ms) {
        return os.CenterToRef(ss, Ms, new os)
      }
      static CenterToRef(ss, Ms, qs) {
        return qs.x = (ss.x + Ms.x) / 2, qs.y = (ss.y + Ms.y) / 2, qs.z = (ss.z + Ms.z) / 2, qs.w = (ss.w + Ms.w) / 2, qs
      }
      static TransformCoordinates(ss, Ms) {
        return os.TransformCoordinatesToRef(ss, Ms, new os)
      }
      static TransformCoordinatesToRef(ss, Ms, qs) {
        return os.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, Ms, qs), qs
      }
      static TransformCoordinatesFromFloatsToRef(ss, Ms, qs, Ps, as) {
        const Ys = Ps.m,
          bs = ss * Ys[0] + Ms * Ys[4] + qs * Ys[8] + Ys[12],
          gs = ss * Ys[1] + Ms * Ys[5] + qs * Ys[9] + Ys[13],
          vs = ss * Ys[2] + Ms * Ys[6] + qs * Ys[10] + Ys[14],
          Fs = ss * Ys[3] + Ms * Ys[7] + qs * Ys[11] + Ys[15];
        return as.x = bs, as.y = gs, as.z = vs, as.w = Fs, as
      }
      static TransformNormal(ss, Ms) {
        return os.TransformNormalToRef(ss, Ms, new os)
      }
      static TransformNormalToRef(ss, Ms, qs) {
        const Ps = Ms.m,
          as = ss.x * Ps[0] + ss.y * Ps[4] + ss.z * Ps[8],
          Ys = ss.x * Ps[1] + ss.y * Ps[5] + ss.z * Ps[9],
          bs = ss.x * Ps[2] + ss.y * Ps[6] + ss.z * Ps[10];
        return qs.x = as, qs.y = Ys, qs.z = bs, qs.w = ss.w, qs
      }
      static TransformNormalFromFloatsToRef(ss, Ms, qs, Ps, as, Ys) {
        const bs = as.m;
        return Ys.x = ss * bs[0] + Ms * bs[4] + qs * bs[8], Ys.y = ss * bs[1] + Ms * bs[5] + qs * bs[9], Ys.z = ss * bs[2] + Ms * bs[6] + qs * bs[10], Ys.w = Ps, Ys
      }
      static FromVector3(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new os(ss._x, ss._y, ss._z, Ms)
      }
      static Dot(ss, Ms) {
        return ss.x * Ms.x + ss.y * Ms.y + ss.z * Ms.z + ss.w * Ms.w
      }
    }
    os._V8PerformanceHack = new os(.5, .5, .5, .5), os._ZeroReadOnly = os.Zero();
    class Bs {
      get x() {
        return this._x
      }
      set x(ss) {
        this._x = ss, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(ss) {
        this._y = ss, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(ss) {
        this._z = ss, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(ss) {
        this._w = ss, this._isDirty = !0
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = ss, this._y = Ms, this._z = qs, this._w = Ps
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let ss = zs(this._x);
        return ss = 397 * ss ^ zs(this._y), ss = 397 * ss ^ zs(this._z), ss = 397 * ss ^ zs(this._w), ss
      }
      mbs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Ms] = this._x, ss[Ms + 1] = this._y, ss[Ms + 2] = this._z, ss[Ms + 3] = this._w, this
      }
      Nz(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Bs.FromArrayToRef(ss, Ms, this)
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z && this._w === ss._w
      }
      equalsWithEpsilon(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.c;
        return ss && (0, gs.WithinEpsilon)(this._x, ss._x, Ms) && (0, gs.WithinEpsilon)(this._y, ss._y, Ms) && (0, gs.WithinEpsilon)(this._z, ss._z, Ms) && (0, gs.WithinEpsilon)(this._w, ss._w, Ms)
      }
      isApprox(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.c;
        return ss && ((0, gs.WithinEpsilon)(this._x, ss._x, Ms) && (0, gs.WithinEpsilon)(this._y, ss._y, Ms) && (0, gs.WithinEpsilon)(this._z, ss._z, Ms) && (0, gs.WithinEpsilon)(this._w, ss._w, Ms) || (0, gs.WithinEpsilon)(this._x, -ss._x, Ms) && (0, gs.WithinEpsilon)(this._y, -ss._y, Ms) && (0, gs.WithinEpsilon)(this._z, -ss._z, Ms) && (0, gs.WithinEpsilon)(this._w, -ss._w, Ms))
      }
      clone() {
        return new Bs(this._x, this._y, this._z, this._w)
      }
      uL(ss) {
        return this._x = ss._x, this._y = ss._y, this._z = ss._z, this._w = ss._w, this._isDirty = !0, this
      }
      BPs(ss, Ms, qs, Ps) {
        return this._x = ss, this._y = Ms, this._z = qs, this._w = Ps, this._isDirty = !0, this
      }
      set(ss, Ms, qs, Ps) {
        return this.BPs(ss, Ms, qs, Ps)
      }
      lqs(ss) {
        return this.BPs(ss, ss, ss, ss)
      }
      add(ss) {
        return new Bs(this._x + ss._x, this._y + ss._y, this._z + ss._z, this._w + ss._w)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._w += ss._w, this._isDirty = !0, this
      }
      addToRef(ss, Ms) {
        return Ms._x = this._x + ss._x, Ms._y = this._y + ss._y, Ms._z = this._z + ss._z, Ms._w = this._w + ss._w, Ms._isDirty = !0, Ms
      }
      addInPlaceFromFloats(ss, Ms, qs, Ps) {
        return this._x += ss, this._y += Ms, this._z += qs, this._w += Ps, this._isDirty = !0, this
      }
      subtractToRef(ss, Ms) {
        return Ms._x = this._x - ss._x, Ms._y = this._y - ss._y, Ms._z = this._z - ss._z, Ms._w = this._w - ss._w, Ms._isDirty = !0, Ms
      }
      subtractFromFloats(ss, Ms, qs, Ps) {
        return this.subtractFromFloatsToRef(ss, Ms, qs, Ps, new Bs)
      }
      subtractFromFloatsToRef(ss, Ms, qs, Ps, as) {
        return as._x = this._x - ss, as._y = this._y - Ms, as._z = this._z - qs, as._w = this._w - Ps, as._isDirty = !0, as
      }
      subtract(ss) {
        return new Bs(this._x - ss._x, this._y - ss._y, this._z - ss._z, this._w - ss._w)
      }
      Mzs(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._w -= ss._w, this._isDirty = !0, this
      }
      scale(ss) {
        return new Bs(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, Ms) {
        return Ms._x = this._x * ss, Ms._y = this._y * ss, Ms._z = this._z * ss, Ms._w = this._w * ss, Ms._isDirty = !0, Ms
      }
      scaleInPlace(ss) {
        return this._x *= ss, this._y *= ss, this._z *= ss, this._w *= ss, this._isDirty = !0, this
      }
      scaleAndAddToRef(ss, Ms) {
        return Ms._x += this._x * ss, Ms._y += this._y * ss, Ms._z += this._z * ss, Ms._w += this._w * ss, Ms._isDirty = !0, Ms
      }
      multiply(ss) {
        const Ms = new Bs(0, 0, 0, 1);
        return this.multiplyToRef(ss, Ms), Ms
      }
      multiplyToRef(ss, Ms) {
        const qs = this._x * ss._w + this._y * ss._z - this._z * ss._y + this._w * ss._x,
          Ps = -this._x * ss._z + this._y * ss._w + this._z * ss._x + this._w * ss._y,
          as = this._x * ss._y - this._y * ss._x + this._z * ss._w + this._w * ss._z,
          Ys = -this._x * ss._x - this._y * ss._y - this._z * ss._z + this._w * ss._w;
        return Ms.BPs(qs, Ps, as, Ys), Ms
      }
      multiplyInPlace(ss) {
        return this.multiplyToRef(ss, this)
      }
      multiplyByFloats(ss, Ms, qs, Ps) {
        return this._x *= ss, this._y *= Ms, this._z *= qs, this._w *= Ps, this._isDirty = !0, this
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(ss, Ms) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(ss) {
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
      zJ() {
        return this.negateToRef(new Bs)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(ss) {
        return ss._x = -this._x, ss._y = -this._y, ss._z = -this._z, ss._w = -this._w, ss._isDirty = !0, ss
      }
      Izs(ss, Ms, qs, Ps) {
        return this._x === ss && this._y === Ms && this._z === qs && this._w === Ps
      }
      floorToRef(ss) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(ss) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(ss) {
        return ss.BPs(-this._x, -this._y, -this._z, this._w), ss
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new Bs(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const ss = this.conjugate(),
          Ms = this.lengthSquared();
        return 0 == Ms || 1 == Ms || ss.scaleInPlace(1 / Ms), ss
      }
      invertInPlace() {
        this.conjugateInPlace();
        const ss = this.lengthSquared();
        return 0 == ss || 1 == ss || this.scaleInPlace(1 / ss), this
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
      normalizeFromLength(ss) {
        return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
      }
      normalizeToNew() {
        const ss = new Bs(0, 0, 0, 1);
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const Ms = this.length();
        return 0 === Ms || 1 === Ms ? ss.BPs(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Ms, ss)
      }
      toEulerAngles() {
        const ss = ds.Zero();
        return this.toEulerAnglesToRef(ss), ss
      }
      toEulerAnglesToRef(ss) {
        const Ms = this._z,
          qs = this._x,
          Ps = this._y,
          as = this._w,
          Ys = Ps * Ms - qs * as,
          bs = .4999999;
        if (Ys < -bs) ss._y = 2 * Math.atan2(Ps, as), ss._x = Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else if (Ys > bs) ss._y = 2 * Math.atan2(Ps, as), ss._x = -Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else {
          const bs = as * as,
            gs = Ms * Ms,
            vs = qs * qs,
            Fs = Ps * Ps;
          ss._z = Math.atan2(2 * (qs * Ps + Ms * as), -gs - vs + Fs + bs), ss._x = Math.asin(-2 * Ys), ss._y = Math.atan2(2 * (Ms * qs + Ps * as), gs - vs - Fs + bs), ss._isDirty = !0
        }
        return ss
      }
      toAlphaBetaGammaToRef(ss) {
        const Ms = this._z,
          qs = this._x,
          Ps = this._y,
          as = this._w,
          Ys = Math.sqrt(qs * qs + Ps * Ps),
          bs = Math.sqrt(Ms * Ms + as * as),
          gs = 2 * Math.atan2(Ys, bs),
          vs = 2 * Math.atan2(Ms, as),
          Fs = 2 * Math.atan2(Ps, qs),
          zs = (vs + Fs) / 2,
          Xs = (vs - Fs) / 2;
        return ss.set(Xs, gs, zs), ss
      }
      toRotationMatrix(ss) {
        return Os.FromQuaternionToRef(this, ss), ss
      }
      fromRotationMatrix(ss) {
        return Bs.FromRotationMatrixToRef(ss, this), this
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z + this._w * ss._w
      }
      toAxisAngle() {
        const ss = ds.Zero();
        return {
          axis: ss,
          angle: this.toAxisAngleToRef(ss)
        }
      }
      toAxisAngleToRef(ss) {
        let Ms;
        const qs = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          Ps = this._w;
        return qs > 0 ? (Ms = 2 * Math.atan2(qs, Ps), ss.set(this._x / qs, this._y / qs, this._z / qs)) : (Ms = 0, ss.set(1, 0, 0)), Ms
      }
      static FromRotationMatrix(ss) {
        const Ms = new Bs;
        return Bs.FromRotationMatrixToRef(ss, Ms), Ms
      }
      static FromRotationMatrixToRef(ss, Ms) {
        const qs = ss.m,
          Ps = qs[0],
          as = qs[4],
          Ys = qs[8],
          bs = qs[1],
          gs = qs[5],
          vs = qs[9],
          Fs = qs[2],
          zs = qs[6],
          Xs = qs[10],
          ds = Ps + gs + Xs;
        let os;
        return ds > 0 ? (os = .5 / Math.sqrt(ds + 1), Ms._w = .25 / os, Ms._x = (zs - vs) * os, Ms._y = (Ys - Fs) * os, Ms._z = (bs - as) * os, Ms._isDirty = !0) : Ps > gs && Ps > Xs ? (os = 2 * Math.sqrt(1 + Ps - gs - Xs), Ms._w = (zs - vs) / os, Ms._x = .25 * os, Ms._y = (as + bs) / os, Ms._z = (Ys + Fs) / os, Ms._isDirty = !0) : gs > Xs ? (os = 2 * Math.sqrt(1 + gs - Ps - Xs), Ms._w = (Ys - Fs) / os, Ms._x = (as + bs) / os, Ms._y = .25 * os, Ms._z = (vs + zs) / os, Ms._isDirty = !0) : (os = 2 * Math.sqrt(1 + Xs - Ps - gs), Ms._w = (bs - as) / os, Ms._x = (Ys + Fs) / os, Ms._y = (vs + zs) / os, Ms._z = .25 * os, Ms._isDirty = !0), Ms
      }
      static Dot(ss, Ms) {
        return ss._x * Ms._x + ss._y * Ms._y + ss._z * Ms._z + ss._w * Ms._w
      }
      static AreClose(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const Ps = Bs.Dot(ss, Ms);
        return 1 - Ps * Ps <= qs
      }
      static SmoothToRef(ss, Ms, qs, Ps, as) {
        let Ys = 0 === Ps ? 1 : qs / Ps;
        return Ys = (0, gs.Clamp)(Ys, 0, 1), Bs.SlerpToRef(ss, Ms, Ys, as), as
      }
      static Zero() {
        return new Bs(0, 0, 0, 0)
      }
      static Inverse(ss) {
        return new Bs(-ss._x, -ss._y, -ss._z, ss._w)
      }
      static InverseToRef(ss, Ms) {
        return Ms.set(-ss._x, -ss._y, -ss._z, ss._w), Ms
      }
      static Identity() {
        return new Bs(0, 0, 0, 1)
      }
      static IsIdentity(ss) {
        return ss && 0 === ss._x && 0 === ss._y && 0 === ss._z && 1 === ss._w
      }
      static RotationAxis(ss, Ms) {
        return Bs.RotationAxisToRef(ss, Ms, new Bs)
      }
      static RotationAxisToRef(ss, Ms, qs) {
        qs._w = Math.cos(Ms / 2);
        const Ps = Math.sin(Ms / 2) / ss.length();
        return qs._x = ss._x * Ps, qs._y = ss._y * Ps, qs._z = ss._z * Ps, qs._isDirty = !0, qs
      }
      static FromArray(ss, Ms) {
        return Ms || (Ms = 0), new Bs(ss[Ms], ss[Ms + 1], ss[Ms + 2], ss[Ms + 3])
      }
      static FromArrayToRef(ss, Ms, qs) {
        return qs._x = ss[Ms], qs._y = ss[Ms + 1], qs._z = ss[Ms + 2], qs._w = ss[Ms + 3], qs._isDirty = !0, qs
      }
      static FromFloatsToRef(ss, Ms, qs, Ps, as) {
        return as.BPs(ss, Ms, qs, Ps), as
      }
      static FromEulerAngles(ss, Ms, qs) {
        const Ps = new Bs;
        return Bs.RotationYawPitchRollToRef(Ms, ss, qs, Ps), Ps
      }
      static FromEulerAnglesToRef(ss, Ms, qs, Ps) {
        return Bs.RotationYawPitchRollToRef(Ms, ss, qs, Ps), Ps
      }
      static FromEulerVector(ss) {
        const Ms = new Bs;
        return Bs.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, Ms), Ms
      }
      static FromEulerVectorToRef(ss, Ms) {
        return Bs.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, Ms), Ms
      }
      static FromUnitVectorsToRef(ss, Ms, qs) {
        let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ps.c;
        const Ys = ds.Dot(ss, Ms) + 1;
        return Ys < as ? Math.abs(ss.x) > Math.abs(ss.z) ? qs.set(-ss.y, ss.x, 0, 0) : qs.set(0, -ss.z, ss.y, 0) : (ds.CrossToRef(ss, Ms, Ds.uB[0]), qs.set(Ds.uB[0].x, Ds.uB[0].y, Ds.uB[0].z, Ys)), qs.normalize()
      }
      static RotationYawPitchRoll(ss, Ms, qs) {
        const Ps = new Bs;
        return Bs.RotationYawPitchRollToRef(ss, Ms, qs, Ps), Ps
      }
      static RotationYawPitchRollToRef(ss, Ms, qs, Ps) {
        const as = .5 * qs,
          Ys = .5 * Ms,
          bs = .5 * ss,
          gs = Math.sin(as),
          vs = Math.cos(as),
          Fs = Math.sin(Ys),
          zs = Math.cos(Ys),
          Xs = Math.sin(bs),
          ds = Math.cos(bs);
        return Ps._x = ds * Fs * vs + Xs * zs * gs, Ps._y = Xs * zs * vs - ds * Fs * gs, Ps._z = ds * zs * gs - Xs * Fs * vs, Ps._w = ds * zs * vs + Xs * Fs * gs, Ps._isDirty = !0, Ps
      }
      static RotationAlphaBetaGamma(ss, Ms, qs) {
        const Ps = new Bs;
        return Bs.RotationAlphaBetaGammaToRef(ss, Ms, qs, Ps), Ps
      }
      static RotationAlphaBetaGammaToRef(ss, Ms, qs, Ps) {
        const as = .5 * (qs + ss),
          Ys = .5 * (qs - ss),
          bs = .5 * Ms;
        return Ps._x = Math.cos(Ys) * Math.sin(bs), Ps._y = Math.sin(Ys) * Math.sin(bs), Ps._z = Math.sin(as) * Math.cos(bs), Ps._w = Math.cos(as) * Math.cos(bs), Ps._isDirty = !0, Ps
      }
      static RotationQuaternionFromAxis(ss, Ms, qs) {
        const Ps = new Bs(0, 0, 0, 0);
        return Bs.RotationQuaternionFromAxisToRef(ss, Ms, qs, Ps), Ps
      }
      static RotationQuaternionFromAxisToRef(ss, Ms, qs, Ps) {
        const as = is.Matrix[0];
        return ss = ss.normalizeToRef(is.uB[0]), Ms = Ms.normalizeToRef(is.uB[1]), qs = qs.normalizeToRef(is.uB[2]), Os.FromXYZAxesToRef(ss, Ms, qs, as), Bs.FromRotationMatrixToRef(as, Ps), Ps
      }
      static FromLookDirectionLH(ss, Ms) {
        const qs = new Bs;
        return Bs.FromLookDirectionLHToRef(ss, Ms, qs), qs
      }
      static FromLookDirectionLHToRef(ss, Ms, qs) {
        const Ps = is.Matrix[0];
        return Os.LookDirectionLHToRef(ss, Ms, Ps), Bs.FromRotationMatrixToRef(Ps, qs), qs
      }
      static FromLookDirectionRH(ss, Ms) {
        const qs = new Bs;
        return Bs.FromLookDirectionRHToRef(ss, Ms, qs), qs
      }
      static FromLookDirectionRHToRef(ss, Ms, qs) {
        const Ps = is.Matrix[0];
        return Os.LookDirectionRHToRef(ss, Ms, Ps), Bs.FromRotationMatrixToRef(Ps, qs)
      }
      static Slerp(ss, Ms, qs) {
        const Ps = Bs.Identity();
        return Bs.SlerpToRef(ss, Ms, qs, Ps), Ps
      }
      static SlerpToRef(ss, Ms, qs, Ps) {
        let as, Ys, bs = ss._x * Ms._x + ss._y * Ms._y + ss._z * Ms._z + ss._w * Ms._w,
          gs = !1;
        if (bs < 0 && (gs = !0, bs = -bs), bs > .999999) Ys = 1 - qs, as = gs ? -qs : qs;
        else {
          const ss = Math.acos(bs),
            Ms = 1 / Math.sin(ss);
          Ys = Math.sin((1 - qs) * ss) * Ms, as = gs ? -Math.sin(qs * ss) * Ms : Math.sin(qs * ss) * Ms
        }
        return Ps._x = Ys * ss._x + as * Ms._x, Ps._y = Ys * ss._y + as * Ms._y, Ps._z = Ys * ss._z + as * Ms._z, Ps._w = Ys * ss._w + as * Ms._w, Ps._isDirty = !0, Ps
      }
      static Hermite(ss, Ms, qs, Ps, as) {
        const Ys = as * as,
          bs = as * Ys,
          gs = 2 * bs - 3 * Ys + 1,
          vs = -2 * bs + 3 * Ys,
          Fs = bs - 2 * Ys + as,
          zs = bs - Ys,
          Xs = ss._x * gs + qs._x * vs + Ms._x * Fs + Ps._x * zs,
          ds = ss._y * gs + qs._y * vs + Ms._y * Fs + Ps._y * zs,
          os = ss._z * gs + qs._z * vs + Ms._z * Fs + Ps._z * zs,
          Os = ss._w * gs + qs._w * vs + Ms._w * Fs + Ps._w * zs;
        return new Bs(Xs, ds, os, Os)
      }
      static Hermite1stDerivative(ss, Ms, qs, Ps, as) {
        const Ys = new Bs;
        return this.Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys), Ys
      }
      static Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys) {
        const bs = as * as;
        return Ys._x = 6 * (bs - as) * ss._x + (3 * bs - 4 * as + 1) * Ms._x + 6 * (-bs + as) * qs._x + (3 * bs - 2 * as) * Ps._x, Ys._y = 6 * (bs - as) * ss._y + (3 * bs - 4 * as + 1) * Ms._y + 6 * (-bs + as) * qs._y + (3 * bs - 2 * as) * Ps._y, Ys._z = 6 * (bs - as) * ss._z + (3 * bs - 4 * as + 1) * Ms._z + 6 * (-bs + as) * qs._z + (3 * bs - 2 * as) * Ps._z, Ys._w = 6 * (bs - as) * ss._w + (3 * bs - 4 * as + 1) * Ms._w + 6 * (-bs + as) * qs._w + (3 * bs - 2 * as) * Ps._w, Ys._isDirty = !0, Ys
      }
      static Normalize(ss) {
        const Ms = Bs.Zero();
        return Bs.NormalizeToRef(ss, Ms), Ms
      }
      static NormalizeToRef(ss, Ms) {
        return ss.normalizeToRef(Ms), Ms
      }
      static Clamp(ss, Ms, qs) {
        const Ps = new Bs;
        return Bs.ClampToRef(ss, Ms, qs, Ps), Ps
      }
      static ClampToRef(ss, Ms, qs, Ps) {
        return Ps.BPs((0, gs.Clamp)(ss.x, Ms.x, qs.x), (0, gs.Clamp)(ss.y, Ms.y, qs.y), (0, gs.Clamp)(ss.z, Ms.z, qs.z), (0, gs.Clamp)(ss.w, Ms.w, qs.w))
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Bs((0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).BPs((0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms), (0, gs.RandomRange)(ss, Ms))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(ss, Ms) {
        return Math.sqrt(Bs.DistanceSquared(ss, Ms))
      }
      static DistanceSquared(ss, Ms) {
        const qs = ss.x - Ms.x,
          Ps = ss.y - Ms.y,
          as = ss.z - Ms.z,
          Ys = ss.w - Ms.w;
        return qs * qs + Ps * Ps + as * as + Ys * Ys
      }
      static Center(ss, Ms) {
        return Bs.CenterToRef(ss, Ms, Bs.Zero())
      }
      static CenterToRef(ss, Ms, qs) {
        return qs.BPs((ss.x + Ms.x) / 2, (ss.y + Ms.y) / 2, (ss.z + Ms.z) / 2, (ss.w + Ms.w) / 2)
      }
    }
    Bs._V8PerformanceHack = new Bs(.5, .5, .5, .5);
    class Os {
      static get Use64Bits() {
        return Ys.d.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = vs.m._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ps = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = ss, this._isIdentity3x2 = ss || qs, this._isIdentityDirty = !this._isIdentity && Ms, this._isIdentity3x2Dirty = !this._isIdentity3x2 && Ps
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Ys.d.MatrixTrackPrecisionChange && Ys.d.MatrixTrackedMatrices.push(this), this._m = new Ys.d.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const ss = this._m;
          this._isIdentity = 1 === ss[0] && 0 === ss[1] && 0 === ss[2] && 0 === ss[3] && 0 === ss[4] && 1 === ss[5] && 0 === ss[6] && 0 === ss[7] && 0 === ss[8] && 0 === ss[9] && 1 === ss[10] && 0 === ss[11] && 0 === ss[12] && 0 === ss[13] && 0 === ss[14] && 1 === ss[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const ss = this._m,
          Ms = ss[0],
          qs = ss[1],
          Ps = ss[2],
          as = ss[3],
          Ys = ss[4],
          bs = ss[5],
          gs = ss[6],
          vs = ss[7],
          Fs = ss[8],
          zs = ss[9],
          Xs = ss[10],
          ds = ss[11],
          os = ss[12],
          Bs = ss[13],
          Os = ss[14],
          is = ss[15],
          Ds = Xs * is - Os * ds,
          ts = zs * is - Bs * ds,
          Gs = zs * Os - Bs * Xs,
          Zs = Fs * is - os * ds,
          Us = Fs * Os - Xs * os,
          Qs = Fs * Bs - os * zs;
        return Ms * +(bs * Ds - gs * ts + vs * Gs) + qs * -(Ys * Ds - gs * Zs + vs * Us) + Ps * +(Ys * ts - bs * Zs + vs * Qs) + as * -(Ys * Gs - bs * Us + gs * Qs)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!ss) return this._m;
        const qs = this._m;
        for (let Ps = 0; Ps < 16; Ps++) ss[Ms + Ps] = qs[Ps];
        return this
      }
      mbs() {
        return this._m
      }
      Nz(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Os.FromArrayToRef(ss, Ms, this)
      }
      BPs() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return Os.FromArrayToRef(Ms, 0, this)
      }
      set() {
        const ss = this._m;
        for (let Ms = 0; Ms < 16; Ms++) ss[Ms] = Ms < 0 || arguments.length <= Ms ? void 0 : arguments[Ms];
        return this.markAsUpdated(), this
      }
      lqs(ss) {
        const Ms = this._m;
        for (let qs = 0; qs < 16; qs++) Ms[qs] = ss;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return Os.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(ss) {
        const Ms = new Os;
        return this.addToRef(ss, Ms), Ms
      }
      addToRef(ss, Ms) {
        const qs = this._m,
          Ps = Ms._m,
          as = ss.m;
        for (let Ys = 0; Ys < 16; Ys++) Ps[Ys] = qs[Ys] + as[Ys];
        return Ms.markAsUpdated(), Ms
      }
      addToSelf(ss) {
        const Ms = this._m,
          qs = ss.m;
        return Ms[0] += qs[0], Ms[1] += qs[1], Ms[2] += qs[2], Ms[3] += qs[3], Ms[4] += qs[4], Ms[5] += qs[5], Ms[6] += qs[6], Ms[7] += qs[7], Ms[8] += qs[8], Ms[9] += qs[9], Ms[10] += qs[10], Ms[11] += qs[11], Ms[12] += qs[12], Ms[13] += qs[13], Ms[14] += qs[14], Ms[15] += qs[15], this.markAsUpdated(), this
      }
      addInPlace(ss) {
        const Ms = this._m,
          qs = ss.m;
        for (let Ps = 0; Ps < 16; Ps++) Ms[Ps] += qs[Ps];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const ss = this._m;
        for (let Ms = 0; Ms < 16; Ms++) ss[Ms] += Ms < 0 || arguments.length <= Ms ? void 0 : arguments[Ms];
        return this.markAsUpdated(), this
      }
      subtract(ss) {
        const Ms = this._m,
          qs = ss.m;
        for (let Ps = 0; Ps < 16; Ps++) Ms[Ps] -= qs[Ps];
        return this.markAsUpdated(), this
      }
      subtractToRef(ss, Ms) {
        const qs = this._m,
          Ps = ss.m,
          as = Ms._m;
        for (let Ys = 0; Ys < 16; Ys++) as[Ys] = qs[Ys] - Ps[Ys];
        return Ms.markAsUpdated(), Ms
      }
      Mzs(ss) {
        const Ms = this._m,
          qs = ss.m;
        for (let Ps = 0; Ps < 16; Ps++) Ms[Ps] -= qs[Ps];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return this.subtractFromFloatsToRef(...Ms, new Os)
      }
      subtractFromFloatsToRef() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        const Ps = Ms.pop(),
          as = this._m,
          Ys = Ps._m,
          bs = Ms;
        for (let gs = 0; gs < 16; gs++) Ys[gs] = as[gs] - bs[gs];
        return Ps.markAsUpdated(), Ps
      }
      invertToRef(ss) {
        return !0 === this._isIdentity ? (Os.IdentityToRef(ss), ss) : ((0, vs.f)(this, ss.mbs()) ? ss.markAsUpdated() : ss.uL(this), ss)
      }
      addAtIndex(ss, Ms) {
        return this._m[ss] += Ms, this.markAsUpdated(), this
      }
      multiplyAtIndex(ss, Ms) {
        return this._m[ss] *= Ms, this.markAsUpdated(), this
      }
      setTranslationFromFloats(ss, Ms, qs) {
        return this._m[12] = ss, this._m[13] = Ms, this._m[14] = qs, this.markAsUpdated(), this
      }
      addTranslationFromFloats(ss, Ms, qs) {
        return this._m[12] += ss, this._m[13] += Ms, this._m[14] += qs, this.markAsUpdated(), this
      }
      setTranslation(ss) {
        return this.setTranslationFromFloats(ss._x, ss._y, ss._z)
      }
      getTranslation() {
        return new ds(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(ss) {
        return ss.x = this._m[12], ss.y = this._m[13], ss.z = this._m[14], ss
      }
      removeRotationAndScaling() {
        const ss = this.m;
        return Os.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss[12], ss[13], ss[14], ss[15], this), this._updateIdentityStatus(0 === ss[12] && 0 === ss[13] && 0 === ss[14] && 1 === ss[15]), this
      }
      uL(ss) {
        ss.copyToArray(this._m);
        const Ms = ss;
        return this.updateFlag = Ms.updateFlag, this._updateIdentityStatus(Ms._isIdentity, Ms._isIdentityDirty, Ms._isIdentity3x2, Ms._isIdentity3x2Dirty), this
      }
      copyToArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, vs.c)(this, ss, Ms), this
      }
      multiply(ss) {
        const Ms = new Os;
        return this.multiplyToRef(ss, Ms), Ms
      }
      multiplyInPlace(ss) {
        const Ms = this._m,
          qs = ss.m;
        for (let Ps = 0; Ps < 16; Ps++) Ms[Ps] *= qs[Ps];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const ss = this._m;
        for (let Ms = 0; Ms < 16; Ms++) ss[Ms] *= Ms < 0 || arguments.length <= Ms ? void 0 : arguments[Ms];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        const Ps = Ms.pop(),
          as = this._m,
          Ys = Ps._m,
          bs = Ms;
        for (let gs = 0; gs < 16; gs++) Ys[gs] = as[gs] * bs[gs];
        return Ps.markAsUpdated(), Ps
      }
      multiplyToRef(ss, Ms) {
        return this._isIdentity ? (Ms.uL(ss), Ms) : ss._isIdentity ? (Ms.uL(this), Ms) : (this.multiplyToArray(ss, Ms._m, 0), Ms.markAsUpdated(), Ms)
      }
      multiplyToArray(ss, Ms, qs) {
        return (0, vs.o)(this, ss, Ms, qs), this
      }
      divide(ss) {
        return this.divideToRef(ss, new Os)
      }
      divideToRef(ss, Ms) {
        const qs = this._m,
          Ps = ss.m,
          as = Ms._m;
        for (let Ys = 0; Ys < 16; Ys++) as[Ys] = qs[Ys] / Ps[Ys];
        return Ms.markAsUpdated(), Ms
      }
      divideInPlace(ss) {
        const Ms = this._m,
          qs = ss.m;
        for (let Ps = 0; Ps < 16; Ps++) Ms[Ps] /= qs[Ps];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(ss) {
        const Ms = this._m,
          qs = ss.m;
        for (let Ps = 0; Ps < 16; Ps++) Ms[Ps] = Math.min(Ms[Ps], qs[Ps]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const ss = this._m;
        for (let Ms = 0; Ms < 16; Ms++) ss[Ms] = Math.min(ss[Ms], Ms < 0 || arguments.length <= Ms ? void 0 : arguments[Ms]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(ss) {
        const Ms = this._m,
          qs = ss.m;
        for (let Ps = 0; Ps < 16; Ps++) Ms[Ps] = Math.max(Ms[Ps], qs[Ps]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const ss = this._m;
        for (let Ms = 0; Ms < 16; Ms++) ss[Ms] = Math.max(ss[Ms], Ms < 0 || arguments.length <= Ms ? void 0 : arguments[Ms]);
        return this.markAsUpdated(), this
      }
      zJ() {
        return this.negateToRef(new Os)
      }
      negateInPlace() {
        const ss = this._m;
        for (let Ms = 0; Ms < 16; Ms++) ss[Ms] = -ss[Ms];
        return this.markAsUpdated(), this
      }
      negateToRef(ss) {
        const Ms = this._m,
          qs = ss._m;
        for (let Ps = 0; Ps < 16; Ps++) qs[Ps] = -Ms[Ps];
        return ss.markAsUpdated(), ss
      }
      equals(ss) {
        const Ms = ss;
        if (!Ms) return !1;
        if ((this._isIdentity || Ms._isIdentity) && !this._isIdentityDirty && !Ms._isIdentityDirty) return this._isIdentity && Ms._isIdentity;
        const qs = this.m,
          Ps = Ms.m;
        return qs[0] === Ps[0] && qs[1] === Ps[1] && qs[2] === Ps[2] && qs[3] === Ps[3] && qs[4] === Ps[4] && qs[5] === Ps[5] && qs[6] === Ps[6] && qs[7] === Ps[7] && qs[8] === Ps[8] && qs[9] === Ps[9] && qs[10] === Ps[10] && qs[11] === Ps[11] && qs[12] === Ps[12] && qs[13] === Ps[13] && qs[14] === Ps[14] && qs[15] === Ps[15]
      }
      equalsWithEpsilon(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = this._m,
          Ps = ss.m;
        for (let as = 0; as < 16; as++)
          if (!(0, gs.WithinEpsilon)(qs[as], Ps[as], Ms)) return !1;
        return !0
      }
      Izs() {
        const ss = this._m;
        for (let Ms = 0; Ms < 16; Ms++)
          if (ss[Ms] != (Ms < 0 || arguments.length <= Ms ? void 0 : arguments[Ms])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new Os)
      }
      floorToRef(ss) {
        const Ms = this._m,
          qs = ss._m;
        for (let Ps = 0; Ps < 16; Ps++) qs[Ps] = Math.floor(Ms[Ps]);
        return ss.markAsUpdated(), ss
      }
      fract() {
        return this.fractToRef(new Os)
      }
      fractToRef(ss) {
        const Ms = this._m,
          qs = ss._m;
        for (let Ps = 0; Ps < 16; Ps++) qs[Ps] = Ms[Ps] - Math.floor(Ms[Ps]);
        return ss.markAsUpdated(), ss
      }
      clone() {
        const ss = new Os;
        return ss.uL(this), ss
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let ss = zs(this._m[0]);
        for (let Ms = 1; Ms < 16; Ms++) ss = 397 * ss ^ zs(this._m[Ms]);
        return ss
      }
      decomposeToTransformNode(ss) {
        return ss.rotationQuaternion = ss.rotationQuaternion || new Bs, this.decompose(ss.oX, ss.rotationQuaternion, ss.position)
      }
      decompose(ss, Ms, qs, Ps) {
        let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return qs && qs.lqs(0), ss && ss.lqs(1), Ms && Ms.BPs(0, 0, 0, 1), !0;
        const Ys = this._m;
        if (qs && qs.BPs(Ys[12], Ys[13], Ys[14]), (ss = ss || is.uB[0]).x = Math.sqrt(Ys[0] * Ys[0] + Ys[1] * Ys[1] + Ys[2] * Ys[2]), ss.y = Math.sqrt(Ys[4] * Ys[4] + Ys[5] * Ys[5] + Ys[6] * Ys[6]), ss.z = Math.sqrt(Ys[8] * Ys[8] + Ys[9] * Ys[9] + Ys[10] * Ys[10]), Ps) {
          const Ms = (as ? Ps.absoluteScaling.x : Ps.oX.x) < 0 ? -1 : 1,
            qs = (as ? Ps.absoluteScaling.y : Ps.oX.y) < 0 ? -1 : 1,
            Ys = (as ? Ps.absoluteScaling.z : Ps.oX.z) < 0 ? -1 : 1;
          ss.x *= Ms, ss.y *= qs, ss.z *= Ys
        } else this.determinant() <= 0 && (ss.y *= -1);
        if (0 === ss._x || 0 === ss._y || 0 === ss._z) return Ms && Ms.BPs(0, 0, 0, 1), !1;
        if (Ms) {
          const qs = 1 / ss._x,
            Ps = 1 / ss._y,
            as = 1 / ss._z;
          Os.FromValuesToRef(Ys[0] * qs, Ys[1] * qs, Ys[2] * qs, 0, Ys[4] * Ps, Ys[5] * Ps, Ys[6] * Ps, 0, Ys[8] * as, Ys[9] * as, Ys[10] * as, 0, 0, 0, 0, 1, is.Matrix[0]), Bs.FromRotationMatrixToRef(is.Matrix[0], Ms)
        }
        return !0
      }
      getRow(ss) {
        if (ss < 0 || ss > 3) return null;
        const Ms = 4 * ss;
        return new os(this._m[Ms + 0], this._m[Ms + 1], this._m[Ms + 2], this._m[Ms + 3])
      }
      getRowToRef(ss, Ms) {
        if (ss >= 0 && ss <= 3) {
          const qs = 4 * ss;
          Ms.x = this._m[qs + 0], Ms.y = this._m[qs + 1], Ms.z = this._m[qs + 2], Ms.w = this._m[qs + 3]
        }
        return Ms
      }
      setRow(ss, Ms) {
        return this.setRowFromFloats(ss, Ms.x, Ms.y, Ms.z, Ms.w)
      }
      transpose() {
        const ss = new Os;
        return Os.TransposeToRef(this, ss), ss
      }
      transposeToRef(ss) {
        return Os.TransposeToRef(this, ss), ss
      }
      setRowFromFloats(ss, Ms, qs, Ps, as) {
        if (ss < 0 || ss > 3) return this;
        const Ys = 4 * ss;
        return this._m[Ys + 0] = Ms, this._m[Ys + 1] = qs, this._m[Ys + 2] = Ps, this._m[Ys + 3] = as, this.markAsUpdated(), this
      }
      scale(ss) {
        const Ms = new Os;
        return this.scaleToRef(ss, Ms), Ms
      }
      scaleToRef(ss, Ms) {
        for (let qs = 0; qs < 16; qs++) Ms._m[qs] = this._m[qs] * ss;
        return Ms.markAsUpdated(), Ms
      }
      scaleAndAddToRef(ss, Ms) {
        for (let qs = 0; qs < 16; qs++) Ms._m[qs] += this._m[qs] * ss;
        return Ms.markAsUpdated(), Ms
      }
      scaleInPlace(ss) {
        const Ms = this._m;
        for (let qs = 0; qs < 16; qs++) Ms[qs] *= ss;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(ss) {
        const Ms = is.Matrix[0];
        this.invertToRef(Ms), Ms.transposeToRef(ss);
        const qs = ss._m;
        return Os.FromValuesToRef(qs[0], qs[1], qs[2], 0, qs[4], qs[5], qs[6], 0, qs[8], qs[9], qs[10], 0, 0, 0, 0, 1, ss), ss
      }
      getRotationMatrix() {
        const ss = new Os;
        return this.getRotationMatrixToRef(ss), ss
      }
      getRotationMatrixToRef(ss) {
        const Ms = is.uB[0];
        if (!this.decompose(Ms)) return Os.IdentityToRef(ss), ss;
        const qs = this._m,
          Ps = 1 / Ms._x,
          as = 1 / Ms._y,
          Ys = 1 / Ms._z;
        return Os.FromValuesToRef(qs[0] * Ps, qs[1] * Ps, qs[2] * Ps, 0, qs[4] * as, qs[5] * as, qs[6] * as, 0, qs[8] * Ys, qs[9] * Ys, qs[10] * Ys, 0, 0, 0, 0, 1, ss), ss
      }
      toggleModelMatrixHandInPlace() {
        const ss = this._m;
        return ss[2] *= -1, ss[6] *= -1, ss[8] *= -1, ss[9] *= -1, ss[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const ss = this._m;
        return ss[8] *= -1, ss[9] *= -1, ss[10] *= -1, ss[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(ts, this), this
      }
      static FromArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = new Os;
        return Os.FromArrayToRef(ss, Ms, qs), qs
      }
      static FromArrayToRef(ss, Ms, qs) {
        for (let Ps = 0; Ps < 16; Ps++) qs._m[Ps] = ss[Ps + Ms];
        return qs.markAsUpdated(), qs
      }
      static FromFloat32ArrayToRefScaled(ss, Ms, qs, Ps) {
        return Ps._m[0] = ss[0 + Ms] * qs, Ps._m[1] = ss[1 + Ms] * qs, Ps._m[2] = ss[2 + Ms] * qs, Ps._m[3] = ss[3 + Ms] * qs, Ps._m[4] = ss[4 + Ms] * qs, Ps._m[5] = ss[5 + Ms] * qs, Ps._m[6] = ss[6 + Ms] * qs, Ps._m[7] = ss[7 + Ms] * qs, Ps._m[8] = ss[8 + Ms] * qs, Ps._m[9] = ss[9 + Ms] * qs, Ps._m[10] = ss[10 + Ms] * qs, Ps._m[11] = ss[11 + Ms] * qs, Ps._m[12] = ss[12 + Ms] * qs, Ps._m[13] = ss[13 + Ms] * qs, Ps._m[14] = ss[14 + Ms] * qs, Ps._m[15] = ss[15 + Ms] * qs, Ps.markAsUpdated(), Ps
      }
      static get IdentityReadOnly() {
        return Os._IdentityReadOnly
      }
      static FromValuesToRef(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is) {
        const Ds = is._m;
        Ds[0] = ss, Ds[1] = Ms, Ds[2] = qs, Ds[3] = Ps, Ds[4] = as, Ds[5] = Ys, Ds[6] = bs, Ds[7] = gs, Ds[8] = vs, Ds[9] = Fs, Ds[10] = zs, Ds[11] = Xs, Ds[12] = ds, Ds[13] = os, Ds[14] = Bs, Ds[15] = Os, is.markAsUpdated()
      }
      static FromValues(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, is) {
        const Ds = new Os,
          ts = Ds._m;
        return ts[0] = ss, ts[1] = Ms, ts[2] = qs, ts[3] = Ps, ts[4] = as, ts[5] = Ys, ts[6] = bs, ts[7] = gs, ts[8] = vs, ts[9] = Fs, ts[10] = zs, ts[11] = Xs, ts[12] = ds, ts[13] = os, ts[14] = Bs, ts[15] = is, Ds.markAsUpdated(), Ds
      }
      static Compose(ss, Ms, qs) {
        const Ps = new Os;
        return Os.ComposeToRef(ss, Ms, qs, Ps), Ps
      }
      static ComposeToRef(ss, Ms, qs, Ps) {
        const as = Ps._m,
          Ys = Ms._x,
          bs = Ms._y,
          gs = Ms._z,
          vs = Ms._w,
          Fs = Ys + Ys,
          zs = bs + bs,
          Xs = gs + gs,
          ds = Ys * Fs,
          os = Ys * zs,
          Bs = Ys * Xs,
          Os = bs * zs,
          is = bs * Xs,
          Ds = gs * Xs,
          ts = vs * Fs,
          Gs = vs * zs,
          Zs = vs * Xs,
          Us = ss._x,
          Qs = ss._y,
          Ws = ss._z;
        return as[0] = (1 - (Os + Ds)) * Us, as[1] = (os + Zs) * Us, as[2] = (Bs - Gs) * Us, as[3] = 0, as[4] = (os - Zs) * Qs, as[5] = (1 - (ds + Ds)) * Qs, as[6] = (is + ts) * Qs, as[7] = 0, as[8] = (Bs + Gs) * Ws, as[9] = (is - ts) * Ws, as[10] = (1 - (ds + Os)) * Ws, as[11] = 0, as[12] = qs._x, as[13] = qs._y, as[14] = qs._z, as[15] = 1, Ps.markAsUpdated(), Ps
      }
      static Identity() {
        const ss = Os.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return ss._updateIdentityStatus(!0), ss
      }
      static IdentityToRef(ss) {
        return Os.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ss), ss._updateIdentityStatus(!0), ss
      }
      static Zero() {
        const ss = Os.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return ss._updateIdentityStatus(!1), ss
      }
      static RotationX(ss) {
        const Ms = new Os;
        return Os.RotationXToRef(ss, Ms), Ms
      }
      static Invert(ss) {
        const Ms = new Os;
        return ss.invertToRef(Ms), Ms
      }
      static RotationXToRef(ss, Ms) {
        const qs = Math.sin(ss),
          Ps = Math.cos(ss);
        return Os.FromValuesToRef(1, 0, 0, 0, 0, Ps, qs, 0, 0, -qs, Ps, 0, 0, 0, 0, 1, Ms), Ms._updateIdentityStatus(1 === Ps && 0 === qs), Ms
      }
      static RotationY(ss) {
        const Ms = new Os;
        return Os.RotationYToRef(ss, Ms), Ms
      }
      static RotationYToRef(ss, Ms) {
        const qs = Math.sin(ss),
          Ps = Math.cos(ss);
        return Os.FromValuesToRef(Ps, 0, -qs, 0, 0, 1, 0, 0, qs, 0, Ps, 0, 0, 0, 0, 1, Ms), Ms._updateIdentityStatus(1 === Ps && 0 === qs), Ms
      }
      static RotationZ(ss) {
        const Ms = new Os;
        return Os.RotationZToRef(ss, Ms), Ms
      }
      static RotationZToRef(ss, Ms) {
        const qs = Math.sin(ss),
          Ps = Math.cos(ss);
        return Os.FromValuesToRef(Ps, qs, 0, 0, -qs, Ps, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Ms), Ms._updateIdentityStatus(1 === Ps && 0 === qs), Ms
      }
      static RotationAxis(ss, Ms) {
        const qs = new Os;
        return Os.RotationAxisToRef(ss, Ms, qs), qs
      }
      static RotationAxisToRef(ss, Ms, qs) {
        const Ps = Math.sin(-Ms),
          as = Math.cos(-Ms),
          Ys = 1 - as;
        ss = ss.normalizeToRef(is.uB[0]);
        const bs = qs._m;
        return bs[0] = ss._x * ss._x * Ys + as, bs[1] = ss._x * ss._y * Ys - ss._z * Ps, bs[2] = ss._x * ss._z * Ys + ss._y * Ps, bs[3] = 0, bs[4] = ss._y * ss._x * Ys + ss._z * Ps, bs[5] = ss._y * ss._y * Ys + as, bs[6] = ss._y * ss._z * Ys - ss._x * Ps, bs[7] = 0, bs[8] = ss._z * ss._x * Ys - ss._y * Ps, bs[9] = ss._z * ss._y * Ys + ss._x * Ps, bs[10] = ss._z * ss._z * Ys + as, bs[11] = 0, bs[12] = 0, bs[13] = 0, bs[14] = 0, bs[15] = 1, qs.markAsUpdated(), qs
      }
      static RotationAlignToRef(ss, Ms, qs) {
        let as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Ys = ds.Dot(Ms, ss),
          bs = qs._m;
        if (Ys < -1 + Ps.c) bs[0] = -1, bs[1] = 0, bs[2] = 0, bs[3] = 0, bs[4] = 0, bs[5] = as ? 1 : -1, bs[6] = 0, bs[7] = 0, bs[8] = 0, bs[9] = 0, bs[10] = as ? -1 : 1, bs[11] = 0;
        else {
          const qs = ds.Cross(Ms, ss),
            Ps = 1 / (1 + Ys);
          bs[0] = qs._x * qs._x * Ps + Ys, bs[1] = qs._y * qs._x * Ps - qs._z, bs[2] = qs._z * qs._x * Ps + qs._y, bs[3] = 0, bs[4] = qs._x * qs._y * Ps + qs._z, bs[5] = qs._y * qs._y * Ps + Ys, bs[6] = qs._z * qs._y * Ps - qs._x, bs[7] = 0, bs[8] = qs._x * qs._z * Ps - qs._y, bs[9] = qs._y * qs._z * Ps + qs._x, bs[10] = qs._z * qs._z * Ps + Ys, bs[11] = 0
        }
        return bs[12] = 0, bs[13] = 0, bs[14] = 0, bs[15] = 1, qs.markAsUpdated(), qs
      }
      static RotationYawPitchRoll(ss, Ms, qs) {
        const Ps = new Os;
        return Os.RotationYawPitchRollToRef(ss, Ms, qs, Ps), Ps
      }
      static RotationYawPitchRollToRef(ss, Ms, qs, Ps) {
        return Bs.RotationYawPitchRollToRef(ss, Ms, qs, is.Quaternion[0]), is.Quaternion[0].toRotationMatrix(Ps), Ps
      }
      static Scaling(ss, Ms, qs) {
        const Ps = new Os;
        return Os.ScalingToRef(ss, Ms, qs, Ps), Ps
      }
      static ScalingToRef(ss, Ms, qs, Ps) {
        return Os.FromValuesToRef(ss, 0, 0, 0, 0, Ms, 0, 0, 0, 0, qs, 0, 0, 0, 0, 1, Ps), Ps._updateIdentityStatus(1 === ss && 1 === Ms && 1 === qs), Ps
      }
      static Translation(ss, Ms, qs) {
        const Ps = new Os;
        return Os.TranslationToRef(ss, Ms, qs, Ps), Ps
      }
      static TranslationToRef(ss, Ms, qs, Ps) {
        return Os.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss, Ms, qs, 1, Ps), Ps._updateIdentityStatus(0 === ss && 0 === Ms && 0 === qs), Ps
      }
      static Lerp(ss, Ms, qs) {
        const Ps = new Os;
        return Os.LerpToRef(ss, Ms, qs, Ps), Ps
      }
      static LerpToRef(ss, Ms, qs, Ps) {
        const as = Ps._m,
          Ys = ss.m,
          bs = Ms.m;
        for (let gs = 0; gs < 16; gs++) as[gs] = Ys[gs] * (1 - qs) + bs[gs] * qs;
        return Ps.markAsUpdated(), Ps
      }
      static DecomposeLerp(ss, Ms, qs) {
        const Ps = new Os;
        return Os.DecomposeLerpToRef(ss, Ms, qs, Ps), Ps
      }
      static DecomposeLerpToRef(ss, Ms, qs, Ps) {
        const as = is.uB[0],
          Ys = is.Quaternion[0],
          bs = is.uB[1];
        ss.decompose(as, Ys, bs);
        const gs = is.uB[2],
          vs = is.Quaternion[1],
          Fs = is.uB[3];
        Ms.decompose(gs, vs, Fs);
        const zs = is.uB[4];
        ds.LerpToRef(as, gs, qs, zs);
        const Xs = is.Quaternion[2];
        Bs.SlerpToRef(Ys, vs, qs, Xs);
        const os = is.uB[5];
        return ds.LerpToRef(bs, Fs, qs, os), Os.ComposeToRef(zs, Xs, os, Ps), Ps
      }
      static LookAtLH(ss, Ms, qs) {
        const Ps = new Os;
        return Os.LookAtLHToRef(ss, Ms, qs, Ps), Ps
      }
      static LookAtLHToRef(ss, Ms, qs, Ps) {
        const as = is.uB[0],
          Ys = is.uB[1],
          bs = is.uB[2];
        Ms.subtractToRef(ss, bs), bs.normalize(), ds.CrossToRef(qs, bs, as);
        const gs = as.lengthSquared();
        0 === gs ? as.x = 1 : as.normalizeFromLength(Math.sqrt(gs)), ds.CrossToRef(bs, as, Ys), Ys.normalize();
        const vs = -ds.Dot(as, ss),
          Fs = -ds.Dot(Ys, ss),
          zs = -ds.Dot(bs, ss);
        return Os.FromValuesToRef(as._x, Ys._x, bs._x, 0, as._y, Ys._y, bs._y, 0, as._z, Ys._z, bs._z, 0, vs, Fs, zs, 1, Ps), Ps
      }
      static LookAtRH(ss, Ms, qs) {
        const Ps = new Os;
        return Os.LookAtRHToRef(ss, Ms, qs, Ps), Ps
      }
      static LookAtRHToRef(ss, Ms, qs, Ps) {
        const as = is.uB[0],
          Ys = is.uB[1],
          bs = is.uB[2];
        ss.subtractToRef(Ms, bs), bs.normalize(), ds.CrossToRef(qs, bs, as);
        const gs = as.lengthSquared();
        0 === gs ? as.x = 1 : as.normalizeFromLength(Math.sqrt(gs)), ds.CrossToRef(bs, as, Ys), Ys.normalize();
        const vs = -ds.Dot(as, ss),
          Fs = -ds.Dot(Ys, ss),
          zs = -ds.Dot(bs, ss);
        return Os.FromValuesToRef(as._x, Ys._x, bs._x, 0, as._y, Ys._y, bs._y, 0, as._z, Ys._z, bs._z, 0, vs, Fs, zs, 1, Ps), Ps
      }
      static LookDirectionLH(ss, Ms) {
        const qs = new Os;
        return Os.LookDirectionLHToRef(ss, Ms, qs), qs
      }
      static LookDirectionLHToRef(ss, Ms, qs) {
        const Ps = is.uB[0];
        Ps.uL(ss), Ps.scaleInPlace(-1);
        const as = is.uB[1];
        return ds.CrossToRef(Ms, Ps, as), Os.FromValuesToRef(as._x, as._y, as._z, 0, Ms._x, Ms._y, Ms._z, 0, Ps._x, Ps._y, Ps._z, 0, 0, 0, 0, 1, qs), qs
      }
      static LookDirectionRH(ss, Ms) {
        const qs = new Os;
        return Os.LookDirectionRHToRef(ss, Ms, qs), qs
      }
      static LookDirectionRHToRef(ss, Ms, qs) {
        const Ps = is.uB[2];
        return ds.CrossToRef(Ms, ss, Ps), Os.FromValuesToRef(Ps._x, Ps._y, Ps._z, 0, Ms._x, Ms._y, Ms._z, 0, ss._x, ss._y, ss._z, 0, 0, 0, 0, 1, qs), qs
      }
      static OrthoLH(ss, Ms, qs, Ps, as) {
        const Ys = new Os;
        return Os.OrthoLHToRef(ss, Ms, qs, Ps, Ys, as), Ys
      }
      static OrthoLHToRef(ss, Ms, qs, Ps, as, Ys) {
        const bs = 2 / ss,
          gs = 2 / Ms,
          vs = 2 / (Ps - qs),
          Fs = -(Ps + qs) / (Ps - qs);
        return Os.FromValuesToRef(bs, 0, 0, 0, 0, gs, 0, 0, 0, 0, vs, 0, 0, 0, Fs, 1, as), Ys && as.multiplyToRef(ts, as), as._updateIdentityStatus(1 === bs && 1 === gs && 1 === vs && 0 === Fs), as
      }
      static OrthoOffCenterLH(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = new Os;
        return Os.OrthoOffCenterLHToRef(ss, Ms, qs, Ps, as, Ys, gs, bs), gs
      }
      static OrthoOffCenterLHToRef(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        const vs = 2 / (Ms - ss),
          Fs = 2 / (Ps - qs),
          zs = 2 / (Ys - as),
          Xs = -(Ys + as) / (Ys - as),
          ds = (ss + Ms) / (ss - Ms),
          os = (Ps + qs) / (qs - Ps);
        return Os.FromValuesToRef(vs, 0, 0, 0, 0, Fs, 0, 0, 0, 0, zs, 0, ds, os, Xs, 1, bs), gs && bs.multiplyToRef(ts, bs), bs.markAsUpdated(), bs
      }
      static ObliqueOffCenterLHToRef(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
        const Xs = -bs * Math.cos(gs),
          ds = -bs * Math.sin(gs);
        return Os.TranslationToRef(0, 0, -vs, is.Matrix[1]), Os.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Xs, ds, 1, 0, 0, 0, 0, 1, is.Matrix[0]), is.Matrix[1].multiplyToRef(is.Matrix[0], is.Matrix[0]), Os.TranslationToRef(0, 0, vs, is.Matrix[1]), is.Matrix[0].multiplyToRef(is.Matrix[1], is.Matrix[0]), Os.OrthoOffCenterLHToRef(ss, Ms, qs, Ps, as, Ys, Fs, zs), is.Matrix[0].multiplyToRef(Fs, Fs), Fs
      }
      static OrthoOffCenterRH(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = new Os;
        return Os.OrthoOffCenterRHToRef(ss, Ms, qs, Ps, as, Ys, gs, bs), gs
      }
      static OrthoOffCenterRHToRef(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        return Os.OrthoOffCenterLHToRef(ss, Ms, qs, Ps, as, Ys, bs, gs), bs._m[10] *= -1, bs
      }
      static ObliqueOffCenterRHToRef(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
        const Xs = bs * Math.cos(gs),
          ds = bs * Math.sin(gs);
        return Os.TranslationToRef(0, 0, vs, is.Matrix[1]), Os.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Xs, ds, 1, 0, 0, 0, 0, 1, is.Matrix[0]), is.Matrix[1].multiplyToRef(is.Matrix[0], is.Matrix[0]), Os.TranslationToRef(0, 0, -vs, is.Matrix[1]), is.Matrix[0].multiplyToRef(is.Matrix[1], is.Matrix[0]), Os.OrthoOffCenterRHToRef(ss, Ms, qs, Ps, as, Ys, Fs, zs), is.Matrix[0].multiplyToRef(Fs, Fs), Fs
      }
      static PerspectiveLH(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const bs = new Os,
          gs = 2 * qs / ss,
          vs = 2 * qs / Ms,
          Fs = (Ps + qs) / (Ps - qs),
          zs = -2 * Ps * qs / (Ps - qs),
          Xs = Math.tan(Ys);
        return Os.FromValuesToRef(gs, 0, 0, 0, 0, vs, 0, Xs, 0, 0, Fs, 1, 0, 0, zs, 0, bs), as && bs.multiplyToRef(ts, bs), bs._updateIdentityStatus(!1), bs
      }
      static PerspectiveFovLH(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const gs = new Os;
        return Os.PerspectiveFovLHToRef(ss, Ms, qs, Ps, gs, !0, as, Ys, bs), gs
      }
      static PerspectiveFovLHToRef(ss, Ms, qs, Ps, as) {
        let Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bs = arguments.length > 6 ? arguments[6] : void 0,
          gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Fs = qs,
          zs = Ps,
          Xs = 1 / Math.tan(.5 * ss),
          ds = Ys ? Xs / Ms : Xs,
          os = Ys ? Xs : Xs * Ms,
          Bs = vs && 0 === Fs ? -1 : 0 !== zs ? (zs + Fs) / (zs - Fs) : 1,
          is = vs && 0 === Fs ? 2 * zs : 0 !== zs ? -2 * zs * Fs / (zs - Fs) : -2 * Fs,
          Ds = Math.tan(gs);
        return Os.FromValuesToRef(ds, 0, 0, 0, 0, os, 0, Ds, 0, 0, Bs, 1, 0, 0, is, 0, as), bs && as.multiplyToRef(ts, as), as._updateIdentityStatus(!1), as
      }
      static PerspectiveFovReverseLHToRef(ss, Ms, qs, Ps, as) {
        let Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bs = arguments.length > 6 ? arguments[6] : void 0,
          gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const vs = 1 / Math.tan(.5 * ss),
          Fs = Ys ? vs / Ms : vs,
          zs = Ys ? vs : vs * Ms,
          Xs = Math.tan(gs);
        return Os.FromValuesToRef(Fs, 0, 0, 0, 0, zs, 0, Xs, 0, 0, -qs, 1, 0, 0, 1, 0, as), bs && as.multiplyToRef(ts, as), as._updateIdentityStatus(!1), as
      }
      static PerspectiveFovRH(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const gs = new Os;
        return Os.PerspectiveFovRHToRef(ss, Ms, qs, Ps, gs, !0, as, Ys, bs), gs
      }
      static PerspectiveFovRHToRef(ss, Ms, qs, Ps, as) {
        let Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bs = arguments.length > 6 ? arguments[6] : void 0,
          gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          vs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Fs = qs,
          zs = Ps,
          Xs = 1 / Math.tan(.5 * ss),
          ds = Ys ? Xs / Ms : Xs,
          os = Ys ? Xs : Xs * Ms,
          Bs = vs && 0 === Fs ? 1 : 0 !== zs ? -(zs + Fs) / (zs - Fs) : -1,
          is = vs && 0 === Fs ? 2 * zs : 0 !== zs ? -2 * zs * Fs / (zs - Fs) : -2 * Fs,
          Ds = Math.tan(gs);
        return Os.FromValuesToRef(ds, 0, 0, 0, 0, os, 0, Ds, 0, 0, Bs, -1, 0, 0, is, 0, as), bs && as.multiplyToRef(ts, as), as._updateIdentityStatus(!1), as
      }
      static PerspectiveFovReverseRHToRef(ss, Ms, qs, Ps, as) {
        let Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bs = arguments.length > 6 ? arguments[6] : void 0,
          gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const vs = 1 / Math.tan(.5 * ss),
          Fs = Ys ? vs / Ms : vs,
          zs = Ys ? vs : vs * Ms,
          Xs = Math.tan(gs);
        return Os.FromValuesToRef(Fs, 0, 0, 0, 0, zs, 0, Xs, 0, 0, -qs, -1, 0, 0, -1, 0, as), bs && as.multiplyToRef(ts, as), as._updateIdentityStatus(!1), as
      }
      static GetFinalMatrix(ss, Ms, qs, Ps, as, Ys) {
        const bs = ss.width,
          gs = ss.height,
          vs = ss.x,
          Fs = ss.y,
          zs = Os.FromValues(bs / 2, 0, 0, 0, 0, -gs / 2, 0, 0, 0, 0, Ys - as, 0, vs + bs / 2, gs / 2 + Fs, as, 1),
          Xs = new Os;
        return Ms.multiplyToRef(qs, Xs), Xs.multiplyToRef(Ps, Xs), Xs.multiplyToRef(zs, Xs)
      }
      static GetAsMatrix2x2(ss) {
        const Ms = ss.m,
          qs = [Ms[0], Ms[1], Ms[4], Ms[5]];
        return Ys.d.MatrixUse64Bits ? qs : new Float32Array(qs)
      }
      static GetAsMatrix3x3(ss) {
        const Ms = ss.m,
          qs = [Ms[0], Ms[1], Ms[2], Ms[4], Ms[5], Ms[6], Ms[8], Ms[9], Ms[10]];
        return Ys.d.MatrixUse64Bits ? qs : new Float32Array(qs)
      }
      static Transpose(ss) {
        const Ms = new Os;
        return Os.TransposeToRef(ss, Ms), Ms
      }
      static TransposeToRef(ss, Ms) {
        const qs = ss.m,
          Ps = qs[0],
          as = qs[4],
          Ys = qs[8],
          bs = qs[12],
          gs = qs[1],
          vs = qs[5],
          Fs = qs[9],
          zs = qs[13],
          Xs = qs[2],
          ds = qs[6],
          os = qs[10],
          Bs = qs[14],
          Os = qs[3],
          is = qs[7],
          Ds = qs[11],
          ts = qs[15],
          Gs = Ms._m;
        return Gs[0] = Ps, Gs[1] = as, Gs[2] = Ys, Gs[3] = bs, Gs[4] = gs, Gs[5] = vs, Gs[6] = Fs, Gs[7] = zs, Gs[8] = Xs, Gs[9] = ds, Gs[10] = os, Gs[11] = Bs, Gs[12] = Os, Gs[13] = is, Gs[14] = Ds, Gs[15] = ts, Ms.markAsUpdated(), Ms._updateIdentityStatus(ss._isIdentity, ss._isIdentityDirty), Ms
      }
      static Reflection(ss) {
        const Ms = new Os;
        return Os.ReflectionToRef(ss, Ms), Ms
      }
      static ReflectionToRef(ss, Ms) {
        ss.normalize();
        const qs = ss.normal.x,
          Ps = ss.normal.y,
          as = ss.normal.z,
          Ys = -2 * qs,
          bs = -2 * Ps,
          gs = -2 * as;
        return Os.FromValuesToRef(Ys * qs + 1, bs * qs, gs * qs, 0, Ys * Ps, bs * Ps + 1, gs * Ps, 0, Ys * as, bs * as, gs * as + 1, 0, Ys * ss.d, bs * ss.d, gs * ss.d, 1, Ms), Ms
      }
      static FromXYZAxesToRef(ss, Ms, qs, Ps) {
        return Os.FromValuesToRef(ss._x, ss._y, ss._z, 0, Ms._x, Ms._y, Ms._z, 0, qs._x, qs._y, qs._z, 0, 0, 0, 0, 1, Ps), Ps
      }
      static FromQuaternionToRef(ss, Ms) {
        const qs = ss._x * ss._x,
          Ps = ss._y * ss._y,
          as = ss._z * ss._z,
          Ys = ss._x * ss._y,
          bs = ss._z * ss._w,
          gs = ss._z * ss._x,
          vs = ss._y * ss._w,
          Fs = ss._y * ss._z,
          zs = ss._x * ss._w;
        return Ms._m[0] = 1 - 2 * (Ps + as), Ms._m[1] = 2 * (Ys + bs), Ms._m[2] = 2 * (gs - vs), Ms._m[3] = 0, Ms._m[4] = 2 * (Ys - bs), Ms._m[5] = 1 - 2 * (as + qs), Ms._m[6] = 2 * (Fs + zs), Ms._m[7] = 0, Ms._m[8] = 2 * (gs + vs), Ms._m[9] = 2 * (Fs - zs), Ms._m[10] = 1 - 2 * (Ps + qs), Ms._m[11] = 0, Ms._m[12] = 0, Ms._m[13] = 0, Ms._m[14] = 0, Ms._m[15] = 1, Ms.markAsUpdated(), Ms
      }
    }
    Os._IdentityReadOnly = Os.Identity();
    class is {}
    is.uB = (0, as.f)(11, ds.Zero), is.Matrix = (0, as.f)(2, Os.Identity), is.Quaternion = (0, as.f)(3, Bs.Zero);
    class Ds {}
    Ds.Vector2 = (0, as.f)(3, Xs.Zero), Ds.uB = (0, as.f)(13, ds.Zero), Ds.Vector4 = (0, as.f)(3, os.Zero), Ds.Quaternion = (0, as.f)(3, Bs.Zero), Ds.Matrix = (0, as.f)(8, Os.Identity);
    const ts = Os.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let Gs = !1;

    function Zs() {
      Gs || (Gs = !0, Object.defineProperties(Xs.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ds.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(os.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Bs.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Os.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, Fs.e)("BABYLON.Vector2", Xs), (0, Fs.e)("BABYLON.Vector3", ds), (0, Fs.e)("BABYLON.Vector4", os), (0, Fs.e)("BABYLON.Matrix", Os))
    }
  },
  40093: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    const Ps = "undefined" !== typeof WeakRef;
    class as {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, Ms, qs, Ps)
      }
      initialize(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = Ms, this.target = qs, this.currentTarget = Ps, this
      }
    }
    class Ys {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = Ms, this.scope = qs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class bs {
      static FromPromise(ss, Ms) {
        const qs = new bs;
        return ss.then((ss => {
          qs.notifyObservers(ss)
        })).catch((ss => {
          if (!Ms) throw ss;
          Ms.notifyObservers(ss)
        })), qs
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Ms, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new as(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let Ms = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          qs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const as = new Ys(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        as.unregisterOnNextCall = qs, Ms ? this._observers.unshift(as) : this._observers.push(as), this._onObserverAdded && this._onObserverAdded(as), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(as, this._lastNotifiedValue);
        const bs = Ps ? new WeakRef(this) : {
          deref: () => this
        };
        return as._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Ms = bs.deref();
          Ms && (ss ? Ms.remove(as) : Ms._remove(as))
        }, as
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, Ms) {
        for (let qs = 0; qs < this._observers.length; qs++) {
          const Ps = this._observers[qs];
          if (!Ps._willBeUnregistered && (Ps.callback === ss && (!Ms || Ms === Ps.scope))) return this._deferUnregister(Ps), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const qs = this._observers.indexOf(ss);
        return -1 !== qs && (Ms && this._numObserversMarkedAsDeleted--, this._observers.splice(qs, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const Ys = this._eventState;
        Ys.mask = Ms, Ys.target = qs, Ys.currentTarget = Ps, Ys.skipNextObservers = !1, Ys.lastReturnValue = ss, Ys.userInfo = as;
        for (const bs of this._observers)
          if (!bs._willBeUnregistered && (bs.mask & Ms && (bs.unregisterOnNextCall && this._deferUnregister(bs), bs.scope ? Ys.lastReturnValue = bs.callback.apply(bs.scope, [ss, Ys]) : Ys.lastReturnValue = bs.callback(ss, Ys)), Ys.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Ms), ss._willBeUnregistered) return;
        const Ps = this._eventState;
        Ps.mask = qs, Ps.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(Ms, Ps)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const ss = this._observers.pop();
          ss && (ss._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const ss = new bs;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Ms of this._observers)
          if (Ms.mask & ss || Ms.mask === ss) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);