export const id = 290;
export const ids = [290];
export const modules = {
  40194: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(40199);
    class os {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    os.Instances = [], os.OnEnginesDisposedObservable = new ks.e, os._LastCreatedScene = null, os.UseFallbackTexture = !0, os.FallbackTexture = ""
  },
  40187: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks {
      static SetMatrixPrecision(ss) {
        if (ks.MatrixTrackPrecisionChange = !1, ss && !ks.MatrixUse64Bits && ks.MatrixTrackedMatrices)
          for (let Cs = 0; Cs < ks.MatrixTrackedMatrices.length; ++Cs) {
            const ss = ks.MatrixTrackedMatrices[Cs],
              ts = ss._m;
            ss._m = new Array(16);
            for (let Cs = 0; Cs < 16; ++Cs) ss._m[Cs] = ts[Cs]
          }
        ks.MatrixUse64Bits = ss, ks.MatrixCurrentType = ks.MatrixUse64Bits ? Array : Float32Array, ks.MatrixTrackedMatrices = null
      }
    }
    ks.MatrixUse64Bits = !1, ks.MatrixTrackPrecisionChange = !0, ks.MatrixCurrentType = Float32Array, ks.MatrixTrackedMatrices = []
  },
  40213: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      e: () => hs,
      h: () => zs,
      l: () => ks,
      m: () => Es,
      q: () => Ps
    });
    class ks {}

    function os(ss) {
      ss.updateFlag = ks._UpdateFlagSeed++
    }

    function Es(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const os = ss.xOs(),
        Es = Cs.xOs(),
        Ps = os[0],
        Os = os[1],
        zs = os[2],
        hs = os[3],
        ps = os[4],
        xs = os[5],
        Ds = os[6],
        qs = os[7],
        fs = os[8],
        Hs = os[9],
        Ts = os[10],
        Ms = os[11],
        ws = os[12],
        Xs = os[13],
        As = os[14],
        Ss = os[15],
        us = Es[0],
        ns = Es[1],
        vs = Es[2],
        ls = Es[3],
        Vs = Es[4],
        Gs = Es[5],
        as = Es[6],
        Fs = Es[7],
        Bs = Es[8],
        bs = Es[9],
        cs = Es[10],
        Ks = Es[11],
        Rs = Es[12],
        Ls = Es[13],
        gs = Es[14],
        Us = Es[15];
      ts[ks] = Ps * us + Os * Vs + zs * Bs + hs * Rs, ts[ks + 1] = Ps * ns + Os * Gs + zs * bs + hs * Ls, ts[ks + 2] = Ps * vs + Os * as + zs * cs + hs * gs, ts[ks + 3] = Ps * ls + Os * Fs + zs * Ks + hs * Us, ts[ks + 4] = ps * us + xs * Vs + Ds * Bs + qs * Rs, ts[ks + 5] = ps * ns + xs * Gs + Ds * bs + qs * Ls, ts[ks + 6] = ps * vs + xs * as + Ds * cs + qs * gs, ts[ks + 7] = ps * ls + xs * Fs + Ds * Ks + qs * Us, ts[ks + 8] = fs * us + Hs * Vs + Ts * Bs + Ms * Rs, ts[ks + 9] = fs * ns + Hs * Gs + Ts * bs + Ms * Ls, ts[ks + 10] = fs * vs + Hs * as + Ts * cs + Ms * gs, ts[ks + 11] = fs * ls + Hs * Fs + Ts * Ks + Ms * Us, ts[ks + 12] = ws * us + Xs * Vs + As * Bs + Ss * Rs, ts[ks + 13] = ws * ns + Xs * Gs + As * bs + Ss * Ls, ts[ks + 14] = ws * vs + Xs * as + As * cs + Ss * gs, ts[ks + 15] = ws * ls + Xs * Fs + As * Ks + Ss * Us
    }

    function Ps(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Es(ss, Cs, ts.xOs(), ks), os(ts)
    }

    function Os(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const ks = ss.xOs();
      Cs[ts] = ks[0], Cs[ts + 1] = ks[1], Cs[ts + 2] = ks[2], Cs[ts + 3] = ks[3], Cs[ts + 4] = ks[4], Cs[ts + 5] = ks[5], Cs[ts + 6] = ks[6], Cs[ts + 7] = ks[7], Cs[ts + 8] = ks[8], Cs[ts + 9] = ks[9], Cs[ts + 10] = ks[10], Cs[ts + 11] = ks[11], Cs[ts + 12] = ks[12], Cs[ts + 13] = ks[13], Cs[ts + 14] = ks[14], Cs[ts + 15] = ks[15]
    }

    function zs(ss, Cs) {
      const ts = hs(ss, Cs.xOs());
      return ts && os(Cs), ts
    }

    function hs(ss, Cs) {
      const ts = ss.xOs(),
        ks = ts[0],
        os = ts[1],
        Es = ts[2],
        Ps = ts[3],
        Os = ts[4],
        zs = ts[5],
        hs = ts[6],
        ps = ts[7],
        xs = ts[8],
        Ds = ts[9],
        qs = ts[10],
        fs = ts[11],
        Hs = ts[12],
        Ts = ts[13],
        Ms = ts[14],
        ws = ts[15],
        Xs = qs * ws - Ms * fs,
        As = Ds * ws - Ts * fs,
        Ss = Ds * Ms - Ts * qs,
        us = xs * ws - Hs * fs,
        ns = xs * Ms - qs * Hs,
        vs = xs * Ts - Hs * Ds,
        ls = +(zs * Xs - hs * As + ps * Ss),
        Vs = -(Os * Xs - hs * us + ps * ns),
        Gs = +(Os * As - zs * us + ps * vs),
        as = -(Os * Ss - zs * ns + hs * vs),
        Fs = ks * ls + os * Vs + Es * Gs + Ps * as;
      if (0 === Fs) return !1;
      const Bs = 1 / Fs,
        bs = hs * ws - Ms * ps,
        cs = zs * ws - Ts * ps,
        Ks = zs * Ms - Ts * hs,
        Rs = Os * ws - Hs * ps,
        Ls = Os * Ms - Hs * hs,
        gs = Os * Ts - Hs * zs,
        Us = hs * fs - qs * ps,
        ys = zs * fs - Ds * ps,
        Ws = zs * qs - Ds * hs,
        is = Os * fs - xs * ps,
        rs = Os * qs - xs * hs,
        Zs = Os * Ds - xs * zs,
        Qs = -(os * Xs - Es * As + Ps * Ss),
        Is = +(ks * Xs - Es * us + Ps * ns),
        Ys = -(ks * As - os * us + Ps * vs),
        ds = +(ks * Ss - os * ns + Es * vs),
        es = +(os * bs - Es * cs + Ps * Ks),
        Ns = -(ks * bs - Es * Rs + Ps * Ls),
        ms = +(ks * cs - os * Rs + Ps * gs),
        sC = -(ks * Ks - os * Ls + Es * gs),
        CC = -(os * Us - Es * ys + Ps * Ws),
        tC = +(ks * Us - Es * is + Ps * rs),
        kC = -(ks * ys - os * is + Ps * Zs),
        oC = +(ks * Ws - os * rs + Es * Zs);
      return Cs[0] = ls * Bs, Cs[1] = Qs * Bs, Cs[2] = es * Bs, Cs[3] = CC * Bs, Cs[4] = Vs * Bs, Cs[5] = Is * Bs, Cs[6] = Ns * Bs, Cs[7] = tC * Bs, Cs[8] = Gs * Bs, Cs[9] = Ys * Bs, Cs[10] = ms * Bs, Cs[11] = kC * Bs, Cs[12] = as * Bs, Cs[13] = ds * Bs, Cs[14] = sC * Bs, Cs[15] = oC * Bs, !0
    }
    ks._UpdateFlagSeed = 0
  },
  40170: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Hs,
      d: () => fs,
      g: () => As,
      j: () => Ms,
      n: () => xs,
      r: () => Ds,
      u: () => qs
    });
    var ks = ts(40179),
      os = ts(40182),
      Es = ts(40187),
      Ps = ts(40194),
      Os = ts(40206),
      zs = ts(40213),
      hs = ts(40220);
    const ps = ss => parseInt(ss.toString().replace(/\W/g, ""));
    class xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = ss, this.y = Cs
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let ss = ps(this.x);
        return ss = 397 * ss ^ ps(this.y), ss
      }
      toArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Cs] = this.x, ss[Cs + 1] = this.y, this
      }
      Vx(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xs.FromArrayToRef(ss, Cs, this), this
      }
      xOs() {
        return [this.x, this.y]
      }
      UW(ss) {
        return this.x = ss.x, this.y = ss.y, this
      }
      Bks(ss, Cs) {
        return this.x = ss, this.y = Cs, this
      }
      set(ss, Cs) {
        return this.Bks(ss, Cs)
      }
      tks(ss) {
        return this.Bks(ss, ss)
      }
      add(ss) {
        return new xs(this.x + ss.x, this.y + ss.y)
      }
      addToRef(ss, Cs) {
        return Cs.x = this.x + ss.x, Cs.y = this.y + ss.y, Cs
      }
      addInPlace(ss) {
        return this.x += ss.x, this.y += ss.y, this
      }
      addInPlaceFromFloats(ss, Cs) {
        return this.x += ss, this.y += Cs, this
      }
      addVector3(ss) {
        return new xs(this.x + ss.x, this.y + ss.y)
      }
      subtract(ss) {
        return new xs(this.x - ss.x, this.y - ss.y)
      }
      subtractToRef(ss, Cs) {
        return Cs.x = this.x - ss.x, Cs.y = this.y - ss.y, Cs
      }
      Sps(ss) {
        return this.x -= ss.x, this.y -= ss.y, this
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this
      }
      multiply(ss) {
        return new xs(this.x * ss.x, this.y * ss.y)
      }
      multiplyToRef(ss, Cs) {
        return Cs.x = this.x * ss.x, Cs.y = this.y * ss.y, Cs
      }
      multiplyByFloats(ss, Cs) {
        return new xs(this.x * ss, this.y * Cs)
      }
      divide(ss) {
        return new xs(this.x / ss.x, this.y / ss.y)
      }
      divideToRef(ss, Cs) {
        return Cs.x = this.x / ss.x, Cs.y = this.y / ss.y, Cs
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
      minimizeInPlaceFromFloats(ss, Cs) {
        return this.x = Math.min(ss, this.x), this.y = Math.min(Cs, this.y), this
      }
      maximizeInPlaceFromFloats(ss, Cs) {
        return this.x = Math.max(ss, this.x), this.y = Math.max(Cs, this.y), this
      }
      subtractFromFloats(ss, Cs) {
        return new xs(this.x - ss, this.y - Cs)
      }
      subtractFromFloatsToRef(ss, Cs, ts) {
        return ts.x = this.x - ss, ts.y = this.y - Cs, ts
      }
      lT() {
        return new xs(-this.x, -this.y)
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
        return new xs(this.x * ss, this.y * ss)
      }
      scaleToRef(ss, Cs) {
        return Cs.x = this.x * ss, Cs.y = this.y * ss, Cs
      }
      scaleAndAddToRef(ss, Cs) {
        return Cs.x += this.x * ss, Cs.y += this.y * ss, Cs
      }
      equals(ss) {
        return ss && this.x === ss.x && this.y === ss.y
      }
      equalsWithEpsilon(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.d;
        return ss && (0, Os.WithinEpsilon)(this.x, ss.x, Cs) && (0, Os.WithinEpsilon)(this.y, ss.y, Cs)
      }
      oxs(ss, Cs) {
        return this.x === ss && this.y === Cs
      }
      floor() {
        return new xs(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this.x), ss.y = Math.floor(this.y), ss
      }
      fract() {
        return new xs(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(ss) {
        return ss.x = this.x - Math.floor(this.x), ss.y = this.y - Math.floor(this.y), ss
      }
      rotate(ss) {
        return this.rotateToRef(ss, new xs)
      }
      rotateToRef(ss, Cs) {
        const ts = Math.cos(ss),
          ks = Math.sin(ss);
        return Cs.x = ts * this.x - ks * this.y, Cs.y = ks * this.x + ts * this.y, Cs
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
        const ss = new xs;
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const Cs = this.length();
        return 0 === Cs || 1 === Cs ? (ss.x = this.x, ss.y = this.y, ss) : this.scaleToRef(1 / Cs, ss)
      }
      clone() {
        return new xs(this.x, this.y)
      }
      dot(ss) {
        return this.x * ss.x + this.y * ss.y
      }
      static Zero() {
        return new xs(0, 0)
      }
      static One() {
        return new xs(1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new xs((0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Bks((0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs))
      }
      static get ZeroReadOnly() {
        return xs._ZeroReadOnly
      }
      static FromArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new xs(ss[Cs], ss[Cs + 1])
      }
      static FromArrayToRef(ss, Cs, ts) {
        return ts.x = ss[Cs], ts.y = ss[Cs + 1], ts
      }
      static FromFloatsToRef(ss, Cs, ts) {
        return ts.Bks(ss, Cs), ts
      }
      static CatmullRom(ss, Cs, ts, ks, os) {
        const Es = os * os,
          Ps = os * Es,
          Os = .5 * (2 * Cs.x + (-ss.x + ts.x) * os + (2 * ss.x - 5 * Cs.x + 4 * ts.x - ks.x) * Es + (-ss.x + 3 * Cs.x - 3 * ts.x + ks.x) * Ps),
          zs = .5 * (2 * Cs.y + (-ss.y + ts.y) * os + (2 * ss.y - 5 * Cs.y + 4 * ts.y - ks.y) * Es + (-ss.y + 3 * Cs.y - 3 * ts.y + ks.y) * Ps);
        return new xs(Os, zs)
      }
      static ClampToRef(ss, Cs, ts, ks) {
        return ks.x = (0, Os.Clamp)(ss.x, Cs.x, ts.x), ks.y = (0, Os.Clamp)(ss.y, Cs.y, ts.y), ks
      }
      static Clamp(ss, Cs, ts) {
        const ks = (0, Os.Clamp)(ss.x, Cs.x, ts.x),
          os = (0, Os.Clamp)(ss.y, Cs.y, ts.y);
        return new xs(ks, os)
      }
      static Hermite(ss, Cs, ts, ks, os) {
        const Es = os * os,
          Ps = os * Es,
          Os = 2 * Ps - 3 * Es + 1,
          zs = -2 * Ps + 3 * Es,
          hs = Ps - 2 * Es + os,
          ps = Ps - Es,
          Ds = ss.x * Os + ts.x * zs + Cs.x * hs + ks.x * ps,
          qs = ss.y * Os + ts.y * zs + Cs.y * hs + ks.y * ps;
        return new xs(Ds, qs)
      }
      static Hermite1stDerivative(ss, Cs, ts, ks, os) {
        return this.Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, new xs)
      }
      static Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es) {
        const Ps = os * os;
        return Es.x = 6 * (Ps - os) * ss.x + (3 * Ps - 4 * os + 1) * Cs.x + 6 * (-Ps + os) * ts.x + (3 * Ps - 2 * os) * ks.x, Es.y = 6 * (Ps - os) * ss.y + (3 * Ps - 4 * os + 1) * Cs.y + 6 * (-Ps + os) * ts.y + (3 * Ps - 2 * os) * ks.y, Es
      }
      static Lerp(ss, Cs, ts) {
        return xs.LerpToRef(ss, Cs, ts, new xs)
      }
      static LerpToRef(ss, Cs, ts, ks) {
        return ks.x = ss.x + (Cs.x - ss.x) * ts, ks.y = ss.y + (Cs.y - ss.y) * ts, ks
      }
      static Dot(ss, Cs) {
        return ss.x * Cs.x + ss.y * Cs.y
      }
      static Normalize(ss) {
        return xs.NormalizeToRef(ss, new xs)
      }
      static NormalizeToRef(ss, Cs) {
        return ss.normalizeToRef(Cs), Cs
      }
      static Minimize(ss, Cs) {
        const ts = ss.x < Cs.x ? ss.x : Cs.x,
          ks = ss.y < Cs.y ? ss.y : Cs.y;
        return new xs(ts, ks)
      }
      static Maximize(ss, Cs) {
        const ts = ss.x > Cs.x ? ss.x : Cs.x,
          ks = ss.y > Cs.y ? ss.y : Cs.y;
        return new xs(ts, ks)
      }
      static Transform(ss, Cs) {
        return xs.TransformToRef(ss, Cs, new xs)
      }
      static TransformToRef(ss, Cs, ts) {
        const ks = Cs.m,
          os = ss.x * ks[0] + ss.y * ks[4] + ks[12],
          Es = ss.x * ks[1] + ss.y * ks[5] + ks[13];
        return ts.x = os, ts.y = Es, ts
      }
      static PointInTriangle(ss, Cs, ts, ks) {
        const os = .5 * (-ts.y * ks.x + Cs.y * (-ts.x + ks.x) + Cs.x * (ts.y - ks.y) + ts.x * ks.y),
          Es = os < 0 ? -1 : 1,
          Ps = (Cs.y * ks.x - Cs.x * ks.y + (ks.y - Cs.y) * ss.x + (Cs.x - ks.x) * ss.y) * Es,
          Os = (Cs.x * ts.y - Cs.y * ts.x + (Cs.y - ts.y) * ss.x + (ts.x - Cs.x) * ss.y) * Es;
        return Ps > 0 && Os > 0 && Ps + Os < 2 * os * Es
      }
      static Distance(ss, Cs) {
        return Math.sqrt(xs.DistanceSquared(ss, Cs))
      }
      static DistanceSquared(ss, Cs) {
        const ts = ss.x - Cs.x,
          ks = ss.y - Cs.y;
        return ts * ts + ks * ks
      }
      static Center(ss, Cs) {
        return xs.CenterToRef(ss, Cs, new xs)
      }
      static CenterToRef(ss, Cs, ts) {
        return ts.Bks((ss.x + Cs.x) / 2, (ss.y + Cs.y) / 2)
      }
      static DistanceOfPointFromSegment(ss, Cs, ts) {
        const ks = xs.DistanceSquared(Cs, ts);
        if (0 === ks) return xs.Distance(ss, Cs);
        const os = ts.subtract(Cs),
          Es = Math.max(0, Math.min(1, xs.Dot(ss.subtract(Cs), os) / ks)),
          Ps = Cs.add(os.multiplyByFloats(Es, Es));
        return xs.Distance(ss, Ps)
      }
    }
    xs._V8PerformanceHack = new xs(.5, .5), xs._ZeroReadOnly = xs.Zero();
    class Ds {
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
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = ss, this._y = Cs, this._z = ts
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "pH"
      }
      getHashCode() {
        let ss = ps(this._x);
        return ss = 397 * ss ^ ps(this._y), ss = 397 * ss ^ ps(this._z), ss
      }
      xOs() {
        return [this._x, this._y, this._z]
      }
      toArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Cs] = this._x, ss[Cs + 1] = this._y, ss[Cs + 2] = this._z, this
      }
      Vx(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ds.FromArrayToRef(ss, Cs, this), this
      }
      toQuaternion() {
        return fs.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(ss, Cs, ts) {
        return this._x += ss, this._y += Cs, this._z += ts, this._isDirty = !0, this
      }
      add(ss) {
        return new Ds(this._x + ss._x, this._y + ss._y, this._z + ss._z)
      }
      addToRef(ss, Cs) {
        return Cs._x = this._x + ss._x, Cs._y = this._y + ss._y, Cs._z = this._z + ss._z, Cs._isDirty = !0, Cs
      }
      Sps(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._isDirty = !0, this
      }
      subtract(ss) {
        return new Ds(this._x - ss._x, this._y - ss._y, this._z - ss._z)
      }
      subtractToRef(ss, Cs) {
        return this.subtractFromFloatsToRef(ss._x, ss._y, ss._z, Cs)
      }
      subtractFromFloats(ss, Cs, ts) {
        return new Ds(this._x - ss, this._y - Cs, this._z - ts)
      }
      subtractFromFloatsToRef(ss, Cs, ts, ks) {
        return ks._x = this._x - ss, ks._y = this._y - Cs, ks._z = this._z - ts, ks._isDirty = !0, ks
      }
      lT() {
        return new Ds(-this._x, -this._y, -this._z)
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
        return new Ds(this._x * ss, this._y * ss, this._z * ss)
      }
      scaleToRef(ss, Cs) {
        return Cs._x = this._x * ss, Cs._y = this._y * ss, Cs._z = this._z * ss, Cs._isDirty = !0, Cs
      }
      getNormalToRef(ss) {
        const Cs = this.length();
        let ts = Math.acos(this._y / Cs);
        const ks = Math.atan2(this._z, this._x);
        ts > Math.PI / 2 ? ts -= Math.PI / 2 : ts += Math.PI / 2;
        const os = Cs * Math.sin(ts) * Math.cos(ks),
          Es = Cs * Math.cos(ts),
          Ps = Cs * Math.sin(ts) * Math.sin(ks);
        return ss.set(os, Es, Ps), ss
      }
      applyRotationQuaternionToRef(ss, Cs) {
        const ts = this._x,
          ks = this._y,
          os = this._z,
          Es = ss._x,
          Ps = ss._y,
          Os = ss._z,
          zs = ss._w,
          hs = 2 * (Ps * os - Os * ks),
          ps = 2 * (Os * ts - Es * os),
          xs = 2 * (Es * ks - Ps * ts);
        return Cs._x = ts + zs * hs + Ps * xs - Os * ps, Cs._y = ks + zs * ps + Os * hs - Es * xs, Cs._z = os + zs * xs + Es * ps - Ps * hs, Cs._isDirty = !0, Cs
      }
      applyRotationQuaternionInPlace(ss) {
        return this.applyRotationQuaternionToRef(ss, this)
      }
      applyRotationQuaternion(ss) {
        return this.applyRotationQuaternionToRef(ss, new Ds)
      }
      scaleAndAddToRef(ss, Cs) {
        return Cs._x += this._x * ss, Cs._y += this._y * ss, Cs._z += this._z * ss, Cs._isDirty = !0, Cs
      }
      projectOnPlane(ss, Cs) {
        return this.projectOnPlaneToRef(ss, Cs, new Ds)
      }
      projectOnPlaneToRef(ss, Cs, ts) {
        const ks = ss.normal,
          os = ss.d,
          Es = Ts.pH[0];
        this.subtractToRef(Cs, Es), Es.normalize();
        const Ps = Ds.Dot(Es, ks);
        if (Math.abs(Ps) < 1e-10) ts.tks(1 / 0);
        else {
          const ss = -(Ds.Dot(Cs, ks) + os) / Ps,
            Os = Es.scaleInPlace(ss);
          Cs.addToRef(Os, ts)
        }
        return ts
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z
      }
      equalsWithEpsilon(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.d;
        return ss && (0, Os.WithinEpsilon)(this._x, ss._x, Cs) && (0, Os.WithinEpsilon)(this._y, ss._y, Cs) && (0, Os.WithinEpsilon)(this._z, ss._z, Cs)
      }
      oxs(ss, Cs, ts) {
        return this._x === ss && this._y === Cs && this._z === ts
      }
      multiplyInPlace(ss) {
        return this._x *= ss._x, this._y *= ss._y, this._z *= ss._z, this._isDirty = !0, this
      }
      multiply(ss) {
        return this.multiplyByFloats(ss._x, ss._y, ss._z)
      }
      multiplyToRef(ss, Cs) {
        return Cs._x = this._x * ss._x, Cs._y = this._y * ss._y, Cs._z = this._z * ss._z, Cs._isDirty = !0, Cs
      }
      multiplyByFloats(ss, Cs, ts) {
        return new Ds(this._x * ss, this._y * Cs, this._z * ts)
      }
      divide(ss) {
        return new Ds(this._x / ss._x, this._y / ss._y, this._z / ss._z)
      }
      divideToRef(ss, Cs) {
        return Cs._x = this._x / ss._x, Cs._y = this._y / ss._y, Cs._z = this._z / ss._z, Cs._isDirty = !0, Cs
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
      minimizeInPlaceFromFloats(ss, Cs, ts) {
        return ss < this._x && (this.x = ss), Cs < this._y && (this.y = Cs), ts < this._z && (this.z = ts), this
      }
      maximizeInPlaceFromFloats(ss, Cs, ts) {
        return ss > this._x && (this.x = ss), Cs > this._y && (this.y = Cs), ts > this._z && (this.z = ts), this
      }
      isNonUniformWithinEpsilon(ss) {
        const Cs = Math.abs(this._x),
          ts = Math.abs(this._y);
        if (!(0, Os.WithinEpsilon)(Cs, ts, ss)) return !0;
        const ks = Math.abs(this._z);
        return !(0, Os.WithinEpsilon)(Cs, ks, ss) || !(0, Os.WithinEpsilon)(ts, ks, ss)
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
        return new Ds(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(ss) {
        return ss._x = this._x - Math.floor(this._x), ss._y = this._y - Math.floor(this._y), ss._z = this._z - Math.floor(this._z), ss._isDirty = !0, ss
      }
      fract() {
        return new Ds(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
        const Cs = Ts.pH[0].UW(this);
        return this.x = Cs[ss[0]], this.y = Cs[ss[1]], this.z = Cs[ss[2]], this
      }
      rotateByQuaternionToRef(ss, Cs) {
        return ss.toRotationMatrix(Ts.Matrix[0]), Ds.TransformCoordinatesToRef(this, Ts.Matrix[0], Cs), Cs
      }
      rotateByQuaternionAroundPointToRef(ss, Cs, ts) {
        return this.subtractToRef(Cs, Ts.pH[0]), Ts.pH[0].rotateByQuaternionToRef(ss, Ts.pH[0]), Cs.addToRef(Ts.pH[0], ts), ts
      }
      cross(ss) {
        return Ds.CrossToRef(this, ss, new Ds)
      }
      normalizeFromLength(ss) {
        return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
      }
      normalizeToNew() {
        return this.normalizeToRef(new Ds)
      }
      normalizeToRef(ss) {
        const Cs = this.length();
        return 0 === Cs || 1 === Cs ? (ss._x = this._x, ss._y = this._y, ss._z = this._z, ss._isDirty = !0, ss) : this.scaleToRef(1 / Cs, ss)
      }
      clone() {
        return new Ds(this._x, this._y, this._z)
      }
      UW(ss) {
        return this.Bks(ss._x, ss._y, ss._z)
      }
      Bks(ss, Cs, ts) {
        return this._x = ss, this._y = Cs, this._z = ts, this._isDirty = !0, this
      }
      set(ss, Cs, ts) {
        return this.Bks(ss, Cs, ts)
      }
      tks(ss) {
        return this._x = this._y = this._z = ss, this._isDirty = !0, this
      }
      static GetClipFactor(ss, Cs, ts, ks) {
        const os = Ds.Dot(ss, ts);
        return (os - ks) / (os - Ds.Dot(Cs, ts))
      }
      static GetAngleBetweenVectors(ss, Cs, ts) {
        const ks = ss.normalizeToRef(Ts.pH[1]),
          os = Cs.normalizeToRef(Ts.pH[2]);
        let Es = Ds.Dot(ks, os);
        Es = (0, Os.Clamp)(Es, -1, 1);
        const Ps = Math.acos(Es),
          zs = Ts.pH[3];
        return Ds.CrossToRef(ks, os, zs), Ds.Dot(zs, ts) > 0 ? isNaN(Ps) ? 0 : Ps : isNaN(Ps) ? -Math.PI : -Math.acos(Es)
      }
      static GetAngleBetweenVectorsOnPlane(ss, Cs, ts) {
        Ts.pH[0].UW(ss);
        const ks = Ts.pH[0];
        Ts.pH[1].UW(Cs);
        const os = Ts.pH[1];
        Ts.pH[2].UW(ts);
        const Es = Ts.pH[2],
          Ps = Ts.pH[3],
          zs = Ts.pH[4];
        ks.normalize(), os.normalize(), Es.normalize(), Ds.CrossToRef(Es, ks, Ps), Ds.CrossToRef(Ps, Es, zs);
        const hs = Math.atan2(Ds.Dot(os, Ps), Ds.Dot(os, zs));
        return (0, Os.NormalizeRadians)(hs)
      }
      static PitchYawRollToMoveBetweenPointsToRef(ss, Cs, ts) {
        const ks = Ms.pH[0];
        return Cs.subtractToRef(ss, ks), ts._y = Math.atan2(ks.x, ks.z) || 0, ts._x = Math.atan2(Math.sqrt(ks.x ** 2 + ks.z ** 2), ks.y) || 0, ts._z = 0, ts._isDirty = !0, ts
      }
      static PitchYawRollToMoveBetweenPoints(ss, Cs) {
        const ts = Ds.Zero();
        return Ds.PitchYawRollToMoveBetweenPointsToRef(ss, Cs, ts)
      }
      static SlerpToRef(ss, Cs, ts, os) {
        ts = (0, Os.Clamp)(ts, 0, 1);
        const Es = Ts.pH[0],
          Ps = Ts.pH[1];
        Es.UW(ss);
        const zs = Es.length();
        Es.normalizeFromLength(zs), Ps.UW(Cs);
        const hs = Ps.length();
        Ps.normalizeFromLength(hs);
        const ps = Ds.Dot(Es, Ps);
        let xs, qs;
        if (ps < 1 - ks.d) {
          const ss = Math.acos(ps),
            Cs = 1 / Math.sin(ss);
          xs = Math.sin((1 - ts) * ss) * Cs, qs = Math.sin(ts * ss) * Cs
        } else xs = 1 - ts, qs = ts;
        return Es.scaleInPlace(xs), Ps.scaleInPlace(qs), os.UW(Es).addInPlace(Ps), os.scaleInPlace((0, Os.Lerp)(zs, hs, ts)), os
      }
      static SmoothToRef(ss, Cs, ts, ks, os) {
        return Ds.SlerpToRef(ss, Cs, 0 === ks ? 1 : ts / ks, os), os
      }
      static FromArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ds(ss[Cs], ss[Cs + 1], ss[Cs + 2])
      }
      static FromFloatArray(ss, Cs) {
        return Ds.FromArray(ss, Cs)
      }
      static FromArrayToRef(ss, Cs, ts) {
        return ts._x = ss[Cs], ts._y = ss[Cs + 1], ts._z = ss[Cs + 2], ts._isDirty = !0, ts
      }
      static FromFloatArrayToRef(ss, Cs, ts) {
        return Ds.FromArrayToRef(ss, Cs, ts)
      }
      static FromFloatsToRef(ss, Cs, ts, ks) {
        return ks.Bks(ss, Cs, ts), ks
      }
      static Zero() {
        return new Ds(0, 0, 0)
      }
      static One() {
        return new Ds(1, 1, 1)
      }
      static Up() {
        return new Ds(0, 1, 0)
      }
      static get UpReadOnly() {
        return Ds._UpReadOnly
      }
      static get DownReadOnly() {
        return Ds._DownReadOnly
      }
      static get RightReadOnly() {
        return Ds._RightReadOnly
      }
      static get LeftReadOnly() {
        return Ds._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return Ds._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return Ds._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return Ds._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return Ds._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return Ds._ZeroReadOnly
      }
      static get OneReadOnly() {
        return Ds._OneReadOnly
      }
      static Down() {
        return new Ds(0, -1, 0)
      }
      static Forward() {
        return new Ds(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new Ds(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new Ds(1, 0, 0)
      }
      static Left() {
        return new Ds(-1, 0, 0)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ds((0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Bks((0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs))
      }
      static TransformCoordinates(ss, Cs) {
        const ts = Ds.Zero();
        return Ds.TransformCoordinatesToRef(ss, Cs, ts), ts
      }
      static TransformCoordinatesToRef(ss, Cs, ts) {
        return Ds.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, Cs, ts), ts
      }
      static TransformCoordinatesFromFloatsToRef(ss, Cs, ts, ks, os) {
        const Es = ks.m,
          Ps = ss * Es[0] + Cs * Es[4] + ts * Es[8] + Es[12],
          Os = ss * Es[1] + Cs * Es[5] + ts * Es[9] + Es[13],
          zs = ss * Es[2] + Cs * Es[6] + ts * Es[10] + Es[14],
          hs = 1 / (ss * Es[3] + Cs * Es[7] + ts * Es[11] + Es[15]);
        return os._x = Ps * hs, os._y = Os * hs, os._z = zs * hs, os._isDirty = !0, os
      }
      static TransformNormal(ss, Cs) {
        const ts = Ds.Zero();
        return Ds.TransformNormalToRef(ss, Cs, ts), ts
      }
      static TransformNormalToRef(ss, Cs, ts) {
        return this.TransformNormalFromFloatsToRef(ss._x, ss._y, ss._z, Cs, ts), ts
      }
      static TransformNormalFromFloatsToRef(ss, Cs, ts, ks, os) {
        const Es = ks.m;
        return os._x = ss * Es[0] + Cs * Es[4] + ts * Es[8], os._y = ss * Es[1] + Cs * Es[5] + ts * Es[9], os._z = ss * Es[2] + Cs * Es[6] + ts * Es[10], os._isDirty = !0, os
      }
      static CatmullRom(ss, Cs, ts, ks, os) {
        const Es = os * os,
          Ps = os * Es,
          Os = .5 * (2 * Cs._x + (-ss._x + ts._x) * os + (2 * ss._x - 5 * Cs._x + 4 * ts._x - ks._x) * Es + (-ss._x + 3 * Cs._x - 3 * ts._x + ks._x) * Ps),
          zs = .5 * (2 * Cs._y + (-ss._y + ts._y) * os + (2 * ss._y - 5 * Cs._y + 4 * ts._y - ks._y) * Es + (-ss._y + 3 * Cs._y - 3 * ts._y + ks._y) * Ps),
          hs = .5 * (2 * Cs._z + (-ss._z + ts._z) * os + (2 * ss._z - 5 * Cs._z + 4 * ts._z - ks._z) * Es + (-ss._z + 3 * Cs._z - 3 * ts._z + ks._z) * Ps);
        return new Ds(Os, zs, hs)
      }
      static Clamp(ss, Cs, ts) {
        const ks = new Ds;
        return Ds.ClampToRef(ss, Cs, ts, ks), ks
      }
      static ClampToRef(ss, Cs, ts, ks) {
        let os = ss._x;
        os = os > ts._x ? ts._x : os, os = os < Cs._x ? Cs._x : os;
        let Es = ss._y;
        Es = Es > ts._y ? ts._y : Es, Es = Es < Cs._y ? Cs._y : Es;
        let Ps = ss._z;
        return Ps = Ps > ts._z ? ts._z : Ps, Ps = Ps < Cs._z ? Cs._z : Ps, ks.Bks(os, Es, Ps), ks
      }
      static CheckExtends(ss, Cs, ts) {
        Cs.minimizeInPlace(ss), ts.maximizeInPlace(ss)
      }
      static Hermite(ss, Cs, ts, ks, os) {
        const Es = os * os,
          Ps = os * Es,
          Os = 2 * Ps - 3 * Es + 1,
          zs = -2 * Ps + 3 * Es,
          hs = Ps - 2 * Es + os,
          ps = Ps - Es,
          xs = ss._x * Os + ts._x * zs + Cs._x * hs + ks._x * ps,
          qs = ss._y * Os + ts._y * zs + Cs._y * hs + ks._y * ps,
          fs = ss._z * Os + ts._z * zs + Cs._z * hs + ks._z * ps;
        return new Ds(xs, qs, fs)
      }
      static Hermite1stDerivative(ss, Cs, ts, ks, os) {
        const Es = new Ds;
        return this.Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es), Es
      }
      static Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es) {
        const Ps = os * os;
        return Es._x = 6 * (Ps - os) * ss._x + (3 * Ps - 4 * os + 1) * Cs._x + 6 * (-Ps + os) * ts._x + (3 * Ps - 2 * os) * ks._x, Es._y = 6 * (Ps - os) * ss._y + (3 * Ps - 4 * os + 1) * Cs._y + 6 * (-Ps + os) * ts._y + (3 * Ps - 2 * os) * ks._y, Es._z = 6 * (Ps - os) * ss._z + (3 * Ps - 4 * os + 1) * Cs._z + 6 * (-Ps + os) * ts._z + (3 * Ps - 2 * os) * ks._z, Es._isDirty = !0, Es
      }
      static Lerp(ss, Cs, ts) {
        const ks = new Ds(0, 0, 0);
        return Ds.LerpToRef(ss, Cs, ts, ks), ks
      }
      static LerpToRef(ss, Cs, ts, ks) {
        return ks._x = ss._x + (Cs._x - ss._x) * ts, ks._y = ss._y + (Cs._y - ss._y) * ts, ks._z = ss._z + (Cs._z - ss._z) * ts, ks._isDirty = !0, ks
      }
      static Dot(ss, Cs) {
        return ss._x * Cs._x + ss._y * Cs._y + ss._z * Cs._z
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z
      }
      static Cross(ss, Cs) {
        const ts = new Ds;
        return Ds.CrossToRef(ss, Cs, ts), ts
      }
      static CrossToRef(ss, Cs, ts) {
        const ks = ss._y * Cs._z - ss._z * Cs._y,
          os = ss._z * Cs._x - ss._x * Cs._z,
          Es = ss._x * Cs._y - ss._y * Cs._x;
        return ts.Bks(ks, os, Es), ts
      }
      static Normalize(ss) {
        const Cs = Ds.Zero();
        return Ds.NormalizeToRef(ss, Cs), Cs
      }
      static NormalizeToRef(ss, Cs) {
        return ss.normalizeToRef(Cs), Cs
      }
      static Project(ss, Cs, ts, ks) {
        const os = new Ds;
        return Ds.ProjectToRef(ss, Cs, ts, ks, os), os
      }
      static ProjectToRef(ss, Cs, ts, ks, os) {
        const Es = ks.width,
          Os = ks.height,
          zs = ks.x,
          hs = ks.y,
          ps = Ts.Matrix[1],
          xs = Ps.e.LastCreatedEngine?.isNDCHalfZRange,
          qs = xs ? 1 : .5,
          fs = xs ? 0 : .5;
        Hs.FromValuesToRef(Es / 2, 0, 0, 0, 0, -Os / 2, 0, 0, 0, 0, qs, 0, zs + Es / 2, Os / 2 + hs, fs, 1, ps);
        const Ms = Ts.Matrix[0];
        return Cs.multiplyToRef(ts, Ms), Ms.multiplyToRef(ps, Ms), Ds.TransformCoordinatesToRef(ss, Ms, os), os
      }
      static Reflect(ss, Cs) {
        return this.ReflectToRef(ss, Cs, new Ds)
      }
      static ReflectToRef(ss, Cs, ts) {
        const ks = Ms.pH[0];
        return ks.UW(Cs).scaleInPlace(2 * Ds.Dot(ss, Cs)), ts.UW(ss).Sps(ks)
      }
      static UnprojectFromTransform(ss, Cs, ts, ks, os) {
        return this.Unproject(ss, Cs, ts, ks, os, Hs.IdentityReadOnly)
      }
      static Unproject(ss, Cs, ts, ks, os, Es) {
        const Ps = new Ds;
        return Ds.UnprojectToRef(ss, Cs, ts, ks, os, Es, Ps), Ps
      }
      static UnprojectToRef(ss, Cs, ts, ks, os, Es, Ps) {
        return Ds.UnprojectFloatsToRef(ss._x, ss._y, ss._z, Cs, ts, ks, os, Es, Ps), Ps
      }
      static UnprojectFloatsToRef(ss, Cs, ts, ks, os, Es, Os, zs, hs) {
        const ps = Ts.Matrix[0];
        Es.multiplyToRef(Os, ps), ps.multiplyToRef(zs, ps), ps.invert();
        const xs = Ts.pH[0];
        return xs.x = ss / ks * 2 - 1, xs.y = -(Cs / os * 2 - 1), Ps.e.LastCreatedEngine?.isNDCHalfZRange ? xs.z = ts : xs.z = 2 * ts - 1, Ds.TransformCoordinatesToRef(xs, ps, hs), hs
      }
      static Minimize(ss, Cs) {
        const ts = new Ds;
        return ts.UW(ss), ts.minimizeInPlace(Cs), ts
      }
      static Maximize(ss, Cs) {
        const ts = new Ds;
        return ts.UW(ss), ts.maximizeInPlace(Cs), ts
      }
      static Distance(ss, Cs) {
        return Math.sqrt(Ds.DistanceSquared(ss, Cs))
      }
      static DistanceSquared(ss, Cs) {
        const ts = ss._x - Cs._x,
          ks = ss._y - Cs._y,
          os = ss._z - Cs._z;
        return ts * ts + ks * ks + os * os
      }
      static ProjectOnTriangleToRef(ss, Cs, ts, os, Es) {
        const Ps = Ts.pH[0],
          zs = Ts.pH[1],
          hs = Ts.pH[2],
          ps = Ts.pH[3],
          xs = Ts.pH[4];
        ts.subtractToRef(Cs, Ps), os.subtractToRef(Cs, zs), os.subtractToRef(ts, hs);
        const qs = Ps.length(),
          fs = zs.length(),
          Hs = hs.length();
        if (qs < ks.d || fs < ks.d || Hs < ks.d) return Es.UW(Cs), Ds.Distance(ss, Cs);
        ss.subtractToRef(Cs, xs), Ds.CrossToRef(Ps, zs, ps);
        const Ms = ps.length();
        if (Ms < ks.d) return Es.UW(Cs), Ds.Distance(ss, Cs);
        ps.normalizeFromLength(Ms);
        let ws = xs.length();
        if (ws < ks.d) return Es.UW(Cs), 0;
        xs.normalizeFromLength(ws);
        const Xs = Ds.Dot(ps, xs),
          As = Ts.pH[5],
          Ss = Ts.pH[6];
        As.UW(ps).scaleInPlace(-ws * Xs), Ss.UW(ss).addInPlace(As);
        const us = Ts.pH[4],
          ns = Ts.pH[5],
          vs = Ts.pH[7],
          ls = Ts.pH[8];
        us.UW(Ps).scaleInPlace(1 / qs), ls.UW(zs).scaleInPlace(1 / fs), us.addInPlace(ls).scaleInPlace(-1), ns.UW(Ps).scaleInPlace(-1 / qs), ls.UW(hs).scaleInPlace(1 / Hs), ns.addInPlace(ls).scaleInPlace(-1), vs.UW(hs).scaleInPlace(-1 / Hs), ls.UW(zs).scaleInPlace(-1 / fs), vs.addInPlace(ls).scaleInPlace(-1);
        const Vs = Ts.pH[9];
        let Gs;
        Vs.UW(Ss).Sps(Cs), Ds.CrossToRef(us, Vs, ls), Gs = Ds.Dot(ls, ps);
        const as = Gs;
        Vs.UW(Ss).Sps(ts), Ds.CrossToRef(ns, Vs, ls), Gs = Ds.Dot(ls, ps);
        const Fs = Gs;
        Vs.UW(Ss).Sps(os), Ds.CrossToRef(vs, Vs, ls), Gs = Ds.Dot(ls, ps);
        const Bs = Gs,
          bs = Ts.pH[10];
        let cs, Ks;
        as > 0 && Fs < 0 ? (bs.UW(Ps), cs = Cs, Ks = ts) : Fs > 0 && Bs < 0 ? (bs.UW(hs), cs = ts, Ks = os) : (bs.UW(zs).scaleInPlace(-1), cs = os, Ks = Cs);
        const Rs = Ts.pH[9],
          Ls = Ts.pH[4];
        cs.subtractToRef(Ss, ls), Ks.subtractToRef(Ss, Rs), Ds.CrossToRef(ls, Rs, Ls);
        if (!(Ds.Dot(Ls, ps) < 0)) return Es.UW(Ss), Math.abs(ws * Xs);
        const gs = Ts.pH[5];
        Ds.CrossToRef(bs, Ls, gs), gs.normalize();
        const Us = Ts.pH[9];
        Us.UW(cs).Sps(Ss);
        const ys = Us.length();
        if (ys < ks.d) return Es.UW(cs), Ds.Distance(ss, cs);
        Us.normalizeFromLength(ys);
        const Ws = Ds.Dot(gs, Us),
          is = Ts.pH[7];
        is.UW(Ss).addInPlace(gs.scaleInPlace(ys * Ws)), ls.UW(is).Sps(cs), ws = bs.length(), bs.normalizeFromLength(ws);
        let rs = Ds.Dot(ls, bs) / Math.max(ws, ks.d);
        return rs = (0, Os.Clamp)(rs, 0, 1), is.UW(cs).addInPlace(bs.scaleInPlace(rs * ws)), Es.UW(is), Ds.Distance(ss, is)
      }
      static Center(ss, Cs) {
        return Ds.CenterToRef(ss, Cs, Ds.Zero())
      }
      static CenterToRef(ss, Cs, ts) {
        return ts.Bks((ss._x + Cs._x) / 2, (ss._y + Cs._y) / 2, (ss._z + Cs._z) / 2)
      }
      static RotationFromAxis(ss, Cs, ts) {
        const ks = new Ds;
        return Ds.RotationFromAxisToRef(ss, Cs, ts, ks), ks
      }
      static RotationFromAxisToRef(ss, Cs, ts, ks) {
        const os = Ts.Quaternion[0];
        return fs.RotationQuaternionFromAxisToRef(ss, Cs, ts, os), os.toEulerAnglesToRef(ks), ks
      }
    }
    Ds._V8PerformanceHack = new Ds(.5, .5, .5), Ds._UpReadOnly = Ds.Up(), Ds._DownReadOnly = Ds.Down(), Ds._LeftHandedForwardReadOnly = Ds.Forward(!1), Ds._RightHandedForwardReadOnly = Ds.Forward(!0), Ds._LeftHandedBackwardReadOnly = Ds.Backward(!1), Ds._RightHandedBackwardReadOnly = Ds.Backward(!0), Ds._RightReadOnly = Ds.Right(), Ds._LeftReadOnly = Ds.Left(), Ds._ZeroReadOnly = Ds.Zero(), Ds._OneReadOnly = Ds.One();
    class qs {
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
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = ss, this._y = Cs, this._z = ts, this._w = ks
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let ss = ps(this._x);
        return ss = 397 * ss ^ ps(this._y), ss = 397 * ss ^ ps(this._z), ss = 397 * ss ^ ps(this._w), ss
      }
      xOs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss, Cs) {
        return void 0 === Cs && (Cs = 0), ss[Cs] = this._x, ss[Cs + 1] = this._y, ss[Cs + 2] = this._z, ss[Cs + 3] = this._w, this
      }
      Vx(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return qs.FromArrayToRef(ss, Cs, this), this
      }
      addInPlace(ss) {
        return this.x += ss._x, this.y += ss._y, this.z += ss._z, this.w += ss._w, this
      }
      addInPlaceFromFloats(ss, Cs, ts, ks) {
        return this.x += ss, this.y += Cs, this.z += ts, this.w += ks, this
      }
      add(ss) {
        return new qs(this._x + ss.x, this._y + ss.y, this._z + ss.z, this._w + ss.w)
      }
      addToRef(ss, Cs) {
        return Cs.x = this._x + ss.x, Cs.y = this._y + ss.y, Cs.z = this._z + ss.z, Cs.w = this._w + ss.w, Cs
      }
      Sps(ss) {
        return this.x -= ss.x, this.y -= ss.y, this.z -= ss.z, this.w -= ss.w, this
      }
      subtract(ss) {
        return new qs(this._x - ss.x, this._y - ss.y, this._z - ss.z, this._w - ss.w)
      }
      subtractToRef(ss, Cs) {
        return Cs.x = this._x - ss.x, Cs.y = this._y - ss.y, Cs.z = this._z - ss.z, Cs.w = this._w - ss.w, Cs
      }
      subtractFromFloats(ss, Cs, ts, ks) {
        return new qs(this._x - ss, this._y - Cs, this._z - ts, this._w - ks)
      }
      subtractFromFloatsToRef(ss, Cs, ts, ks, os) {
        return os.x = this._x - ss, os.y = this._y - Cs, os.z = this._z - ts, os.w = this._w - ks, os
      }
      lT() {
        return new qs(-this._x, -this._y, -this._z, -this._w)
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
        return new qs(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, Cs) {
        return Cs.x = this._x * ss, Cs.y = this._y * ss, Cs.z = this._z * ss, Cs.w = this._w * ss, Cs
      }
      scaleAndAddToRef(ss, Cs) {
        return Cs.x += this._x * ss, Cs.y += this._y * ss, Cs.z += this._z * ss, Cs.w += this._w * ss, Cs
      }
      equals(ss) {
        return ss && this._x === ss.x && this._y === ss.y && this._z === ss.z && this._w === ss.w
      }
      equalsWithEpsilon(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.d;
        return ss && (0, Os.WithinEpsilon)(this._x, ss.x, Cs) && (0, Os.WithinEpsilon)(this._y, ss.y, Cs) && (0, Os.WithinEpsilon)(this._z, ss.z, Cs) && (0, Os.WithinEpsilon)(this._w, ss.w, Cs)
      }
      oxs(ss, Cs, ts, ks) {
        return this._x === ss && this._y === Cs && this._z === ts && this._w === ks
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this.z *= ss.z, this.w *= ss.w, this
      }
      multiply(ss) {
        return new qs(this._x * ss.x, this._y * ss.y, this._z * ss.z, this._w * ss.w)
      }
      multiplyToRef(ss, Cs) {
        return Cs.x = this._x * ss.x, Cs.y = this._y * ss.y, Cs.z = this._z * ss.z, Cs.w = this._w * ss.w, Cs
      }
      multiplyByFloats(ss, Cs, ts, ks) {
        return new qs(this._x * ss, this._y * Cs, this._z * ts, this._w * ks)
      }
      divide(ss) {
        return new qs(this._x / ss.x, this._y / ss.y, this._z / ss.z, this._w / ss.w)
      }
      divideToRef(ss, Cs) {
        return Cs.x = this._x / ss.x, Cs.y = this._y / ss.y, Cs.z = this._z / ss.z, Cs.w = this._w / ss.w, Cs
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
      minimizeInPlaceFromFloats(ss, Cs, ts, ks) {
        return this.x = Math.min(ss, this._x), this.y = Math.min(Cs, this._y), this.z = Math.min(ts, this._z), this.w = Math.min(ks, this._w), this
      }
      maximizeInPlaceFromFloats(ss, Cs, ts, ks) {
        return this.x = Math.max(ss, this._x), this.y = Math.max(Cs, this._y), this.z = Math.max(ts, this._z), this.w = Math.max(ks, this._w), this
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this._x), ss.y = Math.floor(this._y), ss.z = Math.floor(this._z), ss.w = Math.floor(this._w), ss
      }
      floor() {
        return new qs(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(ss) {
        return ss.x = this._x - Math.floor(this._x), ss.y = this._y - Math.floor(this._y), ss.z = this._z - Math.floor(this._z), ss.w = this._w - Math.floor(this._w), ss
      }
      fract() {
        return new qs(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
        return this.normalizeToRef(new qs)
      }
      normalizeToRef(ss) {
        const Cs = this.length();
        return 0 === Cs || 1 === Cs ? (ss.x = this._x, ss.y = this._y, ss.z = this._z, ss.w = this._w, ss) : this.scaleToRef(1 / Cs, ss)
      }
      toVector3() {
        return new Ds(this._x, this._y, this._z)
      }
      clone() {
        return new qs(this._x, this._y, this._z, this._w)
      }
      UW(ss) {
        return this.x = ss.x, this.y = ss.y, this.z = ss.z, this.w = ss.w, this
      }
      Bks(ss, Cs, ts, ks) {
        return this.x = ss, this.y = Cs, this.z = ts, this.w = ks, this
      }
      set(ss, Cs, ts, ks) {
        return this.Bks(ss, Cs, ts, ks)
      }
      tks(ss) {
        return this.x = this.y = this.z = this.w = ss, this
      }
      dot(ss) {
        return this._x * ss.x + this._y * ss.y + this._z * ss.z + this._w * ss.w
      }
      static FromArray(ss, Cs) {
        return Cs || (Cs = 0), new qs(ss[Cs], ss[Cs + 1], ss[Cs + 2], ss[Cs + 3])
      }
      static FromArrayToRef(ss, Cs, ts) {
        return ts.x = ss[Cs], ts.y = ss[Cs + 1], ts.z = ss[Cs + 2], ts.w = ss[Cs + 3], ts
      }
      static FromFloatArrayToRef(ss, Cs, ts) {
        return qs.FromArrayToRef(ss, Cs, ts), ts
      }
      static FromFloatsToRef(ss, Cs, ts, ks, os) {
        return os.x = ss, os.y = Cs, os.z = ts, os.w = ks, os
      }
      static Zero() {
        return new qs(0, 0, 0, 0)
      }
      static One() {
        return new qs(1, 1, 1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new qs((0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        return ts.x = (0, Os.RandomRange)(ss, Cs), ts.y = (0, Os.RandomRange)(ss, Cs), ts.z = (0, Os.RandomRange)(ss, Cs), ts.w = (0, Os.RandomRange)(ss, Cs), ts
      }
      static Clamp(ss, Cs, ts) {
        return qs.ClampToRef(ss, Cs, ts, new qs)
      }
      static ClampToRef(ss, Cs, ts, ks) {
        return ks.x = (0, Os.Clamp)(ss.x, Cs.x, ts.x), ks.y = (0, Os.Clamp)(ss.y, Cs.y, ts.y), ks.z = (0, Os.Clamp)(ss.z, Cs.z, ts.z), ks.w = (0, Os.Clamp)(ss.w, Cs.w, ts.w), ks
      }
      static CheckExtends(ss, Cs, ts) {
        Cs.minimizeInPlace(ss), ts.maximizeInPlace(ss)
      }
      static get ZeroReadOnly() {
        return qs._ZeroReadOnly
      }
      static Normalize(ss) {
        return qs.NormalizeToRef(ss, new qs)
      }
      static NormalizeToRef(ss, Cs) {
        return ss.normalizeToRef(Cs), Cs
      }
      static Minimize(ss, Cs) {
        const ts = new qs;
        return ts.UW(ss), ts.minimizeInPlace(Cs), ts
      }
      static Maximize(ss, Cs) {
        const ts = new qs;
        return ts.UW(ss), ts.maximizeInPlace(Cs), ts
      }
      static Distance(ss, Cs) {
        return Math.sqrt(qs.DistanceSquared(ss, Cs))
      }
      static DistanceSquared(ss, Cs) {
        const ts = ss.x - Cs.x,
          ks = ss.y - Cs.y,
          os = ss.z - Cs.z,
          Es = ss.w - Cs.w;
        return ts * ts + ks * ks + os * os + Es * Es
      }
      static Center(ss, Cs) {
        return qs.CenterToRef(ss, Cs, new qs)
      }
      static CenterToRef(ss, Cs, ts) {
        return ts.x = (ss.x + Cs.x) / 2, ts.y = (ss.y + Cs.y) / 2, ts.z = (ss.z + Cs.z) / 2, ts.w = (ss.w + Cs.w) / 2, ts
      }
      static TransformCoordinates(ss, Cs) {
        return qs.TransformCoordinatesToRef(ss, Cs, new qs)
      }
      static TransformCoordinatesToRef(ss, Cs, ts) {
        return qs.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, Cs, ts), ts
      }
      static TransformCoordinatesFromFloatsToRef(ss, Cs, ts, ks, os) {
        const Es = ks.m,
          Ps = ss * Es[0] + Cs * Es[4] + ts * Es[8] + Es[12],
          Os = ss * Es[1] + Cs * Es[5] + ts * Es[9] + Es[13],
          zs = ss * Es[2] + Cs * Es[6] + ts * Es[10] + Es[14],
          hs = ss * Es[3] + Cs * Es[7] + ts * Es[11] + Es[15];
        return os.x = Ps, os.y = Os, os.z = zs, os.w = hs, os
      }
      static TransformNormal(ss, Cs) {
        return qs.TransformNormalToRef(ss, Cs, new qs)
      }
      static TransformNormalToRef(ss, Cs, ts) {
        const ks = Cs.m,
          os = ss.x * ks[0] + ss.y * ks[4] + ss.z * ks[8],
          Es = ss.x * ks[1] + ss.y * ks[5] + ss.z * ks[9],
          Ps = ss.x * ks[2] + ss.y * ks[6] + ss.z * ks[10];
        return ts.x = os, ts.y = Es, ts.z = Ps, ts.w = ss.w, ts
      }
      static TransformNormalFromFloatsToRef(ss, Cs, ts, ks, os, Es) {
        const Ps = os.m;
        return Es.x = ss * Ps[0] + Cs * Ps[4] + ts * Ps[8], Es.y = ss * Ps[1] + Cs * Ps[5] + ts * Ps[9], Es.z = ss * Ps[2] + Cs * Ps[6] + ts * Ps[10], Es.w = ks, Es
      }
      static FromVector3(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new qs(ss._x, ss._y, ss._z, Cs)
      }
      static Dot(ss, Cs) {
        return ss.x * Cs.x + ss.y * Cs.y + ss.z * Cs.z + ss.w * Cs.w
      }
    }
    qs._V8PerformanceHack = new qs(.5, .5, .5, .5), qs._ZeroReadOnly = qs.Zero();
    class fs {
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
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = ss, this._y = Cs, this._z = ts, this._w = ks
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let ss = ps(this._x);
        return ss = 397 * ss ^ ps(this._y), ss = 397 * ss ^ ps(this._z), ss = 397 * ss ^ ps(this._w), ss
      }
      xOs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Cs] = this._x, ss[Cs + 1] = this._y, ss[Cs + 2] = this._z, ss[Cs + 3] = this._w, this
      }
      Vx(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return fs.FromArrayToRef(ss, Cs, this)
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z && this._w === ss._w
      }
      equalsWithEpsilon(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.d;
        return ss && (0, Os.WithinEpsilon)(this._x, ss._x, Cs) && (0, Os.WithinEpsilon)(this._y, ss._y, Cs) && (0, Os.WithinEpsilon)(this._z, ss._z, Cs) && (0, Os.WithinEpsilon)(this._w, ss._w, Cs)
      }
      isApprox(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.d;
        return ss && ((0, Os.WithinEpsilon)(this._x, ss._x, Cs) && (0, Os.WithinEpsilon)(this._y, ss._y, Cs) && (0, Os.WithinEpsilon)(this._z, ss._z, Cs) && (0, Os.WithinEpsilon)(this._w, ss._w, Cs) || (0, Os.WithinEpsilon)(this._x, -ss._x, Cs) && (0, Os.WithinEpsilon)(this._y, -ss._y, Cs) && (0, Os.WithinEpsilon)(this._z, -ss._z, Cs) && (0, Os.WithinEpsilon)(this._w, -ss._w, Cs))
      }
      clone() {
        return new fs(this._x, this._y, this._z, this._w)
      }
      UW(ss) {
        return this._x = ss._x, this._y = ss._y, this._z = ss._z, this._w = ss._w, this._isDirty = !0, this
      }
      Bks(ss, Cs, ts, ks) {
        return this._x = ss, this._y = Cs, this._z = ts, this._w = ks, this._isDirty = !0, this
      }
      set(ss, Cs, ts, ks) {
        return this.Bks(ss, Cs, ts, ks)
      }
      tks(ss) {
        return this.Bks(ss, ss, ss, ss)
      }
      add(ss) {
        return new fs(this._x + ss._x, this._y + ss._y, this._z + ss._z, this._w + ss._w)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._w += ss._w, this._isDirty = !0, this
      }
      addToRef(ss, Cs) {
        return Cs._x = this._x + ss._x, Cs._y = this._y + ss._y, Cs._z = this._z + ss._z, Cs._w = this._w + ss._w, Cs._isDirty = !0, Cs
      }
      addInPlaceFromFloats(ss, Cs, ts, ks) {
        return this._x += ss, this._y += Cs, this._z += ts, this._w += ks, this._isDirty = !0, this
      }
      subtractToRef(ss, Cs) {
        return Cs._x = this._x - ss._x, Cs._y = this._y - ss._y, Cs._z = this._z - ss._z, Cs._w = this._w - ss._w, Cs._isDirty = !0, Cs
      }
      subtractFromFloats(ss, Cs, ts, ks) {
        return this.subtractFromFloatsToRef(ss, Cs, ts, ks, new fs)
      }
      subtractFromFloatsToRef(ss, Cs, ts, ks, os) {
        return os._x = this._x - ss, os._y = this._y - Cs, os._z = this._z - ts, os._w = this._w - ks, os._isDirty = !0, os
      }
      subtract(ss) {
        return new fs(this._x - ss._x, this._y - ss._y, this._z - ss._z, this._w - ss._w)
      }
      Sps(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._w -= ss._w, this._isDirty = !0, this
      }
      scale(ss) {
        return new fs(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, Cs) {
        return Cs._x = this._x * ss, Cs._y = this._y * ss, Cs._z = this._z * ss, Cs._w = this._w * ss, Cs._isDirty = !0, Cs
      }
      scaleInPlace(ss) {
        return this._x *= ss, this._y *= ss, this._z *= ss, this._w *= ss, this._isDirty = !0, this
      }
      scaleAndAddToRef(ss, Cs) {
        return Cs._x += this._x * ss, Cs._y += this._y * ss, Cs._z += this._z * ss, Cs._w += this._w * ss, Cs._isDirty = !0, Cs
      }
      multiply(ss) {
        const Cs = new fs(0, 0, 0, 1);
        return this.multiplyToRef(ss, Cs), Cs
      }
      multiplyToRef(ss, Cs) {
        const ts = this._x * ss._w + this._y * ss._z - this._z * ss._y + this._w * ss._x,
          ks = -this._x * ss._z + this._y * ss._w + this._z * ss._x + this._w * ss._y,
          os = this._x * ss._y - this._y * ss._x + this._z * ss._w + this._w * ss._z,
          Es = -this._x * ss._x - this._y * ss._y - this._z * ss._z + this._w * ss._w;
        return Cs.Bks(ts, ks, os, Es), Cs
      }
      multiplyInPlace(ss) {
        return this.multiplyToRef(ss, this)
      }
      multiplyByFloats(ss, Cs, ts, ks) {
        return this._x *= ss, this._y *= Cs, this._z *= ts, this._w *= ks, this._isDirty = !0, this
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(ss, Cs) {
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
      lT() {
        return this.negateToRef(new fs)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(ss) {
        return ss._x = -this._x, ss._y = -this._y, ss._z = -this._z, ss._w = -this._w, ss._isDirty = !0, ss
      }
      oxs(ss, Cs, ts, ks) {
        return this._x === ss && this._y === Cs && this._z === ts && this._w === ks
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
        return ss.Bks(-this._x, -this._y, -this._z, this._w), ss
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new fs(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const ss = this.conjugate(),
          Cs = this.lengthSquared();
        return 0 == Cs || 1 == Cs || ss.scaleInPlace(1 / Cs), ss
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
        const ss = new fs(0, 0, 0, 1);
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const Cs = this.length();
        return 0 === Cs || 1 === Cs ? ss.Bks(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Cs, ss)
      }
      toEulerAngles() {
        const ss = Ds.Zero();
        return this.toEulerAnglesToRef(ss), ss
      }
      toEulerAnglesToRef(ss) {
        const Cs = this._z,
          ts = this._x,
          ks = this._y,
          os = this._w,
          Es = ks * Cs - ts * os,
          Ps = .4999999;
        if (Es < -Ps) ss._y = 2 * Math.atan2(ks, os), ss._x = Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else if (Es > Ps) ss._y = 2 * Math.atan2(ks, os), ss._x = -Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else {
          const Ps = os * os,
            Os = Cs * Cs,
            zs = ts * ts,
            hs = ks * ks;
          ss._z = Math.atan2(2 * (ts * ks + Cs * os), -Os - zs + hs + Ps), ss._x = Math.asin(-2 * Es), ss._y = Math.atan2(2 * (Cs * ts + ks * os), Os - zs - hs + Ps), ss._isDirty = !0
        }
        return ss
      }
      toAlphaBetaGammaToRef(ss) {
        const Cs = this._z,
          ts = this._x,
          ks = this._y,
          os = this._w,
          Es = Math.sqrt(ts * ts + ks * ks),
          Ps = Math.sqrt(Cs * Cs + os * os),
          Os = 2 * Math.atan2(Es, Ps),
          zs = 2 * Math.atan2(Cs, os),
          hs = 2 * Math.atan2(ks, ts),
          ps = (zs + hs) / 2,
          xs = (zs - hs) / 2;
        return ss.set(xs, Os, ps), ss
      }
      toRotationMatrix(ss) {
        return Hs.FromQuaternionToRef(this, ss), ss
      }
      fromRotationMatrix(ss) {
        return fs.FromRotationMatrixToRef(ss, this), this
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z + this._w * ss._w
      }
      toAxisAngle() {
        const ss = Ds.Zero();
        return {
          axis: ss,
          angle: this.toAxisAngleToRef(ss)
        }
      }
      toAxisAngleToRef(ss) {
        let Cs;
        const ts = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          ks = this._w;
        return ts > 0 ? (Cs = 2 * Math.atan2(ts, ks), ss.set(this._x / ts, this._y / ts, this._z / ts)) : (Cs = 0, ss.set(1, 0, 0)), Cs
      }
      static FromRotationMatrix(ss) {
        const Cs = new fs;
        return fs.FromRotationMatrixToRef(ss, Cs), Cs
      }
      static FromRotationMatrixToRef(ss, Cs) {
        const ts = ss.m,
          ks = ts[0],
          os = ts[4],
          Es = ts[8],
          Ps = ts[1],
          Os = ts[5],
          zs = ts[9],
          hs = ts[2],
          ps = ts[6],
          xs = ts[10],
          Ds = ks + Os + xs;
        let qs;
        return Ds > 0 ? (qs = .5 / Math.sqrt(Ds + 1), Cs._w = .25 / qs, Cs._x = (ps - zs) * qs, Cs._y = (Es - hs) * qs, Cs._z = (Ps - os) * qs, Cs._isDirty = !0) : ks > Os && ks > xs ? (qs = 2 * Math.sqrt(1 + ks - Os - xs), Cs._w = (ps - zs) / qs, Cs._x = .25 * qs, Cs._y = (os + Ps) / qs, Cs._z = (Es + hs) / qs, Cs._isDirty = !0) : Os > xs ? (qs = 2 * Math.sqrt(1 + Os - ks - xs), Cs._w = (Es - hs) / qs, Cs._x = (os + Ps) / qs, Cs._y = .25 * qs, Cs._z = (zs + ps) / qs, Cs._isDirty = !0) : (qs = 2 * Math.sqrt(1 + xs - ks - Os), Cs._w = (Ps - os) / qs, Cs._x = (Es + hs) / qs, Cs._y = (zs + ps) / qs, Cs._z = .25 * qs, Cs._isDirty = !0), Cs
      }
      static Dot(ss, Cs) {
        return ss._x * Cs._x + ss._y * Cs._y + ss._z * Cs._z + ss._w * Cs._w
      }
      static AreClose(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const ks = fs.Dot(ss, Cs);
        return 1 - ks * ks <= ts
      }
      static SmoothToRef(ss, Cs, ts, ks, os) {
        let Es = 0 === ks ? 1 : ts / ks;
        return Es = (0, Os.Clamp)(Es, 0, 1), fs.SlerpToRef(ss, Cs, Es, os), os
      }
      static Zero() {
        return new fs(0, 0, 0, 0)
      }
      static Inverse(ss) {
        return new fs(-ss._x, -ss._y, -ss._z, ss._w)
      }
      static InverseToRef(ss, Cs) {
        return Cs.set(-ss._x, -ss._y, -ss._z, ss._w), Cs
      }
      static Identity() {
        return new fs(0, 0, 0, 1)
      }
      static IsIdentity(ss) {
        return ss && 0 === ss._x && 0 === ss._y && 0 === ss._z && 1 === ss._w
      }
      static RotationAxis(ss, Cs) {
        return fs.RotationAxisToRef(ss, Cs, new fs)
      }
      static RotationAxisToRef(ss, Cs, ts) {
        ts._w = Math.cos(Cs / 2);
        const ks = Math.sin(Cs / 2) / ss.length();
        return ts._x = ss._x * ks, ts._y = ss._y * ks, ts._z = ss._z * ks, ts._isDirty = !0, ts
      }
      static FromArray(ss, Cs) {
        return Cs || (Cs = 0), new fs(ss[Cs], ss[Cs + 1], ss[Cs + 2], ss[Cs + 3])
      }
      static FromArrayToRef(ss, Cs, ts) {
        return ts._x = ss[Cs], ts._y = ss[Cs + 1], ts._z = ss[Cs + 2], ts._w = ss[Cs + 3], ts._isDirty = !0, ts
      }
      static FromFloatsToRef(ss, Cs, ts, ks, os) {
        return os.Bks(ss, Cs, ts, ks), os
      }
      static FromEulerAngles(ss, Cs, ts) {
        const ks = new fs;
        return fs.RotationYawPitchRollToRef(Cs, ss, ts, ks), ks
      }
      static FromEulerAnglesToRef(ss, Cs, ts, ks) {
        return fs.RotationYawPitchRollToRef(Cs, ss, ts, ks), ks
      }
      static FromEulerVector(ss) {
        const Cs = new fs;
        return fs.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, Cs), Cs
      }
      static FromEulerVectorToRef(ss, Cs) {
        return fs.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, Cs), Cs
      }
      static FromUnitVectorsToRef(ss, Cs, ts) {
        let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ks.d;
        const Es = Ds.Dot(ss, Cs) + 1;
        return Es < os ? Math.abs(ss.x) > Math.abs(ss.z) ? ts.set(-ss.y, ss.x, 0, 0) : ts.set(0, -ss.z, ss.y, 0) : (Ds.CrossToRef(ss, Cs, Ms.pH[0]), ts.set(Ms.pH[0].x, Ms.pH[0].y, Ms.pH[0].z, Es)), ts.normalize()
      }
      static RotationYawPitchRoll(ss, Cs, ts) {
        const ks = new fs;
        return fs.RotationYawPitchRollToRef(ss, Cs, ts, ks), ks
      }
      static RotationYawPitchRollToRef(ss, Cs, ts, ks) {
        const os = .5 * ts,
          Es = .5 * Cs,
          Ps = .5 * ss,
          Os = Math.sin(os),
          zs = Math.cos(os),
          hs = Math.sin(Es),
          ps = Math.cos(Es),
          xs = Math.sin(Ps),
          Ds = Math.cos(Ps);
        return ks._x = Ds * hs * zs + xs * ps * Os, ks._y = xs * ps * zs - Ds * hs * Os, ks._z = Ds * ps * Os - xs * hs * zs, ks._w = Ds * ps * zs + xs * hs * Os, ks._isDirty = !0, ks
      }
      static RotationAlphaBetaGamma(ss, Cs, ts) {
        const ks = new fs;
        return fs.RotationAlphaBetaGammaToRef(ss, Cs, ts, ks), ks
      }
      static RotationAlphaBetaGammaToRef(ss, Cs, ts, ks) {
        const os = .5 * (ts + ss),
          Es = .5 * (ts - ss),
          Ps = .5 * Cs;
        return ks._x = Math.cos(Es) * Math.sin(Ps), ks._y = Math.sin(Es) * Math.sin(Ps), ks._z = Math.sin(os) * Math.cos(Ps), ks._w = Math.cos(os) * Math.cos(Ps), ks._isDirty = !0, ks
      }
      static RotationQuaternionFromAxis(ss, Cs, ts) {
        const ks = new fs(0, 0, 0, 0);
        return fs.RotationQuaternionFromAxisToRef(ss, Cs, ts, ks), ks
      }
      static RotationQuaternionFromAxisToRef(ss, Cs, ts, ks) {
        const os = Ts.Matrix[0];
        return ss = ss.normalizeToRef(Ts.pH[0]), Cs = Cs.normalizeToRef(Ts.pH[1]), ts = ts.normalizeToRef(Ts.pH[2]), Hs.FromXYZAxesToRef(ss, Cs, ts, os), fs.FromRotationMatrixToRef(os, ks), ks
      }
      static FromLookDirectionLH(ss, Cs) {
        const ts = new fs;
        return fs.FromLookDirectionLHToRef(ss, Cs, ts), ts
      }
      static FromLookDirectionLHToRef(ss, Cs, ts) {
        const ks = Ts.Matrix[0];
        return Hs.LookDirectionLHToRef(ss, Cs, ks), fs.FromRotationMatrixToRef(ks, ts), ts
      }
      static FromLookDirectionRH(ss, Cs) {
        const ts = new fs;
        return fs.FromLookDirectionRHToRef(ss, Cs, ts), ts
      }
      static FromLookDirectionRHToRef(ss, Cs, ts) {
        const ks = Ts.Matrix[0];
        return Hs.LookDirectionRHToRef(ss, Cs, ks), fs.FromRotationMatrixToRef(ks, ts)
      }
      static Slerp(ss, Cs, ts) {
        const ks = fs.Identity();
        return fs.SlerpToRef(ss, Cs, ts, ks), ks
      }
      static SlerpToRef(ss, Cs, ts, ks) {
        let os, Es, Ps = ss._x * Cs._x + ss._y * Cs._y + ss._z * Cs._z + ss._w * Cs._w,
          Os = !1;
        if (Ps < 0 && (Os = !0, Ps = -Ps), Ps > .999999) Es = 1 - ts, os = Os ? -ts : ts;
        else {
          const ss = Math.acos(Ps),
            Cs = 1 / Math.sin(ss);
          Es = Math.sin((1 - ts) * ss) * Cs, os = Os ? -Math.sin(ts * ss) * Cs : Math.sin(ts * ss) * Cs
        }
        return ks._x = Es * ss._x + os * Cs._x, ks._y = Es * ss._y + os * Cs._y, ks._z = Es * ss._z + os * Cs._z, ks._w = Es * ss._w + os * Cs._w, ks._isDirty = !0, ks
      }
      static Hermite(ss, Cs, ts, ks, os) {
        const Es = os * os,
          Ps = os * Es,
          Os = 2 * Ps - 3 * Es + 1,
          zs = -2 * Ps + 3 * Es,
          hs = Ps - 2 * Es + os,
          ps = Ps - Es,
          xs = ss._x * Os + ts._x * zs + Cs._x * hs + ks._x * ps,
          Ds = ss._y * Os + ts._y * zs + Cs._y * hs + ks._y * ps,
          qs = ss._z * Os + ts._z * zs + Cs._z * hs + ks._z * ps,
          Hs = ss._w * Os + ts._w * zs + Cs._w * hs + ks._w * ps;
        return new fs(xs, Ds, qs, Hs)
      }
      static Hermite1stDerivative(ss, Cs, ts, ks, os) {
        const Es = new fs;
        return this.Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es), Es
      }
      static Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es) {
        const Ps = os * os;
        return Es._x = 6 * (Ps - os) * ss._x + (3 * Ps - 4 * os + 1) * Cs._x + 6 * (-Ps + os) * ts._x + (3 * Ps - 2 * os) * ks._x, Es._y = 6 * (Ps - os) * ss._y + (3 * Ps - 4 * os + 1) * Cs._y + 6 * (-Ps + os) * ts._y + (3 * Ps - 2 * os) * ks._y, Es._z = 6 * (Ps - os) * ss._z + (3 * Ps - 4 * os + 1) * Cs._z + 6 * (-Ps + os) * ts._z + (3 * Ps - 2 * os) * ks._z, Es._w = 6 * (Ps - os) * ss._w + (3 * Ps - 4 * os + 1) * Cs._w + 6 * (-Ps + os) * ts._w + (3 * Ps - 2 * os) * ks._w, Es._isDirty = !0, Es
      }
      static Normalize(ss) {
        const Cs = fs.Zero();
        return fs.NormalizeToRef(ss, Cs), Cs
      }
      static NormalizeToRef(ss, Cs) {
        return ss.normalizeToRef(Cs), Cs
      }
      static Clamp(ss, Cs, ts) {
        const ks = new fs;
        return fs.ClampToRef(ss, Cs, ts, ks), ks
      }
      static ClampToRef(ss, Cs, ts, ks) {
        return ks.Bks((0, Os.Clamp)(ss.x, Cs.x, ts.x), (0, Os.Clamp)(ss.y, Cs.y, ts.y), (0, Os.Clamp)(ss.z, Cs.z, ts.z), (0, Os.Clamp)(ss.w, Cs.w, ts.w))
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new fs((0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Bks((0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs), (0, Os.RandomRange)(ss, Cs))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(ss, Cs) {
        return Math.sqrt(fs.DistanceSquared(ss, Cs))
      }
      static DistanceSquared(ss, Cs) {
        const ts = ss.x - Cs.x,
          ks = ss.y - Cs.y,
          os = ss.z - Cs.z,
          Es = ss.w - Cs.w;
        return ts * ts + ks * ks + os * os + Es * Es
      }
      static Center(ss, Cs) {
        return fs.CenterToRef(ss, Cs, fs.Zero())
      }
      static CenterToRef(ss, Cs, ts) {
        return ts.Bks((ss.x + Cs.x) / 2, (ss.y + Cs.y) / 2, (ss.z + Cs.z) / 2, (ss.w + Cs.w) / 2)
      }
    }
    fs._V8PerformanceHack = new fs(.5, .5, .5, .5);
    class Hs {
      static get Use64Bits() {
        return Es.c.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = zs.l._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = ss, this._isIdentity3x2 = ss || ts, this._isIdentityDirty = !this._isIdentity && Cs, this._isIdentity3x2Dirty = !this._isIdentity3x2 && ks
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Es.c.MatrixTrackPrecisionChange && Es.c.MatrixTrackedMatrices.push(this), this._m = new Es.c.MatrixCurrentType(16), this.markAsUpdated()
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
          Cs = ss[0],
          ts = ss[1],
          ks = ss[2],
          os = ss[3],
          Es = ss[4],
          Ps = ss[5],
          Os = ss[6],
          zs = ss[7],
          hs = ss[8],
          ps = ss[9],
          xs = ss[10],
          Ds = ss[11],
          qs = ss[12],
          fs = ss[13],
          Hs = ss[14],
          Ts = ss[15],
          Ms = xs * Ts - Hs * Ds,
          ws = ps * Ts - fs * Ds,
          Xs = ps * Hs - fs * xs,
          As = hs * Ts - qs * Ds,
          Ss = hs * Hs - xs * qs,
          us = hs * fs - qs * ps;
        return Cs * +(Ps * Ms - Os * ws + zs * Xs) + ts * -(Es * Ms - Os * As + zs * Ss) + ks * +(Es * ws - Ps * As + zs * us) + os * -(Es * Xs - Ps * Ss + Os * us)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!ss) return this._m;
        const ts = this._m;
        for (let ks = 0; ks < 16; ks++) ss[Cs + ks] = ts[ks];
        return this
      }
      xOs() {
        return this._m
      }
      Vx(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Hs.FromArrayToRef(ss, Cs, this)
      }
      Bks() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return Hs.FromArrayToRef(Cs, 0, this)
      }
      set() {
        const ss = this._m;
        for (let Cs = 0; Cs < 16; Cs++) ss[Cs] = Cs < 0 || arguments.length <= Cs ? void 0 : arguments[Cs];
        return this.markAsUpdated(), this
      }
      tks(ss) {
        const Cs = this._m;
        for (let ts = 0; ts < 16; ts++) Cs[ts] = ss;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return Hs.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(ss) {
        const Cs = new Hs;
        return this.addToRef(ss, Cs), Cs
      }
      addToRef(ss, Cs) {
        const ts = this._m,
          ks = Cs._m,
          os = ss.m;
        for (let Es = 0; Es < 16; Es++) ks[Es] = ts[Es] + os[Es];
        return Cs.markAsUpdated(), Cs
      }
      addToSelf(ss) {
        const Cs = this._m,
          ts = ss.m;
        return Cs[0] += ts[0], Cs[1] += ts[1], Cs[2] += ts[2], Cs[3] += ts[3], Cs[4] += ts[4], Cs[5] += ts[5], Cs[6] += ts[6], Cs[7] += ts[7], Cs[8] += ts[8], Cs[9] += ts[9], Cs[10] += ts[10], Cs[11] += ts[11], Cs[12] += ts[12], Cs[13] += ts[13], Cs[14] += ts[14], Cs[15] += ts[15], this.markAsUpdated(), this
      }
      addInPlace(ss) {
        const Cs = this._m,
          ts = ss.m;
        for (let ks = 0; ks < 16; ks++) Cs[ks] += ts[ks];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const ss = this._m;
        for (let Cs = 0; Cs < 16; Cs++) ss[Cs] += Cs < 0 || arguments.length <= Cs ? void 0 : arguments[Cs];
        return this.markAsUpdated(), this
      }
      subtract(ss) {
        const Cs = this._m,
          ts = ss.m;
        for (let ks = 0; ks < 16; ks++) Cs[ks] -= ts[ks];
        return this.markAsUpdated(), this
      }
      subtractToRef(ss, Cs) {
        const ts = this._m,
          ks = ss.m,
          os = Cs._m;
        for (let Es = 0; Es < 16; Es++) os[Es] = ts[Es] - ks[Es];
        return Cs.markAsUpdated(), Cs
      }
      Sps(ss) {
        const Cs = this._m,
          ts = ss.m;
        for (let ks = 0; ks < 16; ks++) Cs[ks] -= ts[ks];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return this.subtractFromFloatsToRef(...Cs, new Hs)
      }
      subtractFromFloatsToRef() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        const ks = Cs.pop(),
          os = this._m,
          Es = ks._m,
          Ps = Cs;
        for (let Os = 0; Os < 16; Os++) Es[Os] = os[Os] - Ps[Os];
        return ks.markAsUpdated(), ks
      }
      invertToRef(ss) {
        return !0 === this._isIdentity ? (Hs.IdentityToRef(ss), ss) : ((0, zs.e)(this, ss.xOs()) ? ss.markAsUpdated() : ss.UW(this), ss)
      }
      addAtIndex(ss, Cs) {
        return this._m[ss] += Cs, this.markAsUpdated(), this
      }
      multiplyAtIndex(ss, Cs) {
        return this._m[ss] *= Cs, this.markAsUpdated(), this
      }
      setTranslationFromFloats(ss, Cs, ts) {
        return this._m[12] = ss, this._m[13] = Cs, this._m[14] = ts, this.markAsUpdated(), this
      }
      addTranslationFromFloats(ss, Cs, ts) {
        return this._m[12] += ss, this._m[13] += Cs, this._m[14] += ts, this.markAsUpdated(), this
      }
      setTranslation(ss) {
        return this.setTranslationFromFloats(ss._x, ss._y, ss._z)
      }
      getTranslation() {
        return new Ds(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(ss) {
        return ss.x = this._m[12], ss.y = this._m[13], ss.z = this._m[14], ss
      }
      removeRotationAndScaling() {
        const ss = this.m;
        return Hs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss[12], ss[13], ss[14], ss[15], this), this._updateIdentityStatus(0 === ss[12] && 0 === ss[13] && 0 === ss[14] && 1 === ss[15]), this
      }
      UW(ss) {
        ss.copyToArray(this._m);
        const Cs = ss;
        return this.updateFlag = Cs.updateFlag, this._updateIdentityStatus(Cs._isIdentity, Cs._isIdentityDirty, Cs._isIdentity3x2, Cs._isIdentity3x2Dirty), this
      }
      copyToArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, zs.c)(this, ss, Cs), this
      }
      multiply(ss) {
        const Cs = new Hs;
        return this.multiplyToRef(ss, Cs), Cs
      }
      multiplyInPlace(ss) {
        const Cs = this._m,
          ts = ss.m;
        for (let ks = 0; ks < 16; ks++) Cs[ks] *= ts[ks];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const ss = this._m;
        for (let Cs = 0; Cs < 16; Cs++) ss[Cs] *= Cs < 0 || arguments.length <= Cs ? void 0 : arguments[Cs];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        const ks = Cs.pop(),
          os = this._m,
          Es = ks._m,
          Ps = Cs;
        for (let Os = 0; Os < 16; Os++) Es[Os] = os[Os] * Ps[Os];
        return ks.markAsUpdated(), ks
      }
      multiplyToRef(ss, Cs) {
        return this._isIdentity ? (Cs.UW(ss), Cs) : ss._isIdentity ? (Cs.UW(this), Cs) : (this.multiplyToArray(ss, Cs._m, 0), Cs.markAsUpdated(), Cs)
      }
      multiplyToArray(ss, Cs, ts) {
        return (0, zs.m)(this, ss, Cs, ts), this
      }
      divide(ss) {
        return this.divideToRef(ss, new Hs)
      }
      divideToRef(ss, Cs) {
        const ts = this._m,
          ks = ss.m,
          os = Cs._m;
        for (let Es = 0; Es < 16; Es++) os[Es] = ts[Es] / ks[Es];
        return Cs.markAsUpdated(), Cs
      }
      divideInPlace(ss) {
        const Cs = this._m,
          ts = ss.m;
        for (let ks = 0; ks < 16; ks++) Cs[ks] /= ts[ks];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(ss) {
        const Cs = this._m,
          ts = ss.m;
        for (let ks = 0; ks < 16; ks++) Cs[ks] = Math.min(Cs[ks], ts[ks]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const ss = this._m;
        for (let Cs = 0; Cs < 16; Cs++) ss[Cs] = Math.min(ss[Cs], Cs < 0 || arguments.length <= Cs ? void 0 : arguments[Cs]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(ss) {
        const Cs = this._m,
          ts = ss.m;
        for (let ks = 0; ks < 16; ks++) Cs[ks] = Math.max(Cs[ks], ts[ks]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const ss = this._m;
        for (let Cs = 0; Cs < 16; Cs++) ss[Cs] = Math.max(ss[Cs], Cs < 0 || arguments.length <= Cs ? void 0 : arguments[Cs]);
        return this.markAsUpdated(), this
      }
      lT() {
        return this.negateToRef(new Hs)
      }
      negateInPlace() {
        const ss = this._m;
        for (let Cs = 0; Cs < 16; Cs++) ss[Cs] = -ss[Cs];
        return this.markAsUpdated(), this
      }
      negateToRef(ss) {
        const Cs = this._m,
          ts = ss._m;
        for (let ks = 0; ks < 16; ks++) ts[ks] = -Cs[ks];
        return ss.markAsUpdated(), ss
      }
      equals(ss) {
        const Cs = ss;
        if (!Cs) return !1;
        if ((this._isIdentity || Cs._isIdentity) && !this._isIdentityDirty && !Cs._isIdentityDirty) return this._isIdentity && Cs._isIdentity;
        const ts = this.m,
          ks = Cs.m;
        return ts[0] === ks[0] && ts[1] === ks[1] && ts[2] === ks[2] && ts[3] === ks[3] && ts[4] === ks[4] && ts[5] === ks[5] && ts[6] === ks[6] && ts[7] === ks[7] && ts[8] === ks[8] && ts[9] === ks[9] && ts[10] === ks[10] && ts[11] === ks[11] && ts[12] === ks[12] && ts[13] === ks[13] && ts[14] === ks[14] && ts[15] === ks[15]
      }
      equalsWithEpsilon(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = this._m,
          ks = ss.m;
        for (let os = 0; os < 16; os++)
          if (!(0, Os.WithinEpsilon)(ts[os], ks[os], Cs)) return !1;
        return !0
      }
      oxs() {
        const ss = this._m;
        for (let Cs = 0; Cs < 16; Cs++)
          if (ss[Cs] != (Cs < 0 || arguments.length <= Cs ? void 0 : arguments[Cs])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new Hs)
      }
      floorToRef(ss) {
        const Cs = this._m,
          ts = ss._m;
        for (let ks = 0; ks < 16; ks++) ts[ks] = Math.floor(Cs[ks]);
        return ss.markAsUpdated(), ss
      }
      fract() {
        return this.fractToRef(new Hs)
      }
      fractToRef(ss) {
        const Cs = this._m,
          ts = ss._m;
        for (let ks = 0; ks < 16; ks++) ts[ks] = Cs[ks] - Math.floor(Cs[ks]);
        return ss.markAsUpdated(), ss
      }
      clone() {
        const ss = new Hs;
        return ss.UW(this), ss
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let ss = ps(this._m[0]);
        for (let Cs = 1; Cs < 16; Cs++) ss = 397 * ss ^ ps(this._m[Cs]);
        return ss
      }
      decomposeToTransformNode(ss) {
        return ss.rotationQuaternion = ss.rotationQuaternion || new fs, this.decompose(ss.jx, ss.rotationQuaternion, ss.position)
      }
      decompose(ss, Cs, ts, ks) {
        let os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return ts && ts.tks(0), ss && ss.tks(1), Cs && Cs.Bks(0, 0, 0, 1), !0;
        const Es = this._m;
        if (ts && ts.Bks(Es[12], Es[13], Es[14]), (ss = ss || Ts.pH[0]).x = Math.sqrt(Es[0] * Es[0] + Es[1] * Es[1] + Es[2] * Es[2]), ss.y = Math.sqrt(Es[4] * Es[4] + Es[5] * Es[5] + Es[6] * Es[6]), ss.z = Math.sqrt(Es[8] * Es[8] + Es[9] * Es[9] + Es[10] * Es[10]), ks) {
          const Cs = (os ? ks.absoluteScaling.x : ks.jx.x) < 0 ? -1 : 1,
            ts = (os ? ks.absoluteScaling.y : ks.jx.y) < 0 ? -1 : 1,
            Es = (os ? ks.absoluteScaling.z : ks.jx.z) < 0 ? -1 : 1;
          ss.x *= Cs, ss.y *= ts, ss.z *= Es
        } else this.determinant() <= 0 && (ss.y *= -1);
        if (0 === ss._x || 0 === ss._y || 0 === ss._z) return Cs && Cs.Bks(0, 0, 0, 1), !1;
        if (Cs) {
          const ts = 1 / ss._x,
            ks = 1 / ss._y,
            os = 1 / ss._z;
          Hs.FromValuesToRef(Es[0] * ts, Es[1] * ts, Es[2] * ts, 0, Es[4] * ks, Es[5] * ks, Es[6] * ks, 0, Es[8] * os, Es[9] * os, Es[10] * os, 0, 0, 0, 0, 1, Ts.Matrix[0]), fs.FromRotationMatrixToRef(Ts.Matrix[0], Cs)
        }
        return !0
      }
      getRow(ss) {
        if (ss < 0 || ss > 3) return null;
        const Cs = 4 * ss;
        return new qs(this._m[Cs + 0], this._m[Cs + 1], this._m[Cs + 2], this._m[Cs + 3])
      }
      getRowToRef(ss, Cs) {
        if (ss >= 0 && ss <= 3) {
          const ts = 4 * ss;
          Cs.x = this._m[ts + 0], Cs.y = this._m[ts + 1], Cs.z = this._m[ts + 2], Cs.w = this._m[ts + 3]
        }
        return Cs
      }
      setRow(ss, Cs) {
        return this.setRowFromFloats(ss, Cs.x, Cs.y, Cs.z, Cs.w)
      }
      transpose() {
        const ss = new Hs;
        return Hs.TransposeToRef(this, ss), ss
      }
      transposeToRef(ss) {
        return Hs.TransposeToRef(this, ss), ss
      }
      setRowFromFloats(ss, Cs, ts, ks, os) {
        if (ss < 0 || ss > 3) return this;
        const Es = 4 * ss;
        return this._m[Es + 0] = Cs, this._m[Es + 1] = ts, this._m[Es + 2] = ks, this._m[Es + 3] = os, this.markAsUpdated(), this
      }
      scale(ss) {
        const Cs = new Hs;
        return this.scaleToRef(ss, Cs), Cs
      }
      scaleToRef(ss, Cs) {
        for (let ts = 0; ts < 16; ts++) Cs._m[ts] = this._m[ts] * ss;
        return Cs.markAsUpdated(), Cs
      }
      scaleAndAddToRef(ss, Cs) {
        for (let ts = 0; ts < 16; ts++) Cs._m[ts] += this._m[ts] * ss;
        return Cs.markAsUpdated(), Cs
      }
      scaleInPlace(ss) {
        const Cs = this._m;
        for (let ts = 0; ts < 16; ts++) Cs[ts] *= ss;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(ss) {
        const Cs = Ts.Matrix[0];
        this.invertToRef(Cs), Cs.transposeToRef(ss);
        const ts = ss._m;
        return Hs.FromValuesToRef(ts[0], ts[1], ts[2], 0, ts[4], ts[5], ts[6], 0, ts[8], ts[9], ts[10], 0, 0, 0, 0, 1, ss), ss
      }
      getRotationMatrix() {
        const ss = new Hs;
        return this.getRotationMatrixToRef(ss), ss
      }
      getRotationMatrixToRef(ss) {
        const Cs = Ts.pH[0];
        if (!this.decompose(Cs)) return Hs.IdentityToRef(ss), ss;
        const ts = this._m,
          ks = 1 / Cs._x,
          os = 1 / Cs._y,
          Es = 1 / Cs._z;
        return Hs.FromValuesToRef(ts[0] * ks, ts[1] * ks, ts[2] * ks, 0, ts[4] * os, ts[5] * os, ts[6] * os, 0, ts[8] * Es, ts[9] * Es, ts[10] * Es, 0, 0, 0, 0, 1, ss), ss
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
        return this.multiplyToRef(ws, this), this
      }
      static FromArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = new Hs;
        return Hs.FromArrayToRef(ss, Cs, ts), ts
      }
      static FromArrayToRef(ss, Cs, ts) {
        for (let ks = 0; ks < 16; ks++) ts._m[ks] = ss[ks + Cs];
        return ts.markAsUpdated(), ts
      }
      static FromFloat32ArrayToRefScaled(ss, Cs, ts, ks) {
        return ks._m[0] = ss[0 + Cs] * ts, ks._m[1] = ss[1 + Cs] * ts, ks._m[2] = ss[2 + Cs] * ts, ks._m[3] = ss[3 + Cs] * ts, ks._m[4] = ss[4 + Cs] * ts, ks._m[5] = ss[5 + Cs] * ts, ks._m[6] = ss[6 + Cs] * ts, ks._m[7] = ss[7 + Cs] * ts, ks._m[8] = ss[8 + Cs] * ts, ks._m[9] = ss[9 + Cs] * ts, ks._m[10] = ss[10 + Cs] * ts, ks._m[11] = ss[11 + Cs] * ts, ks._m[12] = ss[12 + Cs] * ts, ks._m[13] = ss[13 + Cs] * ts, ks._m[14] = ss[14 + Cs] * ts, ks._m[15] = ss[15 + Cs] * ts, ks.markAsUpdated(), ks
      }
      static get IdentityReadOnly() {
        return Hs._IdentityReadOnly
      }
      static FromValuesToRef(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts) {
        const Ms = Ts._m;
        Ms[0] = ss, Ms[1] = Cs, Ms[2] = ts, Ms[3] = ks, Ms[4] = os, Ms[5] = Es, Ms[6] = Ps, Ms[7] = Os, Ms[8] = zs, Ms[9] = hs, Ms[10] = ps, Ms[11] = xs, Ms[12] = Ds, Ms[13] = qs, Ms[14] = fs, Ms[15] = Hs, Ts.markAsUpdated()
      }
      static FromValues(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Ts) {
        const Ms = new Hs,
          ws = Ms._m;
        return ws[0] = ss, ws[1] = Cs, ws[2] = ts, ws[3] = ks, ws[4] = os, ws[5] = Es, ws[6] = Ps, ws[7] = Os, ws[8] = zs, ws[9] = hs, ws[10] = ps, ws[11] = xs, ws[12] = Ds, ws[13] = qs, ws[14] = fs, ws[15] = Ts, Ms.markAsUpdated(), Ms
      }
      static Compose(ss, Cs, ts) {
        const ks = new Hs;
        return Hs.ComposeToRef(ss, Cs, ts, ks), ks
      }
      static ComposeToRef(ss, Cs, ts, ks) {
        const os = ks._m,
          Es = Cs._x,
          Ps = Cs._y,
          Os = Cs._z,
          zs = Cs._w,
          hs = Es + Es,
          ps = Ps + Ps,
          xs = Os + Os,
          Ds = Es * hs,
          qs = Es * ps,
          fs = Es * xs,
          Hs = Ps * ps,
          Ts = Ps * xs,
          Ms = Os * xs,
          ws = zs * hs,
          Xs = zs * ps,
          As = zs * xs,
          Ss = ss._x,
          us = ss._y,
          ns = ss._z;
        return os[0] = (1 - (Hs + Ms)) * Ss, os[1] = (qs + As) * Ss, os[2] = (fs - Xs) * Ss, os[3] = 0, os[4] = (qs - As) * us, os[5] = (1 - (Ds + Ms)) * us, os[6] = (Ts + ws) * us, os[7] = 0, os[8] = (fs + Xs) * ns, os[9] = (Ts - ws) * ns, os[10] = (1 - (Ds + Hs)) * ns, os[11] = 0, os[12] = ts._x, os[13] = ts._y, os[14] = ts._z, os[15] = 1, ks.markAsUpdated(), ks
      }
      static Identity() {
        const ss = Hs.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return ss._updateIdentityStatus(!0), ss
      }
      static IdentityToRef(ss) {
        return Hs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ss), ss._updateIdentityStatus(!0), ss
      }
      static Zero() {
        const ss = Hs.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return ss._updateIdentityStatus(!1), ss
      }
      static RotationX(ss) {
        const Cs = new Hs;
        return Hs.RotationXToRef(ss, Cs), Cs
      }
      static Invert(ss) {
        const Cs = new Hs;
        return ss.invertToRef(Cs), Cs
      }
      static RotationXToRef(ss, Cs) {
        const ts = Math.sin(ss),
          ks = Math.cos(ss);
        return Hs.FromValuesToRef(1, 0, 0, 0, 0, ks, ts, 0, 0, -ts, ks, 0, 0, 0, 0, 1, Cs), Cs._updateIdentityStatus(1 === ks && 0 === ts), Cs
      }
      static RotationY(ss) {
        const Cs = new Hs;
        return Hs.RotationYToRef(ss, Cs), Cs
      }
      static RotationYToRef(ss, Cs) {
        const ts = Math.sin(ss),
          ks = Math.cos(ss);
        return Hs.FromValuesToRef(ks, 0, -ts, 0, 0, 1, 0, 0, ts, 0, ks, 0, 0, 0, 0, 1, Cs), Cs._updateIdentityStatus(1 === ks && 0 === ts), Cs
      }
      static RotationZ(ss) {
        const Cs = new Hs;
        return Hs.RotationZToRef(ss, Cs), Cs
      }
      static RotationZToRef(ss, Cs) {
        const ts = Math.sin(ss),
          ks = Math.cos(ss);
        return Hs.FromValuesToRef(ks, ts, 0, 0, -ts, ks, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Cs), Cs._updateIdentityStatus(1 === ks && 0 === ts), Cs
      }
      static RotationAxis(ss, Cs) {
        const ts = new Hs;
        return Hs.RotationAxisToRef(ss, Cs, ts), ts
      }
      static RotationAxisToRef(ss, Cs, ts) {
        const ks = Math.sin(-Cs),
          os = Math.cos(-Cs),
          Es = 1 - os;
        ss = ss.normalizeToRef(Ts.pH[0]);
        const Ps = ts._m;
        return Ps[0] = ss._x * ss._x * Es + os, Ps[1] = ss._x * ss._y * Es - ss._z * ks, Ps[2] = ss._x * ss._z * Es + ss._y * ks, Ps[3] = 0, Ps[4] = ss._y * ss._x * Es + ss._z * ks, Ps[5] = ss._y * ss._y * Es + os, Ps[6] = ss._y * ss._z * Es - ss._x * ks, Ps[7] = 0, Ps[8] = ss._z * ss._x * Es - ss._y * ks, Ps[9] = ss._z * ss._y * Es + ss._x * ks, Ps[10] = ss._z * ss._z * Es + os, Ps[11] = 0, Ps[12] = 0, Ps[13] = 0, Ps[14] = 0, Ps[15] = 1, ts.markAsUpdated(), ts
      }
      static RotationAlignToRef(ss, Cs, ts) {
        let os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Es = Ds.Dot(Cs, ss),
          Ps = ts._m;
        if (Es < -1 + ks.d) Ps[0] = -1, Ps[1] = 0, Ps[2] = 0, Ps[3] = 0, Ps[4] = 0, Ps[5] = os ? 1 : -1, Ps[6] = 0, Ps[7] = 0, Ps[8] = 0, Ps[9] = 0, Ps[10] = os ? -1 : 1, Ps[11] = 0;
        else {
          const ts = Ds.Cross(Cs, ss),
            ks = 1 / (1 + Es);
          Ps[0] = ts._x * ts._x * ks + Es, Ps[1] = ts._y * ts._x * ks - ts._z, Ps[2] = ts._z * ts._x * ks + ts._y, Ps[3] = 0, Ps[4] = ts._x * ts._y * ks + ts._z, Ps[5] = ts._y * ts._y * ks + Es, Ps[6] = ts._z * ts._y * ks - ts._x, Ps[7] = 0, Ps[8] = ts._x * ts._z * ks - ts._y, Ps[9] = ts._y * ts._z * ks + ts._x, Ps[10] = ts._z * ts._z * ks + Es, Ps[11] = 0
        }
        return Ps[12] = 0, Ps[13] = 0, Ps[14] = 0, Ps[15] = 1, ts.markAsUpdated(), ts
      }
      static RotationYawPitchRoll(ss, Cs, ts) {
        const ks = new Hs;
        return Hs.RotationYawPitchRollToRef(ss, Cs, ts, ks), ks
      }
      static RotationYawPitchRollToRef(ss, Cs, ts, ks) {
        return fs.RotationYawPitchRollToRef(ss, Cs, ts, Ts.Quaternion[0]), Ts.Quaternion[0].toRotationMatrix(ks), ks
      }
      static Scaling(ss, Cs, ts) {
        const ks = new Hs;
        return Hs.ScalingToRef(ss, Cs, ts, ks), ks
      }
      static ScalingToRef(ss, Cs, ts, ks) {
        return Hs.FromValuesToRef(ss, 0, 0, 0, 0, Cs, 0, 0, 0, 0, ts, 0, 0, 0, 0, 1, ks), ks._updateIdentityStatus(1 === ss && 1 === Cs && 1 === ts), ks
      }
      static Translation(ss, Cs, ts) {
        const ks = new Hs;
        return Hs.TranslationToRef(ss, Cs, ts, ks), ks
      }
      static TranslationToRef(ss, Cs, ts, ks) {
        return Hs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss, Cs, ts, 1, ks), ks._updateIdentityStatus(0 === ss && 0 === Cs && 0 === ts), ks
      }
      static Lerp(ss, Cs, ts) {
        const ks = new Hs;
        return Hs.LerpToRef(ss, Cs, ts, ks), ks
      }
      static LerpToRef(ss, Cs, ts, ks) {
        const os = ks._m,
          Es = ss.m,
          Ps = Cs.m;
        for (let Os = 0; Os < 16; Os++) os[Os] = Es[Os] * (1 - ts) + Ps[Os] * ts;
        return ks.markAsUpdated(), ks
      }
      static DecomposeLerp(ss, Cs, ts) {
        const ks = new Hs;
        return Hs.DecomposeLerpToRef(ss, Cs, ts, ks), ks
      }
      static DecomposeLerpToRef(ss, Cs, ts, ks) {
        const os = Ts.pH[0],
          Es = Ts.Quaternion[0],
          Ps = Ts.pH[1];
        ss.decompose(os, Es, Ps);
        const Os = Ts.pH[2],
          zs = Ts.Quaternion[1],
          hs = Ts.pH[3];
        Cs.decompose(Os, zs, hs);
        const ps = Ts.pH[4];
        Ds.LerpToRef(os, Os, ts, ps);
        const xs = Ts.Quaternion[2];
        fs.SlerpToRef(Es, zs, ts, xs);
        const qs = Ts.pH[5];
        return Ds.LerpToRef(Ps, hs, ts, qs), Hs.ComposeToRef(ps, xs, qs, ks), ks
      }
      static LookAtLH(ss, Cs, ts) {
        const ks = new Hs;
        return Hs.LookAtLHToRef(ss, Cs, ts, ks), ks
      }
      static LookAtLHToRef(ss, Cs, ts, ks) {
        const os = Ts.pH[0],
          Es = Ts.pH[1],
          Ps = Ts.pH[2];
        Cs.subtractToRef(ss, Ps), Ps.normalize(), Ds.CrossToRef(ts, Ps, os);
        const Os = os.lengthSquared();
        0 === Os ? os.x = 1 : os.normalizeFromLength(Math.sqrt(Os)), Ds.CrossToRef(Ps, os, Es), Es.normalize();
        const zs = -Ds.Dot(os, ss),
          hs = -Ds.Dot(Es, ss),
          ps = -Ds.Dot(Ps, ss);
        return Hs.FromValuesToRef(os._x, Es._x, Ps._x, 0, os._y, Es._y, Ps._y, 0, os._z, Es._z, Ps._z, 0, zs, hs, ps, 1, ks), ks
      }
      static LookAtRH(ss, Cs, ts) {
        const ks = new Hs;
        return Hs.LookAtRHToRef(ss, Cs, ts, ks), ks
      }
      static LookAtRHToRef(ss, Cs, ts, ks) {
        const os = Ts.pH[0],
          Es = Ts.pH[1],
          Ps = Ts.pH[2];
        ss.subtractToRef(Cs, Ps), Ps.normalize(), Ds.CrossToRef(ts, Ps, os);
        const Os = os.lengthSquared();
        0 === Os ? os.x = 1 : os.normalizeFromLength(Math.sqrt(Os)), Ds.CrossToRef(Ps, os, Es), Es.normalize();
        const zs = -Ds.Dot(os, ss),
          hs = -Ds.Dot(Es, ss),
          ps = -Ds.Dot(Ps, ss);
        return Hs.FromValuesToRef(os._x, Es._x, Ps._x, 0, os._y, Es._y, Ps._y, 0, os._z, Es._z, Ps._z, 0, zs, hs, ps, 1, ks), ks
      }
      static LookDirectionLH(ss, Cs) {
        const ts = new Hs;
        return Hs.LookDirectionLHToRef(ss, Cs, ts), ts
      }
      static LookDirectionLHToRef(ss, Cs, ts) {
        const ks = Ts.pH[0];
        ks.UW(ss), ks.scaleInPlace(-1);
        const os = Ts.pH[1];
        return Ds.CrossToRef(Cs, ks, os), Hs.FromValuesToRef(os._x, os._y, os._z, 0, Cs._x, Cs._y, Cs._z, 0, ks._x, ks._y, ks._z, 0, 0, 0, 0, 1, ts), ts
      }
      static LookDirectionRH(ss, Cs) {
        const ts = new Hs;
        return Hs.LookDirectionRHToRef(ss, Cs, ts), ts
      }
      static LookDirectionRHToRef(ss, Cs, ts) {
        const ks = Ts.pH[2];
        return Ds.CrossToRef(Cs, ss, ks), Hs.FromValuesToRef(ks._x, ks._y, ks._z, 0, Cs._x, Cs._y, Cs._z, 0, ss._x, ss._y, ss._z, 0, 0, 0, 0, 1, ts), ts
      }
      static OrthoLH(ss, Cs, ts, ks, os) {
        const Es = new Hs;
        return Hs.OrthoLHToRef(ss, Cs, ts, ks, Es, os), Es
      }
      static OrthoLHToRef(ss, Cs, ts, ks, os, Es) {
        const Ps = 2 / ss,
          Os = 2 / Cs,
          zs = 2 / (ks - ts),
          hs = -(ks + ts) / (ks - ts);
        return Hs.FromValuesToRef(Ps, 0, 0, 0, 0, Os, 0, 0, 0, 0, zs, 0, 0, 0, hs, 1, os), Es && os.multiplyToRef(ws, os), os._updateIdentityStatus(1 === Ps && 1 === Os && 1 === zs && 0 === hs), os
      }
      static OrthoOffCenterLH(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = new Hs;
        return Hs.OrthoOffCenterLHToRef(ss, Cs, ts, ks, os, Es, Os, Ps), Os
      }
      static OrthoOffCenterLHToRef(ss, Cs, ts, ks, os, Es, Ps, Os) {
        const zs = 2 / (Cs - ss),
          hs = 2 / (ks - ts),
          ps = 2 / (Es - os),
          xs = -(Es + os) / (Es - os),
          Ds = (ss + Cs) / (ss - Cs),
          qs = (ks + ts) / (ts - ks);
        return Hs.FromValuesToRef(zs, 0, 0, 0, 0, hs, 0, 0, 0, 0, ps, 0, Ds, qs, xs, 1, Ps), Os && Ps.multiplyToRef(ws, Ps), Ps.markAsUpdated(), Ps
      }
      static ObliqueOffCenterLHToRef(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
        const xs = -Ps * Math.cos(Os),
          Ds = -Ps * Math.sin(Os);
        return Hs.TranslationToRef(0, 0, -zs, Ts.Matrix[1]), Hs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, xs, Ds, 1, 0, 0, 0, 0, 1, Ts.Matrix[0]), Ts.Matrix[1].multiplyToRef(Ts.Matrix[0], Ts.Matrix[0]), Hs.TranslationToRef(0, 0, zs, Ts.Matrix[1]), Ts.Matrix[0].multiplyToRef(Ts.Matrix[1], Ts.Matrix[0]), Hs.OrthoOffCenterLHToRef(ss, Cs, ts, ks, os, Es, hs, ps), Ts.Matrix[0].multiplyToRef(hs, hs), hs
      }
      static OrthoOffCenterRH(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = new Hs;
        return Hs.OrthoOffCenterRHToRef(ss, Cs, ts, ks, os, Es, Os, Ps), Os
      }
      static OrthoOffCenterRHToRef(ss, Cs, ts, ks, os, Es, Ps, Os) {
        return Hs.OrthoOffCenterLHToRef(ss, Cs, ts, ks, os, Es, Ps, Os), Ps._m[10] *= -1, Ps
      }
      static ObliqueOffCenterRHToRef(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
        const xs = Ps * Math.cos(Os),
          Ds = Ps * Math.sin(Os);
        return Hs.TranslationToRef(0, 0, zs, Ts.Matrix[1]), Hs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, xs, Ds, 1, 0, 0, 0, 0, 1, Ts.Matrix[0]), Ts.Matrix[1].multiplyToRef(Ts.Matrix[0], Ts.Matrix[0]), Hs.TranslationToRef(0, 0, -zs, Ts.Matrix[1]), Ts.Matrix[0].multiplyToRef(Ts.Matrix[1], Ts.Matrix[0]), Hs.OrthoOffCenterRHToRef(ss, Cs, ts, ks, os, Es, hs, ps), Ts.Matrix[0].multiplyToRef(hs, hs), hs
      }
      static PerspectiveLH(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Ps = new Hs,
          Os = 2 * ts / ss,
          zs = 2 * ts / Cs,
          hs = (ks + ts) / (ks - ts),
          ps = -2 * ks * ts / (ks - ts),
          xs = Math.tan(Es);
        return Hs.FromValuesToRef(Os, 0, 0, 0, 0, zs, 0, xs, 0, 0, hs, 1, 0, 0, ps, 0, Ps), os && Ps.multiplyToRef(ws, Ps), Ps._updateIdentityStatus(!1), Ps
      }
      static PerspectiveFovLH(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Os = new Hs;
        return Hs.PerspectiveFovLHToRef(ss, Cs, ts, ks, Os, !0, os, Es, Ps), Os
      }
      static PerspectiveFovLHToRef(ss, Cs, ts, ks, os) {
        let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ps = arguments.length > 6 ? arguments[6] : void 0,
          Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const hs = ts,
          ps = ks,
          xs = 1 / Math.tan(.5 * ss),
          Ds = Es ? xs / Cs : xs,
          qs = Es ? xs : xs * Cs,
          fs = zs && 0 === hs ? -1 : 0 !== ps ? (ps + hs) / (ps - hs) : 1,
          Ts = zs && 0 === hs ? 2 * ps : 0 !== ps ? -2 * ps * hs / (ps - hs) : -2 * hs,
          Ms = Math.tan(Os);
        return Hs.FromValuesToRef(Ds, 0, 0, 0, 0, qs, 0, Ms, 0, 0, fs, 1, 0, 0, Ts, 0, os), Ps && os.multiplyToRef(ws, os), os._updateIdentityStatus(!1), os
      }
      static PerspectiveFovReverseLHToRef(ss, Cs, ts, ks, os) {
        let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ps = arguments.length > 6 ? arguments[6] : void 0,
          Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const zs = 1 / Math.tan(.5 * ss),
          hs = Es ? zs / Cs : zs,
          ps = Es ? zs : zs * Cs,
          xs = Math.tan(Os);
        return Hs.FromValuesToRef(hs, 0, 0, 0, 0, ps, 0, xs, 0, 0, -ts, 1, 0, 0, 1, 0, os), Ps && os.multiplyToRef(ws, os), os._updateIdentityStatus(!1), os
      }
      static PerspectiveFovRH(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Os = new Hs;
        return Hs.PerspectiveFovRHToRef(ss, Cs, ts, ks, Os, !0, os, Es, Ps), Os
      }
      static PerspectiveFovRHToRef(ss, Cs, ts, ks, os) {
        let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ps = arguments.length > 6 ? arguments[6] : void 0,
          Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const hs = ts,
          ps = ks,
          xs = 1 / Math.tan(.5 * ss),
          Ds = Es ? xs / Cs : xs,
          qs = Es ? xs : xs * Cs,
          fs = zs && 0 === hs ? 1 : 0 !== ps ? -(ps + hs) / (ps - hs) : -1,
          Ts = zs && 0 === hs ? 2 * ps : 0 !== ps ? -2 * ps * hs / (ps - hs) : -2 * hs,
          Ms = Math.tan(Os);
        return Hs.FromValuesToRef(Ds, 0, 0, 0, 0, qs, 0, Ms, 0, 0, fs, -1, 0, 0, Ts, 0, os), Ps && os.multiplyToRef(ws, os), os._updateIdentityStatus(!1), os
      }
      static PerspectiveFovReverseRHToRef(ss, Cs, ts, ks, os) {
        let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ps = arguments.length > 6 ? arguments[6] : void 0,
          Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const zs = 1 / Math.tan(.5 * ss),
          hs = Es ? zs / Cs : zs,
          ps = Es ? zs : zs * Cs,
          xs = Math.tan(Os);
        return Hs.FromValuesToRef(hs, 0, 0, 0, 0, ps, 0, xs, 0, 0, -ts, -1, 0, 0, -1, 0, os), Ps && os.multiplyToRef(ws, os), os._updateIdentityStatus(!1), os
      }
      static GetFinalMatrix(ss, Cs, ts, ks, os, Es) {
        const Ps = ss.width,
          Os = ss.height,
          zs = ss.x,
          hs = ss.y,
          ps = Hs.FromValues(Ps / 2, 0, 0, 0, 0, -Os / 2, 0, 0, 0, 0, Es - os, 0, zs + Ps / 2, Os / 2 + hs, os, 1),
          xs = new Hs;
        return Cs.multiplyToRef(ts, xs), xs.multiplyToRef(ks, xs), xs.multiplyToRef(ps, xs)
      }
      static GetAsMatrix2x2(ss) {
        const Cs = ss.m,
          ts = [Cs[0], Cs[1], Cs[4], Cs[5]];
        return Es.c.MatrixUse64Bits ? ts : new Float32Array(ts)
      }
      static GetAsMatrix3x3(ss) {
        const Cs = ss.m,
          ts = [Cs[0], Cs[1], Cs[2], Cs[4], Cs[5], Cs[6], Cs[8], Cs[9], Cs[10]];
        return Es.c.MatrixUse64Bits ? ts : new Float32Array(ts)
      }
      static Transpose(ss) {
        const Cs = new Hs;
        return Hs.TransposeToRef(ss, Cs), Cs
      }
      static TransposeToRef(ss, Cs) {
        const ts = ss.m,
          ks = ts[0],
          os = ts[4],
          Es = ts[8],
          Ps = ts[12],
          Os = ts[1],
          zs = ts[5],
          hs = ts[9],
          ps = ts[13],
          xs = ts[2],
          Ds = ts[6],
          qs = ts[10],
          fs = ts[14],
          Hs = ts[3],
          Ts = ts[7],
          Ms = ts[11],
          ws = ts[15],
          Xs = Cs._m;
        return Xs[0] = ks, Xs[1] = os, Xs[2] = Es, Xs[3] = Ps, Xs[4] = Os, Xs[5] = zs, Xs[6] = hs, Xs[7] = ps, Xs[8] = xs, Xs[9] = Ds, Xs[10] = qs, Xs[11] = fs, Xs[12] = Hs, Xs[13] = Ts, Xs[14] = Ms, Xs[15] = ws, Cs.markAsUpdated(), Cs._updateIdentityStatus(ss._isIdentity, ss._isIdentityDirty), Cs
      }
      static Reflection(ss) {
        const Cs = new Hs;
        return Hs.ReflectionToRef(ss, Cs), Cs
      }
      static ReflectionToRef(ss, Cs) {
        ss.normalize();
        const ts = ss.normal.x,
          ks = ss.normal.y,
          os = ss.normal.z,
          Es = -2 * ts,
          Ps = -2 * ks,
          Os = -2 * os;
        return Hs.FromValuesToRef(Es * ts + 1, Ps * ts, Os * ts, 0, Es * ks, Ps * ks + 1, Os * ks, 0, Es * os, Ps * os, Os * os + 1, 0, Es * ss.d, Ps * ss.d, Os * ss.d, 1, Cs), Cs
      }
      static FromXYZAxesToRef(ss, Cs, ts, ks) {
        return Hs.FromValuesToRef(ss._x, ss._y, ss._z, 0, Cs._x, Cs._y, Cs._z, 0, ts._x, ts._y, ts._z, 0, 0, 0, 0, 1, ks), ks
      }
      static FromQuaternionToRef(ss, Cs) {
        const ts = ss._x * ss._x,
          ks = ss._y * ss._y,
          os = ss._z * ss._z,
          Es = ss._x * ss._y,
          Ps = ss._z * ss._w,
          Os = ss._z * ss._x,
          zs = ss._y * ss._w,
          hs = ss._y * ss._z,
          ps = ss._x * ss._w;
        return Cs._m[0] = 1 - 2 * (ks + os), Cs._m[1] = 2 * (Es + Ps), Cs._m[2] = 2 * (Os - zs), Cs._m[3] = 0, Cs._m[4] = 2 * (Es - Ps), Cs._m[5] = 1 - 2 * (os + ts), Cs._m[6] = 2 * (hs + ps), Cs._m[7] = 0, Cs._m[8] = 2 * (Os + zs), Cs._m[9] = 2 * (hs - ps), Cs._m[10] = 1 - 2 * (ks + ts), Cs._m[11] = 0, Cs._m[12] = 0, Cs._m[13] = 0, Cs._m[14] = 0, Cs._m[15] = 1, Cs.markAsUpdated(), Cs
      }
    }
    Hs._IdentityReadOnly = Hs.Identity();
    class Ts {}
    Ts.pH = (0, os.c)(11, Ds.Zero), Ts.Matrix = (0, os.c)(2, Hs.Identity), Ts.Quaternion = (0, os.c)(3, fs.Zero);
    class Ms {}
    Ms.Vector2 = (0, os.c)(3, xs.Zero), Ms.pH = (0, os.c)(13, Ds.Zero), Ms.Vector4 = (0, os.c)(3, qs.Zero), Ms.Quaternion = (0, os.c)(3, fs.Zero), Ms.Matrix = (0, os.c)(8, Hs.Identity);
    const ws = Hs.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let Xs = !1;

    function As() {
      Xs || (Xs = !0, Object.defineProperties(xs.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ds.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(qs.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(fs.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Hs.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, hs.g)("BABYLON.Vector2", xs), (0, hs.g)("BABYLON.Vector3", Ds), (0, hs.g)("BABYLON.Vector4", qs), (0, hs.g)("BABYLON.Matrix", Hs))
    }
  },
  40199: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    const ks = "undefined" !== typeof WeakRef;
    class os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, Cs, ts, ks)
      }
      initialize(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = Cs, this.target = ts, this.currentTarget = ks, this
      }
    }
    class Es {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = Cs, this.scope = ts, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class Ps {
      static FromPromise(ss, Cs) {
        const ts = new Ps;
        return ss.then((ss => {
          ts.notifyObservers(ss)
        })).catch((ss => {
          if (!Cs) throw ss;
          Cs.notifyObservers(ss)
        })), ts
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Cs, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new os(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let Cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ts = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const os = new Es(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        os.unregisterOnNextCall = ts, Cs ? this._observers.unshift(os) : this._observers.push(os), this._onObserverAdded && this._onObserverAdded(os), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(os, this._lastNotifiedValue);
        const Ps = ks ? new WeakRef(this) : {
          deref: () => this
        };
        return os._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Cs = Ps.deref();
          Cs && (ss ? Cs.remove(os) : Cs._remove(os))
        }, os
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, Cs) {
        for (let ts = 0; ts < this._observers.length; ts++) {
          const ks = this._observers[ts];
          if (!ks._willBeUnregistered && (ks.callback === ss && (!Cs || Cs === ks.scope))) return this._deferUnregister(ks), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const ts = this._observers.indexOf(ss);
        return -1 !== ts && (Cs && this._numObserversMarkedAsDeleted--, this._observers.splice(ts, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const Es = this._eventState;
        Es.mask = Cs, Es.target = ts, Es.currentTarget = ks, Es.skipNextObservers = !1, Es.lastReturnValue = ss, Es.userInfo = os;
        for (const Ps of this._observers)
          if (!Ps._willBeUnregistered && (Ps.mask & Cs && (Ps.unregisterOnNextCall && this._deferUnregister(Ps), Ps.scope ? Es.lastReturnValue = Ps.callback.apply(Ps.scope, [ss, Es]) : Es.lastReturnValue = Ps.callback(ss, Es)), Es.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Cs), ss._willBeUnregistered) return;
        const ks = this._eventState;
        ks.mask = ts, ks.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(Cs, ks)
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
        const ss = new Ps;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Cs of this._observers)
          if (Cs.mask & ss || Cs.mask === ss) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);