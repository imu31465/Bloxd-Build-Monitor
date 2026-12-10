export const id = 304;
export const ids = [304];
export const modules = {
  41116: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(41119);
    class ns {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    ns.Instances = [], ns.OnEnginesDisposedObservable = new us.b, ns._LastCreatedScene = null, ns.UseFallbackTexture = !0, ns.FallbackTexture = ""
  },
  41109: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      static SetMatrixPrecision(ss) {
        if (us.MatrixTrackPrecisionChange = !1, ss && !us.MatrixUse64Bits && us.MatrixTrackedMatrices)
          for (let ws = 0; ws < us.MatrixTrackedMatrices.length; ++ws) {
            const ss = us.MatrixTrackedMatrices[ws],
              Gs = ss._m;
            ss._m = new Array(16);
            for (let ws = 0; ws < 16; ++ws) ss._m[ws] = Gs[ws]
          }
        us.MatrixUse64Bits = ss, us.MatrixCurrentType = us.MatrixUse64Bits ? Array : Float32Array, us.MatrixTrackedMatrices = null
      }
    }
    us.MatrixUse64Bits = !1, us.MatrixTrackPrecisionChange = !0, us.MatrixCurrentType = Float32Array, us.MatrixTrackedMatrices = []
  },
  41130: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      c: () => os,
      g: () => bs,
      i: () => us,
      j: () => cs,
      k: () => Es
    });
    class us {}

    function ns(ss) {
      ss.updateFlag = us._UpdateFlagSeed++
    }

    function cs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const ns = ss.MJs(),
        cs = ws.MJs(),
        Es = ns[0],
        Ks = ns[1],
        bs = ns[2],
        os = ns[3],
        Zs = ns[4],
        Us = ns[5],
        Ps = ns[6],
        xs = ns[7],
        qs = ns[8],
        ks = ns[9],
        Qs = ns[10],
        Ms = ns[11],
        ls = ns[12],
        Cs = ns[13],
        ms = ns[14],
        gs = ns[15],
        rs = cs[0],
        Ds = cs[1],
        ys = cs[2],
        Fs = cs[3],
        zs = cs[4],
        Os = cs[5],
        Is = cs[6],
        es = cs[7],
        Bs = cs[8],
        Hs = cs[9],
        Ts = cs[10],
        hs = cs[11],
        Ss = cs[12],
        ts = cs[13],
        Rs = cs[14],
        Ws = cs[15];
      Gs[us] = Es * rs + Ks * zs + bs * Bs + os * Ss, Gs[us + 1] = Es * Ds + Ks * Os + bs * Hs + os * ts, Gs[us + 2] = Es * ys + Ks * Is + bs * Ts + os * Rs, Gs[us + 3] = Es * Fs + Ks * es + bs * hs + os * Ws, Gs[us + 4] = Zs * rs + Us * zs + Ps * Bs + xs * Ss, Gs[us + 5] = Zs * Ds + Us * Os + Ps * Hs + xs * ts, Gs[us + 6] = Zs * ys + Us * Is + Ps * Ts + xs * Rs, Gs[us + 7] = Zs * Fs + Us * es + Ps * hs + xs * Ws, Gs[us + 8] = qs * rs + ks * zs + Qs * Bs + Ms * Ss, Gs[us + 9] = qs * Ds + ks * Os + Qs * Hs + Ms * ts, Gs[us + 10] = qs * ys + ks * Is + Qs * Ts + Ms * Rs, Gs[us + 11] = qs * Fs + ks * es + Qs * hs + Ms * Ws, Gs[us + 12] = ls * rs + Cs * zs + ms * Bs + gs * Ss, Gs[us + 13] = ls * Ds + Cs * Os + ms * Hs + gs * ts, Gs[us + 14] = ls * ys + Cs * Is + ms * Ts + gs * Rs, Gs[us + 15] = ls * Fs + Cs * es + ms * hs + gs * Ws
    }

    function Es(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      cs(ss, ws, Gs.MJs(), us), ns(Gs)
    }

    function Ks(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const us = ss.MJs();
      ws[Gs] = us[0], ws[Gs + 1] = us[1], ws[Gs + 2] = us[2], ws[Gs + 3] = us[3], ws[Gs + 4] = us[4], ws[Gs + 5] = us[5], ws[Gs + 6] = us[6], ws[Gs + 7] = us[7], ws[Gs + 8] = us[8], ws[Gs + 9] = us[9], ws[Gs + 10] = us[10], ws[Gs + 11] = us[11], ws[Gs + 12] = us[12], ws[Gs + 13] = us[13], ws[Gs + 14] = us[14], ws[Gs + 15] = us[15]
    }

    function bs(ss, ws) {
      const Gs = os(ss, ws.MJs());
      return Gs && ns(ws), Gs
    }

    function os(ss, ws) {
      const Gs = ss.MJs(),
        us = Gs[0],
        ns = Gs[1],
        cs = Gs[2],
        Es = Gs[3],
        Ks = Gs[4],
        bs = Gs[5],
        os = Gs[6],
        Zs = Gs[7],
        Us = Gs[8],
        Ps = Gs[9],
        xs = Gs[10],
        qs = Gs[11],
        ks = Gs[12],
        Qs = Gs[13],
        Ms = Gs[14],
        ls = Gs[15],
        Cs = xs * ls - Ms * qs,
        ms = Ps * ls - Qs * qs,
        gs = Ps * Ms - Qs * xs,
        rs = Us * ls - ks * qs,
        Ds = Us * Ms - xs * ks,
        ys = Us * Qs - ks * Ps,
        Fs = +(bs * Cs - os * ms + Zs * gs),
        zs = -(Ks * Cs - os * rs + Zs * Ds),
        Os = +(Ks * ms - bs * rs + Zs * ys),
        Is = -(Ks * gs - bs * Ds + os * ys),
        es = us * Fs + ns * zs + cs * Os + Es * Is;
      if (0 === es) return !1;
      const Bs = 1 / es,
        Hs = os * ls - Ms * Zs,
        Ts = bs * ls - Qs * Zs,
        hs = bs * Ms - Qs * os,
        Ss = Ks * ls - ks * Zs,
        ts = Ks * Ms - ks * os,
        Rs = Ks * Qs - ks * bs,
        Ws = os * qs - xs * Zs,
        Vs = bs * qs - Ps * Zs,
        Ls = bs * xs - Ps * os,
        ps = Ks * qs - Us * Zs,
        vs = Ks * xs - Us * os,
        Ys = Ks * Ps - Us * bs,
        as = -(ns * Cs - cs * ms + Es * gs),
        fs = +(us * Cs - cs * rs + Es * Ds),
        Ns = -(us * ms - ns * rs + Es * ys),
        Xs = +(us * gs - ns * Ds + cs * ys),
        As = +(ns * Hs - cs * Ts + Es * hs),
        ds = -(us * Hs - cs * Ss + Es * ts),
        is = +(us * Ts - ns * Ss + Es * Rs),
        sw = -(us * hs - ns * ts + cs * Rs),
        ww = -(ns * Ws - cs * Vs + Es * Ls),
        Gw = +(us * Ws - cs * ps + Es * vs),
        uw = -(us * Vs - ns * ps + Es * Ys),
        nw = +(us * Ls - ns * vs + cs * Ys);
      return ws[0] = Fs * Bs, ws[1] = as * Bs, ws[2] = As * Bs, ws[3] = ww * Bs, ws[4] = zs * Bs, ws[5] = fs * Bs, ws[6] = ds * Bs, ws[7] = Gw * Bs, ws[8] = Os * Bs, ws[9] = Ns * Bs, ws[10] = is * Bs, ws[11] = uw * Bs, ws[12] = Is * Bs, ws[13] = Xs * Bs, ws[14] = sw * Bs, ws[15] = nw * Bs, !0
    }
    us._UpdateFlagSeed = 0
  },
  41092: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ks,
      g: () => qs,
      j: () => ms,
      l: () => Ms,
      m: () => Us,
      o: () => Ps,
      s: () => xs
    });
    var us = Gs(41096),
      ns = Gs(41101),
      cs = Gs(41109),
      Es = Gs(41116),
      Ks = Gs(41124),
      bs = Gs(41130),
      os = Gs(41135);
    const Zs = ss => parseInt(ss.toString().replace(/\W/g, ""));
    class Us {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = ss, this.y = ws
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let ss = Zs(this.x);
        return ss = 397 * ss ^ Zs(this.y), ss
      }
      toArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ws] = this.x, ss[ws + 1] = this.y, this
      }
      Zo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Us.FromArrayToRef(ss, ws, this), this
      }
      MJs() {
        return [this.x, this.y]
      }
      iW(ss) {
        return this.x = ss.x, this.y = ss.y, this
      }
      Hus(ss, ws) {
        return this.x = ss, this.y = ws, this
      }
      set(ss, ws) {
        return this.Hus(ss, ws)
      }
      wus(ss) {
        return this.Hus(ss, ss)
      }
      add(ss) {
        return new Us(this.x + ss.x, this.y + ss.y)
      }
      addToRef(ss, ws) {
        return ws.x = this.x + ss.x, ws.y = this.y + ss.y, ws
      }
      addInPlace(ss) {
        return this.x += ss.x, this.y += ss.y, this
      }
      addInPlaceFromFloats(ss, ws) {
        return this.x += ss, this.y += ws, this
      }
      addVector3(ss) {
        return new Us(this.x + ss.x, this.y + ss.y)
      }
      subtract(ss) {
        return new Us(this.x - ss.x, this.y - ss.y)
      }
      subtractToRef(ss, ws) {
        return ws.x = this.x - ss.x, ws.y = this.y - ss.y, ws
      }
      Cbs(ss) {
        return this.x -= ss.x, this.y -= ss.y, this
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this
      }
      multiply(ss) {
        return new Us(this.x * ss.x, this.y * ss.y)
      }
      multiplyToRef(ss, ws) {
        return ws.x = this.x * ss.x, ws.y = this.y * ss.y, ws
      }
      multiplyByFloats(ss, ws) {
        return new Us(this.x * ss, this.y * ws)
      }
      divide(ss) {
        return new Us(this.x / ss.x, this.y / ss.y)
      }
      divideToRef(ss, ws) {
        return ws.x = this.x / ss.x, ws.y = this.y / ss.y, ws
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
      minimizeInPlaceFromFloats(ss, ws) {
        return this.x = Math.min(ss, this.x), this.y = Math.min(ws, this.y), this
      }
      maximizeInPlaceFromFloats(ss, ws) {
        return this.x = Math.max(ss, this.x), this.y = Math.max(ws, this.y), this
      }
      subtractFromFloats(ss, ws) {
        return new Us(this.x - ss, this.y - ws)
      }
      subtractFromFloatsToRef(ss, ws, Gs) {
        return Gs.x = this.x - ss, Gs.y = this.y - ws, Gs
      }
      Dq() {
        return new Us(-this.x, -this.y)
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
        return new Us(this.x * ss, this.y * ss)
      }
      scaleToRef(ss, ws) {
        return ws.x = this.x * ss, ws.y = this.y * ss, ws
      }
      scaleAndAddToRef(ss, ws) {
        return ws.x += this.x * ss, ws.y += this.y * ss, ws
      }
      equals(ss) {
        return ss && this.x === ss.x && this.y === ss.y
      }
      equalsWithEpsilon(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.d;
        return ss && (0, Ks.WithinEpsilon)(this.x, ss.x, ws) && (0, Ks.WithinEpsilon)(this.y, ss.y, ws)
      }
      Eos(ss, ws) {
        return this.x === ss && this.y === ws
      }
      floor() {
        return new Us(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this.x), ss.y = Math.floor(this.y), ss
      }
      fract() {
        return new Us(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(ss) {
        return ss.x = this.x - Math.floor(this.x), ss.y = this.y - Math.floor(this.y), ss
      }
      rotate(ss) {
        return this.rotateToRef(ss, new Us)
      }
      rotateToRef(ss, ws) {
        const Gs = Math.cos(ss),
          us = Math.sin(ss);
        return ws.x = Gs * this.x - us * this.y, ws.y = us * this.x + Gs * this.y, ws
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
        const ss = new Us;
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const ws = this.length();
        return 0 === ws || 1 === ws ? (ss.x = this.x, ss.y = this.y, ss) : this.scaleToRef(1 / ws, ss)
      }
      clone() {
        return new Us(this.x, this.y)
      }
      dot(ss) {
        return this.x * ss.x + this.y * ss.y
      }
      static Zero() {
        return new Us(0, 0)
      }
      static One() {
        return new Us(1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Us((0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Hus((0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws))
      }
      static get ZeroReadOnly() {
        return Us._ZeroReadOnly
      }
      static FromArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Us(ss[ws], ss[ws + 1])
      }
      static FromArrayToRef(ss, ws, Gs) {
        return Gs.x = ss[ws], Gs.y = ss[ws + 1], Gs
      }
      static FromFloatsToRef(ss, ws, Gs) {
        return Gs.Hus(ss, ws), Gs
      }
      static CatmullRom(ss, ws, Gs, us, ns) {
        const cs = ns * ns,
          Es = ns * cs,
          Ks = .5 * (2 * ws.x + (-ss.x + Gs.x) * ns + (2 * ss.x - 5 * ws.x + 4 * Gs.x - us.x) * cs + (-ss.x + 3 * ws.x - 3 * Gs.x + us.x) * Es),
          bs = .5 * (2 * ws.y + (-ss.y + Gs.y) * ns + (2 * ss.y - 5 * ws.y + 4 * Gs.y - us.y) * cs + (-ss.y + 3 * ws.y - 3 * Gs.y + us.y) * Es);
        return new Us(Ks, bs)
      }
      static ClampToRef(ss, ws, Gs, us) {
        return us.x = (0, Ks.Clamp)(ss.x, ws.x, Gs.x), us.y = (0, Ks.Clamp)(ss.y, ws.y, Gs.y), us
      }
      static Clamp(ss, ws, Gs) {
        const us = (0, Ks.Clamp)(ss.x, ws.x, Gs.x),
          ns = (0, Ks.Clamp)(ss.y, ws.y, Gs.y);
        return new Us(us, ns)
      }
      static Hermite(ss, ws, Gs, us, ns) {
        const cs = ns * ns,
          Es = ns * cs,
          Ks = 2 * Es - 3 * cs + 1,
          bs = -2 * Es + 3 * cs,
          os = Es - 2 * cs + ns,
          Zs = Es - cs,
          Ps = ss.x * Ks + Gs.x * bs + ws.x * os + us.x * Zs,
          xs = ss.y * Ks + Gs.y * bs + ws.y * os + us.y * Zs;
        return new Us(Ps, xs)
      }
      static Hermite1stDerivative(ss, ws, Gs, us, ns) {
        return this.Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, new Us)
      }
      static Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs) {
        const Es = ns * ns;
        return cs.x = 6 * (Es - ns) * ss.x + (3 * Es - 4 * ns + 1) * ws.x + 6 * (-Es + ns) * Gs.x + (3 * Es - 2 * ns) * us.x, cs.y = 6 * (Es - ns) * ss.y + (3 * Es - 4 * ns + 1) * ws.y + 6 * (-Es + ns) * Gs.y + (3 * Es - 2 * ns) * us.y, cs
      }
      static Lerp(ss, ws, Gs) {
        return Us.LerpToRef(ss, ws, Gs, new Us)
      }
      static LerpToRef(ss, ws, Gs, us) {
        return us.x = ss.x + (ws.x - ss.x) * Gs, us.y = ss.y + (ws.y - ss.y) * Gs, us
      }
      static Dot(ss, ws) {
        return ss.x * ws.x + ss.y * ws.y
      }
      static Normalize(ss) {
        return Us.NormalizeToRef(ss, new Us)
      }
      static NormalizeToRef(ss, ws) {
        return ss.normalizeToRef(ws), ws
      }
      static Minimize(ss, ws) {
        const Gs = ss.x < ws.x ? ss.x : ws.x,
          us = ss.y < ws.y ? ss.y : ws.y;
        return new Us(Gs, us)
      }
      static Maximize(ss, ws) {
        const Gs = ss.x > ws.x ? ss.x : ws.x,
          us = ss.y > ws.y ? ss.y : ws.y;
        return new Us(Gs, us)
      }
      static Transform(ss, ws) {
        return Us.TransformToRef(ss, ws, new Us)
      }
      static TransformToRef(ss, ws, Gs) {
        const us = ws.m,
          ns = ss.x * us[0] + ss.y * us[4] + us[12],
          cs = ss.x * us[1] + ss.y * us[5] + us[13];
        return Gs.x = ns, Gs.y = cs, Gs
      }
      static PointInTriangle(ss, ws, Gs, us) {
        const ns = .5 * (-Gs.y * us.x + ws.y * (-Gs.x + us.x) + ws.x * (Gs.y - us.y) + Gs.x * us.y),
          cs = ns < 0 ? -1 : 1,
          Es = (ws.y * us.x - ws.x * us.y + (us.y - ws.y) * ss.x + (ws.x - us.x) * ss.y) * cs,
          Ks = (ws.x * Gs.y - ws.y * Gs.x + (ws.y - Gs.y) * ss.x + (Gs.x - ws.x) * ss.y) * cs;
        return Es > 0 && Ks > 0 && Es + Ks < 2 * ns * cs
      }
      static Distance(ss, ws) {
        return Math.sqrt(Us.DistanceSquared(ss, ws))
      }
      static DistanceSquared(ss, ws) {
        const Gs = ss.x - ws.x,
          us = ss.y - ws.y;
        return Gs * Gs + us * us
      }
      static Center(ss, ws) {
        return Us.CenterToRef(ss, ws, new Us)
      }
      static CenterToRef(ss, ws, Gs) {
        return Gs.Hus((ss.x + ws.x) / 2, (ss.y + ws.y) / 2)
      }
      static DistanceOfPointFromSegment(ss, ws, Gs) {
        const us = Us.DistanceSquared(ws, Gs);
        if (0 === us) return Us.Distance(ss, ws);
        const ns = Gs.subtract(ws),
          cs = Math.max(0, Math.min(1, Us.Dot(ss.subtract(ws), ns) / us)),
          Es = ws.add(ns.multiplyByFloats(cs, cs));
        return Us.Distance(ss, Es)
      }
    }
    Us._V8PerformanceHack = new Us(.5, .5), Us._ZeroReadOnly = Us.Zero();
    class Ps {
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
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = ss, this._y = ws, this._z = Gs
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "AP"
      }
      getHashCode() {
        let ss = Zs(this._x);
        return ss = 397 * ss ^ Zs(this._y), ss = 397 * ss ^ Zs(this._z), ss
      }
      MJs() {
        return [this._x, this._y, this._z]
      }
      toArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ws] = this._x, ss[ws + 1] = this._y, ss[ws + 2] = this._z, this
      }
      Zo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ps.FromArrayToRef(ss, ws, this), this
      }
      toQuaternion() {
        return qs.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(ss, ws, Gs) {
        return this._x += ss, this._y += ws, this._z += Gs, this._isDirty = !0, this
      }
      add(ss) {
        return new Ps(this._x + ss._x, this._y + ss._y, this._z + ss._z)
      }
      addToRef(ss, ws) {
        return ws._x = this._x + ss._x, ws._y = this._y + ss._y, ws._z = this._z + ss._z, ws._isDirty = !0, ws
      }
      Cbs(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._isDirty = !0, this
      }
      subtract(ss) {
        return new Ps(this._x - ss._x, this._y - ss._y, this._z - ss._z)
      }
      subtractToRef(ss, ws) {
        return this.subtractFromFloatsToRef(ss._x, ss._y, ss._z, ws)
      }
      subtractFromFloats(ss, ws, Gs) {
        return new Ps(this._x - ss, this._y - ws, this._z - Gs)
      }
      subtractFromFloatsToRef(ss, ws, Gs, us) {
        return us._x = this._x - ss, us._y = this._y - ws, us._z = this._z - Gs, us._isDirty = !0, us
      }
      Dq() {
        return new Ps(-this._x, -this._y, -this._z)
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
        return new Ps(this._x * ss, this._y * ss, this._z * ss)
      }
      scaleToRef(ss, ws) {
        return ws._x = this._x * ss, ws._y = this._y * ss, ws._z = this._z * ss, ws._isDirty = !0, ws
      }
      getNormalToRef(ss) {
        const ws = this.length();
        let Gs = Math.acos(this._y / ws);
        const us = Math.atan2(this._z, this._x);
        Gs > Math.PI / 2 ? Gs -= Math.PI / 2 : Gs += Math.PI / 2;
        const ns = ws * Math.sin(Gs) * Math.cos(us),
          cs = ws * Math.cos(Gs),
          Es = ws * Math.sin(Gs) * Math.sin(us);
        return ss.set(ns, cs, Es), ss
      }
      applyRotationQuaternionToRef(ss, ws) {
        const Gs = this._x,
          us = this._y,
          ns = this._z,
          cs = ss._x,
          Es = ss._y,
          Ks = ss._z,
          bs = ss._w,
          os = 2 * (Es * ns - Ks * us),
          Zs = 2 * (Ks * Gs - cs * ns),
          Us = 2 * (cs * us - Es * Gs);
        return ws._x = Gs + bs * os + Es * Us - Ks * Zs, ws._y = us + bs * Zs + Ks * os - cs * Us, ws._z = ns + bs * Us + cs * Zs - Es * os, ws._isDirty = !0, ws
      }
      applyRotationQuaternionInPlace(ss) {
        return this.applyRotationQuaternionToRef(ss, this)
      }
      applyRotationQuaternion(ss) {
        return this.applyRotationQuaternionToRef(ss, new Ps)
      }
      scaleAndAddToRef(ss, ws) {
        return ws._x += this._x * ss, ws._y += this._y * ss, ws._z += this._z * ss, ws._isDirty = !0, ws
      }
      projectOnPlane(ss, ws) {
        return this.projectOnPlaneToRef(ss, ws, new Ps)
      }
      projectOnPlaneToRef(ss, ws, Gs) {
        const us = ss.normal,
          ns = ss.d,
          cs = Qs.AP[0];
        this.subtractToRef(ws, cs), cs.normalize();
        const Es = Ps.Dot(cs, us);
        if (Math.abs(Es) < 1e-10) Gs.wus(1 / 0);
        else {
          const ss = -(Ps.Dot(ws, us) + ns) / Es,
            Ks = cs.scaleInPlace(ss);
          ws.addToRef(Ks, Gs)
        }
        return Gs
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z
      }
      equalsWithEpsilon(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.d;
        return ss && (0, Ks.WithinEpsilon)(this._x, ss._x, ws) && (0, Ks.WithinEpsilon)(this._y, ss._y, ws) && (0, Ks.WithinEpsilon)(this._z, ss._z, ws)
      }
      Eos(ss, ws, Gs) {
        return this._x === ss && this._y === ws && this._z === Gs
      }
      multiplyInPlace(ss) {
        return this._x *= ss._x, this._y *= ss._y, this._z *= ss._z, this._isDirty = !0, this
      }
      multiply(ss) {
        return this.multiplyByFloats(ss._x, ss._y, ss._z)
      }
      multiplyToRef(ss, ws) {
        return ws._x = this._x * ss._x, ws._y = this._y * ss._y, ws._z = this._z * ss._z, ws._isDirty = !0, ws
      }
      multiplyByFloats(ss, ws, Gs) {
        return new Ps(this._x * ss, this._y * ws, this._z * Gs)
      }
      divide(ss) {
        return new Ps(this._x / ss._x, this._y / ss._y, this._z / ss._z)
      }
      divideToRef(ss, ws) {
        return ws._x = this._x / ss._x, ws._y = this._y / ss._y, ws._z = this._z / ss._z, ws._isDirty = !0, ws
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
      minimizeInPlaceFromFloats(ss, ws, Gs) {
        return ss < this._x && (this.x = ss), ws < this._y && (this.y = ws), Gs < this._z && (this.z = Gs), this
      }
      maximizeInPlaceFromFloats(ss, ws, Gs) {
        return ss > this._x && (this.x = ss), ws > this._y && (this.y = ws), Gs > this._z && (this.z = Gs), this
      }
      isNonUniformWithinEpsilon(ss) {
        const ws = Math.abs(this._x),
          Gs = Math.abs(this._y);
        if (!(0, Ks.WithinEpsilon)(ws, Gs, ss)) return !0;
        const us = Math.abs(this._z);
        return !(0, Ks.WithinEpsilon)(ws, us, ss) || !(0, Ks.WithinEpsilon)(Gs, us, ss)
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
        return new Ps(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(ss) {
        return ss._x = this._x - Math.floor(this._x), ss._y = this._y - Math.floor(this._y), ss._z = this._z - Math.floor(this._z), ss._isDirty = !0, ss
      }
      fract() {
        return new Ps(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
        const ws = Qs.AP[0].iW(this);
        return this.x = ws[ss[0]], this.y = ws[ss[1]], this.z = ws[ss[2]], this
      }
      rotateByQuaternionToRef(ss, ws) {
        return ss.toRotationMatrix(Qs.Matrix[0]), Ps.TransformCoordinatesToRef(this, Qs.Matrix[0], ws), ws
      }
      rotateByQuaternionAroundPointToRef(ss, ws, Gs) {
        return this.subtractToRef(ws, Qs.AP[0]), Qs.AP[0].rotateByQuaternionToRef(ss, Qs.AP[0]), ws.addToRef(Qs.AP[0], Gs), Gs
      }
      cross(ss) {
        return Ps.CrossToRef(this, ss, new Ps)
      }
      normalizeFromLength(ss) {
        return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
      }
      normalizeToNew() {
        return this.normalizeToRef(new Ps)
      }
      normalizeToRef(ss) {
        const ws = this.length();
        return 0 === ws || 1 === ws ? (ss._x = this._x, ss._y = this._y, ss._z = this._z, ss._isDirty = !0, ss) : this.scaleToRef(1 / ws, ss)
      }
      clone() {
        return new Ps(this._x, this._y, this._z)
      }
      iW(ss) {
        return this.Hus(ss._x, ss._y, ss._z)
      }
      Hus(ss, ws, Gs) {
        return this._x = ss, this._y = ws, this._z = Gs, this._isDirty = !0, this
      }
      set(ss, ws, Gs) {
        return this.Hus(ss, ws, Gs)
      }
      wus(ss) {
        return this._x = this._y = this._z = ss, this._isDirty = !0, this
      }
      static GetClipFactor(ss, ws, Gs, us) {
        const ns = Ps.Dot(ss, Gs);
        return (ns - us) / (ns - Ps.Dot(ws, Gs))
      }
      static GetAngleBetweenVectors(ss, ws, Gs) {
        const us = ss.normalizeToRef(Qs.AP[1]),
          ns = ws.normalizeToRef(Qs.AP[2]);
        let cs = Ps.Dot(us, ns);
        cs = (0, Ks.Clamp)(cs, -1, 1);
        const Es = Math.acos(cs),
          bs = Qs.AP[3];
        return Ps.CrossToRef(us, ns, bs), Ps.Dot(bs, Gs) > 0 ? isNaN(Es) ? 0 : Es : isNaN(Es) ? -Math.PI : -Math.acos(cs)
      }
      static GetAngleBetweenVectorsOnPlane(ss, ws, Gs) {
        Qs.AP[0].iW(ss);
        const us = Qs.AP[0];
        Qs.AP[1].iW(ws);
        const ns = Qs.AP[1];
        Qs.AP[2].iW(Gs);
        const cs = Qs.AP[2],
          Es = Qs.AP[3],
          bs = Qs.AP[4];
        us.normalize(), ns.normalize(), cs.normalize(), Ps.CrossToRef(cs, us, Es), Ps.CrossToRef(Es, cs, bs);
        const os = Math.atan2(Ps.Dot(ns, Es), Ps.Dot(ns, bs));
        return (0, Ks.NormalizeRadians)(os)
      }
      static PitchYawRollToMoveBetweenPointsToRef(ss, ws, Gs) {
        const us = Ms.AP[0];
        return ws.subtractToRef(ss, us), Gs._y = Math.atan2(us.x, us.z) || 0, Gs._x = Math.atan2(Math.sqrt(us.x ** 2 + us.z ** 2), us.y) || 0, Gs._z = 0, Gs._isDirty = !0, Gs
      }
      static PitchYawRollToMoveBetweenPoints(ss, ws) {
        const Gs = Ps.Zero();
        return Ps.PitchYawRollToMoveBetweenPointsToRef(ss, ws, Gs)
      }
      static SlerpToRef(ss, ws, Gs, ns) {
        Gs = (0, Ks.Clamp)(Gs, 0, 1);
        const cs = Qs.AP[0],
          Es = Qs.AP[1];
        cs.iW(ss);
        const bs = cs.length();
        cs.normalizeFromLength(bs), Es.iW(ws);
        const os = Es.length();
        Es.normalizeFromLength(os);
        const Zs = Ps.Dot(cs, Es);
        let Us, xs;
        if (Zs < 1 - us.d) {
          const ss = Math.acos(Zs),
            ws = 1 / Math.sin(ss);
          Us = Math.sin((1 - Gs) * ss) * ws, xs = Math.sin(Gs * ss) * ws
        } else Us = 1 - Gs, xs = Gs;
        return cs.scaleInPlace(Us), Es.scaleInPlace(xs), ns.iW(cs).addInPlace(Es), ns.scaleInPlace((0, Ks.Lerp)(bs, os, Gs)), ns
      }
      static SmoothToRef(ss, ws, Gs, us, ns) {
        return Ps.SlerpToRef(ss, ws, 0 === us ? 1 : Gs / us, ns), ns
      }
      static FromArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ps(ss[ws], ss[ws + 1], ss[ws + 2])
      }
      static FromFloatArray(ss, ws) {
        return Ps.FromArray(ss, ws)
      }
      static FromArrayToRef(ss, ws, Gs) {
        return Gs._x = ss[ws], Gs._y = ss[ws + 1], Gs._z = ss[ws + 2], Gs._isDirty = !0, Gs
      }
      static FromFloatArrayToRef(ss, ws, Gs) {
        return Ps.FromArrayToRef(ss, ws, Gs)
      }
      static FromFloatsToRef(ss, ws, Gs, us) {
        return us.Hus(ss, ws, Gs), us
      }
      static Zero() {
        return new Ps(0, 0, 0)
      }
      static One() {
        return new Ps(1, 1, 1)
      }
      static Up() {
        return new Ps(0, 1, 0)
      }
      static get UpReadOnly() {
        return Ps._UpReadOnly
      }
      static get DownReadOnly() {
        return Ps._DownReadOnly
      }
      static get RightReadOnly() {
        return Ps._RightReadOnly
      }
      static get LeftReadOnly() {
        return Ps._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return Ps._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return Ps._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return Ps._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return Ps._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return Ps._ZeroReadOnly
      }
      static get OneReadOnly() {
        return Ps._OneReadOnly
      }
      static Down() {
        return new Ps(0, -1, 0)
      }
      static Forward() {
        return new Ps(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new Ps(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new Ps(1, 0, 0)
      }
      static Left() {
        return new Ps(-1, 0, 0)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ps((0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Hus((0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws))
      }
      static TransformCoordinates(ss, ws) {
        const Gs = Ps.Zero();
        return Ps.TransformCoordinatesToRef(ss, ws, Gs), Gs
      }
      static TransformCoordinatesToRef(ss, ws, Gs) {
        return Ps.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, ws, Gs), Gs
      }
      static TransformCoordinatesFromFloatsToRef(ss, ws, Gs, us, ns) {
        const cs = us.m,
          Es = ss * cs[0] + ws * cs[4] + Gs * cs[8] + cs[12],
          Ks = ss * cs[1] + ws * cs[5] + Gs * cs[9] + cs[13],
          bs = ss * cs[2] + ws * cs[6] + Gs * cs[10] + cs[14],
          os = 1 / (ss * cs[3] + ws * cs[7] + Gs * cs[11] + cs[15]);
        return ns._x = Es * os, ns._y = Ks * os, ns._z = bs * os, ns._isDirty = !0, ns
      }
      static TransformNormal(ss, ws) {
        const Gs = Ps.Zero();
        return Ps.TransformNormalToRef(ss, ws, Gs), Gs
      }
      static TransformNormalToRef(ss, ws, Gs) {
        return this.TransformNormalFromFloatsToRef(ss._x, ss._y, ss._z, ws, Gs), Gs
      }
      static TransformNormalFromFloatsToRef(ss, ws, Gs, us, ns) {
        const cs = us.m;
        return ns._x = ss * cs[0] + ws * cs[4] + Gs * cs[8], ns._y = ss * cs[1] + ws * cs[5] + Gs * cs[9], ns._z = ss * cs[2] + ws * cs[6] + Gs * cs[10], ns._isDirty = !0, ns
      }
      static CatmullRom(ss, ws, Gs, us, ns) {
        const cs = ns * ns,
          Es = ns * cs,
          Ks = .5 * (2 * ws._x + (-ss._x + Gs._x) * ns + (2 * ss._x - 5 * ws._x + 4 * Gs._x - us._x) * cs + (-ss._x + 3 * ws._x - 3 * Gs._x + us._x) * Es),
          bs = .5 * (2 * ws._y + (-ss._y + Gs._y) * ns + (2 * ss._y - 5 * ws._y + 4 * Gs._y - us._y) * cs + (-ss._y + 3 * ws._y - 3 * Gs._y + us._y) * Es),
          os = .5 * (2 * ws._z + (-ss._z + Gs._z) * ns + (2 * ss._z - 5 * ws._z + 4 * Gs._z - us._z) * cs + (-ss._z + 3 * ws._z - 3 * Gs._z + us._z) * Es);
        return new Ps(Ks, bs, os)
      }
      static Clamp(ss, ws, Gs) {
        const us = new Ps;
        return Ps.ClampToRef(ss, ws, Gs, us), us
      }
      static ClampToRef(ss, ws, Gs, us) {
        let ns = ss._x;
        ns = ns > Gs._x ? Gs._x : ns, ns = ns < ws._x ? ws._x : ns;
        let cs = ss._y;
        cs = cs > Gs._y ? Gs._y : cs, cs = cs < ws._y ? ws._y : cs;
        let Es = ss._z;
        return Es = Es > Gs._z ? Gs._z : Es, Es = Es < ws._z ? ws._z : Es, us.Hus(ns, cs, Es), us
      }
      static CheckExtends(ss, ws, Gs) {
        ws.minimizeInPlace(ss), Gs.maximizeInPlace(ss)
      }
      static Hermite(ss, ws, Gs, us, ns) {
        const cs = ns * ns,
          Es = ns * cs,
          Ks = 2 * Es - 3 * cs + 1,
          bs = -2 * Es + 3 * cs,
          os = Es - 2 * cs + ns,
          Zs = Es - cs,
          Us = ss._x * Ks + Gs._x * bs + ws._x * os + us._x * Zs,
          xs = ss._y * Ks + Gs._y * bs + ws._y * os + us._y * Zs,
          qs = ss._z * Ks + Gs._z * bs + ws._z * os + us._z * Zs;
        return new Ps(Us, xs, qs)
      }
      static Hermite1stDerivative(ss, ws, Gs, us, ns) {
        const cs = new Ps;
        return this.Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs), cs
      }
      static Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs) {
        const Es = ns * ns;
        return cs._x = 6 * (Es - ns) * ss._x + (3 * Es - 4 * ns + 1) * ws._x + 6 * (-Es + ns) * Gs._x + (3 * Es - 2 * ns) * us._x, cs._y = 6 * (Es - ns) * ss._y + (3 * Es - 4 * ns + 1) * ws._y + 6 * (-Es + ns) * Gs._y + (3 * Es - 2 * ns) * us._y, cs._z = 6 * (Es - ns) * ss._z + (3 * Es - 4 * ns + 1) * ws._z + 6 * (-Es + ns) * Gs._z + (3 * Es - 2 * ns) * us._z, cs._isDirty = !0, cs
      }
      static Lerp(ss, ws, Gs) {
        const us = new Ps(0, 0, 0);
        return Ps.LerpToRef(ss, ws, Gs, us), us
      }
      static LerpToRef(ss, ws, Gs, us) {
        return us._x = ss._x + (ws._x - ss._x) * Gs, us._y = ss._y + (ws._y - ss._y) * Gs, us._z = ss._z + (ws._z - ss._z) * Gs, us._isDirty = !0, us
      }
      static Dot(ss, ws) {
        return ss._x * ws._x + ss._y * ws._y + ss._z * ws._z
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z
      }
      static Cross(ss, ws) {
        const Gs = new Ps;
        return Ps.CrossToRef(ss, ws, Gs), Gs
      }
      static CrossToRef(ss, ws, Gs) {
        const us = ss._y * ws._z - ss._z * ws._y,
          ns = ss._z * ws._x - ss._x * ws._z,
          cs = ss._x * ws._y - ss._y * ws._x;
        return Gs.Hus(us, ns, cs), Gs
      }
      static Normalize(ss) {
        const ws = Ps.Zero();
        return Ps.NormalizeToRef(ss, ws), ws
      }
      static NormalizeToRef(ss, ws) {
        return ss.normalizeToRef(ws), ws
      }
      static Project(ss, ws, Gs, us) {
        const ns = new Ps;
        return Ps.ProjectToRef(ss, ws, Gs, us, ns), ns
      }
      static ProjectToRef(ss, ws, Gs, us, ns) {
        const cs = us.width,
          Ks = us.height,
          bs = us.x,
          os = us.y,
          Zs = Qs.Matrix[1],
          Us = Es.c.LastCreatedEngine?.isNDCHalfZRange,
          xs = Us ? 1 : .5,
          qs = Us ? 0 : .5;
        ks.FromValuesToRef(cs / 2, 0, 0, 0, 0, -Ks / 2, 0, 0, 0, 0, xs, 0, bs + cs / 2, Ks / 2 + os, qs, 1, Zs);
        const Ms = Qs.Matrix[0];
        return ws.multiplyToRef(Gs, Ms), Ms.multiplyToRef(Zs, Ms), Ps.TransformCoordinatesToRef(ss, Ms, ns), ns
      }
      static Reflect(ss, ws) {
        return this.ReflectToRef(ss, ws, new Ps)
      }
      static ReflectToRef(ss, ws, Gs) {
        const us = Ms.AP[0];
        return us.iW(ws).scaleInPlace(2 * Ps.Dot(ss, ws)), Gs.iW(ss).Cbs(us)
      }
      static UnprojectFromTransform(ss, ws, Gs, us, ns) {
        return this.Unproject(ss, ws, Gs, us, ns, ks.IdentityReadOnly)
      }
      static Unproject(ss, ws, Gs, us, ns, cs) {
        const Es = new Ps;
        return Ps.UnprojectToRef(ss, ws, Gs, us, ns, cs, Es), Es
      }
      static UnprojectToRef(ss, ws, Gs, us, ns, cs, Es) {
        return Ps.UnprojectFloatsToRef(ss._x, ss._y, ss._z, ws, Gs, us, ns, cs, Es), Es
      }
      static UnprojectFloatsToRef(ss, ws, Gs, us, ns, cs, Ks, bs, os) {
        const Zs = Qs.Matrix[0];
        cs.multiplyToRef(Ks, Zs), Zs.multiplyToRef(bs, Zs), Zs.invert();
        const Us = Qs.AP[0];
        return Us.x = ss / us * 2 - 1, Us.y = -(ws / ns * 2 - 1), Es.c.LastCreatedEngine?.isNDCHalfZRange ? Us.z = Gs : Us.z = 2 * Gs - 1, Ps.TransformCoordinatesToRef(Us, Zs, os), os
      }
      static Minimize(ss, ws) {
        const Gs = new Ps;
        return Gs.iW(ss), Gs.minimizeInPlace(ws), Gs
      }
      static Maximize(ss, ws) {
        const Gs = new Ps;
        return Gs.iW(ss), Gs.maximizeInPlace(ws), Gs
      }
      static Distance(ss, ws) {
        return Math.sqrt(Ps.DistanceSquared(ss, ws))
      }
      static DistanceSquared(ss, ws) {
        const Gs = ss._x - ws._x,
          us = ss._y - ws._y,
          ns = ss._z - ws._z;
        return Gs * Gs + us * us + ns * ns
      }
      static ProjectOnTriangleToRef(ss, ws, Gs, ns, cs) {
        const Es = Qs.AP[0],
          bs = Qs.AP[1],
          os = Qs.AP[2],
          Zs = Qs.AP[3],
          Us = Qs.AP[4];
        Gs.subtractToRef(ws, Es), ns.subtractToRef(ws, bs), ns.subtractToRef(Gs, os);
        const xs = Es.length(),
          qs = bs.length(),
          ks = os.length();
        if (xs < us.d || qs < us.d || ks < us.d) return cs.iW(ws), Ps.Distance(ss, ws);
        ss.subtractToRef(ws, Us), Ps.CrossToRef(Es, bs, Zs);
        const Ms = Zs.length();
        if (Ms < us.d) return cs.iW(ws), Ps.Distance(ss, ws);
        Zs.normalizeFromLength(Ms);
        let ls = Us.length();
        if (ls < us.d) return cs.iW(ws), 0;
        Us.normalizeFromLength(ls);
        const Cs = Ps.Dot(Zs, Us),
          ms = Qs.AP[5],
          gs = Qs.AP[6];
        ms.iW(Zs).scaleInPlace(-ls * Cs), gs.iW(ss).addInPlace(ms);
        const rs = Qs.AP[4],
          Ds = Qs.AP[5],
          ys = Qs.AP[7],
          Fs = Qs.AP[8];
        rs.iW(Es).scaleInPlace(1 / xs), Fs.iW(bs).scaleInPlace(1 / qs), rs.addInPlace(Fs).scaleInPlace(-1), Ds.iW(Es).scaleInPlace(-1 / xs), Fs.iW(os).scaleInPlace(1 / ks), Ds.addInPlace(Fs).scaleInPlace(-1), ys.iW(os).scaleInPlace(-1 / ks), Fs.iW(bs).scaleInPlace(-1 / qs), ys.addInPlace(Fs).scaleInPlace(-1);
        const zs = Qs.AP[9];
        let Os;
        zs.iW(gs).Cbs(ws), Ps.CrossToRef(rs, zs, Fs), Os = Ps.Dot(Fs, Zs);
        const Is = Os;
        zs.iW(gs).Cbs(Gs), Ps.CrossToRef(Ds, zs, Fs), Os = Ps.Dot(Fs, Zs);
        const es = Os;
        zs.iW(gs).Cbs(ns), Ps.CrossToRef(ys, zs, Fs), Os = Ps.Dot(Fs, Zs);
        const Bs = Os,
          Hs = Qs.AP[10];
        let Ts, hs;
        Is > 0 && es < 0 ? (Hs.iW(Es), Ts = ws, hs = Gs) : es > 0 && Bs < 0 ? (Hs.iW(os), Ts = Gs, hs = ns) : (Hs.iW(bs).scaleInPlace(-1), Ts = ns, hs = ws);
        const Ss = Qs.AP[9],
          ts = Qs.AP[4];
        Ts.subtractToRef(gs, Fs), hs.subtractToRef(gs, Ss), Ps.CrossToRef(Fs, Ss, ts);
        if (!(Ps.Dot(ts, Zs) < 0)) return cs.iW(gs), Math.abs(ls * Cs);
        const Rs = Qs.AP[5];
        Ps.CrossToRef(Hs, ts, Rs), Rs.normalize();
        const Ws = Qs.AP[9];
        Ws.iW(Ts).Cbs(gs);
        const Vs = Ws.length();
        if (Vs < us.d) return cs.iW(Ts), Ps.Distance(ss, Ts);
        Ws.normalizeFromLength(Vs);
        const Ls = Ps.Dot(Rs, Ws),
          ps = Qs.AP[7];
        ps.iW(gs).addInPlace(Rs.scaleInPlace(Vs * Ls)), Fs.iW(ps).Cbs(Ts), ls = Hs.length(), Hs.normalizeFromLength(ls);
        let vs = Ps.Dot(Fs, Hs) / Math.max(ls, us.d);
        return vs = (0, Ks.Clamp)(vs, 0, 1), ps.iW(Ts).addInPlace(Hs.scaleInPlace(vs * ls)), cs.iW(ps), Ps.Distance(ss, ps)
      }
      static Center(ss, ws) {
        return Ps.CenterToRef(ss, ws, Ps.Zero())
      }
      static CenterToRef(ss, ws, Gs) {
        return Gs.Hus((ss._x + ws._x) / 2, (ss._y + ws._y) / 2, (ss._z + ws._z) / 2)
      }
      static RotationFromAxis(ss, ws, Gs) {
        const us = new Ps;
        return Ps.RotationFromAxisToRef(ss, ws, Gs, us), us
      }
      static RotationFromAxisToRef(ss, ws, Gs, us) {
        const ns = Qs.Quaternion[0];
        return qs.RotationQuaternionFromAxisToRef(ss, ws, Gs, ns), ns.toEulerAnglesToRef(us), us
      }
    }
    Ps._V8PerformanceHack = new Ps(.5, .5, .5), Ps._UpReadOnly = Ps.Up(), Ps._DownReadOnly = Ps.Down(), Ps._LeftHandedForwardReadOnly = Ps.Forward(!1), Ps._RightHandedForwardReadOnly = Ps.Forward(!0), Ps._LeftHandedBackwardReadOnly = Ps.Backward(!1), Ps._RightHandedBackwardReadOnly = Ps.Backward(!0), Ps._RightReadOnly = Ps.Right(), Ps._LeftReadOnly = Ps.Left(), Ps._ZeroReadOnly = Ps.Zero(), Ps._OneReadOnly = Ps.One();
    class xs {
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
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = ss, this._y = ws, this._z = Gs, this._w = us
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let ss = Zs(this._x);
        return ss = 397 * ss ^ Zs(this._y), ss = 397 * ss ^ Zs(this._z), ss = 397 * ss ^ Zs(this._w), ss
      }
      MJs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss, ws) {
        return void 0 === ws && (ws = 0), ss[ws] = this._x, ss[ws + 1] = this._y, ss[ws + 2] = this._z, ss[ws + 3] = this._w, this
      }
      Zo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xs.FromArrayToRef(ss, ws, this), this
      }
      addInPlace(ss) {
        return this.x += ss._x, this.y += ss._y, this.z += ss._z, this.w += ss._w, this
      }
      addInPlaceFromFloats(ss, ws, Gs, us) {
        return this.x += ss, this.y += ws, this.z += Gs, this.w += us, this
      }
      add(ss) {
        return new xs(this._x + ss.x, this._y + ss.y, this._z + ss.z, this._w + ss.w)
      }
      addToRef(ss, ws) {
        return ws.x = this._x + ss.x, ws.y = this._y + ss.y, ws.z = this._z + ss.z, ws.w = this._w + ss.w, ws
      }
      Cbs(ss) {
        return this.x -= ss.x, this.y -= ss.y, this.z -= ss.z, this.w -= ss.w, this
      }
      subtract(ss) {
        return new xs(this._x - ss.x, this._y - ss.y, this._z - ss.z, this._w - ss.w)
      }
      subtractToRef(ss, ws) {
        return ws.x = this._x - ss.x, ws.y = this._y - ss.y, ws.z = this._z - ss.z, ws.w = this._w - ss.w, ws
      }
      subtractFromFloats(ss, ws, Gs, us) {
        return new xs(this._x - ss, this._y - ws, this._z - Gs, this._w - us)
      }
      subtractFromFloatsToRef(ss, ws, Gs, us, ns) {
        return ns.x = this._x - ss, ns.y = this._y - ws, ns.z = this._z - Gs, ns.w = this._w - us, ns
      }
      Dq() {
        return new xs(-this._x, -this._y, -this._z, -this._w)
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
        return new xs(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, ws) {
        return ws.x = this._x * ss, ws.y = this._y * ss, ws.z = this._z * ss, ws.w = this._w * ss, ws
      }
      scaleAndAddToRef(ss, ws) {
        return ws.x += this._x * ss, ws.y += this._y * ss, ws.z += this._z * ss, ws.w += this._w * ss, ws
      }
      equals(ss) {
        return ss && this._x === ss.x && this._y === ss.y && this._z === ss.z && this._w === ss.w
      }
      equalsWithEpsilon(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.d;
        return ss && (0, Ks.WithinEpsilon)(this._x, ss.x, ws) && (0, Ks.WithinEpsilon)(this._y, ss.y, ws) && (0, Ks.WithinEpsilon)(this._z, ss.z, ws) && (0, Ks.WithinEpsilon)(this._w, ss.w, ws)
      }
      Eos(ss, ws, Gs, us) {
        return this._x === ss && this._y === ws && this._z === Gs && this._w === us
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this.z *= ss.z, this.w *= ss.w, this
      }
      multiply(ss) {
        return new xs(this._x * ss.x, this._y * ss.y, this._z * ss.z, this._w * ss.w)
      }
      multiplyToRef(ss, ws) {
        return ws.x = this._x * ss.x, ws.y = this._y * ss.y, ws.z = this._z * ss.z, ws.w = this._w * ss.w, ws
      }
      multiplyByFloats(ss, ws, Gs, us) {
        return new xs(this._x * ss, this._y * ws, this._z * Gs, this._w * us)
      }
      divide(ss) {
        return new xs(this._x / ss.x, this._y / ss.y, this._z / ss.z, this._w / ss.w)
      }
      divideToRef(ss, ws) {
        return ws.x = this._x / ss.x, ws.y = this._y / ss.y, ws.z = this._z / ss.z, ws.w = this._w / ss.w, ws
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
      minimizeInPlaceFromFloats(ss, ws, Gs, us) {
        return this.x = Math.min(ss, this._x), this.y = Math.min(ws, this._y), this.z = Math.min(Gs, this._z), this.w = Math.min(us, this._w), this
      }
      maximizeInPlaceFromFloats(ss, ws, Gs, us) {
        return this.x = Math.max(ss, this._x), this.y = Math.max(ws, this._y), this.z = Math.max(Gs, this._z), this.w = Math.max(us, this._w), this
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this._x), ss.y = Math.floor(this._y), ss.z = Math.floor(this._z), ss.w = Math.floor(this._w), ss
      }
      floor() {
        return new xs(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(ss) {
        return ss.x = this._x - Math.floor(this._x), ss.y = this._y - Math.floor(this._y), ss.z = this._z - Math.floor(this._z), ss.w = this._w - Math.floor(this._w), ss
      }
      fract() {
        return new xs(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
        return this.normalizeToRef(new xs)
      }
      normalizeToRef(ss) {
        const ws = this.length();
        return 0 === ws || 1 === ws ? (ss.x = this._x, ss.y = this._y, ss.z = this._z, ss.w = this._w, ss) : this.scaleToRef(1 / ws, ss)
      }
      toVector3() {
        return new Ps(this._x, this._y, this._z)
      }
      clone() {
        return new xs(this._x, this._y, this._z, this._w)
      }
      iW(ss) {
        return this.x = ss.x, this.y = ss.y, this.z = ss.z, this.w = ss.w, this
      }
      Hus(ss, ws, Gs, us) {
        return this.x = ss, this.y = ws, this.z = Gs, this.w = us, this
      }
      set(ss, ws, Gs, us) {
        return this.Hus(ss, ws, Gs, us)
      }
      wus(ss) {
        return this.x = this.y = this.z = this.w = ss, this
      }
      dot(ss) {
        return this._x * ss.x + this._y * ss.y + this._z * ss.z + this._w * ss.w
      }
      static FromArray(ss, ws) {
        return ws || (ws = 0), new xs(ss[ws], ss[ws + 1], ss[ws + 2], ss[ws + 3])
      }
      static FromArrayToRef(ss, ws, Gs) {
        return Gs.x = ss[ws], Gs.y = ss[ws + 1], Gs.z = ss[ws + 2], Gs.w = ss[ws + 3], Gs
      }
      static FromFloatArrayToRef(ss, ws, Gs) {
        return xs.FromArrayToRef(ss, ws, Gs), Gs
      }
      static FromFloatsToRef(ss, ws, Gs, us, ns) {
        return ns.x = ss, ns.y = ws, ns.z = Gs, ns.w = us, ns
      }
      static Zero() {
        return new xs(0, 0, 0, 0)
      }
      static One() {
        return new xs(1, 1, 1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new xs((0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        return Gs.x = (0, Ks.RandomRange)(ss, ws), Gs.y = (0, Ks.RandomRange)(ss, ws), Gs.z = (0, Ks.RandomRange)(ss, ws), Gs.w = (0, Ks.RandomRange)(ss, ws), Gs
      }
      static Clamp(ss, ws, Gs) {
        return xs.ClampToRef(ss, ws, Gs, new xs)
      }
      static ClampToRef(ss, ws, Gs, us) {
        return us.x = (0, Ks.Clamp)(ss.x, ws.x, Gs.x), us.y = (0, Ks.Clamp)(ss.y, ws.y, Gs.y), us.z = (0, Ks.Clamp)(ss.z, ws.z, Gs.z), us.w = (0, Ks.Clamp)(ss.w, ws.w, Gs.w), us
      }
      static CheckExtends(ss, ws, Gs) {
        ws.minimizeInPlace(ss), Gs.maximizeInPlace(ss)
      }
      static get ZeroReadOnly() {
        return xs._ZeroReadOnly
      }
      static Normalize(ss) {
        return xs.NormalizeToRef(ss, new xs)
      }
      static NormalizeToRef(ss, ws) {
        return ss.normalizeToRef(ws), ws
      }
      static Minimize(ss, ws) {
        const Gs = new xs;
        return Gs.iW(ss), Gs.minimizeInPlace(ws), Gs
      }
      static Maximize(ss, ws) {
        const Gs = new xs;
        return Gs.iW(ss), Gs.maximizeInPlace(ws), Gs
      }
      static Distance(ss, ws) {
        return Math.sqrt(xs.DistanceSquared(ss, ws))
      }
      static DistanceSquared(ss, ws) {
        const Gs = ss.x - ws.x,
          us = ss.y - ws.y,
          ns = ss.z - ws.z,
          cs = ss.w - ws.w;
        return Gs * Gs + us * us + ns * ns + cs * cs
      }
      static Center(ss, ws) {
        return xs.CenterToRef(ss, ws, new xs)
      }
      static CenterToRef(ss, ws, Gs) {
        return Gs.x = (ss.x + ws.x) / 2, Gs.y = (ss.y + ws.y) / 2, Gs.z = (ss.z + ws.z) / 2, Gs.w = (ss.w + ws.w) / 2, Gs
      }
      static TransformCoordinates(ss, ws) {
        return xs.TransformCoordinatesToRef(ss, ws, new xs)
      }
      static TransformCoordinatesToRef(ss, ws, Gs) {
        return xs.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, ws, Gs), Gs
      }
      static TransformCoordinatesFromFloatsToRef(ss, ws, Gs, us, ns) {
        const cs = us.m,
          Es = ss * cs[0] + ws * cs[4] + Gs * cs[8] + cs[12],
          Ks = ss * cs[1] + ws * cs[5] + Gs * cs[9] + cs[13],
          bs = ss * cs[2] + ws * cs[6] + Gs * cs[10] + cs[14],
          os = ss * cs[3] + ws * cs[7] + Gs * cs[11] + cs[15];
        return ns.x = Es, ns.y = Ks, ns.z = bs, ns.w = os, ns
      }
      static TransformNormal(ss, ws) {
        return xs.TransformNormalToRef(ss, ws, new xs)
      }
      static TransformNormalToRef(ss, ws, Gs) {
        const us = ws.m,
          ns = ss.x * us[0] + ss.y * us[4] + ss.z * us[8],
          cs = ss.x * us[1] + ss.y * us[5] + ss.z * us[9],
          Es = ss.x * us[2] + ss.y * us[6] + ss.z * us[10];
        return Gs.x = ns, Gs.y = cs, Gs.z = Es, Gs.w = ss.w, Gs
      }
      static TransformNormalFromFloatsToRef(ss, ws, Gs, us, ns, cs) {
        const Es = ns.m;
        return cs.x = ss * Es[0] + ws * Es[4] + Gs * Es[8], cs.y = ss * Es[1] + ws * Es[5] + Gs * Es[9], cs.z = ss * Es[2] + ws * Es[6] + Gs * Es[10], cs.w = us, cs
      }
      static FromVector3(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new xs(ss._x, ss._y, ss._z, ws)
      }
      static Dot(ss, ws) {
        return ss.x * ws.x + ss.y * ws.y + ss.z * ws.z + ss.w * ws.w
      }
    }
    xs._V8PerformanceHack = new xs(.5, .5, .5, .5), xs._ZeroReadOnly = xs.Zero();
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
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = ss, this._y = ws, this._z = Gs, this._w = us
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let ss = Zs(this._x);
        return ss = 397 * ss ^ Zs(this._y), ss = 397 * ss ^ Zs(this._z), ss = 397 * ss ^ Zs(this._w), ss
      }
      MJs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ws] = this._x, ss[ws + 1] = this._y, ss[ws + 2] = this._z, ss[ws + 3] = this._w, this
      }
      Zo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return qs.FromArrayToRef(ss, ws, this)
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z && this._w === ss._w
      }
      equalsWithEpsilon(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.d;
        return ss && (0, Ks.WithinEpsilon)(this._x, ss._x, ws) && (0, Ks.WithinEpsilon)(this._y, ss._y, ws) && (0, Ks.WithinEpsilon)(this._z, ss._z, ws) && (0, Ks.WithinEpsilon)(this._w, ss._w, ws)
      }
      isApprox(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.d;
        return ss && ((0, Ks.WithinEpsilon)(this._x, ss._x, ws) && (0, Ks.WithinEpsilon)(this._y, ss._y, ws) && (0, Ks.WithinEpsilon)(this._z, ss._z, ws) && (0, Ks.WithinEpsilon)(this._w, ss._w, ws) || (0, Ks.WithinEpsilon)(this._x, -ss._x, ws) && (0, Ks.WithinEpsilon)(this._y, -ss._y, ws) && (0, Ks.WithinEpsilon)(this._z, -ss._z, ws) && (0, Ks.WithinEpsilon)(this._w, -ss._w, ws))
      }
      clone() {
        return new qs(this._x, this._y, this._z, this._w)
      }
      iW(ss) {
        return this._x = ss._x, this._y = ss._y, this._z = ss._z, this._w = ss._w, this._isDirty = !0, this
      }
      Hus(ss, ws, Gs, us) {
        return this._x = ss, this._y = ws, this._z = Gs, this._w = us, this._isDirty = !0, this
      }
      set(ss, ws, Gs, us) {
        return this.Hus(ss, ws, Gs, us)
      }
      wus(ss) {
        return this.Hus(ss, ss, ss, ss)
      }
      add(ss) {
        return new qs(this._x + ss._x, this._y + ss._y, this._z + ss._z, this._w + ss._w)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._w += ss._w, this._isDirty = !0, this
      }
      addToRef(ss, ws) {
        return ws._x = this._x + ss._x, ws._y = this._y + ss._y, ws._z = this._z + ss._z, ws._w = this._w + ss._w, ws._isDirty = !0, ws
      }
      addInPlaceFromFloats(ss, ws, Gs, us) {
        return this._x += ss, this._y += ws, this._z += Gs, this._w += us, this._isDirty = !0, this
      }
      subtractToRef(ss, ws) {
        return ws._x = this._x - ss._x, ws._y = this._y - ss._y, ws._z = this._z - ss._z, ws._w = this._w - ss._w, ws._isDirty = !0, ws
      }
      subtractFromFloats(ss, ws, Gs, us) {
        return this.subtractFromFloatsToRef(ss, ws, Gs, us, new qs)
      }
      subtractFromFloatsToRef(ss, ws, Gs, us, ns) {
        return ns._x = this._x - ss, ns._y = this._y - ws, ns._z = this._z - Gs, ns._w = this._w - us, ns._isDirty = !0, ns
      }
      subtract(ss) {
        return new qs(this._x - ss._x, this._y - ss._y, this._z - ss._z, this._w - ss._w)
      }
      Cbs(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._w -= ss._w, this._isDirty = !0, this
      }
      scale(ss) {
        return new qs(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, ws) {
        return ws._x = this._x * ss, ws._y = this._y * ss, ws._z = this._z * ss, ws._w = this._w * ss, ws._isDirty = !0, ws
      }
      scaleInPlace(ss) {
        return this._x *= ss, this._y *= ss, this._z *= ss, this._w *= ss, this._isDirty = !0, this
      }
      scaleAndAddToRef(ss, ws) {
        return ws._x += this._x * ss, ws._y += this._y * ss, ws._z += this._z * ss, ws._w += this._w * ss, ws._isDirty = !0, ws
      }
      multiply(ss) {
        const ws = new qs(0, 0, 0, 1);
        return this.multiplyToRef(ss, ws), ws
      }
      multiplyToRef(ss, ws) {
        const Gs = this._x * ss._w + this._y * ss._z - this._z * ss._y + this._w * ss._x,
          us = -this._x * ss._z + this._y * ss._w + this._z * ss._x + this._w * ss._y,
          ns = this._x * ss._y - this._y * ss._x + this._z * ss._w + this._w * ss._z,
          cs = -this._x * ss._x - this._y * ss._y - this._z * ss._z + this._w * ss._w;
        return ws.Hus(Gs, us, ns, cs), ws
      }
      multiplyInPlace(ss) {
        return this.multiplyToRef(ss, this)
      }
      multiplyByFloats(ss, ws, Gs, us) {
        return this._x *= ss, this._y *= ws, this._z *= Gs, this._w *= us, this._isDirty = !0, this
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(ss, ws) {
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
      Dq() {
        return this.negateToRef(new qs)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(ss) {
        return ss._x = -this._x, ss._y = -this._y, ss._z = -this._z, ss._w = -this._w, ss._isDirty = !0, ss
      }
      Eos(ss, ws, Gs, us) {
        return this._x === ss && this._y === ws && this._z === Gs && this._w === us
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
        return ss.Hus(-this._x, -this._y, -this._z, this._w), ss
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new qs(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const ss = this.conjugate(),
          ws = this.lengthSquared();
        return 0 == ws || 1 == ws || ss.scaleInPlace(1 / ws), ss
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
        const ss = new qs(0, 0, 0, 1);
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const ws = this.length();
        return 0 === ws || 1 === ws ? ss.Hus(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / ws, ss)
      }
      toEulerAngles() {
        const ss = Ps.Zero();
        return this.toEulerAnglesToRef(ss), ss
      }
      toEulerAnglesToRef(ss) {
        const ws = this._z,
          Gs = this._x,
          us = this._y,
          ns = this._w,
          cs = us * ws - Gs * ns,
          Es = .4999999;
        if (cs < -Es) ss._y = 2 * Math.atan2(us, ns), ss._x = Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else if (cs > Es) ss._y = 2 * Math.atan2(us, ns), ss._x = -Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else {
          const Es = ns * ns,
            Ks = ws * ws,
            bs = Gs * Gs,
            os = us * us;
          ss._z = Math.atan2(2 * (Gs * us + ws * ns), -Ks - bs + os + Es), ss._x = Math.asin(-2 * cs), ss._y = Math.atan2(2 * (ws * Gs + us * ns), Ks - bs - os + Es), ss._isDirty = !0
        }
        return ss
      }
      toAlphaBetaGammaToRef(ss) {
        const ws = this._z,
          Gs = this._x,
          us = this._y,
          ns = this._w,
          cs = Math.sqrt(Gs * Gs + us * us),
          Es = Math.sqrt(ws * ws + ns * ns),
          Ks = 2 * Math.atan2(cs, Es),
          bs = 2 * Math.atan2(ws, ns),
          os = 2 * Math.atan2(us, Gs),
          Zs = (bs + os) / 2,
          Us = (bs - os) / 2;
        return ss.set(Us, Ks, Zs), ss
      }
      toRotationMatrix(ss) {
        return ks.FromQuaternionToRef(this, ss), ss
      }
      fromRotationMatrix(ss) {
        return qs.FromRotationMatrixToRef(ss, this), this
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z + this._w * ss._w
      }
      toAxisAngle() {
        const ss = Ps.Zero();
        return {
          axis: ss,
          angle: this.toAxisAngleToRef(ss)
        }
      }
      toAxisAngleToRef(ss) {
        let ws;
        const Gs = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          us = this._w;
        return Gs > 0 ? (ws = 2 * Math.atan2(Gs, us), ss.set(this._x / Gs, this._y / Gs, this._z / Gs)) : (ws = 0, ss.set(1, 0, 0)), ws
      }
      static FromRotationMatrix(ss) {
        const ws = new qs;
        return qs.FromRotationMatrixToRef(ss, ws), ws
      }
      static FromRotationMatrixToRef(ss, ws) {
        const Gs = ss.m,
          us = Gs[0],
          ns = Gs[4],
          cs = Gs[8],
          Es = Gs[1],
          Ks = Gs[5],
          bs = Gs[9],
          os = Gs[2],
          Zs = Gs[6],
          Us = Gs[10],
          Ps = us + Ks + Us;
        let xs;
        return Ps > 0 ? (xs = .5 / Math.sqrt(Ps + 1), ws._w = .25 / xs, ws._x = (Zs - bs) * xs, ws._y = (cs - os) * xs, ws._z = (Es - ns) * xs, ws._isDirty = !0) : us > Ks && us > Us ? (xs = 2 * Math.sqrt(1 + us - Ks - Us), ws._w = (Zs - bs) / xs, ws._x = .25 * xs, ws._y = (ns + Es) / xs, ws._z = (cs + os) / xs, ws._isDirty = !0) : Ks > Us ? (xs = 2 * Math.sqrt(1 + Ks - us - Us), ws._w = (cs - os) / xs, ws._x = (ns + Es) / xs, ws._y = .25 * xs, ws._z = (bs + Zs) / xs, ws._isDirty = !0) : (xs = 2 * Math.sqrt(1 + Us - us - Ks), ws._w = (Es - ns) / xs, ws._x = (cs + os) / xs, ws._y = (bs + Zs) / xs, ws._z = .25 * xs, ws._isDirty = !0), ws
      }
      static Dot(ss, ws) {
        return ss._x * ws._x + ss._y * ws._y + ss._z * ws._z + ss._w * ws._w
      }
      static AreClose(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const us = qs.Dot(ss, ws);
        return 1 - us * us <= Gs
      }
      static SmoothToRef(ss, ws, Gs, us, ns) {
        let cs = 0 === us ? 1 : Gs / us;
        return cs = (0, Ks.Clamp)(cs, 0, 1), qs.SlerpToRef(ss, ws, cs, ns), ns
      }
      static Zero() {
        return new qs(0, 0, 0, 0)
      }
      static Inverse(ss) {
        return new qs(-ss._x, -ss._y, -ss._z, ss._w)
      }
      static InverseToRef(ss, ws) {
        return ws.set(-ss._x, -ss._y, -ss._z, ss._w), ws
      }
      static Identity() {
        return new qs(0, 0, 0, 1)
      }
      static IsIdentity(ss) {
        return ss && 0 === ss._x && 0 === ss._y && 0 === ss._z && 1 === ss._w
      }
      static RotationAxis(ss, ws) {
        return qs.RotationAxisToRef(ss, ws, new qs)
      }
      static RotationAxisToRef(ss, ws, Gs) {
        Gs._w = Math.cos(ws / 2);
        const us = Math.sin(ws / 2) / ss.length();
        return Gs._x = ss._x * us, Gs._y = ss._y * us, Gs._z = ss._z * us, Gs._isDirty = !0, Gs
      }
      static FromArray(ss, ws) {
        return ws || (ws = 0), new qs(ss[ws], ss[ws + 1], ss[ws + 2], ss[ws + 3])
      }
      static FromArrayToRef(ss, ws, Gs) {
        return Gs._x = ss[ws], Gs._y = ss[ws + 1], Gs._z = ss[ws + 2], Gs._w = ss[ws + 3], Gs._isDirty = !0, Gs
      }
      static FromFloatsToRef(ss, ws, Gs, us, ns) {
        return ns.Hus(ss, ws, Gs, us), ns
      }
      static FromEulerAngles(ss, ws, Gs) {
        const us = new qs;
        return qs.RotationYawPitchRollToRef(ws, ss, Gs, us), us
      }
      static FromEulerAnglesToRef(ss, ws, Gs, us) {
        return qs.RotationYawPitchRollToRef(ws, ss, Gs, us), us
      }
      static FromEulerVector(ss) {
        const ws = new qs;
        return qs.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, ws), ws
      }
      static FromEulerVectorToRef(ss, ws) {
        return qs.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, ws), ws
      }
      static FromUnitVectorsToRef(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : us.d;
        const cs = Ps.Dot(ss, ws) + 1;
        return cs < ns ? Math.abs(ss.x) > Math.abs(ss.z) ? Gs.set(-ss.y, ss.x, 0, 0) : Gs.set(0, -ss.z, ss.y, 0) : (Ps.CrossToRef(ss, ws, Ms.AP[0]), Gs.set(Ms.AP[0].x, Ms.AP[0].y, Ms.AP[0].z, cs)), Gs.normalize()
      }
      static RotationYawPitchRoll(ss, ws, Gs) {
        const us = new qs;
        return qs.RotationYawPitchRollToRef(ss, ws, Gs, us), us
      }
      static RotationYawPitchRollToRef(ss, ws, Gs, us) {
        const ns = .5 * Gs,
          cs = .5 * ws,
          Es = .5 * ss,
          Ks = Math.sin(ns),
          bs = Math.cos(ns),
          os = Math.sin(cs),
          Zs = Math.cos(cs),
          Us = Math.sin(Es),
          Ps = Math.cos(Es);
        return us._x = Ps * os * bs + Us * Zs * Ks, us._y = Us * Zs * bs - Ps * os * Ks, us._z = Ps * Zs * Ks - Us * os * bs, us._w = Ps * Zs * bs + Us * os * Ks, us._isDirty = !0, us
      }
      static RotationAlphaBetaGamma(ss, ws, Gs) {
        const us = new qs;
        return qs.RotationAlphaBetaGammaToRef(ss, ws, Gs, us), us
      }
      static RotationAlphaBetaGammaToRef(ss, ws, Gs, us) {
        const ns = .5 * (Gs + ss),
          cs = .5 * (Gs - ss),
          Es = .5 * ws;
        return us._x = Math.cos(cs) * Math.sin(Es), us._y = Math.sin(cs) * Math.sin(Es), us._z = Math.sin(ns) * Math.cos(Es), us._w = Math.cos(ns) * Math.cos(Es), us._isDirty = !0, us
      }
      static RotationQuaternionFromAxis(ss, ws, Gs) {
        const us = new qs(0, 0, 0, 0);
        return qs.RotationQuaternionFromAxisToRef(ss, ws, Gs, us), us
      }
      static RotationQuaternionFromAxisToRef(ss, ws, Gs, us) {
        const ns = Qs.Matrix[0];
        return ss = ss.normalizeToRef(Qs.AP[0]), ws = ws.normalizeToRef(Qs.AP[1]), Gs = Gs.normalizeToRef(Qs.AP[2]), ks.FromXYZAxesToRef(ss, ws, Gs, ns), qs.FromRotationMatrixToRef(ns, us), us
      }
      static FromLookDirectionLH(ss, ws) {
        const Gs = new qs;
        return qs.FromLookDirectionLHToRef(ss, ws, Gs), Gs
      }
      static FromLookDirectionLHToRef(ss, ws, Gs) {
        const us = Qs.Matrix[0];
        return ks.LookDirectionLHToRef(ss, ws, us), qs.FromRotationMatrixToRef(us, Gs), Gs
      }
      static FromLookDirectionRH(ss, ws) {
        const Gs = new qs;
        return qs.FromLookDirectionRHToRef(ss, ws, Gs), Gs
      }
      static FromLookDirectionRHToRef(ss, ws, Gs) {
        const us = Qs.Matrix[0];
        return ks.LookDirectionRHToRef(ss, ws, us), qs.FromRotationMatrixToRef(us, Gs)
      }
      static Slerp(ss, ws, Gs) {
        const us = qs.Identity();
        return qs.SlerpToRef(ss, ws, Gs, us), us
      }
      static SlerpToRef(ss, ws, Gs, us) {
        let ns, cs, Es = ss._x * ws._x + ss._y * ws._y + ss._z * ws._z + ss._w * ws._w,
          Ks = !1;
        if (Es < 0 && (Ks = !0, Es = -Es), Es > .999999) cs = 1 - Gs, ns = Ks ? -Gs : Gs;
        else {
          const ss = Math.acos(Es),
            ws = 1 / Math.sin(ss);
          cs = Math.sin((1 - Gs) * ss) * ws, ns = Ks ? -Math.sin(Gs * ss) * ws : Math.sin(Gs * ss) * ws
        }
        return us._x = cs * ss._x + ns * ws._x, us._y = cs * ss._y + ns * ws._y, us._z = cs * ss._z + ns * ws._z, us._w = cs * ss._w + ns * ws._w, us._isDirty = !0, us
      }
      static Hermite(ss, ws, Gs, us, ns) {
        const cs = ns * ns,
          Es = ns * cs,
          Ks = 2 * Es - 3 * cs + 1,
          bs = -2 * Es + 3 * cs,
          os = Es - 2 * cs + ns,
          Zs = Es - cs,
          Us = ss._x * Ks + Gs._x * bs + ws._x * os + us._x * Zs,
          Ps = ss._y * Ks + Gs._y * bs + ws._y * os + us._y * Zs,
          xs = ss._z * Ks + Gs._z * bs + ws._z * os + us._z * Zs,
          ks = ss._w * Ks + Gs._w * bs + ws._w * os + us._w * Zs;
        return new qs(Us, Ps, xs, ks)
      }
      static Hermite1stDerivative(ss, ws, Gs, us, ns) {
        const cs = new qs;
        return this.Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs), cs
      }
      static Hermite1stDerivativeToRef(ss, ws, Gs, us, ns, cs) {
        const Es = ns * ns;
        return cs._x = 6 * (Es - ns) * ss._x + (3 * Es - 4 * ns + 1) * ws._x + 6 * (-Es + ns) * Gs._x + (3 * Es - 2 * ns) * us._x, cs._y = 6 * (Es - ns) * ss._y + (3 * Es - 4 * ns + 1) * ws._y + 6 * (-Es + ns) * Gs._y + (3 * Es - 2 * ns) * us._y, cs._z = 6 * (Es - ns) * ss._z + (3 * Es - 4 * ns + 1) * ws._z + 6 * (-Es + ns) * Gs._z + (3 * Es - 2 * ns) * us._z, cs._w = 6 * (Es - ns) * ss._w + (3 * Es - 4 * ns + 1) * ws._w + 6 * (-Es + ns) * Gs._w + (3 * Es - 2 * ns) * us._w, cs._isDirty = !0, cs
      }
      static Normalize(ss) {
        const ws = qs.Zero();
        return qs.NormalizeToRef(ss, ws), ws
      }
      static NormalizeToRef(ss, ws) {
        return ss.normalizeToRef(ws), ws
      }
      static Clamp(ss, ws, Gs) {
        const us = new qs;
        return qs.ClampToRef(ss, ws, Gs, us), us
      }
      static ClampToRef(ss, ws, Gs, us) {
        return us.Hus((0, Ks.Clamp)(ss.x, ws.x, Gs.x), (0, Ks.Clamp)(ss.y, ws.y, Gs.y), (0, Ks.Clamp)(ss.z, ws.z, Gs.z), (0, Ks.Clamp)(ss.w, ws.w, Gs.w))
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new qs((0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Hus((0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws), (0, Ks.RandomRange)(ss, ws))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(ss, ws) {
        return Math.sqrt(qs.DistanceSquared(ss, ws))
      }
      static DistanceSquared(ss, ws) {
        const Gs = ss.x - ws.x,
          us = ss.y - ws.y,
          ns = ss.z - ws.z,
          cs = ss.w - ws.w;
        return Gs * Gs + us * us + ns * ns + cs * cs
      }
      static Center(ss, ws) {
        return qs.CenterToRef(ss, ws, qs.Zero())
      }
      static CenterToRef(ss, ws, Gs) {
        return Gs.Hus((ss.x + ws.x) / 2, (ss.y + ws.y) / 2, (ss.z + ws.z) / 2, (ss.w + ws.w) / 2)
      }
    }
    qs._V8PerformanceHack = new qs(.5, .5, .5, .5);
    class ks {
      static get Use64Bits() {
        return cs.e.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = bs.i._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = ss, this._isIdentity3x2 = ss || Gs, this._isIdentityDirty = !this._isIdentity && ws, this._isIdentity3x2Dirty = !this._isIdentity3x2 && us
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, cs.e.MatrixTrackPrecisionChange && cs.e.MatrixTrackedMatrices.push(this), this._m = new cs.e.MatrixCurrentType(16), this.markAsUpdated()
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
          ws = ss[0],
          Gs = ss[1],
          us = ss[2],
          ns = ss[3],
          cs = ss[4],
          Es = ss[5],
          Ks = ss[6],
          bs = ss[7],
          os = ss[8],
          Zs = ss[9],
          Us = ss[10],
          Ps = ss[11],
          xs = ss[12],
          qs = ss[13],
          ks = ss[14],
          Qs = ss[15],
          Ms = Us * Qs - ks * Ps,
          ls = Zs * Qs - qs * Ps,
          Cs = Zs * ks - qs * Us,
          ms = os * Qs - xs * Ps,
          gs = os * ks - Us * xs,
          rs = os * qs - xs * Zs;
        return ws * +(Es * Ms - Ks * ls + bs * Cs) + Gs * -(cs * Ms - Ks * ms + bs * gs) + us * +(cs * ls - Es * ms + bs * rs) + ns * -(cs * Cs - Es * gs + Ks * rs)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!ss) return this._m;
        const Gs = this._m;
        for (let us = 0; us < 16; us++) ss[ws + us] = Gs[us];
        return this
      }
      MJs() {
        return this._m
      }
      Zo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ks.FromArrayToRef(ss, ws, this)
      }
      Hus() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return ks.FromArrayToRef(ws, 0, this)
      }
      set() {
        const ss = this._m;
        for (let ws = 0; ws < 16; ws++) ss[ws] = ws < 0 || arguments.length <= ws ? void 0 : arguments[ws];
        return this.markAsUpdated(), this
      }
      wus(ss) {
        const ws = this._m;
        for (let Gs = 0; Gs < 16; Gs++) ws[Gs] = ss;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return ks.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(ss) {
        const ws = new ks;
        return this.addToRef(ss, ws), ws
      }
      addToRef(ss, ws) {
        const Gs = this._m,
          us = ws._m,
          ns = ss.m;
        for (let cs = 0; cs < 16; cs++) us[cs] = Gs[cs] + ns[cs];
        return ws.markAsUpdated(), ws
      }
      addToSelf(ss) {
        const ws = this._m,
          Gs = ss.m;
        return ws[0] += Gs[0], ws[1] += Gs[1], ws[2] += Gs[2], ws[3] += Gs[3], ws[4] += Gs[4], ws[5] += Gs[5], ws[6] += Gs[6], ws[7] += Gs[7], ws[8] += Gs[8], ws[9] += Gs[9], ws[10] += Gs[10], ws[11] += Gs[11], ws[12] += Gs[12], ws[13] += Gs[13], ws[14] += Gs[14], ws[15] += Gs[15], this.markAsUpdated(), this
      }
      addInPlace(ss) {
        const ws = this._m,
          Gs = ss.m;
        for (let us = 0; us < 16; us++) ws[us] += Gs[us];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const ss = this._m;
        for (let ws = 0; ws < 16; ws++) ss[ws] += ws < 0 || arguments.length <= ws ? void 0 : arguments[ws];
        return this.markAsUpdated(), this
      }
      subtract(ss) {
        const ws = this._m,
          Gs = ss.m;
        for (let us = 0; us < 16; us++) ws[us] -= Gs[us];
        return this.markAsUpdated(), this
      }
      subtractToRef(ss, ws) {
        const Gs = this._m,
          us = ss.m,
          ns = ws._m;
        for (let cs = 0; cs < 16; cs++) ns[cs] = Gs[cs] - us[cs];
        return ws.markAsUpdated(), ws
      }
      Cbs(ss) {
        const ws = this._m,
          Gs = ss.m;
        for (let us = 0; us < 16; us++) ws[us] -= Gs[us];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return this.subtractFromFloatsToRef(...ws, new ks)
      }
      subtractFromFloatsToRef() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        const us = ws.pop(),
          ns = this._m,
          cs = us._m,
          Es = ws;
        for (let Ks = 0; Ks < 16; Ks++) cs[Ks] = ns[Ks] - Es[Ks];
        return us.markAsUpdated(), us
      }
      invertToRef(ss) {
        return !0 === this._isIdentity ? (ks.IdentityToRef(ss), ss) : ((0, bs.c)(this, ss.MJs()) ? ss.markAsUpdated() : ss.iW(this), ss)
      }
      addAtIndex(ss, ws) {
        return this._m[ss] += ws, this.markAsUpdated(), this
      }
      multiplyAtIndex(ss, ws) {
        return this._m[ss] *= ws, this.markAsUpdated(), this
      }
      setTranslationFromFloats(ss, ws, Gs) {
        return this._m[12] = ss, this._m[13] = ws, this._m[14] = Gs, this.markAsUpdated(), this
      }
      addTranslationFromFloats(ss, ws, Gs) {
        return this._m[12] += ss, this._m[13] += ws, this._m[14] += Gs, this.markAsUpdated(), this
      }
      setTranslation(ss) {
        return this.setTranslationFromFloats(ss._x, ss._y, ss._z)
      }
      getTranslation() {
        return new Ps(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(ss) {
        return ss.x = this._m[12], ss.y = this._m[13], ss.z = this._m[14], ss
      }
      removeRotationAndScaling() {
        const ss = this.m;
        return ks.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss[12], ss[13], ss[14], ss[15], this), this._updateIdentityStatus(0 === ss[12] && 0 === ss[13] && 0 === ss[14] && 1 === ss[15]), this
      }
      iW(ss) {
        ss.copyToArray(this._m);
        const ws = ss;
        return this.updateFlag = ws.updateFlag, this._updateIdentityStatus(ws._isIdentity, ws._isIdentityDirty, ws._isIdentity3x2, ws._isIdentity3x2Dirty), this
      }
      copyToArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, bs.b)(this, ss, ws), this
      }
      multiply(ss) {
        const ws = new ks;
        return this.multiplyToRef(ss, ws), ws
      }
      multiplyInPlace(ss) {
        const ws = this._m,
          Gs = ss.m;
        for (let us = 0; us < 16; us++) ws[us] *= Gs[us];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const ss = this._m;
        for (let ws = 0; ws < 16; ws++) ss[ws] *= ws < 0 || arguments.length <= ws ? void 0 : arguments[ws];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        const us = ws.pop(),
          ns = this._m,
          cs = us._m,
          Es = ws;
        for (let Ks = 0; Ks < 16; Ks++) cs[Ks] = ns[Ks] * Es[Ks];
        return us.markAsUpdated(), us
      }
      multiplyToRef(ss, ws) {
        return this._isIdentity ? (ws.iW(ss), ws) : ss._isIdentity ? (ws.iW(this), ws) : (this.multiplyToArray(ss, ws._m, 0), ws.markAsUpdated(), ws)
      }
      multiplyToArray(ss, ws, Gs) {
        return (0, bs.j)(this, ss, ws, Gs), this
      }
      divide(ss) {
        return this.divideToRef(ss, new ks)
      }
      divideToRef(ss, ws) {
        const Gs = this._m,
          us = ss.m,
          ns = ws._m;
        for (let cs = 0; cs < 16; cs++) ns[cs] = Gs[cs] / us[cs];
        return ws.markAsUpdated(), ws
      }
      divideInPlace(ss) {
        const ws = this._m,
          Gs = ss.m;
        for (let us = 0; us < 16; us++) ws[us] /= Gs[us];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(ss) {
        const ws = this._m,
          Gs = ss.m;
        for (let us = 0; us < 16; us++) ws[us] = Math.min(ws[us], Gs[us]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const ss = this._m;
        for (let ws = 0; ws < 16; ws++) ss[ws] = Math.min(ss[ws], ws < 0 || arguments.length <= ws ? void 0 : arguments[ws]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(ss) {
        const ws = this._m,
          Gs = ss.m;
        for (let us = 0; us < 16; us++) ws[us] = Math.max(ws[us], Gs[us]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const ss = this._m;
        for (let ws = 0; ws < 16; ws++) ss[ws] = Math.max(ss[ws], ws < 0 || arguments.length <= ws ? void 0 : arguments[ws]);
        return this.markAsUpdated(), this
      }
      Dq() {
        return this.negateToRef(new ks)
      }
      negateInPlace() {
        const ss = this._m;
        for (let ws = 0; ws < 16; ws++) ss[ws] = -ss[ws];
        return this.markAsUpdated(), this
      }
      negateToRef(ss) {
        const ws = this._m,
          Gs = ss._m;
        for (let us = 0; us < 16; us++) Gs[us] = -ws[us];
        return ss.markAsUpdated(), ss
      }
      equals(ss) {
        const ws = ss;
        if (!ws) return !1;
        if ((this._isIdentity || ws._isIdentity) && !this._isIdentityDirty && !ws._isIdentityDirty) return this._isIdentity && ws._isIdentity;
        const Gs = this.m,
          us = ws.m;
        return Gs[0] === us[0] && Gs[1] === us[1] && Gs[2] === us[2] && Gs[3] === us[3] && Gs[4] === us[4] && Gs[5] === us[5] && Gs[6] === us[6] && Gs[7] === us[7] && Gs[8] === us[8] && Gs[9] === us[9] && Gs[10] === us[10] && Gs[11] === us[11] && Gs[12] === us[12] && Gs[13] === us[13] && Gs[14] === us[14] && Gs[15] === us[15]
      }
      equalsWithEpsilon(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = this._m,
          us = ss.m;
        for (let ns = 0; ns < 16; ns++)
          if (!(0, Ks.WithinEpsilon)(Gs[ns], us[ns], ws)) return !1;
        return !0
      }
      Eos() {
        const ss = this._m;
        for (let ws = 0; ws < 16; ws++)
          if (ss[ws] != (ws < 0 || arguments.length <= ws ? void 0 : arguments[ws])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new ks)
      }
      floorToRef(ss) {
        const ws = this._m,
          Gs = ss._m;
        for (let us = 0; us < 16; us++) Gs[us] = Math.floor(ws[us]);
        return ss.markAsUpdated(), ss
      }
      fract() {
        return this.fractToRef(new ks)
      }
      fractToRef(ss) {
        const ws = this._m,
          Gs = ss._m;
        for (let us = 0; us < 16; us++) Gs[us] = ws[us] - Math.floor(ws[us]);
        return ss.markAsUpdated(), ss
      }
      clone() {
        const ss = new ks;
        return ss.iW(this), ss
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let ss = Zs(this._m[0]);
        for (let ws = 1; ws < 16; ws++) ss = 397 * ss ^ Zs(this._m[ws]);
        return ss
      }
      decomposeToTransformNode(ss) {
        return ss.rotationQuaternion = ss.rotationQuaternion || new qs, this.decompose(ss.Ro, ss.rotationQuaternion, ss.position)
      }
      decompose(ss, ws, Gs, us) {
        let ns = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return Gs && Gs.wus(0), ss && ss.wus(1), ws && ws.Hus(0, 0, 0, 1), !0;
        const cs = this._m;
        if (Gs && Gs.Hus(cs[12], cs[13], cs[14]), (ss = ss || Qs.AP[0]).x = Math.sqrt(cs[0] * cs[0] + cs[1] * cs[1] + cs[2] * cs[2]), ss.y = Math.sqrt(cs[4] * cs[4] + cs[5] * cs[5] + cs[6] * cs[6]), ss.z = Math.sqrt(cs[8] * cs[8] + cs[9] * cs[9] + cs[10] * cs[10]), us) {
          const ws = (ns ? us.absoluteScaling.x : us.Ro.x) < 0 ? -1 : 1,
            Gs = (ns ? us.absoluteScaling.y : us.Ro.y) < 0 ? -1 : 1,
            cs = (ns ? us.absoluteScaling.z : us.Ro.z) < 0 ? -1 : 1;
          ss.x *= ws, ss.y *= Gs, ss.z *= cs
        } else this.determinant() <= 0 && (ss.y *= -1);
        if (0 === ss._x || 0 === ss._y || 0 === ss._z) return ws && ws.Hus(0, 0, 0, 1), !1;
        if (ws) {
          const Gs = 1 / ss._x,
            us = 1 / ss._y,
            ns = 1 / ss._z;
          ks.FromValuesToRef(cs[0] * Gs, cs[1] * Gs, cs[2] * Gs, 0, cs[4] * us, cs[5] * us, cs[6] * us, 0, cs[8] * ns, cs[9] * ns, cs[10] * ns, 0, 0, 0, 0, 1, Qs.Matrix[0]), qs.FromRotationMatrixToRef(Qs.Matrix[0], ws)
        }
        return !0
      }
      getRow(ss) {
        if (ss < 0 || ss > 3) return null;
        const ws = 4 * ss;
        return new xs(this._m[ws + 0], this._m[ws + 1], this._m[ws + 2], this._m[ws + 3])
      }
      getRowToRef(ss, ws) {
        if (ss >= 0 && ss <= 3) {
          const Gs = 4 * ss;
          ws.x = this._m[Gs + 0], ws.y = this._m[Gs + 1], ws.z = this._m[Gs + 2], ws.w = this._m[Gs + 3]
        }
        return ws
      }
      setRow(ss, ws) {
        return this.setRowFromFloats(ss, ws.x, ws.y, ws.z, ws.w)
      }
      transpose() {
        const ss = new ks;
        return ks.TransposeToRef(this, ss), ss
      }
      transposeToRef(ss) {
        return ks.TransposeToRef(this, ss), ss
      }
      setRowFromFloats(ss, ws, Gs, us, ns) {
        if (ss < 0 || ss > 3) return this;
        const cs = 4 * ss;
        return this._m[cs + 0] = ws, this._m[cs + 1] = Gs, this._m[cs + 2] = us, this._m[cs + 3] = ns, this.markAsUpdated(), this
      }
      scale(ss) {
        const ws = new ks;
        return this.scaleToRef(ss, ws), ws
      }
      scaleToRef(ss, ws) {
        for (let Gs = 0; Gs < 16; Gs++) ws._m[Gs] = this._m[Gs] * ss;
        return ws.markAsUpdated(), ws
      }
      scaleAndAddToRef(ss, ws) {
        for (let Gs = 0; Gs < 16; Gs++) ws._m[Gs] += this._m[Gs] * ss;
        return ws.markAsUpdated(), ws
      }
      scaleInPlace(ss) {
        const ws = this._m;
        for (let Gs = 0; Gs < 16; Gs++) ws[Gs] *= ss;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(ss) {
        const ws = Qs.Matrix[0];
        this.invertToRef(ws), ws.transposeToRef(ss);
        const Gs = ss._m;
        return ks.FromValuesToRef(Gs[0], Gs[1], Gs[2], 0, Gs[4], Gs[5], Gs[6], 0, Gs[8], Gs[9], Gs[10], 0, 0, 0, 0, 1, ss), ss
      }
      getRotationMatrix() {
        const ss = new ks;
        return this.getRotationMatrixToRef(ss), ss
      }
      getRotationMatrixToRef(ss) {
        const ws = Qs.AP[0];
        if (!this.decompose(ws)) return ks.IdentityToRef(ss), ss;
        const Gs = this._m,
          us = 1 / ws._x,
          ns = 1 / ws._y,
          cs = 1 / ws._z;
        return ks.FromValuesToRef(Gs[0] * us, Gs[1] * us, Gs[2] * us, 0, Gs[4] * ns, Gs[5] * ns, Gs[6] * ns, 0, Gs[8] * cs, Gs[9] * cs, Gs[10] * cs, 0, 0, 0, 0, 1, ss), ss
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
        return this.multiplyToRef(ls, this), this
      }
      static FromArray(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = new ks;
        return ks.FromArrayToRef(ss, ws, Gs), Gs
      }
      static FromArrayToRef(ss, ws, Gs) {
        for (let us = 0; us < 16; us++) Gs._m[us] = ss[us + ws];
        return Gs.markAsUpdated(), Gs
      }
      static FromFloat32ArrayToRefScaled(ss, ws, Gs, us) {
        return us._m[0] = ss[0 + ws] * Gs, us._m[1] = ss[1 + ws] * Gs, us._m[2] = ss[2 + ws] * Gs, us._m[3] = ss[3 + ws] * Gs, us._m[4] = ss[4 + ws] * Gs, us._m[5] = ss[5 + ws] * Gs, us._m[6] = ss[6 + ws] * Gs, us._m[7] = ss[7 + ws] * Gs, us._m[8] = ss[8 + ws] * Gs, us._m[9] = ss[9 + ws] * Gs, us._m[10] = ss[10 + ws] * Gs, us._m[11] = ss[11 + ws] * Gs, us._m[12] = ss[12 + ws] * Gs, us._m[13] = ss[13 + ws] * Gs, us._m[14] = ss[14 + ws] * Gs, us._m[15] = ss[15 + ws] * Gs, us.markAsUpdated(), us
      }
      static get IdentityReadOnly() {
        return ks._IdentityReadOnly
      }
      static FromValuesToRef(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs) {
        const Ms = Qs._m;
        Ms[0] = ss, Ms[1] = ws, Ms[2] = Gs, Ms[3] = us, Ms[4] = ns, Ms[5] = cs, Ms[6] = Es, Ms[7] = Ks, Ms[8] = bs, Ms[9] = os, Ms[10] = Zs, Ms[11] = Us, Ms[12] = Ps, Ms[13] = xs, Ms[14] = qs, Ms[15] = ks, Qs.markAsUpdated()
      }
      static FromValues(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, Qs) {
        const Ms = new ks,
          ls = Ms._m;
        return ls[0] = ss, ls[1] = ws, ls[2] = Gs, ls[3] = us, ls[4] = ns, ls[5] = cs, ls[6] = Es, ls[7] = Ks, ls[8] = bs, ls[9] = os, ls[10] = Zs, ls[11] = Us, ls[12] = Ps, ls[13] = xs, ls[14] = qs, ls[15] = Qs, Ms.markAsUpdated(), Ms
      }
      static Compose(ss, ws, Gs) {
        const us = new ks;
        return ks.ComposeToRef(ss, ws, Gs, us), us
      }
      static ComposeToRef(ss, ws, Gs, us) {
        const ns = us._m,
          cs = ws._x,
          Es = ws._y,
          Ks = ws._z,
          bs = ws._w,
          os = cs + cs,
          Zs = Es + Es,
          Us = Ks + Ks,
          Ps = cs * os,
          xs = cs * Zs,
          qs = cs * Us,
          ks = Es * Zs,
          Qs = Es * Us,
          Ms = Ks * Us,
          ls = bs * os,
          Cs = bs * Zs,
          ms = bs * Us,
          gs = ss._x,
          rs = ss._y,
          Ds = ss._z;
        return ns[0] = (1 - (ks + Ms)) * gs, ns[1] = (xs + ms) * gs, ns[2] = (qs - Cs) * gs, ns[3] = 0, ns[4] = (xs - ms) * rs, ns[5] = (1 - (Ps + Ms)) * rs, ns[6] = (Qs + ls) * rs, ns[7] = 0, ns[8] = (qs + Cs) * Ds, ns[9] = (Qs - ls) * Ds, ns[10] = (1 - (Ps + ks)) * Ds, ns[11] = 0, ns[12] = Gs._x, ns[13] = Gs._y, ns[14] = Gs._z, ns[15] = 1, us.markAsUpdated(), us
      }
      static Identity() {
        const ss = ks.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return ss._updateIdentityStatus(!0), ss
      }
      static IdentityToRef(ss) {
        return ks.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ss), ss._updateIdentityStatus(!0), ss
      }
      static Zero() {
        const ss = ks.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return ss._updateIdentityStatus(!1), ss
      }
      static RotationX(ss) {
        const ws = new ks;
        return ks.RotationXToRef(ss, ws), ws
      }
      static Invert(ss) {
        const ws = new ks;
        return ss.invertToRef(ws), ws
      }
      static RotationXToRef(ss, ws) {
        const Gs = Math.sin(ss),
          us = Math.cos(ss);
        return ks.FromValuesToRef(1, 0, 0, 0, 0, us, Gs, 0, 0, -Gs, us, 0, 0, 0, 0, 1, ws), ws._updateIdentityStatus(1 === us && 0 === Gs), ws
      }
      static RotationY(ss) {
        const ws = new ks;
        return ks.RotationYToRef(ss, ws), ws
      }
      static RotationYToRef(ss, ws) {
        const Gs = Math.sin(ss),
          us = Math.cos(ss);
        return ks.FromValuesToRef(us, 0, -Gs, 0, 0, 1, 0, 0, Gs, 0, us, 0, 0, 0, 0, 1, ws), ws._updateIdentityStatus(1 === us && 0 === Gs), ws
      }
      static RotationZ(ss) {
        const ws = new ks;
        return ks.RotationZToRef(ss, ws), ws
      }
      static RotationZToRef(ss, ws) {
        const Gs = Math.sin(ss),
          us = Math.cos(ss);
        return ks.FromValuesToRef(us, Gs, 0, 0, -Gs, us, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ws), ws._updateIdentityStatus(1 === us && 0 === Gs), ws
      }
      static RotationAxis(ss, ws) {
        const Gs = new ks;
        return ks.RotationAxisToRef(ss, ws, Gs), Gs
      }
      static RotationAxisToRef(ss, ws, Gs) {
        const us = Math.sin(-ws),
          ns = Math.cos(-ws),
          cs = 1 - ns;
        ss = ss.normalizeToRef(Qs.AP[0]);
        const Es = Gs._m;
        return Es[0] = ss._x * ss._x * cs + ns, Es[1] = ss._x * ss._y * cs - ss._z * us, Es[2] = ss._x * ss._z * cs + ss._y * us, Es[3] = 0, Es[4] = ss._y * ss._x * cs + ss._z * us, Es[5] = ss._y * ss._y * cs + ns, Es[6] = ss._y * ss._z * cs - ss._x * us, Es[7] = 0, Es[8] = ss._z * ss._x * cs - ss._y * us, Es[9] = ss._z * ss._y * cs + ss._x * us, Es[10] = ss._z * ss._z * cs + ns, Es[11] = 0, Es[12] = 0, Es[13] = 0, Es[14] = 0, Es[15] = 1, Gs.markAsUpdated(), Gs
      }
      static RotationAlignToRef(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const cs = Ps.Dot(ws, ss),
          Es = Gs._m;
        if (cs < -1 + us.d) Es[0] = -1, Es[1] = 0, Es[2] = 0, Es[3] = 0, Es[4] = 0, Es[5] = ns ? 1 : -1, Es[6] = 0, Es[7] = 0, Es[8] = 0, Es[9] = 0, Es[10] = ns ? -1 : 1, Es[11] = 0;
        else {
          const Gs = Ps.Cross(ws, ss),
            us = 1 / (1 + cs);
          Es[0] = Gs._x * Gs._x * us + cs, Es[1] = Gs._y * Gs._x * us - Gs._z, Es[2] = Gs._z * Gs._x * us + Gs._y, Es[3] = 0, Es[4] = Gs._x * Gs._y * us + Gs._z, Es[5] = Gs._y * Gs._y * us + cs, Es[6] = Gs._z * Gs._y * us - Gs._x, Es[7] = 0, Es[8] = Gs._x * Gs._z * us - Gs._y, Es[9] = Gs._y * Gs._z * us + Gs._x, Es[10] = Gs._z * Gs._z * us + cs, Es[11] = 0
        }
        return Es[12] = 0, Es[13] = 0, Es[14] = 0, Es[15] = 1, Gs.markAsUpdated(), Gs
      }
      static RotationYawPitchRoll(ss, ws, Gs) {
        const us = new ks;
        return ks.RotationYawPitchRollToRef(ss, ws, Gs, us), us
      }
      static RotationYawPitchRollToRef(ss, ws, Gs, us) {
        return qs.RotationYawPitchRollToRef(ss, ws, Gs, Qs.Quaternion[0]), Qs.Quaternion[0].toRotationMatrix(us), us
      }
      static Scaling(ss, ws, Gs) {
        const us = new ks;
        return ks.ScalingToRef(ss, ws, Gs, us), us
      }
      static ScalingToRef(ss, ws, Gs, us) {
        return ks.FromValuesToRef(ss, 0, 0, 0, 0, ws, 0, 0, 0, 0, Gs, 0, 0, 0, 0, 1, us), us._updateIdentityStatus(1 === ss && 1 === ws && 1 === Gs), us
      }
      static Translation(ss, ws, Gs) {
        const us = new ks;
        return ks.TranslationToRef(ss, ws, Gs, us), us
      }
      static TranslationToRef(ss, ws, Gs, us) {
        return ks.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss, ws, Gs, 1, us), us._updateIdentityStatus(0 === ss && 0 === ws && 0 === Gs), us
      }
      static Lerp(ss, ws, Gs) {
        const us = new ks;
        return ks.LerpToRef(ss, ws, Gs, us), us
      }
      static LerpToRef(ss, ws, Gs, us) {
        const ns = us._m,
          cs = ss.m,
          Es = ws.m;
        for (let Ks = 0; Ks < 16; Ks++) ns[Ks] = cs[Ks] * (1 - Gs) + Es[Ks] * Gs;
        return us.markAsUpdated(), us
      }
      static DecomposeLerp(ss, ws, Gs) {
        const us = new ks;
        return ks.DecomposeLerpToRef(ss, ws, Gs, us), us
      }
      static DecomposeLerpToRef(ss, ws, Gs, us) {
        const ns = Qs.AP[0],
          cs = Qs.Quaternion[0],
          Es = Qs.AP[1];
        ss.decompose(ns, cs, Es);
        const Ks = Qs.AP[2],
          bs = Qs.Quaternion[1],
          os = Qs.AP[3];
        ws.decompose(Ks, bs, os);
        const Zs = Qs.AP[4];
        Ps.LerpToRef(ns, Ks, Gs, Zs);
        const Us = Qs.Quaternion[2];
        qs.SlerpToRef(cs, bs, Gs, Us);
        const xs = Qs.AP[5];
        return Ps.LerpToRef(Es, os, Gs, xs), ks.ComposeToRef(Zs, Us, xs, us), us
      }
      static LookAtLH(ss, ws, Gs) {
        const us = new ks;
        return ks.LookAtLHToRef(ss, ws, Gs, us), us
      }
      static LookAtLHToRef(ss, ws, Gs, us) {
        const ns = Qs.AP[0],
          cs = Qs.AP[1],
          Es = Qs.AP[2];
        ws.subtractToRef(ss, Es), Es.normalize(), Ps.CrossToRef(Gs, Es, ns);
        const Ks = ns.lengthSquared();
        0 === Ks ? ns.x = 1 : ns.normalizeFromLength(Math.sqrt(Ks)), Ps.CrossToRef(Es, ns, cs), cs.normalize();
        const bs = -Ps.Dot(ns, ss),
          os = -Ps.Dot(cs, ss),
          Zs = -Ps.Dot(Es, ss);
        return ks.FromValuesToRef(ns._x, cs._x, Es._x, 0, ns._y, cs._y, Es._y, 0, ns._z, cs._z, Es._z, 0, bs, os, Zs, 1, us), us
      }
      static LookAtRH(ss, ws, Gs) {
        const us = new ks;
        return ks.LookAtRHToRef(ss, ws, Gs, us), us
      }
      static LookAtRHToRef(ss, ws, Gs, us) {
        const ns = Qs.AP[0],
          cs = Qs.AP[1],
          Es = Qs.AP[2];
        ss.subtractToRef(ws, Es), Es.normalize(), Ps.CrossToRef(Gs, Es, ns);
        const Ks = ns.lengthSquared();
        0 === Ks ? ns.x = 1 : ns.normalizeFromLength(Math.sqrt(Ks)), Ps.CrossToRef(Es, ns, cs), cs.normalize();
        const bs = -Ps.Dot(ns, ss),
          os = -Ps.Dot(cs, ss),
          Zs = -Ps.Dot(Es, ss);
        return ks.FromValuesToRef(ns._x, cs._x, Es._x, 0, ns._y, cs._y, Es._y, 0, ns._z, cs._z, Es._z, 0, bs, os, Zs, 1, us), us
      }
      static LookDirectionLH(ss, ws) {
        const Gs = new ks;
        return ks.LookDirectionLHToRef(ss, ws, Gs), Gs
      }
      static LookDirectionLHToRef(ss, ws, Gs) {
        const us = Qs.AP[0];
        us.iW(ss), us.scaleInPlace(-1);
        const ns = Qs.AP[1];
        return Ps.CrossToRef(ws, us, ns), ks.FromValuesToRef(ns._x, ns._y, ns._z, 0, ws._x, ws._y, ws._z, 0, us._x, us._y, us._z, 0, 0, 0, 0, 1, Gs), Gs
      }
      static LookDirectionRH(ss, ws) {
        const Gs = new ks;
        return ks.LookDirectionRHToRef(ss, ws, Gs), Gs
      }
      static LookDirectionRHToRef(ss, ws, Gs) {
        const us = Qs.AP[2];
        return Ps.CrossToRef(ws, ss, us), ks.FromValuesToRef(us._x, us._y, us._z, 0, ws._x, ws._y, ws._z, 0, ss._x, ss._y, ss._z, 0, 0, 0, 0, 1, Gs), Gs
      }
      static OrthoLH(ss, ws, Gs, us, ns) {
        const cs = new ks;
        return ks.OrthoLHToRef(ss, ws, Gs, us, cs, ns), cs
      }
      static OrthoLHToRef(ss, ws, Gs, us, ns, cs) {
        const Es = 2 / ss,
          Ks = 2 / ws,
          bs = 2 / (us - Gs),
          os = -(us + Gs) / (us - Gs);
        return ks.FromValuesToRef(Es, 0, 0, 0, 0, Ks, 0, 0, 0, 0, bs, 0, 0, 0, os, 1, ns), cs && ns.multiplyToRef(ls, ns), ns._updateIdentityStatus(1 === Es && 1 === Ks && 1 === bs && 0 === os), ns
      }
      static OrthoOffCenterLH(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = new ks;
        return ks.OrthoOffCenterLHToRef(ss, ws, Gs, us, ns, cs, Ks, Es), Ks
      }
      static OrthoOffCenterLHToRef(ss, ws, Gs, us, ns, cs, Es, Ks) {
        const bs = 2 / (ws - ss),
          os = 2 / (us - Gs),
          Zs = 2 / (cs - ns),
          Us = -(cs + ns) / (cs - ns),
          Ps = (ss + ws) / (ss - ws),
          xs = (us + Gs) / (Gs - us);
        return ks.FromValuesToRef(bs, 0, 0, 0, 0, os, 0, 0, 0, 0, Zs, 0, Ps, xs, Us, 1, Es), Ks && Es.multiplyToRef(ls, Es), Es.markAsUpdated(), Es
      }
      static ObliqueOffCenterLHToRef(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
        const Us = -Es * Math.cos(Ks),
          Ps = -Es * Math.sin(Ks);
        return ks.TranslationToRef(0, 0, -bs, Qs.Matrix[1]), ks.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Us, Ps, 1, 0, 0, 0, 0, 1, Qs.Matrix[0]), Qs.Matrix[1].multiplyToRef(Qs.Matrix[0], Qs.Matrix[0]), ks.TranslationToRef(0, 0, bs, Qs.Matrix[1]), Qs.Matrix[0].multiplyToRef(Qs.Matrix[1], Qs.Matrix[0]), ks.OrthoOffCenterLHToRef(ss, ws, Gs, us, ns, cs, os, Zs), Qs.Matrix[0].multiplyToRef(os, os), os
      }
      static OrthoOffCenterRH(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = new ks;
        return ks.OrthoOffCenterRHToRef(ss, ws, Gs, us, ns, cs, Ks, Es), Ks
      }
      static OrthoOffCenterRHToRef(ss, ws, Gs, us, ns, cs, Es, Ks) {
        return ks.OrthoOffCenterLHToRef(ss, ws, Gs, us, ns, cs, Es, Ks), Es._m[10] *= -1, Es
      }
      static ObliqueOffCenterRHToRef(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
        const Us = Es * Math.cos(Ks),
          Ps = Es * Math.sin(Ks);
        return ks.TranslationToRef(0, 0, bs, Qs.Matrix[1]), ks.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Us, Ps, 1, 0, 0, 0, 0, 1, Qs.Matrix[0]), Qs.Matrix[1].multiplyToRef(Qs.Matrix[0], Qs.Matrix[0]), ks.TranslationToRef(0, 0, -bs, Qs.Matrix[1]), Qs.Matrix[0].multiplyToRef(Qs.Matrix[1], Qs.Matrix[0]), ks.OrthoOffCenterRHToRef(ss, ws, Gs, us, ns, cs, os, Zs), Qs.Matrix[0].multiplyToRef(os, os), os
      }
      static PerspectiveLH(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Es = new ks,
          Ks = 2 * Gs / ss,
          bs = 2 * Gs / ws,
          os = (us + Gs) / (us - Gs),
          Zs = -2 * us * Gs / (us - Gs),
          Us = Math.tan(cs);
        return ks.FromValuesToRef(Ks, 0, 0, 0, 0, bs, 0, Us, 0, 0, os, 1, 0, 0, Zs, 0, Es), ns && Es.multiplyToRef(ls, Es), Es._updateIdentityStatus(!1), Es
      }
      static PerspectiveFovLH(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Ks = new ks;
        return ks.PerspectiveFovLHToRef(ss, ws, Gs, us, Ks, !0, ns, cs, Es), Ks
      }
      static PerspectiveFovLHToRef(ss, ws, Gs, us, ns) {
        let cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Es = arguments.length > 6 ? arguments[6] : void 0,
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const os = Gs,
          Zs = us,
          Us = 1 / Math.tan(.5 * ss),
          Ps = cs ? Us / ws : Us,
          xs = cs ? Us : Us * ws,
          qs = bs && 0 === os ? -1 : 0 !== Zs ? (Zs + os) / (Zs - os) : 1,
          Qs = bs && 0 === os ? 2 * Zs : 0 !== Zs ? -2 * Zs * os / (Zs - os) : -2 * os,
          Ms = Math.tan(Ks);
        return ks.FromValuesToRef(Ps, 0, 0, 0, 0, xs, 0, Ms, 0, 0, qs, 1, 0, 0, Qs, 0, ns), Es && ns.multiplyToRef(ls, ns), ns._updateIdentityStatus(!1), ns
      }
      static PerspectiveFovReverseLHToRef(ss, ws, Gs, us, ns) {
        let cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Es = arguments.length > 6 ? arguments[6] : void 0,
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const bs = 1 / Math.tan(.5 * ss),
          os = cs ? bs / ws : bs,
          Zs = cs ? bs : bs * ws,
          Us = Math.tan(Ks);
        return ks.FromValuesToRef(os, 0, 0, 0, 0, Zs, 0, Us, 0, 0, -Gs, 1, 0, 0, 1, 0, ns), Es && ns.multiplyToRef(ls, ns), ns._updateIdentityStatus(!1), ns
      }
      static PerspectiveFovRH(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Ks = new ks;
        return ks.PerspectiveFovRHToRef(ss, ws, Gs, us, Ks, !0, ns, cs, Es), Ks
      }
      static PerspectiveFovRHToRef(ss, ws, Gs, us, ns) {
        let cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Es = arguments.length > 6 ? arguments[6] : void 0,
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          bs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const os = Gs,
          Zs = us,
          Us = 1 / Math.tan(.5 * ss),
          Ps = cs ? Us / ws : Us,
          xs = cs ? Us : Us * ws,
          qs = bs && 0 === os ? 1 : 0 !== Zs ? -(Zs + os) / (Zs - os) : -1,
          Qs = bs && 0 === os ? 2 * Zs : 0 !== Zs ? -2 * Zs * os / (Zs - os) : -2 * os,
          Ms = Math.tan(Ks);
        return ks.FromValuesToRef(Ps, 0, 0, 0, 0, xs, 0, Ms, 0, 0, qs, -1, 0, 0, Qs, 0, ns), Es && ns.multiplyToRef(ls, ns), ns._updateIdentityStatus(!1), ns
      }
      static PerspectiveFovReverseRHToRef(ss, ws, Gs, us, ns) {
        let cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Es = arguments.length > 6 ? arguments[6] : void 0,
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const bs = 1 / Math.tan(.5 * ss),
          os = cs ? bs / ws : bs,
          Zs = cs ? bs : bs * ws,
          Us = Math.tan(Ks);
        return ks.FromValuesToRef(os, 0, 0, 0, 0, Zs, 0, Us, 0, 0, -Gs, -1, 0, 0, -1, 0, ns), Es && ns.multiplyToRef(ls, ns), ns._updateIdentityStatus(!1), ns
      }
      static GetFinalMatrix(ss, ws, Gs, us, ns, cs) {
        const Es = ss.width,
          Ks = ss.height,
          bs = ss.x,
          os = ss.y,
          Zs = ks.FromValues(Es / 2, 0, 0, 0, 0, -Ks / 2, 0, 0, 0, 0, cs - ns, 0, bs + Es / 2, Ks / 2 + os, ns, 1),
          Us = new ks;
        return ws.multiplyToRef(Gs, Us), Us.multiplyToRef(us, Us), Us.multiplyToRef(Zs, Us)
      }
      static GetAsMatrix2x2(ss) {
        const ws = ss.m,
          Gs = [ws[0], ws[1], ws[4], ws[5]];
        return cs.e.MatrixUse64Bits ? Gs : new Float32Array(Gs)
      }
      static GetAsMatrix3x3(ss) {
        const ws = ss.m,
          Gs = [ws[0], ws[1], ws[2], ws[4], ws[5], ws[6], ws[8], ws[9], ws[10]];
        return cs.e.MatrixUse64Bits ? Gs : new Float32Array(Gs)
      }
      static Transpose(ss) {
        const ws = new ks;
        return ks.TransposeToRef(ss, ws), ws
      }
      static TransposeToRef(ss, ws) {
        const Gs = ss.m,
          us = Gs[0],
          ns = Gs[4],
          cs = Gs[8],
          Es = Gs[12],
          Ks = Gs[1],
          bs = Gs[5],
          os = Gs[9],
          Zs = Gs[13],
          Us = Gs[2],
          Ps = Gs[6],
          xs = Gs[10],
          qs = Gs[14],
          ks = Gs[3],
          Qs = Gs[7],
          Ms = Gs[11],
          ls = Gs[15],
          Cs = ws._m;
        return Cs[0] = us, Cs[1] = ns, Cs[2] = cs, Cs[3] = Es, Cs[4] = Ks, Cs[5] = bs, Cs[6] = os, Cs[7] = Zs, Cs[8] = Us, Cs[9] = Ps, Cs[10] = xs, Cs[11] = qs, Cs[12] = ks, Cs[13] = Qs, Cs[14] = Ms, Cs[15] = ls, ws.markAsUpdated(), ws._updateIdentityStatus(ss._isIdentity, ss._isIdentityDirty), ws
      }
      static Reflection(ss) {
        const ws = new ks;
        return ks.ReflectionToRef(ss, ws), ws
      }
      static ReflectionToRef(ss, ws) {
        ss.normalize();
        const Gs = ss.normal.x,
          us = ss.normal.y,
          ns = ss.normal.z,
          cs = -2 * Gs,
          Es = -2 * us,
          Ks = -2 * ns;
        return ks.FromValuesToRef(cs * Gs + 1, Es * Gs, Ks * Gs, 0, cs * us, Es * us + 1, Ks * us, 0, cs * ns, Es * ns, Ks * ns + 1, 0, cs * ss.d, Es * ss.d, Ks * ss.d, 1, ws), ws
      }
      static FromXYZAxesToRef(ss, ws, Gs, us) {
        return ks.FromValuesToRef(ss._x, ss._y, ss._z, 0, ws._x, ws._y, ws._z, 0, Gs._x, Gs._y, Gs._z, 0, 0, 0, 0, 1, us), us
      }
      static FromQuaternionToRef(ss, ws) {
        const Gs = ss._x * ss._x,
          us = ss._y * ss._y,
          ns = ss._z * ss._z,
          cs = ss._x * ss._y,
          Es = ss._z * ss._w,
          Ks = ss._z * ss._x,
          bs = ss._y * ss._w,
          os = ss._y * ss._z,
          Zs = ss._x * ss._w;
        return ws._m[0] = 1 - 2 * (us + ns), ws._m[1] = 2 * (cs + Es), ws._m[2] = 2 * (Ks - bs), ws._m[3] = 0, ws._m[4] = 2 * (cs - Es), ws._m[5] = 1 - 2 * (ns + Gs), ws._m[6] = 2 * (os + Zs), ws._m[7] = 0, ws._m[8] = 2 * (Ks + bs), ws._m[9] = 2 * (os - Zs), ws._m[10] = 1 - 2 * (us + Gs), ws._m[11] = 0, ws._m[12] = 0, ws._m[13] = 0, ws._m[14] = 0, ws._m[15] = 1, ws.markAsUpdated(), ws
      }
    }
    ks._IdentityReadOnly = ks.Identity();
    class Qs {}
    Qs.AP = (0, ns.f)(11, Ps.Zero), Qs.Matrix = (0, ns.f)(2, ks.Identity), Qs.Quaternion = (0, ns.f)(3, qs.Zero);
    class Ms {}
    Ms.Vector2 = (0, ns.f)(3, Us.Zero), Ms.AP = (0, ns.f)(13, Ps.Zero), Ms.Vector4 = (0, ns.f)(3, xs.Zero), Ms.Quaternion = (0, ns.f)(3, qs.Zero), Ms.Matrix = (0, ns.f)(8, ks.Identity);
    const ls = ks.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let Cs = !1;

    function ms() {
      Cs || (Cs = !0, Object.defineProperties(Us.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ps.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(xs.prototype, {
        dimension: {
          value: [4]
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
      }), Object.defineProperties(ks.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, os.c)("BABYLON.Vector2", Us), (0, os.c)("BABYLON.Vector3", Ps), (0, os.c)("BABYLON.Vector4", xs), (0, os.c)("BABYLON.Matrix", ks))
    }
  },
  41119: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    const us = "undefined" !== typeof WeakRef;
    class ns {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, ws, Gs, us)
      }
      initialize(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = ws, this.target = Gs, this.currentTarget = us, this
      }
    }
    class cs {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = ws, this.scope = Gs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class Es {
      static FromPromise(ss, ws) {
        const Gs = new Es;
        return ss.then((ss => {
          Gs.notifyObservers(ss)
        })).catch((ss => {
          if (!ws) throw ss;
          ws.notifyObservers(ss)
        })), Gs
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = ws, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new ns(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let ws = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const ns = new cs(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        ns.unregisterOnNextCall = Gs, ws ? this._observers.unshift(ns) : this._observers.push(ns), this._onObserverAdded && this._onObserverAdded(ns), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(ns, this._lastNotifiedValue);
        const Es = us ? new WeakRef(this) : {
          deref: () => this
        };
        return ns._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const ws = Es.deref();
          ws && (ss ? ws.remove(ns) : ws._remove(ns))
        }, ns
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, ws) {
        for (let Gs = 0; Gs < this._observers.length; Gs++) {
          const us = this._observers[Gs];
          if (!us._willBeUnregistered && (us.callback === ss && (!ws || ws === us.scope))) return this._deferUnregister(us), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const Gs = this._observers.indexOf(ss);
        return -1 !== Gs && (ws && this._numObserversMarkedAsDeleted--, this._observers.splice(Gs, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const cs = this._eventState;
        cs.mask = ws, cs.target = Gs, cs.currentTarget = us, cs.skipNextObservers = !1, cs.lastReturnValue = ss, cs.userInfo = ns;
        for (const Es of this._observers)
          if (!Es._willBeUnregistered && (Es.mask & ws && (Es.unregisterOnNextCall && this._deferUnregister(Es), Es.scope ? cs.lastReturnValue = Es.callback.apply(Es.scope, [ss, cs]) : cs.lastReturnValue = Es.callback(ss, cs)), cs.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ws), ss._willBeUnregistered) return;
        const us = this._eventState;
        us.mask = Gs, us.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(ws, us)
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
        const ss = new Es;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const ws of this._observers)
          if (ws.mask & ss || ws.mask === ss) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);