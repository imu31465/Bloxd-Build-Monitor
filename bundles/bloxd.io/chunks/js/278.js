export const id = 278;
export const ids = [278];
export const modules = {
  39303: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(39312);
    class sr {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    sr.Instances = [], sr.OnEnginesDisposedObservable = new pr.c, sr._LastCreatedScene = null, sr.UseFallbackTexture = !0, sr.FallbackTexture = ""
  },
  39301: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr
    });
    class pr {
      static SetMatrixPrecision(rr) {
        if (pr.MatrixTrackPrecisionChange = !1, rr && !pr.MatrixUse64Bits && pr.MatrixTrackedMatrices)
          for (let Lr = 0; Lr < pr.MatrixTrackedMatrices.length; ++Lr) {
            const rr = pr.MatrixTrackedMatrices[Lr],
              tr = rr._m;
            rr._m = new Array(16);
            for (let Lr = 0; Lr < 16; ++Lr) rr._m[Lr] = tr[Lr]
          }
        pr.MatrixUse64Bits = rr, pr.MatrixCurrentType = pr.MatrixUse64Bits ? Array : Float32Array, pr.MatrixTrackedMatrices = null
      }
    }
    pr.MatrixUse64Bits = !1, pr.MatrixTrackPrecisionChange = !0, pr.MatrixCurrentType = Float32Array, pr.MatrixTrackedMatrices = []
  },
  39327: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      f: () => Sr,
      g: () => kr,
      h: () => pr,
      i: () => Kr,
      m: () => Cr
    });
    class pr {}

    function sr(rr) {
      rr.updateFlag = pr._UpdateFlagSeed++
    }

    function Kr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const sr = rr.VKr(),
        Kr = Lr.VKr(),
        Cr = sr[0],
        br = sr[1],
        kr = sr[2],
        Sr = sr[3],
        Rr = sr[4],
        Nr = sr[5],
        yr = sr[6],
        qr = sr[7],
        Br = sr[8],
        ar = sr[9],
        er = sr[10],
        Zr = sr[11],
        vr = sr[12],
        wr = sr[13],
        xr = sr[14],
        jr = sr[15],
        gr = Kr[0],
        cr = Kr[1],
        lr = Kr[2],
        fr = Kr[3],
        ur = Kr[4],
        Hr = Kr[5],
        Er = Kr[6],
        Yr = Kr[7],
        Fr = Kr[8],
        ir = Kr[9],
        nr = Kr[10],
        Dr = Kr[11],
        Tr = Kr[12],
        Jr = Kr[13],
        Wr = Kr[14],
        Pr = Kr[15];
      tr[pr] = Cr * gr + br * ur + kr * Fr + Sr * Tr, tr[pr + 1] = Cr * cr + br * Hr + kr * ir + Sr * Jr, tr[pr + 2] = Cr * lr + br * Er + kr * nr + Sr * Wr, tr[pr + 3] = Cr * fr + br * Yr + kr * Dr + Sr * Pr, tr[pr + 4] = Rr * gr + Nr * ur + yr * Fr + qr * Tr, tr[pr + 5] = Rr * cr + Nr * Hr + yr * ir + qr * Jr, tr[pr + 6] = Rr * lr + Nr * Er + yr * nr + qr * Wr, tr[pr + 7] = Rr * fr + Nr * Yr + yr * Dr + qr * Pr, tr[pr + 8] = Br * gr + ar * ur + er * Fr + Zr * Tr, tr[pr + 9] = Br * cr + ar * Hr + er * ir + Zr * Jr, tr[pr + 10] = Br * lr + ar * Er + er * nr + Zr * Wr, tr[pr + 11] = Br * fr + ar * Yr + er * Dr + Zr * Pr, tr[pr + 12] = vr * gr + wr * ur + xr * Fr + jr * Tr, tr[pr + 13] = vr * cr + wr * Hr + xr * ir + jr * Jr, tr[pr + 14] = vr * lr + wr * Er + xr * nr + jr * Wr, tr[pr + 15] = vr * fr + wr * Yr + xr * Dr + jr * Pr
    }

    function Cr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Kr(rr, Lr, tr.VKr(), pr), sr(tr)
    }

    function br(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const pr = rr.VKr();
      Lr[tr] = pr[0], Lr[tr + 1] = pr[1], Lr[tr + 2] = pr[2], Lr[tr + 3] = pr[3], Lr[tr + 4] = pr[4], Lr[tr + 5] = pr[5], Lr[tr + 6] = pr[6], Lr[tr + 7] = pr[7], Lr[tr + 8] = pr[8], Lr[tr + 9] = pr[9], Lr[tr + 10] = pr[10], Lr[tr + 11] = pr[11], Lr[tr + 12] = pr[12], Lr[tr + 13] = pr[13], Lr[tr + 14] = pr[14], Lr[tr + 15] = pr[15]
    }

    function kr(rr, Lr) {
      const tr = Sr(rr, Lr.VKr());
      return tr && sr(Lr), tr
    }

    function Sr(rr, Lr) {
      const tr = rr.VKr(),
        pr = tr[0],
        sr = tr[1],
        Kr = tr[2],
        Cr = tr[3],
        br = tr[4],
        kr = tr[5],
        Sr = tr[6],
        Rr = tr[7],
        Nr = tr[8],
        yr = tr[9],
        qr = tr[10],
        Br = tr[11],
        ar = tr[12],
        er = tr[13],
        Zr = tr[14],
        vr = tr[15],
        wr = qr * vr - Zr * Br,
        xr = yr * vr - er * Br,
        jr = yr * Zr - er * qr,
        gr = Nr * vr - ar * Br,
        cr = Nr * Zr - qr * ar,
        lr = Nr * er - ar * yr,
        fr = +(kr * wr - Sr * xr + Rr * jr),
        ur = -(br * wr - Sr * gr + Rr * cr),
        Hr = +(br * xr - kr * gr + Rr * lr),
        Er = -(br * jr - kr * cr + Sr * lr),
        Yr = pr * fr + sr * ur + Kr * Hr + Cr * Er;
      if (0 === Yr) return !1;
      const Fr = 1 / Yr,
        ir = Sr * vr - Zr * Rr,
        nr = kr * vr - er * Rr,
        Dr = kr * Zr - er * Sr,
        Tr = br * vr - ar * Rr,
        Jr = br * Zr - ar * Sr,
        Wr = br * er - ar * kr,
        Pr = Sr * Br - qr * Rr,
        or = kr * Br - yr * Rr,
        Or = kr * qr - yr * Sr,
        Ar = br * Br - Nr * Rr,
        dr = br * qr - Nr * Sr,
        Ir = br * yr - Nr * kr,
        Xr = -(sr * wr - Kr * xr + Cr * jr),
        Mr = +(pr * wr - Kr * gr + Cr * cr),
        hr = -(pr * xr - sr * gr + Cr * lr),
        mr = +(pr * jr - sr * cr + Kr * lr),
        Gr = +(sr * ir - Kr * nr + Cr * Dr),
        Qr = -(pr * ir - Kr * Tr + Cr * Jr),
        Vr = +(pr * nr - sr * Tr + Cr * Wr),
        zr = -(pr * Dr - sr * Jr + Kr * Wr),
        Ur = -(sr * Pr - Kr * or + Cr * Or),
        rL = +(pr * Pr - Kr * Ar + Cr * dr),
        LL = -(pr * or - sr * Ar + Cr * Ir),
        tL = +(pr * Or - sr * dr + Kr * Ir);
      return Lr[0] = fr * Fr, Lr[1] = Xr * Fr, Lr[2] = Gr * Fr, Lr[3] = Ur * Fr, Lr[4] = ur * Fr, Lr[5] = Mr * Fr, Lr[6] = Qr * Fr, Lr[7] = rL * Fr, Lr[8] = Hr * Fr, Lr[9] = hr * Fr, Lr[10] = Vr * Fr, Lr[11] = LL * Fr, Lr[12] = Er * Fr, Lr[13] = mr * Fr, Lr[14] = zr * Fr, Lr[15] = tL * Fr, !0
    }
    pr._UpdateFlagSeed = 0
  },
  39282: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => ar,
      e: () => Br,
      h: () => xr,
      k: () => Zr,
      n: () => Nr,
      r: () => yr,
      u: () => qr
    });
    var pr = tr(39287),
      sr = tr(39296),
      Kr = tr(39301),
      Cr = tr(39303),
      br = tr(39319),
      kr = tr(39327),
      Sr = tr(39332);
    const Rr = rr => parseInt(rr.toString().replace(/\W/g, ""));
    class Nr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = rr, this.y = Lr
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let rr = Rr(this.x);
        return rr = 397 * rr ^ Rr(this.y), rr
      }
      toArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rr[Lr] = this.x, rr[Lr + 1] = this.y, this
      }
      aN(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Nr.FromArrayToRef(rr, Lr, this), this
      }
      VKr() {
        return [this.x, this.y]
      }
      gJ(rr) {
        return this.x = rr.x, this.y = rr.y, this
      }
      jtr(rr, Lr) {
        return this.x = rr, this.y = Lr, this
      }
      set(rr, Lr) {
        return this.jtr(rr, Lr)
      }
      ILr(rr) {
        return this.jtr(rr, rr)
      }
      add(rr) {
        return new Nr(this.x + rr.x, this.y + rr.y)
      }
      addToRef(rr, Lr) {
        return Lr.x = this.x + rr.x, Lr.y = this.y + rr.y, Lr
      }
      addInPlace(rr) {
        return this.x += rr.x, this.y += rr.y, this
      }
      addInPlaceFromFloats(rr, Lr) {
        return this.x += rr, this.y += Lr, this
      }
      addVector3(rr) {
        return new Nr(this.x + rr.x, this.y + rr.y)
      }
      subtract(rr) {
        return new Nr(this.x - rr.x, this.y - rr.y)
      }
      subtractToRef(rr, Lr) {
        return Lr.x = this.x - rr.x, Lr.y = this.y - rr.y, Lr
      }
      rSr(rr) {
        return this.x -= rr.x, this.y -= rr.y, this
      }
      multiplyInPlace(rr) {
        return this.x *= rr.x, this.y *= rr.y, this
      }
      multiply(rr) {
        return new Nr(this.x * rr.x, this.y * rr.y)
      }
      multiplyToRef(rr, Lr) {
        return Lr.x = this.x * rr.x, Lr.y = this.y * rr.y, Lr
      }
      multiplyByFloats(rr, Lr) {
        return new Nr(this.x * rr, this.y * Lr)
      }
      divide(rr) {
        return new Nr(this.x / rr.x, this.y / rr.y)
      }
      divideToRef(rr, Lr) {
        return Lr.x = this.x / rr.x, Lr.y = this.y / rr.y, Lr
      }
      divideInPlace(rr) {
        return this.x = this.x / rr.x, this.y = this.y / rr.y, this
      }
      minimizeInPlace(rr) {
        return this.minimizeInPlaceFromFloats(rr.x, rr.y)
      }
      maximizeInPlace(rr) {
        return this.maximizeInPlaceFromFloats(rr.x, rr.y)
      }
      minimizeInPlaceFromFloats(rr, Lr) {
        return this.x = Math.min(rr, this.x), this.y = Math.min(Lr, this.y), this
      }
      maximizeInPlaceFromFloats(rr, Lr) {
        return this.x = Math.max(rr, this.x), this.y = Math.max(Lr, this.y), this
      }
      subtractFromFloats(rr, Lr) {
        return new Nr(this.x - rr, this.y - Lr)
      }
      subtractFromFloatsToRef(rr, Lr, tr) {
        return tr.x = this.x - rr, tr.y = this.y - Lr, tr
      }
      ta() {
        return new Nr(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(rr) {
        return rr.x = -this.x, rr.y = -this.y, rr
      }
      scaleInPlace(rr) {
        return this.x *= rr, this.y *= rr, this
      }
      scale(rr) {
        return new Nr(this.x * rr, this.y * rr)
      }
      scaleToRef(rr, Lr) {
        return Lr.x = this.x * rr, Lr.y = this.y * rr, Lr
      }
      scaleAndAddToRef(rr, Lr) {
        return Lr.x += this.x * rr, Lr.y += this.y * rr, Lr
      }
      equals(rr) {
        return rr && this.x === rr.x && this.y === rr.y
      }
      equalsWithEpsilon(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
        return rr && (0, br.WithinEpsilon)(this.x, rr.x, Lr) && (0, br.WithinEpsilon)(this.y, rr.y, Lr)
      }
      FSr(rr, Lr) {
        return this.x === rr && this.y === Lr
      }
      floor() {
        return new Nr(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(rr) {
        return rr.x = Math.floor(this.x), rr.y = Math.floor(this.y), rr
      }
      fract() {
        return new Nr(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(rr) {
        return rr.x = this.x - Math.floor(this.x), rr.y = this.y - Math.floor(this.y), rr
      }
      rotate(rr) {
        return this.rotateToRef(rr, new Nr)
      }
      rotateToRef(rr, Lr) {
        const tr = Math.cos(rr),
          pr = Math.sin(rr);
        return Lr.x = tr * this.x - pr * this.y, Lr.y = pr * this.x + tr * this.y, Lr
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
      normalizeFromLength(rr) {
        return 0 === rr || 1 === rr ? this : this.scaleInPlace(1 / rr)
      }
      normalizeToNew() {
        const rr = new Nr;
        return this.normalizeToRef(rr), rr
      }
      normalizeToRef(rr) {
        const Lr = this.length();
        return 0 === Lr || 1 === Lr ? (rr.x = this.x, rr.y = this.y, rr) : this.scaleToRef(1 / Lr, rr)
      }
      clone() {
        return new Nr(this.x, this.y)
      }
      dot(rr) {
        return this.x * rr.x + this.y * rr.y
      }
      static Zero() {
        return new Nr(0, 0)
      }
      static One() {
        return new Nr(1, 1)
      }
      static Random() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Nr((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
      }
      static RandomToRef() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).jtr((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
      }
      static get ZeroReadOnly() {
        return Nr._ZeroReadOnly
      }
      static FromArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Nr(rr[Lr], rr[Lr + 1])
      }
      static FromArrayToRef(rr, Lr, tr) {
        return tr.x = rr[Lr], tr.y = rr[Lr + 1], tr
      }
      static FromFloatsToRef(rr, Lr, tr) {
        return tr.jtr(rr, Lr), tr
      }
      static CatmullRom(rr, Lr, tr, pr, sr) {
        const Kr = sr * sr,
          Cr = sr * Kr,
          br = .5 * (2 * Lr.x + (-rr.x + tr.x) * sr + (2 * rr.x - 5 * Lr.x + 4 * tr.x - pr.x) * Kr + (-rr.x + 3 * Lr.x - 3 * tr.x + pr.x) * Cr),
          kr = .5 * (2 * Lr.y + (-rr.y + tr.y) * sr + (2 * rr.y - 5 * Lr.y + 4 * tr.y - pr.y) * Kr + (-rr.y + 3 * Lr.y - 3 * tr.y + pr.y) * Cr);
        return new Nr(br, kr)
      }
      static ClampToRef(rr, Lr, tr, pr) {
        return pr.x = (0, br.Clamp)(rr.x, Lr.x, tr.x), pr.y = (0, br.Clamp)(rr.y, Lr.y, tr.y), pr
      }
      static Clamp(rr, Lr, tr) {
        const pr = (0, br.Clamp)(rr.x, Lr.x, tr.x),
          sr = (0, br.Clamp)(rr.y, Lr.y, tr.y);
        return new Nr(pr, sr)
      }
      static Hermite(rr, Lr, tr, pr, sr) {
        const Kr = sr * sr,
          Cr = sr * Kr,
          br = 2 * Cr - 3 * Kr + 1,
          kr = -2 * Cr + 3 * Kr,
          Sr = Cr - 2 * Kr + sr,
          Rr = Cr - Kr,
          yr = rr.x * br + tr.x * kr + Lr.x * Sr + pr.x * Rr,
          qr = rr.y * br + tr.y * kr + Lr.y * Sr + pr.y * Rr;
        return new Nr(yr, qr)
      }
      static Hermite1stDerivative(rr, Lr, tr, pr, sr) {
        return this.Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, new Nr)
      }
      static Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr) {
        const Cr = sr * sr;
        return Kr.x = 6 * (Cr - sr) * rr.x + (3 * Cr - 4 * sr + 1) * Lr.x + 6 * (-Cr + sr) * tr.x + (3 * Cr - 2 * sr) * pr.x, Kr.y = 6 * (Cr - sr) * rr.y + (3 * Cr - 4 * sr + 1) * Lr.y + 6 * (-Cr + sr) * tr.y + (3 * Cr - 2 * sr) * pr.y, Kr
      }
      static Lerp(rr, Lr, tr) {
        return Nr.LerpToRef(rr, Lr, tr, new Nr)
      }
      static LerpToRef(rr, Lr, tr, pr) {
        return pr.x = rr.x + (Lr.x - rr.x) * tr, pr.y = rr.y + (Lr.y - rr.y) * tr, pr
      }
      static Dot(rr, Lr) {
        return rr.x * Lr.x + rr.y * Lr.y
      }
      static Normalize(rr) {
        return Nr.NormalizeToRef(rr, new Nr)
      }
      static NormalizeToRef(rr, Lr) {
        return rr.normalizeToRef(Lr), Lr
      }
      static Minimize(rr, Lr) {
        const tr = rr.x < Lr.x ? rr.x : Lr.x,
          pr = rr.y < Lr.y ? rr.y : Lr.y;
        return new Nr(tr, pr)
      }
      static Maximize(rr, Lr) {
        const tr = rr.x > Lr.x ? rr.x : Lr.x,
          pr = rr.y > Lr.y ? rr.y : Lr.y;
        return new Nr(tr, pr)
      }
      static Transform(rr, Lr) {
        return Nr.TransformToRef(rr, Lr, new Nr)
      }
      static TransformToRef(rr, Lr, tr) {
        const pr = Lr.m,
          sr = rr.x * pr[0] + rr.y * pr[4] + pr[12],
          Kr = rr.x * pr[1] + rr.y * pr[5] + pr[13];
        return tr.x = sr, tr.y = Kr, tr
      }
      static PointInTriangle(rr, Lr, tr, pr) {
        const sr = .5 * (-tr.y * pr.x + Lr.y * (-tr.x + pr.x) + Lr.x * (tr.y - pr.y) + tr.x * pr.y),
          Kr = sr < 0 ? -1 : 1,
          Cr = (Lr.y * pr.x - Lr.x * pr.y + (pr.y - Lr.y) * rr.x + (Lr.x - pr.x) * rr.y) * Kr,
          br = (Lr.x * tr.y - Lr.y * tr.x + (Lr.y - tr.y) * rr.x + (tr.x - Lr.x) * rr.y) * Kr;
        return Cr > 0 && br > 0 && Cr + br < 2 * sr * Kr
      }
      static Distance(rr, Lr) {
        return Math.sqrt(Nr.DistanceSquared(rr, Lr))
      }
      static DistanceSquared(rr, Lr) {
        const tr = rr.x - Lr.x,
          pr = rr.y - Lr.y;
        return tr * tr + pr * pr
      }
      static Center(rr, Lr) {
        return Nr.CenterToRef(rr, Lr, new Nr)
      }
      static CenterToRef(rr, Lr, tr) {
        return tr.jtr((rr.x + Lr.x) / 2, (rr.y + Lr.y) / 2)
      }
      static DistanceOfPointFromSegment(rr, Lr, tr) {
        const pr = Nr.DistanceSquared(Lr, tr);
        if (0 === pr) return Nr.Distance(rr, Lr);
        const sr = tr.subtract(Lr),
          Kr = Math.max(0, Math.min(1, Nr.Dot(rr.subtract(Lr), sr) / pr)),
          Cr = Lr.add(sr.multiplyByFloats(Kr, Kr));
        return Nr.Distance(rr, Cr)
      }
    }
    Nr._V8PerformanceHack = new Nr(.5, .5), Nr._ZeroReadOnly = Nr.Zero();
    class yr {
      get x() {
        return this._x
      }
      set x(rr) {
        this._x = rr, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(rr) {
        this._y = rr, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(rr) {
        this._z = rr, this._isDirty = !0
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = rr, this._y = Lr, this._z = tr
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "ra"
      }
      getHashCode() {
        let rr = Rr(this._x);
        return rr = 397 * rr ^ Rr(this._y), rr = 397 * rr ^ Rr(this._z), rr
      }
      VKr() {
        return [this._x, this._y, this._z]
      }
      toArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rr[Lr] = this._x, rr[Lr + 1] = this._y, rr[Lr + 2] = this._z, this
      }
      aN(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return yr.FromArrayToRef(rr, Lr, this), this
      }
      toQuaternion() {
        return Br.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(rr) {
        return this._x += rr._x, this._y += rr._y, this._z += rr._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(rr, Lr, tr) {
        return this._x += rr, this._y += Lr, this._z += tr, this._isDirty = !0, this
      }
      add(rr) {
        return new yr(this._x + rr._x, this._y + rr._y, this._z + rr._z)
      }
      addToRef(rr, Lr) {
        return Lr._x = this._x + rr._x, Lr._y = this._y + rr._y, Lr._z = this._z + rr._z, Lr._isDirty = !0, Lr
      }
      rSr(rr) {
        return this._x -= rr._x, this._y -= rr._y, this._z -= rr._z, this._isDirty = !0, this
      }
      subtract(rr) {
        return new yr(this._x - rr._x, this._y - rr._y, this._z - rr._z)
      }
      subtractToRef(rr, Lr) {
        return this.subtractFromFloatsToRef(rr._x, rr._y, rr._z, Lr)
      }
      subtractFromFloats(rr, Lr, tr) {
        return new yr(this._x - rr, this._y - Lr, this._z - tr)
      }
      subtractFromFloatsToRef(rr, Lr, tr, pr) {
        return pr._x = this._x - rr, pr._y = this._y - Lr, pr._z = this._z - tr, pr._isDirty = !0, pr
      }
      ta() {
        return new yr(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(rr) {
        return rr._x = -1 * this._x, rr._y = -1 * this._y, rr._z = -1 * this._z, rr._isDirty = !0, rr
      }
      scaleInPlace(rr) {
        return this._x *= rr, this._y *= rr, this._z *= rr, this._isDirty = !0, this
      }
      scale(rr) {
        return new yr(this._x * rr, this._y * rr, this._z * rr)
      }
      scaleToRef(rr, Lr) {
        return Lr._x = this._x * rr, Lr._y = this._y * rr, Lr._z = this._z * rr, Lr._isDirty = !0, Lr
      }
      getNormalToRef(rr) {
        const Lr = this.length();
        let tr = Math.acos(this._y / Lr);
        const pr = Math.atan2(this._z, this._x);
        tr > Math.PI / 2 ? tr -= Math.PI / 2 : tr += Math.PI / 2;
        const sr = Lr * Math.sin(tr) * Math.cos(pr),
          Kr = Lr * Math.cos(tr),
          Cr = Lr * Math.sin(tr) * Math.sin(pr);
        return rr.set(sr, Kr, Cr), rr
      }
      applyRotationQuaternionToRef(rr, Lr) {
        const tr = this._x,
          pr = this._y,
          sr = this._z,
          Kr = rr._x,
          Cr = rr._y,
          br = rr._z,
          kr = rr._w,
          Sr = 2 * (Cr * sr - br * pr),
          Rr = 2 * (br * tr - Kr * sr),
          Nr = 2 * (Kr * pr - Cr * tr);
        return Lr._x = tr + kr * Sr + Cr * Nr - br * Rr, Lr._y = pr + kr * Rr + br * Sr - Kr * Nr, Lr._z = sr + kr * Nr + Kr * Rr - Cr * Sr, Lr._isDirty = !0, Lr
      }
      applyRotationQuaternionInPlace(rr) {
        return this.applyRotationQuaternionToRef(rr, this)
      }
      applyRotationQuaternion(rr) {
        return this.applyRotationQuaternionToRef(rr, new yr)
      }
      scaleAndAddToRef(rr, Lr) {
        return Lr._x += this._x * rr, Lr._y += this._y * rr, Lr._z += this._z * rr, Lr._isDirty = !0, Lr
      }
      projectOnPlane(rr, Lr) {
        return this.projectOnPlaneToRef(rr, Lr, new yr)
      }
      projectOnPlaneToRef(rr, Lr, tr) {
        const pr = rr.normal,
          sr = rr.d,
          Kr = er.ra[0];
        this.subtractToRef(Lr, Kr), Kr.normalize();
        const Cr = yr.Dot(Kr, pr);
        if (Math.abs(Cr) < 1e-10) tr.ILr(1 / 0);
        else {
          const rr = -(yr.Dot(Lr, pr) + sr) / Cr,
            br = Kr.scaleInPlace(rr);
          Lr.addToRef(br, tr)
        }
        return tr
      }
      equals(rr) {
        return rr && this._x === rr._x && this._y === rr._y && this._z === rr._z
      }
      equalsWithEpsilon(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
        return rr && (0, br.WithinEpsilon)(this._x, rr._x, Lr) && (0, br.WithinEpsilon)(this._y, rr._y, Lr) && (0, br.WithinEpsilon)(this._z, rr._z, Lr)
      }
      FSr(rr, Lr, tr) {
        return this._x === rr && this._y === Lr && this._z === tr
      }
      multiplyInPlace(rr) {
        return this._x *= rr._x, this._y *= rr._y, this._z *= rr._z, this._isDirty = !0, this
      }
      multiply(rr) {
        return this.multiplyByFloats(rr._x, rr._y, rr._z)
      }
      multiplyToRef(rr, Lr) {
        return Lr._x = this._x * rr._x, Lr._y = this._y * rr._y, Lr._z = this._z * rr._z, Lr._isDirty = !0, Lr
      }
      multiplyByFloats(rr, Lr, tr) {
        return new yr(this._x * rr, this._y * Lr, this._z * tr)
      }
      divide(rr) {
        return new yr(this._x / rr._x, this._y / rr._y, this._z / rr._z)
      }
      divideToRef(rr, Lr) {
        return Lr._x = this._x / rr._x, Lr._y = this._y / rr._y, Lr._z = this._z / rr._z, Lr._isDirty = !0, Lr
      }
      divideInPlace(rr) {
        return this._x = this._x / rr._x, this._y = this._y / rr._y, this._z = this._z / rr._z, this._isDirty = !0, this
      }
      minimizeInPlace(rr) {
        return this.minimizeInPlaceFromFloats(rr._x, rr._y, rr._z)
      }
      maximizeInPlace(rr) {
        return this.maximizeInPlaceFromFloats(rr._x, rr._y, rr._z)
      }
      minimizeInPlaceFromFloats(rr, Lr, tr) {
        return rr < this._x && (this.x = rr), Lr < this._y && (this.y = Lr), tr < this._z && (this.z = tr), this
      }
      maximizeInPlaceFromFloats(rr, Lr, tr) {
        return rr > this._x && (this.x = rr), Lr > this._y && (this.y = Lr), tr > this._z && (this.z = tr), this
      }
      isNonUniformWithinEpsilon(rr) {
        const Lr = Math.abs(this._x),
          tr = Math.abs(this._y);
        if (!(0, br.WithinEpsilon)(Lr, tr, rr)) return !0;
        const pr = Math.abs(this._z);
        return !(0, br.WithinEpsilon)(Lr, pr, rr) || !(0, br.WithinEpsilon)(tr, pr, rr)
      }
      get isNonUniform() {
        const rr = Math.abs(this._x);
        if (rr !== Math.abs(this._y)) return !0;
        return rr !== Math.abs(this._z)
      }
      floorToRef(rr) {
        return rr._x = Math.floor(this._x), rr._y = Math.floor(this._y), rr._z = Math.floor(this._z), rr._isDirty = !0, rr
      }
      floor() {
        return new yr(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(rr) {
        return rr._x = this._x - Math.floor(this._x), rr._y = this._y - Math.floor(this._y), rr._z = this._z - Math.floor(this._z), rr._isDirty = !0, rr
      }
      fract() {
        return new yr(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(rr) {
        if ("xyz" === (rr = rr.toLowerCase())) return this;
        const Lr = er.ra[0].gJ(this);
        return this.x = Lr[rr[0]], this.y = Lr[rr[1]], this.z = Lr[rr[2]], this
      }
      rotateByQuaternionToRef(rr, Lr) {
        return rr.toRotationMatrix(er.Matrix[0]), yr.TransformCoordinatesToRef(this, er.Matrix[0], Lr), Lr
      }
      rotateByQuaternionAroundPointToRef(rr, Lr, tr) {
        return this.subtractToRef(Lr, er.ra[0]), er.ra[0].rotateByQuaternionToRef(rr, er.ra[0]), Lr.addToRef(er.ra[0], tr), tr
      }
      cross(rr) {
        return yr.CrossToRef(this, rr, new yr)
      }
      normalizeFromLength(rr) {
        return 0 === rr || 1 === rr ? this : this.scaleInPlace(1 / rr)
      }
      normalizeToNew() {
        return this.normalizeToRef(new yr)
      }
      normalizeToRef(rr) {
        const Lr = this.length();
        return 0 === Lr || 1 === Lr ? (rr._x = this._x, rr._y = this._y, rr._z = this._z, rr._isDirty = !0, rr) : this.scaleToRef(1 / Lr, rr)
      }
      clone() {
        return new yr(this._x, this._y, this._z)
      }
      gJ(rr) {
        return this.jtr(rr._x, rr._y, rr._z)
      }
      jtr(rr, Lr, tr) {
        return this._x = rr, this._y = Lr, this._z = tr, this._isDirty = !0, this
      }
      set(rr, Lr, tr) {
        return this.jtr(rr, Lr, tr)
      }
      ILr(rr) {
        return this._x = this._y = this._z = rr, this._isDirty = !0, this
      }
      static GetClipFactor(rr, Lr, tr, pr) {
        const sr = yr.Dot(rr, tr);
        return (sr - pr) / (sr - yr.Dot(Lr, tr))
      }
      static GetAngleBetweenVectors(rr, Lr, tr) {
        const pr = rr.normalizeToRef(er.ra[1]),
          sr = Lr.normalizeToRef(er.ra[2]);
        let Kr = yr.Dot(pr, sr);
        Kr = (0, br.Clamp)(Kr, -1, 1);
        const Cr = Math.acos(Kr),
          kr = er.ra[3];
        return yr.CrossToRef(pr, sr, kr), yr.Dot(kr, tr) > 0 ? isNaN(Cr) ? 0 : Cr : isNaN(Cr) ? -Math.PI : -Math.acos(Kr)
      }
      static GetAngleBetweenVectorsOnPlane(rr, Lr, tr) {
        er.ra[0].gJ(rr);
        const pr = er.ra[0];
        er.ra[1].gJ(Lr);
        const sr = er.ra[1];
        er.ra[2].gJ(tr);
        const Kr = er.ra[2],
          Cr = er.ra[3],
          kr = er.ra[4];
        pr.normalize(), sr.normalize(), Kr.normalize(), yr.CrossToRef(Kr, pr, Cr), yr.CrossToRef(Cr, Kr, kr);
        const Sr = Math.atan2(yr.Dot(sr, Cr), yr.Dot(sr, kr));
        return (0, br.NormalizeRadians)(Sr)
      }
      static PitchYawRollToMoveBetweenPointsToRef(rr, Lr, tr) {
        const pr = Zr.ra[0];
        return Lr.subtractToRef(rr, pr), tr._y = Math.atan2(pr.x, pr.z) || 0, tr._x = Math.atan2(Math.sqrt(pr.x ** 2 + pr.z ** 2), pr.y) || 0, tr._z = 0, tr._isDirty = !0, tr
      }
      static PitchYawRollToMoveBetweenPoints(rr, Lr) {
        const tr = yr.Zero();
        return yr.PitchYawRollToMoveBetweenPointsToRef(rr, Lr, tr)
      }
      static SlerpToRef(rr, Lr, tr, sr) {
        tr = (0, br.Clamp)(tr, 0, 1);
        const Kr = er.ra[0],
          Cr = er.ra[1];
        Kr.gJ(rr);
        const kr = Kr.length();
        Kr.normalizeFromLength(kr), Cr.gJ(Lr);
        const Sr = Cr.length();
        Cr.normalizeFromLength(Sr);
        const Rr = yr.Dot(Kr, Cr);
        let Nr, qr;
        if (Rr < 1 - pr.b) {
          const rr = Math.acos(Rr),
            Lr = 1 / Math.sin(rr);
          Nr = Math.sin((1 - tr) * rr) * Lr, qr = Math.sin(tr * rr) * Lr
        } else Nr = 1 - tr, qr = tr;
        return Kr.scaleInPlace(Nr), Cr.scaleInPlace(qr), sr.gJ(Kr).addInPlace(Cr), sr.scaleInPlace((0, br.Lerp)(kr, Sr, tr)), sr
      }
      static SmoothToRef(rr, Lr, tr, pr, sr) {
        return yr.SlerpToRef(rr, Lr, 0 === pr ? 1 : tr / pr, sr), sr
      }
      static FromArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new yr(rr[Lr], rr[Lr + 1], rr[Lr + 2])
      }
      static FromFloatArray(rr, Lr) {
        return yr.FromArray(rr, Lr)
      }
      static FromArrayToRef(rr, Lr, tr) {
        return tr._x = rr[Lr], tr._y = rr[Lr + 1], tr._z = rr[Lr + 2], tr._isDirty = !0, tr
      }
      static FromFloatArrayToRef(rr, Lr, tr) {
        return yr.FromArrayToRef(rr, Lr, tr)
      }
      static FromFloatsToRef(rr, Lr, tr, pr) {
        return pr.jtr(rr, Lr, tr), pr
      }
      static Zero() {
        return new yr(0, 0, 0)
      }
      static One() {
        return new yr(1, 1, 1)
      }
      static Up() {
        return new yr(0, 1, 0)
      }
      static get UpReadOnly() {
        return yr._UpReadOnly
      }
      static get DownReadOnly() {
        return yr._DownReadOnly
      }
      static get RightReadOnly() {
        return yr._RightReadOnly
      }
      static get LeftReadOnly() {
        return yr._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return yr._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return yr._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return yr._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return yr._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return yr._ZeroReadOnly
      }
      static get OneReadOnly() {
        return yr._OneReadOnly
      }
      static Down() {
        return new yr(0, -1, 0)
      }
      static Forward() {
        return new yr(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new yr(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new yr(1, 0, 0)
      }
      static Left() {
        return new yr(-1, 0, 0)
      }
      static Random() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new yr((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
      }
      static RandomToRef() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).jtr((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
      }
      static TransformCoordinates(rr, Lr) {
        const tr = yr.Zero();
        return yr.TransformCoordinatesToRef(rr, Lr, tr), tr
      }
      static TransformCoordinatesToRef(rr, Lr, tr) {
        return yr.TransformCoordinatesFromFloatsToRef(rr._x, rr._y, rr._z, Lr, tr), tr
      }
      static TransformCoordinatesFromFloatsToRef(rr, Lr, tr, pr, sr) {
        const Kr = pr.m,
          Cr = rr * Kr[0] + Lr * Kr[4] + tr * Kr[8] + Kr[12],
          br = rr * Kr[1] + Lr * Kr[5] + tr * Kr[9] + Kr[13],
          kr = rr * Kr[2] + Lr * Kr[6] + tr * Kr[10] + Kr[14],
          Sr = 1 / (rr * Kr[3] + Lr * Kr[7] + tr * Kr[11] + Kr[15]);
        return sr._x = Cr * Sr, sr._y = br * Sr, sr._z = kr * Sr, sr._isDirty = !0, sr
      }
      static TransformNormal(rr, Lr) {
        const tr = yr.Zero();
        return yr.TransformNormalToRef(rr, Lr, tr), tr
      }
      static TransformNormalToRef(rr, Lr, tr) {
        return this.TransformNormalFromFloatsToRef(rr._x, rr._y, rr._z, Lr, tr), tr
      }
      static TransformNormalFromFloatsToRef(rr, Lr, tr, pr, sr) {
        const Kr = pr.m;
        return sr._x = rr * Kr[0] + Lr * Kr[4] + tr * Kr[8], sr._y = rr * Kr[1] + Lr * Kr[5] + tr * Kr[9], sr._z = rr * Kr[2] + Lr * Kr[6] + tr * Kr[10], sr._isDirty = !0, sr
      }
      static CatmullRom(rr, Lr, tr, pr, sr) {
        const Kr = sr * sr,
          Cr = sr * Kr,
          br = .5 * (2 * Lr._x + (-rr._x + tr._x) * sr + (2 * rr._x - 5 * Lr._x + 4 * tr._x - pr._x) * Kr + (-rr._x + 3 * Lr._x - 3 * tr._x + pr._x) * Cr),
          kr = .5 * (2 * Lr._y + (-rr._y + tr._y) * sr + (2 * rr._y - 5 * Lr._y + 4 * tr._y - pr._y) * Kr + (-rr._y + 3 * Lr._y - 3 * tr._y + pr._y) * Cr),
          Sr = .5 * (2 * Lr._z + (-rr._z + tr._z) * sr + (2 * rr._z - 5 * Lr._z + 4 * tr._z - pr._z) * Kr + (-rr._z + 3 * Lr._z - 3 * tr._z + pr._z) * Cr);
        return new yr(br, kr, Sr)
      }
      static Clamp(rr, Lr, tr) {
        const pr = new yr;
        return yr.ClampToRef(rr, Lr, tr, pr), pr
      }
      static ClampToRef(rr, Lr, tr, pr) {
        let sr = rr._x;
        sr = sr > tr._x ? tr._x : sr, sr = sr < Lr._x ? Lr._x : sr;
        let Kr = rr._y;
        Kr = Kr > tr._y ? tr._y : Kr, Kr = Kr < Lr._y ? Lr._y : Kr;
        let Cr = rr._z;
        return Cr = Cr > tr._z ? tr._z : Cr, Cr = Cr < Lr._z ? Lr._z : Cr, pr.jtr(sr, Kr, Cr), pr
      }
      static CheckExtends(rr, Lr, tr) {
        Lr.minimizeInPlace(rr), tr.maximizeInPlace(rr)
      }
      static Hermite(rr, Lr, tr, pr, sr) {
        const Kr = sr * sr,
          Cr = sr * Kr,
          br = 2 * Cr - 3 * Kr + 1,
          kr = -2 * Cr + 3 * Kr,
          Sr = Cr - 2 * Kr + sr,
          Rr = Cr - Kr,
          Nr = rr._x * br + tr._x * kr + Lr._x * Sr + pr._x * Rr,
          qr = rr._y * br + tr._y * kr + Lr._y * Sr + pr._y * Rr,
          Br = rr._z * br + tr._z * kr + Lr._z * Sr + pr._z * Rr;
        return new yr(Nr, qr, Br)
      }
      static Hermite1stDerivative(rr, Lr, tr, pr, sr) {
        const Kr = new yr;
        return this.Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr), Kr
      }
      static Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr) {
        const Cr = sr * sr;
        return Kr._x = 6 * (Cr - sr) * rr._x + (3 * Cr - 4 * sr + 1) * Lr._x + 6 * (-Cr + sr) * tr._x + (3 * Cr - 2 * sr) * pr._x, Kr._y = 6 * (Cr - sr) * rr._y + (3 * Cr - 4 * sr + 1) * Lr._y + 6 * (-Cr + sr) * tr._y + (3 * Cr - 2 * sr) * pr._y, Kr._z = 6 * (Cr - sr) * rr._z + (3 * Cr - 4 * sr + 1) * Lr._z + 6 * (-Cr + sr) * tr._z + (3 * Cr - 2 * sr) * pr._z, Kr._isDirty = !0, Kr
      }
      static Lerp(rr, Lr, tr) {
        const pr = new yr(0, 0, 0);
        return yr.LerpToRef(rr, Lr, tr, pr), pr
      }
      static LerpToRef(rr, Lr, tr, pr) {
        return pr._x = rr._x + (Lr._x - rr._x) * tr, pr._y = rr._y + (Lr._y - rr._y) * tr, pr._z = rr._z + (Lr._z - rr._z) * tr, pr._isDirty = !0, pr
      }
      static Dot(rr, Lr) {
        return rr._x * Lr._x + rr._y * Lr._y + rr._z * Lr._z
      }
      dot(rr) {
        return this._x * rr._x + this._y * rr._y + this._z * rr._z
      }
      static Cross(rr, Lr) {
        const tr = new yr;
        return yr.CrossToRef(rr, Lr, tr), tr
      }
      static CrossToRef(rr, Lr, tr) {
        const pr = rr._y * Lr._z - rr._z * Lr._y,
          sr = rr._z * Lr._x - rr._x * Lr._z,
          Kr = rr._x * Lr._y - rr._y * Lr._x;
        return tr.jtr(pr, sr, Kr), tr
      }
      static Normalize(rr) {
        const Lr = yr.Zero();
        return yr.NormalizeToRef(rr, Lr), Lr
      }
      static NormalizeToRef(rr, Lr) {
        return rr.normalizeToRef(Lr), Lr
      }
      static Project(rr, Lr, tr, pr) {
        const sr = new yr;
        return yr.ProjectToRef(rr, Lr, tr, pr, sr), sr
      }
      static ProjectToRef(rr, Lr, tr, pr, sr) {
        const Kr = pr.width,
          br = pr.height,
          kr = pr.x,
          Sr = pr.y,
          Rr = er.Matrix[1],
          Nr = Cr.c.LastCreatedEngine?.isNDCHalfZRange,
          qr = Nr ? 1 : .5,
          Br = Nr ? 0 : .5;
        ar.FromValuesToRef(Kr / 2, 0, 0, 0, 0, -br / 2, 0, 0, 0, 0, qr, 0, kr + Kr / 2, br / 2 + Sr, Br, 1, Rr);
        const Zr = er.Matrix[0];
        return Lr.multiplyToRef(tr, Zr), Zr.multiplyToRef(Rr, Zr), yr.TransformCoordinatesToRef(rr, Zr, sr), sr
      }
      static Reflect(rr, Lr) {
        return this.ReflectToRef(rr, Lr, new yr)
      }
      static ReflectToRef(rr, Lr, tr) {
        const pr = Zr.ra[0];
        return pr.gJ(Lr).scaleInPlace(2 * yr.Dot(rr, Lr)), tr.gJ(rr).rSr(pr)
      }
      static UnprojectFromTransform(rr, Lr, tr, pr, sr) {
        return this.Unproject(rr, Lr, tr, pr, sr, ar.IdentityReadOnly)
      }
      static Unproject(rr, Lr, tr, pr, sr, Kr) {
        const Cr = new yr;
        return yr.UnprojectToRef(rr, Lr, tr, pr, sr, Kr, Cr), Cr
      }
      static UnprojectToRef(rr, Lr, tr, pr, sr, Kr, Cr) {
        return yr.UnprojectFloatsToRef(rr._x, rr._y, rr._z, Lr, tr, pr, sr, Kr, Cr), Cr
      }
      static UnprojectFloatsToRef(rr, Lr, tr, pr, sr, Kr, br, kr, Sr) {
        const Rr = er.Matrix[0];
        Kr.multiplyToRef(br, Rr), Rr.multiplyToRef(kr, Rr), Rr.invert();
        const Nr = er.ra[0];
        return Nr.x = rr / pr * 2 - 1, Nr.y = -(Lr / sr * 2 - 1), Cr.c.LastCreatedEngine?.isNDCHalfZRange ? Nr.z = tr : Nr.z = 2 * tr - 1, yr.TransformCoordinatesToRef(Nr, Rr, Sr), Sr
      }
      static Minimize(rr, Lr) {
        const tr = new yr;
        return tr.gJ(rr), tr.minimizeInPlace(Lr), tr
      }
      static Maximize(rr, Lr) {
        const tr = new yr;
        return tr.gJ(rr), tr.maximizeInPlace(Lr), tr
      }
      static Distance(rr, Lr) {
        return Math.sqrt(yr.DistanceSquared(rr, Lr))
      }
      static DistanceSquared(rr, Lr) {
        const tr = rr._x - Lr._x,
          pr = rr._y - Lr._y,
          sr = rr._z - Lr._z;
        return tr * tr + pr * pr + sr * sr
      }
      static ProjectOnTriangleToRef(rr, Lr, tr, sr, Kr) {
        const Cr = er.ra[0],
          kr = er.ra[1],
          Sr = er.ra[2],
          Rr = er.ra[3],
          Nr = er.ra[4];
        tr.subtractToRef(Lr, Cr), sr.subtractToRef(Lr, kr), sr.subtractToRef(tr, Sr);
        const qr = Cr.length(),
          Br = kr.length(),
          ar = Sr.length();
        if (qr < pr.b || Br < pr.b || ar < pr.b) return Kr.gJ(Lr), yr.Distance(rr, Lr);
        rr.subtractToRef(Lr, Nr), yr.CrossToRef(Cr, kr, Rr);
        const Zr = Rr.length();
        if (Zr < pr.b) return Kr.gJ(Lr), yr.Distance(rr, Lr);
        Rr.normalizeFromLength(Zr);
        let vr = Nr.length();
        if (vr < pr.b) return Kr.gJ(Lr), 0;
        Nr.normalizeFromLength(vr);
        const wr = yr.Dot(Rr, Nr),
          xr = er.ra[5],
          jr = er.ra[6];
        xr.gJ(Rr).scaleInPlace(-vr * wr), jr.gJ(rr).addInPlace(xr);
        const gr = er.ra[4],
          cr = er.ra[5],
          lr = er.ra[7],
          fr = er.ra[8];
        gr.gJ(Cr).scaleInPlace(1 / qr), fr.gJ(kr).scaleInPlace(1 / Br), gr.addInPlace(fr).scaleInPlace(-1), cr.gJ(Cr).scaleInPlace(-1 / qr), fr.gJ(Sr).scaleInPlace(1 / ar), cr.addInPlace(fr).scaleInPlace(-1), lr.gJ(Sr).scaleInPlace(-1 / ar), fr.gJ(kr).scaleInPlace(-1 / Br), lr.addInPlace(fr).scaleInPlace(-1);
        const ur = er.ra[9];
        let Hr;
        ur.gJ(jr).rSr(Lr), yr.CrossToRef(gr, ur, fr), Hr = yr.Dot(fr, Rr);
        const Er = Hr;
        ur.gJ(jr).rSr(tr), yr.CrossToRef(cr, ur, fr), Hr = yr.Dot(fr, Rr);
        const Yr = Hr;
        ur.gJ(jr).rSr(sr), yr.CrossToRef(lr, ur, fr), Hr = yr.Dot(fr, Rr);
        const Fr = Hr,
          ir = er.ra[10];
        let nr, Dr;
        Er > 0 && Yr < 0 ? (ir.gJ(Cr), nr = Lr, Dr = tr) : Yr > 0 && Fr < 0 ? (ir.gJ(Sr), nr = tr, Dr = sr) : (ir.gJ(kr).scaleInPlace(-1), nr = sr, Dr = Lr);
        const Tr = er.ra[9],
          Jr = er.ra[4];
        nr.subtractToRef(jr, fr), Dr.subtractToRef(jr, Tr), yr.CrossToRef(fr, Tr, Jr);
        if (!(yr.Dot(Jr, Rr) < 0)) return Kr.gJ(jr), Math.abs(vr * wr);
        const Wr = er.ra[5];
        yr.CrossToRef(ir, Jr, Wr), Wr.normalize();
        const Pr = er.ra[9];
        Pr.gJ(nr).rSr(jr);
        const or = Pr.length();
        if (or < pr.b) return Kr.gJ(nr), yr.Distance(rr, nr);
        Pr.normalizeFromLength(or);
        const Or = yr.Dot(Wr, Pr),
          Ar = er.ra[7];
        Ar.gJ(jr).addInPlace(Wr.scaleInPlace(or * Or)), fr.gJ(Ar).rSr(nr), vr = ir.length(), ir.normalizeFromLength(vr);
        let dr = yr.Dot(fr, ir) / Math.max(vr, pr.b);
        return dr = (0, br.Clamp)(dr, 0, 1), Ar.gJ(nr).addInPlace(ir.scaleInPlace(dr * vr)), Kr.gJ(Ar), yr.Distance(rr, Ar)
      }
      static Center(rr, Lr) {
        return yr.CenterToRef(rr, Lr, yr.Zero())
      }
      static CenterToRef(rr, Lr, tr) {
        return tr.jtr((rr._x + Lr._x) / 2, (rr._y + Lr._y) / 2, (rr._z + Lr._z) / 2)
      }
      static RotationFromAxis(rr, Lr, tr) {
        const pr = new yr;
        return yr.RotationFromAxisToRef(rr, Lr, tr, pr), pr
      }
      static RotationFromAxisToRef(rr, Lr, tr, pr) {
        const sr = er.Quaternion[0];
        return Br.RotationQuaternionFromAxisToRef(rr, Lr, tr, sr), sr.toEulerAnglesToRef(pr), pr
      }
    }
    yr._V8PerformanceHack = new yr(.5, .5, .5), yr._UpReadOnly = yr.Up(), yr._DownReadOnly = yr.Down(), yr._LeftHandedForwardReadOnly = yr.Forward(!1), yr._RightHandedForwardReadOnly = yr.Forward(!0), yr._LeftHandedBackwardReadOnly = yr.Backward(!1), yr._RightHandedBackwardReadOnly = yr.Backward(!0), yr._RightReadOnly = yr.Right(), yr._LeftReadOnly = yr.Left(), yr._ZeroReadOnly = yr.Zero(), yr._OneReadOnly = yr.One();
    class qr {
      get x() {
        return this._x
      }
      set x(rr) {
        this._x = rr, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(rr) {
        this._y = rr, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(rr) {
        this._z = rr, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(rr) {
        this._w = rr, this._isDirty = !0
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = rr, this._y = Lr, this._z = tr, this._w = pr
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let rr = Rr(this._x);
        return rr = 397 * rr ^ Rr(this._y), rr = 397 * rr ^ Rr(this._z), rr = 397 * rr ^ Rr(this._w), rr
      }
      VKr() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(rr, Lr) {
        return void 0 === Lr && (Lr = 0), rr[Lr] = this._x, rr[Lr + 1] = this._y, rr[Lr + 2] = this._z, rr[Lr + 3] = this._w, this
      }
      aN(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return qr.FromArrayToRef(rr, Lr, this), this
      }
      addInPlace(rr) {
        return this.x += rr._x, this.y += rr._y, this.z += rr._z, this.w += rr._w, this
      }
      addInPlaceFromFloats(rr, Lr, tr, pr) {
        return this.x += rr, this.y += Lr, this.z += tr, this.w += pr, this
      }
      add(rr) {
        return new qr(this._x + rr.x, this._y + rr.y, this._z + rr.z, this._w + rr.w)
      }
      addToRef(rr, Lr) {
        return Lr.x = this._x + rr.x, Lr.y = this._y + rr.y, Lr.z = this._z + rr.z, Lr.w = this._w + rr.w, Lr
      }
      rSr(rr) {
        return this.x -= rr.x, this.y -= rr.y, this.z -= rr.z, this.w -= rr.w, this
      }
      subtract(rr) {
        return new qr(this._x - rr.x, this._y - rr.y, this._z - rr.z, this._w - rr.w)
      }
      subtractToRef(rr, Lr) {
        return Lr.x = this._x - rr.x, Lr.y = this._y - rr.y, Lr.z = this._z - rr.z, Lr.w = this._w - rr.w, Lr
      }
      subtractFromFloats(rr, Lr, tr, pr) {
        return new qr(this._x - rr, this._y - Lr, this._z - tr, this._w - pr)
      }
      subtractFromFloatsToRef(rr, Lr, tr, pr, sr) {
        return sr.x = this._x - rr, sr.y = this._y - Lr, sr.z = this._z - tr, sr.w = this._w - pr, sr
      }
      ta() {
        return new qr(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(rr) {
        return rr.x = -this._x, rr.y = -this._y, rr.z = -this._z, rr.w = -this._w, rr
      }
      scaleInPlace(rr) {
        return this.x *= rr, this.y *= rr, this.z *= rr, this.w *= rr, this
      }
      scale(rr) {
        return new qr(this._x * rr, this._y * rr, this._z * rr, this._w * rr)
      }
      scaleToRef(rr, Lr) {
        return Lr.x = this._x * rr, Lr.y = this._y * rr, Lr.z = this._z * rr, Lr.w = this._w * rr, Lr
      }
      scaleAndAddToRef(rr, Lr) {
        return Lr.x += this._x * rr, Lr.y += this._y * rr, Lr.z += this._z * rr, Lr.w += this._w * rr, Lr
      }
      equals(rr) {
        return rr && this._x === rr.x && this._y === rr.y && this._z === rr.z && this._w === rr.w
      }
      equalsWithEpsilon(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
        return rr && (0, br.WithinEpsilon)(this._x, rr.x, Lr) && (0, br.WithinEpsilon)(this._y, rr.y, Lr) && (0, br.WithinEpsilon)(this._z, rr.z, Lr) && (0, br.WithinEpsilon)(this._w, rr.w, Lr)
      }
      FSr(rr, Lr, tr, pr) {
        return this._x === rr && this._y === Lr && this._z === tr && this._w === pr
      }
      multiplyInPlace(rr) {
        return this.x *= rr.x, this.y *= rr.y, this.z *= rr.z, this.w *= rr.w, this
      }
      multiply(rr) {
        return new qr(this._x * rr.x, this._y * rr.y, this._z * rr.z, this._w * rr.w)
      }
      multiplyToRef(rr, Lr) {
        return Lr.x = this._x * rr.x, Lr.y = this._y * rr.y, Lr.z = this._z * rr.z, Lr.w = this._w * rr.w, Lr
      }
      multiplyByFloats(rr, Lr, tr, pr) {
        return new qr(this._x * rr, this._y * Lr, this._z * tr, this._w * pr)
      }
      divide(rr) {
        return new qr(this._x / rr.x, this._y / rr.y, this._z / rr.z, this._w / rr.w)
      }
      divideToRef(rr, Lr) {
        return Lr.x = this._x / rr.x, Lr.y = this._y / rr.y, Lr.z = this._z / rr.z, Lr.w = this._w / rr.w, Lr
      }
      divideInPlace(rr) {
        return this.divideToRef(rr, this)
      }
      minimizeInPlace(rr) {
        return rr.x < this._x && (this.x = rr.x), rr.y < this._y && (this.y = rr.y), rr.z < this._z && (this.z = rr.z), rr.w < this._w && (this.w = rr.w), this
      }
      maximizeInPlace(rr) {
        return rr.x > this._x && (this.x = rr.x), rr.y > this._y && (this.y = rr.y), rr.z > this._z && (this.z = rr.z), rr.w > this._w && (this.w = rr.w), this
      }
      minimizeInPlaceFromFloats(rr, Lr, tr, pr) {
        return this.x = Math.min(rr, this._x), this.y = Math.min(Lr, this._y), this.z = Math.min(tr, this._z), this.w = Math.min(pr, this._w), this
      }
      maximizeInPlaceFromFloats(rr, Lr, tr, pr) {
        return this.x = Math.max(rr, this._x), this.y = Math.max(Lr, this._y), this.z = Math.max(tr, this._z), this.w = Math.max(pr, this._w), this
      }
      floorToRef(rr) {
        return rr.x = Math.floor(this._x), rr.y = Math.floor(this._y), rr.z = Math.floor(this._z), rr.w = Math.floor(this._w), rr
      }
      floor() {
        return new qr(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(rr) {
        return rr.x = this._x - Math.floor(this._x), rr.y = this._y - Math.floor(this._y), rr.z = this._z - Math.floor(this._z), rr.w = this._w - Math.floor(this._w), rr
      }
      fract() {
        return new qr(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(rr) {
        return 0 === rr || 1 === rr ? this : this.scaleInPlace(1 / rr)
      }
      normalizeToNew() {
        return this.normalizeToRef(new qr)
      }
      normalizeToRef(rr) {
        const Lr = this.length();
        return 0 === Lr || 1 === Lr ? (rr.x = this._x, rr.y = this._y, rr.z = this._z, rr.w = this._w, rr) : this.scaleToRef(1 / Lr, rr)
      }
      toVector3() {
        return new yr(this._x, this._y, this._z)
      }
      clone() {
        return new qr(this._x, this._y, this._z, this._w)
      }
      gJ(rr) {
        return this.x = rr.x, this.y = rr.y, this.z = rr.z, this.w = rr.w, this
      }
      jtr(rr, Lr, tr, pr) {
        return this.x = rr, this.y = Lr, this.z = tr, this.w = pr, this
      }
      set(rr, Lr, tr, pr) {
        return this.jtr(rr, Lr, tr, pr)
      }
      ILr(rr) {
        return this.x = this.y = this.z = this.w = rr, this
      }
      dot(rr) {
        return this._x * rr.x + this._y * rr.y + this._z * rr.z + this._w * rr.w
      }
      static FromArray(rr, Lr) {
        return Lr || (Lr = 0), new qr(rr[Lr], rr[Lr + 1], rr[Lr + 2], rr[Lr + 3])
      }
      static FromArrayToRef(rr, Lr, tr) {
        return tr.x = rr[Lr], tr.y = rr[Lr + 1], tr.z = rr[Lr + 2], tr.w = rr[Lr + 3], tr
      }
      static FromFloatArrayToRef(rr, Lr, tr) {
        return qr.FromArrayToRef(rr, Lr, tr), tr
      }
      static FromFloatsToRef(rr, Lr, tr, pr, sr) {
        return sr.x = rr, sr.y = Lr, sr.z = tr, sr.w = pr, sr
      }
      static Zero() {
        return new qr(0, 0, 0, 0)
      }
      static One() {
        return new qr(1, 1, 1, 1)
      }
      static Random() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new qr((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
      }
      static RandomToRef() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        return tr.x = (0, br.RandomRange)(rr, Lr), tr.y = (0, br.RandomRange)(rr, Lr), tr.z = (0, br.RandomRange)(rr, Lr), tr.w = (0, br.RandomRange)(rr, Lr), tr
      }
      static Clamp(rr, Lr, tr) {
        return qr.ClampToRef(rr, Lr, tr, new qr)
      }
      static ClampToRef(rr, Lr, tr, pr) {
        return pr.x = (0, br.Clamp)(rr.x, Lr.x, tr.x), pr.y = (0, br.Clamp)(rr.y, Lr.y, tr.y), pr.z = (0, br.Clamp)(rr.z, Lr.z, tr.z), pr.w = (0, br.Clamp)(rr.w, Lr.w, tr.w), pr
      }
      static CheckExtends(rr, Lr, tr) {
        Lr.minimizeInPlace(rr), tr.maximizeInPlace(rr)
      }
      static get ZeroReadOnly() {
        return qr._ZeroReadOnly
      }
      static Normalize(rr) {
        return qr.NormalizeToRef(rr, new qr)
      }
      static NormalizeToRef(rr, Lr) {
        return rr.normalizeToRef(Lr), Lr
      }
      static Minimize(rr, Lr) {
        const tr = new qr;
        return tr.gJ(rr), tr.minimizeInPlace(Lr), tr
      }
      static Maximize(rr, Lr) {
        const tr = new qr;
        return tr.gJ(rr), tr.maximizeInPlace(Lr), tr
      }
      static Distance(rr, Lr) {
        return Math.sqrt(qr.DistanceSquared(rr, Lr))
      }
      static DistanceSquared(rr, Lr) {
        const tr = rr.x - Lr.x,
          pr = rr.y - Lr.y,
          sr = rr.z - Lr.z,
          Kr = rr.w - Lr.w;
        return tr * tr + pr * pr + sr * sr + Kr * Kr
      }
      static Center(rr, Lr) {
        return qr.CenterToRef(rr, Lr, new qr)
      }
      static CenterToRef(rr, Lr, tr) {
        return tr.x = (rr.x + Lr.x) / 2, tr.y = (rr.y + Lr.y) / 2, tr.z = (rr.z + Lr.z) / 2, tr.w = (rr.w + Lr.w) / 2, tr
      }
      static TransformCoordinates(rr, Lr) {
        return qr.TransformCoordinatesToRef(rr, Lr, new qr)
      }
      static TransformCoordinatesToRef(rr, Lr, tr) {
        return qr.TransformCoordinatesFromFloatsToRef(rr._x, rr._y, rr._z, Lr, tr), tr
      }
      static TransformCoordinatesFromFloatsToRef(rr, Lr, tr, pr, sr) {
        const Kr = pr.m,
          Cr = rr * Kr[0] + Lr * Kr[4] + tr * Kr[8] + Kr[12],
          br = rr * Kr[1] + Lr * Kr[5] + tr * Kr[9] + Kr[13],
          kr = rr * Kr[2] + Lr * Kr[6] + tr * Kr[10] + Kr[14],
          Sr = rr * Kr[3] + Lr * Kr[7] + tr * Kr[11] + Kr[15];
        return sr.x = Cr, sr.y = br, sr.z = kr, sr.w = Sr, sr
      }
      static TransformNormal(rr, Lr) {
        return qr.TransformNormalToRef(rr, Lr, new qr)
      }
      static TransformNormalToRef(rr, Lr, tr) {
        const pr = Lr.m,
          sr = rr.x * pr[0] + rr.y * pr[4] + rr.z * pr[8],
          Kr = rr.x * pr[1] + rr.y * pr[5] + rr.z * pr[9],
          Cr = rr.x * pr[2] + rr.y * pr[6] + rr.z * pr[10];
        return tr.x = sr, tr.y = Kr, tr.z = Cr, tr.w = rr.w, tr
      }
      static TransformNormalFromFloatsToRef(rr, Lr, tr, pr, sr, Kr) {
        const Cr = sr.m;
        return Kr.x = rr * Cr[0] + Lr * Cr[4] + tr * Cr[8], Kr.y = rr * Cr[1] + Lr * Cr[5] + tr * Cr[9], Kr.z = rr * Cr[2] + Lr * Cr[6] + tr * Cr[10], Kr.w = pr, Kr
      }
      static FromVector3(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new qr(rr._x, rr._y, rr._z, Lr)
      }
      static Dot(rr, Lr) {
        return rr.x * Lr.x + rr.y * Lr.y + rr.z * Lr.z + rr.w * Lr.w
      }
    }
    qr._V8PerformanceHack = new qr(.5, .5, .5, .5), qr._ZeroReadOnly = qr.Zero();
    class Br {
      get x() {
        return this._x
      }
      set x(rr) {
        this._x = rr, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(rr) {
        this._y = rr, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(rr) {
        this._z = rr, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(rr) {
        this._w = rr, this._isDirty = !0
      }
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = rr, this._y = Lr, this._z = tr, this._w = pr
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let rr = Rr(this._x);
        return rr = 397 * rr ^ Rr(this._y), rr = 397 * rr ^ Rr(this._z), rr = 397 * rr ^ Rr(this._w), rr
      }
      VKr() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rr[Lr] = this._x, rr[Lr + 1] = this._y, rr[Lr + 2] = this._z, rr[Lr + 3] = this._w, this
      }
      aN(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Br.FromArrayToRef(rr, Lr, this)
      }
      equals(rr) {
        return rr && this._x === rr._x && this._y === rr._y && this._z === rr._z && this._w === rr._w
      }
      equalsWithEpsilon(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
        return rr && (0, br.WithinEpsilon)(this._x, rr._x, Lr) && (0, br.WithinEpsilon)(this._y, rr._y, Lr) && (0, br.WithinEpsilon)(this._z, rr._z, Lr) && (0, br.WithinEpsilon)(this._w, rr._w, Lr)
      }
      isApprox(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
        return rr && ((0, br.WithinEpsilon)(this._x, rr._x, Lr) && (0, br.WithinEpsilon)(this._y, rr._y, Lr) && (0, br.WithinEpsilon)(this._z, rr._z, Lr) && (0, br.WithinEpsilon)(this._w, rr._w, Lr) || (0, br.WithinEpsilon)(this._x, -rr._x, Lr) && (0, br.WithinEpsilon)(this._y, -rr._y, Lr) && (0, br.WithinEpsilon)(this._z, -rr._z, Lr) && (0, br.WithinEpsilon)(this._w, -rr._w, Lr))
      }
      clone() {
        return new Br(this._x, this._y, this._z, this._w)
      }
      gJ(rr) {
        return this._x = rr._x, this._y = rr._y, this._z = rr._z, this._w = rr._w, this._isDirty = !0, this
      }
      jtr(rr, Lr, tr, pr) {
        return this._x = rr, this._y = Lr, this._z = tr, this._w = pr, this._isDirty = !0, this
      }
      set(rr, Lr, tr, pr) {
        return this.jtr(rr, Lr, tr, pr)
      }
      ILr(rr) {
        return this.jtr(rr, rr, rr, rr)
      }
      add(rr) {
        return new Br(this._x + rr._x, this._y + rr._y, this._z + rr._z, this._w + rr._w)
      }
      addInPlace(rr) {
        return this._x += rr._x, this._y += rr._y, this._z += rr._z, this._w += rr._w, this._isDirty = !0, this
      }
      addToRef(rr, Lr) {
        return Lr._x = this._x + rr._x, Lr._y = this._y + rr._y, Lr._z = this._z + rr._z, Lr._w = this._w + rr._w, Lr._isDirty = !0, Lr
      }
      addInPlaceFromFloats(rr, Lr, tr, pr) {
        return this._x += rr, this._y += Lr, this._z += tr, this._w += pr, this._isDirty = !0, this
      }
      subtractToRef(rr, Lr) {
        return Lr._x = this._x - rr._x, Lr._y = this._y - rr._y, Lr._z = this._z - rr._z, Lr._w = this._w - rr._w, Lr._isDirty = !0, Lr
      }
      subtractFromFloats(rr, Lr, tr, pr) {
        return this.subtractFromFloatsToRef(rr, Lr, tr, pr, new Br)
      }
      subtractFromFloatsToRef(rr, Lr, tr, pr, sr) {
        return sr._x = this._x - rr, sr._y = this._y - Lr, sr._z = this._z - tr, sr._w = this._w - pr, sr._isDirty = !0, sr
      }
      subtract(rr) {
        return new Br(this._x - rr._x, this._y - rr._y, this._z - rr._z, this._w - rr._w)
      }
      rSr(rr) {
        return this._x -= rr._x, this._y -= rr._y, this._z -= rr._z, this._w -= rr._w, this._isDirty = !0, this
      }
      scale(rr) {
        return new Br(this._x * rr, this._y * rr, this._z * rr, this._w * rr)
      }
      scaleToRef(rr, Lr) {
        return Lr._x = this._x * rr, Lr._y = this._y * rr, Lr._z = this._z * rr, Lr._w = this._w * rr, Lr._isDirty = !0, Lr
      }
      scaleInPlace(rr) {
        return this._x *= rr, this._y *= rr, this._z *= rr, this._w *= rr, this._isDirty = !0, this
      }
      scaleAndAddToRef(rr, Lr) {
        return Lr._x += this._x * rr, Lr._y += this._y * rr, Lr._z += this._z * rr, Lr._w += this._w * rr, Lr._isDirty = !0, Lr
      }
      multiply(rr) {
        const Lr = new Br(0, 0, 0, 1);
        return this.multiplyToRef(rr, Lr), Lr
      }
      multiplyToRef(rr, Lr) {
        const tr = this._x * rr._w + this._y * rr._z - this._z * rr._y + this._w * rr._x,
          pr = -this._x * rr._z + this._y * rr._w + this._z * rr._x + this._w * rr._y,
          sr = this._x * rr._y - this._y * rr._x + this._z * rr._w + this._w * rr._z,
          Kr = -this._x * rr._x - this._y * rr._y - this._z * rr._z + this._w * rr._w;
        return Lr.jtr(tr, pr, sr, Kr), Lr
      }
      multiplyInPlace(rr) {
        return this.multiplyToRef(rr, this)
      }
      multiplyByFloats(rr, Lr, tr, pr) {
        return this._x *= rr, this._y *= Lr, this._z *= tr, this._w *= pr, this._isDirty = !0, this
      }
      divide(rr) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(rr, Lr) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(rr) {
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
      ta() {
        return this.negateToRef(new Br)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(rr) {
        return rr._x = -this._x, rr._y = -this._y, rr._z = -this._z, rr._w = -this._w, rr._isDirty = !0, rr
      }
      FSr(rr, Lr, tr, pr) {
        return this._x === rr && this._y === Lr && this._z === tr && this._w === pr
      }
      floorToRef(rr) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(rr) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(rr) {
        return rr.jtr(-this._x, -this._y, -this._z, this._w), rr
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new Br(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const rr = this.conjugate(),
          Lr = this.lengthSquared();
        return 0 == Lr || 1 == Lr || rr.scaleInPlace(1 / Lr), rr
      }
      invertInPlace() {
        this.conjugateInPlace();
        const rr = this.lengthSquared();
        return 0 == rr || 1 == rr || this.scaleInPlace(1 / rr), this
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
      normalizeFromLength(rr) {
        return 0 === rr || 1 === rr ? this : this.scaleInPlace(1 / rr)
      }
      normalizeToNew() {
        const rr = new Br(0, 0, 0, 1);
        return this.normalizeToRef(rr), rr
      }
      normalizeToRef(rr) {
        const Lr = this.length();
        return 0 === Lr || 1 === Lr ? rr.jtr(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Lr, rr)
      }
      toEulerAngles() {
        const rr = yr.Zero();
        return this.toEulerAnglesToRef(rr), rr
      }
      toEulerAnglesToRef(rr) {
        const Lr = this._z,
          tr = this._x,
          pr = this._y,
          sr = this._w,
          Kr = pr * Lr - tr * sr,
          Cr = .4999999;
        if (Kr < -Cr) rr._y = 2 * Math.atan2(pr, sr), rr._x = Math.PI / 2, rr._z = 0, rr._isDirty = !0;
        else if (Kr > Cr) rr._y = 2 * Math.atan2(pr, sr), rr._x = -Math.PI / 2, rr._z = 0, rr._isDirty = !0;
        else {
          const Cr = sr * sr,
            br = Lr * Lr,
            kr = tr * tr,
            Sr = pr * pr;
          rr._z = Math.atan2(2 * (tr * pr + Lr * sr), -br - kr + Sr + Cr), rr._x = Math.asin(-2 * Kr), rr._y = Math.atan2(2 * (Lr * tr + pr * sr), br - kr - Sr + Cr), rr._isDirty = !0
        }
        return rr
      }
      toAlphaBetaGammaToRef(rr) {
        const Lr = this._z,
          tr = this._x,
          pr = this._y,
          sr = this._w,
          Kr = Math.sqrt(tr * tr + pr * pr),
          Cr = Math.sqrt(Lr * Lr + sr * sr),
          br = 2 * Math.atan2(Kr, Cr),
          kr = 2 * Math.atan2(Lr, sr),
          Sr = 2 * Math.atan2(pr, tr),
          Rr = (kr + Sr) / 2,
          Nr = (kr - Sr) / 2;
        return rr.set(Nr, br, Rr), rr
      }
      toRotationMatrix(rr) {
        return ar.FromQuaternionToRef(this, rr), rr
      }
      fromRotationMatrix(rr) {
        return Br.FromRotationMatrixToRef(rr, this), this
      }
      dot(rr) {
        return this._x * rr._x + this._y * rr._y + this._z * rr._z + this._w * rr._w
      }
      toAxisAngle() {
        const rr = yr.Zero();
        return {
          axis: rr,
          angle: this.toAxisAngleToRef(rr)
        }
      }
      toAxisAngleToRef(rr) {
        let Lr;
        const tr = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          pr = this._w;
        return tr > 0 ? (Lr = 2 * Math.atan2(tr, pr), rr.set(this._x / tr, this._y / tr, this._z / tr)) : (Lr = 0, rr.set(1, 0, 0)), Lr
      }
      static FromRotationMatrix(rr) {
        const Lr = new Br;
        return Br.FromRotationMatrixToRef(rr, Lr), Lr
      }
      static FromRotationMatrixToRef(rr, Lr) {
        const tr = rr.m,
          pr = tr[0],
          sr = tr[4],
          Kr = tr[8],
          Cr = tr[1],
          br = tr[5],
          kr = tr[9],
          Sr = tr[2],
          Rr = tr[6],
          Nr = tr[10],
          yr = pr + br + Nr;
        let qr;
        return yr > 0 ? (qr = .5 / Math.sqrt(yr + 1), Lr._w = .25 / qr, Lr._x = (Rr - kr) * qr, Lr._y = (Kr - Sr) * qr, Lr._z = (Cr - sr) * qr, Lr._isDirty = !0) : pr > br && pr > Nr ? (qr = 2 * Math.sqrt(1 + pr - br - Nr), Lr._w = (Rr - kr) / qr, Lr._x = .25 * qr, Lr._y = (sr + Cr) / qr, Lr._z = (Kr + Sr) / qr, Lr._isDirty = !0) : br > Nr ? (qr = 2 * Math.sqrt(1 + br - pr - Nr), Lr._w = (Kr - Sr) / qr, Lr._x = (sr + Cr) / qr, Lr._y = .25 * qr, Lr._z = (kr + Rr) / qr, Lr._isDirty = !0) : (qr = 2 * Math.sqrt(1 + Nr - pr - br), Lr._w = (Cr - sr) / qr, Lr._x = (Kr + Sr) / qr, Lr._y = (kr + Rr) / qr, Lr._z = .25 * qr, Lr._isDirty = !0), Lr
      }
      static Dot(rr, Lr) {
        return rr._x * Lr._x + rr._y * Lr._y + rr._z * Lr._z + rr._w * Lr._w
      }
      static AreClose(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const pr = Br.Dot(rr, Lr);
        return 1 - pr * pr <= tr
      }
      static SmoothToRef(rr, Lr, tr, pr, sr) {
        let Kr = 0 === pr ? 1 : tr / pr;
        return Kr = (0, br.Clamp)(Kr, 0, 1), Br.SlerpToRef(rr, Lr, Kr, sr), sr
      }
      static Zero() {
        return new Br(0, 0, 0, 0)
      }
      static Inverse(rr) {
        return new Br(-rr._x, -rr._y, -rr._z, rr._w)
      }
      static InverseToRef(rr, Lr) {
        return Lr.set(-rr._x, -rr._y, -rr._z, rr._w), Lr
      }
      static Identity() {
        return new Br(0, 0, 0, 1)
      }
      static IsIdentity(rr) {
        return rr && 0 === rr._x && 0 === rr._y && 0 === rr._z && 1 === rr._w
      }
      static RotationAxis(rr, Lr) {
        return Br.RotationAxisToRef(rr, Lr, new Br)
      }
      static RotationAxisToRef(rr, Lr, tr) {
        tr._w = Math.cos(Lr / 2);
        const pr = Math.sin(Lr / 2) / rr.length();
        return tr._x = rr._x * pr, tr._y = rr._y * pr, tr._z = rr._z * pr, tr._isDirty = !0, tr
      }
      static FromArray(rr, Lr) {
        return Lr || (Lr = 0), new Br(rr[Lr], rr[Lr + 1], rr[Lr + 2], rr[Lr + 3])
      }
      static FromArrayToRef(rr, Lr, tr) {
        return tr._x = rr[Lr], tr._y = rr[Lr + 1], tr._z = rr[Lr + 2], tr._w = rr[Lr + 3], tr._isDirty = !0, tr
      }
      static FromFloatsToRef(rr, Lr, tr, pr, sr) {
        return sr.jtr(rr, Lr, tr, pr), sr
      }
      static FromEulerAngles(rr, Lr, tr) {
        const pr = new Br;
        return Br.RotationYawPitchRollToRef(Lr, rr, tr, pr), pr
      }
      static FromEulerAnglesToRef(rr, Lr, tr, pr) {
        return Br.RotationYawPitchRollToRef(Lr, rr, tr, pr), pr
      }
      static FromEulerVector(rr) {
        const Lr = new Br;
        return Br.RotationYawPitchRollToRef(rr._y, rr._x, rr._z, Lr), Lr
      }
      static FromEulerVectorToRef(rr, Lr) {
        return Br.RotationYawPitchRollToRef(rr._y, rr._x, rr._z, Lr), Lr
      }
      static FromUnitVectorsToRef(rr, Lr, tr) {
        let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pr.b;
        const Kr = yr.Dot(rr, Lr) + 1;
        return Kr < sr ? Math.abs(rr.x) > Math.abs(rr.z) ? tr.set(-rr.y, rr.x, 0, 0) : tr.set(0, -rr.z, rr.y, 0) : (yr.CrossToRef(rr, Lr, Zr.ra[0]), tr.set(Zr.ra[0].x, Zr.ra[0].y, Zr.ra[0].z, Kr)), tr.normalize()
      }
      static RotationYawPitchRoll(rr, Lr, tr) {
        const pr = new Br;
        return Br.RotationYawPitchRollToRef(rr, Lr, tr, pr), pr
      }
      static RotationYawPitchRollToRef(rr, Lr, tr, pr) {
        const sr = .5 * tr,
          Kr = .5 * Lr,
          Cr = .5 * rr,
          br = Math.sin(sr),
          kr = Math.cos(sr),
          Sr = Math.sin(Kr),
          Rr = Math.cos(Kr),
          Nr = Math.sin(Cr),
          yr = Math.cos(Cr);
        return pr._x = yr * Sr * kr + Nr * Rr * br, pr._y = Nr * Rr * kr - yr * Sr * br, pr._z = yr * Rr * br - Nr * Sr * kr, pr._w = yr * Rr * kr + Nr * Sr * br, pr._isDirty = !0, pr
      }
      static RotationAlphaBetaGamma(rr, Lr, tr) {
        const pr = new Br;
        return Br.RotationAlphaBetaGammaToRef(rr, Lr, tr, pr), pr
      }
      static RotationAlphaBetaGammaToRef(rr, Lr, tr, pr) {
        const sr = .5 * (tr + rr),
          Kr = .5 * (tr - rr),
          Cr = .5 * Lr;
        return pr._x = Math.cos(Kr) * Math.sin(Cr), pr._y = Math.sin(Kr) * Math.sin(Cr), pr._z = Math.sin(sr) * Math.cos(Cr), pr._w = Math.cos(sr) * Math.cos(Cr), pr._isDirty = !0, pr
      }
      static RotationQuaternionFromAxis(rr, Lr, tr) {
        const pr = new Br(0, 0, 0, 0);
        return Br.RotationQuaternionFromAxisToRef(rr, Lr, tr, pr), pr
      }
      static RotationQuaternionFromAxisToRef(rr, Lr, tr, pr) {
        const sr = er.Matrix[0];
        return rr = rr.normalizeToRef(er.ra[0]), Lr = Lr.normalizeToRef(er.ra[1]), tr = tr.normalizeToRef(er.ra[2]), ar.FromXYZAxesToRef(rr, Lr, tr, sr), Br.FromRotationMatrixToRef(sr, pr), pr
      }
      static FromLookDirectionLH(rr, Lr) {
        const tr = new Br;
        return Br.FromLookDirectionLHToRef(rr, Lr, tr), tr
      }
      static FromLookDirectionLHToRef(rr, Lr, tr) {
        const pr = er.Matrix[0];
        return ar.LookDirectionLHToRef(rr, Lr, pr), Br.FromRotationMatrixToRef(pr, tr), tr
      }
      static FromLookDirectionRH(rr, Lr) {
        const tr = new Br;
        return Br.FromLookDirectionRHToRef(rr, Lr, tr), tr
      }
      static FromLookDirectionRHToRef(rr, Lr, tr) {
        const pr = er.Matrix[0];
        return ar.LookDirectionRHToRef(rr, Lr, pr), Br.FromRotationMatrixToRef(pr, tr)
      }
      static Slerp(rr, Lr, tr) {
        const pr = Br.Identity();
        return Br.SlerpToRef(rr, Lr, tr, pr), pr
      }
      static SlerpToRef(rr, Lr, tr, pr) {
        let sr, Kr, Cr = rr._x * Lr._x + rr._y * Lr._y + rr._z * Lr._z + rr._w * Lr._w,
          br = !1;
        if (Cr < 0 && (br = !0, Cr = -Cr), Cr > .999999) Kr = 1 - tr, sr = br ? -tr : tr;
        else {
          const rr = Math.acos(Cr),
            Lr = 1 / Math.sin(rr);
          Kr = Math.sin((1 - tr) * rr) * Lr, sr = br ? -Math.sin(tr * rr) * Lr : Math.sin(tr * rr) * Lr
        }
        return pr._x = Kr * rr._x + sr * Lr._x, pr._y = Kr * rr._y + sr * Lr._y, pr._z = Kr * rr._z + sr * Lr._z, pr._w = Kr * rr._w + sr * Lr._w, pr._isDirty = !0, pr
      }
      static Hermite(rr, Lr, tr, pr, sr) {
        const Kr = sr * sr,
          Cr = sr * Kr,
          br = 2 * Cr - 3 * Kr + 1,
          kr = -2 * Cr + 3 * Kr,
          Sr = Cr - 2 * Kr + sr,
          Rr = Cr - Kr,
          Nr = rr._x * br + tr._x * kr + Lr._x * Sr + pr._x * Rr,
          yr = rr._y * br + tr._y * kr + Lr._y * Sr + pr._y * Rr,
          qr = rr._z * br + tr._z * kr + Lr._z * Sr + pr._z * Rr,
          ar = rr._w * br + tr._w * kr + Lr._w * Sr + pr._w * Rr;
        return new Br(Nr, yr, qr, ar)
      }
      static Hermite1stDerivative(rr, Lr, tr, pr, sr) {
        const Kr = new Br;
        return this.Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr), Kr
      }
      static Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr) {
        const Cr = sr * sr;
        return Kr._x = 6 * (Cr - sr) * rr._x + (3 * Cr - 4 * sr + 1) * Lr._x + 6 * (-Cr + sr) * tr._x + (3 * Cr - 2 * sr) * pr._x, Kr._y = 6 * (Cr - sr) * rr._y + (3 * Cr - 4 * sr + 1) * Lr._y + 6 * (-Cr + sr) * tr._y + (3 * Cr - 2 * sr) * pr._y, Kr._z = 6 * (Cr - sr) * rr._z + (3 * Cr - 4 * sr + 1) * Lr._z + 6 * (-Cr + sr) * tr._z + (3 * Cr - 2 * sr) * pr._z, Kr._w = 6 * (Cr - sr) * rr._w + (3 * Cr - 4 * sr + 1) * Lr._w + 6 * (-Cr + sr) * tr._w + (3 * Cr - 2 * sr) * pr._w, Kr._isDirty = !0, Kr
      }
      static Normalize(rr) {
        const Lr = Br.Zero();
        return Br.NormalizeToRef(rr, Lr), Lr
      }
      static NormalizeToRef(rr, Lr) {
        return rr.normalizeToRef(Lr), Lr
      }
      static Clamp(rr, Lr, tr) {
        const pr = new Br;
        return Br.ClampToRef(rr, Lr, tr, pr), pr
      }
      static ClampToRef(rr, Lr, tr, pr) {
        return pr.jtr((0, br.Clamp)(rr.x, Lr.x, tr.x), (0, br.Clamp)(rr.y, Lr.y, tr.y), (0, br.Clamp)(rr.z, Lr.z, tr.z), (0, br.Clamp)(rr.w, Lr.w, tr.w))
      }
      static Random() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Br((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
      }
      static RandomToRef() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).jtr((0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr), (0, br.RandomRange)(rr, Lr))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(rr, Lr) {
        return Math.sqrt(Br.DistanceSquared(rr, Lr))
      }
      static DistanceSquared(rr, Lr) {
        const tr = rr.x - Lr.x,
          pr = rr.y - Lr.y,
          sr = rr.z - Lr.z,
          Kr = rr.w - Lr.w;
        return tr * tr + pr * pr + sr * sr + Kr * Kr
      }
      static Center(rr, Lr) {
        return Br.CenterToRef(rr, Lr, Br.Zero())
      }
      static CenterToRef(rr, Lr, tr) {
        return tr.jtr((rr.x + Lr.x) / 2, (rr.y + Lr.y) / 2, (rr.z + Lr.z) / 2, (rr.w + Lr.w) / 2)
      }
    }
    Br._V8PerformanceHack = new Br(.5, .5, .5, .5);
    class ar {
      static get Use64Bits() {
        return Kr.c.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = kr.h._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          pr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = rr, this._isIdentity3x2 = rr || tr, this._isIdentityDirty = !this._isIdentity && Lr, this._isIdentity3x2Dirty = !this._isIdentity3x2 && pr
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Kr.c.MatrixTrackPrecisionChange && Kr.c.MatrixTrackedMatrices.push(this), this._m = new Kr.c.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const rr = this._m;
          this._isIdentity = 1 === rr[0] && 0 === rr[1] && 0 === rr[2] && 0 === rr[3] && 0 === rr[4] && 1 === rr[5] && 0 === rr[6] && 0 === rr[7] && 0 === rr[8] && 0 === rr[9] && 1 === rr[10] && 0 === rr[11] && 0 === rr[12] && 0 === rr[13] && 0 === rr[14] && 1 === rr[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const rr = this._m,
          Lr = rr[0],
          tr = rr[1],
          pr = rr[2],
          sr = rr[3],
          Kr = rr[4],
          Cr = rr[5],
          br = rr[6],
          kr = rr[7],
          Sr = rr[8],
          Rr = rr[9],
          Nr = rr[10],
          yr = rr[11],
          qr = rr[12],
          Br = rr[13],
          ar = rr[14],
          er = rr[15],
          Zr = Nr * er - ar * yr,
          vr = Rr * er - Br * yr,
          wr = Rr * ar - Br * Nr,
          xr = Sr * er - qr * yr,
          jr = Sr * ar - Nr * qr,
          gr = Sr * Br - qr * Rr;
        return Lr * +(Cr * Zr - br * vr + kr * wr) + tr * -(Kr * Zr - br * xr + kr * jr) + pr * +(Kr * vr - Cr * xr + kr * gr) + sr * -(Kr * wr - Cr * jr + br * gr)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!rr) return this._m;
        const tr = this._m;
        for (let pr = 0; pr < 16; pr++) rr[Lr + pr] = tr[pr];
        return this
      }
      VKr() {
        return this._m
      }
      aN(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ar.FromArrayToRef(rr, Lr, this)
      }
      jtr() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return ar.FromArrayToRef(Lr, 0, this)
      }
      set() {
        const rr = this._m;
        for (let Lr = 0; Lr < 16; Lr++) rr[Lr] = Lr < 0 || arguments.length <= Lr ? void 0 : arguments[Lr];
        return this.markAsUpdated(), this
      }
      ILr(rr) {
        const Lr = this._m;
        for (let tr = 0; tr < 16; tr++) Lr[tr] = rr;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return ar.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(rr) {
        const Lr = new ar;
        return this.addToRef(rr, Lr), Lr
      }
      addToRef(rr, Lr) {
        const tr = this._m,
          pr = Lr._m,
          sr = rr.m;
        for (let Kr = 0; Kr < 16; Kr++) pr[Kr] = tr[Kr] + sr[Kr];
        return Lr.markAsUpdated(), Lr
      }
      addToSelf(rr) {
        const Lr = this._m,
          tr = rr.m;
        return Lr[0] += tr[0], Lr[1] += tr[1], Lr[2] += tr[2], Lr[3] += tr[3], Lr[4] += tr[4], Lr[5] += tr[5], Lr[6] += tr[6], Lr[7] += tr[7], Lr[8] += tr[8], Lr[9] += tr[9], Lr[10] += tr[10], Lr[11] += tr[11], Lr[12] += tr[12], Lr[13] += tr[13], Lr[14] += tr[14], Lr[15] += tr[15], this.markAsUpdated(), this
      }
      addInPlace(rr) {
        const Lr = this._m,
          tr = rr.m;
        for (let pr = 0; pr < 16; pr++) Lr[pr] += tr[pr];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const rr = this._m;
        for (let Lr = 0; Lr < 16; Lr++) rr[Lr] += Lr < 0 || arguments.length <= Lr ? void 0 : arguments[Lr];
        return this.markAsUpdated(), this
      }
      subtract(rr) {
        const Lr = this._m,
          tr = rr.m;
        for (let pr = 0; pr < 16; pr++) Lr[pr] -= tr[pr];
        return this.markAsUpdated(), this
      }
      subtractToRef(rr, Lr) {
        const tr = this._m,
          pr = rr.m,
          sr = Lr._m;
        for (let Kr = 0; Kr < 16; Kr++) sr[Kr] = tr[Kr] - pr[Kr];
        return Lr.markAsUpdated(), Lr
      }
      rSr(rr) {
        const Lr = this._m,
          tr = rr.m;
        for (let pr = 0; pr < 16; pr++) Lr[pr] -= tr[pr];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return this.subtractFromFloatsToRef(...Lr, new ar)
      }
      subtractFromFloatsToRef() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        const pr = Lr.pop(),
          sr = this._m,
          Kr = pr._m,
          Cr = Lr;
        for (let br = 0; br < 16; br++) Kr[br] = sr[br] - Cr[br];
        return pr.markAsUpdated(), pr
      }
      invertToRef(rr) {
        return !0 === this._isIdentity ? (ar.IdentityToRef(rr), rr) : ((0, kr.f)(this, rr.VKr()) ? rr.markAsUpdated() : rr.gJ(this), rr)
      }
      addAtIndex(rr, Lr) {
        return this._m[rr] += Lr, this.markAsUpdated(), this
      }
      multiplyAtIndex(rr, Lr) {
        return this._m[rr] *= Lr, this.markAsUpdated(), this
      }
      setTranslationFromFloats(rr, Lr, tr) {
        return this._m[12] = rr, this._m[13] = Lr, this._m[14] = tr, this.markAsUpdated(), this
      }
      addTranslationFromFloats(rr, Lr, tr) {
        return this._m[12] += rr, this._m[13] += Lr, this._m[14] += tr, this.markAsUpdated(), this
      }
      setTranslation(rr) {
        return this.setTranslationFromFloats(rr._x, rr._y, rr._z)
      }
      getTranslation() {
        return new yr(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(rr) {
        return rr.x = this._m[12], rr.y = this._m[13], rr.z = this._m[14], rr
      }
      removeRotationAndScaling() {
        const rr = this.m;
        return ar.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, rr[12], rr[13], rr[14], rr[15], this), this._updateIdentityStatus(0 === rr[12] && 0 === rr[13] && 0 === rr[14] && 1 === rr[15]), this
      }
      gJ(rr) {
        rr.copyToArray(this._m);
        const Lr = rr;
        return this.updateFlag = Lr.updateFlag, this._updateIdentityStatus(Lr._isIdentity, Lr._isIdentityDirty, Lr._isIdentity3x2, Lr._isIdentity3x2Dirty), this
      }
      copyToArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, kr.d)(this, rr, Lr), this
      }
      multiply(rr) {
        const Lr = new ar;
        return this.multiplyToRef(rr, Lr), Lr
      }
      multiplyInPlace(rr) {
        const Lr = this._m,
          tr = rr.m;
        for (let pr = 0; pr < 16; pr++) Lr[pr] *= tr[pr];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const rr = this._m;
        for (let Lr = 0; Lr < 16; Lr++) rr[Lr] *= Lr < 0 || arguments.length <= Lr ? void 0 : arguments[Lr];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        const pr = Lr.pop(),
          sr = this._m,
          Kr = pr._m,
          Cr = Lr;
        for (let br = 0; br < 16; br++) Kr[br] = sr[br] * Cr[br];
        return pr.markAsUpdated(), pr
      }
      multiplyToRef(rr, Lr) {
        return this._isIdentity ? (Lr.gJ(rr), Lr) : rr._isIdentity ? (Lr.gJ(this), Lr) : (this.multiplyToArray(rr, Lr._m, 0), Lr.markAsUpdated(), Lr)
      }
      multiplyToArray(rr, Lr, tr) {
        return (0, kr.i)(this, rr, Lr, tr), this
      }
      divide(rr) {
        return this.divideToRef(rr, new ar)
      }
      divideToRef(rr, Lr) {
        const tr = this._m,
          pr = rr.m,
          sr = Lr._m;
        for (let Kr = 0; Kr < 16; Kr++) sr[Kr] = tr[Kr] / pr[Kr];
        return Lr.markAsUpdated(), Lr
      }
      divideInPlace(rr) {
        const Lr = this._m,
          tr = rr.m;
        for (let pr = 0; pr < 16; pr++) Lr[pr] /= tr[pr];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(rr) {
        const Lr = this._m,
          tr = rr.m;
        for (let pr = 0; pr < 16; pr++) Lr[pr] = Math.min(Lr[pr], tr[pr]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const rr = this._m;
        for (let Lr = 0; Lr < 16; Lr++) rr[Lr] = Math.min(rr[Lr], Lr < 0 || arguments.length <= Lr ? void 0 : arguments[Lr]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(rr) {
        const Lr = this._m,
          tr = rr.m;
        for (let pr = 0; pr < 16; pr++) Lr[pr] = Math.max(Lr[pr], tr[pr]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const rr = this._m;
        for (let Lr = 0; Lr < 16; Lr++) rr[Lr] = Math.max(rr[Lr], Lr < 0 || arguments.length <= Lr ? void 0 : arguments[Lr]);
        return this.markAsUpdated(), this
      }
      ta() {
        return this.negateToRef(new ar)
      }
      negateInPlace() {
        const rr = this._m;
        for (let Lr = 0; Lr < 16; Lr++) rr[Lr] = -rr[Lr];
        return this.markAsUpdated(), this
      }
      negateToRef(rr) {
        const Lr = this._m,
          tr = rr._m;
        for (let pr = 0; pr < 16; pr++) tr[pr] = -Lr[pr];
        return rr.markAsUpdated(), rr
      }
      equals(rr) {
        const Lr = rr;
        if (!Lr) return !1;
        if ((this._isIdentity || Lr._isIdentity) && !this._isIdentityDirty && !Lr._isIdentityDirty) return this._isIdentity && Lr._isIdentity;
        const tr = this.m,
          pr = Lr.m;
        return tr[0] === pr[0] && tr[1] === pr[1] && tr[2] === pr[2] && tr[3] === pr[3] && tr[4] === pr[4] && tr[5] === pr[5] && tr[6] === pr[6] && tr[7] === pr[7] && tr[8] === pr[8] && tr[9] === pr[9] && tr[10] === pr[10] && tr[11] === pr[11] && tr[12] === pr[12] && tr[13] === pr[13] && tr[14] === pr[14] && tr[15] === pr[15]
      }
      equalsWithEpsilon(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = this._m,
          pr = rr.m;
        for (let sr = 0; sr < 16; sr++)
          if (!(0, br.WithinEpsilon)(tr[sr], pr[sr], Lr)) return !1;
        return !0
      }
      FSr() {
        const rr = this._m;
        for (let Lr = 0; Lr < 16; Lr++)
          if (rr[Lr] != (Lr < 0 || arguments.length <= Lr ? void 0 : arguments[Lr])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new ar)
      }
      floorToRef(rr) {
        const Lr = this._m,
          tr = rr._m;
        for (let pr = 0; pr < 16; pr++) tr[pr] = Math.floor(Lr[pr]);
        return rr.markAsUpdated(), rr
      }
      fract() {
        return this.fractToRef(new ar)
      }
      fractToRef(rr) {
        const Lr = this._m,
          tr = rr._m;
        for (let pr = 0; pr < 16; pr++) tr[pr] = Lr[pr] - Math.floor(Lr[pr]);
        return rr.markAsUpdated(), rr
      }
      clone() {
        const rr = new ar;
        return rr.gJ(this), rr
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let rr = Rr(this._m[0]);
        for (let Lr = 1; Lr < 16; Lr++) rr = 397 * rr ^ Rr(this._m[Lr]);
        return rr
      }
      decomposeToTransformNode(rr) {
        return rr.rotationQuaternion = rr.rotationQuaternion || new Br, this.decompose(rr.JN, rr.rotationQuaternion, rr.position)
      }
      decompose(rr, Lr, tr, pr) {
        let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return tr && tr.ILr(0), rr && rr.ILr(1), Lr && Lr.jtr(0, 0, 0, 1), !0;
        const Kr = this._m;
        if (tr && tr.jtr(Kr[12], Kr[13], Kr[14]), (rr = rr || er.ra[0]).x = Math.sqrt(Kr[0] * Kr[0] + Kr[1] * Kr[1] + Kr[2] * Kr[2]), rr.y = Math.sqrt(Kr[4] * Kr[4] + Kr[5] * Kr[5] + Kr[6] * Kr[6]), rr.z = Math.sqrt(Kr[8] * Kr[8] + Kr[9] * Kr[9] + Kr[10] * Kr[10]), pr) {
          const Lr = (sr ? pr.absoluteScaling.x : pr.JN.x) < 0 ? -1 : 1,
            tr = (sr ? pr.absoluteScaling.y : pr.JN.y) < 0 ? -1 : 1,
            Kr = (sr ? pr.absoluteScaling.z : pr.JN.z) < 0 ? -1 : 1;
          rr.x *= Lr, rr.y *= tr, rr.z *= Kr
        } else this.determinant() <= 0 && (rr.y *= -1);
        if (0 === rr._x || 0 === rr._y || 0 === rr._z) return Lr && Lr.jtr(0, 0, 0, 1), !1;
        if (Lr) {
          const tr = 1 / rr._x,
            pr = 1 / rr._y,
            sr = 1 / rr._z;
          ar.FromValuesToRef(Kr[0] * tr, Kr[1] * tr, Kr[2] * tr, 0, Kr[4] * pr, Kr[5] * pr, Kr[6] * pr, 0, Kr[8] * sr, Kr[9] * sr, Kr[10] * sr, 0, 0, 0, 0, 1, er.Matrix[0]), Br.FromRotationMatrixToRef(er.Matrix[0], Lr)
        }
        return !0
      }
      getRow(rr) {
        if (rr < 0 || rr > 3) return null;
        const Lr = 4 * rr;
        return new qr(this._m[Lr + 0], this._m[Lr + 1], this._m[Lr + 2], this._m[Lr + 3])
      }
      getRowToRef(rr, Lr) {
        if (rr >= 0 && rr <= 3) {
          const tr = 4 * rr;
          Lr.x = this._m[tr + 0], Lr.y = this._m[tr + 1], Lr.z = this._m[tr + 2], Lr.w = this._m[tr + 3]
        }
        return Lr
      }
      setRow(rr, Lr) {
        return this.setRowFromFloats(rr, Lr.x, Lr.y, Lr.z, Lr.w)
      }
      transpose() {
        const rr = new ar;
        return ar.TransposeToRef(this, rr), rr
      }
      transposeToRef(rr) {
        return ar.TransposeToRef(this, rr), rr
      }
      setRowFromFloats(rr, Lr, tr, pr, sr) {
        if (rr < 0 || rr > 3) return this;
        const Kr = 4 * rr;
        return this._m[Kr + 0] = Lr, this._m[Kr + 1] = tr, this._m[Kr + 2] = pr, this._m[Kr + 3] = sr, this.markAsUpdated(), this
      }
      scale(rr) {
        const Lr = new ar;
        return this.scaleToRef(rr, Lr), Lr
      }
      scaleToRef(rr, Lr) {
        for (let tr = 0; tr < 16; tr++) Lr._m[tr] = this._m[tr] * rr;
        return Lr.markAsUpdated(), Lr
      }
      scaleAndAddToRef(rr, Lr) {
        for (let tr = 0; tr < 16; tr++) Lr._m[tr] += this._m[tr] * rr;
        return Lr.markAsUpdated(), Lr
      }
      scaleInPlace(rr) {
        const Lr = this._m;
        for (let tr = 0; tr < 16; tr++) Lr[tr] *= rr;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(rr) {
        const Lr = er.Matrix[0];
        this.invertToRef(Lr), Lr.transposeToRef(rr);
        const tr = rr._m;
        return ar.FromValuesToRef(tr[0], tr[1], tr[2], 0, tr[4], tr[5], tr[6], 0, tr[8], tr[9], tr[10], 0, 0, 0, 0, 1, rr), rr
      }
      getRotationMatrix() {
        const rr = new ar;
        return this.getRotationMatrixToRef(rr), rr
      }
      getRotationMatrixToRef(rr) {
        const Lr = er.ra[0];
        if (!this.decompose(Lr)) return ar.IdentityToRef(rr), rr;
        const tr = this._m,
          pr = 1 / Lr._x,
          sr = 1 / Lr._y,
          Kr = 1 / Lr._z;
        return ar.FromValuesToRef(tr[0] * pr, tr[1] * pr, tr[2] * pr, 0, tr[4] * sr, tr[5] * sr, tr[6] * sr, 0, tr[8] * Kr, tr[9] * Kr, tr[10] * Kr, 0, 0, 0, 0, 1, rr), rr
      }
      toggleModelMatrixHandInPlace() {
        const rr = this._m;
        return rr[2] *= -1, rr[6] *= -1, rr[8] *= -1, rr[9] *= -1, rr[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const rr = this._m;
        return rr[8] *= -1, rr[9] *= -1, rr[10] *= -1, rr[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(vr, this), this
      }
      static FromArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const tr = new ar;
        return ar.FromArrayToRef(rr, Lr, tr), tr
      }
      static FromArrayToRef(rr, Lr, tr) {
        for (let pr = 0; pr < 16; pr++) tr._m[pr] = rr[pr + Lr];
        return tr.markAsUpdated(), tr
      }
      static FromFloat32ArrayToRefScaled(rr, Lr, tr, pr) {
        return pr._m[0] = rr[0 + Lr] * tr, pr._m[1] = rr[1 + Lr] * tr, pr._m[2] = rr[2 + Lr] * tr, pr._m[3] = rr[3 + Lr] * tr, pr._m[4] = rr[4 + Lr] * tr, pr._m[5] = rr[5 + Lr] * tr, pr._m[6] = rr[6 + Lr] * tr, pr._m[7] = rr[7 + Lr] * tr, pr._m[8] = rr[8 + Lr] * tr, pr._m[9] = rr[9 + Lr] * tr, pr._m[10] = rr[10 + Lr] * tr, pr._m[11] = rr[11 + Lr] * tr, pr._m[12] = rr[12 + Lr] * tr, pr._m[13] = rr[13 + Lr] * tr, pr._m[14] = rr[14 + Lr] * tr, pr._m[15] = rr[15 + Lr] * tr, pr.markAsUpdated(), pr
      }
      static get IdentityReadOnly() {
        return ar._IdentityReadOnly
      }
      static FromValuesToRef(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er) {
        const Zr = er._m;
        Zr[0] = rr, Zr[1] = Lr, Zr[2] = tr, Zr[3] = pr, Zr[4] = sr, Zr[5] = Kr, Zr[6] = Cr, Zr[7] = br, Zr[8] = kr, Zr[9] = Sr, Zr[10] = Rr, Zr[11] = Nr, Zr[12] = yr, Zr[13] = qr, Zr[14] = Br, Zr[15] = ar, er.markAsUpdated()
      }
      static FromValues(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, er) {
        const Zr = new ar,
          vr = Zr._m;
        return vr[0] = rr, vr[1] = Lr, vr[2] = tr, vr[3] = pr, vr[4] = sr, vr[5] = Kr, vr[6] = Cr, vr[7] = br, vr[8] = kr, vr[9] = Sr, vr[10] = Rr, vr[11] = Nr, vr[12] = yr, vr[13] = qr, vr[14] = Br, vr[15] = er, Zr.markAsUpdated(), Zr
      }
      static Compose(rr, Lr, tr) {
        const pr = new ar;
        return ar.ComposeToRef(rr, Lr, tr, pr), pr
      }
      static ComposeToRef(rr, Lr, tr, pr) {
        const sr = pr._m,
          Kr = Lr._x,
          Cr = Lr._y,
          br = Lr._z,
          kr = Lr._w,
          Sr = Kr + Kr,
          Rr = Cr + Cr,
          Nr = br + br,
          yr = Kr * Sr,
          qr = Kr * Rr,
          Br = Kr * Nr,
          ar = Cr * Rr,
          er = Cr * Nr,
          Zr = br * Nr,
          vr = kr * Sr,
          wr = kr * Rr,
          xr = kr * Nr,
          jr = rr._x,
          gr = rr._y,
          cr = rr._z;
        return sr[0] = (1 - (ar + Zr)) * jr, sr[1] = (qr + xr) * jr, sr[2] = (Br - wr) * jr, sr[3] = 0, sr[4] = (qr - xr) * gr, sr[5] = (1 - (yr + Zr)) * gr, sr[6] = (er + vr) * gr, sr[7] = 0, sr[8] = (Br + wr) * cr, sr[9] = (er - vr) * cr, sr[10] = (1 - (yr + ar)) * cr, sr[11] = 0, sr[12] = tr._x, sr[13] = tr._y, sr[14] = tr._z, sr[15] = 1, pr.markAsUpdated(), pr
      }
      static Identity() {
        const rr = ar.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return rr._updateIdentityStatus(!0), rr
      }
      static IdentityToRef(rr) {
        return ar.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, rr), rr._updateIdentityStatus(!0), rr
      }
      static Zero() {
        const rr = ar.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return rr._updateIdentityStatus(!1), rr
      }
      static RotationX(rr) {
        const Lr = new ar;
        return ar.RotationXToRef(rr, Lr), Lr
      }
      static Invert(rr) {
        const Lr = new ar;
        return rr.invertToRef(Lr), Lr
      }
      static RotationXToRef(rr, Lr) {
        const tr = Math.sin(rr),
          pr = Math.cos(rr);
        return ar.FromValuesToRef(1, 0, 0, 0, 0, pr, tr, 0, 0, -tr, pr, 0, 0, 0, 0, 1, Lr), Lr._updateIdentityStatus(1 === pr && 0 === tr), Lr
      }
      static RotationY(rr) {
        const Lr = new ar;
        return ar.RotationYToRef(rr, Lr), Lr
      }
      static RotationYToRef(rr, Lr) {
        const tr = Math.sin(rr),
          pr = Math.cos(rr);
        return ar.FromValuesToRef(pr, 0, -tr, 0, 0, 1, 0, 0, tr, 0, pr, 0, 0, 0, 0, 1, Lr), Lr._updateIdentityStatus(1 === pr && 0 === tr), Lr
      }
      static RotationZ(rr) {
        const Lr = new ar;
        return ar.RotationZToRef(rr, Lr), Lr
      }
      static RotationZToRef(rr, Lr) {
        const tr = Math.sin(rr),
          pr = Math.cos(rr);
        return ar.FromValuesToRef(pr, tr, 0, 0, -tr, pr, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Lr), Lr._updateIdentityStatus(1 === pr && 0 === tr), Lr
      }
      static RotationAxis(rr, Lr) {
        const tr = new ar;
        return ar.RotationAxisToRef(rr, Lr, tr), tr
      }
      static RotationAxisToRef(rr, Lr, tr) {
        const pr = Math.sin(-Lr),
          sr = Math.cos(-Lr),
          Kr = 1 - sr;
        rr = rr.normalizeToRef(er.ra[0]);
        const Cr = tr._m;
        return Cr[0] = rr._x * rr._x * Kr + sr, Cr[1] = rr._x * rr._y * Kr - rr._z * pr, Cr[2] = rr._x * rr._z * Kr + rr._y * pr, Cr[3] = 0, Cr[4] = rr._y * rr._x * Kr + rr._z * pr, Cr[5] = rr._y * rr._y * Kr + sr, Cr[6] = rr._y * rr._z * Kr - rr._x * pr, Cr[7] = 0, Cr[8] = rr._z * rr._x * Kr - rr._y * pr, Cr[9] = rr._z * rr._y * Kr + rr._x * pr, Cr[10] = rr._z * rr._z * Kr + sr, Cr[11] = 0, Cr[12] = 0, Cr[13] = 0, Cr[14] = 0, Cr[15] = 1, tr.markAsUpdated(), tr
      }
      static RotationAlignToRef(rr, Lr, tr) {
        let sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kr = yr.Dot(Lr, rr),
          Cr = tr._m;
        if (Kr < -1 + pr.b) Cr[0] = -1, Cr[1] = 0, Cr[2] = 0, Cr[3] = 0, Cr[4] = 0, Cr[5] = sr ? 1 : -1, Cr[6] = 0, Cr[7] = 0, Cr[8] = 0, Cr[9] = 0, Cr[10] = sr ? -1 : 1, Cr[11] = 0;
        else {
          const tr = yr.Cross(Lr, rr),
            pr = 1 / (1 + Kr);
          Cr[0] = tr._x * tr._x * pr + Kr, Cr[1] = tr._y * tr._x * pr - tr._z, Cr[2] = tr._z * tr._x * pr + tr._y, Cr[3] = 0, Cr[4] = tr._x * tr._y * pr + tr._z, Cr[5] = tr._y * tr._y * pr + Kr, Cr[6] = tr._z * tr._y * pr - tr._x, Cr[7] = 0, Cr[8] = tr._x * tr._z * pr - tr._y, Cr[9] = tr._y * tr._z * pr + tr._x, Cr[10] = tr._z * tr._z * pr + Kr, Cr[11] = 0
        }
        return Cr[12] = 0, Cr[13] = 0, Cr[14] = 0, Cr[15] = 1, tr.markAsUpdated(), tr
      }
      static RotationYawPitchRoll(rr, Lr, tr) {
        const pr = new ar;
        return ar.RotationYawPitchRollToRef(rr, Lr, tr, pr), pr
      }
      static RotationYawPitchRollToRef(rr, Lr, tr, pr) {
        return Br.RotationYawPitchRollToRef(rr, Lr, tr, er.Quaternion[0]), er.Quaternion[0].toRotationMatrix(pr), pr
      }
      static Scaling(rr, Lr, tr) {
        const pr = new ar;
        return ar.ScalingToRef(rr, Lr, tr, pr), pr
      }
      static ScalingToRef(rr, Lr, tr, pr) {
        return ar.FromValuesToRef(rr, 0, 0, 0, 0, Lr, 0, 0, 0, 0, tr, 0, 0, 0, 0, 1, pr), pr._updateIdentityStatus(1 === rr && 1 === Lr && 1 === tr), pr
      }
      static Translation(rr, Lr, tr) {
        const pr = new ar;
        return ar.TranslationToRef(rr, Lr, tr, pr), pr
      }
      static TranslationToRef(rr, Lr, tr, pr) {
        return ar.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, rr, Lr, tr, 1, pr), pr._updateIdentityStatus(0 === rr && 0 === Lr && 0 === tr), pr
      }
      static Lerp(rr, Lr, tr) {
        const pr = new ar;
        return ar.LerpToRef(rr, Lr, tr, pr), pr
      }
      static LerpToRef(rr, Lr, tr, pr) {
        const sr = pr._m,
          Kr = rr.m,
          Cr = Lr.m;
        for (let br = 0; br < 16; br++) sr[br] = Kr[br] * (1 - tr) + Cr[br] * tr;
        return pr.markAsUpdated(), pr
      }
      static DecomposeLerp(rr, Lr, tr) {
        const pr = new ar;
        return ar.DecomposeLerpToRef(rr, Lr, tr, pr), pr
      }
      static DecomposeLerpToRef(rr, Lr, tr, pr) {
        const sr = er.ra[0],
          Kr = er.Quaternion[0],
          Cr = er.ra[1];
        rr.decompose(sr, Kr, Cr);
        const br = er.ra[2],
          kr = er.Quaternion[1],
          Sr = er.ra[3];
        Lr.decompose(br, kr, Sr);
        const Rr = er.ra[4];
        yr.LerpToRef(sr, br, tr, Rr);
        const Nr = er.Quaternion[2];
        Br.SlerpToRef(Kr, kr, tr, Nr);
        const qr = er.ra[5];
        return yr.LerpToRef(Cr, Sr, tr, qr), ar.ComposeToRef(Rr, Nr, qr, pr), pr
      }
      static LookAtLH(rr, Lr, tr) {
        const pr = new ar;
        return ar.LookAtLHToRef(rr, Lr, tr, pr), pr
      }
      static LookAtLHToRef(rr, Lr, tr, pr) {
        const sr = er.ra[0],
          Kr = er.ra[1],
          Cr = er.ra[2];
        Lr.subtractToRef(rr, Cr), Cr.normalize(), yr.CrossToRef(tr, Cr, sr);
        const br = sr.lengthSquared();
        0 === br ? sr.x = 1 : sr.normalizeFromLength(Math.sqrt(br)), yr.CrossToRef(Cr, sr, Kr), Kr.normalize();
        const kr = -yr.Dot(sr, rr),
          Sr = -yr.Dot(Kr, rr),
          Rr = -yr.Dot(Cr, rr);
        return ar.FromValuesToRef(sr._x, Kr._x, Cr._x, 0, sr._y, Kr._y, Cr._y, 0, sr._z, Kr._z, Cr._z, 0, kr, Sr, Rr, 1, pr), pr
      }
      static LookAtRH(rr, Lr, tr) {
        const pr = new ar;
        return ar.LookAtRHToRef(rr, Lr, tr, pr), pr
      }
      static LookAtRHToRef(rr, Lr, tr, pr) {
        const sr = er.ra[0],
          Kr = er.ra[1],
          Cr = er.ra[2];
        rr.subtractToRef(Lr, Cr), Cr.normalize(), yr.CrossToRef(tr, Cr, sr);
        const br = sr.lengthSquared();
        0 === br ? sr.x = 1 : sr.normalizeFromLength(Math.sqrt(br)), yr.CrossToRef(Cr, sr, Kr), Kr.normalize();
        const kr = -yr.Dot(sr, rr),
          Sr = -yr.Dot(Kr, rr),
          Rr = -yr.Dot(Cr, rr);
        return ar.FromValuesToRef(sr._x, Kr._x, Cr._x, 0, sr._y, Kr._y, Cr._y, 0, sr._z, Kr._z, Cr._z, 0, kr, Sr, Rr, 1, pr), pr
      }
      static LookDirectionLH(rr, Lr) {
        const tr = new ar;
        return ar.LookDirectionLHToRef(rr, Lr, tr), tr
      }
      static LookDirectionLHToRef(rr, Lr, tr) {
        const pr = er.ra[0];
        pr.gJ(rr), pr.scaleInPlace(-1);
        const sr = er.ra[1];
        return yr.CrossToRef(Lr, pr, sr), ar.FromValuesToRef(sr._x, sr._y, sr._z, 0, Lr._x, Lr._y, Lr._z, 0, pr._x, pr._y, pr._z, 0, 0, 0, 0, 1, tr), tr
      }
      static LookDirectionRH(rr, Lr) {
        const tr = new ar;
        return ar.LookDirectionRHToRef(rr, Lr, tr), tr
      }
      static LookDirectionRHToRef(rr, Lr, tr) {
        const pr = er.ra[2];
        return yr.CrossToRef(Lr, rr, pr), ar.FromValuesToRef(pr._x, pr._y, pr._z, 0, Lr._x, Lr._y, Lr._z, 0, rr._x, rr._y, rr._z, 0, 0, 0, 0, 1, tr), tr
      }
      static OrthoLH(rr, Lr, tr, pr, sr) {
        const Kr = new ar;
        return ar.OrthoLHToRef(rr, Lr, tr, pr, Kr, sr), Kr
      }
      static OrthoLHToRef(rr, Lr, tr, pr, sr, Kr) {
        const Cr = 2 / rr,
          br = 2 / Lr,
          kr = 2 / (pr - tr),
          Sr = -(pr + tr) / (pr - tr);
        return ar.FromValuesToRef(Cr, 0, 0, 0, 0, br, 0, 0, 0, 0, kr, 0, 0, 0, Sr, 1, sr), Kr && sr.multiplyToRef(vr, sr), sr._updateIdentityStatus(1 === Cr && 1 === br && 1 === kr && 0 === Sr), sr
      }
      static OrthoOffCenterLH(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = new ar;
        return ar.OrthoOffCenterLHToRef(rr, Lr, tr, pr, sr, Kr, br, Cr), br
      }
      static OrthoOffCenterLHToRef(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        const kr = 2 / (Lr - rr),
          Sr = 2 / (pr - tr),
          Rr = 2 / (Kr - sr),
          Nr = -(Kr + sr) / (Kr - sr),
          yr = (rr + Lr) / (rr - Lr),
          qr = (pr + tr) / (tr - pr);
        return ar.FromValuesToRef(kr, 0, 0, 0, 0, Sr, 0, 0, 0, 0, Rr, 0, yr, qr, Nr, 1, Cr), br && Cr.multiplyToRef(vr, Cr), Cr.markAsUpdated(), Cr
      }
      static ObliqueOffCenterLHToRef(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
        const Nr = -Cr * Math.cos(br),
          yr = -Cr * Math.sin(br);
        return ar.TranslationToRef(0, 0, -kr, er.Matrix[1]), ar.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Nr, yr, 1, 0, 0, 0, 0, 1, er.Matrix[0]), er.Matrix[1].multiplyToRef(er.Matrix[0], er.Matrix[0]), ar.TranslationToRef(0, 0, kr, er.Matrix[1]), er.Matrix[0].multiplyToRef(er.Matrix[1], er.Matrix[0]), ar.OrthoOffCenterLHToRef(rr, Lr, tr, pr, sr, Kr, Sr, Rr), er.Matrix[0].multiplyToRef(Sr, Sr), Sr
      }
      static OrthoOffCenterRH(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = new ar;
        return ar.OrthoOffCenterRHToRef(rr, Lr, tr, pr, sr, Kr, br, Cr), br
      }
      static OrthoOffCenterRHToRef(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        return ar.OrthoOffCenterLHToRef(rr, Lr, tr, pr, sr, Kr, Cr, br), Cr._m[10] *= -1, Cr
      }
      static ObliqueOffCenterRHToRef(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
        const Nr = Cr * Math.cos(br),
          yr = Cr * Math.sin(br);
        return ar.TranslationToRef(0, 0, kr, er.Matrix[1]), ar.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Nr, yr, 1, 0, 0, 0, 0, 1, er.Matrix[0]), er.Matrix[1].multiplyToRef(er.Matrix[0], er.Matrix[0]), ar.TranslationToRef(0, 0, -kr, er.Matrix[1]), er.Matrix[0].multiplyToRef(er.Matrix[1], er.Matrix[0]), ar.OrthoOffCenterRHToRef(rr, Lr, tr, pr, sr, Kr, Sr, Rr), er.Matrix[0].multiplyToRef(Sr, Sr), Sr
      }
      static PerspectiveLH(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Cr = new ar,
          br = 2 * tr / rr,
          kr = 2 * tr / Lr,
          Sr = (pr + tr) / (pr - tr),
          Rr = -2 * pr * tr / (pr - tr),
          Nr = Math.tan(Kr);
        return ar.FromValuesToRef(br, 0, 0, 0, 0, kr, 0, Nr, 0, 0, Sr, 1, 0, 0, Rr, 0, Cr), sr && Cr.multiplyToRef(vr, Cr), Cr._updateIdentityStatus(!1), Cr
      }
      static PerspectiveFovLH(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const br = new ar;
        return ar.PerspectiveFovLHToRef(rr, Lr, tr, pr, br, !0, sr, Kr, Cr), br
      }
      static PerspectiveFovLHToRef(rr, Lr, tr, pr, sr) {
        let Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Cr = arguments.length > 6 ? arguments[6] : void 0,
          br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Sr = tr,
          Rr = pr,
          Nr = 1 / Math.tan(.5 * rr),
          yr = Kr ? Nr / Lr : Nr,
          qr = Kr ? Nr : Nr * Lr,
          Br = kr && 0 === Sr ? -1 : 0 !== Rr ? (Rr + Sr) / (Rr - Sr) : 1,
          er = kr && 0 === Sr ? 2 * Rr : 0 !== Rr ? -2 * Rr * Sr / (Rr - Sr) : -2 * Sr,
          Zr = Math.tan(br);
        return ar.FromValuesToRef(yr, 0, 0, 0, 0, qr, 0, Zr, 0, 0, Br, 1, 0, 0, er, 0, sr), Cr && sr.multiplyToRef(vr, sr), sr._updateIdentityStatus(!1), sr
      }
      static PerspectiveFovReverseLHToRef(rr, Lr, tr, pr, sr) {
        let Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Cr = arguments.length > 6 ? arguments[6] : void 0,
          br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const kr = 1 / Math.tan(.5 * rr),
          Sr = Kr ? kr / Lr : kr,
          Rr = Kr ? kr : kr * Lr,
          Nr = Math.tan(br);
        return ar.FromValuesToRef(Sr, 0, 0, 0, 0, Rr, 0, Nr, 0, 0, -tr, 1, 0, 0, 1, 0, sr), Cr && sr.multiplyToRef(vr, sr), sr._updateIdentityStatus(!1), sr
      }
      static PerspectiveFovRH(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const br = new ar;
        return ar.PerspectiveFovRHToRef(rr, Lr, tr, pr, br, !0, sr, Kr, Cr), br
      }
      static PerspectiveFovRHToRef(rr, Lr, tr, pr, sr) {
        let Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Cr = arguments.length > 6 ? arguments[6] : void 0,
          br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Sr = tr,
          Rr = pr,
          Nr = 1 / Math.tan(.5 * rr),
          yr = Kr ? Nr / Lr : Nr,
          qr = Kr ? Nr : Nr * Lr,
          Br = kr && 0 === Sr ? 1 : 0 !== Rr ? -(Rr + Sr) / (Rr - Sr) : -1,
          er = kr && 0 === Sr ? 2 * Rr : 0 !== Rr ? -2 * Rr * Sr / (Rr - Sr) : -2 * Sr,
          Zr = Math.tan(br);
        return ar.FromValuesToRef(yr, 0, 0, 0, 0, qr, 0, Zr, 0, 0, Br, -1, 0, 0, er, 0, sr), Cr && sr.multiplyToRef(vr, sr), sr._updateIdentityStatus(!1), sr
      }
      static PerspectiveFovReverseRHToRef(rr, Lr, tr, pr, sr) {
        let Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Cr = arguments.length > 6 ? arguments[6] : void 0,
          br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const kr = 1 / Math.tan(.5 * rr),
          Sr = Kr ? kr / Lr : kr,
          Rr = Kr ? kr : kr * Lr,
          Nr = Math.tan(br);
        return ar.FromValuesToRef(Sr, 0, 0, 0, 0, Rr, 0, Nr, 0, 0, -tr, -1, 0, 0, -1, 0, sr), Cr && sr.multiplyToRef(vr, sr), sr._updateIdentityStatus(!1), sr
      }
      static GetFinalMatrix(rr, Lr, tr, pr, sr, Kr) {
        const Cr = rr.width,
          br = rr.height,
          kr = rr.x,
          Sr = rr.y,
          Rr = ar.FromValues(Cr / 2, 0, 0, 0, 0, -br / 2, 0, 0, 0, 0, Kr - sr, 0, kr + Cr / 2, br / 2 + Sr, sr, 1),
          Nr = new ar;
        return Lr.multiplyToRef(tr, Nr), Nr.multiplyToRef(pr, Nr), Nr.multiplyToRef(Rr, Nr)
      }
      static GetAsMatrix2x2(rr) {
        const Lr = rr.m,
          tr = [Lr[0], Lr[1], Lr[4], Lr[5]];
        return Kr.c.MatrixUse64Bits ? tr : new Float32Array(tr)
      }
      static GetAsMatrix3x3(rr) {
        const Lr = rr.m,
          tr = [Lr[0], Lr[1], Lr[2], Lr[4], Lr[5], Lr[6], Lr[8], Lr[9], Lr[10]];
        return Kr.c.MatrixUse64Bits ? tr : new Float32Array(tr)
      }
      static Transpose(rr) {
        const Lr = new ar;
        return ar.TransposeToRef(rr, Lr), Lr
      }
      static TransposeToRef(rr, Lr) {
        const tr = rr.m,
          pr = tr[0],
          sr = tr[4],
          Kr = tr[8],
          Cr = tr[12],
          br = tr[1],
          kr = tr[5],
          Sr = tr[9],
          Rr = tr[13],
          Nr = tr[2],
          yr = tr[6],
          qr = tr[10],
          Br = tr[14],
          ar = tr[3],
          er = tr[7],
          Zr = tr[11],
          vr = tr[15],
          wr = Lr._m;
        return wr[0] = pr, wr[1] = sr, wr[2] = Kr, wr[3] = Cr, wr[4] = br, wr[5] = kr, wr[6] = Sr, wr[7] = Rr, wr[8] = Nr, wr[9] = yr, wr[10] = qr, wr[11] = Br, wr[12] = ar, wr[13] = er, wr[14] = Zr, wr[15] = vr, Lr.markAsUpdated(), Lr._updateIdentityStatus(rr._isIdentity, rr._isIdentityDirty), Lr
      }
      static Reflection(rr) {
        const Lr = new ar;
        return ar.ReflectionToRef(rr, Lr), Lr
      }
      static ReflectionToRef(rr, Lr) {
        rr.normalize();
        const tr = rr.normal.x,
          pr = rr.normal.y,
          sr = rr.normal.z,
          Kr = -2 * tr,
          Cr = -2 * pr,
          br = -2 * sr;
        return ar.FromValuesToRef(Kr * tr + 1, Cr * tr, br * tr, 0, Kr * pr, Cr * pr + 1, br * pr, 0, Kr * sr, Cr * sr, br * sr + 1, 0, Kr * rr.d, Cr * rr.d, br * rr.d, 1, Lr), Lr
      }
      static FromXYZAxesToRef(rr, Lr, tr, pr) {
        return ar.FromValuesToRef(rr._x, rr._y, rr._z, 0, Lr._x, Lr._y, Lr._z, 0, tr._x, tr._y, tr._z, 0, 0, 0, 0, 1, pr), pr
      }
      static FromQuaternionToRef(rr, Lr) {
        const tr = rr._x * rr._x,
          pr = rr._y * rr._y,
          sr = rr._z * rr._z,
          Kr = rr._x * rr._y,
          Cr = rr._z * rr._w,
          br = rr._z * rr._x,
          kr = rr._y * rr._w,
          Sr = rr._y * rr._z,
          Rr = rr._x * rr._w;
        return Lr._m[0] = 1 - 2 * (pr + sr), Lr._m[1] = 2 * (Kr + Cr), Lr._m[2] = 2 * (br - kr), Lr._m[3] = 0, Lr._m[4] = 2 * (Kr - Cr), Lr._m[5] = 1 - 2 * (sr + tr), Lr._m[6] = 2 * (Sr + Rr), Lr._m[7] = 0, Lr._m[8] = 2 * (br + kr), Lr._m[9] = 2 * (Sr - Rr), Lr._m[10] = 1 - 2 * (pr + tr), Lr._m[11] = 0, Lr._m[12] = 0, Lr._m[13] = 0, Lr._m[14] = 0, Lr._m[15] = 1, Lr.markAsUpdated(), Lr
      }
    }
    ar._IdentityReadOnly = ar.Identity();
    class er {}
    er.ra = (0, sr.e)(11, yr.Zero), er.Matrix = (0, sr.e)(2, ar.Identity), er.Quaternion = (0, sr.e)(3, Br.Zero);
    class Zr {}
    Zr.Vector2 = (0, sr.e)(3, Nr.Zero), Zr.ra = (0, sr.e)(13, yr.Zero), Zr.Vector4 = (0, sr.e)(3, qr.Zero), Zr.Quaternion = (0, sr.e)(3, Br.Zero), Zr.Matrix = (0, sr.e)(8, ar.Identity);
    const vr = ar.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let wr = !1;

    function xr() {
      wr || (wr = !0, Object.defineProperties(Nr.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(yr.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(qr.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Br.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ar.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, Sr.h)("BABYLON.Vector2", Nr), (0, Sr.h)("BABYLON.Vector3", yr), (0, Sr.h)("BABYLON.Vector4", qr), (0, Sr.h)("BABYLON.Matrix", ar))
    }
  },
  39312: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    const pr = "undefined" !== typeof WeakRef;
    class sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(rr, Lr, tr, pr)
      }
      initialize(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = rr, this.skipNextObservers = Lr, this.target = tr, this.currentTarget = pr, this
      }
    }
    class Kr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = rr, this.mask = Lr, this.scope = tr, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(rr)
      }
    }
    class Cr {
      static FromPromise(rr, Lr) {
        const tr = new Cr;
        return rr.then((rr => {
          tr.notifyObservers(rr)
        })).catch((rr => {
          if (!Lr) throw rr;
          Lr.notifyObservers(rr)
        })), tr
      }
      get observers() {
        return this._observers
      }
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Lr, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sr(0), rr && (this._onObserverAdded = rr)
      }
      add(rr) {
        let Lr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!rr) return null;
        const sr = new Kr(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        sr.unregisterOnNextCall = tr, Lr ? this._observers.unshift(sr) : this._observers.push(sr), this._onObserverAdded && this._onObserverAdded(sr), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(sr, this._lastNotifiedValue);
        const Cr = pr ? new WeakRef(this) : {
          deref: () => this
        };
        return sr._remove = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Lr = Cr.deref();
          Lr && (rr ? Lr.remove(sr) : Lr._remove(sr))
        }, sr
      }
      addOnce(rr) {
        return this.add(rr, void 0, void 0, void 0, !0)
      }
      remove(rr) {
        if (!rr) return !1;
        rr._remove = null;
        return -1 !== this._observers.indexOf(rr) && (this._deferUnregister(rr), !0)
      }
      removeCallback(rr, Lr) {
        for (let tr = 0; tr < this._observers.length; tr++) {
          const pr = this._observers[tr];
          if (!pr._willBeUnregistered && (pr.callback === rr && (!Lr || Lr === pr.scope))) return this._deferUnregister(pr), !0
        }
        return !1
      }
      _deferUnregister(rr) {
        rr._willBeUnregistered || (this._numObserversMarkedAsDeleted++, rr.unregisterOnNextCall = !1, rr._willBeUnregistered = !0, setTimeout((() => {
          this._remove(rr)
        }), 0))
      }
      _remove(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!rr) return !1;
        const tr = this._observers.indexOf(rr);
        return -1 !== tr && (Lr && this._numObserversMarkedAsDeleted--, this._observers.splice(tr, 1), !0)
      }
      makeObserverTopPriority(rr) {
        this._remove(rr, !1), this._observers.unshift(rr)
      }
      makeObserverBottomPriority(rr) {
        this._remove(rr, !1), this._observers.push(rr)
      }
      notifyObservers(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = rr), !this._observers.length) return !0;
        const Kr = this._eventState;
        Kr.mask = Lr, Kr.target = tr, Kr.currentTarget = pr, Kr.skipNextObservers = !1, Kr.lastReturnValue = rr, Kr.userInfo = sr;
        for (const Cr of this._observers)
          if (!Cr._willBeUnregistered && (Cr.mask & Lr && (Cr.unregisterOnNextCall && this._deferUnregister(Cr), Cr.scope ? Kr.lastReturnValue = Cr.callback.apply(Cr.scope, [rr, Kr]) : Kr.lastReturnValue = Cr.callback(rr, Kr)), Kr.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Lr), rr._willBeUnregistered) return;
        const pr = this._eventState;
        pr.mask = tr, pr.skipNextObservers = !1, rr.unregisterOnNextCall && this._deferUnregister(rr), rr.callback(Lr, pr)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const rr = this._observers.pop();
          rr && (rr._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const rr = new Cr;
        return rr._observers = this._observers.slice(0), rr
      }
      hasSpecificMask() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Lr of this._observers)
          if (Lr.mask & rr || Lr.mask === rr) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);