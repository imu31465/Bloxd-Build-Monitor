export const id = 291;
export const ids = [291];
export const modules = {
  40293: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(40298);
    class Bs {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Bs.Instances = [], Bs.OnEnginesDisposedObservable = new fs.c, Bs._LastCreatedScene = null, Bs.UseFallbackTexture = !0, Bs.FallbackTexture = ""
  },
  40288: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      static SetMatrixPrecision(ss) {
        if (fs.MatrixTrackPrecisionChange = !1, ss && !fs.MatrixUse64Bits && fs.MatrixTrackedMatrices)
          for (let ds = 0; ds < fs.MatrixTrackedMatrices.length; ++ds) {
            const ss = fs.MatrixTrackedMatrices[ds],
              xs = ss._m;
            ss._m = new Array(16);
            for (let ds = 0; ds < 16; ++ds) ss._m[ds] = xs[ds]
          }
        fs.MatrixUse64Bits = ss, fs.MatrixCurrentType = fs.MatrixUse64Bits ? Array : Float32Array, fs.MatrixTrackedMatrices = null
      }
    }
    fs.MatrixUse64Bits = !1, fs.MatrixTrackPrecisionChange = !0, fs.MatrixCurrentType = Float32Array, fs.MatrixTrackedMatrices = []
  },
  40309: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => Es,
      f: () => rs,
      i: () => fs,
      j: () => Gs,
      k: () => Ys
    });
    class fs {}

    function Bs(ss) {
      ss.updateFlag = fs._UpdateFlagSeed++
    }

    function Gs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Bs = ss.cGs(),
        Gs = ds.cGs(),
        Ys = Bs[0],
        Xs = Bs[1],
        rs = Bs[2],
        Es = Bs[3],
        qs = Bs[4],
        Ns = Bs[5],
        Ks = Bs[6],
        ws = Bs[7],
        Ls = Bs[8],
        Vs = Bs[9],
        Fs = Bs[10],
        is = Bs[11],
        Os = Bs[12],
        ps = Bs[13],
        us = Bs[14],
        gs = Bs[15],
        es = Gs[0],
        Rs = Gs[1],
        Ss = Gs[2],
        bs = Gs[3],
        Ws = Gs[4],
        cs = Gs[5],
        Hs = Gs[6],
        vs = Gs[7],
        Us = Gs[8],
        Ts = Gs[9],
        ys = Gs[10],
        Zs = Gs[11],
        Cs = Gs[12],
        As = Gs[13],
        zs = Gs[14],
        as = Gs[15];
      xs[fs] = Ys * es + Xs * Ws + rs * Us + Es * Cs, xs[fs + 1] = Ys * Rs + Xs * cs + rs * Ts + Es * As, xs[fs + 2] = Ys * Ss + Xs * Hs + rs * ys + Es * zs, xs[fs + 3] = Ys * bs + Xs * vs + rs * Zs + Es * as, xs[fs + 4] = qs * es + Ns * Ws + Ks * Us + ws * Cs, xs[fs + 5] = qs * Rs + Ns * cs + Ks * Ts + ws * As, xs[fs + 6] = qs * Ss + Ns * Hs + Ks * ys + ws * zs, xs[fs + 7] = qs * bs + Ns * vs + Ks * Zs + ws * as, xs[fs + 8] = Ls * es + Vs * Ws + Fs * Us + is * Cs, xs[fs + 9] = Ls * Rs + Vs * cs + Fs * Ts + is * As, xs[fs + 10] = Ls * Ss + Vs * Hs + Fs * ys + is * zs, xs[fs + 11] = Ls * bs + Vs * vs + Fs * Zs + is * as, xs[fs + 12] = Os * es + ps * Ws + us * Us + gs * Cs, xs[fs + 13] = Os * Rs + ps * cs + us * Ts + gs * As, xs[fs + 14] = Os * Ss + ps * Hs + us * ys + gs * zs, xs[fs + 15] = Os * bs + ps * vs + us * Zs + gs * as
    }

    function Ys(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Gs(ss, ds, xs.cGs(), fs), Bs(xs)
    }

    function Xs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const fs = ss.cGs();
      ds[xs] = fs[0], ds[xs + 1] = fs[1], ds[xs + 2] = fs[2], ds[xs + 3] = fs[3], ds[xs + 4] = fs[4], ds[xs + 5] = fs[5], ds[xs + 6] = fs[6], ds[xs + 7] = fs[7], ds[xs + 8] = fs[8], ds[xs + 9] = fs[9], ds[xs + 10] = fs[10], ds[xs + 11] = fs[11], ds[xs + 12] = fs[12], ds[xs + 13] = fs[13], ds[xs + 14] = fs[14], ds[xs + 15] = fs[15]
    }

    function rs(ss, ds) {
      const xs = Es(ss, ds.cGs());
      return xs && Bs(ds), xs
    }

    function Es(ss, ds) {
      const xs = ss.cGs(),
        fs = xs[0],
        Bs = xs[1],
        Gs = xs[2],
        Ys = xs[3],
        Xs = xs[4],
        rs = xs[5],
        Es = xs[6],
        qs = xs[7],
        Ns = xs[8],
        Ks = xs[9],
        ws = xs[10],
        Ls = xs[11],
        Vs = xs[12],
        Fs = xs[13],
        is = xs[14],
        Os = xs[15],
        ps = ws * Os - is * Ls,
        us = Ks * Os - Fs * Ls,
        gs = Ks * is - Fs * ws,
        es = Ns * Os - Vs * Ls,
        Rs = Ns * is - ws * Vs,
        Ss = Ns * Fs - Vs * Ks,
        bs = +(rs * ps - Es * us + qs * gs),
        Ws = -(Xs * ps - Es * es + qs * Rs),
        cs = +(Xs * us - rs * es + qs * Ss),
        Hs = -(Xs * gs - rs * Rs + Es * Ss),
        vs = fs * bs + Bs * Ws + Gs * cs + Ys * Hs;
      if (0 === vs) return !1;
      const Us = 1 / vs,
        Ts = Es * Os - is * qs,
        ys = rs * Os - Fs * qs,
        Zs = rs * is - Fs * Es,
        Cs = Xs * Os - Vs * qs,
        As = Xs * is - Vs * Es,
        zs = Xs * Fs - Vs * rs,
        as = Es * Ls - ws * qs,
        ls = rs * Ls - Ks * qs,
        os = rs * ws - Ks * Es,
        ms = Xs * Ls - Ns * qs,
        Is = Xs * ws - Ns * Es,
        Qs = Xs * Ks - Ns * rs,
        ks = -(Bs * ps - Gs * us + Ys * gs),
        Ps = +(fs * ps - Gs * es + Ys * Rs),
        ns = -(fs * us - Bs * es + Ys * Ss),
        Ms = +(fs * gs - Bs * Rs + Gs * Ss),
        ts = +(Bs * Ts - Gs * ys + Ys * Zs),
        hs = -(fs * Ts - Gs * Cs + Ys * As),
        Ds = +(fs * ys - Bs * Cs + Ys * zs),
        sj = -(fs * Zs - Bs * As + Gs * zs),
        jj = -(Bs * as - Gs * ls + Ys * os),
        dj = +(fs * as - Gs * ms + Ys * Is),
        xj = -(fs * ls - Bs * ms + Ys * Qs),
        fj = +(fs * os - Bs * Is + Gs * Qs);
      return ds[0] = bs * Us, ds[1] = ks * Us, ds[2] = ts * Us, ds[3] = jj * Us, ds[4] = Ws * Us, ds[5] = Ps * Us, ds[6] = hs * Us, ds[7] = dj * Us, ds[8] = cs * Us, ds[9] = ns * Us, ds[10] = Ds * Us, ds[11] = xj * Us, ds[12] = Hs * Us, ds[13] = Ms * Us, ds[14] = sj * Us, ds[15] = fj * Us, !0
    }
    fs._UpdateFlagSeed = 0
  },
  40273: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Vs,
      f: () => Ls,
      j: () => us,
      k: () => is,
      m: () => Ns,
      o: () => Ks,
      p: () => ws
    });
    var fs = xs(40277),
      Bs = xs(40280),
      Gs = xs(40288),
      Ys = xs(40293),
      Xs = xs(40301),
      rs = xs(40309),
      Es = xs(40317);
    const qs = ss => parseInt(ss.toString().replace(/\W/g, ""));
    class Ns {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = ss, this.y = ds
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let ss = qs(this.x);
        return ss = 397 * ss ^ qs(this.y), ss
      }
      toArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ds] = this.x, ss[ds + 1] = this.y, this
      }
      NE(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ns.FromArrayToRef(ss, ds, this), this
      }
      cGs() {
        return [this.x, this.y]
      }
      Xk(ss) {
        return this.x = ss.x, this.y = ss.y, this
      }
      Bfs(ss, ds) {
        return this.x = ss, this.y = ds, this
      }
      set(ss, ds) {
        return this.Bfs(ss, ds)
      }
      vxs(ss) {
        return this.Bfs(ss, ss)
      }
      add(ss) {
        return new Ns(this.x + ss.x, this.y + ss.y)
      }
      addToRef(ss, ds) {
        return ds.x = this.x + ss.x, ds.y = this.y + ss.y, ds
      }
      addInPlace(ss) {
        return this.x += ss.x, this.y += ss.y, this
      }
      addInPlaceFromFloats(ss, ds) {
        return this.x += ss, this.y += ds, this
      }
      addVector3(ss) {
        return new Ns(this.x + ss.x, this.y + ss.y)
      }
      subtract(ss) {
        return new Ns(this.x - ss.x, this.y - ss.y)
      }
      subtractToRef(ss, ds) {
        return ds.x = this.x - ss.x, ds.y = this.y - ss.y, ds
      }
      yrs(ss) {
        return this.x -= ss.x, this.y -= ss.y, this
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this
      }
      multiply(ss) {
        return new Ns(this.x * ss.x, this.y * ss.y)
      }
      multiplyToRef(ss, ds) {
        return ds.x = this.x * ss.x, ds.y = this.y * ss.y, ds
      }
      multiplyByFloats(ss, ds) {
        return new Ns(this.x * ss, this.y * ds)
      }
      divide(ss) {
        return new Ns(this.x / ss.x, this.y / ss.y)
      }
      divideToRef(ss, ds) {
        return ds.x = this.x / ss.x, ds.y = this.y / ss.y, ds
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
      minimizeInPlaceFromFloats(ss, ds) {
        return this.x = Math.min(ss, this.x), this.y = Math.min(ds, this.y), this
      }
      maximizeInPlaceFromFloats(ss, ds) {
        return this.x = Math.max(ss, this.x), this.y = Math.max(ds, this.y), this
      }
      subtractFromFloats(ss, ds) {
        return new Ns(this.x - ss, this.y - ds)
      }
      subtractFromFloatsToRef(ss, ds, xs) {
        return xs.x = this.x - ss, xs.y = this.y - ds, xs
      }
      EL() {
        return new Ns(-this.x, -this.y)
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
        return new Ns(this.x * ss, this.y * ss)
      }
      scaleToRef(ss, ds) {
        return ds.x = this.x * ss, ds.y = this.y * ss, ds
      }
      scaleAndAddToRef(ss, ds) {
        return ds.x += this.x * ss, ds.y += this.y * ss, ds
      }
      equals(ss) {
        return ss && this.x === ss.x && this.y === ss.y
      }
      equalsWithEpsilon(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.b;
        return ss && (0, Xs.WithinEpsilon)(this.x, ss.x, ds) && (0, Xs.WithinEpsilon)(this.y, ss.y, ds)
      }
      uEs(ss, ds) {
        return this.x === ss && this.y === ds
      }
      floor() {
        return new Ns(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this.x), ss.y = Math.floor(this.y), ss
      }
      fract() {
        return new Ns(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(ss) {
        return ss.x = this.x - Math.floor(this.x), ss.y = this.y - Math.floor(this.y), ss
      }
      rotate(ss) {
        return this.rotateToRef(ss, new Ns)
      }
      rotateToRef(ss, ds) {
        const xs = Math.cos(ss),
          fs = Math.sin(ss);
        return ds.x = xs * this.x - fs * this.y, ds.y = fs * this.x + xs * this.y, ds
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
        const ss = new Ns;
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const ds = this.length();
        return 0 === ds || 1 === ds ? (ss.x = this.x, ss.y = this.y, ss) : this.scaleToRef(1 / ds, ss)
      }
      clone() {
        return new Ns(this.x, this.y)
      }
      dot(ss) {
        return this.x * ss.x + this.y * ss.y
      }
      static Zero() {
        return new Ns(0, 0)
      }
      static One() {
        return new Ns(1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ns((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Bfs((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
      }
      static get ZeroReadOnly() {
        return Ns._ZeroReadOnly
      }
      static FromArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ns(ss[ds], ss[ds + 1])
      }
      static FromArrayToRef(ss, ds, xs) {
        return xs.x = ss[ds], xs.y = ss[ds + 1], xs
      }
      static FromFloatsToRef(ss, ds, xs) {
        return xs.Bfs(ss, ds), xs
      }
      static CatmullRom(ss, ds, xs, fs, Bs) {
        const Gs = Bs * Bs,
          Ys = Bs * Gs,
          Xs = .5 * (2 * ds.x + (-ss.x + xs.x) * Bs + (2 * ss.x - 5 * ds.x + 4 * xs.x - fs.x) * Gs + (-ss.x + 3 * ds.x - 3 * xs.x + fs.x) * Ys),
          rs = .5 * (2 * ds.y + (-ss.y + xs.y) * Bs + (2 * ss.y - 5 * ds.y + 4 * xs.y - fs.y) * Gs + (-ss.y + 3 * ds.y - 3 * xs.y + fs.y) * Ys);
        return new Ns(Xs, rs)
      }
      static ClampToRef(ss, ds, xs, fs) {
        return fs.x = (0, Xs.Clamp)(ss.x, ds.x, xs.x), fs.y = (0, Xs.Clamp)(ss.y, ds.y, xs.y), fs
      }
      static Clamp(ss, ds, xs) {
        const fs = (0, Xs.Clamp)(ss.x, ds.x, xs.x),
          Bs = (0, Xs.Clamp)(ss.y, ds.y, xs.y);
        return new Ns(fs, Bs)
      }
      static Hermite(ss, ds, xs, fs, Bs) {
        const Gs = Bs * Bs,
          Ys = Bs * Gs,
          Xs = 2 * Ys - 3 * Gs + 1,
          rs = -2 * Ys + 3 * Gs,
          Es = Ys - 2 * Gs + Bs,
          qs = Ys - Gs,
          Ks = ss.x * Xs + xs.x * rs + ds.x * Es + fs.x * qs,
          ws = ss.y * Xs + xs.y * rs + ds.y * Es + fs.y * qs;
        return new Ns(Ks, ws)
      }
      static Hermite1stDerivative(ss, ds, xs, fs, Bs) {
        return this.Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, new Ns)
      }
      static Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Bs * Bs;
        return Gs.x = 6 * (Ys - Bs) * ss.x + (3 * Ys - 4 * Bs + 1) * ds.x + 6 * (-Ys + Bs) * xs.x + (3 * Ys - 2 * Bs) * fs.x, Gs.y = 6 * (Ys - Bs) * ss.y + (3 * Ys - 4 * Bs + 1) * ds.y + 6 * (-Ys + Bs) * xs.y + (3 * Ys - 2 * Bs) * fs.y, Gs
      }
      static Lerp(ss, ds, xs) {
        return Ns.LerpToRef(ss, ds, xs, new Ns)
      }
      static LerpToRef(ss, ds, xs, fs) {
        return fs.x = ss.x + (ds.x - ss.x) * xs, fs.y = ss.y + (ds.y - ss.y) * xs, fs
      }
      static Dot(ss, ds) {
        return ss.x * ds.x + ss.y * ds.y
      }
      static Normalize(ss) {
        return Ns.NormalizeToRef(ss, new Ns)
      }
      static NormalizeToRef(ss, ds) {
        return ss.normalizeToRef(ds), ds
      }
      static Minimize(ss, ds) {
        const xs = ss.x < ds.x ? ss.x : ds.x,
          fs = ss.y < ds.y ? ss.y : ds.y;
        return new Ns(xs, fs)
      }
      static Maximize(ss, ds) {
        const xs = ss.x > ds.x ? ss.x : ds.x,
          fs = ss.y > ds.y ? ss.y : ds.y;
        return new Ns(xs, fs)
      }
      static Transform(ss, ds) {
        return Ns.TransformToRef(ss, ds, new Ns)
      }
      static TransformToRef(ss, ds, xs) {
        const fs = ds.m,
          Bs = ss.x * fs[0] + ss.y * fs[4] + fs[12],
          Gs = ss.x * fs[1] + ss.y * fs[5] + fs[13];
        return xs.x = Bs, xs.y = Gs, xs
      }
      static PointInTriangle(ss, ds, xs, fs) {
        const Bs = .5 * (-xs.y * fs.x + ds.y * (-xs.x + fs.x) + ds.x * (xs.y - fs.y) + xs.x * fs.y),
          Gs = Bs < 0 ? -1 : 1,
          Ys = (ds.y * fs.x - ds.x * fs.y + (fs.y - ds.y) * ss.x + (ds.x - fs.x) * ss.y) * Gs,
          Xs = (ds.x * xs.y - ds.y * xs.x + (ds.y - xs.y) * ss.x + (xs.x - ds.x) * ss.y) * Gs;
        return Ys > 0 && Xs > 0 && Ys + Xs < 2 * Bs * Gs
      }
      static Distance(ss, ds) {
        return Math.sqrt(Ns.DistanceSquared(ss, ds))
      }
      static DistanceSquared(ss, ds) {
        const xs = ss.x - ds.x,
          fs = ss.y - ds.y;
        return xs * xs + fs * fs
      }
      static Center(ss, ds) {
        return Ns.CenterToRef(ss, ds, new Ns)
      }
      static CenterToRef(ss, ds, xs) {
        return xs.Bfs((ss.x + ds.x) / 2, (ss.y + ds.y) / 2)
      }
      static DistanceOfPointFromSegment(ss, ds, xs) {
        const fs = Ns.DistanceSquared(ds, xs);
        if (0 === fs) return Ns.Distance(ss, ds);
        const Bs = xs.subtract(ds),
          Gs = Math.max(0, Math.min(1, Ns.Dot(ss.subtract(ds), Bs) / fs)),
          Ys = ds.add(Bs.multiplyByFloats(Gs, Gs));
        return Ns.Distance(ss, Ys)
      }
    }
    Ns._V8PerformanceHack = new Ns(.5, .5), Ns._ZeroReadOnly = Ns.Zero();
    class Ks {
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
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = ss, this._y = ds, this._z = xs
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "kK"
      }
      getHashCode() {
        let ss = qs(this._x);
        return ss = 397 * ss ^ qs(this._y), ss = 397 * ss ^ qs(this._z), ss
      }
      cGs() {
        return [this._x, this._y, this._z]
      }
      toArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ds] = this._x, ss[ds + 1] = this._y, ss[ds + 2] = this._z, this
      }
      NE(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ks.FromArrayToRef(ss, ds, this), this
      }
      toQuaternion() {
        return Ls.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(ss, ds, xs) {
        return this._x += ss, this._y += ds, this._z += xs, this._isDirty = !0, this
      }
      add(ss) {
        return new Ks(this._x + ss._x, this._y + ss._y, this._z + ss._z)
      }
      addToRef(ss, ds) {
        return ds._x = this._x + ss._x, ds._y = this._y + ss._y, ds._z = this._z + ss._z, ds._isDirty = !0, ds
      }
      yrs(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._isDirty = !0, this
      }
      subtract(ss) {
        return new Ks(this._x - ss._x, this._y - ss._y, this._z - ss._z)
      }
      subtractToRef(ss, ds) {
        return this.subtractFromFloatsToRef(ss._x, ss._y, ss._z, ds)
      }
      subtractFromFloats(ss, ds, xs) {
        return new Ks(this._x - ss, this._y - ds, this._z - xs)
      }
      subtractFromFloatsToRef(ss, ds, xs, fs) {
        return fs._x = this._x - ss, fs._y = this._y - ds, fs._z = this._z - xs, fs._isDirty = !0, fs
      }
      EL() {
        return new Ks(-this._x, -this._y, -this._z)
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
        return new Ks(this._x * ss, this._y * ss, this._z * ss)
      }
      scaleToRef(ss, ds) {
        return ds._x = this._x * ss, ds._y = this._y * ss, ds._z = this._z * ss, ds._isDirty = !0, ds
      }
      getNormalToRef(ss) {
        const ds = this.length();
        let xs = Math.acos(this._y / ds);
        const fs = Math.atan2(this._z, this._x);
        xs > Math.PI / 2 ? xs -= Math.PI / 2 : xs += Math.PI / 2;
        const Bs = ds * Math.sin(xs) * Math.cos(fs),
          Gs = ds * Math.cos(xs),
          Ys = ds * Math.sin(xs) * Math.sin(fs);
        return ss.set(Bs, Gs, Ys), ss
      }
      applyRotationQuaternionToRef(ss, ds) {
        const xs = this._x,
          fs = this._y,
          Bs = this._z,
          Gs = ss._x,
          Ys = ss._y,
          Xs = ss._z,
          rs = ss._w,
          Es = 2 * (Ys * Bs - Xs * fs),
          qs = 2 * (Xs * xs - Gs * Bs),
          Ns = 2 * (Gs * fs - Ys * xs);
        return ds._x = xs + rs * Es + Ys * Ns - Xs * qs, ds._y = fs + rs * qs + Xs * Es - Gs * Ns, ds._z = Bs + rs * Ns + Gs * qs - Ys * Es, ds._isDirty = !0, ds
      }
      applyRotationQuaternionInPlace(ss) {
        return this.applyRotationQuaternionToRef(ss, this)
      }
      applyRotationQuaternion(ss) {
        return this.applyRotationQuaternionToRef(ss, new Ks)
      }
      scaleAndAddToRef(ss, ds) {
        return ds._x += this._x * ss, ds._y += this._y * ss, ds._z += this._z * ss, ds._isDirty = !0, ds
      }
      projectOnPlane(ss, ds) {
        return this.projectOnPlaneToRef(ss, ds, new Ks)
      }
      projectOnPlaneToRef(ss, ds, xs) {
        const fs = ss.normal,
          Bs = ss.d,
          Gs = Fs.kK[0];
        this.subtractToRef(ds, Gs), Gs.normalize();
        const Ys = Ks.Dot(Gs, fs);
        if (Math.abs(Ys) < 1e-10) xs.vxs(1 / 0);
        else {
          const ss = -(Ks.Dot(ds, fs) + Bs) / Ys,
            Xs = Gs.scaleInPlace(ss);
          ds.addToRef(Xs, xs)
        }
        return xs
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z
      }
      equalsWithEpsilon(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.b;
        return ss && (0, Xs.WithinEpsilon)(this._x, ss._x, ds) && (0, Xs.WithinEpsilon)(this._y, ss._y, ds) && (0, Xs.WithinEpsilon)(this._z, ss._z, ds)
      }
      uEs(ss, ds, xs) {
        return this._x === ss && this._y === ds && this._z === xs
      }
      multiplyInPlace(ss) {
        return this._x *= ss._x, this._y *= ss._y, this._z *= ss._z, this._isDirty = !0, this
      }
      multiply(ss) {
        return this.multiplyByFloats(ss._x, ss._y, ss._z)
      }
      multiplyToRef(ss, ds) {
        return ds._x = this._x * ss._x, ds._y = this._y * ss._y, ds._z = this._z * ss._z, ds._isDirty = !0, ds
      }
      multiplyByFloats(ss, ds, xs) {
        return new Ks(this._x * ss, this._y * ds, this._z * xs)
      }
      divide(ss) {
        return new Ks(this._x / ss._x, this._y / ss._y, this._z / ss._z)
      }
      divideToRef(ss, ds) {
        return ds._x = this._x / ss._x, ds._y = this._y / ss._y, ds._z = this._z / ss._z, ds._isDirty = !0, ds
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
      minimizeInPlaceFromFloats(ss, ds, xs) {
        return ss < this._x && (this.x = ss), ds < this._y && (this.y = ds), xs < this._z && (this.z = xs), this
      }
      maximizeInPlaceFromFloats(ss, ds, xs) {
        return ss > this._x && (this.x = ss), ds > this._y && (this.y = ds), xs > this._z && (this.z = xs), this
      }
      isNonUniformWithinEpsilon(ss) {
        const ds = Math.abs(this._x),
          xs = Math.abs(this._y);
        if (!(0, Xs.WithinEpsilon)(ds, xs, ss)) return !0;
        const fs = Math.abs(this._z);
        return !(0, Xs.WithinEpsilon)(ds, fs, ss) || !(0, Xs.WithinEpsilon)(xs, fs, ss)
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
        return new Ks(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(ss) {
        return ss._x = this._x - Math.floor(this._x), ss._y = this._y - Math.floor(this._y), ss._z = this._z - Math.floor(this._z), ss._isDirty = !0, ss
      }
      fract() {
        return new Ks(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
        const ds = Fs.kK[0].Xk(this);
        return this.x = ds[ss[0]], this.y = ds[ss[1]], this.z = ds[ss[2]], this
      }
      rotateByQuaternionToRef(ss, ds) {
        return ss.toRotationMatrix(Fs.Matrix[0]), Ks.TransformCoordinatesToRef(this, Fs.Matrix[0], ds), ds
      }
      rotateByQuaternionAroundPointToRef(ss, ds, xs) {
        return this.subtractToRef(ds, Fs.kK[0]), Fs.kK[0].rotateByQuaternionToRef(ss, Fs.kK[0]), ds.addToRef(Fs.kK[0], xs), xs
      }
      cross(ss) {
        return Ks.CrossToRef(this, ss, new Ks)
      }
      normalizeFromLength(ss) {
        return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
      }
      normalizeToNew() {
        return this.normalizeToRef(new Ks)
      }
      normalizeToRef(ss) {
        const ds = this.length();
        return 0 === ds || 1 === ds ? (ss._x = this._x, ss._y = this._y, ss._z = this._z, ss._isDirty = !0, ss) : this.scaleToRef(1 / ds, ss)
      }
      clone() {
        return new Ks(this._x, this._y, this._z)
      }
      Xk(ss) {
        return this.Bfs(ss._x, ss._y, ss._z)
      }
      Bfs(ss, ds, xs) {
        return this._x = ss, this._y = ds, this._z = xs, this._isDirty = !0, this
      }
      set(ss, ds, xs) {
        return this.Bfs(ss, ds, xs)
      }
      vxs(ss) {
        return this._x = this._y = this._z = ss, this._isDirty = !0, this
      }
      static GetClipFactor(ss, ds, xs, fs) {
        const Bs = Ks.Dot(ss, xs);
        return (Bs - fs) / (Bs - Ks.Dot(ds, xs))
      }
      static GetAngleBetweenVectors(ss, ds, xs) {
        const fs = ss.normalizeToRef(Fs.kK[1]),
          Bs = ds.normalizeToRef(Fs.kK[2]);
        let Gs = Ks.Dot(fs, Bs);
        Gs = (0, Xs.Clamp)(Gs, -1, 1);
        const Ys = Math.acos(Gs),
          rs = Fs.kK[3];
        return Ks.CrossToRef(fs, Bs, rs), Ks.Dot(rs, xs) > 0 ? isNaN(Ys) ? 0 : Ys : isNaN(Ys) ? -Math.PI : -Math.acos(Gs)
      }
      static GetAngleBetweenVectorsOnPlane(ss, ds, xs) {
        Fs.kK[0].Xk(ss);
        const fs = Fs.kK[0];
        Fs.kK[1].Xk(ds);
        const Bs = Fs.kK[1];
        Fs.kK[2].Xk(xs);
        const Gs = Fs.kK[2],
          Ys = Fs.kK[3],
          rs = Fs.kK[4];
        fs.normalize(), Bs.normalize(), Gs.normalize(), Ks.CrossToRef(Gs, fs, Ys), Ks.CrossToRef(Ys, Gs, rs);
        const Es = Math.atan2(Ks.Dot(Bs, Ys), Ks.Dot(Bs, rs));
        return (0, Xs.NormalizeRadians)(Es)
      }
      static PitchYawRollToMoveBetweenPointsToRef(ss, ds, xs) {
        const fs = is.kK[0];
        return ds.subtractToRef(ss, fs), xs._y = Math.atan2(fs.x, fs.z) || 0, xs._x = Math.atan2(Math.sqrt(fs.x ** 2 + fs.z ** 2), fs.y) || 0, xs._z = 0, xs._isDirty = !0, xs
      }
      static PitchYawRollToMoveBetweenPoints(ss, ds) {
        const xs = Ks.Zero();
        return Ks.PitchYawRollToMoveBetweenPointsToRef(ss, ds, xs)
      }
      static SlerpToRef(ss, ds, xs, Bs) {
        xs = (0, Xs.Clamp)(xs, 0, 1);
        const Gs = Fs.kK[0],
          Ys = Fs.kK[1];
        Gs.Xk(ss);
        const rs = Gs.length();
        Gs.normalizeFromLength(rs), Ys.Xk(ds);
        const Es = Ys.length();
        Ys.normalizeFromLength(Es);
        const qs = Ks.Dot(Gs, Ys);
        let Ns, ws;
        if (qs < 1 - fs.b) {
          const ss = Math.acos(qs),
            ds = 1 / Math.sin(ss);
          Ns = Math.sin((1 - xs) * ss) * ds, ws = Math.sin(xs * ss) * ds
        } else Ns = 1 - xs, ws = xs;
        return Gs.scaleInPlace(Ns), Ys.scaleInPlace(ws), Bs.Xk(Gs).addInPlace(Ys), Bs.scaleInPlace((0, Xs.Lerp)(rs, Es, xs)), Bs
      }
      static SmoothToRef(ss, ds, xs, fs, Bs) {
        return Ks.SlerpToRef(ss, ds, 0 === fs ? 1 : xs / fs, Bs), Bs
      }
      static FromArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ks(ss[ds], ss[ds + 1], ss[ds + 2])
      }
      static FromFloatArray(ss, ds) {
        return Ks.FromArray(ss, ds)
      }
      static FromArrayToRef(ss, ds, xs) {
        return xs._x = ss[ds], xs._y = ss[ds + 1], xs._z = ss[ds + 2], xs._isDirty = !0, xs
      }
      static FromFloatArrayToRef(ss, ds, xs) {
        return Ks.FromArrayToRef(ss, ds, xs)
      }
      static FromFloatsToRef(ss, ds, xs, fs) {
        return fs.Bfs(ss, ds, xs), fs
      }
      static Zero() {
        return new Ks(0, 0, 0)
      }
      static One() {
        return new Ks(1, 1, 1)
      }
      static Up() {
        return new Ks(0, 1, 0)
      }
      static get UpReadOnly() {
        return Ks._UpReadOnly
      }
      static get DownReadOnly() {
        return Ks._DownReadOnly
      }
      static get RightReadOnly() {
        return Ks._RightReadOnly
      }
      static get LeftReadOnly() {
        return Ks._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return Ks._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return Ks._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return Ks._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return Ks._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return Ks._ZeroReadOnly
      }
      static get OneReadOnly() {
        return Ks._OneReadOnly
      }
      static Down() {
        return new Ks(0, -1, 0)
      }
      static Forward() {
        return new Ks(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new Ks(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new Ks(1, 0, 0)
      }
      static Left() {
        return new Ks(-1, 0, 0)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ks((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Bfs((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
      }
      static TransformCoordinates(ss, ds) {
        const xs = Ks.Zero();
        return Ks.TransformCoordinatesToRef(ss, ds, xs), xs
      }
      static TransformCoordinatesToRef(ss, ds, xs) {
        return Ks.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, ds, xs), xs
      }
      static TransformCoordinatesFromFloatsToRef(ss, ds, xs, fs, Bs) {
        const Gs = fs.m,
          Ys = ss * Gs[0] + ds * Gs[4] + xs * Gs[8] + Gs[12],
          Xs = ss * Gs[1] + ds * Gs[5] + xs * Gs[9] + Gs[13],
          rs = ss * Gs[2] + ds * Gs[6] + xs * Gs[10] + Gs[14],
          Es = 1 / (ss * Gs[3] + ds * Gs[7] + xs * Gs[11] + Gs[15]);
        return Bs._x = Ys * Es, Bs._y = Xs * Es, Bs._z = rs * Es, Bs._isDirty = !0, Bs
      }
      static TransformNormal(ss, ds) {
        const xs = Ks.Zero();
        return Ks.TransformNormalToRef(ss, ds, xs), xs
      }
      static TransformNormalToRef(ss, ds, xs) {
        return this.TransformNormalFromFloatsToRef(ss._x, ss._y, ss._z, ds, xs), xs
      }
      static TransformNormalFromFloatsToRef(ss, ds, xs, fs, Bs) {
        const Gs = fs.m;
        return Bs._x = ss * Gs[0] + ds * Gs[4] + xs * Gs[8], Bs._y = ss * Gs[1] + ds * Gs[5] + xs * Gs[9], Bs._z = ss * Gs[2] + ds * Gs[6] + xs * Gs[10], Bs._isDirty = !0, Bs
      }
      static CatmullRom(ss, ds, xs, fs, Bs) {
        const Gs = Bs * Bs,
          Ys = Bs * Gs,
          Xs = .5 * (2 * ds._x + (-ss._x + xs._x) * Bs + (2 * ss._x - 5 * ds._x + 4 * xs._x - fs._x) * Gs + (-ss._x + 3 * ds._x - 3 * xs._x + fs._x) * Ys),
          rs = .5 * (2 * ds._y + (-ss._y + xs._y) * Bs + (2 * ss._y - 5 * ds._y + 4 * xs._y - fs._y) * Gs + (-ss._y + 3 * ds._y - 3 * xs._y + fs._y) * Ys),
          Es = .5 * (2 * ds._z + (-ss._z + xs._z) * Bs + (2 * ss._z - 5 * ds._z + 4 * xs._z - fs._z) * Gs + (-ss._z + 3 * ds._z - 3 * xs._z + fs._z) * Ys);
        return new Ks(Xs, rs, Es)
      }
      static Clamp(ss, ds, xs) {
        const fs = new Ks;
        return Ks.ClampToRef(ss, ds, xs, fs), fs
      }
      static ClampToRef(ss, ds, xs, fs) {
        let Bs = ss._x;
        Bs = Bs > xs._x ? xs._x : Bs, Bs = Bs < ds._x ? ds._x : Bs;
        let Gs = ss._y;
        Gs = Gs > xs._y ? xs._y : Gs, Gs = Gs < ds._y ? ds._y : Gs;
        let Ys = ss._z;
        return Ys = Ys > xs._z ? xs._z : Ys, Ys = Ys < ds._z ? ds._z : Ys, fs.Bfs(Bs, Gs, Ys), fs
      }
      static CheckExtends(ss, ds, xs) {
        ds.minimizeInPlace(ss), xs.maximizeInPlace(ss)
      }
      static Hermite(ss, ds, xs, fs, Bs) {
        const Gs = Bs * Bs,
          Ys = Bs * Gs,
          Xs = 2 * Ys - 3 * Gs + 1,
          rs = -2 * Ys + 3 * Gs,
          Es = Ys - 2 * Gs + Bs,
          qs = Ys - Gs,
          Ns = ss._x * Xs + xs._x * rs + ds._x * Es + fs._x * qs,
          ws = ss._y * Xs + xs._y * rs + ds._y * Es + fs._y * qs,
          Ls = ss._z * Xs + xs._z * rs + ds._z * Es + fs._z * qs;
        return new Ks(Ns, ws, Ls)
      }
      static Hermite1stDerivative(ss, ds, xs, fs, Bs) {
        const Gs = new Ks;
        return this.Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs), Gs
      }
      static Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Bs * Bs;
        return Gs._x = 6 * (Ys - Bs) * ss._x + (3 * Ys - 4 * Bs + 1) * ds._x + 6 * (-Ys + Bs) * xs._x + (3 * Ys - 2 * Bs) * fs._x, Gs._y = 6 * (Ys - Bs) * ss._y + (3 * Ys - 4 * Bs + 1) * ds._y + 6 * (-Ys + Bs) * xs._y + (3 * Ys - 2 * Bs) * fs._y, Gs._z = 6 * (Ys - Bs) * ss._z + (3 * Ys - 4 * Bs + 1) * ds._z + 6 * (-Ys + Bs) * xs._z + (3 * Ys - 2 * Bs) * fs._z, Gs._isDirty = !0, Gs
      }
      static Lerp(ss, ds, xs) {
        const fs = new Ks(0, 0, 0);
        return Ks.LerpToRef(ss, ds, xs, fs), fs
      }
      static LerpToRef(ss, ds, xs, fs) {
        return fs._x = ss._x + (ds._x - ss._x) * xs, fs._y = ss._y + (ds._y - ss._y) * xs, fs._z = ss._z + (ds._z - ss._z) * xs, fs._isDirty = !0, fs
      }
      static Dot(ss, ds) {
        return ss._x * ds._x + ss._y * ds._y + ss._z * ds._z
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z
      }
      static Cross(ss, ds) {
        const xs = new Ks;
        return Ks.CrossToRef(ss, ds, xs), xs
      }
      static CrossToRef(ss, ds, xs) {
        const fs = ss._y * ds._z - ss._z * ds._y,
          Bs = ss._z * ds._x - ss._x * ds._z,
          Gs = ss._x * ds._y - ss._y * ds._x;
        return xs.Bfs(fs, Bs, Gs), xs
      }
      static Normalize(ss) {
        const ds = Ks.Zero();
        return Ks.NormalizeToRef(ss, ds), ds
      }
      static NormalizeToRef(ss, ds) {
        return ss.normalizeToRef(ds), ds
      }
      static Project(ss, ds, xs, fs) {
        const Bs = new Ks;
        return Ks.ProjectToRef(ss, ds, xs, fs, Bs), Bs
      }
      static ProjectToRef(ss, ds, xs, fs, Bs) {
        const Gs = fs.width,
          Xs = fs.height,
          rs = fs.x,
          Es = fs.y,
          qs = Fs.Matrix[1],
          Ns = Ys.c.LastCreatedEngine?.isNDCHalfZRange,
          ws = Ns ? 1 : .5,
          Ls = Ns ? 0 : .5;
        Vs.FromValuesToRef(Gs / 2, 0, 0, 0, 0, -Xs / 2, 0, 0, 0, 0, ws, 0, rs + Gs / 2, Xs / 2 + Es, Ls, 1, qs);
        const is = Fs.Matrix[0];
        return ds.multiplyToRef(xs, is), is.multiplyToRef(qs, is), Ks.TransformCoordinatesToRef(ss, is, Bs), Bs
      }
      static Reflect(ss, ds) {
        return this.ReflectToRef(ss, ds, new Ks)
      }
      static ReflectToRef(ss, ds, xs) {
        const fs = is.kK[0];
        return fs.Xk(ds).scaleInPlace(2 * Ks.Dot(ss, ds)), xs.Xk(ss).yrs(fs)
      }
      static UnprojectFromTransform(ss, ds, xs, fs, Bs) {
        return this.Unproject(ss, ds, xs, fs, Bs, Vs.IdentityReadOnly)
      }
      static Unproject(ss, ds, xs, fs, Bs, Gs) {
        const Ys = new Ks;
        return Ks.UnprojectToRef(ss, ds, xs, fs, Bs, Gs, Ys), Ys
      }
      static UnprojectToRef(ss, ds, xs, fs, Bs, Gs, Ys) {
        return Ks.UnprojectFloatsToRef(ss._x, ss._y, ss._z, ds, xs, fs, Bs, Gs, Ys), Ys
      }
      static UnprojectFloatsToRef(ss, ds, xs, fs, Bs, Gs, Xs, rs, Es) {
        const qs = Fs.Matrix[0];
        Gs.multiplyToRef(Xs, qs), qs.multiplyToRef(rs, qs), qs.invert();
        const Ns = Fs.kK[0];
        return Ns.x = ss / fs * 2 - 1, Ns.y = -(ds / Bs * 2 - 1), Ys.c.LastCreatedEngine?.isNDCHalfZRange ? Ns.z = xs : Ns.z = 2 * xs - 1, Ks.TransformCoordinatesToRef(Ns, qs, Es), Es
      }
      static Minimize(ss, ds) {
        const xs = new Ks;
        return xs.Xk(ss), xs.minimizeInPlace(ds), xs
      }
      static Maximize(ss, ds) {
        const xs = new Ks;
        return xs.Xk(ss), xs.maximizeInPlace(ds), xs
      }
      static Distance(ss, ds) {
        return Math.sqrt(Ks.DistanceSquared(ss, ds))
      }
      static DistanceSquared(ss, ds) {
        const xs = ss._x - ds._x,
          fs = ss._y - ds._y,
          Bs = ss._z - ds._z;
        return xs * xs + fs * fs + Bs * Bs
      }
      static ProjectOnTriangleToRef(ss, ds, xs, Bs, Gs) {
        const Ys = Fs.kK[0],
          rs = Fs.kK[1],
          Es = Fs.kK[2],
          qs = Fs.kK[3],
          Ns = Fs.kK[4];
        xs.subtractToRef(ds, Ys), Bs.subtractToRef(ds, rs), Bs.subtractToRef(xs, Es);
        const ws = Ys.length(),
          Ls = rs.length(),
          Vs = Es.length();
        if (ws < fs.b || Ls < fs.b || Vs < fs.b) return Gs.Xk(ds), Ks.Distance(ss, ds);
        ss.subtractToRef(ds, Ns), Ks.CrossToRef(Ys, rs, qs);
        const is = qs.length();
        if (is < fs.b) return Gs.Xk(ds), Ks.Distance(ss, ds);
        qs.normalizeFromLength(is);
        let Os = Ns.length();
        if (Os < fs.b) return Gs.Xk(ds), 0;
        Ns.normalizeFromLength(Os);
        const ps = Ks.Dot(qs, Ns),
          us = Fs.kK[5],
          gs = Fs.kK[6];
        us.Xk(qs).scaleInPlace(-Os * ps), gs.Xk(ss).addInPlace(us);
        const es = Fs.kK[4],
          Rs = Fs.kK[5],
          Ss = Fs.kK[7],
          bs = Fs.kK[8];
        es.Xk(Ys).scaleInPlace(1 / ws), bs.Xk(rs).scaleInPlace(1 / Ls), es.addInPlace(bs).scaleInPlace(-1), Rs.Xk(Ys).scaleInPlace(-1 / ws), bs.Xk(Es).scaleInPlace(1 / Vs), Rs.addInPlace(bs).scaleInPlace(-1), Ss.Xk(Es).scaleInPlace(-1 / Vs), bs.Xk(rs).scaleInPlace(-1 / Ls), Ss.addInPlace(bs).scaleInPlace(-1);
        const Ws = Fs.kK[9];
        let cs;
        Ws.Xk(gs).yrs(ds), Ks.CrossToRef(es, Ws, bs), cs = Ks.Dot(bs, qs);
        const Hs = cs;
        Ws.Xk(gs).yrs(xs), Ks.CrossToRef(Rs, Ws, bs), cs = Ks.Dot(bs, qs);
        const vs = cs;
        Ws.Xk(gs).yrs(Bs), Ks.CrossToRef(Ss, Ws, bs), cs = Ks.Dot(bs, qs);
        const Us = cs,
          Ts = Fs.kK[10];
        let ys, Zs;
        Hs > 0 && vs < 0 ? (Ts.Xk(Ys), ys = ds, Zs = xs) : vs > 0 && Us < 0 ? (Ts.Xk(Es), ys = xs, Zs = Bs) : (Ts.Xk(rs).scaleInPlace(-1), ys = Bs, Zs = ds);
        const Cs = Fs.kK[9],
          As = Fs.kK[4];
        ys.subtractToRef(gs, bs), Zs.subtractToRef(gs, Cs), Ks.CrossToRef(bs, Cs, As);
        if (!(Ks.Dot(As, qs) < 0)) return Gs.Xk(gs), Math.abs(Os * ps);
        const zs = Fs.kK[5];
        Ks.CrossToRef(Ts, As, zs), zs.normalize();
        const as = Fs.kK[9];
        as.Xk(ys).yrs(gs);
        const ls = as.length();
        if (ls < fs.b) return Gs.Xk(ys), Ks.Distance(ss, ys);
        as.normalizeFromLength(ls);
        const os = Ks.Dot(zs, as),
          ms = Fs.kK[7];
        ms.Xk(gs).addInPlace(zs.scaleInPlace(ls * os)), bs.Xk(ms).yrs(ys), Os = Ts.length(), Ts.normalizeFromLength(Os);
        let Is = Ks.Dot(bs, Ts) / Math.max(Os, fs.b);
        return Is = (0, Xs.Clamp)(Is, 0, 1), ms.Xk(ys).addInPlace(Ts.scaleInPlace(Is * Os)), Gs.Xk(ms), Ks.Distance(ss, ms)
      }
      static Center(ss, ds) {
        return Ks.CenterToRef(ss, ds, Ks.Zero())
      }
      static CenterToRef(ss, ds, xs) {
        return xs.Bfs((ss._x + ds._x) / 2, (ss._y + ds._y) / 2, (ss._z + ds._z) / 2)
      }
      static RotationFromAxis(ss, ds, xs) {
        const fs = new Ks;
        return Ks.RotationFromAxisToRef(ss, ds, xs, fs), fs
      }
      static RotationFromAxisToRef(ss, ds, xs, fs) {
        const Bs = Fs.Quaternion[0];
        return Ls.RotationQuaternionFromAxisToRef(ss, ds, xs, Bs), Bs.toEulerAnglesToRef(fs), fs
      }
    }
    Ks._V8PerformanceHack = new Ks(.5, .5, .5), Ks._UpReadOnly = Ks.Up(), Ks._DownReadOnly = Ks.Down(), Ks._LeftHandedForwardReadOnly = Ks.Forward(!1), Ks._RightHandedForwardReadOnly = Ks.Forward(!0), Ks._LeftHandedBackwardReadOnly = Ks.Backward(!1), Ks._RightHandedBackwardReadOnly = Ks.Backward(!0), Ks._RightReadOnly = Ks.Right(), Ks._LeftReadOnly = Ks.Left(), Ks._ZeroReadOnly = Ks.Zero(), Ks._OneReadOnly = Ks.One();
    class ws {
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
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = ss, this._y = ds, this._z = xs, this._w = fs
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let ss = qs(this._x);
        return ss = 397 * ss ^ qs(this._y), ss = 397 * ss ^ qs(this._z), ss = 397 * ss ^ qs(this._w), ss
      }
      cGs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss, ds) {
        return void 0 === ds && (ds = 0), ss[ds] = this._x, ss[ds + 1] = this._y, ss[ds + 2] = this._z, ss[ds + 3] = this._w, this
      }
      NE(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ws.FromArrayToRef(ss, ds, this), this
      }
      addInPlace(ss) {
        return this.x += ss._x, this.y += ss._y, this.z += ss._z, this.w += ss._w, this
      }
      addInPlaceFromFloats(ss, ds, xs, fs) {
        return this.x += ss, this.y += ds, this.z += xs, this.w += fs, this
      }
      add(ss) {
        return new ws(this._x + ss.x, this._y + ss.y, this._z + ss.z, this._w + ss.w)
      }
      addToRef(ss, ds) {
        return ds.x = this._x + ss.x, ds.y = this._y + ss.y, ds.z = this._z + ss.z, ds.w = this._w + ss.w, ds
      }
      yrs(ss) {
        return this.x -= ss.x, this.y -= ss.y, this.z -= ss.z, this.w -= ss.w, this
      }
      subtract(ss) {
        return new ws(this._x - ss.x, this._y - ss.y, this._z - ss.z, this._w - ss.w)
      }
      subtractToRef(ss, ds) {
        return ds.x = this._x - ss.x, ds.y = this._y - ss.y, ds.z = this._z - ss.z, ds.w = this._w - ss.w, ds
      }
      subtractFromFloats(ss, ds, xs, fs) {
        return new ws(this._x - ss, this._y - ds, this._z - xs, this._w - fs)
      }
      subtractFromFloatsToRef(ss, ds, xs, fs, Bs) {
        return Bs.x = this._x - ss, Bs.y = this._y - ds, Bs.z = this._z - xs, Bs.w = this._w - fs, Bs
      }
      EL() {
        return new ws(-this._x, -this._y, -this._z, -this._w)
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
        return new ws(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, ds) {
        return ds.x = this._x * ss, ds.y = this._y * ss, ds.z = this._z * ss, ds.w = this._w * ss, ds
      }
      scaleAndAddToRef(ss, ds) {
        return ds.x += this._x * ss, ds.y += this._y * ss, ds.z += this._z * ss, ds.w += this._w * ss, ds
      }
      equals(ss) {
        return ss && this._x === ss.x && this._y === ss.y && this._z === ss.z && this._w === ss.w
      }
      equalsWithEpsilon(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.b;
        return ss && (0, Xs.WithinEpsilon)(this._x, ss.x, ds) && (0, Xs.WithinEpsilon)(this._y, ss.y, ds) && (0, Xs.WithinEpsilon)(this._z, ss.z, ds) && (0, Xs.WithinEpsilon)(this._w, ss.w, ds)
      }
      uEs(ss, ds, xs, fs) {
        return this._x === ss && this._y === ds && this._z === xs && this._w === fs
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this.z *= ss.z, this.w *= ss.w, this
      }
      multiply(ss) {
        return new ws(this._x * ss.x, this._y * ss.y, this._z * ss.z, this._w * ss.w)
      }
      multiplyToRef(ss, ds) {
        return ds.x = this._x * ss.x, ds.y = this._y * ss.y, ds.z = this._z * ss.z, ds.w = this._w * ss.w, ds
      }
      multiplyByFloats(ss, ds, xs, fs) {
        return new ws(this._x * ss, this._y * ds, this._z * xs, this._w * fs)
      }
      divide(ss) {
        return new ws(this._x / ss.x, this._y / ss.y, this._z / ss.z, this._w / ss.w)
      }
      divideToRef(ss, ds) {
        return ds.x = this._x / ss.x, ds.y = this._y / ss.y, ds.z = this._z / ss.z, ds.w = this._w / ss.w, ds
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
      minimizeInPlaceFromFloats(ss, ds, xs, fs) {
        return this.x = Math.min(ss, this._x), this.y = Math.min(ds, this._y), this.z = Math.min(xs, this._z), this.w = Math.min(fs, this._w), this
      }
      maximizeInPlaceFromFloats(ss, ds, xs, fs) {
        return this.x = Math.max(ss, this._x), this.y = Math.max(ds, this._y), this.z = Math.max(xs, this._z), this.w = Math.max(fs, this._w), this
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this._x), ss.y = Math.floor(this._y), ss.z = Math.floor(this._z), ss.w = Math.floor(this._w), ss
      }
      floor() {
        return new ws(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(ss) {
        return ss.x = this._x - Math.floor(this._x), ss.y = this._y - Math.floor(this._y), ss.z = this._z - Math.floor(this._z), ss.w = this._w - Math.floor(this._w), ss
      }
      fract() {
        return new ws(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
        return this.normalizeToRef(new ws)
      }
      normalizeToRef(ss) {
        const ds = this.length();
        return 0 === ds || 1 === ds ? (ss.x = this._x, ss.y = this._y, ss.z = this._z, ss.w = this._w, ss) : this.scaleToRef(1 / ds, ss)
      }
      toVector3() {
        return new Ks(this._x, this._y, this._z)
      }
      clone() {
        return new ws(this._x, this._y, this._z, this._w)
      }
      Xk(ss) {
        return this.x = ss.x, this.y = ss.y, this.z = ss.z, this.w = ss.w, this
      }
      Bfs(ss, ds, xs, fs) {
        return this.x = ss, this.y = ds, this.z = xs, this.w = fs, this
      }
      set(ss, ds, xs, fs) {
        return this.Bfs(ss, ds, xs, fs)
      }
      vxs(ss) {
        return this.x = this.y = this.z = this.w = ss, this
      }
      dot(ss) {
        return this._x * ss.x + this._y * ss.y + this._z * ss.z + this._w * ss.w
      }
      static FromArray(ss, ds) {
        return ds || (ds = 0), new ws(ss[ds], ss[ds + 1], ss[ds + 2], ss[ds + 3])
      }
      static FromArrayToRef(ss, ds, xs) {
        return xs.x = ss[ds], xs.y = ss[ds + 1], xs.z = ss[ds + 2], xs.w = ss[ds + 3], xs
      }
      static FromFloatArrayToRef(ss, ds, xs) {
        return ws.FromArrayToRef(ss, ds, xs), xs
      }
      static FromFloatsToRef(ss, ds, xs, fs, Bs) {
        return Bs.x = ss, Bs.y = ds, Bs.z = xs, Bs.w = fs, Bs
      }
      static Zero() {
        return new ws(0, 0, 0, 0)
      }
      static One() {
        return new ws(1, 1, 1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ws((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        return xs.x = (0, Xs.RandomRange)(ss, ds), xs.y = (0, Xs.RandomRange)(ss, ds), xs.z = (0, Xs.RandomRange)(ss, ds), xs.w = (0, Xs.RandomRange)(ss, ds), xs
      }
      static Clamp(ss, ds, xs) {
        return ws.ClampToRef(ss, ds, xs, new ws)
      }
      static ClampToRef(ss, ds, xs, fs) {
        return fs.x = (0, Xs.Clamp)(ss.x, ds.x, xs.x), fs.y = (0, Xs.Clamp)(ss.y, ds.y, xs.y), fs.z = (0, Xs.Clamp)(ss.z, ds.z, xs.z), fs.w = (0, Xs.Clamp)(ss.w, ds.w, xs.w), fs
      }
      static CheckExtends(ss, ds, xs) {
        ds.minimizeInPlace(ss), xs.maximizeInPlace(ss)
      }
      static get ZeroReadOnly() {
        return ws._ZeroReadOnly
      }
      static Normalize(ss) {
        return ws.NormalizeToRef(ss, new ws)
      }
      static NormalizeToRef(ss, ds) {
        return ss.normalizeToRef(ds), ds
      }
      static Minimize(ss, ds) {
        const xs = new ws;
        return xs.Xk(ss), xs.minimizeInPlace(ds), xs
      }
      static Maximize(ss, ds) {
        const xs = new ws;
        return xs.Xk(ss), xs.maximizeInPlace(ds), xs
      }
      static Distance(ss, ds) {
        return Math.sqrt(ws.DistanceSquared(ss, ds))
      }
      static DistanceSquared(ss, ds) {
        const xs = ss.x - ds.x,
          fs = ss.y - ds.y,
          Bs = ss.z - ds.z,
          Gs = ss.w - ds.w;
        return xs * xs + fs * fs + Bs * Bs + Gs * Gs
      }
      static Center(ss, ds) {
        return ws.CenterToRef(ss, ds, new ws)
      }
      static CenterToRef(ss, ds, xs) {
        return xs.x = (ss.x + ds.x) / 2, xs.y = (ss.y + ds.y) / 2, xs.z = (ss.z + ds.z) / 2, xs.w = (ss.w + ds.w) / 2, xs
      }
      static TransformCoordinates(ss, ds) {
        return ws.TransformCoordinatesToRef(ss, ds, new ws)
      }
      static TransformCoordinatesToRef(ss, ds, xs) {
        return ws.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, ds, xs), xs
      }
      static TransformCoordinatesFromFloatsToRef(ss, ds, xs, fs, Bs) {
        const Gs = fs.m,
          Ys = ss * Gs[0] + ds * Gs[4] + xs * Gs[8] + Gs[12],
          Xs = ss * Gs[1] + ds * Gs[5] + xs * Gs[9] + Gs[13],
          rs = ss * Gs[2] + ds * Gs[6] + xs * Gs[10] + Gs[14],
          Es = ss * Gs[3] + ds * Gs[7] + xs * Gs[11] + Gs[15];
        return Bs.x = Ys, Bs.y = Xs, Bs.z = rs, Bs.w = Es, Bs
      }
      static TransformNormal(ss, ds) {
        return ws.TransformNormalToRef(ss, ds, new ws)
      }
      static TransformNormalToRef(ss, ds, xs) {
        const fs = ds.m,
          Bs = ss.x * fs[0] + ss.y * fs[4] + ss.z * fs[8],
          Gs = ss.x * fs[1] + ss.y * fs[5] + ss.z * fs[9],
          Ys = ss.x * fs[2] + ss.y * fs[6] + ss.z * fs[10];
        return xs.x = Bs, xs.y = Gs, xs.z = Ys, xs.w = ss.w, xs
      }
      static TransformNormalFromFloatsToRef(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Bs.m;
        return Gs.x = ss * Ys[0] + ds * Ys[4] + xs * Ys[8], Gs.y = ss * Ys[1] + ds * Ys[5] + xs * Ys[9], Gs.z = ss * Ys[2] + ds * Ys[6] + xs * Ys[10], Gs.w = fs, Gs
      }
      static FromVector3(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ws(ss._x, ss._y, ss._z, ds)
      }
      static Dot(ss, ds) {
        return ss.x * ds.x + ss.y * ds.y + ss.z * ds.z + ss.w * ds.w
      }
    }
    ws._V8PerformanceHack = new ws(.5, .5, .5, .5), ws._ZeroReadOnly = ws.Zero();
    class Ls {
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
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = ss, this._y = ds, this._z = xs, this._w = fs
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let ss = qs(this._x);
        return ss = 397 * ss ^ qs(this._y), ss = 397 * ss ^ qs(this._z), ss = 397 * ss ^ qs(this._w), ss
      }
      cGs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ds] = this._x, ss[ds + 1] = this._y, ss[ds + 2] = this._z, ss[ds + 3] = this._w, this
      }
      NE(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ls.FromArrayToRef(ss, ds, this)
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z && this._w === ss._w
      }
      equalsWithEpsilon(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.b;
        return ss && (0, Xs.WithinEpsilon)(this._x, ss._x, ds) && (0, Xs.WithinEpsilon)(this._y, ss._y, ds) && (0, Xs.WithinEpsilon)(this._z, ss._z, ds) && (0, Xs.WithinEpsilon)(this._w, ss._w, ds)
      }
      isApprox(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.b;
        return ss && ((0, Xs.WithinEpsilon)(this._x, ss._x, ds) && (0, Xs.WithinEpsilon)(this._y, ss._y, ds) && (0, Xs.WithinEpsilon)(this._z, ss._z, ds) && (0, Xs.WithinEpsilon)(this._w, ss._w, ds) || (0, Xs.WithinEpsilon)(this._x, -ss._x, ds) && (0, Xs.WithinEpsilon)(this._y, -ss._y, ds) && (0, Xs.WithinEpsilon)(this._z, -ss._z, ds) && (0, Xs.WithinEpsilon)(this._w, -ss._w, ds))
      }
      clone() {
        return new Ls(this._x, this._y, this._z, this._w)
      }
      Xk(ss) {
        return this._x = ss._x, this._y = ss._y, this._z = ss._z, this._w = ss._w, this._isDirty = !0, this
      }
      Bfs(ss, ds, xs, fs) {
        return this._x = ss, this._y = ds, this._z = xs, this._w = fs, this._isDirty = !0, this
      }
      set(ss, ds, xs, fs) {
        return this.Bfs(ss, ds, xs, fs)
      }
      vxs(ss) {
        return this.Bfs(ss, ss, ss, ss)
      }
      add(ss) {
        return new Ls(this._x + ss._x, this._y + ss._y, this._z + ss._z, this._w + ss._w)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._w += ss._w, this._isDirty = !0, this
      }
      addToRef(ss, ds) {
        return ds._x = this._x + ss._x, ds._y = this._y + ss._y, ds._z = this._z + ss._z, ds._w = this._w + ss._w, ds._isDirty = !0, ds
      }
      addInPlaceFromFloats(ss, ds, xs, fs) {
        return this._x += ss, this._y += ds, this._z += xs, this._w += fs, this._isDirty = !0, this
      }
      subtractToRef(ss, ds) {
        return ds._x = this._x - ss._x, ds._y = this._y - ss._y, ds._z = this._z - ss._z, ds._w = this._w - ss._w, ds._isDirty = !0, ds
      }
      subtractFromFloats(ss, ds, xs, fs) {
        return this.subtractFromFloatsToRef(ss, ds, xs, fs, new Ls)
      }
      subtractFromFloatsToRef(ss, ds, xs, fs, Bs) {
        return Bs._x = this._x - ss, Bs._y = this._y - ds, Bs._z = this._z - xs, Bs._w = this._w - fs, Bs._isDirty = !0, Bs
      }
      subtract(ss) {
        return new Ls(this._x - ss._x, this._y - ss._y, this._z - ss._z, this._w - ss._w)
      }
      yrs(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._w -= ss._w, this._isDirty = !0, this
      }
      scale(ss) {
        return new Ls(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, ds) {
        return ds._x = this._x * ss, ds._y = this._y * ss, ds._z = this._z * ss, ds._w = this._w * ss, ds._isDirty = !0, ds
      }
      scaleInPlace(ss) {
        return this._x *= ss, this._y *= ss, this._z *= ss, this._w *= ss, this._isDirty = !0, this
      }
      scaleAndAddToRef(ss, ds) {
        return ds._x += this._x * ss, ds._y += this._y * ss, ds._z += this._z * ss, ds._w += this._w * ss, ds._isDirty = !0, ds
      }
      multiply(ss) {
        const ds = new Ls(0, 0, 0, 1);
        return this.multiplyToRef(ss, ds), ds
      }
      multiplyToRef(ss, ds) {
        const xs = this._x * ss._w + this._y * ss._z - this._z * ss._y + this._w * ss._x,
          fs = -this._x * ss._z + this._y * ss._w + this._z * ss._x + this._w * ss._y,
          Bs = this._x * ss._y - this._y * ss._x + this._z * ss._w + this._w * ss._z,
          Gs = -this._x * ss._x - this._y * ss._y - this._z * ss._z + this._w * ss._w;
        return ds.Bfs(xs, fs, Bs, Gs), ds
      }
      multiplyInPlace(ss) {
        return this.multiplyToRef(ss, this)
      }
      multiplyByFloats(ss, ds, xs, fs) {
        return this._x *= ss, this._y *= ds, this._z *= xs, this._w *= fs, this._isDirty = !0, this
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(ss, ds) {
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
      EL() {
        return this.negateToRef(new Ls)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(ss) {
        return ss._x = -this._x, ss._y = -this._y, ss._z = -this._z, ss._w = -this._w, ss._isDirty = !0, ss
      }
      uEs(ss, ds, xs, fs) {
        return this._x === ss && this._y === ds && this._z === xs && this._w === fs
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
        return ss.Bfs(-this._x, -this._y, -this._z, this._w), ss
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new Ls(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const ss = this.conjugate(),
          ds = this.lengthSquared();
        return 0 == ds || 1 == ds || ss.scaleInPlace(1 / ds), ss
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
        const ss = new Ls(0, 0, 0, 1);
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const ds = this.length();
        return 0 === ds || 1 === ds ? ss.Bfs(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / ds, ss)
      }
      toEulerAngles() {
        const ss = Ks.Zero();
        return this.toEulerAnglesToRef(ss), ss
      }
      toEulerAnglesToRef(ss) {
        const ds = this._z,
          xs = this._x,
          fs = this._y,
          Bs = this._w,
          Gs = fs * ds - xs * Bs,
          Ys = .4999999;
        if (Gs < -Ys) ss._y = 2 * Math.atan2(fs, Bs), ss._x = Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else if (Gs > Ys) ss._y = 2 * Math.atan2(fs, Bs), ss._x = -Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else {
          const Ys = Bs * Bs,
            Xs = ds * ds,
            rs = xs * xs,
            Es = fs * fs;
          ss._z = Math.atan2(2 * (xs * fs + ds * Bs), -Xs - rs + Es + Ys), ss._x = Math.asin(-2 * Gs), ss._y = Math.atan2(2 * (ds * xs + fs * Bs), Xs - rs - Es + Ys), ss._isDirty = !0
        }
        return ss
      }
      toAlphaBetaGammaToRef(ss) {
        const ds = this._z,
          xs = this._x,
          fs = this._y,
          Bs = this._w,
          Gs = Math.sqrt(xs * xs + fs * fs),
          Ys = Math.sqrt(ds * ds + Bs * Bs),
          Xs = 2 * Math.atan2(Gs, Ys),
          rs = 2 * Math.atan2(ds, Bs),
          Es = 2 * Math.atan2(fs, xs),
          qs = (rs + Es) / 2,
          Ns = (rs - Es) / 2;
        return ss.set(Ns, Xs, qs), ss
      }
      toRotationMatrix(ss) {
        return Vs.FromQuaternionToRef(this, ss), ss
      }
      fromRotationMatrix(ss) {
        return Ls.FromRotationMatrixToRef(ss, this), this
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z + this._w * ss._w
      }
      toAxisAngle() {
        const ss = Ks.Zero();
        return {
          axis: ss,
          angle: this.toAxisAngleToRef(ss)
        }
      }
      toAxisAngleToRef(ss) {
        let ds;
        const xs = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          fs = this._w;
        return xs > 0 ? (ds = 2 * Math.atan2(xs, fs), ss.set(this._x / xs, this._y / xs, this._z / xs)) : (ds = 0, ss.set(1, 0, 0)), ds
      }
      static FromRotationMatrix(ss) {
        const ds = new Ls;
        return Ls.FromRotationMatrixToRef(ss, ds), ds
      }
      static FromRotationMatrixToRef(ss, ds) {
        const xs = ss.m,
          fs = xs[0],
          Bs = xs[4],
          Gs = xs[8],
          Ys = xs[1],
          Xs = xs[5],
          rs = xs[9],
          Es = xs[2],
          qs = xs[6],
          Ns = xs[10],
          Ks = fs + Xs + Ns;
        let ws;
        return Ks > 0 ? (ws = .5 / Math.sqrt(Ks + 1), ds._w = .25 / ws, ds._x = (qs - rs) * ws, ds._y = (Gs - Es) * ws, ds._z = (Ys - Bs) * ws, ds._isDirty = !0) : fs > Xs && fs > Ns ? (ws = 2 * Math.sqrt(1 + fs - Xs - Ns), ds._w = (qs - rs) / ws, ds._x = .25 * ws, ds._y = (Bs + Ys) / ws, ds._z = (Gs + Es) / ws, ds._isDirty = !0) : Xs > Ns ? (ws = 2 * Math.sqrt(1 + Xs - fs - Ns), ds._w = (Gs - Es) / ws, ds._x = (Bs + Ys) / ws, ds._y = .25 * ws, ds._z = (rs + qs) / ws, ds._isDirty = !0) : (ws = 2 * Math.sqrt(1 + Ns - fs - Xs), ds._w = (Ys - Bs) / ws, ds._x = (Gs + Es) / ws, ds._y = (rs + qs) / ws, ds._z = .25 * ws, ds._isDirty = !0), ds
      }
      static Dot(ss, ds) {
        return ss._x * ds._x + ss._y * ds._y + ss._z * ds._z + ss._w * ds._w
      }
      static AreClose(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const fs = Ls.Dot(ss, ds);
        return 1 - fs * fs <= xs
      }
      static SmoothToRef(ss, ds, xs, fs, Bs) {
        let Gs = 0 === fs ? 1 : xs / fs;
        return Gs = (0, Xs.Clamp)(Gs, 0, 1), Ls.SlerpToRef(ss, ds, Gs, Bs), Bs
      }
      static Zero() {
        return new Ls(0, 0, 0, 0)
      }
      static Inverse(ss) {
        return new Ls(-ss._x, -ss._y, -ss._z, ss._w)
      }
      static InverseToRef(ss, ds) {
        return ds.set(-ss._x, -ss._y, -ss._z, ss._w), ds
      }
      static Identity() {
        return new Ls(0, 0, 0, 1)
      }
      static IsIdentity(ss) {
        return ss && 0 === ss._x && 0 === ss._y && 0 === ss._z && 1 === ss._w
      }
      static RotationAxis(ss, ds) {
        return Ls.RotationAxisToRef(ss, ds, new Ls)
      }
      static RotationAxisToRef(ss, ds, xs) {
        xs._w = Math.cos(ds / 2);
        const fs = Math.sin(ds / 2) / ss.length();
        return xs._x = ss._x * fs, xs._y = ss._y * fs, xs._z = ss._z * fs, xs._isDirty = !0, xs
      }
      static FromArray(ss, ds) {
        return ds || (ds = 0), new Ls(ss[ds], ss[ds + 1], ss[ds + 2], ss[ds + 3])
      }
      static FromArrayToRef(ss, ds, xs) {
        return xs._x = ss[ds], xs._y = ss[ds + 1], xs._z = ss[ds + 2], xs._w = ss[ds + 3], xs._isDirty = !0, xs
      }
      static FromFloatsToRef(ss, ds, xs, fs, Bs) {
        return Bs.Bfs(ss, ds, xs, fs), Bs
      }
      static FromEulerAngles(ss, ds, xs) {
        const fs = new Ls;
        return Ls.RotationYawPitchRollToRef(ds, ss, xs, fs), fs
      }
      static FromEulerAnglesToRef(ss, ds, xs, fs) {
        return Ls.RotationYawPitchRollToRef(ds, ss, xs, fs), fs
      }
      static FromEulerVector(ss) {
        const ds = new Ls;
        return Ls.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, ds), ds
      }
      static FromEulerVectorToRef(ss, ds) {
        return Ls.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, ds), ds
      }
      static FromUnitVectorsToRef(ss, ds, xs) {
        let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fs.b;
        const Gs = Ks.Dot(ss, ds) + 1;
        return Gs < Bs ? Math.abs(ss.x) > Math.abs(ss.z) ? xs.set(-ss.y, ss.x, 0, 0) : xs.set(0, -ss.z, ss.y, 0) : (Ks.CrossToRef(ss, ds, is.kK[0]), xs.set(is.kK[0].x, is.kK[0].y, is.kK[0].z, Gs)), xs.normalize()
      }
      static RotationYawPitchRoll(ss, ds, xs) {
        const fs = new Ls;
        return Ls.RotationYawPitchRollToRef(ss, ds, xs, fs), fs
      }
      static RotationYawPitchRollToRef(ss, ds, xs, fs) {
        const Bs = .5 * xs,
          Gs = .5 * ds,
          Ys = .5 * ss,
          Xs = Math.sin(Bs),
          rs = Math.cos(Bs),
          Es = Math.sin(Gs),
          qs = Math.cos(Gs),
          Ns = Math.sin(Ys),
          Ks = Math.cos(Ys);
        return fs._x = Ks * Es * rs + Ns * qs * Xs, fs._y = Ns * qs * rs - Ks * Es * Xs, fs._z = Ks * qs * Xs - Ns * Es * rs, fs._w = Ks * qs * rs + Ns * Es * Xs, fs._isDirty = !0, fs
      }
      static RotationAlphaBetaGamma(ss, ds, xs) {
        const fs = new Ls;
        return Ls.RotationAlphaBetaGammaToRef(ss, ds, xs, fs), fs
      }
      static RotationAlphaBetaGammaToRef(ss, ds, xs, fs) {
        const Bs = .5 * (xs + ss),
          Gs = .5 * (xs - ss),
          Ys = .5 * ds;
        return fs._x = Math.cos(Gs) * Math.sin(Ys), fs._y = Math.sin(Gs) * Math.sin(Ys), fs._z = Math.sin(Bs) * Math.cos(Ys), fs._w = Math.cos(Bs) * Math.cos(Ys), fs._isDirty = !0, fs
      }
      static RotationQuaternionFromAxis(ss, ds, xs) {
        const fs = new Ls(0, 0, 0, 0);
        return Ls.RotationQuaternionFromAxisToRef(ss, ds, xs, fs), fs
      }
      static RotationQuaternionFromAxisToRef(ss, ds, xs, fs) {
        const Bs = Fs.Matrix[0];
        return ss = ss.normalizeToRef(Fs.kK[0]), ds = ds.normalizeToRef(Fs.kK[1]), xs = xs.normalizeToRef(Fs.kK[2]), Vs.FromXYZAxesToRef(ss, ds, xs, Bs), Ls.FromRotationMatrixToRef(Bs, fs), fs
      }
      static FromLookDirectionLH(ss, ds) {
        const xs = new Ls;
        return Ls.FromLookDirectionLHToRef(ss, ds, xs), xs
      }
      static FromLookDirectionLHToRef(ss, ds, xs) {
        const fs = Fs.Matrix[0];
        return Vs.LookDirectionLHToRef(ss, ds, fs), Ls.FromRotationMatrixToRef(fs, xs), xs
      }
      static FromLookDirectionRH(ss, ds) {
        const xs = new Ls;
        return Ls.FromLookDirectionRHToRef(ss, ds, xs), xs
      }
      static FromLookDirectionRHToRef(ss, ds, xs) {
        const fs = Fs.Matrix[0];
        return Vs.LookDirectionRHToRef(ss, ds, fs), Ls.FromRotationMatrixToRef(fs, xs)
      }
      static Slerp(ss, ds, xs) {
        const fs = Ls.Identity();
        return Ls.SlerpToRef(ss, ds, xs, fs), fs
      }
      static SlerpToRef(ss, ds, xs, fs) {
        let Bs, Gs, Ys = ss._x * ds._x + ss._y * ds._y + ss._z * ds._z + ss._w * ds._w,
          Xs = !1;
        if (Ys < 0 && (Xs = !0, Ys = -Ys), Ys > .999999) Gs = 1 - xs, Bs = Xs ? -xs : xs;
        else {
          const ss = Math.acos(Ys),
            ds = 1 / Math.sin(ss);
          Gs = Math.sin((1 - xs) * ss) * ds, Bs = Xs ? -Math.sin(xs * ss) * ds : Math.sin(xs * ss) * ds
        }
        return fs._x = Gs * ss._x + Bs * ds._x, fs._y = Gs * ss._y + Bs * ds._y, fs._z = Gs * ss._z + Bs * ds._z, fs._w = Gs * ss._w + Bs * ds._w, fs._isDirty = !0, fs
      }
      static Hermite(ss, ds, xs, fs, Bs) {
        const Gs = Bs * Bs,
          Ys = Bs * Gs,
          Xs = 2 * Ys - 3 * Gs + 1,
          rs = -2 * Ys + 3 * Gs,
          Es = Ys - 2 * Gs + Bs,
          qs = Ys - Gs,
          Ns = ss._x * Xs + xs._x * rs + ds._x * Es + fs._x * qs,
          Ks = ss._y * Xs + xs._y * rs + ds._y * Es + fs._y * qs,
          ws = ss._z * Xs + xs._z * rs + ds._z * Es + fs._z * qs,
          Vs = ss._w * Xs + xs._w * rs + ds._w * Es + fs._w * qs;
        return new Ls(Ns, Ks, ws, Vs)
      }
      static Hermite1stDerivative(ss, ds, xs, fs, Bs) {
        const Gs = new Ls;
        return this.Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs), Gs
      }
      static Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Bs * Bs;
        return Gs._x = 6 * (Ys - Bs) * ss._x + (3 * Ys - 4 * Bs + 1) * ds._x + 6 * (-Ys + Bs) * xs._x + (3 * Ys - 2 * Bs) * fs._x, Gs._y = 6 * (Ys - Bs) * ss._y + (3 * Ys - 4 * Bs + 1) * ds._y + 6 * (-Ys + Bs) * xs._y + (3 * Ys - 2 * Bs) * fs._y, Gs._z = 6 * (Ys - Bs) * ss._z + (3 * Ys - 4 * Bs + 1) * ds._z + 6 * (-Ys + Bs) * xs._z + (3 * Ys - 2 * Bs) * fs._z, Gs._w = 6 * (Ys - Bs) * ss._w + (3 * Ys - 4 * Bs + 1) * ds._w + 6 * (-Ys + Bs) * xs._w + (3 * Ys - 2 * Bs) * fs._w, Gs._isDirty = !0, Gs
      }
      static Normalize(ss) {
        const ds = Ls.Zero();
        return Ls.NormalizeToRef(ss, ds), ds
      }
      static NormalizeToRef(ss, ds) {
        return ss.normalizeToRef(ds), ds
      }
      static Clamp(ss, ds, xs) {
        const fs = new Ls;
        return Ls.ClampToRef(ss, ds, xs, fs), fs
      }
      static ClampToRef(ss, ds, xs, fs) {
        return fs.Bfs((0, Xs.Clamp)(ss.x, ds.x, xs.x), (0, Xs.Clamp)(ss.y, ds.y, xs.y), (0, Xs.Clamp)(ss.z, ds.z, xs.z), (0, Xs.Clamp)(ss.w, ds.w, xs.w))
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ls((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Bfs((0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds), (0, Xs.RandomRange)(ss, ds))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(ss, ds) {
        return Math.sqrt(Ls.DistanceSquared(ss, ds))
      }
      static DistanceSquared(ss, ds) {
        const xs = ss.x - ds.x,
          fs = ss.y - ds.y,
          Bs = ss.z - ds.z,
          Gs = ss.w - ds.w;
        return xs * xs + fs * fs + Bs * Bs + Gs * Gs
      }
      static Center(ss, ds) {
        return Ls.CenterToRef(ss, ds, Ls.Zero())
      }
      static CenterToRef(ss, ds, xs) {
        return xs.Bfs((ss.x + ds.x) / 2, (ss.y + ds.y) / 2, (ss.z + ds.z) / 2, (ss.w + ds.w) / 2)
      }
    }
    Ls._V8PerformanceHack = new Ls(.5, .5, .5, .5);
    class Vs {
      static get Use64Bits() {
        return Gs.c.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = rs.i._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = ss, this._isIdentity3x2 = ss || xs, this._isIdentityDirty = !this._isIdentity && ds, this._isIdentity3x2Dirty = !this._isIdentity3x2 && fs
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Gs.c.MatrixTrackPrecisionChange && Gs.c.MatrixTrackedMatrices.push(this), this._m = new Gs.c.MatrixCurrentType(16), this.markAsUpdated()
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
          ds = ss[0],
          xs = ss[1],
          fs = ss[2],
          Bs = ss[3],
          Gs = ss[4],
          Ys = ss[5],
          Xs = ss[6],
          rs = ss[7],
          Es = ss[8],
          qs = ss[9],
          Ns = ss[10],
          Ks = ss[11],
          ws = ss[12],
          Ls = ss[13],
          Vs = ss[14],
          Fs = ss[15],
          is = Ns * Fs - Vs * Ks,
          Os = qs * Fs - Ls * Ks,
          ps = qs * Vs - Ls * Ns,
          us = Es * Fs - ws * Ks,
          gs = Es * Vs - Ns * ws,
          es = Es * Ls - ws * qs;
        return ds * +(Ys * is - Xs * Os + rs * ps) + xs * -(Gs * is - Xs * us + rs * gs) + fs * +(Gs * Os - Ys * us + rs * es) + Bs * -(Gs * ps - Ys * gs + Xs * es)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!ss) return this._m;
        const xs = this._m;
        for (let fs = 0; fs < 16; fs++) ss[ds + fs] = xs[fs];
        return this
      }
      cGs() {
        return this._m
      }
      NE(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Vs.FromArrayToRef(ss, ds, this)
      }
      Bfs() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return Vs.FromArrayToRef(ds, 0, this)
      }
      set() {
        const ss = this._m;
        for (let ds = 0; ds < 16; ds++) ss[ds] = ds < 0 || arguments.length <= ds ? void 0 : arguments[ds];
        return this.markAsUpdated(), this
      }
      vxs(ss) {
        const ds = this._m;
        for (let xs = 0; xs < 16; xs++) ds[xs] = ss;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return Vs.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(ss) {
        const ds = new Vs;
        return this.addToRef(ss, ds), ds
      }
      addToRef(ss, ds) {
        const xs = this._m,
          fs = ds._m,
          Bs = ss.m;
        for (let Gs = 0; Gs < 16; Gs++) fs[Gs] = xs[Gs] + Bs[Gs];
        return ds.markAsUpdated(), ds
      }
      addToSelf(ss) {
        const ds = this._m,
          xs = ss.m;
        return ds[0] += xs[0], ds[1] += xs[1], ds[2] += xs[2], ds[3] += xs[3], ds[4] += xs[4], ds[5] += xs[5], ds[6] += xs[6], ds[7] += xs[7], ds[8] += xs[8], ds[9] += xs[9], ds[10] += xs[10], ds[11] += xs[11], ds[12] += xs[12], ds[13] += xs[13], ds[14] += xs[14], ds[15] += xs[15], this.markAsUpdated(), this
      }
      addInPlace(ss) {
        const ds = this._m,
          xs = ss.m;
        for (let fs = 0; fs < 16; fs++) ds[fs] += xs[fs];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const ss = this._m;
        for (let ds = 0; ds < 16; ds++) ss[ds] += ds < 0 || arguments.length <= ds ? void 0 : arguments[ds];
        return this.markAsUpdated(), this
      }
      subtract(ss) {
        const ds = this._m,
          xs = ss.m;
        for (let fs = 0; fs < 16; fs++) ds[fs] -= xs[fs];
        return this.markAsUpdated(), this
      }
      subtractToRef(ss, ds) {
        const xs = this._m,
          fs = ss.m,
          Bs = ds._m;
        for (let Gs = 0; Gs < 16; Gs++) Bs[Gs] = xs[Gs] - fs[Gs];
        return ds.markAsUpdated(), ds
      }
      yrs(ss) {
        const ds = this._m,
          xs = ss.m;
        for (let fs = 0; fs < 16; fs++) ds[fs] -= xs[fs];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return this.subtractFromFloatsToRef(...ds, new Vs)
      }
      subtractFromFloatsToRef() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        const fs = ds.pop(),
          Bs = this._m,
          Gs = fs._m,
          Ys = ds;
        for (let Xs = 0; Xs < 16; Xs++) Gs[Xs] = Bs[Xs] - Ys[Xs];
        return fs.markAsUpdated(), fs
      }
      invertToRef(ss) {
        return !0 === this._isIdentity ? (Vs.IdentityToRef(ss), ss) : ((0, rs.d)(this, ss.cGs()) ? ss.markAsUpdated() : ss.Xk(this), ss)
      }
      addAtIndex(ss, ds) {
        return this._m[ss] += ds, this.markAsUpdated(), this
      }
      multiplyAtIndex(ss, ds) {
        return this._m[ss] *= ds, this.markAsUpdated(), this
      }
      setTranslationFromFloats(ss, ds, xs) {
        return this._m[12] = ss, this._m[13] = ds, this._m[14] = xs, this.markAsUpdated(), this
      }
      addTranslationFromFloats(ss, ds, xs) {
        return this._m[12] += ss, this._m[13] += ds, this._m[14] += xs, this.markAsUpdated(), this
      }
      setTranslation(ss) {
        return this.setTranslationFromFloats(ss._x, ss._y, ss._z)
      }
      getTranslation() {
        return new Ks(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(ss) {
        return ss.x = this._m[12], ss.y = this._m[13], ss.z = this._m[14], ss
      }
      removeRotationAndScaling() {
        const ss = this.m;
        return Vs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss[12], ss[13], ss[14], ss[15], this), this._updateIdentityStatus(0 === ss[12] && 0 === ss[13] && 0 === ss[14] && 1 === ss[15]), this
      }
      Xk(ss) {
        ss.copyToArray(this._m);
        const ds = ss;
        return this.updateFlag = ds.updateFlag, this._updateIdentityStatus(ds._isIdentity, ds._isIdentityDirty, ds._isIdentity3x2, ds._isIdentity3x2Dirty), this
      }
      copyToArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, rs.b)(this, ss, ds), this
      }
      multiply(ss) {
        const ds = new Vs;
        return this.multiplyToRef(ss, ds), ds
      }
      multiplyInPlace(ss) {
        const ds = this._m,
          xs = ss.m;
        for (let fs = 0; fs < 16; fs++) ds[fs] *= xs[fs];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const ss = this._m;
        for (let ds = 0; ds < 16; ds++) ss[ds] *= ds < 0 || arguments.length <= ds ? void 0 : arguments[ds];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        const fs = ds.pop(),
          Bs = this._m,
          Gs = fs._m,
          Ys = ds;
        for (let Xs = 0; Xs < 16; Xs++) Gs[Xs] = Bs[Xs] * Ys[Xs];
        return fs.markAsUpdated(), fs
      }
      multiplyToRef(ss, ds) {
        return this._isIdentity ? (ds.Xk(ss), ds) : ss._isIdentity ? (ds.Xk(this), ds) : (this.multiplyToArray(ss, ds._m, 0), ds.markAsUpdated(), ds)
      }
      multiplyToArray(ss, ds, xs) {
        return (0, rs.j)(this, ss, ds, xs), this
      }
      divide(ss) {
        return this.divideToRef(ss, new Vs)
      }
      divideToRef(ss, ds) {
        const xs = this._m,
          fs = ss.m,
          Bs = ds._m;
        for (let Gs = 0; Gs < 16; Gs++) Bs[Gs] = xs[Gs] / fs[Gs];
        return ds.markAsUpdated(), ds
      }
      divideInPlace(ss) {
        const ds = this._m,
          xs = ss.m;
        for (let fs = 0; fs < 16; fs++) ds[fs] /= xs[fs];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(ss) {
        const ds = this._m,
          xs = ss.m;
        for (let fs = 0; fs < 16; fs++) ds[fs] = Math.min(ds[fs], xs[fs]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const ss = this._m;
        for (let ds = 0; ds < 16; ds++) ss[ds] = Math.min(ss[ds], ds < 0 || arguments.length <= ds ? void 0 : arguments[ds]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(ss) {
        const ds = this._m,
          xs = ss.m;
        for (let fs = 0; fs < 16; fs++) ds[fs] = Math.max(ds[fs], xs[fs]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const ss = this._m;
        for (let ds = 0; ds < 16; ds++) ss[ds] = Math.max(ss[ds], ds < 0 || arguments.length <= ds ? void 0 : arguments[ds]);
        return this.markAsUpdated(), this
      }
      EL() {
        return this.negateToRef(new Vs)
      }
      negateInPlace() {
        const ss = this._m;
        for (let ds = 0; ds < 16; ds++) ss[ds] = -ss[ds];
        return this.markAsUpdated(), this
      }
      negateToRef(ss) {
        const ds = this._m,
          xs = ss._m;
        for (let fs = 0; fs < 16; fs++) xs[fs] = -ds[fs];
        return ss.markAsUpdated(), ss
      }
      equals(ss) {
        const ds = ss;
        if (!ds) return !1;
        if ((this._isIdentity || ds._isIdentity) && !this._isIdentityDirty && !ds._isIdentityDirty) return this._isIdentity && ds._isIdentity;
        const xs = this.m,
          fs = ds.m;
        return xs[0] === fs[0] && xs[1] === fs[1] && xs[2] === fs[2] && xs[3] === fs[3] && xs[4] === fs[4] && xs[5] === fs[5] && xs[6] === fs[6] && xs[7] === fs[7] && xs[8] === fs[8] && xs[9] === fs[9] && xs[10] === fs[10] && xs[11] === fs[11] && xs[12] === fs[12] && xs[13] === fs[13] && xs[14] === fs[14] && xs[15] === fs[15]
      }
      equalsWithEpsilon(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = this._m,
          fs = ss.m;
        for (let Bs = 0; Bs < 16; Bs++)
          if (!(0, Xs.WithinEpsilon)(xs[Bs], fs[Bs], ds)) return !1;
        return !0
      }
      uEs() {
        const ss = this._m;
        for (let ds = 0; ds < 16; ds++)
          if (ss[ds] != (ds < 0 || arguments.length <= ds ? void 0 : arguments[ds])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new Vs)
      }
      floorToRef(ss) {
        const ds = this._m,
          xs = ss._m;
        for (let fs = 0; fs < 16; fs++) xs[fs] = Math.floor(ds[fs]);
        return ss.markAsUpdated(), ss
      }
      fract() {
        return this.fractToRef(new Vs)
      }
      fractToRef(ss) {
        const ds = this._m,
          xs = ss._m;
        for (let fs = 0; fs < 16; fs++) xs[fs] = ds[fs] - Math.floor(ds[fs]);
        return ss.markAsUpdated(), ss
      }
      clone() {
        const ss = new Vs;
        return ss.Xk(this), ss
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let ss = qs(this._m[0]);
        for (let ds = 1; ds < 16; ds++) ss = 397 * ss ^ qs(this._m[ds]);
        return ss
      }
      decomposeToTransformNode(ss) {
        return ss.rotationQuaternion = ss.rotationQuaternion || new Ls, this.decompose(ss.yE, ss.rotationQuaternion, ss.position)
      }
      decompose(ss, ds, xs, fs) {
        let Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return xs && xs.vxs(0), ss && ss.vxs(1), ds && ds.Bfs(0, 0, 0, 1), !0;
        const Gs = this._m;
        if (xs && xs.Bfs(Gs[12], Gs[13], Gs[14]), (ss = ss || Fs.kK[0]).x = Math.sqrt(Gs[0] * Gs[0] + Gs[1] * Gs[1] + Gs[2] * Gs[2]), ss.y = Math.sqrt(Gs[4] * Gs[4] + Gs[5] * Gs[5] + Gs[6] * Gs[6]), ss.z = Math.sqrt(Gs[8] * Gs[8] + Gs[9] * Gs[9] + Gs[10] * Gs[10]), fs) {
          const ds = (Bs ? fs.absoluteScaling.x : fs.yE.x) < 0 ? -1 : 1,
            xs = (Bs ? fs.absoluteScaling.y : fs.yE.y) < 0 ? -1 : 1,
            Gs = (Bs ? fs.absoluteScaling.z : fs.yE.z) < 0 ? -1 : 1;
          ss.x *= ds, ss.y *= xs, ss.z *= Gs
        } else this.determinant() <= 0 && (ss.y *= -1);
        if (0 === ss._x || 0 === ss._y || 0 === ss._z) return ds && ds.Bfs(0, 0, 0, 1), !1;
        if (ds) {
          const xs = 1 / ss._x,
            fs = 1 / ss._y,
            Bs = 1 / ss._z;
          Vs.FromValuesToRef(Gs[0] * xs, Gs[1] * xs, Gs[2] * xs, 0, Gs[4] * fs, Gs[5] * fs, Gs[6] * fs, 0, Gs[8] * Bs, Gs[9] * Bs, Gs[10] * Bs, 0, 0, 0, 0, 1, Fs.Matrix[0]), Ls.FromRotationMatrixToRef(Fs.Matrix[0], ds)
        }
        return !0
      }
      getRow(ss) {
        if (ss < 0 || ss > 3) return null;
        const ds = 4 * ss;
        return new ws(this._m[ds + 0], this._m[ds + 1], this._m[ds + 2], this._m[ds + 3])
      }
      getRowToRef(ss, ds) {
        if (ss >= 0 && ss <= 3) {
          const xs = 4 * ss;
          ds.x = this._m[xs + 0], ds.y = this._m[xs + 1], ds.z = this._m[xs + 2], ds.w = this._m[xs + 3]
        }
        return ds
      }
      setRow(ss, ds) {
        return this.setRowFromFloats(ss, ds.x, ds.y, ds.z, ds.w)
      }
      transpose() {
        const ss = new Vs;
        return Vs.TransposeToRef(this, ss), ss
      }
      transposeToRef(ss) {
        return Vs.TransposeToRef(this, ss), ss
      }
      setRowFromFloats(ss, ds, xs, fs, Bs) {
        if (ss < 0 || ss > 3) return this;
        const Gs = 4 * ss;
        return this._m[Gs + 0] = ds, this._m[Gs + 1] = xs, this._m[Gs + 2] = fs, this._m[Gs + 3] = Bs, this.markAsUpdated(), this
      }
      scale(ss) {
        const ds = new Vs;
        return this.scaleToRef(ss, ds), ds
      }
      scaleToRef(ss, ds) {
        for (let xs = 0; xs < 16; xs++) ds._m[xs] = this._m[xs] * ss;
        return ds.markAsUpdated(), ds
      }
      scaleAndAddToRef(ss, ds) {
        for (let xs = 0; xs < 16; xs++) ds._m[xs] += this._m[xs] * ss;
        return ds.markAsUpdated(), ds
      }
      scaleInPlace(ss) {
        const ds = this._m;
        for (let xs = 0; xs < 16; xs++) ds[xs] *= ss;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(ss) {
        const ds = Fs.Matrix[0];
        this.invertToRef(ds), ds.transposeToRef(ss);
        const xs = ss._m;
        return Vs.FromValuesToRef(xs[0], xs[1], xs[2], 0, xs[4], xs[5], xs[6], 0, xs[8], xs[9], xs[10], 0, 0, 0, 0, 1, ss), ss
      }
      getRotationMatrix() {
        const ss = new Vs;
        return this.getRotationMatrixToRef(ss), ss
      }
      getRotationMatrixToRef(ss) {
        const ds = Fs.kK[0];
        if (!this.decompose(ds)) return Vs.IdentityToRef(ss), ss;
        const xs = this._m,
          fs = 1 / ds._x,
          Bs = 1 / ds._y,
          Gs = 1 / ds._z;
        return Vs.FromValuesToRef(xs[0] * fs, xs[1] * fs, xs[2] * fs, 0, xs[4] * Bs, xs[5] * Bs, xs[6] * Bs, 0, xs[8] * Gs, xs[9] * Gs, xs[10] * Gs, 0, 0, 0, 0, 1, ss), ss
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
        return this.multiplyToRef(Os, this), this
      }
      static FromArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = new Vs;
        return Vs.FromArrayToRef(ss, ds, xs), xs
      }
      static FromArrayToRef(ss, ds, xs) {
        for (let fs = 0; fs < 16; fs++) xs._m[fs] = ss[fs + ds];
        return xs.markAsUpdated(), xs
      }
      static FromFloat32ArrayToRefScaled(ss, ds, xs, fs) {
        return fs._m[0] = ss[0 + ds] * xs, fs._m[1] = ss[1 + ds] * xs, fs._m[2] = ss[2 + ds] * xs, fs._m[3] = ss[3 + ds] * xs, fs._m[4] = ss[4 + ds] * xs, fs._m[5] = ss[5 + ds] * xs, fs._m[6] = ss[6 + ds] * xs, fs._m[7] = ss[7 + ds] * xs, fs._m[8] = ss[8 + ds] * xs, fs._m[9] = ss[9 + ds] * xs, fs._m[10] = ss[10 + ds] * xs, fs._m[11] = ss[11 + ds] * xs, fs._m[12] = ss[12 + ds] * xs, fs._m[13] = ss[13 + ds] * xs, fs._m[14] = ss[14 + ds] * xs, fs._m[15] = ss[15 + ds] * xs, fs.markAsUpdated(), fs
      }
      static get IdentityReadOnly() {
        return Vs._IdentityReadOnly
      }
      static FromValuesToRef(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs) {
        const is = Fs._m;
        is[0] = ss, is[1] = ds, is[2] = xs, is[3] = fs, is[4] = Bs, is[5] = Gs, is[6] = Ys, is[7] = Xs, is[8] = rs, is[9] = Es, is[10] = qs, is[11] = Ns, is[12] = Ks, is[13] = ws, is[14] = Ls, is[15] = Vs, Fs.markAsUpdated()
      }
      static FromValues(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Fs) {
        const is = new Vs,
          Os = is._m;
        return Os[0] = ss, Os[1] = ds, Os[2] = xs, Os[3] = fs, Os[4] = Bs, Os[5] = Gs, Os[6] = Ys, Os[7] = Xs, Os[8] = rs, Os[9] = Es, Os[10] = qs, Os[11] = Ns, Os[12] = Ks, Os[13] = ws, Os[14] = Ls, Os[15] = Fs, is.markAsUpdated(), is
      }
      static Compose(ss, ds, xs) {
        const fs = new Vs;
        return Vs.ComposeToRef(ss, ds, xs, fs), fs
      }
      static ComposeToRef(ss, ds, xs, fs) {
        const Bs = fs._m,
          Gs = ds._x,
          Ys = ds._y,
          Xs = ds._z,
          rs = ds._w,
          Es = Gs + Gs,
          qs = Ys + Ys,
          Ns = Xs + Xs,
          Ks = Gs * Es,
          ws = Gs * qs,
          Ls = Gs * Ns,
          Vs = Ys * qs,
          Fs = Ys * Ns,
          is = Xs * Ns,
          Os = rs * Es,
          ps = rs * qs,
          us = rs * Ns,
          gs = ss._x,
          es = ss._y,
          Rs = ss._z;
        return Bs[0] = (1 - (Vs + is)) * gs, Bs[1] = (ws + us) * gs, Bs[2] = (Ls - ps) * gs, Bs[3] = 0, Bs[4] = (ws - us) * es, Bs[5] = (1 - (Ks + is)) * es, Bs[6] = (Fs + Os) * es, Bs[7] = 0, Bs[8] = (Ls + ps) * Rs, Bs[9] = (Fs - Os) * Rs, Bs[10] = (1 - (Ks + Vs)) * Rs, Bs[11] = 0, Bs[12] = xs._x, Bs[13] = xs._y, Bs[14] = xs._z, Bs[15] = 1, fs.markAsUpdated(), fs
      }
      static Identity() {
        const ss = Vs.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return ss._updateIdentityStatus(!0), ss
      }
      static IdentityToRef(ss) {
        return Vs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ss), ss._updateIdentityStatus(!0), ss
      }
      static Zero() {
        const ss = Vs.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return ss._updateIdentityStatus(!1), ss
      }
      static RotationX(ss) {
        const ds = new Vs;
        return Vs.RotationXToRef(ss, ds), ds
      }
      static Invert(ss) {
        const ds = new Vs;
        return ss.invertToRef(ds), ds
      }
      static RotationXToRef(ss, ds) {
        const xs = Math.sin(ss),
          fs = Math.cos(ss);
        return Vs.FromValuesToRef(1, 0, 0, 0, 0, fs, xs, 0, 0, -xs, fs, 0, 0, 0, 0, 1, ds), ds._updateIdentityStatus(1 === fs && 0 === xs), ds
      }
      static RotationY(ss) {
        const ds = new Vs;
        return Vs.RotationYToRef(ss, ds), ds
      }
      static RotationYToRef(ss, ds) {
        const xs = Math.sin(ss),
          fs = Math.cos(ss);
        return Vs.FromValuesToRef(fs, 0, -xs, 0, 0, 1, 0, 0, xs, 0, fs, 0, 0, 0, 0, 1, ds), ds._updateIdentityStatus(1 === fs && 0 === xs), ds
      }
      static RotationZ(ss) {
        const ds = new Vs;
        return Vs.RotationZToRef(ss, ds), ds
      }
      static RotationZToRef(ss, ds) {
        const xs = Math.sin(ss),
          fs = Math.cos(ss);
        return Vs.FromValuesToRef(fs, xs, 0, 0, -xs, fs, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ds), ds._updateIdentityStatus(1 === fs && 0 === xs), ds
      }
      static RotationAxis(ss, ds) {
        const xs = new Vs;
        return Vs.RotationAxisToRef(ss, ds, xs), xs
      }
      static RotationAxisToRef(ss, ds, xs) {
        const fs = Math.sin(-ds),
          Bs = Math.cos(-ds),
          Gs = 1 - Bs;
        ss = ss.normalizeToRef(Fs.kK[0]);
        const Ys = xs._m;
        return Ys[0] = ss._x * ss._x * Gs + Bs, Ys[1] = ss._x * ss._y * Gs - ss._z * fs, Ys[2] = ss._x * ss._z * Gs + ss._y * fs, Ys[3] = 0, Ys[4] = ss._y * ss._x * Gs + ss._z * fs, Ys[5] = ss._y * ss._y * Gs + Bs, Ys[6] = ss._y * ss._z * Gs - ss._x * fs, Ys[7] = 0, Ys[8] = ss._z * ss._x * Gs - ss._y * fs, Ys[9] = ss._z * ss._y * Gs + ss._x * fs, Ys[10] = ss._z * ss._z * Gs + Bs, Ys[11] = 0, Ys[12] = 0, Ys[13] = 0, Ys[14] = 0, Ys[15] = 1, xs.markAsUpdated(), xs
      }
      static RotationAlignToRef(ss, ds, xs) {
        let Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Gs = Ks.Dot(ds, ss),
          Ys = xs._m;
        if (Gs < -1 + fs.b) Ys[0] = -1, Ys[1] = 0, Ys[2] = 0, Ys[3] = 0, Ys[4] = 0, Ys[5] = Bs ? 1 : -1, Ys[6] = 0, Ys[7] = 0, Ys[8] = 0, Ys[9] = 0, Ys[10] = Bs ? -1 : 1, Ys[11] = 0;
        else {
          const xs = Ks.Cross(ds, ss),
            fs = 1 / (1 + Gs);
          Ys[0] = xs._x * xs._x * fs + Gs, Ys[1] = xs._y * xs._x * fs - xs._z, Ys[2] = xs._z * xs._x * fs + xs._y, Ys[3] = 0, Ys[4] = xs._x * xs._y * fs + xs._z, Ys[5] = xs._y * xs._y * fs + Gs, Ys[6] = xs._z * xs._y * fs - xs._x, Ys[7] = 0, Ys[8] = xs._x * xs._z * fs - xs._y, Ys[9] = xs._y * xs._z * fs + xs._x, Ys[10] = xs._z * xs._z * fs + Gs, Ys[11] = 0
        }
        return Ys[12] = 0, Ys[13] = 0, Ys[14] = 0, Ys[15] = 1, xs.markAsUpdated(), xs
      }
      static RotationYawPitchRoll(ss, ds, xs) {
        const fs = new Vs;
        return Vs.RotationYawPitchRollToRef(ss, ds, xs, fs), fs
      }
      static RotationYawPitchRollToRef(ss, ds, xs, fs) {
        return Ls.RotationYawPitchRollToRef(ss, ds, xs, Fs.Quaternion[0]), Fs.Quaternion[0].toRotationMatrix(fs), fs
      }
      static Scaling(ss, ds, xs) {
        const fs = new Vs;
        return Vs.ScalingToRef(ss, ds, xs, fs), fs
      }
      static ScalingToRef(ss, ds, xs, fs) {
        return Vs.FromValuesToRef(ss, 0, 0, 0, 0, ds, 0, 0, 0, 0, xs, 0, 0, 0, 0, 1, fs), fs._updateIdentityStatus(1 === ss && 1 === ds && 1 === xs), fs
      }
      static Translation(ss, ds, xs) {
        const fs = new Vs;
        return Vs.TranslationToRef(ss, ds, xs, fs), fs
      }
      static TranslationToRef(ss, ds, xs, fs) {
        return Vs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss, ds, xs, 1, fs), fs._updateIdentityStatus(0 === ss && 0 === ds && 0 === xs), fs
      }
      static Lerp(ss, ds, xs) {
        const fs = new Vs;
        return Vs.LerpToRef(ss, ds, xs, fs), fs
      }
      static LerpToRef(ss, ds, xs, fs) {
        const Bs = fs._m,
          Gs = ss.m,
          Ys = ds.m;
        for (let Xs = 0; Xs < 16; Xs++) Bs[Xs] = Gs[Xs] * (1 - xs) + Ys[Xs] * xs;
        return fs.markAsUpdated(), fs
      }
      static DecomposeLerp(ss, ds, xs) {
        const fs = new Vs;
        return Vs.DecomposeLerpToRef(ss, ds, xs, fs), fs
      }
      static DecomposeLerpToRef(ss, ds, xs, fs) {
        const Bs = Fs.kK[0],
          Gs = Fs.Quaternion[0],
          Ys = Fs.kK[1];
        ss.decompose(Bs, Gs, Ys);
        const Xs = Fs.kK[2],
          rs = Fs.Quaternion[1],
          Es = Fs.kK[3];
        ds.decompose(Xs, rs, Es);
        const qs = Fs.kK[4];
        Ks.LerpToRef(Bs, Xs, xs, qs);
        const Ns = Fs.Quaternion[2];
        Ls.SlerpToRef(Gs, rs, xs, Ns);
        const ws = Fs.kK[5];
        return Ks.LerpToRef(Ys, Es, xs, ws), Vs.ComposeToRef(qs, Ns, ws, fs), fs
      }
      static LookAtLH(ss, ds, xs) {
        const fs = new Vs;
        return Vs.LookAtLHToRef(ss, ds, xs, fs), fs
      }
      static LookAtLHToRef(ss, ds, xs, fs) {
        const Bs = Fs.kK[0],
          Gs = Fs.kK[1],
          Ys = Fs.kK[2];
        ds.subtractToRef(ss, Ys), Ys.normalize(), Ks.CrossToRef(xs, Ys, Bs);
        const Xs = Bs.lengthSquared();
        0 === Xs ? Bs.x = 1 : Bs.normalizeFromLength(Math.sqrt(Xs)), Ks.CrossToRef(Ys, Bs, Gs), Gs.normalize();
        const rs = -Ks.Dot(Bs, ss),
          Es = -Ks.Dot(Gs, ss),
          qs = -Ks.Dot(Ys, ss);
        return Vs.FromValuesToRef(Bs._x, Gs._x, Ys._x, 0, Bs._y, Gs._y, Ys._y, 0, Bs._z, Gs._z, Ys._z, 0, rs, Es, qs, 1, fs), fs
      }
      static LookAtRH(ss, ds, xs) {
        const fs = new Vs;
        return Vs.LookAtRHToRef(ss, ds, xs, fs), fs
      }
      static LookAtRHToRef(ss, ds, xs, fs) {
        const Bs = Fs.kK[0],
          Gs = Fs.kK[1],
          Ys = Fs.kK[2];
        ss.subtractToRef(ds, Ys), Ys.normalize(), Ks.CrossToRef(xs, Ys, Bs);
        const Xs = Bs.lengthSquared();
        0 === Xs ? Bs.x = 1 : Bs.normalizeFromLength(Math.sqrt(Xs)), Ks.CrossToRef(Ys, Bs, Gs), Gs.normalize();
        const rs = -Ks.Dot(Bs, ss),
          Es = -Ks.Dot(Gs, ss),
          qs = -Ks.Dot(Ys, ss);
        return Vs.FromValuesToRef(Bs._x, Gs._x, Ys._x, 0, Bs._y, Gs._y, Ys._y, 0, Bs._z, Gs._z, Ys._z, 0, rs, Es, qs, 1, fs), fs
      }
      static LookDirectionLH(ss, ds) {
        const xs = new Vs;
        return Vs.LookDirectionLHToRef(ss, ds, xs), xs
      }
      static LookDirectionLHToRef(ss, ds, xs) {
        const fs = Fs.kK[0];
        fs.Xk(ss), fs.scaleInPlace(-1);
        const Bs = Fs.kK[1];
        return Ks.CrossToRef(ds, fs, Bs), Vs.FromValuesToRef(Bs._x, Bs._y, Bs._z, 0, ds._x, ds._y, ds._z, 0, fs._x, fs._y, fs._z, 0, 0, 0, 0, 1, xs), xs
      }
      static LookDirectionRH(ss, ds) {
        const xs = new Vs;
        return Vs.LookDirectionRHToRef(ss, ds, xs), xs
      }
      static LookDirectionRHToRef(ss, ds, xs) {
        const fs = Fs.kK[2];
        return Ks.CrossToRef(ds, ss, fs), Vs.FromValuesToRef(fs._x, fs._y, fs._z, 0, ds._x, ds._y, ds._z, 0, ss._x, ss._y, ss._z, 0, 0, 0, 0, 1, xs), xs
      }
      static OrthoLH(ss, ds, xs, fs, Bs) {
        const Gs = new Vs;
        return Vs.OrthoLHToRef(ss, ds, xs, fs, Gs, Bs), Gs
      }
      static OrthoLHToRef(ss, ds, xs, fs, Bs, Gs) {
        const Ys = 2 / ss,
          Xs = 2 / ds,
          rs = 2 / (fs - xs),
          Es = -(fs + xs) / (fs - xs);
        return Vs.FromValuesToRef(Ys, 0, 0, 0, 0, Xs, 0, 0, 0, 0, rs, 0, 0, 0, Es, 1, Bs), Gs && Bs.multiplyToRef(Os, Bs), Bs._updateIdentityStatus(1 === Ys && 1 === Xs && 1 === rs && 0 === Es), Bs
      }
      static OrthoOffCenterLH(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = new Vs;
        return Vs.OrthoOffCenterLHToRef(ss, ds, xs, fs, Bs, Gs, Xs, Ys), Xs
      }
      static OrthoOffCenterLHToRef(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        const rs = 2 / (ds - ss),
          Es = 2 / (fs - xs),
          qs = 2 / (Gs - Bs),
          Ns = -(Gs + Bs) / (Gs - Bs),
          Ks = (ss + ds) / (ss - ds),
          ws = (fs + xs) / (xs - fs);
        return Vs.FromValuesToRef(rs, 0, 0, 0, 0, Es, 0, 0, 0, 0, qs, 0, Ks, ws, Ns, 1, Ys), Xs && Ys.multiplyToRef(Os, Ys), Ys.markAsUpdated(), Ys
      }
      static ObliqueOffCenterLHToRef(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
        const Ns = -Ys * Math.cos(Xs),
          Ks = -Ys * Math.sin(Xs);
        return Vs.TranslationToRef(0, 0, -rs, Fs.Matrix[1]), Vs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Ns, Ks, 1, 0, 0, 0, 0, 1, Fs.Matrix[0]), Fs.Matrix[1].multiplyToRef(Fs.Matrix[0], Fs.Matrix[0]), Vs.TranslationToRef(0, 0, rs, Fs.Matrix[1]), Fs.Matrix[0].multiplyToRef(Fs.Matrix[1], Fs.Matrix[0]), Vs.OrthoOffCenterLHToRef(ss, ds, xs, fs, Bs, Gs, Es, qs), Fs.Matrix[0].multiplyToRef(Es, Es), Es
      }
      static OrthoOffCenterRH(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = new Vs;
        return Vs.OrthoOffCenterRHToRef(ss, ds, xs, fs, Bs, Gs, Xs, Ys), Xs
      }
      static OrthoOffCenterRHToRef(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        return Vs.OrthoOffCenterLHToRef(ss, ds, xs, fs, Bs, Gs, Ys, Xs), Ys._m[10] *= -1, Ys
      }
      static ObliqueOffCenterRHToRef(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
        const Ns = Ys * Math.cos(Xs),
          Ks = Ys * Math.sin(Xs);
        return Vs.TranslationToRef(0, 0, rs, Fs.Matrix[1]), Vs.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Ns, Ks, 1, 0, 0, 0, 0, 1, Fs.Matrix[0]), Fs.Matrix[1].multiplyToRef(Fs.Matrix[0], Fs.Matrix[0]), Vs.TranslationToRef(0, 0, -rs, Fs.Matrix[1]), Fs.Matrix[0].multiplyToRef(Fs.Matrix[1], Fs.Matrix[0]), Vs.OrthoOffCenterRHToRef(ss, ds, xs, fs, Bs, Gs, Es, qs), Fs.Matrix[0].multiplyToRef(Es, Es), Es
      }
      static PerspectiveLH(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Ys = new Vs,
          Xs = 2 * xs / ss,
          rs = 2 * xs / ds,
          Es = (fs + xs) / (fs - xs),
          qs = -2 * fs * xs / (fs - xs),
          Ns = Math.tan(Gs);
        return Vs.FromValuesToRef(Xs, 0, 0, 0, 0, rs, 0, Ns, 0, 0, Es, 1, 0, 0, qs, 0, Ys), Bs && Ys.multiplyToRef(Os, Ys), Ys._updateIdentityStatus(!1), Ys
      }
      static PerspectiveFovLH(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Xs = new Vs;
        return Vs.PerspectiveFovLHToRef(ss, ds, xs, fs, Xs, !0, Bs, Gs, Ys), Xs
      }
      static PerspectiveFovLHToRef(ss, ds, xs, fs, Bs) {
        let Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ys = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          rs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Es = xs,
          qs = fs,
          Ns = 1 / Math.tan(.5 * ss),
          Ks = Gs ? Ns / ds : Ns,
          ws = Gs ? Ns : Ns * ds,
          Ls = rs && 0 === Es ? -1 : 0 !== qs ? (qs + Es) / (qs - Es) : 1,
          Fs = rs && 0 === Es ? 2 * qs : 0 !== qs ? -2 * qs * Es / (qs - Es) : -2 * Es,
          is = Math.tan(Xs);
        return Vs.FromValuesToRef(Ks, 0, 0, 0, 0, ws, 0, is, 0, 0, Ls, 1, 0, 0, Fs, 0, Bs), Ys && Bs.multiplyToRef(Os, Bs), Bs._updateIdentityStatus(!1), Bs
      }
      static PerspectiveFovReverseLHToRef(ss, ds, xs, fs, Bs) {
        let Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ys = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const rs = 1 / Math.tan(.5 * ss),
          Es = Gs ? rs / ds : rs,
          qs = Gs ? rs : rs * ds,
          Ns = Math.tan(Xs);
        return Vs.FromValuesToRef(Es, 0, 0, 0, 0, qs, 0, Ns, 0, 0, -xs, 1, 0, 0, 1, 0, Bs), Ys && Bs.multiplyToRef(Os, Bs), Bs._updateIdentityStatus(!1), Bs
      }
      static PerspectiveFovRH(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Xs = new Vs;
        return Vs.PerspectiveFovRHToRef(ss, ds, xs, fs, Xs, !0, Bs, Gs, Ys), Xs
      }
      static PerspectiveFovRHToRef(ss, ds, xs, fs, Bs) {
        let Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ys = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          rs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Es = xs,
          qs = fs,
          Ns = 1 / Math.tan(.5 * ss),
          Ks = Gs ? Ns / ds : Ns,
          ws = Gs ? Ns : Ns * ds,
          Ls = rs && 0 === Es ? 1 : 0 !== qs ? -(qs + Es) / (qs - Es) : -1,
          Fs = rs && 0 === Es ? 2 * qs : 0 !== qs ? -2 * qs * Es / (qs - Es) : -2 * Es,
          is = Math.tan(Xs);
        return Vs.FromValuesToRef(Ks, 0, 0, 0, 0, ws, 0, is, 0, 0, Ls, -1, 0, 0, Fs, 0, Bs), Ys && Bs.multiplyToRef(Os, Bs), Bs._updateIdentityStatus(!1), Bs
      }
      static PerspectiveFovReverseRHToRef(ss, ds, xs, fs, Bs) {
        let Gs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ys = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const rs = 1 / Math.tan(.5 * ss),
          Es = Gs ? rs / ds : rs,
          qs = Gs ? rs : rs * ds,
          Ns = Math.tan(Xs);
        return Vs.FromValuesToRef(Es, 0, 0, 0, 0, qs, 0, Ns, 0, 0, -xs, -1, 0, 0, -1, 0, Bs), Ys && Bs.multiplyToRef(Os, Bs), Bs._updateIdentityStatus(!1), Bs
      }
      static GetFinalMatrix(ss, ds, xs, fs, Bs, Gs) {
        const Ys = ss.width,
          Xs = ss.height,
          rs = ss.x,
          Es = ss.y,
          qs = Vs.FromValues(Ys / 2, 0, 0, 0, 0, -Xs / 2, 0, 0, 0, 0, Gs - Bs, 0, rs + Ys / 2, Xs / 2 + Es, Bs, 1),
          Ns = new Vs;
        return ds.multiplyToRef(xs, Ns), Ns.multiplyToRef(fs, Ns), Ns.multiplyToRef(qs, Ns)
      }
      static GetAsMatrix2x2(ss) {
        const ds = ss.m,
          xs = [ds[0], ds[1], ds[4], ds[5]];
        return Gs.c.MatrixUse64Bits ? xs : new Float32Array(xs)
      }
      static GetAsMatrix3x3(ss) {
        const ds = ss.m,
          xs = [ds[0], ds[1], ds[2], ds[4], ds[5], ds[6], ds[8], ds[9], ds[10]];
        return Gs.c.MatrixUse64Bits ? xs : new Float32Array(xs)
      }
      static Transpose(ss) {
        const ds = new Vs;
        return Vs.TransposeToRef(ss, ds), ds
      }
      static TransposeToRef(ss, ds) {
        const xs = ss.m,
          fs = xs[0],
          Bs = xs[4],
          Gs = xs[8],
          Ys = xs[12],
          Xs = xs[1],
          rs = xs[5],
          Es = xs[9],
          qs = xs[13],
          Ns = xs[2],
          Ks = xs[6],
          ws = xs[10],
          Ls = xs[14],
          Vs = xs[3],
          Fs = xs[7],
          is = xs[11],
          Os = xs[15],
          ps = ds._m;
        return ps[0] = fs, ps[1] = Bs, ps[2] = Gs, ps[3] = Ys, ps[4] = Xs, ps[5] = rs, ps[6] = Es, ps[7] = qs, ps[8] = Ns, ps[9] = Ks, ps[10] = ws, ps[11] = Ls, ps[12] = Vs, ps[13] = Fs, ps[14] = is, ps[15] = Os, ds.markAsUpdated(), ds._updateIdentityStatus(ss._isIdentity, ss._isIdentityDirty), ds
      }
      static Reflection(ss) {
        const ds = new Vs;
        return Vs.ReflectionToRef(ss, ds), ds
      }
      static ReflectionToRef(ss, ds) {
        ss.normalize();
        const xs = ss.normal.x,
          fs = ss.normal.y,
          Bs = ss.normal.z,
          Gs = -2 * xs,
          Ys = -2 * fs,
          Xs = -2 * Bs;
        return Vs.FromValuesToRef(Gs * xs + 1, Ys * xs, Xs * xs, 0, Gs * fs, Ys * fs + 1, Xs * fs, 0, Gs * Bs, Ys * Bs, Xs * Bs + 1, 0, Gs * ss.d, Ys * ss.d, Xs * ss.d, 1, ds), ds
      }
      static FromXYZAxesToRef(ss, ds, xs, fs) {
        return Vs.FromValuesToRef(ss._x, ss._y, ss._z, 0, ds._x, ds._y, ds._z, 0, xs._x, xs._y, xs._z, 0, 0, 0, 0, 1, fs), fs
      }
      static FromQuaternionToRef(ss, ds) {
        const xs = ss._x * ss._x,
          fs = ss._y * ss._y,
          Bs = ss._z * ss._z,
          Gs = ss._x * ss._y,
          Ys = ss._z * ss._w,
          Xs = ss._z * ss._x,
          rs = ss._y * ss._w,
          Es = ss._y * ss._z,
          qs = ss._x * ss._w;
        return ds._m[0] = 1 - 2 * (fs + Bs), ds._m[1] = 2 * (Gs + Ys), ds._m[2] = 2 * (Xs - rs), ds._m[3] = 0, ds._m[4] = 2 * (Gs - Ys), ds._m[5] = 1 - 2 * (Bs + xs), ds._m[6] = 2 * (Es + qs), ds._m[7] = 0, ds._m[8] = 2 * (Xs + rs), ds._m[9] = 2 * (Es - qs), ds._m[10] = 1 - 2 * (fs + xs), ds._m[11] = 0, ds._m[12] = 0, ds._m[13] = 0, ds._m[14] = 0, ds._m[15] = 1, ds.markAsUpdated(), ds
      }
    }
    Vs._IdentityReadOnly = Vs.Identity();
    class Fs {}
    Fs.kK = (0, Bs.f)(11, Ks.Zero), Fs.Matrix = (0, Bs.f)(2, Vs.Identity), Fs.Quaternion = (0, Bs.f)(3, Ls.Zero);
    class is {}
    is.Vector2 = (0, Bs.f)(3, Ns.Zero), is.kK = (0, Bs.f)(13, Ks.Zero), is.Vector4 = (0, Bs.f)(3, ws.Zero), is.Quaternion = (0, Bs.f)(3, Ls.Zero), is.Matrix = (0, Bs.f)(8, Vs.Identity);
    const Os = Vs.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let ps = !1;

    function us() {
      ps || (ps = !0, Object.defineProperties(Ns.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ks.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ws.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ls.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Vs.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, Es.e)("BABYLON.Vector2", Ns), (0, Es.e)("BABYLON.Vector3", Ks), (0, Es.e)("BABYLON.Vector4", ws), (0, Es.e)("BABYLON.Matrix", Vs))
    }
  },
  40298: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys
    });
    const fs = "undefined" !== typeof WeakRef;
    class Bs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, ds, xs, fs)
      }
      initialize(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = ds, this.target = xs, this.currentTarget = fs, this
      }
    }
    class Gs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = ds, this.scope = xs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class Ys {
      static FromPromise(ss, ds) {
        const xs = new Ys;
        return ss.then((ss => {
          xs.notifyObservers(ss)
        })).catch((ss => {
          if (!ds) throw ss;
          ds.notifyObservers(ss)
        })), xs
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = ds, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Bs(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let ds = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const Bs = new Gs(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Bs.unregisterOnNextCall = xs, ds ? this._observers.unshift(Bs) : this._observers.push(Bs), this._onObserverAdded && this._onObserverAdded(Bs), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Bs, this._lastNotifiedValue);
        const Ys = fs ? new WeakRef(this) : {
          deref: () => this
        };
        return Bs._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const ds = Ys.deref();
          ds && (ss ? ds.remove(Bs) : ds._remove(Bs))
        }, Bs
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, ds) {
        for (let xs = 0; xs < this._observers.length; xs++) {
          const fs = this._observers[xs];
          if (!fs._willBeUnregistered && (fs.callback === ss && (!ds || ds === fs.scope))) return this._deferUnregister(fs), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const xs = this._observers.indexOf(ss);
        return -1 !== xs && (ds && this._numObserversMarkedAsDeleted--, this._observers.splice(xs, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const Gs = this._eventState;
        Gs.mask = ds, Gs.target = xs, Gs.currentTarget = fs, Gs.skipNextObservers = !1, Gs.lastReturnValue = ss, Gs.userInfo = Bs;
        for (const Ys of this._observers)
          if (!Ys._willBeUnregistered && (Ys.mask & ds && (Ys.unregisterOnNextCall && this._deferUnregister(Ys), Ys.scope ? Gs.lastReturnValue = Ys.callback.apply(Ys.scope, [ss, Gs]) : Gs.lastReturnValue = Ys.callback(ss, Gs)), Gs.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ds), ss._willBeUnregistered) return;
        const fs = this._eventState;
        fs.mask = xs, fs.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(ds, fs)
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
        const ss = new Ys;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const ds of this._observers)
          if (ds.mask & ss || ds.mask === ss) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);