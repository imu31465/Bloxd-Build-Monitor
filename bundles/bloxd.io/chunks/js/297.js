export const id = 297;
export const ids = [297];
export const modules = {
  40647: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(40655);
    class Vb {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Vb.Instances = [], Vb.OnEnginesDisposedObservable = new Yb.c, Vb._LastCreatedScene = null, Vb.UseFallbackTexture = !0, Vb.FallbackTexture = ""
  },
  40642: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      static SetMatrixPrecision(bb) {
        if (Yb.MatrixTrackPrecisionChange = !1, bb && !Yb.MatrixUse64Bits && Yb.MatrixTrackedMatrices)
          for (let Lb = 0; Lb < Yb.MatrixTrackedMatrices.length; ++Lb) {
            const bb = Yb.MatrixTrackedMatrices[Lb],
              Qb = bb._m;
            bb._m = new Array(16);
            for (let Lb = 0; Lb < 16; ++Lb) bb._m[Lb] = Qb[Lb]
          }
        Yb.MatrixUse64Bits = bb, Yb.MatrixCurrentType = Yb.MatrixUse64Bits ? Array : Float32Array, Yb.MatrixTrackedMatrices = null
      }
    }
    Yb.MatrixUse64Bits = !1, Yb.MatrixTrackPrecisionChange = !0, Yb.MatrixCurrentType = Float32Array, Yb.MatrixTrackedMatrices = []
  },
  40665: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      d: () => mb,
      f: () => fb,
      h: () => Yb,
      j: () => Hb,
      m: () => Sb
    });
    class Yb {}

    function Vb(bb) {
      bb.updateFlag = Yb._UpdateFlagSeed++
    }

    function Hb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Vb = bb.hrb(),
        Hb = Lb.hrb(),
        Sb = Vb[0],
        rb = Vb[1],
        fb = Vb[2],
        mb = Vb[3],
        Ab = Vb[4],
        Fb = Vb[5],
        wb = Vb[6],
        Xb = Vb[7],
        Gb = Vb[8],
        Tb = Vb[9],
        kb = Vb[10],
        ib = Vb[11],
        ab = Vb[12],
        lb = Vb[13],
        Nb = Vb[14],
        sb = Vb[15],
        xb = Hb[0],
        zb = Hb[1],
        Pb = Hb[2],
        gb = Hb[3],
        Jb = Hb[4],
        eb = Hb[5],
        Kb = Hb[6],
        pb = Hb[7],
        Mb = Hb[8],
        ob = Hb[9],
        jb = Hb[10],
        Ib = Hb[11],
        Eb = Hb[12],
        Ob = Hb[13],
        Bb = Hb[14],
        hb = Hb[15];
      Qb[Yb] = Sb * xb + rb * Jb + fb * Mb + mb * Eb, Qb[Yb + 1] = Sb * zb + rb * eb + fb * ob + mb * Ob, Qb[Yb + 2] = Sb * Pb + rb * Kb + fb * jb + mb * Bb, Qb[Yb + 3] = Sb * gb + rb * pb + fb * Ib + mb * hb, Qb[Yb + 4] = Ab * xb + Fb * Jb + wb * Mb + Xb * Eb, Qb[Yb + 5] = Ab * zb + Fb * eb + wb * ob + Xb * Ob, Qb[Yb + 6] = Ab * Pb + Fb * Kb + wb * jb + Xb * Bb, Qb[Yb + 7] = Ab * gb + Fb * pb + wb * Ib + Xb * hb, Qb[Yb + 8] = Gb * xb + Tb * Jb + kb * Mb + ib * Eb, Qb[Yb + 9] = Gb * zb + Tb * eb + kb * ob + ib * Ob, Qb[Yb + 10] = Gb * Pb + Tb * Kb + kb * jb + ib * Bb, Qb[Yb + 11] = Gb * gb + Tb * pb + kb * Ib + ib * hb, Qb[Yb + 12] = ab * xb + lb * Jb + Nb * Mb + sb * Eb, Qb[Yb + 13] = ab * zb + lb * eb + Nb * ob + sb * Ob, Qb[Yb + 14] = ab * Pb + lb * Kb + Nb * jb + sb * Bb, Qb[Yb + 15] = ab * gb + lb * pb + Nb * Ib + sb * hb
    }

    function Sb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Hb(bb, Lb, Qb.hrb(), Yb), Vb(Qb)
    }

    function rb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Yb = bb.hrb();
      Lb[Qb] = Yb[0], Lb[Qb + 1] = Yb[1], Lb[Qb + 2] = Yb[2], Lb[Qb + 3] = Yb[3], Lb[Qb + 4] = Yb[4], Lb[Qb + 5] = Yb[5], Lb[Qb + 6] = Yb[6], Lb[Qb + 7] = Yb[7], Lb[Qb + 8] = Yb[8], Lb[Qb + 9] = Yb[9], Lb[Qb + 10] = Yb[10], Lb[Qb + 11] = Yb[11], Lb[Qb + 12] = Yb[12], Lb[Qb + 13] = Yb[13], Lb[Qb + 14] = Yb[14], Lb[Qb + 15] = Yb[15]
    }

    function fb(bb, Lb) {
      const Qb = mb(bb, Lb.hrb());
      return Qb && Vb(Lb), Qb
    }

    function mb(bb, Lb) {
      const Qb = bb.hrb(),
        Yb = Qb[0],
        Vb = Qb[1],
        Hb = Qb[2],
        Sb = Qb[3],
        rb = Qb[4],
        fb = Qb[5],
        mb = Qb[6],
        Ab = Qb[7],
        Fb = Qb[8],
        wb = Qb[9],
        Xb = Qb[10],
        Gb = Qb[11],
        Tb = Qb[12],
        kb = Qb[13],
        ib = Qb[14],
        ab = Qb[15],
        lb = Xb * ab - ib * Gb,
        Nb = wb * ab - kb * Gb,
        sb = wb * ib - kb * Xb,
        xb = Fb * ab - Tb * Gb,
        zb = Fb * ib - Xb * Tb,
        Pb = Fb * kb - Tb * wb,
        gb = +(fb * lb - mb * Nb + Ab * sb),
        Jb = -(rb * lb - mb * xb + Ab * zb),
        eb = +(rb * Nb - fb * xb + Ab * Pb),
        Kb = -(rb * sb - fb * zb + mb * Pb),
        pb = Yb * gb + Vb * Jb + Hb * eb + Sb * Kb;
      if (0 === pb) return !1;
      const Mb = 1 / pb,
        ob = mb * ab - ib * Ab,
        jb = fb * ab - kb * Ab,
        Ib = fb * ib - kb * mb,
        Eb = rb * ab - Tb * Ab,
        Ob = rb * ib - Tb * mb,
        Bb = rb * kb - Tb * fb,
        hb = mb * Gb - Xb * Ab,
        tb = fb * Gb - wb * Ab,
        Cb = fb * Xb - wb * mb,
        qb = rb * Gb - Fb * Ab,
        ub = rb * Xb - Fb * mb,
        cb = rb * wb - Fb * fb,
        yb = -(Vb * lb - Hb * Nb + Sb * sb),
        Wb = +(Yb * lb - Hb * xb + Sb * zb),
        Db = -(Yb * Nb - Vb * xb + Sb * Pb),
        Ub = +(Yb * sb - Vb * zb + Hb * Pb),
        Zb = +(Vb * ob - Hb * jb + Sb * Ib),
        nb = -(Yb * ob - Hb * Eb + Sb * Ob),
        vb = +(Yb * jb - Vb * Eb + Sb * Bb),
        Rb = -(Yb * Ib - Vb * Ob + Hb * Bb),
        db = -(Vb * hb - Hb * tb + Sb * Cb),
        bL = +(Yb * hb - Hb * qb + Sb * ub),
        LL = -(Yb * tb - Vb * qb + Sb * cb),
        QL = +(Yb * Cb - Vb * ub + Hb * cb);
      return Lb[0] = gb * Mb, Lb[1] = yb * Mb, Lb[2] = Zb * Mb, Lb[3] = db * Mb, Lb[4] = Jb * Mb, Lb[5] = Wb * Mb, Lb[6] = nb * Mb, Lb[7] = bL * Mb, Lb[8] = eb * Mb, Lb[9] = Db * Mb, Lb[10] = vb * Mb, Lb[11] = LL * Mb, Lb[12] = Kb * Mb, Lb[13] = Ub * Mb, Lb[14] = Rb * Mb, Lb[15] = QL * Mb, !0
    }
    Yb._UpdateFlagSeed = 0
  },
  40628: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Tb,
      d: () => Gb,
      g: () => Nb,
      h: () => ib,
      i: () => Fb,
      l: () => wb,
      m: () => Xb
    });
    var Yb = Qb(40630),
      Vb = Qb(40638),
      Hb = Qb(40642),
      Sb = Qb(40647),
      rb = Qb(40659),
      fb = Qb(40665),
      mb = Qb(40674);
    const Ab = bb => parseInt(bb.toString().replace(/\W/g, ""));
    class Fb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = bb, this.y = Lb
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let bb = Ab(this.x);
        return bb = 397 * bb ^ Ab(this.y), bb
      }
      toArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return bb[Lb] = this.x, bb[Lb + 1] = this.y, this
      }
      HF(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Fb.FromArrayToRef(bb, Lb, this), this
      }
      hrb() {
        return [this.x, this.y]
      }
      qD(bb) {
        return this.x = bb.x, this.y = bb.y, this
      }
      vYb(bb, Lb) {
        return this.x = bb, this.y = Lb, this
      }
      set(bb, Lb) {
        return this.vYb(bb, Lb)
      }
      sYb(bb) {
        return this.vYb(bb, bb)
      }
      add(bb) {
        return new Fb(this.x + bb.x, this.y + bb.y)
      }
      addToRef(bb, Lb) {
        return Lb.x = this.x + bb.x, Lb.y = this.y + bb.y, Lb
      }
      addInPlace(bb) {
        return this.x += bb.x, this.y += bb.y, this
      }
      addInPlaceFromFloats(bb, Lb) {
        return this.x += bb, this.y += Lb, this
      }
      addVector3(bb) {
        return new Fb(this.x + bb.x, this.y + bb.y)
      }
      subtract(bb) {
        return new Fb(this.x - bb.x, this.y - bb.y)
      }
      subtractToRef(bb, Lb) {
        return Lb.x = this.x - bb.x, Lb.y = this.y - bb.y, Lb
      }
      EAb(bb) {
        return this.x -= bb.x, this.y -= bb.y, this
      }
      multiplyInPlace(bb) {
        return this.x *= bb.x, this.y *= bb.y, this
      }
      multiply(bb) {
        return new Fb(this.x * bb.x, this.y * bb.y)
      }
      multiplyToRef(bb, Lb) {
        return Lb.x = this.x * bb.x, Lb.y = this.y * bb.y, Lb
      }
      multiplyByFloats(bb, Lb) {
        return new Fb(this.x * bb, this.y * Lb)
      }
      divide(bb) {
        return new Fb(this.x / bb.x, this.y / bb.y)
      }
      divideToRef(bb, Lb) {
        return Lb.x = this.x / bb.x, Lb.y = this.y / bb.y, Lb
      }
      divideInPlace(bb) {
        return this.x = this.x / bb.x, this.y = this.y / bb.y, this
      }
      minimizeInPlace(bb) {
        return this.minimizeInPlaceFromFloats(bb.x, bb.y)
      }
      maximizeInPlace(bb) {
        return this.maximizeInPlaceFromFloats(bb.x, bb.y)
      }
      minimizeInPlaceFromFloats(bb, Lb) {
        return this.x = Math.min(bb, this.x), this.y = Math.min(Lb, this.y), this
      }
      maximizeInPlaceFromFloats(bb, Lb) {
        return this.x = Math.max(bb, this.x), this.y = Math.max(Lb, this.y), this
      }
      subtractFromFloats(bb, Lb) {
        return new Fb(this.x - bb, this.y - Lb)
      }
      subtractFromFloatsToRef(bb, Lb, Qb) {
        return Qb.x = this.x - bb, Qb.y = this.y - Lb, Qb
      }
      dT() {
        return new Fb(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(bb) {
        return bb.x = -this.x, bb.y = -this.y, bb
      }
      scaleInPlace(bb) {
        return this.x *= bb, this.y *= bb, this
      }
      scale(bb) {
        return new Fb(this.x * bb, this.y * bb)
      }
      scaleToRef(bb, Lb) {
        return Lb.x = this.x * bb, Lb.y = this.y * bb, Lb
      }
      scaleAndAddToRef(bb, Lb) {
        return Lb.x += this.x * bb, Lb.y += this.y * bb, Lb
      }
      equals(bb) {
        return bb && this.x === bb.x && this.y === bb.y
      }
      equalsWithEpsilon(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
        return bb && (0, rb.WithinEpsilon)(this.x, bb.x, Lb) && (0, rb.WithinEpsilon)(this.y, bb.y, Lb)
      }
      wFb(bb, Lb) {
        return this.x === bb && this.y === Lb
      }
      floor() {
        return new Fb(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(bb) {
        return bb.x = Math.floor(this.x), bb.y = Math.floor(this.y), bb
      }
      fract() {
        return new Fb(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(bb) {
        return bb.x = this.x - Math.floor(this.x), bb.y = this.y - Math.floor(this.y), bb
      }
      rotate(bb) {
        return this.rotateToRef(bb, new Fb)
      }
      rotateToRef(bb, Lb) {
        const Qb = Math.cos(bb),
          Yb = Math.sin(bb);
        return Lb.x = Qb * this.x - Yb * this.y, Lb.y = Yb * this.x + Qb * this.y, Lb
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
      normalizeFromLength(bb) {
        return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
      }
      normalizeToNew() {
        const bb = new Fb;
        return this.normalizeToRef(bb), bb
      }
      normalizeToRef(bb) {
        const Lb = this.length();
        return 0 === Lb || 1 === Lb ? (bb.x = this.x, bb.y = this.y, bb) : this.scaleToRef(1 / Lb, bb)
      }
      clone() {
        return new Fb(this.x, this.y)
      }
      dot(bb) {
        return this.x * bb.x + this.y * bb.y
      }
      static Zero() {
        return new Fb(0, 0)
      }
      static One() {
        return new Fb(1, 1)
      }
      static Random() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Fb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
      }
      static RandomToRef() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).vYb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
      }
      static get ZeroReadOnly() {
        return Fb._ZeroReadOnly
      }
      static FromArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Fb(bb[Lb], bb[Lb + 1])
      }
      static FromArrayToRef(bb, Lb, Qb) {
        return Qb.x = bb[Lb], Qb.y = bb[Lb + 1], Qb
      }
      static FromFloatsToRef(bb, Lb, Qb) {
        return Qb.vYb(bb, Lb), Qb
      }
      static CatmullRom(bb, Lb, Qb, Yb, Vb) {
        const Hb = Vb * Vb,
          Sb = Vb * Hb,
          rb = .5 * (2 * Lb.x + (-bb.x + Qb.x) * Vb + (2 * bb.x - 5 * Lb.x + 4 * Qb.x - Yb.x) * Hb + (-bb.x + 3 * Lb.x - 3 * Qb.x + Yb.x) * Sb),
          fb = .5 * (2 * Lb.y + (-bb.y + Qb.y) * Vb + (2 * bb.y - 5 * Lb.y + 4 * Qb.y - Yb.y) * Hb + (-bb.y + 3 * Lb.y - 3 * Qb.y + Yb.y) * Sb);
        return new Fb(rb, fb)
      }
      static ClampToRef(bb, Lb, Qb, Yb) {
        return Yb.x = (0, rb.Clamp)(bb.x, Lb.x, Qb.x), Yb.y = (0, rb.Clamp)(bb.y, Lb.y, Qb.y), Yb
      }
      static Clamp(bb, Lb, Qb) {
        const Yb = (0, rb.Clamp)(bb.x, Lb.x, Qb.x),
          Vb = (0, rb.Clamp)(bb.y, Lb.y, Qb.y);
        return new Fb(Yb, Vb)
      }
      static Hermite(bb, Lb, Qb, Yb, Vb) {
        const Hb = Vb * Vb,
          Sb = Vb * Hb,
          rb = 2 * Sb - 3 * Hb + 1,
          fb = -2 * Sb + 3 * Hb,
          mb = Sb - 2 * Hb + Vb,
          Ab = Sb - Hb,
          wb = bb.x * rb + Qb.x * fb + Lb.x * mb + Yb.x * Ab,
          Xb = bb.y * rb + Qb.y * fb + Lb.y * mb + Yb.y * Ab;
        return new Fb(wb, Xb)
      }
      static Hermite1stDerivative(bb, Lb, Qb, Yb, Vb) {
        return this.Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, new Fb)
      }
      static Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = Vb * Vb;
        return Hb.x = 6 * (Sb - Vb) * bb.x + (3 * Sb - 4 * Vb + 1) * Lb.x + 6 * (-Sb + Vb) * Qb.x + (3 * Sb - 2 * Vb) * Yb.x, Hb.y = 6 * (Sb - Vb) * bb.y + (3 * Sb - 4 * Vb + 1) * Lb.y + 6 * (-Sb + Vb) * Qb.y + (3 * Sb - 2 * Vb) * Yb.y, Hb
      }
      static Lerp(bb, Lb, Qb) {
        return Fb.LerpToRef(bb, Lb, Qb, new Fb)
      }
      static LerpToRef(bb, Lb, Qb, Yb) {
        return Yb.x = bb.x + (Lb.x - bb.x) * Qb, Yb.y = bb.y + (Lb.y - bb.y) * Qb, Yb
      }
      static Dot(bb, Lb) {
        return bb.x * Lb.x + bb.y * Lb.y
      }
      static Normalize(bb) {
        return Fb.NormalizeToRef(bb, new Fb)
      }
      static NormalizeToRef(bb, Lb) {
        return bb.normalizeToRef(Lb), Lb
      }
      static Minimize(bb, Lb) {
        const Qb = bb.x < Lb.x ? bb.x : Lb.x,
          Yb = bb.y < Lb.y ? bb.y : Lb.y;
        return new Fb(Qb, Yb)
      }
      static Maximize(bb, Lb) {
        const Qb = bb.x > Lb.x ? bb.x : Lb.x,
          Yb = bb.y > Lb.y ? bb.y : Lb.y;
        return new Fb(Qb, Yb)
      }
      static Transform(bb, Lb) {
        return Fb.TransformToRef(bb, Lb, new Fb)
      }
      static TransformToRef(bb, Lb, Qb) {
        const Yb = Lb.m,
          Vb = bb.x * Yb[0] + bb.y * Yb[4] + Yb[12],
          Hb = bb.x * Yb[1] + bb.y * Yb[5] + Yb[13];
        return Qb.x = Vb, Qb.y = Hb, Qb
      }
      static PointInTriangle(bb, Lb, Qb, Yb) {
        const Vb = .5 * (-Qb.y * Yb.x + Lb.y * (-Qb.x + Yb.x) + Lb.x * (Qb.y - Yb.y) + Qb.x * Yb.y),
          Hb = Vb < 0 ? -1 : 1,
          Sb = (Lb.y * Yb.x - Lb.x * Yb.y + (Yb.y - Lb.y) * bb.x + (Lb.x - Yb.x) * bb.y) * Hb,
          rb = (Lb.x * Qb.y - Lb.y * Qb.x + (Lb.y - Qb.y) * bb.x + (Qb.x - Lb.x) * bb.y) * Hb;
        return Sb > 0 && rb > 0 && Sb + rb < 2 * Vb * Hb
      }
      static Distance(bb, Lb) {
        return Math.sqrt(Fb.DistanceSquared(bb, Lb))
      }
      static DistanceSquared(bb, Lb) {
        const Qb = bb.x - Lb.x,
          Yb = bb.y - Lb.y;
        return Qb * Qb + Yb * Yb
      }
      static Center(bb, Lb) {
        return Fb.CenterToRef(bb, Lb, new Fb)
      }
      static CenterToRef(bb, Lb, Qb) {
        return Qb.vYb((bb.x + Lb.x) / 2, (bb.y + Lb.y) / 2)
      }
      static DistanceOfPointFromSegment(bb, Lb, Qb) {
        const Yb = Fb.DistanceSquared(Lb, Qb);
        if (0 === Yb) return Fb.Distance(bb, Lb);
        const Vb = Qb.subtract(Lb),
          Hb = Math.max(0, Math.min(1, Fb.Dot(bb.subtract(Lb), Vb) / Yb)),
          Sb = Lb.add(Vb.multiplyByFloats(Hb, Hb));
        return Fb.Distance(bb, Sb)
      }
    }
    Fb._V8PerformanceHack = new Fb(.5, .5), Fb._ZeroReadOnly = Fb.Zero();
    class wb {
      get x() {
        return this._x
      }
      set x(bb) {
        this._x = bb, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(bb) {
        this._y = bb, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(bb) {
        this._z = bb, this._isDirty = !0
      }
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = bb, this._y = Lb, this._z = Qb
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "jG"
      }
      getHashCode() {
        let bb = Ab(this._x);
        return bb = 397 * bb ^ Ab(this._y), bb = 397 * bb ^ Ab(this._z), bb
      }
      hrb() {
        return [this._x, this._y, this._z]
      }
      toArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return bb[Lb] = this._x, bb[Lb + 1] = this._y, bb[Lb + 2] = this._z, this
      }
      HF(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return wb.FromArrayToRef(bb, Lb, this), this
      }
      toQuaternion() {
        return Gb.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(bb) {
        return this._x += bb._x, this._y += bb._y, this._z += bb._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(bb, Lb, Qb) {
        return this._x += bb, this._y += Lb, this._z += Qb, this._isDirty = !0, this
      }
      add(bb) {
        return new wb(this._x + bb._x, this._y + bb._y, this._z + bb._z)
      }
      addToRef(bb, Lb) {
        return Lb._x = this._x + bb._x, Lb._y = this._y + bb._y, Lb._z = this._z + bb._z, Lb._isDirty = !0, Lb
      }
      EAb(bb) {
        return this._x -= bb._x, this._y -= bb._y, this._z -= bb._z, this._isDirty = !0, this
      }
      subtract(bb) {
        return new wb(this._x - bb._x, this._y - bb._y, this._z - bb._z)
      }
      subtractToRef(bb, Lb) {
        return this.subtractFromFloatsToRef(bb._x, bb._y, bb._z, Lb)
      }
      subtractFromFloats(bb, Lb, Qb) {
        return new wb(this._x - bb, this._y - Lb, this._z - Qb)
      }
      subtractFromFloatsToRef(bb, Lb, Qb, Yb) {
        return Yb._x = this._x - bb, Yb._y = this._y - Lb, Yb._z = this._z - Qb, Yb._isDirty = !0, Yb
      }
      dT() {
        return new wb(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(bb) {
        return bb._x = -1 * this._x, bb._y = -1 * this._y, bb._z = -1 * this._z, bb._isDirty = !0, bb
      }
      scaleInPlace(bb) {
        return this._x *= bb, this._y *= bb, this._z *= bb, this._isDirty = !0, this
      }
      scale(bb) {
        return new wb(this._x * bb, this._y * bb, this._z * bb)
      }
      scaleToRef(bb, Lb) {
        return Lb._x = this._x * bb, Lb._y = this._y * bb, Lb._z = this._z * bb, Lb._isDirty = !0, Lb
      }
      getNormalToRef(bb) {
        const Lb = this.length();
        let Qb = Math.acos(this._y / Lb);
        const Yb = Math.atan2(this._z, this._x);
        Qb > Math.PI / 2 ? Qb -= Math.PI / 2 : Qb += Math.PI / 2;
        const Vb = Lb * Math.sin(Qb) * Math.cos(Yb),
          Hb = Lb * Math.cos(Qb),
          Sb = Lb * Math.sin(Qb) * Math.sin(Yb);
        return bb.set(Vb, Hb, Sb), bb
      }
      applyRotationQuaternionToRef(bb, Lb) {
        const Qb = this._x,
          Yb = this._y,
          Vb = this._z,
          Hb = bb._x,
          Sb = bb._y,
          rb = bb._z,
          fb = bb._w,
          mb = 2 * (Sb * Vb - rb * Yb),
          Ab = 2 * (rb * Qb - Hb * Vb),
          Fb = 2 * (Hb * Yb - Sb * Qb);
        return Lb._x = Qb + fb * mb + Sb * Fb - rb * Ab, Lb._y = Yb + fb * Ab + rb * mb - Hb * Fb, Lb._z = Vb + fb * Fb + Hb * Ab - Sb * mb, Lb._isDirty = !0, Lb
      }
      applyRotationQuaternionInPlace(bb) {
        return this.applyRotationQuaternionToRef(bb, this)
      }
      applyRotationQuaternion(bb) {
        return this.applyRotationQuaternionToRef(bb, new wb)
      }
      scaleAndAddToRef(bb, Lb) {
        return Lb._x += this._x * bb, Lb._y += this._y * bb, Lb._z += this._z * bb, Lb._isDirty = !0, Lb
      }
      projectOnPlane(bb, Lb) {
        return this.projectOnPlaneToRef(bb, Lb, new wb)
      }
      projectOnPlaneToRef(bb, Lb, Qb) {
        const Yb = bb.normal,
          Vb = bb.d,
          Hb = kb.jG[0];
        this.subtractToRef(Lb, Hb), Hb.normalize();
        const Sb = wb.Dot(Hb, Yb);
        if (Math.abs(Sb) < 1e-10) Qb.sYb(1 / 0);
        else {
          const bb = -(wb.Dot(Lb, Yb) + Vb) / Sb,
            rb = Hb.scaleInPlace(bb);
          Lb.addToRef(rb, Qb)
        }
        return Qb
      }
      equals(bb) {
        return bb && this._x === bb._x && this._y === bb._y && this._z === bb._z
      }
      equalsWithEpsilon(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
        return bb && (0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb)
      }
      wFb(bb, Lb, Qb) {
        return this._x === bb && this._y === Lb && this._z === Qb
      }
      multiplyInPlace(bb) {
        return this._x *= bb._x, this._y *= bb._y, this._z *= bb._z, this._isDirty = !0, this
      }
      multiply(bb) {
        return this.multiplyByFloats(bb._x, bb._y, bb._z)
      }
      multiplyToRef(bb, Lb) {
        return Lb._x = this._x * bb._x, Lb._y = this._y * bb._y, Lb._z = this._z * bb._z, Lb._isDirty = !0, Lb
      }
      multiplyByFloats(bb, Lb, Qb) {
        return new wb(this._x * bb, this._y * Lb, this._z * Qb)
      }
      divide(bb) {
        return new wb(this._x / bb._x, this._y / bb._y, this._z / bb._z)
      }
      divideToRef(bb, Lb) {
        return Lb._x = this._x / bb._x, Lb._y = this._y / bb._y, Lb._z = this._z / bb._z, Lb._isDirty = !0, Lb
      }
      divideInPlace(bb) {
        return this._x = this._x / bb._x, this._y = this._y / bb._y, this._z = this._z / bb._z, this._isDirty = !0, this
      }
      minimizeInPlace(bb) {
        return this.minimizeInPlaceFromFloats(bb._x, bb._y, bb._z)
      }
      maximizeInPlace(bb) {
        return this.maximizeInPlaceFromFloats(bb._x, bb._y, bb._z)
      }
      minimizeInPlaceFromFloats(bb, Lb, Qb) {
        return bb < this._x && (this.x = bb), Lb < this._y && (this.y = Lb), Qb < this._z && (this.z = Qb), this
      }
      maximizeInPlaceFromFloats(bb, Lb, Qb) {
        return bb > this._x && (this.x = bb), Lb > this._y && (this.y = Lb), Qb > this._z && (this.z = Qb), this
      }
      isNonUniformWithinEpsilon(bb) {
        const Lb = Math.abs(this._x),
          Qb = Math.abs(this._y);
        if (!(0, rb.WithinEpsilon)(Lb, Qb, bb)) return !0;
        const Yb = Math.abs(this._z);
        return !(0, rb.WithinEpsilon)(Lb, Yb, bb) || !(0, rb.WithinEpsilon)(Qb, Yb, bb)
      }
      get isNonUniform() {
        const bb = Math.abs(this._x);
        if (bb !== Math.abs(this._y)) return !0;
        return bb !== Math.abs(this._z)
      }
      floorToRef(bb) {
        return bb._x = Math.floor(this._x), bb._y = Math.floor(this._y), bb._z = Math.floor(this._z), bb._isDirty = !0, bb
      }
      floor() {
        return new wb(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(bb) {
        return bb._x = this._x - Math.floor(this._x), bb._y = this._y - Math.floor(this._y), bb._z = this._z - Math.floor(this._z), bb._isDirty = !0, bb
      }
      fract() {
        return new wb(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(bb) {
        if ("xyz" === (bb = bb.toLowerCase())) return this;
        const Lb = kb.jG[0].qD(this);
        return this.x = Lb[bb[0]], this.y = Lb[bb[1]], this.z = Lb[bb[2]], this
      }
      rotateByQuaternionToRef(bb, Lb) {
        return bb.toRotationMatrix(kb.Matrix[0]), wb.TransformCoordinatesToRef(this, kb.Matrix[0], Lb), Lb
      }
      rotateByQuaternionAroundPointToRef(bb, Lb, Qb) {
        return this.subtractToRef(Lb, kb.jG[0]), kb.jG[0].rotateByQuaternionToRef(bb, kb.jG[0]), Lb.addToRef(kb.jG[0], Qb), Qb
      }
      cross(bb) {
        return wb.CrossToRef(this, bb, new wb)
      }
      normalizeFromLength(bb) {
        return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
      }
      normalizeToNew() {
        return this.normalizeToRef(new wb)
      }
      normalizeToRef(bb) {
        const Lb = this.length();
        return 0 === Lb || 1 === Lb ? (bb._x = this._x, bb._y = this._y, bb._z = this._z, bb._isDirty = !0, bb) : this.scaleToRef(1 / Lb, bb)
      }
      clone() {
        return new wb(this._x, this._y, this._z)
      }
      qD(bb) {
        return this.vYb(bb._x, bb._y, bb._z)
      }
      vYb(bb, Lb, Qb) {
        return this._x = bb, this._y = Lb, this._z = Qb, this._isDirty = !0, this
      }
      set(bb, Lb, Qb) {
        return this.vYb(bb, Lb, Qb)
      }
      sYb(bb) {
        return this._x = this._y = this._z = bb, this._isDirty = !0, this
      }
      static GetClipFactor(bb, Lb, Qb, Yb) {
        const Vb = wb.Dot(bb, Qb);
        return (Vb - Yb) / (Vb - wb.Dot(Lb, Qb))
      }
      static GetAngleBetweenVectors(bb, Lb, Qb) {
        const Yb = bb.normalizeToRef(kb.jG[1]),
          Vb = Lb.normalizeToRef(kb.jG[2]);
        let Hb = wb.Dot(Yb, Vb);
        Hb = (0, rb.Clamp)(Hb, -1, 1);
        const Sb = Math.acos(Hb),
          fb = kb.jG[3];
        return wb.CrossToRef(Yb, Vb, fb), wb.Dot(fb, Qb) > 0 ? isNaN(Sb) ? 0 : Sb : isNaN(Sb) ? -Math.PI : -Math.acos(Hb)
      }
      static GetAngleBetweenVectorsOnPlane(bb, Lb, Qb) {
        kb.jG[0].qD(bb);
        const Yb = kb.jG[0];
        kb.jG[1].qD(Lb);
        const Vb = kb.jG[1];
        kb.jG[2].qD(Qb);
        const Hb = kb.jG[2],
          Sb = kb.jG[3],
          fb = kb.jG[4];
        Yb.normalize(), Vb.normalize(), Hb.normalize(), wb.CrossToRef(Hb, Yb, Sb), wb.CrossToRef(Sb, Hb, fb);
        const mb = Math.atan2(wb.Dot(Vb, Sb), wb.Dot(Vb, fb));
        return (0, rb.NormalizeRadians)(mb)
      }
      static PitchYawRollToMoveBetweenPointsToRef(bb, Lb, Qb) {
        const Yb = ib.jG[0];
        return Lb.subtractToRef(bb, Yb), Qb._y = Math.atan2(Yb.x, Yb.z) || 0, Qb._x = Math.atan2(Math.sqrt(Yb.x ** 2 + Yb.z ** 2), Yb.y) || 0, Qb._z = 0, Qb._isDirty = !0, Qb
      }
      static PitchYawRollToMoveBetweenPoints(bb, Lb) {
        const Qb = wb.Zero();
        return wb.PitchYawRollToMoveBetweenPointsToRef(bb, Lb, Qb)
      }
      static SlerpToRef(bb, Lb, Qb, Vb) {
        Qb = (0, rb.Clamp)(Qb, 0, 1);
        const Hb = kb.jG[0],
          Sb = kb.jG[1];
        Hb.qD(bb);
        const fb = Hb.length();
        Hb.normalizeFromLength(fb), Sb.qD(Lb);
        const mb = Sb.length();
        Sb.normalizeFromLength(mb);
        const Ab = wb.Dot(Hb, Sb);
        let Fb, Xb;
        if (Ab < 1 - Yb.b) {
          const bb = Math.acos(Ab),
            Lb = 1 / Math.sin(bb);
          Fb = Math.sin((1 - Qb) * bb) * Lb, Xb = Math.sin(Qb * bb) * Lb
        } else Fb = 1 - Qb, Xb = Qb;
        return Hb.scaleInPlace(Fb), Sb.scaleInPlace(Xb), Vb.qD(Hb).addInPlace(Sb), Vb.scaleInPlace((0, rb.Lerp)(fb, mb, Qb)), Vb
      }
      static SmoothToRef(bb, Lb, Qb, Yb, Vb) {
        return wb.SlerpToRef(bb, Lb, 0 === Yb ? 1 : Qb / Yb, Vb), Vb
      }
      static FromArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new wb(bb[Lb], bb[Lb + 1], bb[Lb + 2])
      }
      static FromFloatArray(bb, Lb) {
        return wb.FromArray(bb, Lb)
      }
      static FromArrayToRef(bb, Lb, Qb) {
        return Qb._x = bb[Lb], Qb._y = bb[Lb + 1], Qb._z = bb[Lb + 2], Qb._isDirty = !0, Qb
      }
      static FromFloatArrayToRef(bb, Lb, Qb) {
        return wb.FromArrayToRef(bb, Lb, Qb)
      }
      static FromFloatsToRef(bb, Lb, Qb, Yb) {
        return Yb.vYb(bb, Lb, Qb), Yb
      }
      static Zero() {
        return new wb(0, 0, 0)
      }
      static One() {
        return new wb(1, 1, 1)
      }
      static Up() {
        return new wb(0, 1, 0)
      }
      static get UpReadOnly() {
        return wb._UpReadOnly
      }
      static get DownReadOnly() {
        return wb._DownReadOnly
      }
      static get RightReadOnly() {
        return wb._RightReadOnly
      }
      static get LeftReadOnly() {
        return wb._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return wb._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return wb._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return wb._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return wb._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return wb._ZeroReadOnly
      }
      static get OneReadOnly() {
        return wb._OneReadOnly
      }
      static Down() {
        return new wb(0, -1, 0)
      }
      static Forward() {
        return new wb(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new wb(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new wb(1, 0, 0)
      }
      static Left() {
        return new wb(-1, 0, 0)
      }
      static Random() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new wb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
      }
      static RandomToRef() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).vYb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
      }
      static TransformCoordinates(bb, Lb) {
        const Qb = wb.Zero();
        return wb.TransformCoordinatesToRef(bb, Lb, Qb), Qb
      }
      static TransformCoordinatesToRef(bb, Lb, Qb) {
        return wb.TransformCoordinatesFromFloatsToRef(bb._x, bb._y, bb._z, Lb, Qb), Qb
      }
      static TransformCoordinatesFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
        const Hb = Yb.m,
          Sb = bb * Hb[0] + Lb * Hb[4] + Qb * Hb[8] + Hb[12],
          rb = bb * Hb[1] + Lb * Hb[5] + Qb * Hb[9] + Hb[13],
          fb = bb * Hb[2] + Lb * Hb[6] + Qb * Hb[10] + Hb[14],
          mb = 1 / (bb * Hb[3] + Lb * Hb[7] + Qb * Hb[11] + Hb[15]);
        return Vb._x = Sb * mb, Vb._y = rb * mb, Vb._z = fb * mb, Vb._isDirty = !0, Vb
      }
      static TransformNormal(bb, Lb) {
        const Qb = wb.Zero();
        return wb.TransformNormalToRef(bb, Lb, Qb), Qb
      }
      static TransformNormalToRef(bb, Lb, Qb) {
        return this.TransformNormalFromFloatsToRef(bb._x, bb._y, bb._z, Lb, Qb), Qb
      }
      static TransformNormalFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
        const Hb = Yb.m;
        return Vb._x = bb * Hb[0] + Lb * Hb[4] + Qb * Hb[8], Vb._y = bb * Hb[1] + Lb * Hb[5] + Qb * Hb[9], Vb._z = bb * Hb[2] + Lb * Hb[6] + Qb * Hb[10], Vb._isDirty = !0, Vb
      }
      static CatmullRom(bb, Lb, Qb, Yb, Vb) {
        const Hb = Vb * Vb,
          Sb = Vb * Hb,
          rb = .5 * (2 * Lb._x + (-bb._x + Qb._x) * Vb + (2 * bb._x - 5 * Lb._x + 4 * Qb._x - Yb._x) * Hb + (-bb._x + 3 * Lb._x - 3 * Qb._x + Yb._x) * Sb),
          fb = .5 * (2 * Lb._y + (-bb._y + Qb._y) * Vb + (2 * bb._y - 5 * Lb._y + 4 * Qb._y - Yb._y) * Hb + (-bb._y + 3 * Lb._y - 3 * Qb._y + Yb._y) * Sb),
          mb = .5 * (2 * Lb._z + (-bb._z + Qb._z) * Vb + (2 * bb._z - 5 * Lb._z + 4 * Qb._z - Yb._z) * Hb + (-bb._z + 3 * Lb._z - 3 * Qb._z + Yb._z) * Sb);
        return new wb(rb, fb, mb)
      }
      static Clamp(bb, Lb, Qb) {
        const Yb = new wb;
        return wb.ClampToRef(bb, Lb, Qb, Yb), Yb
      }
      static ClampToRef(bb, Lb, Qb, Yb) {
        let Vb = bb._x;
        Vb = Vb > Qb._x ? Qb._x : Vb, Vb = Vb < Lb._x ? Lb._x : Vb;
        let Hb = bb._y;
        Hb = Hb > Qb._y ? Qb._y : Hb, Hb = Hb < Lb._y ? Lb._y : Hb;
        let Sb = bb._z;
        return Sb = Sb > Qb._z ? Qb._z : Sb, Sb = Sb < Lb._z ? Lb._z : Sb, Yb.vYb(Vb, Hb, Sb), Yb
      }
      static CheckExtends(bb, Lb, Qb) {
        Lb.minimizeInPlace(bb), Qb.maximizeInPlace(bb)
      }
      static Hermite(bb, Lb, Qb, Yb, Vb) {
        const Hb = Vb * Vb,
          Sb = Vb * Hb,
          rb = 2 * Sb - 3 * Hb + 1,
          fb = -2 * Sb + 3 * Hb,
          mb = Sb - 2 * Hb + Vb,
          Ab = Sb - Hb,
          Fb = bb._x * rb + Qb._x * fb + Lb._x * mb + Yb._x * Ab,
          Xb = bb._y * rb + Qb._y * fb + Lb._y * mb + Yb._y * Ab,
          Gb = bb._z * rb + Qb._z * fb + Lb._z * mb + Yb._z * Ab;
        return new wb(Fb, Xb, Gb)
      }
      static Hermite1stDerivative(bb, Lb, Qb, Yb, Vb) {
        const Hb = new wb;
        return this.Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb), Hb
      }
      static Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = Vb * Vb;
        return Hb._x = 6 * (Sb - Vb) * bb._x + (3 * Sb - 4 * Vb + 1) * Lb._x + 6 * (-Sb + Vb) * Qb._x + (3 * Sb - 2 * Vb) * Yb._x, Hb._y = 6 * (Sb - Vb) * bb._y + (3 * Sb - 4 * Vb + 1) * Lb._y + 6 * (-Sb + Vb) * Qb._y + (3 * Sb - 2 * Vb) * Yb._y, Hb._z = 6 * (Sb - Vb) * bb._z + (3 * Sb - 4 * Vb + 1) * Lb._z + 6 * (-Sb + Vb) * Qb._z + (3 * Sb - 2 * Vb) * Yb._z, Hb._isDirty = !0, Hb
      }
      static Lerp(bb, Lb, Qb) {
        const Yb = new wb(0, 0, 0);
        return wb.LerpToRef(bb, Lb, Qb, Yb), Yb
      }
      static LerpToRef(bb, Lb, Qb, Yb) {
        return Yb._x = bb._x + (Lb._x - bb._x) * Qb, Yb._y = bb._y + (Lb._y - bb._y) * Qb, Yb._z = bb._z + (Lb._z - bb._z) * Qb, Yb._isDirty = !0, Yb
      }
      static Dot(bb, Lb) {
        return bb._x * Lb._x + bb._y * Lb._y + bb._z * Lb._z
      }
      dot(bb) {
        return this._x * bb._x + this._y * bb._y + this._z * bb._z
      }
      static Cross(bb, Lb) {
        const Qb = new wb;
        return wb.CrossToRef(bb, Lb, Qb), Qb
      }
      static CrossToRef(bb, Lb, Qb) {
        const Yb = bb._y * Lb._z - bb._z * Lb._y,
          Vb = bb._z * Lb._x - bb._x * Lb._z,
          Hb = bb._x * Lb._y - bb._y * Lb._x;
        return Qb.vYb(Yb, Vb, Hb), Qb
      }
      static Normalize(bb) {
        const Lb = wb.Zero();
        return wb.NormalizeToRef(bb, Lb), Lb
      }
      static NormalizeToRef(bb, Lb) {
        return bb.normalizeToRef(Lb), Lb
      }
      static Project(bb, Lb, Qb, Yb) {
        const Vb = new wb;
        return wb.ProjectToRef(bb, Lb, Qb, Yb, Vb), Vb
      }
      static ProjectToRef(bb, Lb, Qb, Yb, Vb) {
        const Hb = Yb.width,
          rb = Yb.height,
          fb = Yb.x,
          mb = Yb.y,
          Ab = kb.Matrix[1],
          Fb = Sb.e.LastCreatedEngine?.isNDCHalfZRange,
          Xb = Fb ? 1 : .5,
          Gb = Fb ? 0 : .5;
        Tb.FromValuesToRef(Hb / 2, 0, 0, 0, 0, -rb / 2, 0, 0, 0, 0, Xb, 0, fb + Hb / 2, rb / 2 + mb, Gb, 1, Ab);
        const ib = kb.Matrix[0];
        return Lb.multiplyToRef(Qb, ib), ib.multiplyToRef(Ab, ib), wb.TransformCoordinatesToRef(bb, ib, Vb), Vb
      }
      static Reflect(bb, Lb) {
        return this.ReflectToRef(bb, Lb, new wb)
      }
      static ReflectToRef(bb, Lb, Qb) {
        const Yb = ib.jG[0];
        return Yb.qD(Lb).scaleInPlace(2 * wb.Dot(bb, Lb)), Qb.qD(bb).EAb(Yb)
      }
      static UnprojectFromTransform(bb, Lb, Qb, Yb, Vb) {
        return this.Unproject(bb, Lb, Qb, Yb, Vb, Tb.IdentityReadOnly)
      }
      static Unproject(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = new wb;
        return wb.UnprojectToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb), Sb
      }
      static UnprojectToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        return wb.UnprojectFloatsToRef(bb._x, bb._y, bb._z, Lb, Qb, Yb, Vb, Hb, Sb), Sb
      }
      static UnprojectFloatsToRef(bb, Lb, Qb, Yb, Vb, Hb, rb, fb, mb) {
        const Ab = kb.Matrix[0];
        Hb.multiplyToRef(rb, Ab), Ab.multiplyToRef(fb, Ab), Ab.invert();
        const Fb = kb.jG[0];
        return Fb.x = bb / Yb * 2 - 1, Fb.y = -(Lb / Vb * 2 - 1), Sb.e.LastCreatedEngine?.isNDCHalfZRange ? Fb.z = Qb : Fb.z = 2 * Qb - 1, wb.TransformCoordinatesToRef(Fb, Ab, mb), mb
      }
      static Minimize(bb, Lb) {
        const Qb = new wb;
        return Qb.qD(bb), Qb.minimizeInPlace(Lb), Qb
      }
      static Maximize(bb, Lb) {
        const Qb = new wb;
        return Qb.qD(bb), Qb.maximizeInPlace(Lb), Qb
      }
      static Distance(bb, Lb) {
        return Math.sqrt(wb.DistanceSquared(bb, Lb))
      }
      static DistanceSquared(bb, Lb) {
        const Qb = bb._x - Lb._x,
          Yb = bb._y - Lb._y,
          Vb = bb._z - Lb._z;
        return Qb * Qb + Yb * Yb + Vb * Vb
      }
      static ProjectOnTriangleToRef(bb, Lb, Qb, Vb, Hb) {
        const Sb = kb.jG[0],
          fb = kb.jG[1],
          mb = kb.jG[2],
          Ab = kb.jG[3],
          Fb = kb.jG[4];
        Qb.subtractToRef(Lb, Sb), Vb.subtractToRef(Lb, fb), Vb.subtractToRef(Qb, mb);
        const Xb = Sb.length(),
          Gb = fb.length(),
          Tb = mb.length();
        if (Xb < Yb.b || Gb < Yb.b || Tb < Yb.b) return Hb.qD(Lb), wb.Distance(bb, Lb);
        bb.subtractToRef(Lb, Fb), wb.CrossToRef(Sb, fb, Ab);
        const ib = Ab.length();
        if (ib < Yb.b) return Hb.qD(Lb), wb.Distance(bb, Lb);
        Ab.normalizeFromLength(ib);
        let ab = Fb.length();
        if (ab < Yb.b) return Hb.qD(Lb), 0;
        Fb.normalizeFromLength(ab);
        const lb = wb.Dot(Ab, Fb),
          Nb = kb.jG[5],
          sb = kb.jG[6];
        Nb.qD(Ab).scaleInPlace(-ab * lb), sb.qD(bb).addInPlace(Nb);
        const xb = kb.jG[4],
          zb = kb.jG[5],
          Pb = kb.jG[7],
          gb = kb.jG[8];
        xb.qD(Sb).scaleInPlace(1 / Xb), gb.qD(fb).scaleInPlace(1 / Gb), xb.addInPlace(gb).scaleInPlace(-1), zb.qD(Sb).scaleInPlace(-1 / Xb), gb.qD(mb).scaleInPlace(1 / Tb), zb.addInPlace(gb).scaleInPlace(-1), Pb.qD(mb).scaleInPlace(-1 / Tb), gb.qD(fb).scaleInPlace(-1 / Gb), Pb.addInPlace(gb).scaleInPlace(-1);
        const Jb = kb.jG[9];
        let eb;
        Jb.qD(sb).EAb(Lb), wb.CrossToRef(xb, Jb, gb), eb = wb.Dot(gb, Ab);
        const Kb = eb;
        Jb.qD(sb).EAb(Qb), wb.CrossToRef(zb, Jb, gb), eb = wb.Dot(gb, Ab);
        const pb = eb;
        Jb.qD(sb).EAb(Vb), wb.CrossToRef(Pb, Jb, gb), eb = wb.Dot(gb, Ab);
        const Mb = eb,
          ob = kb.jG[10];
        let jb, Ib;
        Kb > 0 && pb < 0 ? (ob.qD(Sb), jb = Lb, Ib = Qb) : pb > 0 && Mb < 0 ? (ob.qD(mb), jb = Qb, Ib = Vb) : (ob.qD(fb).scaleInPlace(-1), jb = Vb, Ib = Lb);
        const Eb = kb.jG[9],
          Ob = kb.jG[4];
        jb.subtractToRef(sb, gb), Ib.subtractToRef(sb, Eb), wb.CrossToRef(gb, Eb, Ob);
        if (!(wb.Dot(Ob, Ab) < 0)) return Hb.qD(sb), Math.abs(ab * lb);
        const Bb = kb.jG[5];
        wb.CrossToRef(ob, Ob, Bb), Bb.normalize();
        const hb = kb.jG[9];
        hb.qD(jb).EAb(sb);
        const tb = hb.length();
        if (tb < Yb.b) return Hb.qD(jb), wb.Distance(bb, jb);
        hb.normalizeFromLength(tb);
        const Cb = wb.Dot(Bb, hb),
          qb = kb.jG[7];
        qb.qD(sb).addInPlace(Bb.scaleInPlace(tb * Cb)), gb.qD(qb).EAb(jb), ab = ob.length(), ob.normalizeFromLength(ab);
        let ub = wb.Dot(gb, ob) / Math.max(ab, Yb.b);
        return ub = (0, rb.Clamp)(ub, 0, 1), qb.qD(jb).addInPlace(ob.scaleInPlace(ub * ab)), Hb.qD(qb), wb.Distance(bb, qb)
      }
      static Center(bb, Lb) {
        return wb.CenterToRef(bb, Lb, wb.Zero())
      }
      static CenterToRef(bb, Lb, Qb) {
        return Qb.vYb((bb._x + Lb._x) / 2, (bb._y + Lb._y) / 2, (bb._z + Lb._z) / 2)
      }
      static RotationFromAxis(bb, Lb, Qb) {
        const Yb = new wb;
        return wb.RotationFromAxisToRef(bb, Lb, Qb, Yb), Yb
      }
      static RotationFromAxisToRef(bb, Lb, Qb, Yb) {
        const Vb = kb.Quaternion[0];
        return Gb.RotationQuaternionFromAxisToRef(bb, Lb, Qb, Vb), Vb.toEulerAnglesToRef(Yb), Yb
      }
    }
    wb._V8PerformanceHack = new wb(.5, .5, .5), wb._UpReadOnly = wb.Up(), wb._DownReadOnly = wb.Down(), wb._LeftHandedForwardReadOnly = wb.Forward(!1), wb._RightHandedForwardReadOnly = wb.Forward(!0), wb._LeftHandedBackwardReadOnly = wb.Backward(!1), wb._RightHandedBackwardReadOnly = wb.Backward(!0), wb._RightReadOnly = wb.Right(), wb._LeftReadOnly = wb.Left(), wb._ZeroReadOnly = wb.Zero(), wb._OneReadOnly = wb.One();
    class Xb {
      get x() {
        return this._x
      }
      set x(bb) {
        this._x = bb, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(bb) {
        this._y = bb, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(bb) {
        this._z = bb, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(bb) {
        this._w = bb, this._isDirty = !0
      }
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let bb = Ab(this._x);
        return bb = 397 * bb ^ Ab(this._y), bb = 397 * bb ^ Ab(this._z), bb = 397 * bb ^ Ab(this._w), bb
      }
      hrb() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(bb, Lb) {
        return void 0 === Lb && (Lb = 0), bb[Lb] = this._x, bb[Lb + 1] = this._y, bb[Lb + 2] = this._z, bb[Lb + 3] = this._w, this
      }
      HF(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Xb.FromArrayToRef(bb, Lb, this), this
      }
      addInPlace(bb) {
        return this.x += bb._x, this.y += bb._y, this.z += bb._z, this.w += bb._w, this
      }
      addInPlaceFromFloats(bb, Lb, Qb, Yb) {
        return this.x += bb, this.y += Lb, this.z += Qb, this.w += Yb, this
      }
      add(bb) {
        return new Xb(this._x + bb.x, this._y + bb.y, this._z + bb.z, this._w + bb.w)
      }
      addToRef(bb, Lb) {
        return Lb.x = this._x + bb.x, Lb.y = this._y + bb.y, Lb.z = this._z + bb.z, Lb.w = this._w + bb.w, Lb
      }
      EAb(bb) {
        return this.x -= bb.x, this.y -= bb.y, this.z -= bb.z, this.w -= bb.w, this
      }
      subtract(bb) {
        return new Xb(this._x - bb.x, this._y - bb.y, this._z - bb.z, this._w - bb.w)
      }
      subtractToRef(bb, Lb) {
        return Lb.x = this._x - bb.x, Lb.y = this._y - bb.y, Lb.z = this._z - bb.z, Lb.w = this._w - bb.w, Lb
      }
      subtractFromFloats(bb, Lb, Qb, Yb) {
        return new Xb(this._x - bb, this._y - Lb, this._z - Qb, this._w - Yb)
      }
      subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
        return Vb.x = this._x - bb, Vb.y = this._y - Lb, Vb.z = this._z - Qb, Vb.w = this._w - Yb, Vb
      }
      dT() {
        return new Xb(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(bb) {
        return bb.x = -this._x, bb.y = -this._y, bb.z = -this._z, bb.w = -this._w, bb
      }
      scaleInPlace(bb) {
        return this.x *= bb, this.y *= bb, this.z *= bb, this.w *= bb, this
      }
      scale(bb) {
        return new Xb(this._x * bb, this._y * bb, this._z * bb, this._w * bb)
      }
      scaleToRef(bb, Lb) {
        return Lb.x = this._x * bb, Lb.y = this._y * bb, Lb.z = this._z * bb, Lb.w = this._w * bb, Lb
      }
      scaleAndAddToRef(bb, Lb) {
        return Lb.x += this._x * bb, Lb.y += this._y * bb, Lb.z += this._z * bb, Lb.w += this._w * bb, Lb
      }
      equals(bb) {
        return bb && this._x === bb.x && this._y === bb.y && this._z === bb.z && this._w === bb.w
      }
      equalsWithEpsilon(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
        return bb && (0, rb.WithinEpsilon)(this._x, bb.x, Lb) && (0, rb.WithinEpsilon)(this._y, bb.y, Lb) && (0, rb.WithinEpsilon)(this._z, bb.z, Lb) && (0, rb.WithinEpsilon)(this._w, bb.w, Lb)
      }
      wFb(bb, Lb, Qb, Yb) {
        return this._x === bb && this._y === Lb && this._z === Qb && this._w === Yb
      }
      multiplyInPlace(bb) {
        return this.x *= bb.x, this.y *= bb.y, this.z *= bb.z, this.w *= bb.w, this
      }
      multiply(bb) {
        return new Xb(this._x * bb.x, this._y * bb.y, this._z * bb.z, this._w * bb.w)
      }
      multiplyToRef(bb, Lb) {
        return Lb.x = this._x * bb.x, Lb.y = this._y * bb.y, Lb.z = this._z * bb.z, Lb.w = this._w * bb.w, Lb
      }
      multiplyByFloats(bb, Lb, Qb, Yb) {
        return new Xb(this._x * bb, this._y * Lb, this._z * Qb, this._w * Yb)
      }
      divide(bb) {
        return new Xb(this._x / bb.x, this._y / bb.y, this._z / bb.z, this._w / bb.w)
      }
      divideToRef(bb, Lb) {
        return Lb.x = this._x / bb.x, Lb.y = this._y / bb.y, Lb.z = this._z / bb.z, Lb.w = this._w / bb.w, Lb
      }
      divideInPlace(bb) {
        return this.divideToRef(bb, this)
      }
      minimizeInPlace(bb) {
        return bb.x < this._x && (this.x = bb.x), bb.y < this._y && (this.y = bb.y), bb.z < this._z && (this.z = bb.z), bb.w < this._w && (this.w = bb.w), this
      }
      maximizeInPlace(bb) {
        return bb.x > this._x && (this.x = bb.x), bb.y > this._y && (this.y = bb.y), bb.z > this._z && (this.z = bb.z), bb.w > this._w && (this.w = bb.w), this
      }
      minimizeInPlaceFromFloats(bb, Lb, Qb, Yb) {
        return this.x = Math.min(bb, this._x), this.y = Math.min(Lb, this._y), this.z = Math.min(Qb, this._z), this.w = Math.min(Yb, this._w), this
      }
      maximizeInPlaceFromFloats(bb, Lb, Qb, Yb) {
        return this.x = Math.max(bb, this._x), this.y = Math.max(Lb, this._y), this.z = Math.max(Qb, this._z), this.w = Math.max(Yb, this._w), this
      }
      floorToRef(bb) {
        return bb.x = Math.floor(this._x), bb.y = Math.floor(this._y), bb.z = Math.floor(this._z), bb.w = Math.floor(this._w), bb
      }
      floor() {
        return new Xb(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(bb) {
        return bb.x = this._x - Math.floor(this._x), bb.y = this._y - Math.floor(this._y), bb.z = this._z - Math.floor(this._z), bb.w = this._w - Math.floor(this._w), bb
      }
      fract() {
        return new Xb(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(bb) {
        return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
      }
      normalizeToNew() {
        return this.normalizeToRef(new Xb)
      }
      normalizeToRef(bb) {
        const Lb = this.length();
        return 0 === Lb || 1 === Lb ? (bb.x = this._x, bb.y = this._y, bb.z = this._z, bb.w = this._w, bb) : this.scaleToRef(1 / Lb, bb)
      }
      toVector3() {
        return new wb(this._x, this._y, this._z)
      }
      clone() {
        return new Xb(this._x, this._y, this._z, this._w)
      }
      qD(bb) {
        return this.x = bb.x, this.y = bb.y, this.z = bb.z, this.w = bb.w, this
      }
      vYb(bb, Lb, Qb, Yb) {
        return this.x = bb, this.y = Lb, this.z = Qb, this.w = Yb, this
      }
      set(bb, Lb, Qb, Yb) {
        return this.vYb(bb, Lb, Qb, Yb)
      }
      sYb(bb) {
        return this.x = this.y = this.z = this.w = bb, this
      }
      dot(bb) {
        return this._x * bb.x + this._y * bb.y + this._z * bb.z + this._w * bb.w
      }
      static FromArray(bb, Lb) {
        return Lb || (Lb = 0), new Xb(bb[Lb], bb[Lb + 1], bb[Lb + 2], bb[Lb + 3])
      }
      static FromArrayToRef(bb, Lb, Qb) {
        return Qb.x = bb[Lb], Qb.y = bb[Lb + 1], Qb.z = bb[Lb + 2], Qb.w = bb[Lb + 3], Qb
      }
      static FromFloatArrayToRef(bb, Lb, Qb) {
        return Xb.FromArrayToRef(bb, Lb, Qb), Qb
      }
      static FromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
        return Vb.x = bb, Vb.y = Lb, Vb.z = Qb, Vb.w = Yb, Vb
      }
      static Zero() {
        return new Xb(0, 0, 0, 0)
      }
      static One() {
        return new Xb(1, 1, 1, 1)
      }
      static Random() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Xb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
      }
      static RandomToRef() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        return Qb.x = (0, rb.RandomRange)(bb, Lb), Qb.y = (0, rb.RandomRange)(bb, Lb), Qb.z = (0, rb.RandomRange)(bb, Lb), Qb.w = (0, rb.RandomRange)(bb, Lb), Qb
      }
      static Clamp(bb, Lb, Qb) {
        return Xb.ClampToRef(bb, Lb, Qb, new Xb)
      }
      static ClampToRef(bb, Lb, Qb, Yb) {
        return Yb.x = (0, rb.Clamp)(bb.x, Lb.x, Qb.x), Yb.y = (0, rb.Clamp)(bb.y, Lb.y, Qb.y), Yb.z = (0, rb.Clamp)(bb.z, Lb.z, Qb.z), Yb.w = (0, rb.Clamp)(bb.w, Lb.w, Qb.w), Yb
      }
      static CheckExtends(bb, Lb, Qb) {
        Lb.minimizeInPlace(bb), Qb.maximizeInPlace(bb)
      }
      static get ZeroReadOnly() {
        return Xb._ZeroReadOnly
      }
      static Normalize(bb) {
        return Xb.NormalizeToRef(bb, new Xb)
      }
      static NormalizeToRef(bb, Lb) {
        return bb.normalizeToRef(Lb), Lb
      }
      static Minimize(bb, Lb) {
        const Qb = new Xb;
        return Qb.qD(bb), Qb.minimizeInPlace(Lb), Qb
      }
      static Maximize(bb, Lb) {
        const Qb = new Xb;
        return Qb.qD(bb), Qb.maximizeInPlace(Lb), Qb
      }
      static Distance(bb, Lb) {
        return Math.sqrt(Xb.DistanceSquared(bb, Lb))
      }
      static DistanceSquared(bb, Lb) {
        const Qb = bb.x - Lb.x,
          Yb = bb.y - Lb.y,
          Vb = bb.z - Lb.z,
          Hb = bb.w - Lb.w;
        return Qb * Qb + Yb * Yb + Vb * Vb + Hb * Hb
      }
      static Center(bb, Lb) {
        return Xb.CenterToRef(bb, Lb, new Xb)
      }
      static CenterToRef(bb, Lb, Qb) {
        return Qb.x = (bb.x + Lb.x) / 2, Qb.y = (bb.y + Lb.y) / 2, Qb.z = (bb.z + Lb.z) / 2, Qb.w = (bb.w + Lb.w) / 2, Qb
      }
      static TransformCoordinates(bb, Lb) {
        return Xb.TransformCoordinatesToRef(bb, Lb, new Xb)
      }
      static TransformCoordinatesToRef(bb, Lb, Qb) {
        return Xb.TransformCoordinatesFromFloatsToRef(bb._x, bb._y, bb._z, Lb, Qb), Qb
      }
      static TransformCoordinatesFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
        const Hb = Yb.m,
          Sb = bb * Hb[0] + Lb * Hb[4] + Qb * Hb[8] + Hb[12],
          rb = bb * Hb[1] + Lb * Hb[5] + Qb * Hb[9] + Hb[13],
          fb = bb * Hb[2] + Lb * Hb[6] + Qb * Hb[10] + Hb[14],
          mb = bb * Hb[3] + Lb * Hb[7] + Qb * Hb[11] + Hb[15];
        return Vb.x = Sb, Vb.y = rb, Vb.z = fb, Vb.w = mb, Vb
      }
      static TransformNormal(bb, Lb) {
        return Xb.TransformNormalToRef(bb, Lb, new Xb)
      }
      static TransformNormalToRef(bb, Lb, Qb) {
        const Yb = Lb.m,
          Vb = bb.x * Yb[0] + bb.y * Yb[4] + bb.z * Yb[8],
          Hb = bb.x * Yb[1] + bb.y * Yb[5] + bb.z * Yb[9],
          Sb = bb.x * Yb[2] + bb.y * Yb[6] + bb.z * Yb[10];
        return Qb.x = Vb, Qb.y = Hb, Qb.z = Sb, Qb.w = bb.w, Qb
      }
      static TransformNormalFromFloatsToRef(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = Vb.m;
        return Hb.x = bb * Sb[0] + Lb * Sb[4] + Qb * Sb[8], Hb.y = bb * Sb[1] + Lb * Sb[5] + Qb * Sb[9], Hb.z = bb * Sb[2] + Lb * Sb[6] + Qb * Sb[10], Hb.w = Yb, Hb
      }
      static FromVector3(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Xb(bb._x, bb._y, bb._z, Lb)
      }
      static Dot(bb, Lb) {
        return bb.x * Lb.x + bb.y * Lb.y + bb.z * Lb.z + bb.w * Lb.w
      }
    }
    Xb._V8PerformanceHack = new Xb(.5, .5, .5, .5), Xb._ZeroReadOnly = Xb.Zero();
    class Gb {
      get x() {
        return this._x
      }
      set x(bb) {
        this._x = bb, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(bb) {
        this._y = bb, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(bb) {
        this._z = bb, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(bb) {
        this._w = bb, this._isDirty = !0
      }
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let bb = Ab(this._x);
        return bb = 397 * bb ^ Ab(this._y), bb = 397 * bb ^ Ab(this._z), bb = 397 * bb ^ Ab(this._w), bb
      }
      hrb() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return bb[Lb] = this._x, bb[Lb + 1] = this._y, bb[Lb + 2] = this._z, bb[Lb + 3] = this._w, this
      }
      HF(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Gb.FromArrayToRef(bb, Lb, this)
      }
      equals(bb) {
        return bb && this._x === bb._x && this._y === bb._y && this._z === bb._z && this._w === bb._w
      }
      equalsWithEpsilon(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
        return bb && (0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, bb._w, Lb)
      }
      isApprox(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
        return bb && ((0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, bb._w, Lb) || (0, rb.WithinEpsilon)(this._x, -bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, -bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, -bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, -bb._w, Lb))
      }
      clone() {
        return new Gb(this._x, this._y, this._z, this._w)
      }
      qD(bb) {
        return this._x = bb._x, this._y = bb._y, this._z = bb._z, this._w = bb._w, this._isDirty = !0, this
      }
      vYb(bb, Lb, Qb, Yb) {
        return this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb, this._isDirty = !0, this
      }
      set(bb, Lb, Qb, Yb) {
        return this.vYb(bb, Lb, Qb, Yb)
      }
      sYb(bb) {
        return this.vYb(bb, bb, bb, bb)
      }
      add(bb) {
        return new Gb(this._x + bb._x, this._y + bb._y, this._z + bb._z, this._w + bb._w)
      }
      addInPlace(bb) {
        return this._x += bb._x, this._y += bb._y, this._z += bb._z, this._w += bb._w, this._isDirty = !0, this
      }
      addToRef(bb, Lb) {
        return Lb._x = this._x + bb._x, Lb._y = this._y + bb._y, Lb._z = this._z + bb._z, Lb._w = this._w + bb._w, Lb._isDirty = !0, Lb
      }
      addInPlaceFromFloats(bb, Lb, Qb, Yb) {
        return this._x += bb, this._y += Lb, this._z += Qb, this._w += Yb, this._isDirty = !0, this
      }
      subtractToRef(bb, Lb) {
        return Lb._x = this._x - bb._x, Lb._y = this._y - bb._y, Lb._z = this._z - bb._z, Lb._w = this._w - bb._w, Lb._isDirty = !0, Lb
      }
      subtractFromFloats(bb, Lb, Qb, Yb) {
        return this.subtractFromFloatsToRef(bb, Lb, Qb, Yb, new Gb)
      }
      subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
        return Vb._x = this._x - bb, Vb._y = this._y - Lb, Vb._z = this._z - Qb, Vb._w = this._w - Yb, Vb._isDirty = !0, Vb
      }
      subtract(bb) {
        return new Gb(this._x - bb._x, this._y - bb._y, this._z - bb._z, this._w - bb._w)
      }
      EAb(bb) {
        return this._x -= bb._x, this._y -= bb._y, this._z -= bb._z, this._w -= bb._w, this._isDirty = !0, this
      }
      scale(bb) {
        return new Gb(this._x * bb, this._y * bb, this._z * bb, this._w * bb)
      }
      scaleToRef(bb, Lb) {
        return Lb._x = this._x * bb, Lb._y = this._y * bb, Lb._z = this._z * bb, Lb._w = this._w * bb, Lb._isDirty = !0, Lb
      }
      scaleInPlace(bb) {
        return this._x *= bb, this._y *= bb, this._z *= bb, this._w *= bb, this._isDirty = !0, this
      }
      scaleAndAddToRef(bb, Lb) {
        return Lb._x += this._x * bb, Lb._y += this._y * bb, Lb._z += this._z * bb, Lb._w += this._w * bb, Lb._isDirty = !0, Lb
      }
      multiply(bb) {
        const Lb = new Gb(0, 0, 0, 1);
        return this.multiplyToRef(bb, Lb), Lb
      }
      multiplyToRef(bb, Lb) {
        const Qb = this._x * bb._w + this._y * bb._z - this._z * bb._y + this._w * bb._x,
          Yb = -this._x * bb._z + this._y * bb._w + this._z * bb._x + this._w * bb._y,
          Vb = this._x * bb._y - this._y * bb._x + this._z * bb._w + this._w * bb._z,
          Hb = -this._x * bb._x - this._y * bb._y - this._z * bb._z + this._w * bb._w;
        return Lb.vYb(Qb, Yb, Vb, Hb), Lb
      }
      multiplyInPlace(bb) {
        return this.multiplyToRef(bb, this)
      }
      multiplyByFloats(bb, Lb, Qb, Yb) {
        return this._x *= bb, this._y *= Lb, this._z *= Qb, this._w *= Yb, this._isDirty = !0, this
      }
      divide(bb) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(bb, Lb) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(bb) {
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
      dT() {
        return this.negateToRef(new Gb)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(bb) {
        return bb._x = -this._x, bb._y = -this._y, bb._z = -this._z, bb._w = -this._w, bb._isDirty = !0, bb
      }
      wFb(bb, Lb, Qb, Yb) {
        return this._x === bb && this._y === Lb && this._z === Qb && this._w === Yb
      }
      floorToRef(bb) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(bb) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(bb) {
        return bb.vYb(-this._x, -this._y, -this._z, this._w), bb
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new Gb(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const bb = this.conjugate(),
          Lb = this.lengthSquared();
        return 0 == Lb || 1 == Lb || bb.scaleInPlace(1 / Lb), bb
      }
      invertInPlace() {
        this.conjugateInPlace();
        const bb = this.lengthSquared();
        return 0 == bb || 1 == bb || this.scaleInPlace(1 / bb), this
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
      normalizeFromLength(bb) {
        return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
      }
      normalizeToNew() {
        const bb = new Gb(0, 0, 0, 1);
        return this.normalizeToRef(bb), bb
      }
      normalizeToRef(bb) {
        const Lb = this.length();
        return 0 === Lb || 1 === Lb ? bb.vYb(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Lb, bb)
      }
      toEulerAngles() {
        const bb = wb.Zero();
        return this.toEulerAnglesToRef(bb), bb
      }
      toEulerAnglesToRef(bb) {
        const Lb = this._z,
          Qb = this._x,
          Yb = this._y,
          Vb = this._w,
          Hb = Yb * Lb - Qb * Vb,
          Sb = .4999999;
        if (Hb < -Sb) bb._y = 2 * Math.atan2(Yb, Vb), bb._x = Math.PI / 2, bb._z = 0, bb._isDirty = !0;
        else if (Hb > Sb) bb._y = 2 * Math.atan2(Yb, Vb), bb._x = -Math.PI / 2, bb._z = 0, bb._isDirty = !0;
        else {
          const Sb = Vb * Vb,
            rb = Lb * Lb,
            fb = Qb * Qb,
            mb = Yb * Yb;
          bb._z = Math.atan2(2 * (Qb * Yb + Lb * Vb), -rb - fb + mb + Sb), bb._x = Math.asin(-2 * Hb), bb._y = Math.atan2(2 * (Lb * Qb + Yb * Vb), rb - fb - mb + Sb), bb._isDirty = !0
        }
        return bb
      }
      toAlphaBetaGammaToRef(bb) {
        const Lb = this._z,
          Qb = this._x,
          Yb = this._y,
          Vb = this._w,
          Hb = Math.sqrt(Qb * Qb + Yb * Yb),
          Sb = Math.sqrt(Lb * Lb + Vb * Vb),
          rb = 2 * Math.atan2(Hb, Sb),
          fb = 2 * Math.atan2(Lb, Vb),
          mb = 2 * Math.atan2(Yb, Qb),
          Ab = (fb + mb) / 2,
          Fb = (fb - mb) / 2;
        return bb.set(Fb, rb, Ab), bb
      }
      toRotationMatrix(bb) {
        return Tb.FromQuaternionToRef(this, bb), bb
      }
      fromRotationMatrix(bb) {
        return Gb.FromRotationMatrixToRef(bb, this), this
      }
      dot(bb) {
        return this._x * bb._x + this._y * bb._y + this._z * bb._z + this._w * bb._w
      }
      toAxisAngle() {
        const bb = wb.Zero();
        return {
          axis: bb,
          angle: this.toAxisAngleToRef(bb)
        }
      }
      toAxisAngleToRef(bb) {
        let Lb;
        const Qb = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          Yb = this._w;
        return Qb > 0 ? (Lb = 2 * Math.atan2(Qb, Yb), bb.set(this._x / Qb, this._y / Qb, this._z / Qb)) : (Lb = 0, bb.set(1, 0, 0)), Lb
      }
      static FromRotationMatrix(bb) {
        const Lb = new Gb;
        return Gb.FromRotationMatrixToRef(bb, Lb), Lb
      }
      static FromRotationMatrixToRef(bb, Lb) {
        const Qb = bb.m,
          Yb = Qb[0],
          Vb = Qb[4],
          Hb = Qb[8],
          Sb = Qb[1],
          rb = Qb[5],
          fb = Qb[9],
          mb = Qb[2],
          Ab = Qb[6],
          Fb = Qb[10],
          wb = Yb + rb + Fb;
        let Xb;
        return wb > 0 ? (Xb = .5 / Math.sqrt(wb + 1), Lb._w = .25 / Xb, Lb._x = (Ab - fb) * Xb, Lb._y = (Hb - mb) * Xb, Lb._z = (Sb - Vb) * Xb, Lb._isDirty = !0) : Yb > rb && Yb > Fb ? (Xb = 2 * Math.sqrt(1 + Yb - rb - Fb), Lb._w = (Ab - fb) / Xb, Lb._x = .25 * Xb, Lb._y = (Vb + Sb) / Xb, Lb._z = (Hb + mb) / Xb, Lb._isDirty = !0) : rb > Fb ? (Xb = 2 * Math.sqrt(1 + rb - Yb - Fb), Lb._w = (Hb - mb) / Xb, Lb._x = (Vb + Sb) / Xb, Lb._y = .25 * Xb, Lb._z = (fb + Ab) / Xb, Lb._isDirty = !0) : (Xb = 2 * Math.sqrt(1 + Fb - Yb - rb), Lb._w = (Sb - Vb) / Xb, Lb._x = (Hb + mb) / Xb, Lb._y = (fb + Ab) / Xb, Lb._z = .25 * Xb, Lb._isDirty = !0), Lb
      }
      static Dot(bb, Lb) {
        return bb._x * Lb._x + bb._y * Lb._y + bb._z * Lb._z + bb._w * Lb._w
      }
      static AreClose(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const Yb = Gb.Dot(bb, Lb);
        return 1 - Yb * Yb <= Qb
      }
      static SmoothToRef(bb, Lb, Qb, Yb, Vb) {
        let Hb = 0 === Yb ? 1 : Qb / Yb;
        return Hb = (0, rb.Clamp)(Hb, 0, 1), Gb.SlerpToRef(bb, Lb, Hb, Vb), Vb
      }
      static Zero() {
        return new Gb(0, 0, 0, 0)
      }
      static Inverse(bb) {
        return new Gb(-bb._x, -bb._y, -bb._z, bb._w)
      }
      static InverseToRef(bb, Lb) {
        return Lb.set(-bb._x, -bb._y, -bb._z, bb._w), Lb
      }
      static Identity() {
        return new Gb(0, 0, 0, 1)
      }
      static IsIdentity(bb) {
        return bb && 0 === bb._x && 0 === bb._y && 0 === bb._z && 1 === bb._w
      }
      static RotationAxis(bb, Lb) {
        return Gb.RotationAxisToRef(bb, Lb, new Gb)
      }
      static RotationAxisToRef(bb, Lb, Qb) {
        Qb._w = Math.cos(Lb / 2);
        const Yb = Math.sin(Lb / 2) / bb.length();
        return Qb._x = bb._x * Yb, Qb._y = bb._y * Yb, Qb._z = bb._z * Yb, Qb._isDirty = !0, Qb
      }
      static FromArray(bb, Lb) {
        return Lb || (Lb = 0), new Gb(bb[Lb], bb[Lb + 1], bb[Lb + 2], bb[Lb + 3])
      }
      static FromArrayToRef(bb, Lb, Qb) {
        return Qb._x = bb[Lb], Qb._y = bb[Lb + 1], Qb._z = bb[Lb + 2], Qb._w = bb[Lb + 3], Qb._isDirty = !0, Qb
      }
      static FromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
        return Vb.vYb(bb, Lb, Qb, Yb), Vb
      }
      static FromEulerAngles(bb, Lb, Qb) {
        const Yb = new Gb;
        return Gb.RotationYawPitchRollToRef(Lb, bb, Qb, Yb), Yb
      }
      static FromEulerAnglesToRef(bb, Lb, Qb, Yb) {
        return Gb.RotationYawPitchRollToRef(Lb, bb, Qb, Yb), Yb
      }
      static FromEulerVector(bb) {
        const Lb = new Gb;
        return Gb.RotationYawPitchRollToRef(bb._y, bb._x, bb._z, Lb), Lb
      }
      static FromEulerVectorToRef(bb, Lb) {
        return Gb.RotationYawPitchRollToRef(bb._y, bb._x, bb._z, Lb), Lb
      }
      static FromUnitVectorsToRef(bb, Lb, Qb) {
        let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yb.b;
        const Hb = wb.Dot(bb, Lb) + 1;
        return Hb < Vb ? Math.abs(bb.x) > Math.abs(bb.z) ? Qb.set(-bb.y, bb.x, 0, 0) : Qb.set(0, -bb.z, bb.y, 0) : (wb.CrossToRef(bb, Lb, ib.jG[0]), Qb.set(ib.jG[0].x, ib.jG[0].y, ib.jG[0].z, Hb)), Qb.normalize()
      }
      static RotationYawPitchRoll(bb, Lb, Qb) {
        const Yb = new Gb;
        return Gb.RotationYawPitchRollToRef(bb, Lb, Qb, Yb), Yb
      }
      static RotationYawPitchRollToRef(bb, Lb, Qb, Yb) {
        const Vb = .5 * Qb,
          Hb = .5 * Lb,
          Sb = .5 * bb,
          rb = Math.sin(Vb),
          fb = Math.cos(Vb),
          mb = Math.sin(Hb),
          Ab = Math.cos(Hb),
          Fb = Math.sin(Sb),
          wb = Math.cos(Sb);
        return Yb._x = wb * mb * fb + Fb * Ab * rb, Yb._y = Fb * Ab * fb - wb * mb * rb, Yb._z = wb * Ab * rb - Fb * mb * fb, Yb._w = wb * Ab * fb + Fb * mb * rb, Yb._isDirty = !0, Yb
      }
      static RotationAlphaBetaGamma(bb, Lb, Qb) {
        const Yb = new Gb;
        return Gb.RotationAlphaBetaGammaToRef(bb, Lb, Qb, Yb), Yb
      }
      static RotationAlphaBetaGammaToRef(bb, Lb, Qb, Yb) {
        const Vb = .5 * (Qb + bb),
          Hb = .5 * (Qb - bb),
          Sb = .5 * Lb;
        return Yb._x = Math.cos(Hb) * Math.sin(Sb), Yb._y = Math.sin(Hb) * Math.sin(Sb), Yb._z = Math.sin(Vb) * Math.cos(Sb), Yb._w = Math.cos(Vb) * Math.cos(Sb), Yb._isDirty = !0, Yb
      }
      static RotationQuaternionFromAxis(bb, Lb, Qb) {
        const Yb = new Gb(0, 0, 0, 0);
        return Gb.RotationQuaternionFromAxisToRef(bb, Lb, Qb, Yb), Yb
      }
      static RotationQuaternionFromAxisToRef(bb, Lb, Qb, Yb) {
        const Vb = kb.Matrix[0];
        return bb = bb.normalizeToRef(kb.jG[0]), Lb = Lb.normalizeToRef(kb.jG[1]), Qb = Qb.normalizeToRef(kb.jG[2]), Tb.FromXYZAxesToRef(bb, Lb, Qb, Vb), Gb.FromRotationMatrixToRef(Vb, Yb), Yb
      }
      static FromLookDirectionLH(bb, Lb) {
        const Qb = new Gb;
        return Gb.FromLookDirectionLHToRef(bb, Lb, Qb), Qb
      }
      static FromLookDirectionLHToRef(bb, Lb, Qb) {
        const Yb = kb.Matrix[0];
        return Tb.LookDirectionLHToRef(bb, Lb, Yb), Gb.FromRotationMatrixToRef(Yb, Qb), Qb
      }
      static FromLookDirectionRH(bb, Lb) {
        const Qb = new Gb;
        return Gb.FromLookDirectionRHToRef(bb, Lb, Qb), Qb
      }
      static FromLookDirectionRHToRef(bb, Lb, Qb) {
        const Yb = kb.Matrix[0];
        return Tb.LookDirectionRHToRef(bb, Lb, Yb), Gb.FromRotationMatrixToRef(Yb, Qb)
      }
      static Slerp(bb, Lb, Qb) {
        const Yb = Gb.Identity();
        return Gb.SlerpToRef(bb, Lb, Qb, Yb), Yb
      }
      static SlerpToRef(bb, Lb, Qb, Yb) {
        let Vb, Hb, Sb = bb._x * Lb._x + bb._y * Lb._y + bb._z * Lb._z + bb._w * Lb._w,
          rb = !1;
        if (Sb < 0 && (rb = !0, Sb = -Sb), Sb > .999999) Hb = 1 - Qb, Vb = rb ? -Qb : Qb;
        else {
          const bb = Math.acos(Sb),
            Lb = 1 / Math.sin(bb);
          Hb = Math.sin((1 - Qb) * bb) * Lb, Vb = rb ? -Math.sin(Qb * bb) * Lb : Math.sin(Qb * bb) * Lb
        }
        return Yb._x = Hb * bb._x + Vb * Lb._x, Yb._y = Hb * bb._y + Vb * Lb._y, Yb._z = Hb * bb._z + Vb * Lb._z, Yb._w = Hb * bb._w + Vb * Lb._w, Yb._isDirty = !0, Yb
      }
      static Hermite(bb, Lb, Qb, Yb, Vb) {
        const Hb = Vb * Vb,
          Sb = Vb * Hb,
          rb = 2 * Sb - 3 * Hb + 1,
          fb = -2 * Sb + 3 * Hb,
          mb = Sb - 2 * Hb + Vb,
          Ab = Sb - Hb,
          Fb = bb._x * rb + Qb._x * fb + Lb._x * mb + Yb._x * Ab,
          wb = bb._y * rb + Qb._y * fb + Lb._y * mb + Yb._y * Ab,
          Xb = bb._z * rb + Qb._z * fb + Lb._z * mb + Yb._z * Ab,
          Tb = bb._w * rb + Qb._w * fb + Lb._w * mb + Yb._w * Ab;
        return new Gb(Fb, wb, Xb, Tb)
      }
      static Hermite1stDerivative(bb, Lb, Qb, Yb, Vb) {
        const Hb = new Gb;
        return this.Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb), Hb
      }
      static Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = Vb * Vb;
        return Hb._x = 6 * (Sb - Vb) * bb._x + (3 * Sb - 4 * Vb + 1) * Lb._x + 6 * (-Sb + Vb) * Qb._x + (3 * Sb - 2 * Vb) * Yb._x, Hb._y = 6 * (Sb - Vb) * bb._y + (3 * Sb - 4 * Vb + 1) * Lb._y + 6 * (-Sb + Vb) * Qb._y + (3 * Sb - 2 * Vb) * Yb._y, Hb._z = 6 * (Sb - Vb) * bb._z + (3 * Sb - 4 * Vb + 1) * Lb._z + 6 * (-Sb + Vb) * Qb._z + (3 * Sb - 2 * Vb) * Yb._z, Hb._w = 6 * (Sb - Vb) * bb._w + (3 * Sb - 4 * Vb + 1) * Lb._w + 6 * (-Sb + Vb) * Qb._w + (3 * Sb - 2 * Vb) * Yb._w, Hb._isDirty = !0, Hb
      }
      static Normalize(bb) {
        const Lb = Gb.Zero();
        return Gb.NormalizeToRef(bb, Lb), Lb
      }
      static NormalizeToRef(bb, Lb) {
        return bb.normalizeToRef(Lb), Lb
      }
      static Clamp(bb, Lb, Qb) {
        const Yb = new Gb;
        return Gb.ClampToRef(bb, Lb, Qb, Yb), Yb
      }
      static ClampToRef(bb, Lb, Qb, Yb) {
        return Yb.vYb((0, rb.Clamp)(bb.x, Lb.x, Qb.x), (0, rb.Clamp)(bb.y, Lb.y, Qb.y), (0, rb.Clamp)(bb.z, Lb.z, Qb.z), (0, rb.Clamp)(bb.w, Lb.w, Qb.w))
      }
      static Random() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Gb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
      }
      static RandomToRef() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).vYb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(bb, Lb) {
        return Math.sqrt(Gb.DistanceSquared(bb, Lb))
      }
      static DistanceSquared(bb, Lb) {
        const Qb = bb.x - Lb.x,
          Yb = bb.y - Lb.y,
          Vb = bb.z - Lb.z,
          Hb = bb.w - Lb.w;
        return Qb * Qb + Yb * Yb + Vb * Vb + Hb * Hb
      }
      static Center(bb, Lb) {
        return Gb.CenterToRef(bb, Lb, Gb.Zero())
      }
      static CenterToRef(bb, Lb, Qb) {
        return Qb.vYb((bb.x + Lb.x) / 2, (bb.y + Lb.y) / 2, (bb.z + Lb.z) / 2, (bb.w + Lb.w) / 2)
      }
    }
    Gb._V8PerformanceHack = new Gb(.5, .5, .5, .5);
    class Tb {
      static get Use64Bits() {
        return Hb.d.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = fb.h._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = bb, this._isIdentity3x2 = bb || Qb, this._isIdentityDirty = !this._isIdentity && Lb, this._isIdentity3x2Dirty = !this._isIdentity3x2 && Yb
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Hb.d.MatrixTrackPrecisionChange && Hb.d.MatrixTrackedMatrices.push(this), this._m = new Hb.d.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const bb = this._m;
          this._isIdentity = 1 === bb[0] && 0 === bb[1] && 0 === bb[2] && 0 === bb[3] && 0 === bb[4] && 1 === bb[5] && 0 === bb[6] && 0 === bb[7] && 0 === bb[8] && 0 === bb[9] && 1 === bb[10] && 0 === bb[11] && 0 === bb[12] && 0 === bb[13] && 0 === bb[14] && 1 === bb[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const bb = this._m,
          Lb = bb[0],
          Qb = bb[1],
          Yb = bb[2],
          Vb = bb[3],
          Hb = bb[4],
          Sb = bb[5],
          rb = bb[6],
          fb = bb[7],
          mb = bb[8],
          Ab = bb[9],
          Fb = bb[10],
          wb = bb[11],
          Xb = bb[12],
          Gb = bb[13],
          Tb = bb[14],
          kb = bb[15],
          ib = Fb * kb - Tb * wb,
          ab = Ab * kb - Gb * wb,
          lb = Ab * Tb - Gb * Fb,
          Nb = mb * kb - Xb * wb,
          sb = mb * Tb - Fb * Xb,
          xb = mb * Gb - Xb * Ab;
        return Lb * +(Sb * ib - rb * ab + fb * lb) + Qb * -(Hb * ib - rb * Nb + fb * sb) + Yb * +(Hb * ab - Sb * Nb + fb * xb) + Vb * -(Hb * lb - Sb * sb + rb * xb)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!bb) return this._m;
        const Qb = this._m;
        for (let Yb = 0; Yb < 16; Yb++) bb[Lb + Yb] = Qb[Yb];
        return this
      }
      hrb() {
        return this._m
      }
      HF(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Tb.FromArrayToRef(bb, Lb, this)
      }
      vYb() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        return Tb.FromArrayToRef(Lb, 0, this)
      }
      set() {
        const bb = this._m;
        for (let Lb = 0; Lb < 16; Lb++) bb[Lb] = Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb];
        return this.markAsUpdated(), this
      }
      sYb(bb) {
        const Lb = this._m;
        for (let Qb = 0; Qb < 16; Qb++) Lb[Qb] = bb;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return Tb.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(bb) {
        const Lb = new Tb;
        return this.addToRef(bb, Lb), Lb
      }
      addToRef(bb, Lb) {
        const Qb = this._m,
          Yb = Lb._m,
          Vb = bb.m;
        for (let Hb = 0; Hb < 16; Hb++) Yb[Hb] = Qb[Hb] + Vb[Hb];
        return Lb.markAsUpdated(), Lb
      }
      addToSelf(bb) {
        const Lb = this._m,
          Qb = bb.m;
        return Lb[0] += Qb[0], Lb[1] += Qb[1], Lb[2] += Qb[2], Lb[3] += Qb[3], Lb[4] += Qb[4], Lb[5] += Qb[5], Lb[6] += Qb[6], Lb[7] += Qb[7], Lb[8] += Qb[8], Lb[9] += Qb[9], Lb[10] += Qb[10], Lb[11] += Qb[11], Lb[12] += Qb[12], Lb[13] += Qb[13], Lb[14] += Qb[14], Lb[15] += Qb[15], this.markAsUpdated(), this
      }
      addInPlace(bb) {
        const Lb = this._m,
          Qb = bb.m;
        for (let Yb = 0; Yb < 16; Yb++) Lb[Yb] += Qb[Yb];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const bb = this._m;
        for (let Lb = 0; Lb < 16; Lb++) bb[Lb] += Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb];
        return this.markAsUpdated(), this
      }
      subtract(bb) {
        const Lb = this._m,
          Qb = bb.m;
        for (let Yb = 0; Yb < 16; Yb++) Lb[Yb] -= Qb[Yb];
        return this.markAsUpdated(), this
      }
      subtractToRef(bb, Lb) {
        const Qb = this._m,
          Yb = bb.m,
          Vb = Lb._m;
        for (let Hb = 0; Hb < 16; Hb++) Vb[Hb] = Qb[Hb] - Yb[Hb];
        return Lb.markAsUpdated(), Lb
      }
      EAb(bb) {
        const Lb = this._m,
          Qb = bb.m;
        for (let Yb = 0; Yb < 16; Yb++) Lb[Yb] -= Qb[Yb];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        return this.subtractFromFloatsToRef(...Lb, new Tb)
      }
      subtractFromFloatsToRef() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        const Yb = Lb.pop(),
          Vb = this._m,
          Hb = Yb._m,
          Sb = Lb;
        for (let rb = 0; rb < 16; rb++) Hb[rb] = Vb[rb] - Sb[rb];
        return Yb.markAsUpdated(), Yb
      }
      invertToRef(bb) {
        return !0 === this._isIdentity ? (Tb.IdentityToRef(bb), bb) : ((0, fb.d)(this, bb.hrb()) ? bb.markAsUpdated() : bb.qD(this), bb)
      }
      addAtIndex(bb, Lb) {
        return this._m[bb] += Lb, this.markAsUpdated(), this
      }
      multiplyAtIndex(bb, Lb) {
        return this._m[bb] *= Lb, this.markAsUpdated(), this
      }
      setTranslationFromFloats(bb, Lb, Qb) {
        return this._m[12] = bb, this._m[13] = Lb, this._m[14] = Qb, this.markAsUpdated(), this
      }
      addTranslationFromFloats(bb, Lb, Qb) {
        return this._m[12] += bb, this._m[13] += Lb, this._m[14] += Qb, this.markAsUpdated(), this
      }
      setTranslation(bb) {
        return this.setTranslationFromFloats(bb._x, bb._y, bb._z)
      }
      getTranslation() {
        return new wb(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(bb) {
        return bb.x = this._m[12], bb.y = this._m[13], bb.z = this._m[14], bb
      }
      removeRotationAndScaling() {
        const bb = this.m;
        return Tb.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, bb[12], bb[13], bb[14], bb[15], this), this._updateIdentityStatus(0 === bb[12] && 0 === bb[13] && 0 === bb[14] && 1 === bb[15]), this
      }
      qD(bb) {
        bb.copyToArray(this._m);
        const Lb = bb;
        return this.updateFlag = Lb.updateFlag, this._updateIdentityStatus(Lb._isIdentity, Lb._isIdentityDirty, Lb._isIdentity3x2, Lb._isIdentity3x2Dirty), this
      }
      copyToArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, fb.b)(this, bb, Lb), this
      }
      multiply(bb) {
        const Lb = new Tb;
        return this.multiplyToRef(bb, Lb), Lb
      }
      multiplyInPlace(bb) {
        const Lb = this._m,
          Qb = bb.m;
        for (let Yb = 0; Yb < 16; Yb++) Lb[Yb] *= Qb[Yb];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const bb = this._m;
        for (let Lb = 0; Lb < 16; Lb++) bb[Lb] *= Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        const Yb = Lb.pop(),
          Vb = this._m,
          Hb = Yb._m,
          Sb = Lb;
        for (let rb = 0; rb < 16; rb++) Hb[rb] = Vb[rb] * Sb[rb];
        return Yb.markAsUpdated(), Yb
      }
      multiplyToRef(bb, Lb) {
        return this._isIdentity ? (Lb.qD(bb), Lb) : bb._isIdentity ? (Lb.qD(this), Lb) : (this.multiplyToArray(bb, Lb._m, 0), Lb.markAsUpdated(), Lb)
      }
      multiplyToArray(bb, Lb, Qb) {
        return (0, fb.j)(this, bb, Lb, Qb), this
      }
      divide(bb) {
        return this.divideToRef(bb, new Tb)
      }
      divideToRef(bb, Lb) {
        const Qb = this._m,
          Yb = bb.m,
          Vb = Lb._m;
        for (let Hb = 0; Hb < 16; Hb++) Vb[Hb] = Qb[Hb] / Yb[Hb];
        return Lb.markAsUpdated(), Lb
      }
      divideInPlace(bb) {
        const Lb = this._m,
          Qb = bb.m;
        for (let Yb = 0; Yb < 16; Yb++) Lb[Yb] /= Qb[Yb];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(bb) {
        const Lb = this._m,
          Qb = bb.m;
        for (let Yb = 0; Yb < 16; Yb++) Lb[Yb] = Math.min(Lb[Yb], Qb[Yb]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const bb = this._m;
        for (let Lb = 0; Lb < 16; Lb++) bb[Lb] = Math.min(bb[Lb], Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(bb) {
        const Lb = this._m,
          Qb = bb.m;
        for (let Yb = 0; Yb < 16; Yb++) Lb[Yb] = Math.max(Lb[Yb], Qb[Yb]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const bb = this._m;
        for (let Lb = 0; Lb < 16; Lb++) bb[Lb] = Math.max(bb[Lb], Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb]);
        return this.markAsUpdated(), this
      }
      dT() {
        return this.negateToRef(new Tb)
      }
      negateInPlace() {
        const bb = this._m;
        for (let Lb = 0; Lb < 16; Lb++) bb[Lb] = -bb[Lb];
        return this.markAsUpdated(), this
      }
      negateToRef(bb) {
        const Lb = this._m,
          Qb = bb._m;
        for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = -Lb[Yb];
        return bb.markAsUpdated(), bb
      }
      equals(bb) {
        const Lb = bb;
        if (!Lb) return !1;
        if ((this._isIdentity || Lb._isIdentity) && !this._isIdentityDirty && !Lb._isIdentityDirty) return this._isIdentity && Lb._isIdentity;
        const Qb = this.m,
          Yb = Lb.m;
        return Qb[0] === Yb[0] && Qb[1] === Yb[1] && Qb[2] === Yb[2] && Qb[3] === Yb[3] && Qb[4] === Yb[4] && Qb[5] === Yb[5] && Qb[6] === Yb[6] && Qb[7] === Yb[7] && Qb[8] === Yb[8] && Qb[9] === Yb[9] && Qb[10] === Yb[10] && Qb[11] === Yb[11] && Qb[12] === Yb[12] && Qb[13] === Yb[13] && Qb[14] === Yb[14] && Qb[15] === Yb[15]
      }
      equalsWithEpsilon(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = this._m,
          Yb = bb.m;
        for (let Vb = 0; Vb < 16; Vb++)
          if (!(0, rb.WithinEpsilon)(Qb[Vb], Yb[Vb], Lb)) return !1;
        return !0
      }
      wFb() {
        const bb = this._m;
        for (let Lb = 0; Lb < 16; Lb++)
          if (bb[Lb] != (Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new Tb)
      }
      floorToRef(bb) {
        const Lb = this._m,
          Qb = bb._m;
        for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = Math.floor(Lb[Yb]);
        return bb.markAsUpdated(), bb
      }
      fract() {
        return this.fractToRef(new Tb)
      }
      fractToRef(bb) {
        const Lb = this._m,
          Qb = bb._m;
        for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = Lb[Yb] - Math.floor(Lb[Yb]);
        return bb.markAsUpdated(), bb
      }
      clone() {
        const bb = new Tb;
        return bb.qD(this), bb
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let bb = Ab(this._m[0]);
        for (let Lb = 1; Lb < 16; Lb++) bb = 397 * bb ^ Ab(this._m[Lb]);
        return bb
      }
      decomposeToTransformNode(bb) {
        return bb.rotationQuaternion = bb.rotationQuaternion || new Gb, this.decompose(bb.gF, bb.rotationQuaternion, bb.position)
      }
      decompose(bb, Lb, Qb, Yb) {
        let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return Qb && Qb.sYb(0), bb && bb.sYb(1), Lb && Lb.vYb(0, 0, 0, 1), !0;
        const Hb = this._m;
        if (Qb && Qb.vYb(Hb[12], Hb[13], Hb[14]), (bb = bb || kb.jG[0]).x = Math.sqrt(Hb[0] * Hb[0] + Hb[1] * Hb[1] + Hb[2] * Hb[2]), bb.y = Math.sqrt(Hb[4] * Hb[4] + Hb[5] * Hb[5] + Hb[6] * Hb[6]), bb.z = Math.sqrt(Hb[8] * Hb[8] + Hb[9] * Hb[9] + Hb[10] * Hb[10]), Yb) {
          const Lb = (Vb ? Yb.absoluteScaling.x : Yb.gF.x) < 0 ? -1 : 1,
            Qb = (Vb ? Yb.absoluteScaling.y : Yb.gF.y) < 0 ? -1 : 1,
            Hb = (Vb ? Yb.absoluteScaling.z : Yb.gF.z) < 0 ? -1 : 1;
          bb.x *= Lb, bb.y *= Qb, bb.z *= Hb
        } else this.determinant() <= 0 && (bb.y *= -1);
        if (0 === bb._x || 0 === bb._y || 0 === bb._z) return Lb && Lb.vYb(0, 0, 0, 1), !1;
        if (Lb) {
          const Qb = 1 / bb._x,
            Yb = 1 / bb._y,
            Vb = 1 / bb._z;
          Tb.FromValuesToRef(Hb[0] * Qb, Hb[1] * Qb, Hb[2] * Qb, 0, Hb[4] * Yb, Hb[5] * Yb, Hb[6] * Yb, 0, Hb[8] * Vb, Hb[9] * Vb, Hb[10] * Vb, 0, 0, 0, 0, 1, kb.Matrix[0]), Gb.FromRotationMatrixToRef(kb.Matrix[0], Lb)
        }
        return !0
      }
      getRow(bb) {
        if (bb < 0 || bb > 3) return null;
        const Lb = 4 * bb;
        return new Xb(this._m[Lb + 0], this._m[Lb + 1], this._m[Lb + 2], this._m[Lb + 3])
      }
      getRowToRef(bb, Lb) {
        if (bb >= 0 && bb <= 3) {
          const Qb = 4 * bb;
          Lb.x = this._m[Qb + 0], Lb.y = this._m[Qb + 1], Lb.z = this._m[Qb + 2], Lb.w = this._m[Qb + 3]
        }
        return Lb
      }
      setRow(bb, Lb) {
        return this.setRowFromFloats(bb, Lb.x, Lb.y, Lb.z, Lb.w)
      }
      transpose() {
        const bb = new Tb;
        return Tb.TransposeToRef(this, bb), bb
      }
      transposeToRef(bb) {
        return Tb.TransposeToRef(this, bb), bb
      }
      setRowFromFloats(bb, Lb, Qb, Yb, Vb) {
        if (bb < 0 || bb > 3) return this;
        const Hb = 4 * bb;
        return this._m[Hb + 0] = Lb, this._m[Hb + 1] = Qb, this._m[Hb + 2] = Yb, this._m[Hb + 3] = Vb, this.markAsUpdated(), this
      }
      scale(bb) {
        const Lb = new Tb;
        return this.scaleToRef(bb, Lb), Lb
      }
      scaleToRef(bb, Lb) {
        for (let Qb = 0; Qb < 16; Qb++) Lb._m[Qb] = this._m[Qb] * bb;
        return Lb.markAsUpdated(), Lb
      }
      scaleAndAddToRef(bb, Lb) {
        for (let Qb = 0; Qb < 16; Qb++) Lb._m[Qb] += this._m[Qb] * bb;
        return Lb.markAsUpdated(), Lb
      }
      scaleInPlace(bb) {
        const Lb = this._m;
        for (let Qb = 0; Qb < 16; Qb++) Lb[Qb] *= bb;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(bb) {
        const Lb = kb.Matrix[0];
        this.invertToRef(Lb), Lb.transposeToRef(bb);
        const Qb = bb._m;
        return Tb.FromValuesToRef(Qb[0], Qb[1], Qb[2], 0, Qb[4], Qb[5], Qb[6], 0, Qb[8], Qb[9], Qb[10], 0, 0, 0, 0, 1, bb), bb
      }
      getRotationMatrix() {
        const bb = new Tb;
        return this.getRotationMatrixToRef(bb), bb
      }
      getRotationMatrixToRef(bb) {
        const Lb = kb.jG[0];
        if (!this.decompose(Lb)) return Tb.IdentityToRef(bb), bb;
        const Qb = this._m,
          Yb = 1 / Lb._x,
          Vb = 1 / Lb._y,
          Hb = 1 / Lb._z;
        return Tb.FromValuesToRef(Qb[0] * Yb, Qb[1] * Yb, Qb[2] * Yb, 0, Qb[4] * Vb, Qb[5] * Vb, Qb[6] * Vb, 0, Qb[8] * Hb, Qb[9] * Hb, Qb[10] * Hb, 0, 0, 0, 0, 1, bb), bb
      }
      toggleModelMatrixHandInPlace() {
        const bb = this._m;
        return bb[2] *= -1, bb[6] *= -1, bb[8] *= -1, bb[9] *= -1, bb[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const bb = this._m;
        return bb[8] *= -1, bb[9] *= -1, bb[10] *= -1, bb[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(ab, this), this
      }
      static FromArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = new Tb;
        return Tb.FromArrayToRef(bb, Lb, Qb), Qb
      }
      static FromArrayToRef(bb, Lb, Qb) {
        for (let Yb = 0; Yb < 16; Yb++) Qb._m[Yb] = bb[Yb + Lb];
        return Qb.markAsUpdated(), Qb
      }
      static FromFloat32ArrayToRefScaled(bb, Lb, Qb, Yb) {
        return Yb._m[0] = bb[0 + Lb] * Qb, Yb._m[1] = bb[1 + Lb] * Qb, Yb._m[2] = bb[2 + Lb] * Qb, Yb._m[3] = bb[3 + Lb] * Qb, Yb._m[4] = bb[4 + Lb] * Qb, Yb._m[5] = bb[5 + Lb] * Qb, Yb._m[6] = bb[6 + Lb] * Qb, Yb._m[7] = bb[7 + Lb] * Qb, Yb._m[8] = bb[8 + Lb] * Qb, Yb._m[9] = bb[9 + Lb] * Qb, Yb._m[10] = bb[10 + Lb] * Qb, Yb._m[11] = bb[11 + Lb] * Qb, Yb._m[12] = bb[12 + Lb] * Qb, Yb._m[13] = bb[13 + Lb] * Qb, Yb._m[14] = bb[14 + Lb] * Qb, Yb._m[15] = bb[15 + Lb] * Qb, Yb.markAsUpdated(), Yb
      }
      static get IdentityReadOnly() {
        return Tb._IdentityReadOnly
      }
      static FromValuesToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb) {
        const ib = kb._m;
        ib[0] = bb, ib[1] = Lb, ib[2] = Qb, ib[3] = Yb, ib[4] = Vb, ib[5] = Hb, ib[6] = Sb, ib[7] = rb, ib[8] = fb, ib[9] = mb, ib[10] = Ab, ib[11] = Fb, ib[12] = wb, ib[13] = Xb, ib[14] = Gb, ib[15] = Tb, kb.markAsUpdated()
      }
      static FromValues(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, kb) {
        const ib = new Tb,
          ab = ib._m;
        return ab[0] = bb, ab[1] = Lb, ab[2] = Qb, ab[3] = Yb, ab[4] = Vb, ab[5] = Hb, ab[6] = Sb, ab[7] = rb, ab[8] = fb, ab[9] = mb, ab[10] = Ab, ab[11] = Fb, ab[12] = wb, ab[13] = Xb, ab[14] = Gb, ab[15] = kb, ib.markAsUpdated(), ib
      }
      static Compose(bb, Lb, Qb) {
        const Yb = new Tb;
        return Tb.ComposeToRef(bb, Lb, Qb, Yb), Yb
      }
      static ComposeToRef(bb, Lb, Qb, Yb) {
        const Vb = Yb._m,
          Hb = Lb._x,
          Sb = Lb._y,
          rb = Lb._z,
          fb = Lb._w,
          mb = Hb + Hb,
          Ab = Sb + Sb,
          Fb = rb + rb,
          wb = Hb * mb,
          Xb = Hb * Ab,
          Gb = Hb * Fb,
          Tb = Sb * Ab,
          kb = Sb * Fb,
          ib = rb * Fb,
          ab = fb * mb,
          lb = fb * Ab,
          Nb = fb * Fb,
          sb = bb._x,
          xb = bb._y,
          zb = bb._z;
        return Vb[0] = (1 - (Tb + ib)) * sb, Vb[1] = (Xb + Nb) * sb, Vb[2] = (Gb - lb) * sb, Vb[3] = 0, Vb[4] = (Xb - Nb) * xb, Vb[5] = (1 - (wb + ib)) * xb, Vb[6] = (kb + ab) * xb, Vb[7] = 0, Vb[8] = (Gb + lb) * zb, Vb[9] = (kb - ab) * zb, Vb[10] = (1 - (wb + Tb)) * zb, Vb[11] = 0, Vb[12] = Qb._x, Vb[13] = Qb._y, Vb[14] = Qb._z, Vb[15] = 1, Yb.markAsUpdated(), Yb
      }
      static Identity() {
        const bb = Tb.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return bb._updateIdentityStatus(!0), bb
      }
      static IdentityToRef(bb) {
        return Tb.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, bb), bb._updateIdentityStatus(!0), bb
      }
      static Zero() {
        const bb = Tb.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return bb._updateIdentityStatus(!1), bb
      }
      static RotationX(bb) {
        const Lb = new Tb;
        return Tb.RotationXToRef(bb, Lb), Lb
      }
      static Invert(bb) {
        const Lb = new Tb;
        return bb.invertToRef(Lb), Lb
      }
      static RotationXToRef(bb, Lb) {
        const Qb = Math.sin(bb),
          Yb = Math.cos(bb);
        return Tb.FromValuesToRef(1, 0, 0, 0, 0, Yb, Qb, 0, 0, -Qb, Yb, 0, 0, 0, 0, 1, Lb), Lb._updateIdentityStatus(1 === Yb && 0 === Qb), Lb
      }
      static RotationY(bb) {
        const Lb = new Tb;
        return Tb.RotationYToRef(bb, Lb), Lb
      }
      static RotationYToRef(bb, Lb) {
        const Qb = Math.sin(bb),
          Yb = Math.cos(bb);
        return Tb.FromValuesToRef(Yb, 0, -Qb, 0, 0, 1, 0, 0, Qb, 0, Yb, 0, 0, 0, 0, 1, Lb), Lb._updateIdentityStatus(1 === Yb && 0 === Qb), Lb
      }
      static RotationZ(bb) {
        const Lb = new Tb;
        return Tb.RotationZToRef(bb, Lb), Lb
      }
      static RotationZToRef(bb, Lb) {
        const Qb = Math.sin(bb),
          Yb = Math.cos(bb);
        return Tb.FromValuesToRef(Yb, Qb, 0, 0, -Qb, Yb, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Lb), Lb._updateIdentityStatus(1 === Yb && 0 === Qb), Lb
      }
      static RotationAxis(bb, Lb) {
        const Qb = new Tb;
        return Tb.RotationAxisToRef(bb, Lb, Qb), Qb
      }
      static RotationAxisToRef(bb, Lb, Qb) {
        const Yb = Math.sin(-Lb),
          Vb = Math.cos(-Lb),
          Hb = 1 - Vb;
        bb = bb.normalizeToRef(kb.jG[0]);
        const Sb = Qb._m;
        return Sb[0] = bb._x * bb._x * Hb + Vb, Sb[1] = bb._x * bb._y * Hb - bb._z * Yb, Sb[2] = bb._x * bb._z * Hb + bb._y * Yb, Sb[3] = 0, Sb[4] = bb._y * bb._x * Hb + bb._z * Yb, Sb[5] = bb._y * bb._y * Hb + Vb, Sb[6] = bb._y * bb._z * Hb - bb._x * Yb, Sb[7] = 0, Sb[8] = bb._z * bb._x * Hb - bb._y * Yb, Sb[9] = bb._z * bb._y * Hb + bb._x * Yb, Sb[10] = bb._z * bb._z * Hb + Vb, Sb[11] = 0, Sb[12] = 0, Sb[13] = 0, Sb[14] = 0, Sb[15] = 1, Qb.markAsUpdated(), Qb
      }
      static RotationAlignToRef(bb, Lb, Qb) {
        let Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Hb = wb.Dot(Lb, bb),
          Sb = Qb._m;
        if (Hb < -1 + Yb.b) Sb[0] = -1, Sb[1] = 0, Sb[2] = 0, Sb[3] = 0, Sb[4] = 0, Sb[5] = Vb ? 1 : -1, Sb[6] = 0, Sb[7] = 0, Sb[8] = 0, Sb[9] = 0, Sb[10] = Vb ? -1 : 1, Sb[11] = 0;
        else {
          const Qb = wb.Cross(Lb, bb),
            Yb = 1 / (1 + Hb);
          Sb[0] = Qb._x * Qb._x * Yb + Hb, Sb[1] = Qb._y * Qb._x * Yb - Qb._z, Sb[2] = Qb._z * Qb._x * Yb + Qb._y, Sb[3] = 0, Sb[4] = Qb._x * Qb._y * Yb + Qb._z, Sb[5] = Qb._y * Qb._y * Yb + Hb, Sb[6] = Qb._z * Qb._y * Yb - Qb._x, Sb[7] = 0, Sb[8] = Qb._x * Qb._z * Yb - Qb._y, Sb[9] = Qb._y * Qb._z * Yb + Qb._x, Sb[10] = Qb._z * Qb._z * Yb + Hb, Sb[11] = 0
        }
        return Sb[12] = 0, Sb[13] = 0, Sb[14] = 0, Sb[15] = 1, Qb.markAsUpdated(), Qb
      }
      static RotationYawPitchRoll(bb, Lb, Qb) {
        const Yb = new Tb;
        return Tb.RotationYawPitchRollToRef(bb, Lb, Qb, Yb), Yb
      }
      static RotationYawPitchRollToRef(bb, Lb, Qb, Yb) {
        return Gb.RotationYawPitchRollToRef(bb, Lb, Qb, kb.Quaternion[0]), kb.Quaternion[0].toRotationMatrix(Yb), Yb
      }
      static Scaling(bb, Lb, Qb) {
        const Yb = new Tb;
        return Tb.ScalingToRef(bb, Lb, Qb, Yb), Yb
      }
      static ScalingToRef(bb, Lb, Qb, Yb) {
        return Tb.FromValuesToRef(bb, 0, 0, 0, 0, Lb, 0, 0, 0, 0, Qb, 0, 0, 0, 0, 1, Yb), Yb._updateIdentityStatus(1 === bb && 1 === Lb && 1 === Qb), Yb
      }
      static Translation(bb, Lb, Qb) {
        const Yb = new Tb;
        return Tb.TranslationToRef(bb, Lb, Qb, Yb), Yb
      }
      static TranslationToRef(bb, Lb, Qb, Yb) {
        return Tb.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, bb, Lb, Qb, 1, Yb), Yb._updateIdentityStatus(0 === bb && 0 === Lb && 0 === Qb), Yb
      }
      static Lerp(bb, Lb, Qb) {
        const Yb = new Tb;
        return Tb.LerpToRef(bb, Lb, Qb, Yb), Yb
      }
      static LerpToRef(bb, Lb, Qb, Yb) {
        const Vb = Yb._m,
          Hb = bb.m,
          Sb = Lb.m;
        for (let rb = 0; rb < 16; rb++) Vb[rb] = Hb[rb] * (1 - Qb) + Sb[rb] * Qb;
        return Yb.markAsUpdated(), Yb
      }
      static DecomposeLerp(bb, Lb, Qb) {
        const Yb = new Tb;
        return Tb.DecomposeLerpToRef(bb, Lb, Qb, Yb), Yb
      }
      static DecomposeLerpToRef(bb, Lb, Qb, Yb) {
        const Vb = kb.jG[0],
          Hb = kb.Quaternion[0],
          Sb = kb.jG[1];
        bb.decompose(Vb, Hb, Sb);
        const rb = kb.jG[2],
          fb = kb.Quaternion[1],
          mb = kb.jG[3];
        Lb.decompose(rb, fb, mb);
        const Ab = kb.jG[4];
        wb.LerpToRef(Vb, rb, Qb, Ab);
        const Fb = kb.Quaternion[2];
        Gb.SlerpToRef(Hb, fb, Qb, Fb);
        const Xb = kb.jG[5];
        return wb.LerpToRef(Sb, mb, Qb, Xb), Tb.ComposeToRef(Ab, Fb, Xb, Yb), Yb
      }
      static LookAtLH(bb, Lb, Qb) {
        const Yb = new Tb;
        return Tb.LookAtLHToRef(bb, Lb, Qb, Yb), Yb
      }
      static LookAtLHToRef(bb, Lb, Qb, Yb) {
        const Vb = kb.jG[0],
          Hb = kb.jG[1],
          Sb = kb.jG[2];
        Lb.subtractToRef(bb, Sb), Sb.normalize(), wb.CrossToRef(Qb, Sb, Vb);
        const rb = Vb.lengthSquared();
        0 === rb ? Vb.x = 1 : Vb.normalizeFromLength(Math.sqrt(rb)), wb.CrossToRef(Sb, Vb, Hb), Hb.normalize();
        const fb = -wb.Dot(Vb, bb),
          mb = -wb.Dot(Hb, bb),
          Ab = -wb.Dot(Sb, bb);
        return Tb.FromValuesToRef(Vb._x, Hb._x, Sb._x, 0, Vb._y, Hb._y, Sb._y, 0, Vb._z, Hb._z, Sb._z, 0, fb, mb, Ab, 1, Yb), Yb
      }
      static LookAtRH(bb, Lb, Qb) {
        const Yb = new Tb;
        return Tb.LookAtRHToRef(bb, Lb, Qb, Yb), Yb
      }
      static LookAtRHToRef(bb, Lb, Qb, Yb) {
        const Vb = kb.jG[0],
          Hb = kb.jG[1],
          Sb = kb.jG[2];
        bb.subtractToRef(Lb, Sb), Sb.normalize(), wb.CrossToRef(Qb, Sb, Vb);
        const rb = Vb.lengthSquared();
        0 === rb ? Vb.x = 1 : Vb.normalizeFromLength(Math.sqrt(rb)), wb.CrossToRef(Sb, Vb, Hb), Hb.normalize();
        const fb = -wb.Dot(Vb, bb),
          mb = -wb.Dot(Hb, bb),
          Ab = -wb.Dot(Sb, bb);
        return Tb.FromValuesToRef(Vb._x, Hb._x, Sb._x, 0, Vb._y, Hb._y, Sb._y, 0, Vb._z, Hb._z, Sb._z, 0, fb, mb, Ab, 1, Yb), Yb
      }
      static LookDirectionLH(bb, Lb) {
        const Qb = new Tb;
        return Tb.LookDirectionLHToRef(bb, Lb, Qb), Qb
      }
      static LookDirectionLHToRef(bb, Lb, Qb) {
        const Yb = kb.jG[0];
        Yb.qD(bb), Yb.scaleInPlace(-1);
        const Vb = kb.jG[1];
        return wb.CrossToRef(Lb, Yb, Vb), Tb.FromValuesToRef(Vb._x, Vb._y, Vb._z, 0, Lb._x, Lb._y, Lb._z, 0, Yb._x, Yb._y, Yb._z, 0, 0, 0, 0, 1, Qb), Qb
      }
      static LookDirectionRH(bb, Lb) {
        const Qb = new Tb;
        return Tb.LookDirectionRHToRef(bb, Lb, Qb), Qb
      }
      static LookDirectionRHToRef(bb, Lb, Qb) {
        const Yb = kb.jG[2];
        return wb.CrossToRef(Lb, bb, Yb), Tb.FromValuesToRef(Yb._x, Yb._y, Yb._z, 0, Lb._x, Lb._y, Lb._z, 0, bb._x, bb._y, bb._z, 0, 0, 0, 0, 1, Qb), Qb
      }
      static OrthoLH(bb, Lb, Qb, Yb, Vb) {
        const Hb = new Tb;
        return Tb.OrthoLHToRef(bb, Lb, Qb, Yb, Hb, Vb), Hb
      }
      static OrthoLHToRef(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = 2 / bb,
          rb = 2 / Lb,
          fb = 2 / (Yb - Qb),
          mb = -(Yb + Qb) / (Yb - Qb);
        return Tb.FromValuesToRef(Sb, 0, 0, 0, 0, rb, 0, 0, 0, 0, fb, 0, 0, 0, mb, 1, Vb), Hb && Vb.multiplyToRef(ab, Vb), Vb._updateIdentityStatus(1 === Sb && 1 === rb && 1 === fb && 0 === mb), Vb
      }
      static OrthoOffCenterLH(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = new Tb;
        return Tb.OrthoOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, rb, Sb), rb
      }
      static OrthoOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        const fb = 2 / (Lb - bb),
          mb = 2 / (Yb - Qb),
          Ab = 2 / (Hb - Vb),
          Fb = -(Hb + Vb) / (Hb - Vb),
          wb = (bb + Lb) / (bb - Lb),
          Xb = (Yb + Qb) / (Qb - Yb);
        return Tb.FromValuesToRef(fb, 0, 0, 0, 0, mb, 0, 0, 0, 0, Ab, 0, wb, Xb, Fb, 1, Sb), rb && Sb.multiplyToRef(ab, Sb), Sb.markAsUpdated(), Sb
      }
      static ObliqueOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
        const Fb = -Sb * Math.cos(rb),
          wb = -Sb * Math.sin(rb);
        return Tb.TranslationToRef(0, 0, -fb, kb.Matrix[1]), Tb.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Fb, wb, 1, 0, 0, 0, 0, 1, kb.Matrix[0]), kb.Matrix[1].multiplyToRef(kb.Matrix[0], kb.Matrix[0]), Tb.TranslationToRef(0, 0, fb, kb.Matrix[1]), kb.Matrix[0].multiplyToRef(kb.Matrix[1], kb.Matrix[0]), Tb.OrthoOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, mb, Ab), kb.Matrix[0].multiplyToRef(mb, mb), mb
      }
      static OrthoOffCenterRH(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = new Tb;
        return Tb.OrthoOffCenterRHToRef(bb, Lb, Qb, Yb, Vb, Hb, rb, Sb), rb
      }
      static OrthoOffCenterRHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        return Tb.OrthoOffCenterLHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb), Sb._m[10] *= -1, Sb
      }
      static ObliqueOffCenterRHToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
        const Fb = Sb * Math.cos(rb),
          wb = Sb * Math.sin(rb);
        return Tb.TranslationToRef(0, 0, fb, kb.Matrix[1]), Tb.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Fb, wb, 1, 0, 0, 0, 0, 1, kb.Matrix[0]), kb.Matrix[1].multiplyToRef(kb.Matrix[0], kb.Matrix[0]), Tb.TranslationToRef(0, 0, -fb, kb.Matrix[1]), kb.Matrix[0].multiplyToRef(kb.Matrix[1], kb.Matrix[0]), Tb.OrthoOffCenterRHToRef(bb, Lb, Qb, Yb, Vb, Hb, mb, Ab), kb.Matrix[0].multiplyToRef(mb, mb), mb
      }
      static PerspectiveLH(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Sb = new Tb,
          rb = 2 * Qb / bb,
          fb = 2 * Qb / Lb,
          mb = (Yb + Qb) / (Yb - Qb),
          Ab = -2 * Yb * Qb / (Yb - Qb),
          Fb = Math.tan(Hb);
        return Tb.FromValuesToRef(rb, 0, 0, 0, 0, fb, 0, Fb, 0, 0, mb, 1, 0, 0, Ab, 0, Sb), Vb && Sb.multiplyToRef(ab, Sb), Sb._updateIdentityStatus(!1), Sb
      }
      static PerspectiveFovLH(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const rb = new Tb;
        return Tb.PerspectiveFovLHToRef(bb, Lb, Qb, Yb, rb, !0, Vb, Hb, Sb), rb
      }
      static PerspectiveFovLHToRef(bb, Lb, Qb, Yb, Vb) {
        let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Sb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const mb = Qb,
          Ab = Yb,
          Fb = 1 / Math.tan(.5 * bb),
          wb = Hb ? Fb / Lb : Fb,
          Xb = Hb ? Fb : Fb * Lb,
          Gb = fb && 0 === mb ? -1 : 0 !== Ab ? (Ab + mb) / (Ab - mb) : 1,
          kb = fb && 0 === mb ? 2 * Ab : 0 !== Ab ? -2 * Ab * mb / (Ab - mb) : -2 * mb,
          ib = Math.tan(rb);
        return Tb.FromValuesToRef(wb, 0, 0, 0, 0, Xb, 0, ib, 0, 0, Gb, 1, 0, 0, kb, 0, Vb), Sb && Vb.multiplyToRef(ab, Vb), Vb._updateIdentityStatus(!1), Vb
      }
      static PerspectiveFovReverseLHToRef(bb, Lb, Qb, Yb, Vb) {
        let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Sb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const fb = 1 / Math.tan(.5 * bb),
          mb = Hb ? fb / Lb : fb,
          Ab = Hb ? fb : fb * Lb,
          Fb = Math.tan(rb);
        return Tb.FromValuesToRef(mb, 0, 0, 0, 0, Ab, 0, Fb, 0, 0, -Qb, 1, 0, 0, 1, 0, Vb), Sb && Vb.multiplyToRef(ab, Vb), Vb._updateIdentityStatus(!1), Vb
      }
      static PerspectiveFovRH(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const rb = new Tb;
        return Tb.PerspectiveFovRHToRef(bb, Lb, Qb, Yb, rb, !0, Vb, Hb, Sb), rb
      }
      static PerspectiveFovRHToRef(bb, Lb, Qb, Yb, Vb) {
        let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Sb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const mb = Qb,
          Ab = Yb,
          Fb = 1 / Math.tan(.5 * bb),
          wb = Hb ? Fb / Lb : Fb,
          Xb = Hb ? Fb : Fb * Lb,
          Gb = fb && 0 === mb ? 1 : 0 !== Ab ? -(Ab + mb) / (Ab - mb) : -1,
          kb = fb && 0 === mb ? 2 * Ab : 0 !== Ab ? -2 * Ab * mb / (Ab - mb) : -2 * mb,
          ib = Math.tan(rb);
        return Tb.FromValuesToRef(wb, 0, 0, 0, 0, Xb, 0, ib, 0, 0, Gb, -1, 0, 0, kb, 0, Vb), Sb && Vb.multiplyToRef(ab, Vb), Vb._updateIdentityStatus(!1), Vb
      }
      static PerspectiveFovReverseRHToRef(bb, Lb, Qb, Yb, Vb) {
        let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Sb = arguments.length > 6 ? arguments[6] : void 0,
          rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const fb = 1 / Math.tan(.5 * bb),
          mb = Hb ? fb / Lb : fb,
          Ab = Hb ? fb : fb * Lb,
          Fb = Math.tan(rb);
        return Tb.FromValuesToRef(mb, 0, 0, 0, 0, Ab, 0, Fb, 0, 0, -Qb, -1, 0, 0, -1, 0, Vb), Sb && Vb.multiplyToRef(ab, Vb), Vb._updateIdentityStatus(!1), Vb
      }
      static GetFinalMatrix(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = bb.width,
          rb = bb.height,
          fb = bb.x,
          mb = bb.y,
          Ab = Tb.FromValues(Sb / 2, 0, 0, 0, 0, -rb / 2, 0, 0, 0, 0, Hb - Vb, 0, fb + Sb / 2, rb / 2 + mb, Vb, 1),
          Fb = new Tb;
        return Lb.multiplyToRef(Qb, Fb), Fb.multiplyToRef(Yb, Fb), Fb.multiplyToRef(Ab, Fb)
      }
      static GetAsMatrix2x2(bb) {
        const Lb = bb.m,
          Qb = [Lb[0], Lb[1], Lb[4], Lb[5]];
        return Hb.d.MatrixUse64Bits ? Qb : new Float32Array(Qb)
      }
      static GetAsMatrix3x3(bb) {
        const Lb = bb.m,
          Qb = [Lb[0], Lb[1], Lb[2], Lb[4], Lb[5], Lb[6], Lb[8], Lb[9], Lb[10]];
        return Hb.d.MatrixUse64Bits ? Qb : new Float32Array(Qb)
      }
      static Transpose(bb) {
        const Lb = new Tb;
        return Tb.TransposeToRef(bb, Lb), Lb
      }
      static TransposeToRef(bb, Lb) {
        const Qb = bb.m,
          Yb = Qb[0],
          Vb = Qb[4],
          Hb = Qb[8],
          Sb = Qb[12],
          rb = Qb[1],
          fb = Qb[5],
          mb = Qb[9],
          Ab = Qb[13],
          Fb = Qb[2],
          wb = Qb[6],
          Xb = Qb[10],
          Gb = Qb[14],
          Tb = Qb[3],
          kb = Qb[7],
          ib = Qb[11],
          ab = Qb[15],
          lb = Lb._m;
        return lb[0] = Yb, lb[1] = Vb, lb[2] = Hb, lb[3] = Sb, lb[4] = rb, lb[5] = fb, lb[6] = mb, lb[7] = Ab, lb[8] = Fb, lb[9] = wb, lb[10] = Xb, lb[11] = Gb, lb[12] = Tb, lb[13] = kb, lb[14] = ib, lb[15] = ab, Lb.markAsUpdated(), Lb._updateIdentityStatus(bb._isIdentity, bb._isIdentityDirty), Lb
      }
      static Reflection(bb) {
        const Lb = new Tb;
        return Tb.ReflectionToRef(bb, Lb), Lb
      }
      static ReflectionToRef(bb, Lb) {
        bb.normalize();
        const Qb = bb.normal.x,
          Yb = bb.normal.y,
          Vb = bb.normal.z,
          Hb = -2 * Qb,
          Sb = -2 * Yb,
          rb = -2 * Vb;
        return Tb.FromValuesToRef(Hb * Qb + 1, Sb * Qb, rb * Qb, 0, Hb * Yb, Sb * Yb + 1, rb * Yb, 0, Hb * Vb, Sb * Vb, rb * Vb + 1, 0, Hb * bb.d, Sb * bb.d, rb * bb.d, 1, Lb), Lb
      }
      static FromXYZAxesToRef(bb, Lb, Qb, Yb) {
        return Tb.FromValuesToRef(bb._x, bb._y, bb._z, 0, Lb._x, Lb._y, Lb._z, 0, Qb._x, Qb._y, Qb._z, 0, 0, 0, 0, 1, Yb), Yb
      }
      static FromQuaternionToRef(bb, Lb) {
        const Qb = bb._x * bb._x,
          Yb = bb._y * bb._y,
          Vb = bb._z * bb._z,
          Hb = bb._x * bb._y,
          Sb = bb._z * bb._w,
          rb = bb._z * bb._x,
          fb = bb._y * bb._w,
          mb = bb._y * bb._z,
          Ab = bb._x * bb._w;
        return Lb._m[0] = 1 - 2 * (Yb + Vb), Lb._m[1] = 2 * (Hb + Sb), Lb._m[2] = 2 * (rb - fb), Lb._m[3] = 0, Lb._m[4] = 2 * (Hb - Sb), Lb._m[5] = 1 - 2 * (Vb + Qb), Lb._m[6] = 2 * (mb + Ab), Lb._m[7] = 0, Lb._m[8] = 2 * (rb + fb), Lb._m[9] = 2 * (mb - Ab), Lb._m[10] = 1 - 2 * (Yb + Qb), Lb._m[11] = 0, Lb._m[12] = 0, Lb._m[13] = 0, Lb._m[14] = 0, Lb._m[15] = 1, Lb.markAsUpdated(), Lb
      }
    }
    Tb._IdentityReadOnly = Tb.Identity();
    class kb {}
    kb.jG = (0, Vb.c)(11, wb.Zero), kb.Matrix = (0, Vb.c)(2, Tb.Identity), kb.Quaternion = (0, Vb.c)(3, Gb.Zero);
    class ib {}
    ib.Vector2 = (0, Vb.c)(3, Fb.Zero), ib.jG = (0, Vb.c)(13, wb.Zero), ib.Vector4 = (0, Vb.c)(3, Xb.Zero), ib.Quaternion = (0, Vb.c)(3, Gb.Zero), ib.Matrix = (0, Vb.c)(8, Tb.Identity);
    const ab = Tb.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let lb = !1;

    function Nb() {
      lb || (lb = !0, Object.defineProperties(Fb.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(wb.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Xb.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Gb.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Tb.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, mb.e)("BABYLON.Vector2", Fb), (0, mb.e)("BABYLON.Vector3", wb), (0, mb.e)("BABYLON.Vector4", Xb), (0, mb.e)("BABYLON.Matrix", Tb))
    }
  },
  40655: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    const Yb = "undefined" !== typeof WeakRef;
    class Vb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(bb, Lb, Qb, Yb)
      }
      initialize(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = bb, this.skipNextObservers = Lb, this.target = Qb, this.currentTarget = Yb, this
      }
    }
    class Hb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = bb, this.mask = Lb, this.scope = Qb, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(bb)
      }
    }
    class Sb {
      static FromPromise(bb, Lb) {
        const Qb = new Sb;
        return bb.then((bb => {
          Qb.notifyObservers(bb)
        })).catch((bb => {
          if (!Lb) throw bb;
          Lb.notifyObservers(bb)
        })), Qb
      }
      get observers() {
        return this._observers
      }
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Lb, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Vb(0), bb && (this._onObserverAdded = bb)
      }
      add(bb) {
        let Lb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Qb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!bb) return null;
        const Vb = new Hb(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Vb.unregisterOnNextCall = Qb, Lb ? this._observers.unshift(Vb) : this._observers.push(Vb), this._onObserverAdded && this._onObserverAdded(Vb), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Vb, this._lastNotifiedValue);
        const Sb = Yb ? new WeakRef(this) : {
          deref: () => this
        };
        return Vb._remove = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Lb = Sb.deref();
          Lb && (bb ? Lb.remove(Vb) : Lb._remove(Vb))
        }, Vb
      }
      addOnce(bb) {
        return this.add(bb, void 0, void 0, void 0, !0)
      }
      remove(bb) {
        if (!bb) return !1;
        bb._remove = null;
        return -1 !== this._observers.indexOf(bb) && (this._deferUnregister(bb), !0)
      }
      removeCallback(bb, Lb) {
        for (let Qb = 0; Qb < this._observers.length; Qb++) {
          const Yb = this._observers[Qb];
          if (!Yb._willBeUnregistered && (Yb.callback === bb && (!Lb || Lb === Yb.scope))) return this._deferUnregister(Yb), !0
        }
        return !1
      }
      _deferUnregister(bb) {
        bb._willBeUnregistered || (this._numObserversMarkedAsDeleted++, bb.unregisterOnNextCall = !1, bb._willBeUnregistered = !0, setTimeout((() => {
          this._remove(bb)
        }), 0))
      }
      _remove(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!bb) return !1;
        const Qb = this._observers.indexOf(bb);
        return -1 !== Qb && (Lb && this._numObserversMarkedAsDeleted--, this._observers.splice(Qb, 1), !0)
      }
      makeObserverTopPriority(bb) {
        this._remove(bb, !1), this._observers.unshift(bb)
      }
      makeObserverBottomPriority(bb) {
        this._remove(bb, !1), this._observers.push(bb)
      }
      notifyObservers(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0,
          Vb = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = bb), !this._observers.length) return !0;
        const Hb = this._eventState;
        Hb.mask = Lb, Hb.target = Qb, Hb.currentTarget = Yb, Hb.skipNextObservers = !1, Hb.lastReturnValue = bb, Hb.userInfo = Vb;
        for (const Sb of this._observers)
          if (!Sb._willBeUnregistered && (Sb.mask & Lb && (Sb.unregisterOnNextCall && this._deferUnregister(Sb), Sb.scope ? Hb.lastReturnValue = Sb.callback.apply(Sb.scope, [bb, Hb]) : Hb.lastReturnValue = Sb.callback(bb, Hb)), Hb.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Lb), bb._willBeUnregistered) return;
        const Yb = this._eventState;
        Yb.mask = Qb, Yb.skipNextObservers = !1, bb.unregisterOnNextCall && this._deferUnregister(bb), bb.callback(Lb, Yb)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const bb = this._observers.pop();
          bb && (bb._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const bb = new Sb;
        return bb._observers = this._observers.slice(0), bb
      }
      hasSpecificMask() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Lb of this._observers)
          if (Lb.mask & bb || Lb.mask === bb) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);