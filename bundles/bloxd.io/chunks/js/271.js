export const id = 271;
export const ids = [271];
export const modules = {
  39074: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39081);
    class ws {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    ws.Instances = [], ws.OnEnginesDisposedObservable = new Ts.e, ws._LastCreatedScene = null, ws.UseFallbackTexture = !0, ws.FallbackTexture = ""
  },
  39066: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    class Ts {
      static SetMatrixPrecision(ss) {
        if (Ts.MatrixTrackPrecisionChange = !1, ss && !Ts.MatrixUse64Bits && Ts.MatrixTrackedMatrices)
          for (let Qs = 0; Qs < Ts.MatrixTrackedMatrices.length; ++Qs) {
            const ss = Ts.MatrixTrackedMatrices[Qs],
              fs = ss._m;
            ss._m = new Array(16);
            for (let Qs = 0; Qs < 16; ++Qs) ss._m[Qs] = fs[Qs]
          }
        Ts.MatrixUse64Bits = ss, Ts.MatrixCurrentType = Ts.MatrixUse64Bits ? Array : Float32Array, Ts.MatrixTrackedMatrices = null
      }
    }
    Ts.MatrixUse64Bits = !1, Ts.MatrixTrackPrecisionChange = !0, Ts.MatrixCurrentType = Float32Array, Ts.MatrixTrackedMatrices = []
  },
  39093: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      g: () => vs,
      j: () => Fs,
      m: () => Ts,
      o: () => Ds,
      r: () => Ks
    });
    class Ts {}

    function ws(ss) {
      ss.updateFlag = Ts._UpdateFlagSeed++
    }

    function Ds(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const ws = ss.aDs(),
        Ds = Qs.aDs(),
        Ks = ws[0],
        ls = ws[1],
        Fs = ws[2],
        vs = ws[3],
        Us = ws[4],
        Hs = ws[5],
        as = ws[6],
        Bs = ws[7],
        Os = ws[8],
        As = ws[9],
        Ms = ws[10],
        ys = ws[11],
        es = ws[12],
        ns = ws[13],
        Ns = ws[14],
        cs = ws[15],
        Gs = Ds[0],
        Cs = Ds[1],
        ks = Ds[2],
        hs = Ds[3],
        Zs = Ds[4],
        Ls = Ds[5],
        ds = Ds[6],
        ts = Ds[7],
        rs = Ds[8],
        us = Ds[9],
        Is = Ds[10],
        ps = Ds[11],
        xs = Ds[12],
        qs = Ds[13],
        ms = Ds[14],
        is = Ds[15];
      fs[Ts] = Ks * Gs + ls * Zs + Fs * rs + vs * xs, fs[Ts + 1] = Ks * Cs + ls * Ls + Fs * us + vs * qs, fs[Ts + 2] = Ks * ks + ls * ds + Fs * Is + vs * ms, fs[Ts + 3] = Ks * hs + ls * ts + Fs * ps + vs * is, fs[Ts + 4] = Us * Gs + Hs * Zs + as * rs + Bs * xs, fs[Ts + 5] = Us * Cs + Hs * Ls + as * us + Bs * qs, fs[Ts + 6] = Us * ks + Hs * ds + as * Is + Bs * ms, fs[Ts + 7] = Us * hs + Hs * ts + as * ps + Bs * is, fs[Ts + 8] = Os * Gs + As * Zs + Ms * rs + ys * xs, fs[Ts + 9] = Os * Cs + As * Ls + Ms * us + ys * qs, fs[Ts + 10] = Os * ks + As * ds + Ms * Is + ys * ms, fs[Ts + 11] = Os * hs + As * ts + Ms * ps + ys * is, fs[Ts + 12] = es * Gs + ns * Zs + Ns * rs + cs * xs, fs[Ts + 13] = es * Cs + ns * Ls + Ns * us + cs * qs, fs[Ts + 14] = es * ks + ns * ds + Ns * Is + cs * ms, fs[Ts + 15] = es * hs + ns * ts + Ns * ps + cs * is
    }

    function Ks(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Ds(ss, Qs, fs.aDs(), Ts), ws(fs)
    }

    function ls(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Ts = ss.aDs();
      Qs[fs] = Ts[0], Qs[fs + 1] = Ts[1], Qs[fs + 2] = Ts[2], Qs[fs + 3] = Ts[3], Qs[fs + 4] = Ts[4], Qs[fs + 5] = Ts[5], Qs[fs + 6] = Ts[6], Qs[fs + 7] = Ts[7], Qs[fs + 8] = Ts[8], Qs[fs + 9] = Ts[9], Qs[fs + 10] = Ts[10], Qs[fs + 11] = Ts[11], Qs[fs + 12] = Ts[12], Qs[fs + 13] = Ts[13], Qs[fs + 14] = Ts[14], Qs[fs + 15] = Ts[15]
    }

    function Fs(ss, Qs) {
      const fs = vs(ss, Qs.aDs());
      return fs && ws(Qs), fs
    }

    function vs(ss, Qs) {
      const fs = ss.aDs(),
        Ts = fs[0],
        ws = fs[1],
        Ds = fs[2],
        Ks = fs[3],
        ls = fs[4],
        Fs = fs[5],
        vs = fs[6],
        Us = fs[7],
        Hs = fs[8],
        as = fs[9],
        Bs = fs[10],
        Os = fs[11],
        As = fs[12],
        Ms = fs[13],
        ys = fs[14],
        es = fs[15],
        ns = Bs * es - ys * Os,
        Ns = as * es - Ms * Os,
        cs = as * ys - Ms * Bs,
        Gs = Hs * es - As * Os,
        Cs = Hs * ys - Bs * As,
        ks = Hs * Ms - As * as,
        hs = +(Fs * ns - vs * Ns + Us * cs),
        Zs = -(ls * ns - vs * Gs + Us * Cs),
        Ls = +(ls * Ns - Fs * Gs + Us * ks),
        ds = -(ls * cs - Fs * Cs + vs * ks),
        ts = Ts * hs + ws * Zs + Ds * Ls + Ks * ds;
      if (0 === ts) return !1;
      const rs = 1 / ts,
        us = vs * es - ys * Us,
        Is = Fs * es - Ms * Us,
        ps = Fs * ys - Ms * vs,
        xs = ls * es - As * Us,
        qs = ls * ys - As * vs,
        ms = ls * Ms - As * Fs,
        is = vs * Os - Bs * Us,
        Vs = Fs * Os - as * Us,
        Es = Fs * Bs - as * vs,
        zs = ls * Os - Hs * Us,
        Ys = ls * Bs - Hs * vs,
        gs = ls * as - Hs * Fs,
        bs = -(ws * ns - Ds * Ns + Ks * cs),
        Ws = +(Ts * ns - Ds * Gs + Ks * Cs),
        Xs = -(Ts * Ns - ws * Gs + Ks * ks),
        Rs = +(Ts * cs - ws * Cs + Ds * ks),
        Ps = +(ws * us - Ds * Is + Ks * ps),
        os = -(Ts * us - Ds * xs + Ks * qs),
        Ss = +(Ts * Is - ws * xs + Ks * ms),
        sQ = -(Ts * ps - ws * qs + Ds * ms),
        QQ = -(ws * is - Ds * Vs + Ks * Es),
        fQ = +(Ts * is - Ds * zs + Ks * Ys),
        TQ = -(Ts * Vs - ws * zs + Ks * gs),
        wQ = +(Ts * Es - ws * Ys + Ds * gs);
      return Qs[0] = hs * rs, Qs[1] = bs * rs, Qs[2] = Ps * rs, Qs[3] = QQ * rs, Qs[4] = Zs * rs, Qs[5] = Ws * rs, Qs[6] = os * rs, Qs[7] = fQ * rs, Qs[8] = Ls * rs, Qs[9] = Xs * rs, Qs[10] = Ss * rs, Qs[11] = TQ * rs, Qs[12] = ds * rs, Qs[13] = Rs * rs, Qs[14] = sQ * rs, Qs[15] = wQ * rs, !0
    }
    Ts._UpdateFlagSeed = 0
  },
  39049: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => As,
      d: () => Os,
      g: () => Ns,
      i: () => ys,
      k: () => Hs,
      m: () => as,
      n: () => Bs
    });
    var Ts = fs(39054),
      ws = fs(39060),
      Ds = fs(39066),
      Ks = fs(39074),
      ls = fs(39085),
      Fs = fs(39093),
      vs = fs(39095);
    const Us = ss => parseInt(ss.toString().replace(/\W/g, ""));
    class Hs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = ss, this.y = Qs
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let ss = Us(this.x);
        return ss = 397 * ss ^ Us(this.y), ss
      }
      toArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Qs] = this.x, ss[Qs + 1] = this.y, this
      }
      sH(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Hs.FromArrayToRef(ss, Qs, this), this
      }
      aDs() {
        return [this.x, this.y]
      }
      RJ(ss) {
        return this.x = ss.x, this.y = ss.y, this
      }
      WQs(ss, Qs) {
        return this.x = ss, this.y = Qs, this
      }
      set(ss, Qs) {
        return this.WQs(ss, Qs)
      }
      yQs(ss) {
        return this.WQs(ss, ss)
      }
      add(ss) {
        return new Hs(this.x + ss.x, this.y + ss.y)
      }
      addToRef(ss, Qs) {
        return Qs.x = this.x + ss.x, Qs.y = this.y + ss.y, Qs
      }
      addInPlace(ss) {
        return this.x += ss.x, this.y += ss.y, this
      }
      addInPlaceFromFloats(ss, Qs) {
        return this.x += ss, this.y += Qs, this
      }
      addVector3(ss) {
        return new Hs(this.x + ss.x, this.y + ss.y)
      }
      subtract(ss) {
        return new Hs(this.x - ss.x, this.y - ss.y)
      }
      subtractToRef(ss, Qs) {
        return Qs.x = this.x - ss.x, Qs.y = this.y - ss.y, Qs
      }
      MFs(ss) {
        return this.x -= ss.x, this.y -= ss.y, this
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this
      }
      multiply(ss) {
        return new Hs(this.x * ss.x, this.y * ss.y)
      }
      multiplyToRef(ss, Qs) {
        return Qs.x = this.x * ss.x, Qs.y = this.y * ss.y, Qs
      }
      multiplyByFloats(ss, Qs) {
        return new Hs(this.x * ss, this.y * Qs)
      }
      divide(ss) {
        return new Hs(this.x / ss.x, this.y / ss.y)
      }
      divideToRef(ss, Qs) {
        return Qs.x = this.x / ss.x, Qs.y = this.y / ss.y, Qs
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
      minimizeInPlaceFromFloats(ss, Qs) {
        return this.x = Math.min(ss, this.x), this.y = Math.min(Qs, this.y), this
      }
      maximizeInPlaceFromFloats(ss, Qs) {
        return this.x = Math.max(ss, this.x), this.y = Math.max(Qs, this.y), this
      }
      subtractFromFloats(ss, Qs) {
        return new Hs(this.x - ss, this.y - Qs)
      }
      subtractFromFloatsToRef(ss, Qs, fs) {
        return fs.x = this.x - ss, fs.y = this.y - Qs, fs
      }
      GA() {
        return new Hs(-this.x, -this.y)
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
        return new Hs(this.x * ss, this.y * ss)
      }
      scaleToRef(ss, Qs) {
        return Qs.x = this.x * ss, Qs.y = this.y * ss, Qs
      }
      scaleAndAddToRef(ss, Qs) {
        return Qs.x += this.x * ss, Qs.y += this.y * ss, Qs
      }
      equals(ss) {
        return ss && this.x === ss.x && this.y === ss.y
      }
      equalsWithEpsilon(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.e;
        return ss && (0, ls.WithinEpsilon)(this.x, ss.x, Qs) && (0, ls.WithinEpsilon)(this.y, ss.y, Qs)
      }
      Dvs(ss, Qs) {
        return this.x === ss && this.y === Qs
      }
      floor() {
        return new Hs(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this.x), ss.y = Math.floor(this.y), ss
      }
      fract() {
        return new Hs(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(ss) {
        return ss.x = this.x - Math.floor(this.x), ss.y = this.y - Math.floor(this.y), ss
      }
      rotate(ss) {
        return this.rotateToRef(ss, new Hs)
      }
      rotateToRef(ss, Qs) {
        const fs = Math.cos(ss),
          Ts = Math.sin(ss);
        return Qs.x = fs * this.x - Ts * this.y, Qs.y = Ts * this.x + fs * this.y, Qs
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
        const ss = new Hs;
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const Qs = this.length();
        return 0 === Qs || 1 === Qs ? (ss.x = this.x, ss.y = this.y, ss) : this.scaleToRef(1 / Qs, ss)
      }
      clone() {
        return new Hs(this.x, this.y)
      }
      dot(ss) {
        return this.x * ss.x + this.y * ss.y
      }
      static Zero() {
        return new Hs(0, 0)
      }
      static One() {
        return new Hs(1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Hs((0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).WQs((0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs))
      }
      static get ZeroReadOnly() {
        return Hs._ZeroReadOnly
      }
      static FromArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Hs(ss[Qs], ss[Qs + 1])
      }
      static FromArrayToRef(ss, Qs, fs) {
        return fs.x = ss[Qs], fs.y = ss[Qs + 1], fs
      }
      static FromFloatsToRef(ss, Qs, fs) {
        return fs.WQs(ss, Qs), fs
      }
      static CatmullRom(ss, Qs, fs, Ts, ws) {
        const Ds = ws * ws,
          Ks = ws * Ds,
          ls = .5 * (2 * Qs.x + (-ss.x + fs.x) * ws + (2 * ss.x - 5 * Qs.x + 4 * fs.x - Ts.x) * Ds + (-ss.x + 3 * Qs.x - 3 * fs.x + Ts.x) * Ks),
          Fs = .5 * (2 * Qs.y + (-ss.y + fs.y) * ws + (2 * ss.y - 5 * Qs.y + 4 * fs.y - Ts.y) * Ds + (-ss.y + 3 * Qs.y - 3 * fs.y + Ts.y) * Ks);
        return new Hs(ls, Fs)
      }
      static ClampToRef(ss, Qs, fs, Ts) {
        return Ts.x = (0, ls.Clamp)(ss.x, Qs.x, fs.x), Ts.y = (0, ls.Clamp)(ss.y, Qs.y, fs.y), Ts
      }
      static Clamp(ss, Qs, fs) {
        const Ts = (0, ls.Clamp)(ss.x, Qs.x, fs.x),
          ws = (0, ls.Clamp)(ss.y, Qs.y, fs.y);
        return new Hs(Ts, ws)
      }
      static Hermite(ss, Qs, fs, Ts, ws) {
        const Ds = ws * ws,
          Ks = ws * Ds,
          ls = 2 * Ks - 3 * Ds + 1,
          Fs = -2 * Ks + 3 * Ds,
          vs = Ks - 2 * Ds + ws,
          Us = Ks - Ds,
          as = ss.x * ls + fs.x * Fs + Qs.x * vs + Ts.x * Us,
          Bs = ss.y * ls + fs.y * Fs + Qs.y * vs + Ts.y * Us;
        return new Hs(as, Bs)
      }
      static Hermite1stDerivative(ss, Qs, fs, Ts, ws) {
        return this.Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, new Hs)
      }
      static Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = ws * ws;
        return Ds.x = 6 * (Ks - ws) * ss.x + (3 * Ks - 4 * ws + 1) * Qs.x + 6 * (-Ks + ws) * fs.x + (3 * Ks - 2 * ws) * Ts.x, Ds.y = 6 * (Ks - ws) * ss.y + (3 * Ks - 4 * ws + 1) * Qs.y + 6 * (-Ks + ws) * fs.y + (3 * Ks - 2 * ws) * Ts.y, Ds
      }
      static Lerp(ss, Qs, fs) {
        return Hs.LerpToRef(ss, Qs, fs, new Hs)
      }
      static LerpToRef(ss, Qs, fs, Ts) {
        return Ts.x = ss.x + (Qs.x - ss.x) * fs, Ts.y = ss.y + (Qs.y - ss.y) * fs, Ts
      }
      static Dot(ss, Qs) {
        return ss.x * Qs.x + ss.y * Qs.y
      }
      static Normalize(ss) {
        return Hs.NormalizeToRef(ss, new Hs)
      }
      static NormalizeToRef(ss, Qs) {
        return ss.normalizeToRef(Qs), Qs
      }
      static Minimize(ss, Qs) {
        const fs = ss.x < Qs.x ? ss.x : Qs.x,
          Ts = ss.y < Qs.y ? ss.y : Qs.y;
        return new Hs(fs, Ts)
      }
      static Maximize(ss, Qs) {
        const fs = ss.x > Qs.x ? ss.x : Qs.x,
          Ts = ss.y > Qs.y ? ss.y : Qs.y;
        return new Hs(fs, Ts)
      }
      static Transform(ss, Qs) {
        return Hs.TransformToRef(ss, Qs, new Hs)
      }
      static TransformToRef(ss, Qs, fs) {
        const Ts = Qs.m,
          ws = ss.x * Ts[0] + ss.y * Ts[4] + Ts[12],
          Ds = ss.x * Ts[1] + ss.y * Ts[5] + Ts[13];
        return fs.x = ws, fs.y = Ds, fs
      }
      static PointInTriangle(ss, Qs, fs, Ts) {
        const ws = .5 * (-fs.y * Ts.x + Qs.y * (-fs.x + Ts.x) + Qs.x * (fs.y - Ts.y) + fs.x * Ts.y),
          Ds = ws < 0 ? -1 : 1,
          Ks = (Qs.y * Ts.x - Qs.x * Ts.y + (Ts.y - Qs.y) * ss.x + (Qs.x - Ts.x) * ss.y) * Ds,
          ls = (Qs.x * fs.y - Qs.y * fs.x + (Qs.y - fs.y) * ss.x + (fs.x - Qs.x) * ss.y) * Ds;
        return Ks > 0 && ls > 0 && Ks + ls < 2 * ws * Ds
      }
      static Distance(ss, Qs) {
        return Math.sqrt(Hs.DistanceSquared(ss, Qs))
      }
      static DistanceSquared(ss, Qs) {
        const fs = ss.x - Qs.x,
          Ts = ss.y - Qs.y;
        return fs * fs + Ts * Ts
      }
      static Center(ss, Qs) {
        return Hs.CenterToRef(ss, Qs, new Hs)
      }
      static CenterToRef(ss, Qs, fs) {
        return fs.WQs((ss.x + Qs.x) / 2, (ss.y + Qs.y) / 2)
      }
      static DistanceOfPointFromSegment(ss, Qs, fs) {
        const Ts = Hs.DistanceSquared(Qs, fs);
        if (0 === Ts) return Hs.Distance(ss, Qs);
        const ws = fs.subtract(Qs),
          Ds = Math.max(0, Math.min(1, Hs.Dot(ss.subtract(Qs), ws) / Ts)),
          Ks = Qs.add(ws.multiplyByFloats(Ds, Ds));
        return Hs.Distance(ss, Ks)
      }
    }
    Hs._V8PerformanceHack = new Hs(.5, .5), Hs._ZeroReadOnly = Hs.Zero();
    class as {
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
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = ss, this._y = Qs, this._z = fs
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "rO"
      }
      getHashCode() {
        let ss = Us(this._x);
        return ss = 397 * ss ^ Us(this._y), ss = 397 * ss ^ Us(this._z), ss
      }
      aDs() {
        return [this._x, this._y, this._z]
      }
      toArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Qs] = this._x, ss[Qs + 1] = this._y, ss[Qs + 2] = this._z, this
      }
      sH(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return as.FromArrayToRef(ss, Qs, this), this
      }
      toQuaternion() {
        return Os.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(ss, Qs, fs) {
        return this._x += ss, this._y += Qs, this._z += fs, this._isDirty = !0, this
      }
      add(ss) {
        return new as(this._x + ss._x, this._y + ss._y, this._z + ss._z)
      }
      addToRef(ss, Qs) {
        return Qs._x = this._x + ss._x, Qs._y = this._y + ss._y, Qs._z = this._z + ss._z, Qs._isDirty = !0, Qs
      }
      MFs(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._isDirty = !0, this
      }
      subtract(ss) {
        return new as(this._x - ss._x, this._y - ss._y, this._z - ss._z)
      }
      subtractToRef(ss, Qs) {
        return this.subtractFromFloatsToRef(ss._x, ss._y, ss._z, Qs)
      }
      subtractFromFloats(ss, Qs, fs) {
        return new as(this._x - ss, this._y - Qs, this._z - fs)
      }
      subtractFromFloatsToRef(ss, Qs, fs, Ts) {
        return Ts._x = this._x - ss, Ts._y = this._y - Qs, Ts._z = this._z - fs, Ts._isDirty = !0, Ts
      }
      GA() {
        return new as(-this._x, -this._y, -this._z)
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
        return new as(this._x * ss, this._y * ss, this._z * ss)
      }
      scaleToRef(ss, Qs) {
        return Qs._x = this._x * ss, Qs._y = this._y * ss, Qs._z = this._z * ss, Qs._isDirty = !0, Qs
      }
      getNormalToRef(ss) {
        const Qs = this.length();
        let fs = Math.acos(this._y / Qs);
        const Ts = Math.atan2(this._z, this._x);
        fs > Math.PI / 2 ? fs -= Math.PI / 2 : fs += Math.PI / 2;
        const ws = Qs * Math.sin(fs) * Math.cos(Ts),
          Ds = Qs * Math.cos(fs),
          Ks = Qs * Math.sin(fs) * Math.sin(Ts);
        return ss.set(ws, Ds, Ks), ss
      }
      applyRotationQuaternionToRef(ss, Qs) {
        const fs = this._x,
          Ts = this._y,
          ws = this._z,
          Ds = ss._x,
          Ks = ss._y,
          ls = ss._z,
          Fs = ss._w,
          vs = 2 * (Ks * ws - ls * Ts),
          Us = 2 * (ls * fs - Ds * ws),
          Hs = 2 * (Ds * Ts - Ks * fs);
        return Qs._x = fs + Fs * vs + Ks * Hs - ls * Us, Qs._y = Ts + Fs * Us + ls * vs - Ds * Hs, Qs._z = ws + Fs * Hs + Ds * Us - Ks * vs, Qs._isDirty = !0, Qs
      }
      applyRotationQuaternionInPlace(ss) {
        return this.applyRotationQuaternionToRef(ss, this)
      }
      applyRotationQuaternion(ss) {
        return this.applyRotationQuaternionToRef(ss, new as)
      }
      scaleAndAddToRef(ss, Qs) {
        return Qs._x += this._x * ss, Qs._y += this._y * ss, Qs._z += this._z * ss, Qs._isDirty = !0, Qs
      }
      projectOnPlane(ss, Qs) {
        return this.projectOnPlaneToRef(ss, Qs, new as)
      }
      projectOnPlaneToRef(ss, Qs, fs) {
        const Ts = ss.normal,
          ws = ss.d,
          Ds = Ms.rO[0];
        this.subtractToRef(Qs, Ds), Ds.normalize();
        const Ks = as.Dot(Ds, Ts);
        if (Math.abs(Ks) < 1e-10) fs.yQs(1 / 0);
        else {
          const ss = -(as.Dot(Qs, Ts) + ws) / Ks,
            ls = Ds.scaleInPlace(ss);
          Qs.addToRef(ls, fs)
        }
        return fs
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z
      }
      equalsWithEpsilon(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.e;
        return ss && (0, ls.WithinEpsilon)(this._x, ss._x, Qs) && (0, ls.WithinEpsilon)(this._y, ss._y, Qs) && (0, ls.WithinEpsilon)(this._z, ss._z, Qs)
      }
      Dvs(ss, Qs, fs) {
        return this._x === ss && this._y === Qs && this._z === fs
      }
      multiplyInPlace(ss) {
        return this._x *= ss._x, this._y *= ss._y, this._z *= ss._z, this._isDirty = !0, this
      }
      multiply(ss) {
        return this.multiplyByFloats(ss._x, ss._y, ss._z)
      }
      multiplyToRef(ss, Qs) {
        return Qs._x = this._x * ss._x, Qs._y = this._y * ss._y, Qs._z = this._z * ss._z, Qs._isDirty = !0, Qs
      }
      multiplyByFloats(ss, Qs, fs) {
        return new as(this._x * ss, this._y * Qs, this._z * fs)
      }
      divide(ss) {
        return new as(this._x / ss._x, this._y / ss._y, this._z / ss._z)
      }
      divideToRef(ss, Qs) {
        return Qs._x = this._x / ss._x, Qs._y = this._y / ss._y, Qs._z = this._z / ss._z, Qs._isDirty = !0, Qs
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
      minimizeInPlaceFromFloats(ss, Qs, fs) {
        return ss < this._x && (this.x = ss), Qs < this._y && (this.y = Qs), fs < this._z && (this.z = fs), this
      }
      maximizeInPlaceFromFloats(ss, Qs, fs) {
        return ss > this._x && (this.x = ss), Qs > this._y && (this.y = Qs), fs > this._z && (this.z = fs), this
      }
      isNonUniformWithinEpsilon(ss) {
        const Qs = Math.abs(this._x),
          fs = Math.abs(this._y);
        if (!(0, ls.WithinEpsilon)(Qs, fs, ss)) return !0;
        const Ts = Math.abs(this._z);
        return !(0, ls.WithinEpsilon)(Qs, Ts, ss) || !(0, ls.WithinEpsilon)(fs, Ts, ss)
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
        return new as(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(ss) {
        return ss._x = this._x - Math.floor(this._x), ss._y = this._y - Math.floor(this._y), ss._z = this._z - Math.floor(this._z), ss._isDirty = !0, ss
      }
      fract() {
        return new as(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
        const Qs = Ms.rO[0].RJ(this);
        return this.x = Qs[ss[0]], this.y = Qs[ss[1]], this.z = Qs[ss[2]], this
      }
      rotateByQuaternionToRef(ss, Qs) {
        return ss.toRotationMatrix(Ms.Matrix[0]), as.TransformCoordinatesToRef(this, Ms.Matrix[0], Qs), Qs
      }
      rotateByQuaternionAroundPointToRef(ss, Qs, fs) {
        return this.subtractToRef(Qs, Ms.rO[0]), Ms.rO[0].rotateByQuaternionToRef(ss, Ms.rO[0]), Qs.addToRef(Ms.rO[0], fs), fs
      }
      cross(ss) {
        return as.CrossToRef(this, ss, new as)
      }
      normalizeFromLength(ss) {
        return 0 === ss || 1 === ss ? this : this.scaleInPlace(1 / ss)
      }
      normalizeToNew() {
        return this.normalizeToRef(new as)
      }
      normalizeToRef(ss) {
        const Qs = this.length();
        return 0 === Qs || 1 === Qs ? (ss._x = this._x, ss._y = this._y, ss._z = this._z, ss._isDirty = !0, ss) : this.scaleToRef(1 / Qs, ss)
      }
      clone() {
        return new as(this._x, this._y, this._z)
      }
      RJ(ss) {
        return this.WQs(ss._x, ss._y, ss._z)
      }
      WQs(ss, Qs, fs) {
        return this._x = ss, this._y = Qs, this._z = fs, this._isDirty = !0, this
      }
      set(ss, Qs, fs) {
        return this.WQs(ss, Qs, fs)
      }
      yQs(ss) {
        return this._x = this._y = this._z = ss, this._isDirty = !0, this
      }
      static GetClipFactor(ss, Qs, fs, Ts) {
        const ws = as.Dot(ss, fs);
        return (ws - Ts) / (ws - as.Dot(Qs, fs))
      }
      static GetAngleBetweenVectors(ss, Qs, fs) {
        const Ts = ss.normalizeToRef(Ms.rO[1]),
          ws = Qs.normalizeToRef(Ms.rO[2]);
        let Ds = as.Dot(Ts, ws);
        Ds = (0, ls.Clamp)(Ds, -1, 1);
        const Ks = Math.acos(Ds),
          Fs = Ms.rO[3];
        return as.CrossToRef(Ts, ws, Fs), as.Dot(Fs, fs) > 0 ? isNaN(Ks) ? 0 : Ks : isNaN(Ks) ? -Math.PI : -Math.acos(Ds)
      }
      static GetAngleBetweenVectorsOnPlane(ss, Qs, fs) {
        Ms.rO[0].RJ(ss);
        const Ts = Ms.rO[0];
        Ms.rO[1].RJ(Qs);
        const ws = Ms.rO[1];
        Ms.rO[2].RJ(fs);
        const Ds = Ms.rO[2],
          Ks = Ms.rO[3],
          Fs = Ms.rO[4];
        Ts.normalize(), ws.normalize(), Ds.normalize(), as.CrossToRef(Ds, Ts, Ks), as.CrossToRef(Ks, Ds, Fs);
        const vs = Math.atan2(as.Dot(ws, Ks), as.Dot(ws, Fs));
        return (0, ls.NormalizeRadians)(vs)
      }
      static PitchYawRollToMoveBetweenPointsToRef(ss, Qs, fs) {
        const Ts = ys.rO[0];
        return Qs.subtractToRef(ss, Ts), fs._y = Math.atan2(Ts.x, Ts.z) || 0, fs._x = Math.atan2(Math.sqrt(Ts.x ** 2 + Ts.z ** 2), Ts.y) || 0, fs._z = 0, fs._isDirty = !0, fs
      }
      static PitchYawRollToMoveBetweenPoints(ss, Qs) {
        const fs = as.Zero();
        return as.PitchYawRollToMoveBetweenPointsToRef(ss, Qs, fs)
      }
      static SlerpToRef(ss, Qs, fs, ws) {
        fs = (0, ls.Clamp)(fs, 0, 1);
        const Ds = Ms.rO[0],
          Ks = Ms.rO[1];
        Ds.RJ(ss);
        const Fs = Ds.length();
        Ds.normalizeFromLength(Fs), Ks.RJ(Qs);
        const vs = Ks.length();
        Ks.normalizeFromLength(vs);
        const Us = as.Dot(Ds, Ks);
        let Hs, Bs;
        if (Us < 1 - Ts.e) {
          const ss = Math.acos(Us),
            Qs = 1 / Math.sin(ss);
          Hs = Math.sin((1 - fs) * ss) * Qs, Bs = Math.sin(fs * ss) * Qs
        } else Hs = 1 - fs, Bs = fs;
        return Ds.scaleInPlace(Hs), Ks.scaleInPlace(Bs), ws.RJ(Ds).addInPlace(Ks), ws.scaleInPlace((0, ls.Lerp)(Fs, vs, fs)), ws
      }
      static SmoothToRef(ss, Qs, fs, Ts, ws) {
        return as.SlerpToRef(ss, Qs, 0 === Ts ? 1 : fs / Ts, ws), ws
      }
      static FromArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new as(ss[Qs], ss[Qs + 1], ss[Qs + 2])
      }
      static FromFloatArray(ss, Qs) {
        return as.FromArray(ss, Qs)
      }
      static FromArrayToRef(ss, Qs, fs) {
        return fs._x = ss[Qs], fs._y = ss[Qs + 1], fs._z = ss[Qs + 2], fs._isDirty = !0, fs
      }
      static FromFloatArrayToRef(ss, Qs, fs) {
        return as.FromArrayToRef(ss, Qs, fs)
      }
      static FromFloatsToRef(ss, Qs, fs, Ts) {
        return Ts.WQs(ss, Qs, fs), Ts
      }
      static Zero() {
        return new as(0, 0, 0)
      }
      static One() {
        return new as(1, 1, 1)
      }
      static Up() {
        return new as(0, 1, 0)
      }
      static get UpReadOnly() {
        return as._UpReadOnly
      }
      static get DownReadOnly() {
        return as._DownReadOnly
      }
      static get RightReadOnly() {
        return as._RightReadOnly
      }
      static get LeftReadOnly() {
        return as._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return as._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return as._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return as._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return as._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return as._ZeroReadOnly
      }
      static get OneReadOnly() {
        return as._OneReadOnly
      }
      static Down() {
        return new as(0, -1, 0)
      }
      static Forward() {
        return new as(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new as(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new as(1, 0, 0)
      }
      static Left() {
        return new as(-1, 0, 0)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new as((0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).WQs((0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs))
      }
      static TransformCoordinates(ss, Qs) {
        const fs = as.Zero();
        return as.TransformCoordinatesToRef(ss, Qs, fs), fs
      }
      static TransformCoordinatesToRef(ss, Qs, fs) {
        return as.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, Qs, fs), fs
      }
      static TransformCoordinatesFromFloatsToRef(ss, Qs, fs, Ts, ws) {
        const Ds = Ts.m,
          Ks = ss * Ds[0] + Qs * Ds[4] + fs * Ds[8] + Ds[12],
          ls = ss * Ds[1] + Qs * Ds[5] + fs * Ds[9] + Ds[13],
          Fs = ss * Ds[2] + Qs * Ds[6] + fs * Ds[10] + Ds[14],
          vs = 1 / (ss * Ds[3] + Qs * Ds[7] + fs * Ds[11] + Ds[15]);
        return ws._x = Ks * vs, ws._y = ls * vs, ws._z = Fs * vs, ws._isDirty = !0, ws
      }
      static TransformNormal(ss, Qs) {
        const fs = as.Zero();
        return as.TransformNormalToRef(ss, Qs, fs), fs
      }
      static TransformNormalToRef(ss, Qs, fs) {
        return this.TransformNormalFromFloatsToRef(ss._x, ss._y, ss._z, Qs, fs), fs
      }
      static TransformNormalFromFloatsToRef(ss, Qs, fs, Ts, ws) {
        const Ds = Ts.m;
        return ws._x = ss * Ds[0] + Qs * Ds[4] + fs * Ds[8], ws._y = ss * Ds[1] + Qs * Ds[5] + fs * Ds[9], ws._z = ss * Ds[2] + Qs * Ds[6] + fs * Ds[10], ws._isDirty = !0, ws
      }
      static CatmullRom(ss, Qs, fs, Ts, ws) {
        const Ds = ws * ws,
          Ks = ws * Ds,
          ls = .5 * (2 * Qs._x + (-ss._x + fs._x) * ws + (2 * ss._x - 5 * Qs._x + 4 * fs._x - Ts._x) * Ds + (-ss._x + 3 * Qs._x - 3 * fs._x + Ts._x) * Ks),
          Fs = .5 * (2 * Qs._y + (-ss._y + fs._y) * ws + (2 * ss._y - 5 * Qs._y + 4 * fs._y - Ts._y) * Ds + (-ss._y + 3 * Qs._y - 3 * fs._y + Ts._y) * Ks),
          vs = .5 * (2 * Qs._z + (-ss._z + fs._z) * ws + (2 * ss._z - 5 * Qs._z + 4 * fs._z - Ts._z) * Ds + (-ss._z + 3 * Qs._z - 3 * fs._z + Ts._z) * Ks);
        return new as(ls, Fs, vs)
      }
      static Clamp(ss, Qs, fs) {
        const Ts = new as;
        return as.ClampToRef(ss, Qs, fs, Ts), Ts
      }
      static ClampToRef(ss, Qs, fs, Ts) {
        let ws = ss._x;
        ws = ws > fs._x ? fs._x : ws, ws = ws < Qs._x ? Qs._x : ws;
        let Ds = ss._y;
        Ds = Ds > fs._y ? fs._y : Ds, Ds = Ds < Qs._y ? Qs._y : Ds;
        let Ks = ss._z;
        return Ks = Ks > fs._z ? fs._z : Ks, Ks = Ks < Qs._z ? Qs._z : Ks, Ts.WQs(ws, Ds, Ks), Ts
      }
      static CheckExtends(ss, Qs, fs) {
        Qs.minimizeInPlace(ss), fs.maximizeInPlace(ss)
      }
      static Hermite(ss, Qs, fs, Ts, ws) {
        const Ds = ws * ws,
          Ks = ws * Ds,
          ls = 2 * Ks - 3 * Ds + 1,
          Fs = -2 * Ks + 3 * Ds,
          vs = Ks - 2 * Ds + ws,
          Us = Ks - Ds,
          Hs = ss._x * ls + fs._x * Fs + Qs._x * vs + Ts._x * Us,
          Bs = ss._y * ls + fs._y * Fs + Qs._y * vs + Ts._y * Us,
          Os = ss._z * ls + fs._z * Fs + Qs._z * vs + Ts._z * Us;
        return new as(Hs, Bs, Os)
      }
      static Hermite1stDerivative(ss, Qs, fs, Ts, ws) {
        const Ds = new as;
        return this.Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds), Ds
      }
      static Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = ws * ws;
        return Ds._x = 6 * (Ks - ws) * ss._x + (3 * Ks - 4 * ws + 1) * Qs._x + 6 * (-Ks + ws) * fs._x + (3 * Ks - 2 * ws) * Ts._x, Ds._y = 6 * (Ks - ws) * ss._y + (3 * Ks - 4 * ws + 1) * Qs._y + 6 * (-Ks + ws) * fs._y + (3 * Ks - 2 * ws) * Ts._y, Ds._z = 6 * (Ks - ws) * ss._z + (3 * Ks - 4 * ws + 1) * Qs._z + 6 * (-Ks + ws) * fs._z + (3 * Ks - 2 * ws) * Ts._z, Ds._isDirty = !0, Ds
      }
      static Lerp(ss, Qs, fs) {
        const Ts = new as(0, 0, 0);
        return as.LerpToRef(ss, Qs, fs, Ts), Ts
      }
      static LerpToRef(ss, Qs, fs, Ts) {
        return Ts._x = ss._x + (Qs._x - ss._x) * fs, Ts._y = ss._y + (Qs._y - ss._y) * fs, Ts._z = ss._z + (Qs._z - ss._z) * fs, Ts._isDirty = !0, Ts
      }
      static Dot(ss, Qs) {
        return ss._x * Qs._x + ss._y * Qs._y + ss._z * Qs._z
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z
      }
      static Cross(ss, Qs) {
        const fs = new as;
        return as.CrossToRef(ss, Qs, fs), fs
      }
      static CrossToRef(ss, Qs, fs) {
        const Ts = ss._y * Qs._z - ss._z * Qs._y,
          ws = ss._z * Qs._x - ss._x * Qs._z,
          Ds = ss._x * Qs._y - ss._y * Qs._x;
        return fs.WQs(Ts, ws, Ds), fs
      }
      static Normalize(ss) {
        const Qs = as.Zero();
        return as.NormalizeToRef(ss, Qs), Qs
      }
      static NormalizeToRef(ss, Qs) {
        return ss.normalizeToRef(Qs), Qs
      }
      static Project(ss, Qs, fs, Ts) {
        const ws = new as;
        return as.ProjectToRef(ss, Qs, fs, Ts, ws), ws
      }
      static ProjectToRef(ss, Qs, fs, Ts, ws) {
        const Ds = Ts.width,
          ls = Ts.height,
          Fs = Ts.x,
          vs = Ts.y,
          Us = Ms.Matrix[1],
          Hs = Ks.c.LastCreatedEngine?.isNDCHalfZRange,
          Bs = Hs ? 1 : .5,
          Os = Hs ? 0 : .5;
        As.FromValuesToRef(Ds / 2, 0, 0, 0, 0, -ls / 2, 0, 0, 0, 0, Bs, 0, Fs + Ds / 2, ls / 2 + vs, Os, 1, Us);
        const ys = Ms.Matrix[0];
        return Qs.multiplyToRef(fs, ys), ys.multiplyToRef(Us, ys), as.TransformCoordinatesToRef(ss, ys, ws), ws
      }
      static Reflect(ss, Qs) {
        return this.ReflectToRef(ss, Qs, new as)
      }
      static ReflectToRef(ss, Qs, fs) {
        const Ts = ys.rO[0];
        return Ts.RJ(Qs).scaleInPlace(2 * as.Dot(ss, Qs)), fs.RJ(ss).MFs(Ts)
      }
      static UnprojectFromTransform(ss, Qs, fs, Ts, ws) {
        return this.Unproject(ss, Qs, fs, Ts, ws, As.IdentityReadOnly)
      }
      static Unproject(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = new as;
        return as.UnprojectToRef(ss, Qs, fs, Ts, ws, Ds, Ks), Ks
      }
      static UnprojectToRef(ss, Qs, fs, Ts, ws, Ds, Ks) {
        return as.UnprojectFloatsToRef(ss._x, ss._y, ss._z, Qs, fs, Ts, ws, Ds, Ks), Ks
      }
      static UnprojectFloatsToRef(ss, Qs, fs, Ts, ws, Ds, ls, Fs, vs) {
        const Us = Ms.Matrix[0];
        Ds.multiplyToRef(ls, Us), Us.multiplyToRef(Fs, Us), Us.invert();
        const Hs = Ms.rO[0];
        return Hs.x = ss / Ts * 2 - 1, Hs.y = -(Qs / ws * 2 - 1), Ks.c.LastCreatedEngine?.isNDCHalfZRange ? Hs.z = fs : Hs.z = 2 * fs - 1, as.TransformCoordinatesToRef(Hs, Us, vs), vs
      }
      static Minimize(ss, Qs) {
        const fs = new as;
        return fs.RJ(ss), fs.minimizeInPlace(Qs), fs
      }
      static Maximize(ss, Qs) {
        const fs = new as;
        return fs.RJ(ss), fs.maximizeInPlace(Qs), fs
      }
      static Distance(ss, Qs) {
        return Math.sqrt(as.DistanceSquared(ss, Qs))
      }
      static DistanceSquared(ss, Qs) {
        const fs = ss._x - Qs._x,
          Ts = ss._y - Qs._y,
          ws = ss._z - Qs._z;
        return fs * fs + Ts * Ts + ws * ws
      }
      static ProjectOnTriangleToRef(ss, Qs, fs, ws, Ds) {
        const Ks = Ms.rO[0],
          Fs = Ms.rO[1],
          vs = Ms.rO[2],
          Us = Ms.rO[3],
          Hs = Ms.rO[4];
        fs.subtractToRef(Qs, Ks), ws.subtractToRef(Qs, Fs), ws.subtractToRef(fs, vs);
        const Bs = Ks.length(),
          Os = Fs.length(),
          As = vs.length();
        if (Bs < Ts.e || Os < Ts.e || As < Ts.e) return Ds.RJ(Qs), as.Distance(ss, Qs);
        ss.subtractToRef(Qs, Hs), as.CrossToRef(Ks, Fs, Us);
        const ys = Us.length();
        if (ys < Ts.e) return Ds.RJ(Qs), as.Distance(ss, Qs);
        Us.normalizeFromLength(ys);
        let es = Hs.length();
        if (es < Ts.e) return Ds.RJ(Qs), 0;
        Hs.normalizeFromLength(es);
        const ns = as.Dot(Us, Hs),
          Ns = Ms.rO[5],
          cs = Ms.rO[6];
        Ns.RJ(Us).scaleInPlace(-es * ns), cs.RJ(ss).addInPlace(Ns);
        const Gs = Ms.rO[4],
          Cs = Ms.rO[5],
          ks = Ms.rO[7],
          hs = Ms.rO[8];
        Gs.RJ(Ks).scaleInPlace(1 / Bs), hs.RJ(Fs).scaleInPlace(1 / Os), Gs.addInPlace(hs).scaleInPlace(-1), Cs.RJ(Ks).scaleInPlace(-1 / Bs), hs.RJ(vs).scaleInPlace(1 / As), Cs.addInPlace(hs).scaleInPlace(-1), ks.RJ(vs).scaleInPlace(-1 / As), hs.RJ(Fs).scaleInPlace(-1 / Os), ks.addInPlace(hs).scaleInPlace(-1);
        const Zs = Ms.rO[9];
        let Ls;
        Zs.RJ(cs).MFs(Qs), as.CrossToRef(Gs, Zs, hs), Ls = as.Dot(hs, Us);
        const ds = Ls;
        Zs.RJ(cs).MFs(fs), as.CrossToRef(Cs, Zs, hs), Ls = as.Dot(hs, Us);
        const ts = Ls;
        Zs.RJ(cs).MFs(ws), as.CrossToRef(ks, Zs, hs), Ls = as.Dot(hs, Us);
        const rs = Ls,
          us = Ms.rO[10];
        let Is, ps;
        ds > 0 && ts < 0 ? (us.RJ(Ks), Is = Qs, ps = fs) : ts > 0 && rs < 0 ? (us.RJ(vs), Is = fs, ps = ws) : (us.RJ(Fs).scaleInPlace(-1), Is = ws, ps = Qs);
        const xs = Ms.rO[9],
          qs = Ms.rO[4];
        Is.subtractToRef(cs, hs), ps.subtractToRef(cs, xs), as.CrossToRef(hs, xs, qs);
        if (!(as.Dot(qs, Us) < 0)) return Ds.RJ(cs), Math.abs(es * ns);
        const ms = Ms.rO[5];
        as.CrossToRef(us, qs, ms), ms.normalize();
        const is = Ms.rO[9];
        is.RJ(Is).MFs(cs);
        const Vs = is.length();
        if (Vs < Ts.e) return Ds.RJ(Is), as.Distance(ss, Is);
        is.normalizeFromLength(Vs);
        const Es = as.Dot(ms, is),
          zs = Ms.rO[7];
        zs.RJ(cs).addInPlace(ms.scaleInPlace(Vs * Es)), hs.RJ(zs).MFs(Is), es = us.length(), us.normalizeFromLength(es);
        let Ys = as.Dot(hs, us) / Math.max(es, Ts.e);
        return Ys = (0, ls.Clamp)(Ys, 0, 1), zs.RJ(Is).addInPlace(us.scaleInPlace(Ys * es)), Ds.RJ(zs), as.Distance(ss, zs)
      }
      static Center(ss, Qs) {
        return as.CenterToRef(ss, Qs, as.Zero())
      }
      static CenterToRef(ss, Qs, fs) {
        return fs.WQs((ss._x + Qs._x) / 2, (ss._y + Qs._y) / 2, (ss._z + Qs._z) / 2)
      }
      static RotationFromAxis(ss, Qs, fs) {
        const Ts = new as;
        return as.RotationFromAxisToRef(ss, Qs, fs, Ts), Ts
      }
      static RotationFromAxisToRef(ss, Qs, fs, Ts) {
        const ws = Ms.Quaternion[0];
        return Os.RotationQuaternionFromAxisToRef(ss, Qs, fs, ws), ws.toEulerAnglesToRef(Ts), Ts
      }
    }
    as._V8PerformanceHack = new as(.5, .5, .5), as._UpReadOnly = as.Up(), as._DownReadOnly = as.Down(), as._LeftHandedForwardReadOnly = as.Forward(!1), as._RightHandedForwardReadOnly = as.Forward(!0), as._LeftHandedBackwardReadOnly = as.Backward(!1), as._RightHandedBackwardReadOnly = as.Backward(!0), as._RightReadOnly = as.Right(), as._LeftReadOnly = as.Left(), as._ZeroReadOnly = as.Zero(), as._OneReadOnly = as.One();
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
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = ss, this._y = Qs, this._z = fs, this._w = Ts
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let ss = Us(this._x);
        return ss = 397 * ss ^ Us(this._y), ss = 397 * ss ^ Us(this._z), ss = 397 * ss ^ Us(this._w), ss
      }
      aDs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss, Qs) {
        return void 0 === Qs && (Qs = 0), ss[Qs] = this._x, ss[Qs + 1] = this._y, ss[Qs + 2] = this._z, ss[Qs + 3] = this._w, this
      }
      sH(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Bs.FromArrayToRef(ss, Qs, this), this
      }
      addInPlace(ss) {
        return this.x += ss._x, this.y += ss._y, this.z += ss._z, this.w += ss._w, this
      }
      addInPlaceFromFloats(ss, Qs, fs, Ts) {
        return this.x += ss, this.y += Qs, this.z += fs, this.w += Ts, this
      }
      add(ss) {
        return new Bs(this._x + ss.x, this._y + ss.y, this._z + ss.z, this._w + ss.w)
      }
      addToRef(ss, Qs) {
        return Qs.x = this._x + ss.x, Qs.y = this._y + ss.y, Qs.z = this._z + ss.z, Qs.w = this._w + ss.w, Qs
      }
      MFs(ss) {
        return this.x -= ss.x, this.y -= ss.y, this.z -= ss.z, this.w -= ss.w, this
      }
      subtract(ss) {
        return new Bs(this._x - ss.x, this._y - ss.y, this._z - ss.z, this._w - ss.w)
      }
      subtractToRef(ss, Qs) {
        return Qs.x = this._x - ss.x, Qs.y = this._y - ss.y, Qs.z = this._z - ss.z, Qs.w = this._w - ss.w, Qs
      }
      subtractFromFloats(ss, Qs, fs, Ts) {
        return new Bs(this._x - ss, this._y - Qs, this._z - fs, this._w - Ts)
      }
      subtractFromFloatsToRef(ss, Qs, fs, Ts, ws) {
        return ws.x = this._x - ss, ws.y = this._y - Qs, ws.z = this._z - fs, ws.w = this._w - Ts, ws
      }
      GA() {
        return new Bs(-this._x, -this._y, -this._z, -this._w)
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
        return new Bs(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, Qs) {
        return Qs.x = this._x * ss, Qs.y = this._y * ss, Qs.z = this._z * ss, Qs.w = this._w * ss, Qs
      }
      scaleAndAddToRef(ss, Qs) {
        return Qs.x += this._x * ss, Qs.y += this._y * ss, Qs.z += this._z * ss, Qs.w += this._w * ss, Qs
      }
      equals(ss) {
        return ss && this._x === ss.x && this._y === ss.y && this._z === ss.z && this._w === ss.w
      }
      equalsWithEpsilon(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.e;
        return ss && (0, ls.WithinEpsilon)(this._x, ss.x, Qs) && (0, ls.WithinEpsilon)(this._y, ss.y, Qs) && (0, ls.WithinEpsilon)(this._z, ss.z, Qs) && (0, ls.WithinEpsilon)(this._w, ss.w, Qs)
      }
      Dvs(ss, Qs, fs, Ts) {
        return this._x === ss && this._y === Qs && this._z === fs && this._w === Ts
      }
      multiplyInPlace(ss) {
        return this.x *= ss.x, this.y *= ss.y, this.z *= ss.z, this.w *= ss.w, this
      }
      multiply(ss) {
        return new Bs(this._x * ss.x, this._y * ss.y, this._z * ss.z, this._w * ss.w)
      }
      multiplyToRef(ss, Qs) {
        return Qs.x = this._x * ss.x, Qs.y = this._y * ss.y, Qs.z = this._z * ss.z, Qs.w = this._w * ss.w, Qs
      }
      multiplyByFloats(ss, Qs, fs, Ts) {
        return new Bs(this._x * ss, this._y * Qs, this._z * fs, this._w * Ts)
      }
      divide(ss) {
        return new Bs(this._x / ss.x, this._y / ss.y, this._z / ss.z, this._w / ss.w)
      }
      divideToRef(ss, Qs) {
        return Qs.x = this._x / ss.x, Qs.y = this._y / ss.y, Qs.z = this._z / ss.z, Qs.w = this._w / ss.w, Qs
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
      minimizeInPlaceFromFloats(ss, Qs, fs, Ts) {
        return this.x = Math.min(ss, this._x), this.y = Math.min(Qs, this._y), this.z = Math.min(fs, this._z), this.w = Math.min(Ts, this._w), this
      }
      maximizeInPlaceFromFloats(ss, Qs, fs, Ts) {
        return this.x = Math.max(ss, this._x), this.y = Math.max(Qs, this._y), this.z = Math.max(fs, this._z), this.w = Math.max(Ts, this._w), this
      }
      floorToRef(ss) {
        return ss.x = Math.floor(this._x), ss.y = Math.floor(this._y), ss.z = Math.floor(this._z), ss.w = Math.floor(this._w), ss
      }
      floor() {
        return new Bs(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(ss) {
        return ss.x = this._x - Math.floor(this._x), ss.y = this._y - Math.floor(this._y), ss.z = this._z - Math.floor(this._z), ss.w = this._w - Math.floor(this._w), ss
      }
      fract() {
        return new Bs(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
        return this.normalizeToRef(new Bs)
      }
      normalizeToRef(ss) {
        const Qs = this.length();
        return 0 === Qs || 1 === Qs ? (ss.x = this._x, ss.y = this._y, ss.z = this._z, ss.w = this._w, ss) : this.scaleToRef(1 / Qs, ss)
      }
      toVector3() {
        return new as(this._x, this._y, this._z)
      }
      clone() {
        return new Bs(this._x, this._y, this._z, this._w)
      }
      RJ(ss) {
        return this.x = ss.x, this.y = ss.y, this.z = ss.z, this.w = ss.w, this
      }
      WQs(ss, Qs, fs, Ts) {
        return this.x = ss, this.y = Qs, this.z = fs, this.w = Ts, this
      }
      set(ss, Qs, fs, Ts) {
        return this.WQs(ss, Qs, fs, Ts)
      }
      yQs(ss) {
        return this.x = this.y = this.z = this.w = ss, this
      }
      dot(ss) {
        return this._x * ss.x + this._y * ss.y + this._z * ss.z + this._w * ss.w
      }
      static FromArray(ss, Qs) {
        return Qs || (Qs = 0), new Bs(ss[Qs], ss[Qs + 1], ss[Qs + 2], ss[Qs + 3])
      }
      static FromArrayToRef(ss, Qs, fs) {
        return fs.x = ss[Qs], fs.y = ss[Qs + 1], fs.z = ss[Qs + 2], fs.w = ss[Qs + 3], fs
      }
      static FromFloatArrayToRef(ss, Qs, fs) {
        return Bs.FromArrayToRef(ss, Qs, fs), fs
      }
      static FromFloatsToRef(ss, Qs, fs, Ts, ws) {
        return ws.x = ss, ws.y = Qs, ws.z = fs, ws.w = Ts, ws
      }
      static Zero() {
        return new Bs(0, 0, 0, 0)
      }
      static One() {
        return new Bs(1, 1, 1, 1)
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Bs((0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        return fs.x = (0, ls.RandomRange)(ss, Qs), fs.y = (0, ls.RandomRange)(ss, Qs), fs.z = (0, ls.RandomRange)(ss, Qs), fs.w = (0, ls.RandomRange)(ss, Qs), fs
      }
      static Clamp(ss, Qs, fs) {
        return Bs.ClampToRef(ss, Qs, fs, new Bs)
      }
      static ClampToRef(ss, Qs, fs, Ts) {
        return Ts.x = (0, ls.Clamp)(ss.x, Qs.x, fs.x), Ts.y = (0, ls.Clamp)(ss.y, Qs.y, fs.y), Ts.z = (0, ls.Clamp)(ss.z, Qs.z, fs.z), Ts.w = (0, ls.Clamp)(ss.w, Qs.w, fs.w), Ts
      }
      static CheckExtends(ss, Qs, fs) {
        Qs.minimizeInPlace(ss), fs.maximizeInPlace(ss)
      }
      static get ZeroReadOnly() {
        return Bs._ZeroReadOnly
      }
      static Normalize(ss) {
        return Bs.NormalizeToRef(ss, new Bs)
      }
      static NormalizeToRef(ss, Qs) {
        return ss.normalizeToRef(Qs), Qs
      }
      static Minimize(ss, Qs) {
        const fs = new Bs;
        return fs.RJ(ss), fs.minimizeInPlace(Qs), fs
      }
      static Maximize(ss, Qs) {
        const fs = new Bs;
        return fs.RJ(ss), fs.maximizeInPlace(Qs), fs
      }
      static Distance(ss, Qs) {
        return Math.sqrt(Bs.DistanceSquared(ss, Qs))
      }
      static DistanceSquared(ss, Qs) {
        const fs = ss.x - Qs.x,
          Ts = ss.y - Qs.y,
          ws = ss.z - Qs.z,
          Ds = ss.w - Qs.w;
        return fs * fs + Ts * Ts + ws * ws + Ds * Ds
      }
      static Center(ss, Qs) {
        return Bs.CenterToRef(ss, Qs, new Bs)
      }
      static CenterToRef(ss, Qs, fs) {
        return fs.x = (ss.x + Qs.x) / 2, fs.y = (ss.y + Qs.y) / 2, fs.z = (ss.z + Qs.z) / 2, fs.w = (ss.w + Qs.w) / 2, fs
      }
      static TransformCoordinates(ss, Qs) {
        return Bs.TransformCoordinatesToRef(ss, Qs, new Bs)
      }
      static TransformCoordinatesToRef(ss, Qs, fs) {
        return Bs.TransformCoordinatesFromFloatsToRef(ss._x, ss._y, ss._z, Qs, fs), fs
      }
      static TransformCoordinatesFromFloatsToRef(ss, Qs, fs, Ts, ws) {
        const Ds = Ts.m,
          Ks = ss * Ds[0] + Qs * Ds[4] + fs * Ds[8] + Ds[12],
          ls = ss * Ds[1] + Qs * Ds[5] + fs * Ds[9] + Ds[13],
          Fs = ss * Ds[2] + Qs * Ds[6] + fs * Ds[10] + Ds[14],
          vs = ss * Ds[3] + Qs * Ds[7] + fs * Ds[11] + Ds[15];
        return ws.x = Ks, ws.y = ls, ws.z = Fs, ws.w = vs, ws
      }
      static TransformNormal(ss, Qs) {
        return Bs.TransformNormalToRef(ss, Qs, new Bs)
      }
      static TransformNormalToRef(ss, Qs, fs) {
        const Ts = Qs.m,
          ws = ss.x * Ts[0] + ss.y * Ts[4] + ss.z * Ts[8],
          Ds = ss.x * Ts[1] + ss.y * Ts[5] + ss.z * Ts[9],
          Ks = ss.x * Ts[2] + ss.y * Ts[6] + ss.z * Ts[10];
        return fs.x = ws, fs.y = Ds, fs.z = Ks, fs.w = ss.w, fs
      }
      static TransformNormalFromFloatsToRef(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = ws.m;
        return Ds.x = ss * Ks[0] + Qs * Ks[4] + fs * Ks[8], Ds.y = ss * Ks[1] + Qs * Ks[5] + fs * Ks[9], Ds.z = ss * Ks[2] + Qs * Ks[6] + fs * Ks[10], Ds.w = Ts, Ds
      }
      static FromVector3(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Bs(ss._x, ss._y, ss._z, Qs)
      }
      static Dot(ss, Qs) {
        return ss.x * Qs.x + ss.y * Qs.y + ss.z * Qs.z + ss.w * Qs.w
      }
    }
    Bs._V8PerformanceHack = new Bs(.5, .5, .5, .5), Bs._ZeroReadOnly = Bs.Zero();
    class Os {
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
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = ss, this._y = Qs, this._z = fs, this._w = Ts
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let ss = Us(this._x);
        return ss = 397 * ss ^ Us(this._y), ss = 397 * ss ^ Us(this._z), ss = 397 * ss ^ Us(this._w), ss
      }
      aDs() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Qs] = this._x, ss[Qs + 1] = this._y, ss[Qs + 2] = this._z, ss[Qs + 3] = this._w, this
      }
      sH(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Os.FromArrayToRef(ss, Qs, this)
      }
      equals(ss) {
        return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z && this._w === ss._w
      }
      equalsWithEpsilon(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.e;
        return ss && (0, ls.WithinEpsilon)(this._x, ss._x, Qs) && (0, ls.WithinEpsilon)(this._y, ss._y, Qs) && (0, ls.WithinEpsilon)(this._z, ss._z, Qs) && (0, ls.WithinEpsilon)(this._w, ss._w, Qs)
      }
      isApprox(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ts.e;
        return ss && ((0, ls.WithinEpsilon)(this._x, ss._x, Qs) && (0, ls.WithinEpsilon)(this._y, ss._y, Qs) && (0, ls.WithinEpsilon)(this._z, ss._z, Qs) && (0, ls.WithinEpsilon)(this._w, ss._w, Qs) || (0, ls.WithinEpsilon)(this._x, -ss._x, Qs) && (0, ls.WithinEpsilon)(this._y, -ss._y, Qs) && (0, ls.WithinEpsilon)(this._z, -ss._z, Qs) && (0, ls.WithinEpsilon)(this._w, -ss._w, Qs))
      }
      clone() {
        return new Os(this._x, this._y, this._z, this._w)
      }
      RJ(ss) {
        return this._x = ss._x, this._y = ss._y, this._z = ss._z, this._w = ss._w, this._isDirty = !0, this
      }
      WQs(ss, Qs, fs, Ts) {
        return this._x = ss, this._y = Qs, this._z = fs, this._w = Ts, this._isDirty = !0, this
      }
      set(ss, Qs, fs, Ts) {
        return this.WQs(ss, Qs, fs, Ts)
      }
      yQs(ss) {
        return this.WQs(ss, ss, ss, ss)
      }
      add(ss) {
        return new Os(this._x + ss._x, this._y + ss._y, this._z + ss._z, this._w + ss._w)
      }
      addInPlace(ss) {
        return this._x += ss._x, this._y += ss._y, this._z += ss._z, this._w += ss._w, this._isDirty = !0, this
      }
      addToRef(ss, Qs) {
        return Qs._x = this._x + ss._x, Qs._y = this._y + ss._y, Qs._z = this._z + ss._z, Qs._w = this._w + ss._w, Qs._isDirty = !0, Qs
      }
      addInPlaceFromFloats(ss, Qs, fs, Ts) {
        return this._x += ss, this._y += Qs, this._z += fs, this._w += Ts, this._isDirty = !0, this
      }
      subtractToRef(ss, Qs) {
        return Qs._x = this._x - ss._x, Qs._y = this._y - ss._y, Qs._z = this._z - ss._z, Qs._w = this._w - ss._w, Qs._isDirty = !0, Qs
      }
      subtractFromFloats(ss, Qs, fs, Ts) {
        return this.subtractFromFloatsToRef(ss, Qs, fs, Ts, new Os)
      }
      subtractFromFloatsToRef(ss, Qs, fs, Ts, ws) {
        return ws._x = this._x - ss, ws._y = this._y - Qs, ws._z = this._z - fs, ws._w = this._w - Ts, ws._isDirty = !0, ws
      }
      subtract(ss) {
        return new Os(this._x - ss._x, this._y - ss._y, this._z - ss._z, this._w - ss._w)
      }
      MFs(ss) {
        return this._x -= ss._x, this._y -= ss._y, this._z -= ss._z, this._w -= ss._w, this._isDirty = !0, this
      }
      scale(ss) {
        return new Os(this._x * ss, this._y * ss, this._z * ss, this._w * ss)
      }
      scaleToRef(ss, Qs) {
        return Qs._x = this._x * ss, Qs._y = this._y * ss, Qs._z = this._z * ss, Qs._w = this._w * ss, Qs._isDirty = !0, Qs
      }
      scaleInPlace(ss) {
        return this._x *= ss, this._y *= ss, this._z *= ss, this._w *= ss, this._isDirty = !0, this
      }
      scaleAndAddToRef(ss, Qs) {
        return Qs._x += this._x * ss, Qs._y += this._y * ss, Qs._z += this._z * ss, Qs._w += this._w * ss, Qs._isDirty = !0, Qs
      }
      multiply(ss) {
        const Qs = new Os(0, 0, 0, 1);
        return this.multiplyToRef(ss, Qs), Qs
      }
      multiplyToRef(ss, Qs) {
        const fs = this._x * ss._w + this._y * ss._z - this._z * ss._y + this._w * ss._x,
          Ts = -this._x * ss._z + this._y * ss._w + this._z * ss._x + this._w * ss._y,
          ws = this._x * ss._y - this._y * ss._x + this._z * ss._w + this._w * ss._z,
          Ds = -this._x * ss._x - this._y * ss._y - this._z * ss._z + this._w * ss._w;
        return Qs.WQs(fs, Ts, ws, Ds), Qs
      }
      multiplyInPlace(ss) {
        return this.multiplyToRef(ss, this)
      }
      multiplyByFloats(ss, Qs, fs, Ts) {
        return this._x *= ss, this._y *= Qs, this._z *= fs, this._w *= Ts, this._isDirty = !0, this
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(ss, Qs) {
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
      GA() {
        return this.negateToRef(new Os)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(ss) {
        return ss._x = -this._x, ss._y = -this._y, ss._z = -this._z, ss._w = -this._w, ss._isDirty = !0, ss
      }
      Dvs(ss, Qs, fs, Ts) {
        return this._x === ss && this._y === Qs && this._z === fs && this._w === Ts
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
        return ss.WQs(-this._x, -this._y, -this._z, this._w), ss
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new Os(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const ss = this.conjugate(),
          Qs = this.lengthSquared();
        return 0 == Qs || 1 == Qs || ss.scaleInPlace(1 / Qs), ss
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
        const ss = new Os(0, 0, 0, 1);
        return this.normalizeToRef(ss), ss
      }
      normalizeToRef(ss) {
        const Qs = this.length();
        return 0 === Qs || 1 === Qs ? ss.WQs(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Qs, ss)
      }
      toEulerAngles() {
        const ss = as.Zero();
        return this.toEulerAnglesToRef(ss), ss
      }
      toEulerAnglesToRef(ss) {
        const Qs = this._z,
          fs = this._x,
          Ts = this._y,
          ws = this._w,
          Ds = Ts * Qs - fs * ws,
          Ks = .4999999;
        if (Ds < -Ks) ss._y = 2 * Math.atan2(Ts, ws), ss._x = Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else if (Ds > Ks) ss._y = 2 * Math.atan2(Ts, ws), ss._x = -Math.PI / 2, ss._z = 0, ss._isDirty = !0;
        else {
          const Ks = ws * ws,
            ls = Qs * Qs,
            Fs = fs * fs,
            vs = Ts * Ts;
          ss._z = Math.atan2(2 * (fs * Ts + Qs * ws), -ls - Fs + vs + Ks), ss._x = Math.asin(-2 * Ds), ss._y = Math.atan2(2 * (Qs * fs + Ts * ws), ls - Fs - vs + Ks), ss._isDirty = !0
        }
        return ss
      }
      toAlphaBetaGammaToRef(ss) {
        const Qs = this._z,
          fs = this._x,
          Ts = this._y,
          ws = this._w,
          Ds = Math.sqrt(fs * fs + Ts * Ts),
          Ks = Math.sqrt(Qs * Qs + ws * ws),
          ls = 2 * Math.atan2(Ds, Ks),
          Fs = 2 * Math.atan2(Qs, ws),
          vs = 2 * Math.atan2(Ts, fs),
          Us = (Fs + vs) / 2,
          Hs = (Fs - vs) / 2;
        return ss.set(Hs, ls, Us), ss
      }
      toRotationMatrix(ss) {
        return As.FromQuaternionToRef(this, ss), ss
      }
      fromRotationMatrix(ss) {
        return Os.FromRotationMatrixToRef(ss, this), this
      }
      dot(ss) {
        return this._x * ss._x + this._y * ss._y + this._z * ss._z + this._w * ss._w
      }
      toAxisAngle() {
        const ss = as.Zero();
        return {
          axis: ss,
          angle: this.toAxisAngleToRef(ss)
        }
      }
      toAxisAngleToRef(ss) {
        let Qs;
        const fs = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          Ts = this._w;
        return fs > 0 ? (Qs = 2 * Math.atan2(fs, Ts), ss.set(this._x / fs, this._y / fs, this._z / fs)) : (Qs = 0, ss.set(1, 0, 0)), Qs
      }
      static FromRotationMatrix(ss) {
        const Qs = new Os;
        return Os.FromRotationMatrixToRef(ss, Qs), Qs
      }
      static FromRotationMatrixToRef(ss, Qs) {
        const fs = ss.m,
          Ts = fs[0],
          ws = fs[4],
          Ds = fs[8],
          Ks = fs[1],
          ls = fs[5],
          Fs = fs[9],
          vs = fs[2],
          Us = fs[6],
          Hs = fs[10],
          as = Ts + ls + Hs;
        let Bs;
        return as > 0 ? (Bs = .5 / Math.sqrt(as + 1), Qs._w = .25 / Bs, Qs._x = (Us - Fs) * Bs, Qs._y = (Ds - vs) * Bs, Qs._z = (Ks - ws) * Bs, Qs._isDirty = !0) : Ts > ls && Ts > Hs ? (Bs = 2 * Math.sqrt(1 + Ts - ls - Hs), Qs._w = (Us - Fs) / Bs, Qs._x = .25 * Bs, Qs._y = (ws + Ks) / Bs, Qs._z = (Ds + vs) / Bs, Qs._isDirty = !0) : ls > Hs ? (Bs = 2 * Math.sqrt(1 + ls - Ts - Hs), Qs._w = (Ds - vs) / Bs, Qs._x = (ws + Ks) / Bs, Qs._y = .25 * Bs, Qs._z = (Fs + Us) / Bs, Qs._isDirty = !0) : (Bs = 2 * Math.sqrt(1 + Hs - Ts - ls), Qs._w = (Ks - ws) / Bs, Qs._x = (Ds + vs) / Bs, Qs._y = (Fs + Us) / Bs, Qs._z = .25 * Bs, Qs._isDirty = !0), Qs
      }
      static Dot(ss, Qs) {
        return ss._x * Qs._x + ss._y * Qs._y + ss._z * Qs._z + ss._w * Qs._w
      }
      static AreClose(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const Ts = Os.Dot(ss, Qs);
        return 1 - Ts * Ts <= fs
      }
      static SmoothToRef(ss, Qs, fs, Ts, ws) {
        let Ds = 0 === Ts ? 1 : fs / Ts;
        return Ds = (0, ls.Clamp)(Ds, 0, 1), Os.SlerpToRef(ss, Qs, Ds, ws), ws
      }
      static Zero() {
        return new Os(0, 0, 0, 0)
      }
      static Inverse(ss) {
        return new Os(-ss._x, -ss._y, -ss._z, ss._w)
      }
      static InverseToRef(ss, Qs) {
        return Qs.set(-ss._x, -ss._y, -ss._z, ss._w), Qs
      }
      static Identity() {
        return new Os(0, 0, 0, 1)
      }
      static IsIdentity(ss) {
        return ss && 0 === ss._x && 0 === ss._y && 0 === ss._z && 1 === ss._w
      }
      static RotationAxis(ss, Qs) {
        return Os.RotationAxisToRef(ss, Qs, new Os)
      }
      static RotationAxisToRef(ss, Qs, fs) {
        fs._w = Math.cos(Qs / 2);
        const Ts = Math.sin(Qs / 2) / ss.length();
        return fs._x = ss._x * Ts, fs._y = ss._y * Ts, fs._z = ss._z * Ts, fs._isDirty = !0, fs
      }
      static FromArray(ss, Qs) {
        return Qs || (Qs = 0), new Os(ss[Qs], ss[Qs + 1], ss[Qs + 2], ss[Qs + 3])
      }
      static FromArrayToRef(ss, Qs, fs) {
        return fs._x = ss[Qs], fs._y = ss[Qs + 1], fs._z = ss[Qs + 2], fs._w = ss[Qs + 3], fs._isDirty = !0, fs
      }
      static FromFloatsToRef(ss, Qs, fs, Ts, ws) {
        return ws.WQs(ss, Qs, fs, Ts), ws
      }
      static FromEulerAngles(ss, Qs, fs) {
        const Ts = new Os;
        return Os.RotationYawPitchRollToRef(Qs, ss, fs, Ts), Ts
      }
      static FromEulerAnglesToRef(ss, Qs, fs, Ts) {
        return Os.RotationYawPitchRollToRef(Qs, ss, fs, Ts), Ts
      }
      static FromEulerVector(ss) {
        const Qs = new Os;
        return Os.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, Qs), Qs
      }
      static FromEulerVectorToRef(ss, Qs) {
        return Os.RotationYawPitchRollToRef(ss._y, ss._x, ss._z, Qs), Qs
      }
      static FromUnitVectorsToRef(ss, Qs, fs) {
        let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ts.e;
        const Ds = as.Dot(ss, Qs) + 1;
        return Ds < ws ? Math.abs(ss.x) > Math.abs(ss.z) ? fs.set(-ss.y, ss.x, 0, 0) : fs.set(0, -ss.z, ss.y, 0) : (as.CrossToRef(ss, Qs, ys.rO[0]), fs.set(ys.rO[0].x, ys.rO[0].y, ys.rO[0].z, Ds)), fs.normalize()
      }
      static RotationYawPitchRoll(ss, Qs, fs) {
        const Ts = new Os;
        return Os.RotationYawPitchRollToRef(ss, Qs, fs, Ts), Ts
      }
      static RotationYawPitchRollToRef(ss, Qs, fs, Ts) {
        const ws = .5 * fs,
          Ds = .5 * Qs,
          Ks = .5 * ss,
          ls = Math.sin(ws),
          Fs = Math.cos(ws),
          vs = Math.sin(Ds),
          Us = Math.cos(Ds),
          Hs = Math.sin(Ks),
          as = Math.cos(Ks);
        return Ts._x = as * vs * Fs + Hs * Us * ls, Ts._y = Hs * Us * Fs - as * vs * ls, Ts._z = as * Us * ls - Hs * vs * Fs, Ts._w = as * Us * Fs + Hs * vs * ls, Ts._isDirty = !0, Ts
      }
      static RotationAlphaBetaGamma(ss, Qs, fs) {
        const Ts = new Os;
        return Os.RotationAlphaBetaGammaToRef(ss, Qs, fs, Ts), Ts
      }
      static RotationAlphaBetaGammaToRef(ss, Qs, fs, Ts) {
        const ws = .5 * (fs + ss),
          Ds = .5 * (fs - ss),
          Ks = .5 * Qs;
        return Ts._x = Math.cos(Ds) * Math.sin(Ks), Ts._y = Math.sin(Ds) * Math.sin(Ks), Ts._z = Math.sin(ws) * Math.cos(Ks), Ts._w = Math.cos(ws) * Math.cos(Ks), Ts._isDirty = !0, Ts
      }
      static RotationQuaternionFromAxis(ss, Qs, fs) {
        const Ts = new Os(0, 0, 0, 0);
        return Os.RotationQuaternionFromAxisToRef(ss, Qs, fs, Ts), Ts
      }
      static RotationQuaternionFromAxisToRef(ss, Qs, fs, Ts) {
        const ws = Ms.Matrix[0];
        return ss = ss.normalizeToRef(Ms.rO[0]), Qs = Qs.normalizeToRef(Ms.rO[1]), fs = fs.normalizeToRef(Ms.rO[2]), As.FromXYZAxesToRef(ss, Qs, fs, ws), Os.FromRotationMatrixToRef(ws, Ts), Ts
      }
      static FromLookDirectionLH(ss, Qs) {
        const fs = new Os;
        return Os.FromLookDirectionLHToRef(ss, Qs, fs), fs
      }
      static FromLookDirectionLHToRef(ss, Qs, fs) {
        const Ts = Ms.Matrix[0];
        return As.LookDirectionLHToRef(ss, Qs, Ts), Os.FromRotationMatrixToRef(Ts, fs), fs
      }
      static FromLookDirectionRH(ss, Qs) {
        const fs = new Os;
        return Os.FromLookDirectionRHToRef(ss, Qs, fs), fs
      }
      static FromLookDirectionRHToRef(ss, Qs, fs) {
        const Ts = Ms.Matrix[0];
        return As.LookDirectionRHToRef(ss, Qs, Ts), Os.FromRotationMatrixToRef(Ts, fs)
      }
      static Slerp(ss, Qs, fs) {
        const Ts = Os.Identity();
        return Os.SlerpToRef(ss, Qs, fs, Ts), Ts
      }
      static SlerpToRef(ss, Qs, fs, Ts) {
        let ws, Ds, Ks = ss._x * Qs._x + ss._y * Qs._y + ss._z * Qs._z + ss._w * Qs._w,
          ls = !1;
        if (Ks < 0 && (ls = !0, Ks = -Ks), Ks > .999999) Ds = 1 - fs, ws = ls ? -fs : fs;
        else {
          const ss = Math.acos(Ks),
            Qs = 1 / Math.sin(ss);
          Ds = Math.sin((1 - fs) * ss) * Qs, ws = ls ? -Math.sin(fs * ss) * Qs : Math.sin(fs * ss) * Qs
        }
        return Ts._x = Ds * ss._x + ws * Qs._x, Ts._y = Ds * ss._y + ws * Qs._y, Ts._z = Ds * ss._z + ws * Qs._z, Ts._w = Ds * ss._w + ws * Qs._w, Ts._isDirty = !0, Ts
      }
      static Hermite(ss, Qs, fs, Ts, ws) {
        const Ds = ws * ws,
          Ks = ws * Ds,
          ls = 2 * Ks - 3 * Ds + 1,
          Fs = -2 * Ks + 3 * Ds,
          vs = Ks - 2 * Ds + ws,
          Us = Ks - Ds,
          Hs = ss._x * ls + fs._x * Fs + Qs._x * vs + Ts._x * Us,
          as = ss._y * ls + fs._y * Fs + Qs._y * vs + Ts._y * Us,
          Bs = ss._z * ls + fs._z * Fs + Qs._z * vs + Ts._z * Us,
          As = ss._w * ls + fs._w * Fs + Qs._w * vs + Ts._w * Us;
        return new Os(Hs, as, Bs, As)
      }
      static Hermite1stDerivative(ss, Qs, fs, Ts, ws) {
        const Ds = new Os;
        return this.Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds), Ds
      }
      static Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = ws * ws;
        return Ds._x = 6 * (Ks - ws) * ss._x + (3 * Ks - 4 * ws + 1) * Qs._x + 6 * (-Ks + ws) * fs._x + (3 * Ks - 2 * ws) * Ts._x, Ds._y = 6 * (Ks - ws) * ss._y + (3 * Ks - 4 * ws + 1) * Qs._y + 6 * (-Ks + ws) * fs._y + (3 * Ks - 2 * ws) * Ts._y, Ds._z = 6 * (Ks - ws) * ss._z + (3 * Ks - 4 * ws + 1) * Qs._z + 6 * (-Ks + ws) * fs._z + (3 * Ks - 2 * ws) * Ts._z, Ds._w = 6 * (Ks - ws) * ss._w + (3 * Ks - 4 * ws + 1) * Qs._w + 6 * (-Ks + ws) * fs._w + (3 * Ks - 2 * ws) * Ts._w, Ds._isDirty = !0, Ds
      }
      static Normalize(ss) {
        const Qs = Os.Zero();
        return Os.NormalizeToRef(ss, Qs), Qs
      }
      static NormalizeToRef(ss, Qs) {
        return ss.normalizeToRef(Qs), Qs
      }
      static Clamp(ss, Qs, fs) {
        const Ts = new Os;
        return Os.ClampToRef(ss, Qs, fs, Ts), Ts
      }
      static ClampToRef(ss, Qs, fs, Ts) {
        return Ts.WQs((0, ls.Clamp)(ss.x, Qs.x, fs.x), (0, ls.Clamp)(ss.y, Qs.y, fs.y), (0, ls.Clamp)(ss.z, Qs.z, fs.z), (0, ls.Clamp)(ss.w, Qs.w, fs.w))
      }
      static Random() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Os((0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs))
      }
      static RandomToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).WQs((0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs), (0, ls.RandomRange)(ss, Qs))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(ss, Qs) {
        return Math.sqrt(Os.DistanceSquared(ss, Qs))
      }
      static DistanceSquared(ss, Qs) {
        const fs = ss.x - Qs.x,
          Ts = ss.y - Qs.y,
          ws = ss.z - Qs.z,
          Ds = ss.w - Qs.w;
        return fs * fs + Ts * Ts + ws * ws + Ds * Ds
      }
      static Center(ss, Qs) {
        return Os.CenterToRef(ss, Qs, Os.Zero())
      }
      static CenterToRef(ss, Qs, fs) {
        return fs.WQs((ss.x + Qs.x) / 2, (ss.y + Qs.y) / 2, (ss.z + Qs.z) / 2, (ss.w + Qs.w) / 2)
      }
    }
    Os._V8PerformanceHack = new Os(.5, .5, .5, .5);
    class As {
      static get Use64Bits() {
        return Ds.c.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = Fs.m._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = ss, this._isIdentity3x2 = ss || fs, this._isIdentityDirty = !this._isIdentity && Qs, this._isIdentity3x2Dirty = !this._isIdentity3x2 && Ts
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Ds.c.MatrixTrackPrecisionChange && Ds.c.MatrixTrackedMatrices.push(this), this._m = new Ds.c.MatrixCurrentType(16), this.markAsUpdated()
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
          Qs = ss[0],
          fs = ss[1],
          Ts = ss[2],
          ws = ss[3],
          Ds = ss[4],
          Ks = ss[5],
          ls = ss[6],
          Fs = ss[7],
          vs = ss[8],
          Us = ss[9],
          Hs = ss[10],
          as = ss[11],
          Bs = ss[12],
          Os = ss[13],
          As = ss[14],
          Ms = ss[15],
          ys = Hs * Ms - As * as,
          es = Us * Ms - Os * as,
          ns = Us * As - Os * Hs,
          Ns = vs * Ms - Bs * as,
          cs = vs * As - Hs * Bs,
          Gs = vs * Os - Bs * Us;
        return Qs * +(Ks * ys - ls * es + Fs * ns) + fs * -(Ds * ys - ls * Ns + Fs * cs) + Ts * +(Ds * es - Ks * Ns + Fs * Gs) + ws * -(Ds * ns - Ks * cs + ls * Gs)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!ss) return this._m;
        const fs = this._m;
        for (let Ts = 0; Ts < 16; Ts++) ss[Qs + Ts] = fs[Ts];
        return this
      }
      aDs() {
        return this._m
      }
      sH(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return As.FromArrayToRef(ss, Qs, this)
      }
      WQs() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return As.FromArrayToRef(Qs, 0, this)
      }
      set() {
        const ss = this._m;
        for (let Qs = 0; Qs < 16; Qs++) ss[Qs] = Qs < 0 || arguments.length <= Qs ? void 0 : arguments[Qs];
        return this.markAsUpdated(), this
      }
      yQs(ss) {
        const Qs = this._m;
        for (let fs = 0; fs < 16; fs++) Qs[fs] = ss;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return As.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(ss) {
        const Qs = new As;
        return this.addToRef(ss, Qs), Qs
      }
      addToRef(ss, Qs) {
        const fs = this._m,
          Ts = Qs._m,
          ws = ss.m;
        for (let Ds = 0; Ds < 16; Ds++) Ts[Ds] = fs[Ds] + ws[Ds];
        return Qs.markAsUpdated(), Qs
      }
      addToSelf(ss) {
        const Qs = this._m,
          fs = ss.m;
        return Qs[0] += fs[0], Qs[1] += fs[1], Qs[2] += fs[2], Qs[3] += fs[3], Qs[4] += fs[4], Qs[5] += fs[5], Qs[6] += fs[6], Qs[7] += fs[7], Qs[8] += fs[8], Qs[9] += fs[9], Qs[10] += fs[10], Qs[11] += fs[11], Qs[12] += fs[12], Qs[13] += fs[13], Qs[14] += fs[14], Qs[15] += fs[15], this.markAsUpdated(), this
      }
      addInPlace(ss) {
        const Qs = this._m,
          fs = ss.m;
        for (let Ts = 0; Ts < 16; Ts++) Qs[Ts] += fs[Ts];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const ss = this._m;
        for (let Qs = 0; Qs < 16; Qs++) ss[Qs] += Qs < 0 || arguments.length <= Qs ? void 0 : arguments[Qs];
        return this.markAsUpdated(), this
      }
      subtract(ss) {
        const Qs = this._m,
          fs = ss.m;
        for (let Ts = 0; Ts < 16; Ts++) Qs[Ts] -= fs[Ts];
        return this.markAsUpdated(), this
      }
      subtractToRef(ss, Qs) {
        const fs = this._m,
          Ts = ss.m,
          ws = Qs._m;
        for (let Ds = 0; Ds < 16; Ds++) ws[Ds] = fs[Ds] - Ts[Ds];
        return Qs.markAsUpdated(), Qs
      }
      MFs(ss) {
        const Qs = this._m,
          fs = ss.m;
        for (let Ts = 0; Ts < 16; Ts++) Qs[Ts] -= fs[Ts];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return this.subtractFromFloatsToRef(...Qs, new As)
      }
      subtractFromFloatsToRef() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        const Ts = Qs.pop(),
          ws = this._m,
          Ds = Ts._m,
          Ks = Qs;
        for (let ls = 0; ls < 16; ls++) Ds[ls] = ws[ls] - Ks[ls];
        return Ts.markAsUpdated(), Ts
      }
      invertToRef(ss) {
        return !0 === this._isIdentity ? (As.IdentityToRef(ss), ss) : ((0, Fs.g)(this, ss.aDs()) ? ss.markAsUpdated() : ss.RJ(this), ss)
      }
      addAtIndex(ss, Qs) {
        return this._m[ss] += Qs, this.markAsUpdated(), this
      }
      multiplyAtIndex(ss, Qs) {
        return this._m[ss] *= Qs, this.markAsUpdated(), this
      }
      setTranslationFromFloats(ss, Qs, fs) {
        return this._m[12] = ss, this._m[13] = Qs, this._m[14] = fs, this.markAsUpdated(), this
      }
      addTranslationFromFloats(ss, Qs, fs) {
        return this._m[12] += ss, this._m[13] += Qs, this._m[14] += fs, this.markAsUpdated(), this
      }
      setTranslation(ss) {
        return this.setTranslationFromFloats(ss._x, ss._y, ss._z)
      }
      getTranslation() {
        return new as(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(ss) {
        return ss.x = this._m[12], ss.y = this._m[13], ss.z = this._m[14], ss
      }
      removeRotationAndScaling() {
        const ss = this.m;
        return As.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss[12], ss[13], ss[14], ss[15], this), this._updateIdentityStatus(0 === ss[12] && 0 === ss[13] && 0 === ss[14] && 1 === ss[15]), this
      }
      RJ(ss) {
        ss.copyToArray(this._m);
        const Qs = ss;
        return this.updateFlag = Qs.updateFlag, this._updateIdentityStatus(Qs._isIdentity, Qs._isIdentityDirty, Qs._isIdentity3x2, Qs._isIdentity3x2Dirty), this
      }
      copyToArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, Fs.e)(this, ss, Qs), this
      }
      multiply(ss) {
        const Qs = new As;
        return this.multiplyToRef(ss, Qs), Qs
      }
      multiplyInPlace(ss) {
        const Qs = this._m,
          fs = ss.m;
        for (let Ts = 0; Ts < 16; Ts++) Qs[Ts] *= fs[Ts];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const ss = this._m;
        for (let Qs = 0; Qs < 16; Qs++) ss[Qs] *= Qs < 0 || arguments.length <= Qs ? void 0 : arguments[Qs];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        const Ts = Qs.pop(),
          ws = this._m,
          Ds = Ts._m,
          Ks = Qs;
        for (let ls = 0; ls < 16; ls++) Ds[ls] = ws[ls] * Ks[ls];
        return Ts.markAsUpdated(), Ts
      }
      multiplyToRef(ss, Qs) {
        return this._isIdentity ? (Qs.RJ(ss), Qs) : ss._isIdentity ? (Qs.RJ(this), Qs) : (this.multiplyToArray(ss, Qs._m, 0), Qs.markAsUpdated(), Qs)
      }
      multiplyToArray(ss, Qs, fs) {
        return (0, Fs.o)(this, ss, Qs, fs), this
      }
      divide(ss) {
        return this.divideToRef(ss, new As)
      }
      divideToRef(ss, Qs) {
        const fs = this._m,
          Ts = ss.m,
          ws = Qs._m;
        for (let Ds = 0; Ds < 16; Ds++) ws[Ds] = fs[Ds] / Ts[Ds];
        return Qs.markAsUpdated(), Qs
      }
      divideInPlace(ss) {
        const Qs = this._m,
          fs = ss.m;
        for (let Ts = 0; Ts < 16; Ts++) Qs[Ts] /= fs[Ts];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(ss) {
        const Qs = this._m,
          fs = ss.m;
        for (let Ts = 0; Ts < 16; Ts++) Qs[Ts] = Math.min(Qs[Ts], fs[Ts]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const ss = this._m;
        for (let Qs = 0; Qs < 16; Qs++) ss[Qs] = Math.min(ss[Qs], Qs < 0 || arguments.length <= Qs ? void 0 : arguments[Qs]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(ss) {
        const Qs = this._m,
          fs = ss.m;
        for (let Ts = 0; Ts < 16; Ts++) Qs[Ts] = Math.max(Qs[Ts], fs[Ts]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const ss = this._m;
        for (let Qs = 0; Qs < 16; Qs++) ss[Qs] = Math.max(ss[Qs], Qs < 0 || arguments.length <= Qs ? void 0 : arguments[Qs]);
        return this.markAsUpdated(), this
      }
      GA() {
        return this.negateToRef(new As)
      }
      negateInPlace() {
        const ss = this._m;
        for (let Qs = 0; Qs < 16; Qs++) ss[Qs] = -ss[Qs];
        return this.markAsUpdated(), this
      }
      negateToRef(ss) {
        const Qs = this._m,
          fs = ss._m;
        for (let Ts = 0; Ts < 16; Ts++) fs[Ts] = -Qs[Ts];
        return ss.markAsUpdated(), ss
      }
      equals(ss) {
        const Qs = ss;
        if (!Qs) return !1;
        if ((this._isIdentity || Qs._isIdentity) && !this._isIdentityDirty && !Qs._isIdentityDirty) return this._isIdentity && Qs._isIdentity;
        const fs = this.m,
          Ts = Qs.m;
        return fs[0] === Ts[0] && fs[1] === Ts[1] && fs[2] === Ts[2] && fs[3] === Ts[3] && fs[4] === Ts[4] && fs[5] === Ts[5] && fs[6] === Ts[6] && fs[7] === Ts[7] && fs[8] === Ts[8] && fs[9] === Ts[9] && fs[10] === Ts[10] && fs[11] === Ts[11] && fs[12] === Ts[12] && fs[13] === Ts[13] && fs[14] === Ts[14] && fs[15] === Ts[15]
      }
      equalsWithEpsilon(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = this._m,
          Ts = ss.m;
        for (let ws = 0; ws < 16; ws++)
          if (!(0, ls.WithinEpsilon)(fs[ws], Ts[ws], Qs)) return !1;
        return !0
      }
      Dvs() {
        const ss = this._m;
        for (let Qs = 0; Qs < 16; Qs++)
          if (ss[Qs] != (Qs < 0 || arguments.length <= Qs ? void 0 : arguments[Qs])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new As)
      }
      floorToRef(ss) {
        const Qs = this._m,
          fs = ss._m;
        for (let Ts = 0; Ts < 16; Ts++) fs[Ts] = Math.floor(Qs[Ts]);
        return ss.markAsUpdated(), ss
      }
      fract() {
        return this.fractToRef(new As)
      }
      fractToRef(ss) {
        const Qs = this._m,
          fs = ss._m;
        for (let Ts = 0; Ts < 16; Ts++) fs[Ts] = Qs[Ts] - Math.floor(Qs[Ts]);
        return ss.markAsUpdated(), ss
      }
      clone() {
        const ss = new As;
        return ss.RJ(this), ss
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let ss = Us(this._m[0]);
        for (let Qs = 1; Qs < 16; Qs++) ss = 397 * ss ^ Us(this._m[Qs]);
        return ss
      }
      decomposeToTransformNode(ss) {
        return ss.rotationQuaternion = ss.rotationQuaternion || new Os, this.decompose(ss.cH, ss.rotationQuaternion, ss.position)
      }
      decompose(ss, Qs, fs, Ts) {
        let ws = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return fs && fs.yQs(0), ss && ss.yQs(1), Qs && Qs.WQs(0, 0, 0, 1), !0;
        const Ds = this._m;
        if (fs && fs.WQs(Ds[12], Ds[13], Ds[14]), (ss = ss || Ms.rO[0]).x = Math.sqrt(Ds[0] * Ds[0] + Ds[1] * Ds[1] + Ds[2] * Ds[2]), ss.y = Math.sqrt(Ds[4] * Ds[4] + Ds[5] * Ds[5] + Ds[6] * Ds[6]), ss.z = Math.sqrt(Ds[8] * Ds[8] + Ds[9] * Ds[9] + Ds[10] * Ds[10]), Ts) {
          const Qs = (ws ? Ts.absoluteScaling.x : Ts.cH.x) < 0 ? -1 : 1,
            fs = (ws ? Ts.absoluteScaling.y : Ts.cH.y) < 0 ? -1 : 1,
            Ds = (ws ? Ts.absoluteScaling.z : Ts.cH.z) < 0 ? -1 : 1;
          ss.x *= Qs, ss.y *= fs, ss.z *= Ds
        } else this.determinant() <= 0 && (ss.y *= -1);
        if (0 === ss._x || 0 === ss._y || 0 === ss._z) return Qs && Qs.WQs(0, 0, 0, 1), !1;
        if (Qs) {
          const fs = 1 / ss._x,
            Ts = 1 / ss._y,
            ws = 1 / ss._z;
          As.FromValuesToRef(Ds[0] * fs, Ds[1] * fs, Ds[2] * fs, 0, Ds[4] * Ts, Ds[5] * Ts, Ds[6] * Ts, 0, Ds[8] * ws, Ds[9] * ws, Ds[10] * ws, 0, 0, 0, 0, 1, Ms.Matrix[0]), Os.FromRotationMatrixToRef(Ms.Matrix[0], Qs)
        }
        return !0
      }
      getRow(ss) {
        if (ss < 0 || ss > 3) return null;
        const Qs = 4 * ss;
        return new Bs(this._m[Qs + 0], this._m[Qs + 1], this._m[Qs + 2], this._m[Qs + 3])
      }
      getRowToRef(ss, Qs) {
        if (ss >= 0 && ss <= 3) {
          const fs = 4 * ss;
          Qs.x = this._m[fs + 0], Qs.y = this._m[fs + 1], Qs.z = this._m[fs + 2], Qs.w = this._m[fs + 3]
        }
        return Qs
      }
      setRow(ss, Qs) {
        return this.setRowFromFloats(ss, Qs.x, Qs.y, Qs.z, Qs.w)
      }
      transpose() {
        const ss = new As;
        return As.TransposeToRef(this, ss), ss
      }
      transposeToRef(ss) {
        return As.TransposeToRef(this, ss), ss
      }
      setRowFromFloats(ss, Qs, fs, Ts, ws) {
        if (ss < 0 || ss > 3) return this;
        const Ds = 4 * ss;
        return this._m[Ds + 0] = Qs, this._m[Ds + 1] = fs, this._m[Ds + 2] = Ts, this._m[Ds + 3] = ws, this.markAsUpdated(), this
      }
      scale(ss) {
        const Qs = new As;
        return this.scaleToRef(ss, Qs), Qs
      }
      scaleToRef(ss, Qs) {
        for (let fs = 0; fs < 16; fs++) Qs._m[fs] = this._m[fs] * ss;
        return Qs.markAsUpdated(), Qs
      }
      scaleAndAddToRef(ss, Qs) {
        for (let fs = 0; fs < 16; fs++) Qs._m[fs] += this._m[fs] * ss;
        return Qs.markAsUpdated(), Qs
      }
      scaleInPlace(ss) {
        const Qs = this._m;
        for (let fs = 0; fs < 16; fs++) Qs[fs] *= ss;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(ss) {
        const Qs = Ms.Matrix[0];
        this.invertToRef(Qs), Qs.transposeToRef(ss);
        const fs = ss._m;
        return As.FromValuesToRef(fs[0], fs[1], fs[2], 0, fs[4], fs[5], fs[6], 0, fs[8], fs[9], fs[10], 0, 0, 0, 0, 1, ss), ss
      }
      getRotationMatrix() {
        const ss = new As;
        return this.getRotationMatrixToRef(ss), ss
      }
      getRotationMatrixToRef(ss) {
        const Qs = Ms.rO[0];
        if (!this.decompose(Qs)) return As.IdentityToRef(ss), ss;
        const fs = this._m,
          Ts = 1 / Qs._x,
          ws = 1 / Qs._y,
          Ds = 1 / Qs._z;
        return As.FromValuesToRef(fs[0] * Ts, fs[1] * Ts, fs[2] * Ts, 0, fs[4] * ws, fs[5] * ws, fs[6] * ws, 0, fs[8] * Ds, fs[9] * Ds, fs[10] * Ds, 0, 0, 0, 0, 1, ss), ss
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
        return this.multiplyToRef(es, this), this
      }
      static FromArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const fs = new As;
        return As.FromArrayToRef(ss, Qs, fs), fs
      }
      static FromArrayToRef(ss, Qs, fs) {
        for (let Ts = 0; Ts < 16; Ts++) fs._m[Ts] = ss[Ts + Qs];
        return fs.markAsUpdated(), fs
      }
      static FromFloat32ArrayToRefScaled(ss, Qs, fs, Ts) {
        return Ts._m[0] = ss[0 + Qs] * fs, Ts._m[1] = ss[1 + Qs] * fs, Ts._m[2] = ss[2 + Qs] * fs, Ts._m[3] = ss[3 + Qs] * fs, Ts._m[4] = ss[4 + Qs] * fs, Ts._m[5] = ss[5 + Qs] * fs, Ts._m[6] = ss[6 + Qs] * fs, Ts._m[7] = ss[7 + Qs] * fs, Ts._m[8] = ss[8 + Qs] * fs, Ts._m[9] = ss[9 + Qs] * fs, Ts._m[10] = ss[10 + Qs] * fs, Ts._m[11] = ss[11 + Qs] * fs, Ts._m[12] = ss[12 + Qs] * fs, Ts._m[13] = ss[13 + Qs] * fs, Ts._m[14] = ss[14 + Qs] * fs, Ts._m[15] = ss[15 + Qs] * fs, Ts.markAsUpdated(), Ts
      }
      static get IdentityReadOnly() {
        return As._IdentityReadOnly
      }
      static FromValuesToRef(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms) {
        const ys = Ms._m;
        ys[0] = ss, ys[1] = Qs, ys[2] = fs, ys[3] = Ts, ys[4] = ws, ys[5] = Ds, ys[6] = Ks, ys[7] = ls, ys[8] = Fs, ys[9] = vs, ys[10] = Us, ys[11] = Hs, ys[12] = as, ys[13] = Bs, ys[14] = Os, ys[15] = As, Ms.markAsUpdated()
      }
      static FromValues(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, Ms) {
        const ys = new As,
          es = ys._m;
        return es[0] = ss, es[1] = Qs, es[2] = fs, es[3] = Ts, es[4] = ws, es[5] = Ds, es[6] = Ks, es[7] = ls, es[8] = Fs, es[9] = vs, es[10] = Us, es[11] = Hs, es[12] = as, es[13] = Bs, es[14] = Os, es[15] = Ms, ys.markAsUpdated(), ys
      }
      static Compose(ss, Qs, fs) {
        const Ts = new As;
        return As.ComposeToRef(ss, Qs, fs, Ts), Ts
      }
      static ComposeToRef(ss, Qs, fs, Ts) {
        const ws = Ts._m,
          Ds = Qs._x,
          Ks = Qs._y,
          ls = Qs._z,
          Fs = Qs._w,
          vs = Ds + Ds,
          Us = Ks + Ks,
          Hs = ls + ls,
          as = Ds * vs,
          Bs = Ds * Us,
          Os = Ds * Hs,
          As = Ks * Us,
          Ms = Ks * Hs,
          ys = ls * Hs,
          es = Fs * vs,
          ns = Fs * Us,
          Ns = Fs * Hs,
          cs = ss._x,
          Gs = ss._y,
          Cs = ss._z;
        return ws[0] = (1 - (As + ys)) * cs, ws[1] = (Bs + Ns) * cs, ws[2] = (Os - ns) * cs, ws[3] = 0, ws[4] = (Bs - Ns) * Gs, ws[5] = (1 - (as + ys)) * Gs, ws[6] = (Ms + es) * Gs, ws[7] = 0, ws[8] = (Os + ns) * Cs, ws[9] = (Ms - es) * Cs, ws[10] = (1 - (as + As)) * Cs, ws[11] = 0, ws[12] = fs._x, ws[13] = fs._y, ws[14] = fs._z, ws[15] = 1, Ts.markAsUpdated(), Ts
      }
      static Identity() {
        const ss = As.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return ss._updateIdentityStatus(!0), ss
      }
      static IdentityToRef(ss) {
        return As.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ss), ss._updateIdentityStatus(!0), ss
      }
      static Zero() {
        const ss = As.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return ss._updateIdentityStatus(!1), ss
      }
      static RotationX(ss) {
        const Qs = new As;
        return As.RotationXToRef(ss, Qs), Qs
      }
      static Invert(ss) {
        const Qs = new As;
        return ss.invertToRef(Qs), Qs
      }
      static RotationXToRef(ss, Qs) {
        const fs = Math.sin(ss),
          Ts = Math.cos(ss);
        return As.FromValuesToRef(1, 0, 0, 0, 0, Ts, fs, 0, 0, -fs, Ts, 0, 0, 0, 0, 1, Qs), Qs._updateIdentityStatus(1 === Ts && 0 === fs), Qs
      }
      static RotationY(ss) {
        const Qs = new As;
        return As.RotationYToRef(ss, Qs), Qs
      }
      static RotationYToRef(ss, Qs) {
        const fs = Math.sin(ss),
          Ts = Math.cos(ss);
        return As.FromValuesToRef(Ts, 0, -fs, 0, 0, 1, 0, 0, fs, 0, Ts, 0, 0, 0, 0, 1, Qs), Qs._updateIdentityStatus(1 === Ts && 0 === fs), Qs
      }
      static RotationZ(ss) {
        const Qs = new As;
        return As.RotationZToRef(ss, Qs), Qs
      }
      static RotationZToRef(ss, Qs) {
        const fs = Math.sin(ss),
          Ts = Math.cos(ss);
        return As.FromValuesToRef(Ts, fs, 0, 0, -fs, Ts, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Qs), Qs._updateIdentityStatus(1 === Ts && 0 === fs), Qs
      }
      static RotationAxis(ss, Qs) {
        const fs = new As;
        return As.RotationAxisToRef(ss, Qs, fs), fs
      }
      static RotationAxisToRef(ss, Qs, fs) {
        const Ts = Math.sin(-Qs),
          ws = Math.cos(-Qs),
          Ds = 1 - ws;
        ss = ss.normalizeToRef(Ms.rO[0]);
        const Ks = fs._m;
        return Ks[0] = ss._x * ss._x * Ds + ws, Ks[1] = ss._x * ss._y * Ds - ss._z * Ts, Ks[2] = ss._x * ss._z * Ds + ss._y * Ts, Ks[3] = 0, Ks[4] = ss._y * ss._x * Ds + ss._z * Ts, Ks[5] = ss._y * ss._y * Ds + ws, Ks[6] = ss._y * ss._z * Ds - ss._x * Ts, Ks[7] = 0, Ks[8] = ss._z * ss._x * Ds - ss._y * Ts, Ks[9] = ss._z * ss._y * Ds + ss._x * Ts, Ks[10] = ss._z * ss._z * Ds + ws, Ks[11] = 0, Ks[12] = 0, Ks[13] = 0, Ks[14] = 0, Ks[15] = 1, fs.markAsUpdated(), fs
      }
      static RotationAlignToRef(ss, Qs, fs) {
        let ws = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Ds = as.Dot(Qs, ss),
          Ks = fs._m;
        if (Ds < -1 + Ts.e) Ks[0] = -1, Ks[1] = 0, Ks[2] = 0, Ks[3] = 0, Ks[4] = 0, Ks[5] = ws ? 1 : -1, Ks[6] = 0, Ks[7] = 0, Ks[8] = 0, Ks[9] = 0, Ks[10] = ws ? -1 : 1, Ks[11] = 0;
        else {
          const fs = as.Cross(Qs, ss),
            Ts = 1 / (1 + Ds);
          Ks[0] = fs._x * fs._x * Ts + Ds, Ks[1] = fs._y * fs._x * Ts - fs._z, Ks[2] = fs._z * fs._x * Ts + fs._y, Ks[3] = 0, Ks[4] = fs._x * fs._y * Ts + fs._z, Ks[5] = fs._y * fs._y * Ts + Ds, Ks[6] = fs._z * fs._y * Ts - fs._x, Ks[7] = 0, Ks[8] = fs._x * fs._z * Ts - fs._y, Ks[9] = fs._y * fs._z * Ts + fs._x, Ks[10] = fs._z * fs._z * Ts + Ds, Ks[11] = 0
        }
        return Ks[12] = 0, Ks[13] = 0, Ks[14] = 0, Ks[15] = 1, fs.markAsUpdated(), fs
      }
      static RotationYawPitchRoll(ss, Qs, fs) {
        const Ts = new As;
        return As.RotationYawPitchRollToRef(ss, Qs, fs, Ts), Ts
      }
      static RotationYawPitchRollToRef(ss, Qs, fs, Ts) {
        return Os.RotationYawPitchRollToRef(ss, Qs, fs, Ms.Quaternion[0]), Ms.Quaternion[0].toRotationMatrix(Ts), Ts
      }
      static Scaling(ss, Qs, fs) {
        const Ts = new As;
        return As.ScalingToRef(ss, Qs, fs, Ts), Ts
      }
      static ScalingToRef(ss, Qs, fs, Ts) {
        return As.FromValuesToRef(ss, 0, 0, 0, 0, Qs, 0, 0, 0, 0, fs, 0, 0, 0, 0, 1, Ts), Ts._updateIdentityStatus(1 === ss && 1 === Qs && 1 === fs), Ts
      }
      static Translation(ss, Qs, fs) {
        const Ts = new As;
        return As.TranslationToRef(ss, Qs, fs, Ts), Ts
      }
      static TranslationToRef(ss, Qs, fs, Ts) {
        return As.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ss, Qs, fs, 1, Ts), Ts._updateIdentityStatus(0 === ss && 0 === Qs && 0 === fs), Ts
      }
      static Lerp(ss, Qs, fs) {
        const Ts = new As;
        return As.LerpToRef(ss, Qs, fs, Ts), Ts
      }
      static LerpToRef(ss, Qs, fs, Ts) {
        const ws = Ts._m,
          Ds = ss.m,
          Ks = Qs.m;
        for (let ls = 0; ls < 16; ls++) ws[ls] = Ds[ls] * (1 - fs) + Ks[ls] * fs;
        return Ts.markAsUpdated(), Ts
      }
      static DecomposeLerp(ss, Qs, fs) {
        const Ts = new As;
        return As.DecomposeLerpToRef(ss, Qs, fs, Ts), Ts
      }
      static DecomposeLerpToRef(ss, Qs, fs, Ts) {
        const ws = Ms.rO[0],
          Ds = Ms.Quaternion[0],
          Ks = Ms.rO[1];
        ss.decompose(ws, Ds, Ks);
        const ls = Ms.rO[2],
          Fs = Ms.Quaternion[1],
          vs = Ms.rO[3];
        Qs.decompose(ls, Fs, vs);
        const Us = Ms.rO[4];
        as.LerpToRef(ws, ls, fs, Us);
        const Hs = Ms.Quaternion[2];
        Os.SlerpToRef(Ds, Fs, fs, Hs);
        const Bs = Ms.rO[5];
        return as.LerpToRef(Ks, vs, fs, Bs), As.ComposeToRef(Us, Hs, Bs, Ts), Ts
      }
      static LookAtLH(ss, Qs, fs) {
        const Ts = new As;
        return As.LookAtLHToRef(ss, Qs, fs, Ts), Ts
      }
      static LookAtLHToRef(ss, Qs, fs, Ts) {
        const ws = Ms.rO[0],
          Ds = Ms.rO[1],
          Ks = Ms.rO[2];
        Qs.subtractToRef(ss, Ks), Ks.normalize(), as.CrossToRef(fs, Ks, ws);
        const ls = ws.lengthSquared();
        0 === ls ? ws.x = 1 : ws.normalizeFromLength(Math.sqrt(ls)), as.CrossToRef(Ks, ws, Ds), Ds.normalize();
        const Fs = -as.Dot(ws, ss),
          vs = -as.Dot(Ds, ss),
          Us = -as.Dot(Ks, ss);
        return As.FromValuesToRef(ws._x, Ds._x, Ks._x, 0, ws._y, Ds._y, Ks._y, 0, ws._z, Ds._z, Ks._z, 0, Fs, vs, Us, 1, Ts), Ts
      }
      static LookAtRH(ss, Qs, fs) {
        const Ts = new As;
        return As.LookAtRHToRef(ss, Qs, fs, Ts), Ts
      }
      static LookAtRHToRef(ss, Qs, fs, Ts) {
        const ws = Ms.rO[0],
          Ds = Ms.rO[1],
          Ks = Ms.rO[2];
        ss.subtractToRef(Qs, Ks), Ks.normalize(), as.CrossToRef(fs, Ks, ws);
        const ls = ws.lengthSquared();
        0 === ls ? ws.x = 1 : ws.normalizeFromLength(Math.sqrt(ls)), as.CrossToRef(Ks, ws, Ds), Ds.normalize();
        const Fs = -as.Dot(ws, ss),
          vs = -as.Dot(Ds, ss),
          Us = -as.Dot(Ks, ss);
        return As.FromValuesToRef(ws._x, Ds._x, Ks._x, 0, ws._y, Ds._y, Ks._y, 0, ws._z, Ds._z, Ks._z, 0, Fs, vs, Us, 1, Ts), Ts
      }
      static LookDirectionLH(ss, Qs) {
        const fs = new As;
        return As.LookDirectionLHToRef(ss, Qs, fs), fs
      }
      static LookDirectionLHToRef(ss, Qs, fs) {
        const Ts = Ms.rO[0];
        Ts.RJ(ss), Ts.scaleInPlace(-1);
        const ws = Ms.rO[1];
        return as.CrossToRef(Qs, Ts, ws), As.FromValuesToRef(ws._x, ws._y, ws._z, 0, Qs._x, Qs._y, Qs._z, 0, Ts._x, Ts._y, Ts._z, 0, 0, 0, 0, 1, fs), fs
      }
      static LookDirectionRH(ss, Qs) {
        const fs = new As;
        return As.LookDirectionRHToRef(ss, Qs, fs), fs
      }
      static LookDirectionRHToRef(ss, Qs, fs) {
        const Ts = Ms.rO[2];
        return as.CrossToRef(Qs, ss, Ts), As.FromValuesToRef(Ts._x, Ts._y, Ts._z, 0, Qs._x, Qs._y, Qs._z, 0, ss._x, ss._y, ss._z, 0, 0, 0, 0, 1, fs), fs
      }
      static OrthoLH(ss, Qs, fs, Ts, ws) {
        const Ds = new As;
        return As.OrthoLHToRef(ss, Qs, fs, Ts, Ds, ws), Ds
      }
      static OrthoLHToRef(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = 2 / ss,
          ls = 2 / Qs,
          Fs = 2 / (Ts - fs),
          vs = -(Ts + fs) / (Ts - fs);
        return As.FromValuesToRef(Ks, 0, 0, 0, 0, ls, 0, 0, 0, 0, Fs, 0, 0, 0, vs, 1, ws), Ds && ws.multiplyToRef(es, ws), ws._updateIdentityStatus(1 === Ks && 1 === ls && 1 === Fs && 0 === vs), ws
      }
      static OrthoOffCenterLH(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = new As;
        return As.OrthoOffCenterLHToRef(ss, Qs, fs, Ts, ws, Ds, ls, Ks), ls
      }
      static OrthoOffCenterLHToRef(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        const Fs = 2 / (Qs - ss),
          vs = 2 / (Ts - fs),
          Us = 2 / (Ds - ws),
          Hs = -(Ds + ws) / (Ds - ws),
          as = (ss + Qs) / (ss - Qs),
          Bs = (Ts + fs) / (fs - Ts);
        return As.FromValuesToRef(Fs, 0, 0, 0, 0, vs, 0, 0, 0, 0, Us, 0, as, Bs, Hs, 1, Ks), ls && Ks.multiplyToRef(es, Ks), Ks.markAsUpdated(), Ks
      }
      static ObliqueOffCenterLHToRef(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
        const Hs = -Ks * Math.cos(ls),
          as = -Ks * Math.sin(ls);
        return As.TranslationToRef(0, 0, -Fs, Ms.Matrix[1]), As.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Hs, as, 1, 0, 0, 0, 0, 1, Ms.Matrix[0]), Ms.Matrix[1].multiplyToRef(Ms.Matrix[0], Ms.Matrix[0]), As.TranslationToRef(0, 0, Fs, Ms.Matrix[1]), Ms.Matrix[0].multiplyToRef(Ms.Matrix[1], Ms.Matrix[0]), As.OrthoOffCenterLHToRef(ss, Qs, fs, Ts, ws, Ds, vs, Us), Ms.Matrix[0].multiplyToRef(vs, vs), vs
      }
      static OrthoOffCenterRH(ss, Qs, fs, Ts, ws, Ds, Ks) {
        const ls = new As;
        return As.OrthoOffCenterRHToRef(ss, Qs, fs, Ts, ws, Ds, ls, Ks), ls
      }
      static OrthoOffCenterRHToRef(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
        return As.OrthoOffCenterLHToRef(ss, Qs, fs, Ts, ws, Ds, Ks, ls), Ks._m[10] *= -1, Ks
      }
      static ObliqueOffCenterRHToRef(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
        const Hs = Ks * Math.cos(ls),
          as = Ks * Math.sin(ls);
        return As.TranslationToRef(0, 0, Fs, Ms.Matrix[1]), As.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Hs, as, 1, 0, 0, 0, 0, 1, Ms.Matrix[0]), Ms.Matrix[1].multiplyToRef(Ms.Matrix[0], Ms.Matrix[0]), As.TranslationToRef(0, 0, -Fs, Ms.Matrix[1]), Ms.Matrix[0].multiplyToRef(Ms.Matrix[1], Ms.Matrix[0]), As.OrthoOffCenterRHToRef(ss, Qs, fs, Ts, ws, Ds, vs, Us), Ms.Matrix[0].multiplyToRef(vs, vs), vs
      }
      static PerspectiveLH(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Ks = new As,
          ls = 2 * fs / ss,
          Fs = 2 * fs / Qs,
          vs = (Ts + fs) / (Ts - fs),
          Us = -2 * Ts * fs / (Ts - fs),
          Hs = Math.tan(Ds);
        return As.FromValuesToRef(ls, 0, 0, 0, 0, Fs, 0, Hs, 0, 0, vs, 1, 0, 0, Us, 0, Ks), ws && Ks.multiplyToRef(es, Ks), Ks._updateIdentityStatus(!1), Ks
      }
      static PerspectiveFovLH(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const ls = new As;
        return As.PerspectiveFovLHToRef(ss, Qs, fs, Ts, ls, !0, ws, Ds, Ks), ls
      }
      static PerspectiveFovLHToRef(ss, Qs, fs, Ts, ws) {
        let Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const vs = fs,
          Us = Ts,
          Hs = 1 / Math.tan(.5 * ss),
          as = Ds ? Hs / Qs : Hs,
          Bs = Ds ? Hs : Hs * Qs,
          Os = Fs && 0 === vs ? -1 : 0 !== Us ? (Us + vs) / (Us - vs) : 1,
          Ms = Fs && 0 === vs ? 2 * Us : 0 !== Us ? -2 * Us * vs / (Us - vs) : -2 * vs,
          ys = Math.tan(ls);
        return As.FromValuesToRef(as, 0, 0, 0, 0, Bs, 0, ys, 0, 0, Os, 1, 0, 0, Ms, 0, ws), Ks && ws.multiplyToRef(es, ws), ws._updateIdentityStatus(!1), ws
      }
      static PerspectiveFovReverseLHToRef(ss, Qs, fs, Ts, ws) {
        let Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Fs = 1 / Math.tan(.5 * ss),
          vs = Ds ? Fs / Qs : Fs,
          Us = Ds ? Fs : Fs * Qs,
          Hs = Math.tan(ls);
        return As.FromValuesToRef(vs, 0, 0, 0, 0, Us, 0, Hs, 0, 0, -fs, 1, 0, 0, 1, 0, ws), Ks && ws.multiplyToRef(es, ws), ws._updateIdentityStatus(!1), ws
      }
      static PerspectiveFovRH(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const ls = new As;
        return As.PerspectiveFovRHToRef(ss, Qs, fs, Ts, ls, !0, ws, Ds, Ks), ls
      }
      static PerspectiveFovRHToRef(ss, Qs, fs, Ts, ws) {
        let Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Fs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const vs = fs,
          Us = Ts,
          Hs = 1 / Math.tan(.5 * ss),
          as = Ds ? Hs / Qs : Hs,
          Bs = Ds ? Hs : Hs * Qs,
          Os = Fs && 0 === vs ? 1 : 0 !== Us ? -(Us + vs) / (Us - vs) : -1,
          Ms = Fs && 0 === vs ? 2 * Us : 0 !== Us ? -2 * Us * vs / (Us - vs) : -2 * vs,
          ys = Math.tan(ls);
        return As.FromValuesToRef(as, 0, 0, 0, 0, Bs, 0, ys, 0, 0, Os, -1, 0, 0, Ms, 0, ws), Ks && ws.multiplyToRef(es, ws), ws._updateIdentityStatus(!1), ws
      }
      static PerspectiveFovReverseRHToRef(ss, Qs, fs, Ts, ws) {
        let Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Fs = 1 / Math.tan(.5 * ss),
          vs = Ds ? Fs / Qs : Fs,
          Us = Ds ? Fs : Fs * Qs,
          Hs = Math.tan(ls);
        return As.FromValuesToRef(vs, 0, 0, 0, 0, Us, 0, Hs, 0, 0, -fs, -1, 0, 0, -1, 0, ws), Ks && ws.multiplyToRef(es, ws), ws._updateIdentityStatus(!1), ws
      }
      static GetFinalMatrix(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = ss.width,
          ls = ss.height,
          Fs = ss.x,
          vs = ss.y,
          Us = As.FromValues(Ks / 2, 0, 0, 0, 0, -ls / 2, 0, 0, 0, 0, Ds - ws, 0, Fs + Ks / 2, ls / 2 + vs, ws, 1),
          Hs = new As;
        return Qs.multiplyToRef(fs, Hs), Hs.multiplyToRef(Ts, Hs), Hs.multiplyToRef(Us, Hs)
      }
      static GetAsMatrix2x2(ss) {
        const Qs = ss.m,
          fs = [Qs[0], Qs[1], Qs[4], Qs[5]];
        return Ds.c.MatrixUse64Bits ? fs : new Float32Array(fs)
      }
      static GetAsMatrix3x3(ss) {
        const Qs = ss.m,
          fs = [Qs[0], Qs[1], Qs[2], Qs[4], Qs[5], Qs[6], Qs[8], Qs[9], Qs[10]];
        return Ds.c.MatrixUse64Bits ? fs : new Float32Array(fs)
      }
      static Transpose(ss) {
        const Qs = new As;
        return As.TransposeToRef(ss, Qs), Qs
      }
      static TransposeToRef(ss, Qs) {
        const fs = ss.m,
          Ts = fs[0],
          ws = fs[4],
          Ds = fs[8],
          Ks = fs[12],
          ls = fs[1],
          Fs = fs[5],
          vs = fs[9],
          Us = fs[13],
          Hs = fs[2],
          as = fs[6],
          Bs = fs[10],
          Os = fs[14],
          As = fs[3],
          Ms = fs[7],
          ys = fs[11],
          es = fs[15],
          ns = Qs._m;
        return ns[0] = Ts, ns[1] = ws, ns[2] = Ds, ns[3] = Ks, ns[4] = ls, ns[5] = Fs, ns[6] = vs, ns[7] = Us, ns[8] = Hs, ns[9] = as, ns[10] = Bs, ns[11] = Os, ns[12] = As, ns[13] = Ms, ns[14] = ys, ns[15] = es, Qs.markAsUpdated(), Qs._updateIdentityStatus(ss._isIdentity, ss._isIdentityDirty), Qs
      }
      static Reflection(ss) {
        const Qs = new As;
        return As.ReflectionToRef(ss, Qs), Qs
      }
      static ReflectionToRef(ss, Qs) {
        ss.normalize();
        const fs = ss.normal.x,
          Ts = ss.normal.y,
          ws = ss.normal.z,
          Ds = -2 * fs,
          Ks = -2 * Ts,
          ls = -2 * ws;
        return As.FromValuesToRef(Ds * fs + 1, Ks * fs, ls * fs, 0, Ds * Ts, Ks * Ts + 1, ls * Ts, 0, Ds * ws, Ks * ws, ls * ws + 1, 0, Ds * ss.d, Ks * ss.d, ls * ss.d, 1, Qs), Qs
      }
      static FromXYZAxesToRef(ss, Qs, fs, Ts) {
        return As.FromValuesToRef(ss._x, ss._y, ss._z, 0, Qs._x, Qs._y, Qs._z, 0, fs._x, fs._y, fs._z, 0, 0, 0, 0, 1, Ts), Ts
      }
      static FromQuaternionToRef(ss, Qs) {
        const fs = ss._x * ss._x,
          Ts = ss._y * ss._y,
          ws = ss._z * ss._z,
          Ds = ss._x * ss._y,
          Ks = ss._z * ss._w,
          ls = ss._z * ss._x,
          Fs = ss._y * ss._w,
          vs = ss._y * ss._z,
          Us = ss._x * ss._w;
        return Qs._m[0] = 1 - 2 * (Ts + ws), Qs._m[1] = 2 * (Ds + Ks), Qs._m[2] = 2 * (ls - Fs), Qs._m[3] = 0, Qs._m[4] = 2 * (Ds - Ks), Qs._m[5] = 1 - 2 * (ws + fs), Qs._m[6] = 2 * (vs + Us), Qs._m[7] = 0, Qs._m[8] = 2 * (ls + Fs), Qs._m[9] = 2 * (vs - Us), Qs._m[10] = 1 - 2 * (Ts + fs), Qs._m[11] = 0, Qs._m[12] = 0, Qs._m[13] = 0, Qs._m[14] = 0, Qs._m[15] = 1, Qs.markAsUpdated(), Qs
      }
    }
    As._IdentityReadOnly = As.Identity();
    class Ms {}
    Ms.rO = (0, ws.f)(11, as.Zero), Ms.Matrix = (0, ws.f)(2, As.Identity), Ms.Quaternion = (0, ws.f)(3, Os.Zero);
    class ys {}
    ys.Vector2 = (0, ws.f)(3, Hs.Zero), ys.rO = (0, ws.f)(13, as.Zero), ys.Vector4 = (0, ws.f)(3, Bs.Zero), ys.Quaternion = (0, ws.f)(3, Os.Zero), ys.Matrix = (0, ws.f)(8, As.Identity);
    const es = As.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let ns = !1;

    function Ns() {
      ns || (ns = !0, Object.defineProperties(Hs.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(as.prototype, {
        dimension: {
          value: [3]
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
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(As.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, vs.h)("BABYLON.Vector2", Hs), (0, vs.h)("BABYLON.Vector3", as), (0, vs.h)("BABYLON.Vector4", Bs), (0, vs.h)("BABYLON.Matrix", As))
    }
  },
  39081: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    const Ts = "undefined" !== typeof WeakRef;
    class ws {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, Qs, fs, Ts)
      }
      initialize(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = Qs, this.target = fs, this.currentTarget = Ts, this
      }
    }
    class Ds {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = Qs, this.scope = fs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class Ks {
      static FromPromise(ss, Qs) {
        const fs = new Ks;
        return ss.then((ss => {
          fs.notifyObservers(ss)
        })).catch((ss => {
          if (!Qs) throw ss;
          Qs.notifyObservers(ss)
        })), fs
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Qs, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new ws(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let Qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const ws = new Ds(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        ws.unregisterOnNextCall = fs, Qs ? this._observers.unshift(ws) : this._observers.push(ws), this._onObserverAdded && this._onObserverAdded(ws), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(ws, this._lastNotifiedValue);
        const Ks = Ts ? new WeakRef(this) : {
          deref: () => this
        };
        return ws._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Qs = Ks.deref();
          Qs && (ss ? Qs.remove(ws) : Qs._remove(ws))
        }, ws
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, Qs) {
        for (let fs = 0; fs < this._observers.length; fs++) {
          const Ts = this._observers[fs];
          if (!Ts._willBeUnregistered && (Ts.callback === ss && (!Qs || Qs === Ts.scope))) return this._deferUnregister(Ts), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const fs = this._observers.indexOf(ss);
        return -1 !== fs && (Qs && this._numObserversMarkedAsDeleted--, this._observers.splice(fs, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const Ds = this._eventState;
        Ds.mask = Qs, Ds.target = fs, Ds.currentTarget = Ts, Ds.skipNextObservers = !1, Ds.lastReturnValue = ss, Ds.userInfo = ws;
        for (const Ks of this._observers)
          if (!Ks._willBeUnregistered && (Ks.mask & Qs && (Ks.unregisterOnNextCall && this._deferUnregister(Ks), Ks.scope ? Ds.lastReturnValue = Ks.callback.apply(Ks.scope, [ss, Ds]) : Ds.lastReturnValue = Ks.callback(ss, Ds)), Ds.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Qs), ss._willBeUnregistered) return;
        const Ts = this._eventState;
        Ts.mask = fs, Ts.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(Qs, Ts)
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
        const ss = new Ks;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Qs of this._observers)
          if (Qs.mask & ss || Qs.mask === ss) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);