export const id = 298;
export const ids = [298];
export const modules = {
  40933: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    var le = je(40942);
    class Me {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Me.Instances = [], Me.OnEnginesDisposedObservable = new le.e, Me._LastCreatedScene = null, Me.UseFallbackTexture = !0, Me.FallbackTexture = ""
  },
  40930: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    class le {
      static SetMatrixPrecision(ee) {
        if (le.MatrixTrackPrecisionChange = !1, ee && !le.MatrixUse64Bits && le.MatrixTrackedMatrices)
          for (let Qe = 0; Qe < le.MatrixTrackedMatrices.length; ++Qe) {
            const ee = le.MatrixTrackedMatrices[Qe],
              je = ee._m;
            ee._m = new Array(16);
            for (let Qe = 0; Qe < 16; ++Qe) ee._m[Qe] = je[Qe]
          }
        le.MatrixUse64Bits = ee, le.MatrixCurrentType = le.MatrixUse64Bits ? Array : Float32Array, le.MatrixTrackedMatrices = null
      }
    }
    le.MatrixUse64Bits = !1, le.MatrixTrackPrecisionChange = !0, le.MatrixCurrentType = Float32Array, le.MatrixTrackedMatrices = []
  },
  40953: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      h: () => re,
      j: () => Ye,
      l: () => le,
      p: () => ae,
      s: () => Re
    });
    class le {}

    function Me(ee) {
      ee.updateFlag = le._UpdateFlagSeed++
    }

    function ae(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Me = ee.XRe(),
        ae = Qe.XRe(),
        Re = Me[0],
        ne = Me[1],
        Ye = Me[2],
        re = Me[3],
        oe = Me[4],
        Ke = Me[5],
        ie = Me[6],
        Ae = Me[7],
        we = Me[8],
        fe = Me[9],
        Ne = Me[10],
        Pe = Me[11],
        me = Me[12],
        pe = Me[13],
        ce = Me[14],
        ve = Me[15],
        Se = ae[0],
        he = ae[1],
        Ge = ae[2],
        Fe = ae[3],
        ge = ae[4],
        te = ae[5],
        Be = ae[6],
        ze = ae[7],
        Le = ae[8],
        Te = ae[9],
        Ue = ae[10],
        qe = ae[11],
        Je = ae[12],
        We = ae[13],
        Ce = ae[14],
        ye = ae[15];
      je[le] = Re * Se + ne * ge + Ye * Le + re * Je, je[le + 1] = Re * he + ne * te + Ye * Te + re * We, je[le + 2] = Re * Ge + ne * Be + Ye * Ue + re * Ce, je[le + 3] = Re * Fe + ne * ze + Ye * qe + re * ye, je[le + 4] = oe * Se + Ke * ge + ie * Le + Ae * Je, je[le + 5] = oe * he + Ke * te + ie * Te + Ae * We, je[le + 6] = oe * Ge + Ke * Be + ie * Ue + Ae * Ce, je[le + 7] = oe * Fe + Ke * ze + ie * qe + Ae * ye, je[le + 8] = we * Se + fe * ge + Ne * Le + Pe * Je, je[le + 9] = we * he + fe * te + Ne * Te + Pe * We, je[le + 10] = we * Ge + fe * Be + Ne * Ue + Pe * Ce, je[le + 11] = we * Fe + fe * ze + Ne * qe + Pe * ye, je[le + 12] = me * Se + pe * ge + ce * Le + ve * Je, je[le + 13] = me * he + pe * te + ce * Te + ve * We, je[le + 14] = me * Ge + pe * Be + ce * Ue + ve * Ce, je[le + 15] = me * Fe + pe * ze + ce * qe + ve * ye
    }

    function Re(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      ae(ee, Qe, je.XRe(), le), Me(je)
    }

    function ne(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const le = ee.XRe();
      Qe[je] = le[0], Qe[je + 1] = le[1], Qe[je + 2] = le[2], Qe[je + 3] = le[3], Qe[je + 4] = le[4], Qe[je + 5] = le[5], Qe[je + 6] = le[6], Qe[je + 7] = le[7], Qe[je + 8] = le[8], Qe[je + 9] = le[9], Qe[je + 10] = le[10], Qe[je + 11] = le[11], Qe[je + 12] = le[12], Qe[je + 13] = le[13], Qe[je + 14] = le[14], Qe[je + 15] = le[15]
    }

    function Ye(ee, Qe) {
      const je = re(ee, Qe.XRe());
      return je && Me(Qe), je
    }

    function re(ee, Qe) {
      const je = ee.XRe(),
        le = je[0],
        Me = je[1],
        ae = je[2],
        Re = je[3],
        ne = je[4],
        Ye = je[5],
        re = je[6],
        oe = je[7],
        Ke = je[8],
        ie = je[9],
        Ae = je[10],
        we = je[11],
        fe = je[12],
        Ne = je[13],
        Pe = je[14],
        me = je[15],
        pe = Ae * me - Pe * we,
        ce = ie * me - Ne * we,
        ve = ie * Pe - Ne * Ae,
        Se = Ke * me - fe * we,
        he = Ke * Pe - Ae * fe,
        Ge = Ke * Ne - fe * ie,
        Fe = +(Ye * pe - re * ce + oe * ve),
        ge = -(ne * pe - re * Se + oe * he),
        te = +(ne * ce - Ye * Se + oe * Ge),
        Be = -(ne * ve - Ye * he + re * Ge),
        ze = le * Fe + Me * ge + ae * te + Re * Be;
      if (0 === ze) return !1;
      const Le = 1 / ze,
        Te = re * me - Pe * oe,
        Ue = Ye * me - Ne * oe,
        qe = Ye * Pe - Ne * re,
        Je = ne * me - fe * oe,
        We = ne * Pe - fe * re,
        Ce = ne * Ne - fe * Ye,
        ye = re * we - Ae * oe,
        Ie = Ye * we - ie * oe,
        He = Ye * Ae - ie * re,
        se = ne * we - Ke * oe,
        be = ne * Ae - Ke * re,
        de = ne * ie - Ke * Ye,
        ke = -(Me * pe - ae * ce + Re * ve),
        Oe = +(le * pe - ae * Se + Re * he),
        Xe = -(le * ce - Me * Se + Re * Ge),
        xe = +(le * ve - Me * he + ae * Ge),
        Ee = +(Me * Te - ae * Ue + Re * qe),
        Ve = -(le * Te - ae * Je + Re * We),
        ue = +(le * Ue - Me * Je + Re * Ce),
        Ze = -(le * qe - Me * We + ae * Ce),
        De = -(Me * ye - ae * Ie + Re * He),
        eQ = +(le * ye - ae * se + Re * be),
        QQ = -(le * Ie - Me * se + Re * de),
        jQ = +(le * He - Me * be + ae * de);
      return Qe[0] = Fe * Le, Qe[1] = ke * Le, Qe[2] = Ee * Le, Qe[3] = De * Le, Qe[4] = ge * Le, Qe[5] = Oe * Le, Qe[6] = Ve * Le, Qe[7] = eQ * Le, Qe[8] = te * Le, Qe[9] = Xe * Le, Qe[10] = ue * Le, Qe[11] = QQ * Le, Qe[12] = Be * Le, Qe[13] = xe * Le, Qe[14] = Ze * Le, Qe[15] = jQ * Le, !0
    }
    le._UpdateFlagSeed = 0
  },
  40916: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => fe,
      f: () => we,
      j: () => ce,
      m: () => Pe,
      o: () => Ke,
      q: () => ie,
      u: () => Ae
    });
    var le = je(40920),
      Me = je(40924),
      ae = je(40930),
      Re = je(40933),
      ne = je(40951),
      Ye = je(40953),
      re = je(40959);
    const oe = ee => parseInt(ee.toString().replace(/\W/g, ""));
    class Ke {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = ee, this.y = Qe
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let ee = oe(this.x);
        return ee = 397 * ee ^ oe(this.y), ee
      }
      toArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Qe] = this.x, ee[Qe + 1] = this.y, this
      }
      wK(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ke.FromArrayToRef(ee, Qe, this), this
      }
      XRe() {
        return [this.x, this.y]
      }
      fC(ee) {
        return this.x = ee.x, this.y = ee.y, this
      }
      fle(ee, Qe) {
        return this.x = ee, this.y = Qe, this
      }
      set(ee, Qe) {
        return this.fle(ee, Qe)
      }
      yje(ee) {
        return this.fle(ee, ee)
      }
      add(ee) {
        return new Ke(this.x + ee.x, this.y + ee.y)
      }
      addToRef(ee, Qe) {
        return Qe.x = this.x + ee.x, Qe.y = this.y + ee.y, Qe
      }
      addInPlace(ee) {
        return this.x += ee.x, this.y += ee.y, this
      }
      addInPlaceFromFloats(ee, Qe) {
        return this.x += ee, this.y += Qe, this
      }
      addVector3(ee) {
        return new Ke(this.x + ee.x, this.y + ee.y)
      }
      subtract(ee) {
        return new Ke(this.x - ee.x, this.y - ee.y)
      }
      subtractToRef(ee, Qe) {
        return Qe.x = this.x - ee.x, Qe.y = this.y - ee.y, Qe
      }
      Zre(ee) {
        return this.x -= ee.x, this.y -= ee.y, this
      }
      multiplyInPlace(ee) {
        return this.x *= ee.x, this.y *= ee.y, this
      }
      multiply(ee) {
        return new Ke(this.x * ee.x, this.y * ee.y)
      }
      multiplyToRef(ee, Qe) {
        return Qe.x = this.x * ee.x, Qe.y = this.y * ee.y, Qe
      }
      multiplyByFloats(ee, Qe) {
        return new Ke(this.x * ee, this.y * Qe)
      }
      divide(ee) {
        return new Ke(this.x / ee.x, this.y / ee.y)
      }
      divideToRef(ee, Qe) {
        return Qe.x = this.x / ee.x, Qe.y = this.y / ee.y, Qe
      }
      divideInPlace(ee) {
        return this.x = this.x / ee.x, this.y = this.y / ee.y, this
      }
      minimizeInPlace(ee) {
        return this.minimizeInPlaceFromFloats(ee.x, ee.y)
      }
      maximizeInPlace(ee) {
        return this.maximizeInPlaceFromFloats(ee.x, ee.y)
      }
      minimizeInPlaceFromFloats(ee, Qe) {
        return this.x = Math.min(ee, this.x), this.y = Math.min(Qe, this.y), this
      }
      maximizeInPlaceFromFloats(ee, Qe) {
        return this.x = Math.max(ee, this.x), this.y = Math.max(Qe, this.y), this
      }
      subtractFromFloats(ee, Qe) {
        return new Ke(this.x - ee, this.y - Qe)
      }
      subtractFromFloatsToRef(ee, Qe, je) {
        return je.x = this.x - ee, je.y = this.y - Qe, je
      }
      ci() {
        return new Ke(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(ee) {
        return ee.x = -this.x, ee.y = -this.y, ee
      }
      scaleInPlace(ee) {
        return this.x *= ee, this.y *= ee, this
      }
      scale(ee) {
        return new Ke(this.x * ee, this.y * ee)
      }
      scaleToRef(ee, Qe) {
        return Qe.x = this.x * ee, Qe.y = this.y * ee, Qe
      }
      scaleAndAddToRef(ee, Qe) {
        return Qe.x += this.x * ee, Qe.y += this.y * ee, Qe
      }
      equals(ee) {
        return ee && this.x === ee.x && this.y === ee.y
      }
      equalsWithEpsilon(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.c;
        return ee && (0, ne.WithinEpsilon)(this.x, ee.x, Qe) && (0, ne.WithinEpsilon)(this.y, ee.y, Qe)
      }
      qoe(ee, Qe) {
        return this.x === ee && this.y === Qe
      }
      floor() {
        return new Ke(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(ee) {
        return ee.x = Math.floor(this.x), ee.y = Math.floor(this.y), ee
      }
      fract() {
        return new Ke(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(ee) {
        return ee.x = this.x - Math.floor(this.x), ee.y = this.y - Math.floor(this.y), ee
      }
      rotate(ee) {
        return this.rotateToRef(ee, new Ke)
      }
      rotateToRef(ee, Qe) {
        const je = Math.cos(ee),
          le = Math.sin(ee);
        return Qe.x = je * this.x - le * this.y, Qe.y = le * this.x + je * this.y, Qe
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
      normalizeFromLength(ee) {
        return 0 === ee || 1 === ee ? this : this.scaleInPlace(1 / ee)
      }
      normalizeToNew() {
        const ee = new Ke;
        return this.normalizeToRef(ee), ee
      }
      normalizeToRef(ee) {
        const Qe = this.length();
        return 0 === Qe || 1 === Qe ? (ee.x = this.x, ee.y = this.y, ee) : this.scaleToRef(1 / Qe, ee)
      }
      clone() {
        return new Ke(this.x, this.y)
      }
      dot(ee) {
        return this.x * ee.x + this.y * ee.y
      }
      static Zero() {
        return new Ke(0, 0)
      }
      static One() {
        return new Ke(1, 1)
      }
      static Random() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ke((0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe))
      }
      static RandomToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).fle((0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe))
      }
      static get ZeroReadOnly() {
        return Ke._ZeroReadOnly
      }
      static FromArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ke(ee[Qe], ee[Qe + 1])
      }
      static FromArrayToRef(ee, Qe, je) {
        return je.x = ee[Qe], je.y = ee[Qe + 1], je
      }
      static FromFloatsToRef(ee, Qe, je) {
        return je.fle(ee, Qe), je
      }
      static CatmullRom(ee, Qe, je, le, Me) {
        const ae = Me * Me,
          Re = Me * ae,
          ne = .5 * (2 * Qe.x + (-ee.x + je.x) * Me + (2 * ee.x - 5 * Qe.x + 4 * je.x - le.x) * ae + (-ee.x + 3 * Qe.x - 3 * je.x + le.x) * Re),
          Ye = .5 * (2 * Qe.y + (-ee.y + je.y) * Me + (2 * ee.y - 5 * Qe.y + 4 * je.y - le.y) * ae + (-ee.y + 3 * Qe.y - 3 * je.y + le.y) * Re);
        return new Ke(ne, Ye)
      }
      static ClampToRef(ee, Qe, je, le) {
        return le.x = (0, ne.Clamp)(ee.x, Qe.x, je.x), le.y = (0, ne.Clamp)(ee.y, Qe.y, je.y), le
      }
      static Clamp(ee, Qe, je) {
        const le = (0, ne.Clamp)(ee.x, Qe.x, je.x),
          Me = (0, ne.Clamp)(ee.y, Qe.y, je.y);
        return new Ke(le, Me)
      }
      static Hermite(ee, Qe, je, le, Me) {
        const ae = Me * Me,
          Re = Me * ae,
          ne = 2 * Re - 3 * ae + 1,
          Ye = -2 * Re + 3 * ae,
          re = Re - 2 * ae + Me,
          oe = Re - ae,
          ie = ee.x * ne + je.x * Ye + Qe.x * re + le.x * oe,
          Ae = ee.y * ne + je.y * Ye + Qe.y * re + le.y * oe;
        return new Ke(ie, Ae)
      }
      static Hermite1stDerivative(ee, Qe, je, le, Me) {
        return this.Hermite1stDerivativeToRef(ee, Qe, je, le, Me, new Ke)
      }
      static Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae) {
        const Re = Me * Me;
        return ae.x = 6 * (Re - Me) * ee.x + (3 * Re - 4 * Me + 1) * Qe.x + 6 * (-Re + Me) * je.x + (3 * Re - 2 * Me) * le.x, ae.y = 6 * (Re - Me) * ee.y + (3 * Re - 4 * Me + 1) * Qe.y + 6 * (-Re + Me) * je.y + (3 * Re - 2 * Me) * le.y, ae
      }
      static Lerp(ee, Qe, je) {
        return Ke.LerpToRef(ee, Qe, je, new Ke)
      }
      static LerpToRef(ee, Qe, je, le) {
        return le.x = ee.x + (Qe.x - ee.x) * je, le.y = ee.y + (Qe.y - ee.y) * je, le
      }
      static Dot(ee, Qe) {
        return ee.x * Qe.x + ee.y * Qe.y
      }
      static Normalize(ee) {
        return Ke.NormalizeToRef(ee, new Ke)
      }
      static NormalizeToRef(ee, Qe) {
        return ee.normalizeToRef(Qe), Qe
      }
      static Minimize(ee, Qe) {
        const je = ee.x < Qe.x ? ee.x : Qe.x,
          le = ee.y < Qe.y ? ee.y : Qe.y;
        return new Ke(je, le)
      }
      static Maximize(ee, Qe) {
        const je = ee.x > Qe.x ? ee.x : Qe.x,
          le = ee.y > Qe.y ? ee.y : Qe.y;
        return new Ke(je, le)
      }
      static Transform(ee, Qe) {
        return Ke.TransformToRef(ee, Qe, new Ke)
      }
      static TransformToRef(ee, Qe, je) {
        const le = Qe.m,
          Me = ee.x * le[0] + ee.y * le[4] + le[12],
          ae = ee.x * le[1] + ee.y * le[5] + le[13];
        return je.x = Me, je.y = ae, je
      }
      static PointInTriangle(ee, Qe, je, le) {
        const Me = .5 * (-je.y * le.x + Qe.y * (-je.x + le.x) + Qe.x * (je.y - le.y) + je.x * le.y),
          ae = Me < 0 ? -1 : 1,
          Re = (Qe.y * le.x - Qe.x * le.y + (le.y - Qe.y) * ee.x + (Qe.x - le.x) * ee.y) * ae,
          ne = (Qe.x * je.y - Qe.y * je.x + (Qe.y - je.y) * ee.x + (je.x - Qe.x) * ee.y) * ae;
        return Re > 0 && ne > 0 && Re + ne < 2 * Me * ae
      }
      static Distance(ee, Qe) {
        return Math.sqrt(Ke.DistanceSquared(ee, Qe))
      }
      static DistanceSquared(ee, Qe) {
        const je = ee.x - Qe.x,
          le = ee.y - Qe.y;
        return je * je + le * le
      }
      static Center(ee, Qe) {
        return Ke.CenterToRef(ee, Qe, new Ke)
      }
      static CenterToRef(ee, Qe, je) {
        return je.fle((ee.x + Qe.x) / 2, (ee.y + Qe.y) / 2)
      }
      static DistanceOfPointFromSegment(ee, Qe, je) {
        const le = Ke.DistanceSquared(Qe, je);
        if (0 === le) return Ke.Distance(ee, Qe);
        const Me = je.subtract(Qe),
          ae = Math.max(0, Math.min(1, Ke.Dot(ee.subtract(Qe), Me) / le)),
          Re = Qe.add(Me.multiplyByFloats(ae, ae));
        return Ke.Distance(ee, Re)
      }
    }
    Ke._V8PerformanceHack = new Ke(.5, .5), Ke._ZeroReadOnly = Ke.Zero();
    class ie {
      get x() {
        return this._x
      }
      set x(ee) {
        this._x = ee, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(ee) {
        this._y = ee, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(ee) {
        this._z = ee, this._isDirty = !0
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = ee, this._y = Qe, this._z = je
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "Qf"
      }
      getHashCode() {
        let ee = oe(this._x);
        return ee = 397 * ee ^ oe(this._y), ee = 397 * ee ^ oe(this._z), ee
      }
      XRe() {
        return [this._x, this._y, this._z]
      }
      toArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Qe] = this._x, ee[Qe + 1] = this._y, ee[Qe + 2] = this._z, this
      }
      wK(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ie.FromArrayToRef(ee, Qe, this), this
      }
      toQuaternion() {
        return we.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(ee) {
        return this._x += ee._x, this._y += ee._y, this._z += ee._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(ee, Qe, je) {
        return this._x += ee, this._y += Qe, this._z += je, this._isDirty = !0, this
      }
      add(ee) {
        return new ie(this._x + ee._x, this._y + ee._y, this._z + ee._z)
      }
      addToRef(ee, Qe) {
        return Qe._x = this._x + ee._x, Qe._y = this._y + ee._y, Qe._z = this._z + ee._z, Qe._isDirty = !0, Qe
      }
      Zre(ee) {
        return this._x -= ee._x, this._y -= ee._y, this._z -= ee._z, this._isDirty = !0, this
      }
      subtract(ee) {
        return new ie(this._x - ee._x, this._y - ee._y, this._z - ee._z)
      }
      subtractToRef(ee, Qe) {
        return this.subtractFromFloatsToRef(ee._x, ee._y, ee._z, Qe)
      }
      subtractFromFloats(ee, Qe, je) {
        return new ie(this._x - ee, this._y - Qe, this._z - je)
      }
      subtractFromFloatsToRef(ee, Qe, je, le) {
        return le._x = this._x - ee, le._y = this._y - Qe, le._z = this._z - je, le._isDirty = !0, le
      }
      ci() {
        return new ie(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(ee) {
        return ee._x = -1 * this._x, ee._y = -1 * this._y, ee._z = -1 * this._z, ee._isDirty = !0, ee
      }
      scaleInPlace(ee) {
        return this._x *= ee, this._y *= ee, this._z *= ee, this._isDirty = !0, this
      }
      scale(ee) {
        return new ie(this._x * ee, this._y * ee, this._z * ee)
      }
      scaleToRef(ee, Qe) {
        return Qe._x = this._x * ee, Qe._y = this._y * ee, Qe._z = this._z * ee, Qe._isDirty = !0, Qe
      }
      getNormalToRef(ee) {
        const Qe = this.length();
        let je = Math.acos(this._y / Qe);
        const le = Math.atan2(this._z, this._x);
        je > Math.PI / 2 ? je -= Math.PI / 2 : je += Math.PI / 2;
        const Me = Qe * Math.sin(je) * Math.cos(le),
          ae = Qe * Math.cos(je),
          Re = Qe * Math.sin(je) * Math.sin(le);
        return ee.set(Me, ae, Re), ee
      }
      applyRotationQuaternionToRef(ee, Qe) {
        const je = this._x,
          le = this._y,
          Me = this._z,
          ae = ee._x,
          Re = ee._y,
          ne = ee._z,
          Ye = ee._w,
          re = 2 * (Re * Me - ne * le),
          oe = 2 * (ne * je - ae * Me),
          Ke = 2 * (ae * le - Re * je);
        return Qe._x = je + Ye * re + Re * Ke - ne * oe, Qe._y = le + Ye * oe + ne * re - ae * Ke, Qe._z = Me + Ye * Ke + ae * oe - Re * re, Qe._isDirty = !0, Qe
      }
      applyRotationQuaternionInPlace(ee) {
        return this.applyRotationQuaternionToRef(ee, this)
      }
      applyRotationQuaternion(ee) {
        return this.applyRotationQuaternionToRef(ee, new ie)
      }
      scaleAndAddToRef(ee, Qe) {
        return Qe._x += this._x * ee, Qe._y += this._y * ee, Qe._z += this._z * ee, Qe._isDirty = !0, Qe
      }
      projectOnPlane(ee, Qe) {
        return this.projectOnPlaneToRef(ee, Qe, new ie)
      }
      projectOnPlaneToRef(ee, Qe, je) {
        const le = ee.normal,
          Me = ee.d,
          ae = Ne.Qf[0];
        this.subtractToRef(Qe, ae), ae.normalize();
        const Re = ie.Dot(ae, le);
        if (Math.abs(Re) < 1e-10) je.yje(1 / 0);
        else {
          const ee = -(ie.Dot(Qe, le) + Me) / Re,
            ne = ae.scaleInPlace(ee);
          Qe.addToRef(ne, je)
        }
        return je
      }
      equals(ee) {
        return ee && this._x === ee._x && this._y === ee._y && this._z === ee._z
      }
      equalsWithEpsilon(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.c;
        return ee && (0, ne.WithinEpsilon)(this._x, ee._x, Qe) && (0, ne.WithinEpsilon)(this._y, ee._y, Qe) && (0, ne.WithinEpsilon)(this._z, ee._z, Qe)
      }
      qoe(ee, Qe, je) {
        return this._x === ee && this._y === Qe && this._z === je
      }
      multiplyInPlace(ee) {
        return this._x *= ee._x, this._y *= ee._y, this._z *= ee._z, this._isDirty = !0, this
      }
      multiply(ee) {
        return this.multiplyByFloats(ee._x, ee._y, ee._z)
      }
      multiplyToRef(ee, Qe) {
        return Qe._x = this._x * ee._x, Qe._y = this._y * ee._y, Qe._z = this._z * ee._z, Qe._isDirty = !0, Qe
      }
      multiplyByFloats(ee, Qe, je) {
        return new ie(this._x * ee, this._y * Qe, this._z * je)
      }
      divide(ee) {
        return new ie(this._x / ee._x, this._y / ee._y, this._z / ee._z)
      }
      divideToRef(ee, Qe) {
        return Qe._x = this._x / ee._x, Qe._y = this._y / ee._y, Qe._z = this._z / ee._z, Qe._isDirty = !0, Qe
      }
      divideInPlace(ee) {
        return this._x = this._x / ee._x, this._y = this._y / ee._y, this._z = this._z / ee._z, this._isDirty = !0, this
      }
      minimizeInPlace(ee) {
        return this.minimizeInPlaceFromFloats(ee._x, ee._y, ee._z)
      }
      maximizeInPlace(ee) {
        return this.maximizeInPlaceFromFloats(ee._x, ee._y, ee._z)
      }
      minimizeInPlaceFromFloats(ee, Qe, je) {
        return ee < this._x && (this.x = ee), Qe < this._y && (this.y = Qe), je < this._z && (this.z = je), this
      }
      maximizeInPlaceFromFloats(ee, Qe, je) {
        return ee > this._x && (this.x = ee), Qe > this._y && (this.y = Qe), je > this._z && (this.z = je), this
      }
      isNonUniformWithinEpsilon(ee) {
        const Qe = Math.abs(this._x),
          je = Math.abs(this._y);
        if (!(0, ne.WithinEpsilon)(Qe, je, ee)) return !0;
        const le = Math.abs(this._z);
        return !(0, ne.WithinEpsilon)(Qe, le, ee) || !(0, ne.WithinEpsilon)(je, le, ee)
      }
      get isNonUniform() {
        const ee = Math.abs(this._x);
        if (ee !== Math.abs(this._y)) return !0;
        return ee !== Math.abs(this._z)
      }
      floorToRef(ee) {
        return ee._x = Math.floor(this._x), ee._y = Math.floor(this._y), ee._z = Math.floor(this._z), ee._isDirty = !0, ee
      }
      floor() {
        return new ie(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(ee) {
        return ee._x = this._x - Math.floor(this._x), ee._y = this._y - Math.floor(this._y), ee._z = this._z - Math.floor(this._z), ee._isDirty = !0, ee
      }
      fract() {
        return new ie(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(ee) {
        if ("xyz" === (ee = ee.toLowerCase())) return this;
        const Qe = Ne.Qf[0].fC(this);
        return this.x = Qe[ee[0]], this.y = Qe[ee[1]], this.z = Qe[ee[2]], this
      }
      rotateByQuaternionToRef(ee, Qe) {
        return ee.toRotationMatrix(Ne.Matrix[0]), ie.TransformCoordinatesToRef(this, Ne.Matrix[0], Qe), Qe
      }
      rotateByQuaternionAroundPointToRef(ee, Qe, je) {
        return this.subtractToRef(Qe, Ne.Qf[0]), Ne.Qf[0].rotateByQuaternionToRef(ee, Ne.Qf[0]), Qe.addToRef(Ne.Qf[0], je), je
      }
      cross(ee) {
        return ie.CrossToRef(this, ee, new ie)
      }
      normalizeFromLength(ee) {
        return 0 === ee || 1 === ee ? this : this.scaleInPlace(1 / ee)
      }
      normalizeToNew() {
        return this.normalizeToRef(new ie)
      }
      normalizeToRef(ee) {
        const Qe = this.length();
        return 0 === Qe || 1 === Qe ? (ee._x = this._x, ee._y = this._y, ee._z = this._z, ee._isDirty = !0, ee) : this.scaleToRef(1 / Qe, ee)
      }
      clone() {
        return new ie(this._x, this._y, this._z)
      }
      fC(ee) {
        return this.fle(ee._x, ee._y, ee._z)
      }
      fle(ee, Qe, je) {
        return this._x = ee, this._y = Qe, this._z = je, this._isDirty = !0, this
      }
      set(ee, Qe, je) {
        return this.fle(ee, Qe, je)
      }
      yje(ee) {
        return this._x = this._y = this._z = ee, this._isDirty = !0, this
      }
      static GetClipFactor(ee, Qe, je, le) {
        const Me = ie.Dot(ee, je);
        return (Me - le) / (Me - ie.Dot(Qe, je))
      }
      static GetAngleBetweenVectors(ee, Qe, je) {
        const le = ee.normalizeToRef(Ne.Qf[1]),
          Me = Qe.normalizeToRef(Ne.Qf[2]);
        let ae = ie.Dot(le, Me);
        ae = (0, ne.Clamp)(ae, -1, 1);
        const Re = Math.acos(ae),
          Ye = Ne.Qf[3];
        return ie.CrossToRef(le, Me, Ye), ie.Dot(Ye, je) > 0 ? isNaN(Re) ? 0 : Re : isNaN(Re) ? -Math.PI : -Math.acos(ae)
      }
      static GetAngleBetweenVectorsOnPlane(ee, Qe, je) {
        Ne.Qf[0].fC(ee);
        const le = Ne.Qf[0];
        Ne.Qf[1].fC(Qe);
        const Me = Ne.Qf[1];
        Ne.Qf[2].fC(je);
        const ae = Ne.Qf[2],
          Re = Ne.Qf[3],
          Ye = Ne.Qf[4];
        le.normalize(), Me.normalize(), ae.normalize(), ie.CrossToRef(ae, le, Re), ie.CrossToRef(Re, ae, Ye);
        const re = Math.atan2(ie.Dot(Me, Re), ie.Dot(Me, Ye));
        return (0, ne.NormalizeRadians)(re)
      }
      static PitchYawRollToMoveBetweenPointsToRef(ee, Qe, je) {
        const le = Pe.Qf[0];
        return Qe.subtractToRef(ee, le), je._y = Math.atan2(le.x, le.z) || 0, je._x = Math.atan2(Math.sqrt(le.x ** 2 + le.z ** 2), le.y) || 0, je._z = 0, je._isDirty = !0, je
      }
      static PitchYawRollToMoveBetweenPoints(ee, Qe) {
        const je = ie.Zero();
        return ie.PitchYawRollToMoveBetweenPointsToRef(ee, Qe, je)
      }
      static SlerpToRef(ee, Qe, je, Me) {
        je = (0, ne.Clamp)(je, 0, 1);
        const ae = Ne.Qf[0],
          Re = Ne.Qf[1];
        ae.fC(ee);
        const Ye = ae.length();
        ae.normalizeFromLength(Ye), Re.fC(Qe);
        const re = Re.length();
        Re.normalizeFromLength(re);
        const oe = ie.Dot(ae, Re);
        let Ke, Ae;
        if (oe < 1 - le.c) {
          const ee = Math.acos(oe),
            Qe = 1 / Math.sin(ee);
          Ke = Math.sin((1 - je) * ee) * Qe, Ae = Math.sin(je * ee) * Qe
        } else Ke = 1 - je, Ae = je;
        return ae.scaleInPlace(Ke), Re.scaleInPlace(Ae), Me.fC(ae).addInPlace(Re), Me.scaleInPlace((0, ne.Lerp)(Ye, re, je)), Me
      }
      static SmoothToRef(ee, Qe, je, le, Me) {
        return ie.SlerpToRef(ee, Qe, 0 === le ? 1 : je / le, Me), Me
      }
      static FromArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ie(ee[Qe], ee[Qe + 1], ee[Qe + 2])
      }
      static FromFloatArray(ee, Qe) {
        return ie.FromArray(ee, Qe)
      }
      static FromArrayToRef(ee, Qe, je) {
        return je._x = ee[Qe], je._y = ee[Qe + 1], je._z = ee[Qe + 2], je._isDirty = !0, je
      }
      static FromFloatArrayToRef(ee, Qe, je) {
        return ie.FromArrayToRef(ee, Qe, je)
      }
      static FromFloatsToRef(ee, Qe, je, le) {
        return le.fle(ee, Qe, je), le
      }
      static Zero() {
        return new ie(0, 0, 0)
      }
      static One() {
        return new ie(1, 1, 1)
      }
      static Up() {
        return new ie(0, 1, 0)
      }
      static get UpReadOnly() {
        return ie._UpReadOnly
      }
      static get DownReadOnly() {
        return ie._DownReadOnly
      }
      static get RightReadOnly() {
        return ie._RightReadOnly
      }
      static get LeftReadOnly() {
        return ie._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return ie._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return ie._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return ie._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return ie._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return ie._ZeroReadOnly
      }
      static get OneReadOnly() {
        return ie._OneReadOnly
      }
      static Down() {
        return new ie(0, -1, 0)
      }
      static Forward() {
        return new ie(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new ie(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new ie(1, 0, 0)
      }
      static Left() {
        return new ie(-1, 0, 0)
      }
      static Random() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ie((0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe))
      }
      static RandomToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).fle((0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe))
      }
      static TransformCoordinates(ee, Qe) {
        const je = ie.Zero();
        return ie.TransformCoordinatesToRef(ee, Qe, je), je
      }
      static TransformCoordinatesToRef(ee, Qe, je) {
        return ie.TransformCoordinatesFromFloatsToRef(ee._x, ee._y, ee._z, Qe, je), je
      }
      static TransformCoordinatesFromFloatsToRef(ee, Qe, je, le, Me) {
        const ae = le.m,
          Re = ee * ae[0] + Qe * ae[4] + je * ae[8] + ae[12],
          ne = ee * ae[1] + Qe * ae[5] + je * ae[9] + ae[13],
          Ye = ee * ae[2] + Qe * ae[6] + je * ae[10] + ae[14],
          re = 1 / (ee * ae[3] + Qe * ae[7] + je * ae[11] + ae[15]);
        return Me._x = Re * re, Me._y = ne * re, Me._z = Ye * re, Me._isDirty = !0, Me
      }
      static TransformNormal(ee, Qe) {
        const je = ie.Zero();
        return ie.TransformNormalToRef(ee, Qe, je), je
      }
      static TransformNormalToRef(ee, Qe, je) {
        return this.TransformNormalFromFloatsToRef(ee._x, ee._y, ee._z, Qe, je), je
      }
      static TransformNormalFromFloatsToRef(ee, Qe, je, le, Me) {
        const ae = le.m;
        return Me._x = ee * ae[0] + Qe * ae[4] + je * ae[8], Me._y = ee * ae[1] + Qe * ae[5] + je * ae[9], Me._z = ee * ae[2] + Qe * ae[6] + je * ae[10], Me._isDirty = !0, Me
      }
      static CatmullRom(ee, Qe, je, le, Me) {
        const ae = Me * Me,
          Re = Me * ae,
          ne = .5 * (2 * Qe._x + (-ee._x + je._x) * Me + (2 * ee._x - 5 * Qe._x + 4 * je._x - le._x) * ae + (-ee._x + 3 * Qe._x - 3 * je._x + le._x) * Re),
          Ye = .5 * (2 * Qe._y + (-ee._y + je._y) * Me + (2 * ee._y - 5 * Qe._y + 4 * je._y - le._y) * ae + (-ee._y + 3 * Qe._y - 3 * je._y + le._y) * Re),
          re = .5 * (2 * Qe._z + (-ee._z + je._z) * Me + (2 * ee._z - 5 * Qe._z + 4 * je._z - le._z) * ae + (-ee._z + 3 * Qe._z - 3 * je._z + le._z) * Re);
        return new ie(ne, Ye, re)
      }
      static Clamp(ee, Qe, je) {
        const le = new ie;
        return ie.ClampToRef(ee, Qe, je, le), le
      }
      static ClampToRef(ee, Qe, je, le) {
        let Me = ee._x;
        Me = Me > je._x ? je._x : Me, Me = Me < Qe._x ? Qe._x : Me;
        let ae = ee._y;
        ae = ae > je._y ? je._y : ae, ae = ae < Qe._y ? Qe._y : ae;
        let Re = ee._z;
        return Re = Re > je._z ? je._z : Re, Re = Re < Qe._z ? Qe._z : Re, le.fle(Me, ae, Re), le
      }
      static CheckExtends(ee, Qe, je) {
        Qe.minimizeInPlace(ee), je.maximizeInPlace(ee)
      }
      static Hermite(ee, Qe, je, le, Me) {
        const ae = Me * Me,
          Re = Me * ae,
          ne = 2 * Re - 3 * ae + 1,
          Ye = -2 * Re + 3 * ae,
          re = Re - 2 * ae + Me,
          oe = Re - ae,
          Ke = ee._x * ne + je._x * Ye + Qe._x * re + le._x * oe,
          Ae = ee._y * ne + je._y * Ye + Qe._y * re + le._y * oe,
          we = ee._z * ne + je._z * Ye + Qe._z * re + le._z * oe;
        return new ie(Ke, Ae, we)
      }
      static Hermite1stDerivative(ee, Qe, je, le, Me) {
        const ae = new ie;
        return this.Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae), ae
      }
      static Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae) {
        const Re = Me * Me;
        return ae._x = 6 * (Re - Me) * ee._x + (3 * Re - 4 * Me + 1) * Qe._x + 6 * (-Re + Me) * je._x + (3 * Re - 2 * Me) * le._x, ae._y = 6 * (Re - Me) * ee._y + (3 * Re - 4 * Me + 1) * Qe._y + 6 * (-Re + Me) * je._y + (3 * Re - 2 * Me) * le._y, ae._z = 6 * (Re - Me) * ee._z + (3 * Re - 4 * Me + 1) * Qe._z + 6 * (-Re + Me) * je._z + (3 * Re - 2 * Me) * le._z, ae._isDirty = !0, ae
      }
      static Lerp(ee, Qe, je) {
        const le = new ie(0, 0, 0);
        return ie.LerpToRef(ee, Qe, je, le), le
      }
      static LerpToRef(ee, Qe, je, le) {
        return le._x = ee._x + (Qe._x - ee._x) * je, le._y = ee._y + (Qe._y - ee._y) * je, le._z = ee._z + (Qe._z - ee._z) * je, le._isDirty = !0, le
      }
      static Dot(ee, Qe) {
        return ee._x * Qe._x + ee._y * Qe._y + ee._z * Qe._z
      }
      dot(ee) {
        return this._x * ee._x + this._y * ee._y + this._z * ee._z
      }
      static Cross(ee, Qe) {
        const je = new ie;
        return ie.CrossToRef(ee, Qe, je), je
      }
      static CrossToRef(ee, Qe, je) {
        const le = ee._y * Qe._z - ee._z * Qe._y,
          Me = ee._z * Qe._x - ee._x * Qe._z,
          ae = ee._x * Qe._y - ee._y * Qe._x;
        return je.fle(le, Me, ae), je
      }
      static Normalize(ee) {
        const Qe = ie.Zero();
        return ie.NormalizeToRef(ee, Qe), Qe
      }
      static NormalizeToRef(ee, Qe) {
        return ee.normalizeToRef(Qe), Qe
      }
      static Project(ee, Qe, je, le) {
        const Me = new ie;
        return ie.ProjectToRef(ee, Qe, je, le, Me), Me
      }
      static ProjectToRef(ee, Qe, je, le, Me) {
        const ae = le.width,
          ne = le.height,
          Ye = le.x,
          re = le.y,
          oe = Ne.Matrix[1],
          Ke = Re.b.LastCreatedEngine?.isNDCHalfZRange,
          Ae = Ke ? 1 : .5,
          we = Ke ? 0 : .5;
        fe.FromValuesToRef(ae / 2, 0, 0, 0, 0, -ne / 2, 0, 0, 0, 0, Ae, 0, Ye + ae / 2, ne / 2 + re, we, 1, oe);
        const Pe = Ne.Matrix[0];
        return Qe.multiplyToRef(je, Pe), Pe.multiplyToRef(oe, Pe), ie.TransformCoordinatesToRef(ee, Pe, Me), Me
      }
      static Reflect(ee, Qe) {
        return this.ReflectToRef(ee, Qe, new ie)
      }
      static ReflectToRef(ee, Qe, je) {
        const le = Pe.Qf[0];
        return le.fC(Qe).scaleInPlace(2 * ie.Dot(ee, Qe)), je.fC(ee).Zre(le)
      }
      static UnprojectFromTransform(ee, Qe, je, le, Me) {
        return this.Unproject(ee, Qe, je, le, Me, fe.IdentityReadOnly)
      }
      static Unproject(ee, Qe, je, le, Me, ae) {
        const Re = new ie;
        return ie.UnprojectToRef(ee, Qe, je, le, Me, ae, Re), Re
      }
      static UnprojectToRef(ee, Qe, je, le, Me, ae, Re) {
        return ie.UnprojectFloatsToRef(ee._x, ee._y, ee._z, Qe, je, le, Me, ae, Re), Re
      }
      static UnprojectFloatsToRef(ee, Qe, je, le, Me, ae, ne, Ye, re) {
        const oe = Ne.Matrix[0];
        ae.multiplyToRef(ne, oe), oe.multiplyToRef(Ye, oe), oe.invert();
        const Ke = Ne.Qf[0];
        return Ke.x = ee / le * 2 - 1, Ke.y = -(Qe / Me * 2 - 1), Re.b.LastCreatedEngine?.isNDCHalfZRange ? Ke.z = je : Ke.z = 2 * je - 1, ie.TransformCoordinatesToRef(Ke, oe, re), re
      }
      static Minimize(ee, Qe) {
        const je = new ie;
        return je.fC(ee), je.minimizeInPlace(Qe), je
      }
      static Maximize(ee, Qe) {
        const je = new ie;
        return je.fC(ee), je.maximizeInPlace(Qe), je
      }
      static Distance(ee, Qe) {
        return Math.sqrt(ie.DistanceSquared(ee, Qe))
      }
      static DistanceSquared(ee, Qe) {
        const je = ee._x - Qe._x,
          le = ee._y - Qe._y,
          Me = ee._z - Qe._z;
        return je * je + le * le + Me * Me
      }
      static ProjectOnTriangleToRef(ee, Qe, je, Me, ae) {
        const Re = Ne.Qf[0],
          Ye = Ne.Qf[1],
          re = Ne.Qf[2],
          oe = Ne.Qf[3],
          Ke = Ne.Qf[4];
        je.subtractToRef(Qe, Re), Me.subtractToRef(Qe, Ye), Me.subtractToRef(je, re);
        const Ae = Re.length(),
          we = Ye.length(),
          fe = re.length();
        if (Ae < le.c || we < le.c || fe < le.c) return ae.fC(Qe), ie.Distance(ee, Qe);
        ee.subtractToRef(Qe, Ke), ie.CrossToRef(Re, Ye, oe);
        const Pe = oe.length();
        if (Pe < le.c) return ae.fC(Qe), ie.Distance(ee, Qe);
        oe.normalizeFromLength(Pe);
        let me = Ke.length();
        if (me < le.c) return ae.fC(Qe), 0;
        Ke.normalizeFromLength(me);
        const pe = ie.Dot(oe, Ke),
          ce = Ne.Qf[5],
          ve = Ne.Qf[6];
        ce.fC(oe).scaleInPlace(-me * pe), ve.fC(ee).addInPlace(ce);
        const Se = Ne.Qf[4],
          he = Ne.Qf[5],
          Ge = Ne.Qf[7],
          Fe = Ne.Qf[8];
        Se.fC(Re).scaleInPlace(1 / Ae), Fe.fC(Ye).scaleInPlace(1 / we), Se.addInPlace(Fe).scaleInPlace(-1), he.fC(Re).scaleInPlace(-1 / Ae), Fe.fC(re).scaleInPlace(1 / fe), he.addInPlace(Fe).scaleInPlace(-1), Ge.fC(re).scaleInPlace(-1 / fe), Fe.fC(Ye).scaleInPlace(-1 / we), Ge.addInPlace(Fe).scaleInPlace(-1);
        const ge = Ne.Qf[9];
        let te;
        ge.fC(ve).Zre(Qe), ie.CrossToRef(Se, ge, Fe), te = ie.Dot(Fe, oe);
        const Be = te;
        ge.fC(ve).Zre(je), ie.CrossToRef(he, ge, Fe), te = ie.Dot(Fe, oe);
        const ze = te;
        ge.fC(ve).Zre(Me), ie.CrossToRef(Ge, ge, Fe), te = ie.Dot(Fe, oe);
        const Le = te,
          Te = Ne.Qf[10];
        let Ue, qe;
        Be > 0 && ze < 0 ? (Te.fC(Re), Ue = Qe, qe = je) : ze > 0 && Le < 0 ? (Te.fC(re), Ue = je, qe = Me) : (Te.fC(Ye).scaleInPlace(-1), Ue = Me, qe = Qe);
        const Je = Ne.Qf[9],
          We = Ne.Qf[4];
        Ue.subtractToRef(ve, Fe), qe.subtractToRef(ve, Je), ie.CrossToRef(Fe, Je, We);
        if (!(ie.Dot(We, oe) < 0)) return ae.fC(ve), Math.abs(me * pe);
        const Ce = Ne.Qf[5];
        ie.CrossToRef(Te, We, Ce), Ce.normalize();
        const ye = Ne.Qf[9];
        ye.fC(Ue).Zre(ve);
        const Ie = ye.length();
        if (Ie < le.c) return ae.fC(Ue), ie.Distance(ee, Ue);
        ye.normalizeFromLength(Ie);
        const He = ie.Dot(Ce, ye),
          se = Ne.Qf[7];
        se.fC(ve).addInPlace(Ce.scaleInPlace(Ie * He)), Fe.fC(se).Zre(Ue), me = Te.length(), Te.normalizeFromLength(me);
        let be = ie.Dot(Fe, Te) / Math.max(me, le.c);
        return be = (0, ne.Clamp)(be, 0, 1), se.fC(Ue).addInPlace(Te.scaleInPlace(be * me)), ae.fC(se), ie.Distance(ee, se)
      }
      static Center(ee, Qe) {
        return ie.CenterToRef(ee, Qe, ie.Zero())
      }
      static CenterToRef(ee, Qe, je) {
        return je.fle((ee._x + Qe._x) / 2, (ee._y + Qe._y) / 2, (ee._z + Qe._z) / 2)
      }
      static RotationFromAxis(ee, Qe, je) {
        const le = new ie;
        return ie.RotationFromAxisToRef(ee, Qe, je, le), le
      }
      static RotationFromAxisToRef(ee, Qe, je, le) {
        const Me = Ne.Quaternion[0];
        return we.RotationQuaternionFromAxisToRef(ee, Qe, je, Me), Me.toEulerAnglesToRef(le), le
      }
    }
    ie._V8PerformanceHack = new ie(.5, .5, .5), ie._UpReadOnly = ie.Up(), ie._DownReadOnly = ie.Down(), ie._LeftHandedForwardReadOnly = ie.Forward(!1), ie._RightHandedForwardReadOnly = ie.Forward(!0), ie._LeftHandedBackwardReadOnly = ie.Backward(!1), ie._RightHandedBackwardReadOnly = ie.Backward(!0), ie._RightReadOnly = ie.Right(), ie._LeftReadOnly = ie.Left(), ie._ZeroReadOnly = ie.Zero(), ie._OneReadOnly = ie.One();
    class Ae {
      get x() {
        return this._x
      }
      set x(ee) {
        this._x = ee, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(ee) {
        this._y = ee, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(ee) {
        this._z = ee, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(ee) {
        this._w = ee, this._isDirty = !0
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = ee, this._y = Qe, this._z = je, this._w = le
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let ee = oe(this._x);
        return ee = 397 * ee ^ oe(this._y), ee = 397 * ee ^ oe(this._z), ee = 397 * ee ^ oe(this._w), ee
      }
      XRe() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ee, Qe) {
        return void 0 === Qe && (Qe = 0), ee[Qe] = this._x, ee[Qe + 1] = this._y, ee[Qe + 2] = this._z, ee[Qe + 3] = this._w, this
      }
      wK(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ae.FromArrayToRef(ee, Qe, this), this
      }
      addInPlace(ee) {
        return this.x += ee._x, this.y += ee._y, this.z += ee._z, this.w += ee._w, this
      }
      addInPlaceFromFloats(ee, Qe, je, le) {
        return this.x += ee, this.y += Qe, this.z += je, this.w += le, this
      }
      add(ee) {
        return new Ae(this._x + ee.x, this._y + ee.y, this._z + ee.z, this._w + ee.w)
      }
      addToRef(ee, Qe) {
        return Qe.x = this._x + ee.x, Qe.y = this._y + ee.y, Qe.z = this._z + ee.z, Qe.w = this._w + ee.w, Qe
      }
      Zre(ee) {
        return this.x -= ee.x, this.y -= ee.y, this.z -= ee.z, this.w -= ee.w, this
      }
      subtract(ee) {
        return new Ae(this._x - ee.x, this._y - ee.y, this._z - ee.z, this._w - ee.w)
      }
      subtractToRef(ee, Qe) {
        return Qe.x = this._x - ee.x, Qe.y = this._y - ee.y, Qe.z = this._z - ee.z, Qe.w = this._w - ee.w, Qe
      }
      subtractFromFloats(ee, Qe, je, le) {
        return new Ae(this._x - ee, this._y - Qe, this._z - je, this._w - le)
      }
      subtractFromFloatsToRef(ee, Qe, je, le, Me) {
        return Me.x = this._x - ee, Me.y = this._y - Qe, Me.z = this._z - je, Me.w = this._w - le, Me
      }
      ci() {
        return new Ae(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(ee) {
        return ee.x = -this._x, ee.y = -this._y, ee.z = -this._z, ee.w = -this._w, ee
      }
      scaleInPlace(ee) {
        return this.x *= ee, this.y *= ee, this.z *= ee, this.w *= ee, this
      }
      scale(ee) {
        return new Ae(this._x * ee, this._y * ee, this._z * ee, this._w * ee)
      }
      scaleToRef(ee, Qe) {
        return Qe.x = this._x * ee, Qe.y = this._y * ee, Qe.z = this._z * ee, Qe.w = this._w * ee, Qe
      }
      scaleAndAddToRef(ee, Qe) {
        return Qe.x += this._x * ee, Qe.y += this._y * ee, Qe.z += this._z * ee, Qe.w += this._w * ee, Qe
      }
      equals(ee) {
        return ee && this._x === ee.x && this._y === ee.y && this._z === ee.z && this._w === ee.w
      }
      equalsWithEpsilon(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.c;
        return ee && (0, ne.WithinEpsilon)(this._x, ee.x, Qe) && (0, ne.WithinEpsilon)(this._y, ee.y, Qe) && (0, ne.WithinEpsilon)(this._z, ee.z, Qe) && (0, ne.WithinEpsilon)(this._w, ee.w, Qe)
      }
      qoe(ee, Qe, je, le) {
        return this._x === ee && this._y === Qe && this._z === je && this._w === le
      }
      multiplyInPlace(ee) {
        return this.x *= ee.x, this.y *= ee.y, this.z *= ee.z, this.w *= ee.w, this
      }
      multiply(ee) {
        return new Ae(this._x * ee.x, this._y * ee.y, this._z * ee.z, this._w * ee.w)
      }
      multiplyToRef(ee, Qe) {
        return Qe.x = this._x * ee.x, Qe.y = this._y * ee.y, Qe.z = this._z * ee.z, Qe.w = this._w * ee.w, Qe
      }
      multiplyByFloats(ee, Qe, je, le) {
        return new Ae(this._x * ee, this._y * Qe, this._z * je, this._w * le)
      }
      divide(ee) {
        return new Ae(this._x / ee.x, this._y / ee.y, this._z / ee.z, this._w / ee.w)
      }
      divideToRef(ee, Qe) {
        return Qe.x = this._x / ee.x, Qe.y = this._y / ee.y, Qe.z = this._z / ee.z, Qe.w = this._w / ee.w, Qe
      }
      divideInPlace(ee) {
        return this.divideToRef(ee, this)
      }
      minimizeInPlace(ee) {
        return ee.x < this._x && (this.x = ee.x), ee.y < this._y && (this.y = ee.y), ee.z < this._z && (this.z = ee.z), ee.w < this._w && (this.w = ee.w), this
      }
      maximizeInPlace(ee) {
        return ee.x > this._x && (this.x = ee.x), ee.y > this._y && (this.y = ee.y), ee.z > this._z && (this.z = ee.z), ee.w > this._w && (this.w = ee.w), this
      }
      minimizeInPlaceFromFloats(ee, Qe, je, le) {
        return this.x = Math.min(ee, this._x), this.y = Math.min(Qe, this._y), this.z = Math.min(je, this._z), this.w = Math.min(le, this._w), this
      }
      maximizeInPlaceFromFloats(ee, Qe, je, le) {
        return this.x = Math.max(ee, this._x), this.y = Math.max(Qe, this._y), this.z = Math.max(je, this._z), this.w = Math.max(le, this._w), this
      }
      floorToRef(ee) {
        return ee.x = Math.floor(this._x), ee.y = Math.floor(this._y), ee.z = Math.floor(this._z), ee.w = Math.floor(this._w), ee
      }
      floor() {
        return new Ae(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(ee) {
        return ee.x = this._x - Math.floor(this._x), ee.y = this._y - Math.floor(this._y), ee.z = this._z - Math.floor(this._z), ee.w = this._w - Math.floor(this._w), ee
      }
      fract() {
        return new Ae(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(ee) {
        return 0 === ee || 1 === ee ? this : this.scaleInPlace(1 / ee)
      }
      normalizeToNew() {
        return this.normalizeToRef(new Ae)
      }
      normalizeToRef(ee) {
        const Qe = this.length();
        return 0 === Qe || 1 === Qe ? (ee.x = this._x, ee.y = this._y, ee.z = this._z, ee.w = this._w, ee) : this.scaleToRef(1 / Qe, ee)
      }
      toVector3() {
        return new ie(this._x, this._y, this._z)
      }
      clone() {
        return new Ae(this._x, this._y, this._z, this._w)
      }
      fC(ee) {
        return this.x = ee.x, this.y = ee.y, this.z = ee.z, this.w = ee.w, this
      }
      fle(ee, Qe, je, le) {
        return this.x = ee, this.y = Qe, this.z = je, this.w = le, this
      }
      set(ee, Qe, je, le) {
        return this.fle(ee, Qe, je, le)
      }
      yje(ee) {
        return this.x = this.y = this.z = this.w = ee, this
      }
      dot(ee) {
        return this._x * ee.x + this._y * ee.y + this._z * ee.z + this._w * ee.w
      }
      static FromArray(ee, Qe) {
        return Qe || (Qe = 0), new Ae(ee[Qe], ee[Qe + 1], ee[Qe + 2], ee[Qe + 3])
      }
      static FromArrayToRef(ee, Qe, je) {
        return je.x = ee[Qe], je.y = ee[Qe + 1], je.z = ee[Qe + 2], je.w = ee[Qe + 3], je
      }
      static FromFloatArrayToRef(ee, Qe, je) {
        return Ae.FromArrayToRef(ee, Qe, je), je
      }
      static FromFloatsToRef(ee, Qe, je, le, Me) {
        return Me.x = ee, Me.y = Qe, Me.z = je, Me.w = le, Me
      }
      static Zero() {
        return new Ae(0, 0, 0, 0)
      }
      static One() {
        return new Ae(1, 1, 1, 1)
      }
      static Random() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ae((0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe))
      }
      static RandomToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 ? arguments[2] : void 0;
        return je.x = (0, ne.RandomRange)(ee, Qe), je.y = (0, ne.RandomRange)(ee, Qe), je.z = (0, ne.RandomRange)(ee, Qe), je.w = (0, ne.RandomRange)(ee, Qe), je
      }
      static Clamp(ee, Qe, je) {
        return Ae.ClampToRef(ee, Qe, je, new Ae)
      }
      static ClampToRef(ee, Qe, je, le) {
        return le.x = (0, ne.Clamp)(ee.x, Qe.x, je.x), le.y = (0, ne.Clamp)(ee.y, Qe.y, je.y), le.z = (0, ne.Clamp)(ee.z, Qe.z, je.z), le.w = (0, ne.Clamp)(ee.w, Qe.w, je.w), le
      }
      static CheckExtends(ee, Qe, je) {
        Qe.minimizeInPlace(ee), je.maximizeInPlace(ee)
      }
      static get ZeroReadOnly() {
        return Ae._ZeroReadOnly
      }
      static Normalize(ee) {
        return Ae.NormalizeToRef(ee, new Ae)
      }
      static NormalizeToRef(ee, Qe) {
        return ee.normalizeToRef(Qe), Qe
      }
      static Minimize(ee, Qe) {
        const je = new Ae;
        return je.fC(ee), je.minimizeInPlace(Qe), je
      }
      static Maximize(ee, Qe) {
        const je = new Ae;
        return je.fC(ee), je.maximizeInPlace(Qe), je
      }
      static Distance(ee, Qe) {
        return Math.sqrt(Ae.DistanceSquared(ee, Qe))
      }
      static DistanceSquared(ee, Qe) {
        const je = ee.x - Qe.x,
          le = ee.y - Qe.y,
          Me = ee.z - Qe.z,
          ae = ee.w - Qe.w;
        return je * je + le * le + Me * Me + ae * ae
      }
      static Center(ee, Qe) {
        return Ae.CenterToRef(ee, Qe, new Ae)
      }
      static CenterToRef(ee, Qe, je) {
        return je.x = (ee.x + Qe.x) / 2, je.y = (ee.y + Qe.y) / 2, je.z = (ee.z + Qe.z) / 2, je.w = (ee.w + Qe.w) / 2, je
      }
      static TransformCoordinates(ee, Qe) {
        return Ae.TransformCoordinatesToRef(ee, Qe, new Ae)
      }
      static TransformCoordinatesToRef(ee, Qe, je) {
        return Ae.TransformCoordinatesFromFloatsToRef(ee._x, ee._y, ee._z, Qe, je), je
      }
      static TransformCoordinatesFromFloatsToRef(ee, Qe, je, le, Me) {
        const ae = le.m,
          Re = ee * ae[0] + Qe * ae[4] + je * ae[8] + ae[12],
          ne = ee * ae[1] + Qe * ae[5] + je * ae[9] + ae[13],
          Ye = ee * ae[2] + Qe * ae[6] + je * ae[10] + ae[14],
          re = ee * ae[3] + Qe * ae[7] + je * ae[11] + ae[15];
        return Me.x = Re, Me.y = ne, Me.z = Ye, Me.w = re, Me
      }
      static TransformNormal(ee, Qe) {
        return Ae.TransformNormalToRef(ee, Qe, new Ae)
      }
      static TransformNormalToRef(ee, Qe, je) {
        const le = Qe.m,
          Me = ee.x * le[0] + ee.y * le[4] + ee.z * le[8],
          ae = ee.x * le[1] + ee.y * le[5] + ee.z * le[9],
          Re = ee.x * le[2] + ee.y * le[6] + ee.z * le[10];
        return je.x = Me, je.y = ae, je.z = Re, je.w = ee.w, je
      }
      static TransformNormalFromFloatsToRef(ee, Qe, je, le, Me, ae) {
        const Re = Me.m;
        return ae.x = ee * Re[0] + Qe * Re[4] + je * Re[8], ae.y = ee * Re[1] + Qe * Re[5] + je * Re[9], ae.z = ee * Re[2] + Qe * Re[6] + je * Re[10], ae.w = le, ae
      }
      static FromVector3(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ae(ee._x, ee._y, ee._z, Qe)
      }
      static Dot(ee, Qe) {
        return ee.x * Qe.x + ee.y * Qe.y + ee.z * Qe.z + ee.w * Qe.w
      }
    }
    Ae._V8PerformanceHack = new Ae(.5, .5, .5, .5), Ae._ZeroReadOnly = Ae.Zero();
    class we {
      get x() {
        return this._x
      }
      set x(ee) {
        this._x = ee, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(ee) {
        this._y = ee, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(ee) {
        this._z = ee, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(ee) {
        this._w = ee, this._isDirty = !0
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = ee, this._y = Qe, this._z = je, this._w = le
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let ee = oe(this._x);
        return ee = 397 * ee ^ oe(this._y), ee = 397 * ee ^ oe(this._z), ee = 397 * ee ^ oe(this._w), ee
      }
      XRe() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Qe] = this._x, ee[Qe + 1] = this._y, ee[Qe + 2] = this._z, ee[Qe + 3] = this._w, this
      }
      wK(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return we.FromArrayToRef(ee, Qe, this)
      }
      equals(ee) {
        return ee && this._x === ee._x && this._y === ee._y && this._z === ee._z && this._w === ee._w
      }
      equalsWithEpsilon(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.c;
        return ee && (0, ne.WithinEpsilon)(this._x, ee._x, Qe) && (0, ne.WithinEpsilon)(this._y, ee._y, Qe) && (0, ne.WithinEpsilon)(this._z, ee._z, Qe) && (0, ne.WithinEpsilon)(this._w, ee._w, Qe)
      }
      isApprox(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.c;
        return ee && ((0, ne.WithinEpsilon)(this._x, ee._x, Qe) && (0, ne.WithinEpsilon)(this._y, ee._y, Qe) && (0, ne.WithinEpsilon)(this._z, ee._z, Qe) && (0, ne.WithinEpsilon)(this._w, ee._w, Qe) || (0, ne.WithinEpsilon)(this._x, -ee._x, Qe) && (0, ne.WithinEpsilon)(this._y, -ee._y, Qe) && (0, ne.WithinEpsilon)(this._z, -ee._z, Qe) && (0, ne.WithinEpsilon)(this._w, -ee._w, Qe))
      }
      clone() {
        return new we(this._x, this._y, this._z, this._w)
      }
      fC(ee) {
        return this._x = ee._x, this._y = ee._y, this._z = ee._z, this._w = ee._w, this._isDirty = !0, this
      }
      fle(ee, Qe, je, le) {
        return this._x = ee, this._y = Qe, this._z = je, this._w = le, this._isDirty = !0, this
      }
      set(ee, Qe, je, le) {
        return this.fle(ee, Qe, je, le)
      }
      yje(ee) {
        return this.fle(ee, ee, ee, ee)
      }
      add(ee) {
        return new we(this._x + ee._x, this._y + ee._y, this._z + ee._z, this._w + ee._w)
      }
      addInPlace(ee) {
        return this._x += ee._x, this._y += ee._y, this._z += ee._z, this._w += ee._w, this._isDirty = !0, this
      }
      addToRef(ee, Qe) {
        return Qe._x = this._x + ee._x, Qe._y = this._y + ee._y, Qe._z = this._z + ee._z, Qe._w = this._w + ee._w, Qe._isDirty = !0, Qe
      }
      addInPlaceFromFloats(ee, Qe, je, le) {
        return this._x += ee, this._y += Qe, this._z += je, this._w += le, this._isDirty = !0, this
      }
      subtractToRef(ee, Qe) {
        return Qe._x = this._x - ee._x, Qe._y = this._y - ee._y, Qe._z = this._z - ee._z, Qe._w = this._w - ee._w, Qe._isDirty = !0, Qe
      }
      subtractFromFloats(ee, Qe, je, le) {
        return this.subtractFromFloatsToRef(ee, Qe, je, le, new we)
      }
      subtractFromFloatsToRef(ee, Qe, je, le, Me) {
        return Me._x = this._x - ee, Me._y = this._y - Qe, Me._z = this._z - je, Me._w = this._w - le, Me._isDirty = !0, Me
      }
      subtract(ee) {
        return new we(this._x - ee._x, this._y - ee._y, this._z - ee._z, this._w - ee._w)
      }
      Zre(ee) {
        return this._x -= ee._x, this._y -= ee._y, this._z -= ee._z, this._w -= ee._w, this._isDirty = !0, this
      }
      scale(ee) {
        return new we(this._x * ee, this._y * ee, this._z * ee, this._w * ee)
      }
      scaleToRef(ee, Qe) {
        return Qe._x = this._x * ee, Qe._y = this._y * ee, Qe._z = this._z * ee, Qe._w = this._w * ee, Qe._isDirty = !0, Qe
      }
      scaleInPlace(ee) {
        return this._x *= ee, this._y *= ee, this._z *= ee, this._w *= ee, this._isDirty = !0, this
      }
      scaleAndAddToRef(ee, Qe) {
        return Qe._x += this._x * ee, Qe._y += this._y * ee, Qe._z += this._z * ee, Qe._w += this._w * ee, Qe._isDirty = !0, Qe
      }
      multiply(ee) {
        const Qe = new we(0, 0, 0, 1);
        return this.multiplyToRef(ee, Qe), Qe
      }
      multiplyToRef(ee, Qe) {
        const je = this._x * ee._w + this._y * ee._z - this._z * ee._y + this._w * ee._x,
          le = -this._x * ee._z + this._y * ee._w + this._z * ee._x + this._w * ee._y,
          Me = this._x * ee._y - this._y * ee._x + this._z * ee._w + this._w * ee._z,
          ae = -this._x * ee._x - this._y * ee._y - this._z * ee._z + this._w * ee._w;
        return Qe.fle(je, le, Me, ae), Qe
      }
      multiplyInPlace(ee) {
        return this.multiplyToRef(ee, this)
      }
      multiplyByFloats(ee, Qe, je, le) {
        return this._x *= ee, this._y *= Qe, this._z *= je, this._w *= le, this._isDirty = !0, this
      }
      divide(ee) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(ee, Qe) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(ee) {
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
      ci() {
        return this.negateToRef(new we)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(ee) {
        return ee._x = -this._x, ee._y = -this._y, ee._z = -this._z, ee._w = -this._w, ee._isDirty = !0, ee
      }
      qoe(ee, Qe, je, le) {
        return this._x === ee && this._y === Qe && this._z === je && this._w === le
      }
      floorToRef(ee) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(ee) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(ee) {
        return ee.fle(-this._x, -this._y, -this._z, this._w), ee
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new we(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const ee = this.conjugate(),
          Qe = this.lengthSquared();
        return 0 == Qe || 1 == Qe || ee.scaleInPlace(1 / Qe), ee
      }
      invertInPlace() {
        this.conjugateInPlace();
        const ee = this.lengthSquared();
        return 0 == ee || 1 == ee || this.scaleInPlace(1 / ee), this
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
      normalizeFromLength(ee) {
        return 0 === ee || 1 === ee ? this : this.scaleInPlace(1 / ee)
      }
      normalizeToNew() {
        const ee = new we(0, 0, 0, 1);
        return this.normalizeToRef(ee), ee
      }
      normalizeToRef(ee) {
        const Qe = this.length();
        return 0 === Qe || 1 === Qe ? ee.fle(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Qe, ee)
      }
      toEulerAngles() {
        const ee = ie.Zero();
        return this.toEulerAnglesToRef(ee), ee
      }
      toEulerAnglesToRef(ee) {
        const Qe = this._z,
          je = this._x,
          le = this._y,
          Me = this._w,
          ae = le * Qe - je * Me,
          Re = .4999999;
        if (ae < -Re) ee._y = 2 * Math.atan2(le, Me), ee._x = Math.PI / 2, ee._z = 0, ee._isDirty = !0;
        else if (ae > Re) ee._y = 2 * Math.atan2(le, Me), ee._x = -Math.PI / 2, ee._z = 0, ee._isDirty = !0;
        else {
          const Re = Me * Me,
            ne = Qe * Qe,
            Ye = je * je,
            re = le * le;
          ee._z = Math.atan2(2 * (je * le + Qe * Me), -ne - Ye + re + Re), ee._x = Math.asin(-2 * ae), ee._y = Math.atan2(2 * (Qe * je + le * Me), ne - Ye - re + Re), ee._isDirty = !0
        }
        return ee
      }
      toAlphaBetaGammaToRef(ee) {
        const Qe = this._z,
          je = this._x,
          le = this._y,
          Me = this._w,
          ae = Math.sqrt(je * je + le * le),
          Re = Math.sqrt(Qe * Qe + Me * Me),
          ne = 2 * Math.atan2(ae, Re),
          Ye = 2 * Math.atan2(Qe, Me),
          re = 2 * Math.atan2(le, je),
          oe = (Ye + re) / 2,
          Ke = (Ye - re) / 2;
        return ee.set(Ke, ne, oe), ee
      }
      toRotationMatrix(ee) {
        return fe.FromQuaternionToRef(this, ee), ee
      }
      fromRotationMatrix(ee) {
        return we.FromRotationMatrixToRef(ee, this), this
      }
      dot(ee) {
        return this._x * ee._x + this._y * ee._y + this._z * ee._z + this._w * ee._w
      }
      toAxisAngle() {
        const ee = ie.Zero();
        return {
          axis: ee,
          angle: this.toAxisAngleToRef(ee)
        }
      }
      toAxisAngleToRef(ee) {
        let Qe;
        const je = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          le = this._w;
        return je > 0 ? (Qe = 2 * Math.atan2(je, le), ee.set(this._x / je, this._y / je, this._z / je)) : (Qe = 0, ee.set(1, 0, 0)), Qe
      }
      static FromRotationMatrix(ee) {
        const Qe = new we;
        return we.FromRotationMatrixToRef(ee, Qe), Qe
      }
      static FromRotationMatrixToRef(ee, Qe) {
        const je = ee.m,
          le = je[0],
          Me = je[4],
          ae = je[8],
          Re = je[1],
          ne = je[5],
          Ye = je[9],
          re = je[2],
          oe = je[6],
          Ke = je[10],
          ie = le + ne + Ke;
        let Ae;
        return ie > 0 ? (Ae = .5 / Math.sqrt(ie + 1), Qe._w = .25 / Ae, Qe._x = (oe - Ye) * Ae, Qe._y = (ae - re) * Ae, Qe._z = (Re - Me) * Ae, Qe._isDirty = !0) : le > ne && le > Ke ? (Ae = 2 * Math.sqrt(1 + le - ne - Ke), Qe._w = (oe - Ye) / Ae, Qe._x = .25 * Ae, Qe._y = (Me + Re) / Ae, Qe._z = (ae + re) / Ae, Qe._isDirty = !0) : ne > Ke ? (Ae = 2 * Math.sqrt(1 + ne - le - Ke), Qe._w = (ae - re) / Ae, Qe._x = (Me + Re) / Ae, Qe._y = .25 * Ae, Qe._z = (Ye + oe) / Ae, Qe._isDirty = !0) : (Ae = 2 * Math.sqrt(1 + Ke - le - ne), Qe._w = (Re - Me) / Ae, Qe._x = (ae + re) / Ae, Qe._y = (Ye + oe) / Ae, Qe._z = .25 * Ae, Qe._isDirty = !0), Qe
      }
      static Dot(ee, Qe) {
        return ee._x * Qe._x + ee._y * Qe._y + ee._z * Qe._z + ee._w * Qe._w
      }
      static AreClose(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const le = we.Dot(ee, Qe);
        return 1 - le * le <= je
      }
      static SmoothToRef(ee, Qe, je, le, Me) {
        let ae = 0 === le ? 1 : je / le;
        return ae = (0, ne.Clamp)(ae, 0, 1), we.SlerpToRef(ee, Qe, ae, Me), Me
      }
      static Zero() {
        return new we(0, 0, 0, 0)
      }
      static Inverse(ee) {
        return new we(-ee._x, -ee._y, -ee._z, ee._w)
      }
      static InverseToRef(ee, Qe) {
        return Qe.set(-ee._x, -ee._y, -ee._z, ee._w), Qe
      }
      static Identity() {
        return new we(0, 0, 0, 1)
      }
      static IsIdentity(ee) {
        return ee && 0 === ee._x && 0 === ee._y && 0 === ee._z && 1 === ee._w
      }
      static RotationAxis(ee, Qe) {
        return we.RotationAxisToRef(ee, Qe, new we)
      }
      static RotationAxisToRef(ee, Qe, je) {
        je._w = Math.cos(Qe / 2);
        const le = Math.sin(Qe / 2) / ee.length();
        return je._x = ee._x * le, je._y = ee._y * le, je._z = ee._z * le, je._isDirty = !0, je
      }
      static FromArray(ee, Qe) {
        return Qe || (Qe = 0), new we(ee[Qe], ee[Qe + 1], ee[Qe + 2], ee[Qe + 3])
      }
      static FromArrayToRef(ee, Qe, je) {
        return je._x = ee[Qe], je._y = ee[Qe + 1], je._z = ee[Qe + 2], je._w = ee[Qe + 3], je._isDirty = !0, je
      }
      static FromFloatsToRef(ee, Qe, je, le, Me) {
        return Me.fle(ee, Qe, je, le), Me
      }
      static FromEulerAngles(ee, Qe, je) {
        const le = new we;
        return we.RotationYawPitchRollToRef(Qe, ee, je, le), le
      }
      static FromEulerAnglesToRef(ee, Qe, je, le) {
        return we.RotationYawPitchRollToRef(Qe, ee, je, le), le
      }
      static FromEulerVector(ee) {
        const Qe = new we;
        return we.RotationYawPitchRollToRef(ee._y, ee._x, ee._z, Qe), Qe
      }
      static FromEulerVectorToRef(ee, Qe) {
        return we.RotationYawPitchRollToRef(ee._y, ee._x, ee._z, Qe), Qe
      }
      static FromUnitVectorsToRef(ee, Qe, je) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : le.c;
        const ae = ie.Dot(ee, Qe) + 1;
        return ae < Me ? Math.abs(ee.x) > Math.abs(ee.z) ? je.set(-ee.y, ee.x, 0, 0) : je.set(0, -ee.z, ee.y, 0) : (ie.CrossToRef(ee, Qe, Pe.Qf[0]), je.set(Pe.Qf[0].x, Pe.Qf[0].y, Pe.Qf[0].z, ae)), je.normalize()
      }
      static RotationYawPitchRoll(ee, Qe, je) {
        const le = new we;
        return we.RotationYawPitchRollToRef(ee, Qe, je, le), le
      }
      static RotationYawPitchRollToRef(ee, Qe, je, le) {
        const Me = .5 * je,
          ae = .5 * Qe,
          Re = .5 * ee,
          ne = Math.sin(Me),
          Ye = Math.cos(Me),
          re = Math.sin(ae),
          oe = Math.cos(ae),
          Ke = Math.sin(Re),
          ie = Math.cos(Re);
        return le._x = ie * re * Ye + Ke * oe * ne, le._y = Ke * oe * Ye - ie * re * ne, le._z = ie * oe * ne - Ke * re * Ye, le._w = ie * oe * Ye + Ke * re * ne, le._isDirty = !0, le
      }
      static RotationAlphaBetaGamma(ee, Qe, je) {
        const le = new we;
        return we.RotationAlphaBetaGammaToRef(ee, Qe, je, le), le
      }
      static RotationAlphaBetaGammaToRef(ee, Qe, je, le) {
        const Me = .5 * (je + ee),
          ae = .5 * (je - ee),
          Re = .5 * Qe;
        return le._x = Math.cos(ae) * Math.sin(Re), le._y = Math.sin(ae) * Math.sin(Re), le._z = Math.sin(Me) * Math.cos(Re), le._w = Math.cos(Me) * Math.cos(Re), le._isDirty = !0, le
      }
      static RotationQuaternionFromAxis(ee, Qe, je) {
        const le = new we(0, 0, 0, 0);
        return we.RotationQuaternionFromAxisToRef(ee, Qe, je, le), le
      }
      static RotationQuaternionFromAxisToRef(ee, Qe, je, le) {
        const Me = Ne.Matrix[0];
        return ee = ee.normalizeToRef(Ne.Qf[0]), Qe = Qe.normalizeToRef(Ne.Qf[1]), je = je.normalizeToRef(Ne.Qf[2]), fe.FromXYZAxesToRef(ee, Qe, je, Me), we.FromRotationMatrixToRef(Me, le), le
      }
      static FromLookDirectionLH(ee, Qe) {
        const je = new we;
        return we.FromLookDirectionLHToRef(ee, Qe, je), je
      }
      static FromLookDirectionLHToRef(ee, Qe, je) {
        const le = Ne.Matrix[0];
        return fe.LookDirectionLHToRef(ee, Qe, le), we.FromRotationMatrixToRef(le, je), je
      }
      static FromLookDirectionRH(ee, Qe) {
        const je = new we;
        return we.FromLookDirectionRHToRef(ee, Qe, je), je
      }
      static FromLookDirectionRHToRef(ee, Qe, je) {
        const le = Ne.Matrix[0];
        return fe.LookDirectionRHToRef(ee, Qe, le), we.FromRotationMatrixToRef(le, je)
      }
      static Slerp(ee, Qe, je) {
        const le = we.Identity();
        return we.SlerpToRef(ee, Qe, je, le), le
      }
      static SlerpToRef(ee, Qe, je, le) {
        let Me, ae, Re = ee._x * Qe._x + ee._y * Qe._y + ee._z * Qe._z + ee._w * Qe._w,
          ne = !1;
        if (Re < 0 && (ne = !0, Re = -Re), Re > .999999) ae = 1 - je, Me = ne ? -je : je;
        else {
          const ee = Math.acos(Re),
            Qe = 1 / Math.sin(ee);
          ae = Math.sin((1 - je) * ee) * Qe, Me = ne ? -Math.sin(je * ee) * Qe : Math.sin(je * ee) * Qe
        }
        return le._x = ae * ee._x + Me * Qe._x, le._y = ae * ee._y + Me * Qe._y, le._z = ae * ee._z + Me * Qe._z, le._w = ae * ee._w + Me * Qe._w, le._isDirty = !0, le
      }
      static Hermite(ee, Qe, je, le, Me) {
        const ae = Me * Me,
          Re = Me * ae,
          ne = 2 * Re - 3 * ae + 1,
          Ye = -2 * Re + 3 * ae,
          re = Re - 2 * ae + Me,
          oe = Re - ae,
          Ke = ee._x * ne + je._x * Ye + Qe._x * re + le._x * oe,
          ie = ee._y * ne + je._y * Ye + Qe._y * re + le._y * oe,
          Ae = ee._z * ne + je._z * Ye + Qe._z * re + le._z * oe,
          fe = ee._w * ne + je._w * Ye + Qe._w * re + le._w * oe;
        return new we(Ke, ie, Ae, fe)
      }
      static Hermite1stDerivative(ee, Qe, je, le, Me) {
        const ae = new we;
        return this.Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae), ae
      }
      static Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae) {
        const Re = Me * Me;
        return ae._x = 6 * (Re - Me) * ee._x + (3 * Re - 4 * Me + 1) * Qe._x + 6 * (-Re + Me) * je._x + (3 * Re - 2 * Me) * le._x, ae._y = 6 * (Re - Me) * ee._y + (3 * Re - 4 * Me + 1) * Qe._y + 6 * (-Re + Me) * je._y + (3 * Re - 2 * Me) * le._y, ae._z = 6 * (Re - Me) * ee._z + (3 * Re - 4 * Me + 1) * Qe._z + 6 * (-Re + Me) * je._z + (3 * Re - 2 * Me) * le._z, ae._w = 6 * (Re - Me) * ee._w + (3 * Re - 4 * Me + 1) * Qe._w + 6 * (-Re + Me) * je._w + (3 * Re - 2 * Me) * le._w, ae._isDirty = !0, ae
      }
      static Normalize(ee) {
        const Qe = we.Zero();
        return we.NormalizeToRef(ee, Qe), Qe
      }
      static NormalizeToRef(ee, Qe) {
        return ee.normalizeToRef(Qe), Qe
      }
      static Clamp(ee, Qe, je) {
        const le = new we;
        return we.ClampToRef(ee, Qe, je, le), le
      }
      static ClampToRef(ee, Qe, je, le) {
        return le.fle((0, ne.Clamp)(ee.x, Qe.x, je.x), (0, ne.Clamp)(ee.y, Qe.y, je.y), (0, ne.Clamp)(ee.z, Qe.z, je.z), (0, ne.Clamp)(ee.w, Qe.w, je.w))
      }
      static Random() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new we((0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe))
      }
      static RandomToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).fle((0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe), (0, ne.RandomRange)(ee, Qe))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(ee, Qe) {
        return Math.sqrt(we.DistanceSquared(ee, Qe))
      }
      static DistanceSquared(ee, Qe) {
        const je = ee.x - Qe.x,
          le = ee.y - Qe.y,
          Me = ee.z - Qe.z,
          ae = ee.w - Qe.w;
        return je * je + le * le + Me * Me + ae * ae
      }
      static Center(ee, Qe) {
        return we.CenterToRef(ee, Qe, we.Zero())
      }
      static CenterToRef(ee, Qe, je) {
        return je.fle((ee.x + Qe.x) / 2, (ee.y + Qe.y) / 2, (ee.z + Qe.z) / 2, (ee.w + Qe.w) / 2)
      }
    }
    we._V8PerformanceHack = new we(.5, .5, .5, .5);
    class fe {
      static get Use64Bits() {
        return ae.e.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = Ye.l._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = ee, this._isIdentity3x2 = ee || je, this._isIdentityDirty = !this._isIdentity && Qe, this._isIdentity3x2Dirty = !this._isIdentity3x2 && le
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, ae.e.MatrixTrackPrecisionChange && ae.e.MatrixTrackedMatrices.push(this), this._m = new ae.e.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const ee = this._m;
          this._isIdentity = 1 === ee[0] && 0 === ee[1] && 0 === ee[2] && 0 === ee[3] && 0 === ee[4] && 1 === ee[5] && 0 === ee[6] && 0 === ee[7] && 0 === ee[8] && 0 === ee[9] && 1 === ee[10] && 0 === ee[11] && 0 === ee[12] && 0 === ee[13] && 0 === ee[14] && 1 === ee[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const ee = this._m,
          Qe = ee[0],
          je = ee[1],
          le = ee[2],
          Me = ee[3],
          ae = ee[4],
          Re = ee[5],
          ne = ee[6],
          Ye = ee[7],
          re = ee[8],
          oe = ee[9],
          Ke = ee[10],
          ie = ee[11],
          Ae = ee[12],
          we = ee[13],
          fe = ee[14],
          Ne = ee[15],
          Pe = Ke * Ne - fe * ie,
          me = oe * Ne - we * ie,
          pe = oe * fe - we * Ke,
          ce = re * Ne - Ae * ie,
          ve = re * fe - Ke * Ae,
          Se = re * we - Ae * oe;
        return Qe * +(Re * Pe - ne * me + Ye * pe) + je * -(ae * Pe - ne * ce + Ye * ve) + le * +(ae * me - Re * ce + Ye * Se) + Me * -(ae * pe - Re * ve + ne * Se)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!ee) return this._m;
        const je = this._m;
        for (let le = 0; le < 16; le++) ee[Qe + le] = je[le];
        return this
      }
      XRe() {
        return this._m
      }
      wK(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return fe.FromArrayToRef(ee, Qe, this)
      }
      fle() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return fe.FromArrayToRef(Qe, 0, this)
      }
      set() {
        const ee = this._m;
        for (let Qe = 0; Qe < 16; Qe++) ee[Qe] = Qe < 0 || arguments.length <= Qe ? void 0 : arguments[Qe];
        return this.markAsUpdated(), this
      }
      yje(ee) {
        const Qe = this._m;
        for (let je = 0; je < 16; je++) Qe[je] = ee;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return fe.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(ee) {
        const Qe = new fe;
        return this.addToRef(ee, Qe), Qe
      }
      addToRef(ee, Qe) {
        const je = this._m,
          le = Qe._m,
          Me = ee.m;
        for (let ae = 0; ae < 16; ae++) le[ae] = je[ae] + Me[ae];
        return Qe.markAsUpdated(), Qe
      }
      addToSelf(ee) {
        const Qe = this._m,
          je = ee.m;
        return Qe[0] += je[0], Qe[1] += je[1], Qe[2] += je[2], Qe[3] += je[3], Qe[4] += je[4], Qe[5] += je[5], Qe[6] += je[6], Qe[7] += je[7], Qe[8] += je[8], Qe[9] += je[9], Qe[10] += je[10], Qe[11] += je[11], Qe[12] += je[12], Qe[13] += je[13], Qe[14] += je[14], Qe[15] += je[15], this.markAsUpdated(), this
      }
      addInPlace(ee) {
        const Qe = this._m,
          je = ee.m;
        for (let le = 0; le < 16; le++) Qe[le] += je[le];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const ee = this._m;
        for (let Qe = 0; Qe < 16; Qe++) ee[Qe] += Qe < 0 || arguments.length <= Qe ? void 0 : arguments[Qe];
        return this.markAsUpdated(), this
      }
      subtract(ee) {
        const Qe = this._m,
          je = ee.m;
        for (let le = 0; le < 16; le++) Qe[le] -= je[le];
        return this.markAsUpdated(), this
      }
      subtractToRef(ee, Qe) {
        const je = this._m,
          le = ee.m,
          Me = Qe._m;
        for (let ae = 0; ae < 16; ae++) Me[ae] = je[ae] - le[ae];
        return Qe.markAsUpdated(), Qe
      }
      Zre(ee) {
        const Qe = this._m,
          je = ee.m;
        for (let le = 0; le < 16; le++) Qe[le] -= je[le];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return this.subtractFromFloatsToRef(...Qe, new fe)
      }
      subtractFromFloatsToRef() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        const le = Qe.pop(),
          Me = this._m,
          ae = le._m,
          Re = Qe;
        for (let ne = 0; ne < 16; ne++) ae[ne] = Me[ne] - Re[ne];
        return le.markAsUpdated(), le
      }
      invertToRef(ee) {
        return !0 === this._isIdentity ? (fe.IdentityToRef(ee), ee) : ((0, Ye.h)(this, ee.XRe()) ? ee.markAsUpdated() : ee.fC(this), ee)
      }
      addAtIndex(ee, Qe) {
        return this._m[ee] += Qe, this.markAsUpdated(), this
      }
      multiplyAtIndex(ee, Qe) {
        return this._m[ee] *= Qe, this.markAsUpdated(), this
      }
      setTranslationFromFloats(ee, Qe, je) {
        return this._m[12] = ee, this._m[13] = Qe, this._m[14] = je, this.markAsUpdated(), this
      }
      addTranslationFromFloats(ee, Qe, je) {
        return this._m[12] += ee, this._m[13] += Qe, this._m[14] += je, this.markAsUpdated(), this
      }
      setTranslation(ee) {
        return this.setTranslationFromFloats(ee._x, ee._y, ee._z)
      }
      getTranslation() {
        return new ie(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(ee) {
        return ee.x = this._m[12], ee.y = this._m[13], ee.z = this._m[14], ee
      }
      removeRotationAndScaling() {
        const ee = this.m;
        return fe.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ee[12], ee[13], ee[14], ee[15], this), this._updateIdentityStatus(0 === ee[12] && 0 === ee[13] && 0 === ee[14] && 1 === ee[15]), this
      }
      fC(ee) {
        ee.copyToArray(this._m);
        const Qe = ee;
        return this.updateFlag = Qe.updateFlag, this._updateIdentityStatus(Qe._isIdentity, Qe._isIdentityDirty, Qe._isIdentity3x2, Qe._isIdentity3x2Dirty), this
      }
      copyToArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, Ye.e)(this, ee, Qe), this
      }
      multiply(ee) {
        const Qe = new fe;
        return this.multiplyToRef(ee, Qe), Qe
      }
      multiplyInPlace(ee) {
        const Qe = this._m,
          je = ee.m;
        for (let le = 0; le < 16; le++) Qe[le] *= je[le];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const ee = this._m;
        for (let Qe = 0; Qe < 16; Qe++) ee[Qe] *= Qe < 0 || arguments.length <= Qe ? void 0 : arguments[Qe];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        const le = Qe.pop(),
          Me = this._m,
          ae = le._m,
          Re = Qe;
        for (let ne = 0; ne < 16; ne++) ae[ne] = Me[ne] * Re[ne];
        return le.markAsUpdated(), le
      }
      multiplyToRef(ee, Qe) {
        return this._isIdentity ? (Qe.fC(ee), Qe) : ee._isIdentity ? (Qe.fC(this), Qe) : (this.multiplyToArray(ee, Qe._m, 0), Qe.markAsUpdated(), Qe)
      }
      multiplyToArray(ee, Qe, je) {
        return (0, Ye.p)(this, ee, Qe, je), this
      }
      divide(ee) {
        return this.divideToRef(ee, new fe)
      }
      divideToRef(ee, Qe) {
        const je = this._m,
          le = ee.m,
          Me = Qe._m;
        for (let ae = 0; ae < 16; ae++) Me[ae] = je[ae] / le[ae];
        return Qe.markAsUpdated(), Qe
      }
      divideInPlace(ee) {
        const Qe = this._m,
          je = ee.m;
        for (let le = 0; le < 16; le++) Qe[le] /= je[le];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(ee) {
        const Qe = this._m,
          je = ee.m;
        for (let le = 0; le < 16; le++) Qe[le] = Math.min(Qe[le], je[le]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const ee = this._m;
        for (let Qe = 0; Qe < 16; Qe++) ee[Qe] = Math.min(ee[Qe], Qe < 0 || arguments.length <= Qe ? void 0 : arguments[Qe]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(ee) {
        const Qe = this._m,
          je = ee.m;
        for (let le = 0; le < 16; le++) Qe[le] = Math.max(Qe[le], je[le]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const ee = this._m;
        for (let Qe = 0; Qe < 16; Qe++) ee[Qe] = Math.max(ee[Qe], Qe < 0 || arguments.length <= Qe ? void 0 : arguments[Qe]);
        return this.markAsUpdated(), this
      }
      ci() {
        return this.negateToRef(new fe)
      }
      negateInPlace() {
        const ee = this._m;
        for (let Qe = 0; Qe < 16; Qe++) ee[Qe] = -ee[Qe];
        return this.markAsUpdated(), this
      }
      negateToRef(ee) {
        const Qe = this._m,
          je = ee._m;
        for (let le = 0; le < 16; le++) je[le] = -Qe[le];
        return ee.markAsUpdated(), ee
      }
      equals(ee) {
        const Qe = ee;
        if (!Qe) return !1;
        if ((this._isIdentity || Qe._isIdentity) && !this._isIdentityDirty && !Qe._isIdentityDirty) return this._isIdentity && Qe._isIdentity;
        const je = this.m,
          le = Qe.m;
        return je[0] === le[0] && je[1] === le[1] && je[2] === le[2] && je[3] === le[3] && je[4] === le[4] && je[5] === le[5] && je[6] === le[6] && je[7] === le[7] && je[8] === le[8] && je[9] === le[9] && je[10] === le[10] && je[11] === le[11] && je[12] === le[12] && je[13] === le[13] && je[14] === le[14] && je[15] === le[15]
      }
      equalsWithEpsilon(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = this._m,
          le = ee.m;
        for (let Me = 0; Me < 16; Me++)
          if (!(0, ne.WithinEpsilon)(je[Me], le[Me], Qe)) return !1;
        return !0
      }
      qoe() {
        const ee = this._m;
        for (let Qe = 0; Qe < 16; Qe++)
          if (ee[Qe] != (Qe < 0 || arguments.length <= Qe ? void 0 : arguments[Qe])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new fe)
      }
      floorToRef(ee) {
        const Qe = this._m,
          je = ee._m;
        for (let le = 0; le < 16; le++) je[le] = Math.floor(Qe[le]);
        return ee.markAsUpdated(), ee
      }
      fract() {
        return this.fractToRef(new fe)
      }
      fractToRef(ee) {
        const Qe = this._m,
          je = ee._m;
        for (let le = 0; le < 16; le++) je[le] = Qe[le] - Math.floor(Qe[le]);
        return ee.markAsUpdated(), ee
      }
      clone() {
        const ee = new fe;
        return ee.fC(this), ee
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let ee = oe(this._m[0]);
        for (let Qe = 1; Qe < 16; Qe++) ee = 397 * ee ^ oe(this._m[Qe]);
        return ee
      }
      decomposeToTransformNode(ee) {
        return ee.rotationQuaternion = ee.rotationQuaternion || new we, this.decompose(ee.JK, ee.rotationQuaternion, ee.position)
      }
      decompose(ee, Qe, je, le) {
        let Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return je && je.yje(0), ee && ee.yje(1), Qe && Qe.fle(0, 0, 0, 1), !0;
        const ae = this._m;
        if (je && je.fle(ae[12], ae[13], ae[14]), (ee = ee || Ne.Qf[0]).x = Math.sqrt(ae[0] * ae[0] + ae[1] * ae[1] + ae[2] * ae[2]), ee.y = Math.sqrt(ae[4] * ae[4] + ae[5] * ae[5] + ae[6] * ae[6]), ee.z = Math.sqrt(ae[8] * ae[8] + ae[9] * ae[9] + ae[10] * ae[10]), le) {
          const Qe = (Me ? le.absoluteScaling.x : le.JK.x) < 0 ? -1 : 1,
            je = (Me ? le.absoluteScaling.y : le.JK.y) < 0 ? -1 : 1,
            ae = (Me ? le.absoluteScaling.z : le.JK.z) < 0 ? -1 : 1;
          ee.x *= Qe, ee.y *= je, ee.z *= ae
        } else this.determinant() <= 0 && (ee.y *= -1);
        if (0 === ee._x || 0 === ee._y || 0 === ee._z) return Qe && Qe.fle(0, 0, 0, 1), !1;
        if (Qe) {
          const je = 1 / ee._x,
            le = 1 / ee._y,
            Me = 1 / ee._z;
          fe.FromValuesToRef(ae[0] * je, ae[1] * je, ae[2] * je, 0, ae[4] * le, ae[5] * le, ae[6] * le, 0, ae[8] * Me, ae[9] * Me, ae[10] * Me, 0, 0, 0, 0, 1, Ne.Matrix[0]), we.FromRotationMatrixToRef(Ne.Matrix[0], Qe)
        }
        return !0
      }
      getRow(ee) {
        if (ee < 0 || ee > 3) return null;
        const Qe = 4 * ee;
        return new Ae(this._m[Qe + 0], this._m[Qe + 1], this._m[Qe + 2], this._m[Qe + 3])
      }
      getRowToRef(ee, Qe) {
        if (ee >= 0 && ee <= 3) {
          const je = 4 * ee;
          Qe.x = this._m[je + 0], Qe.y = this._m[je + 1], Qe.z = this._m[je + 2], Qe.w = this._m[je + 3]
        }
        return Qe
      }
      setRow(ee, Qe) {
        return this.setRowFromFloats(ee, Qe.x, Qe.y, Qe.z, Qe.w)
      }
      transpose() {
        const ee = new fe;
        return fe.TransposeToRef(this, ee), ee
      }
      transposeToRef(ee) {
        return fe.TransposeToRef(this, ee), ee
      }
      setRowFromFloats(ee, Qe, je, le, Me) {
        if (ee < 0 || ee > 3) return this;
        const ae = 4 * ee;
        return this._m[ae + 0] = Qe, this._m[ae + 1] = je, this._m[ae + 2] = le, this._m[ae + 3] = Me, this.markAsUpdated(), this
      }
      scale(ee) {
        const Qe = new fe;
        return this.scaleToRef(ee, Qe), Qe
      }
      scaleToRef(ee, Qe) {
        for (let je = 0; je < 16; je++) Qe._m[je] = this._m[je] * ee;
        return Qe.markAsUpdated(), Qe
      }
      scaleAndAddToRef(ee, Qe) {
        for (let je = 0; je < 16; je++) Qe._m[je] += this._m[je] * ee;
        return Qe.markAsUpdated(), Qe
      }
      scaleInPlace(ee) {
        const Qe = this._m;
        for (let je = 0; je < 16; je++) Qe[je] *= ee;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(ee) {
        const Qe = Ne.Matrix[0];
        this.invertToRef(Qe), Qe.transposeToRef(ee);
        const je = ee._m;
        return fe.FromValuesToRef(je[0], je[1], je[2], 0, je[4], je[5], je[6], 0, je[8], je[9], je[10], 0, 0, 0, 0, 1, ee), ee
      }
      getRotationMatrix() {
        const ee = new fe;
        return this.getRotationMatrixToRef(ee), ee
      }
      getRotationMatrixToRef(ee) {
        const Qe = Ne.Qf[0];
        if (!this.decompose(Qe)) return fe.IdentityToRef(ee), ee;
        const je = this._m,
          le = 1 / Qe._x,
          Me = 1 / Qe._y,
          ae = 1 / Qe._z;
        return fe.FromValuesToRef(je[0] * le, je[1] * le, je[2] * le, 0, je[4] * Me, je[5] * Me, je[6] * Me, 0, je[8] * ae, je[9] * ae, je[10] * ae, 0, 0, 0, 0, 1, ee), ee
      }
      toggleModelMatrixHandInPlace() {
        const ee = this._m;
        return ee[2] *= -1, ee[6] *= -1, ee[8] *= -1, ee[9] *= -1, ee[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const ee = this._m;
        return ee[8] *= -1, ee[9] *= -1, ee[10] *= -1, ee[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(me, this), this
      }
      static FromArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = new fe;
        return fe.FromArrayToRef(ee, Qe, je), je
      }
      static FromArrayToRef(ee, Qe, je) {
        for (let le = 0; le < 16; le++) je._m[le] = ee[le + Qe];
        return je.markAsUpdated(), je
      }
      static FromFloat32ArrayToRefScaled(ee, Qe, je, le) {
        return le._m[0] = ee[0 + Qe] * je, le._m[1] = ee[1 + Qe] * je, le._m[2] = ee[2 + Qe] * je, le._m[3] = ee[3 + Qe] * je, le._m[4] = ee[4 + Qe] * je, le._m[5] = ee[5 + Qe] * je, le._m[6] = ee[6 + Qe] * je, le._m[7] = ee[7 + Qe] * je, le._m[8] = ee[8 + Qe] * je, le._m[9] = ee[9 + Qe] * je, le._m[10] = ee[10 + Qe] * je, le._m[11] = ee[11 + Qe] * je, le._m[12] = ee[12 + Qe] * je, le._m[13] = ee[13 + Qe] * je, le._m[14] = ee[14 + Qe] * je, le._m[15] = ee[15 + Qe] * je, le.markAsUpdated(), le
      }
      static get IdentityReadOnly() {
        return fe._IdentityReadOnly
      }
      static FromValuesToRef(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne) {
        const Pe = Ne._m;
        Pe[0] = ee, Pe[1] = Qe, Pe[2] = je, Pe[3] = le, Pe[4] = Me, Pe[5] = ae, Pe[6] = Re, Pe[7] = ne, Pe[8] = Ye, Pe[9] = re, Pe[10] = oe, Pe[11] = Ke, Pe[12] = ie, Pe[13] = Ae, Pe[14] = we, Pe[15] = fe, Ne.markAsUpdated()
      }
      static FromValues(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, Ne) {
        const Pe = new fe,
          me = Pe._m;
        return me[0] = ee, me[1] = Qe, me[2] = je, me[3] = le, me[4] = Me, me[5] = ae, me[6] = Re, me[7] = ne, me[8] = Ye, me[9] = re, me[10] = oe, me[11] = Ke, me[12] = ie, me[13] = Ae, me[14] = we, me[15] = Ne, Pe.markAsUpdated(), Pe
      }
      static Compose(ee, Qe, je) {
        const le = new fe;
        return fe.ComposeToRef(ee, Qe, je, le), le
      }
      static ComposeToRef(ee, Qe, je, le) {
        const Me = le._m,
          ae = Qe._x,
          Re = Qe._y,
          ne = Qe._z,
          Ye = Qe._w,
          re = ae + ae,
          oe = Re + Re,
          Ke = ne + ne,
          ie = ae * re,
          Ae = ae * oe,
          we = ae * Ke,
          fe = Re * oe,
          Ne = Re * Ke,
          Pe = ne * Ke,
          me = Ye * re,
          pe = Ye * oe,
          ce = Ye * Ke,
          ve = ee._x,
          Se = ee._y,
          he = ee._z;
        return Me[0] = (1 - (fe + Pe)) * ve, Me[1] = (Ae + ce) * ve, Me[2] = (we - pe) * ve, Me[3] = 0, Me[4] = (Ae - ce) * Se, Me[5] = (1 - (ie + Pe)) * Se, Me[6] = (Ne + me) * Se, Me[7] = 0, Me[8] = (we + pe) * he, Me[9] = (Ne - me) * he, Me[10] = (1 - (ie + fe)) * he, Me[11] = 0, Me[12] = je._x, Me[13] = je._y, Me[14] = je._z, Me[15] = 1, le.markAsUpdated(), le
      }
      static Identity() {
        const ee = fe.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return ee._updateIdentityStatus(!0), ee
      }
      static IdentityToRef(ee) {
        return fe.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ee), ee._updateIdentityStatus(!0), ee
      }
      static Zero() {
        const ee = fe.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return ee._updateIdentityStatus(!1), ee
      }
      static RotationX(ee) {
        const Qe = new fe;
        return fe.RotationXToRef(ee, Qe), Qe
      }
      static Invert(ee) {
        const Qe = new fe;
        return ee.invertToRef(Qe), Qe
      }
      static RotationXToRef(ee, Qe) {
        const je = Math.sin(ee),
          le = Math.cos(ee);
        return fe.FromValuesToRef(1, 0, 0, 0, 0, le, je, 0, 0, -je, le, 0, 0, 0, 0, 1, Qe), Qe._updateIdentityStatus(1 === le && 0 === je), Qe
      }
      static RotationY(ee) {
        const Qe = new fe;
        return fe.RotationYToRef(ee, Qe), Qe
      }
      static RotationYToRef(ee, Qe) {
        const je = Math.sin(ee),
          le = Math.cos(ee);
        return fe.FromValuesToRef(le, 0, -je, 0, 0, 1, 0, 0, je, 0, le, 0, 0, 0, 0, 1, Qe), Qe._updateIdentityStatus(1 === le && 0 === je), Qe
      }
      static RotationZ(ee) {
        const Qe = new fe;
        return fe.RotationZToRef(ee, Qe), Qe
      }
      static RotationZToRef(ee, Qe) {
        const je = Math.sin(ee),
          le = Math.cos(ee);
        return fe.FromValuesToRef(le, je, 0, 0, -je, le, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Qe), Qe._updateIdentityStatus(1 === le && 0 === je), Qe
      }
      static RotationAxis(ee, Qe) {
        const je = new fe;
        return fe.RotationAxisToRef(ee, Qe, je), je
      }
      static RotationAxisToRef(ee, Qe, je) {
        const le = Math.sin(-Qe),
          Me = Math.cos(-Qe),
          ae = 1 - Me;
        ee = ee.normalizeToRef(Ne.Qf[0]);
        const Re = je._m;
        return Re[0] = ee._x * ee._x * ae + Me, Re[1] = ee._x * ee._y * ae - ee._z * le, Re[2] = ee._x * ee._z * ae + ee._y * le, Re[3] = 0, Re[4] = ee._y * ee._x * ae + ee._z * le, Re[5] = ee._y * ee._y * ae + Me, Re[6] = ee._y * ee._z * ae - ee._x * le, Re[7] = 0, Re[8] = ee._z * ee._x * ae - ee._y * le, Re[9] = ee._z * ee._y * ae + ee._x * le, Re[10] = ee._z * ee._z * ae + Me, Re[11] = 0, Re[12] = 0, Re[13] = 0, Re[14] = 0, Re[15] = 1, je.markAsUpdated(), je
      }
      static RotationAlignToRef(ee, Qe, je) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ae = ie.Dot(Qe, ee),
          Re = je._m;
        if (ae < -1 + le.c) Re[0] = -1, Re[1] = 0, Re[2] = 0, Re[3] = 0, Re[4] = 0, Re[5] = Me ? 1 : -1, Re[6] = 0, Re[7] = 0, Re[8] = 0, Re[9] = 0, Re[10] = Me ? -1 : 1, Re[11] = 0;
        else {
          const je = ie.Cross(Qe, ee),
            le = 1 / (1 + ae);
          Re[0] = je._x * je._x * le + ae, Re[1] = je._y * je._x * le - je._z, Re[2] = je._z * je._x * le + je._y, Re[3] = 0, Re[4] = je._x * je._y * le + je._z, Re[5] = je._y * je._y * le + ae, Re[6] = je._z * je._y * le - je._x, Re[7] = 0, Re[8] = je._x * je._z * le - je._y, Re[9] = je._y * je._z * le + je._x, Re[10] = je._z * je._z * le + ae, Re[11] = 0
        }
        return Re[12] = 0, Re[13] = 0, Re[14] = 0, Re[15] = 1, je.markAsUpdated(), je
      }
      static RotationYawPitchRoll(ee, Qe, je) {
        const le = new fe;
        return fe.RotationYawPitchRollToRef(ee, Qe, je, le), le
      }
      static RotationYawPitchRollToRef(ee, Qe, je, le) {
        return we.RotationYawPitchRollToRef(ee, Qe, je, Ne.Quaternion[0]), Ne.Quaternion[0].toRotationMatrix(le), le
      }
      static Scaling(ee, Qe, je) {
        const le = new fe;
        return fe.ScalingToRef(ee, Qe, je, le), le
      }
      static ScalingToRef(ee, Qe, je, le) {
        return fe.FromValuesToRef(ee, 0, 0, 0, 0, Qe, 0, 0, 0, 0, je, 0, 0, 0, 0, 1, le), le._updateIdentityStatus(1 === ee && 1 === Qe && 1 === je), le
      }
      static Translation(ee, Qe, je) {
        const le = new fe;
        return fe.TranslationToRef(ee, Qe, je, le), le
      }
      static TranslationToRef(ee, Qe, je, le) {
        return fe.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ee, Qe, je, 1, le), le._updateIdentityStatus(0 === ee && 0 === Qe && 0 === je), le
      }
      static Lerp(ee, Qe, je) {
        const le = new fe;
        return fe.LerpToRef(ee, Qe, je, le), le
      }
      static LerpToRef(ee, Qe, je, le) {
        const Me = le._m,
          ae = ee.m,
          Re = Qe.m;
        for (let ne = 0; ne < 16; ne++) Me[ne] = ae[ne] * (1 - je) + Re[ne] * je;
        return le.markAsUpdated(), le
      }
      static DecomposeLerp(ee, Qe, je) {
        const le = new fe;
        return fe.DecomposeLerpToRef(ee, Qe, je, le), le
      }
      static DecomposeLerpToRef(ee, Qe, je, le) {
        const Me = Ne.Qf[0],
          ae = Ne.Quaternion[0],
          Re = Ne.Qf[1];
        ee.decompose(Me, ae, Re);
        const ne = Ne.Qf[2],
          Ye = Ne.Quaternion[1],
          re = Ne.Qf[3];
        Qe.decompose(ne, Ye, re);
        const oe = Ne.Qf[4];
        ie.LerpToRef(Me, ne, je, oe);
        const Ke = Ne.Quaternion[2];
        we.SlerpToRef(ae, Ye, je, Ke);
        const Ae = Ne.Qf[5];
        return ie.LerpToRef(Re, re, je, Ae), fe.ComposeToRef(oe, Ke, Ae, le), le
      }
      static LookAtLH(ee, Qe, je) {
        const le = new fe;
        return fe.LookAtLHToRef(ee, Qe, je, le), le
      }
      static LookAtLHToRef(ee, Qe, je, le) {
        const Me = Ne.Qf[0],
          ae = Ne.Qf[1],
          Re = Ne.Qf[2];
        Qe.subtractToRef(ee, Re), Re.normalize(), ie.CrossToRef(je, Re, Me);
        const ne = Me.lengthSquared();
        0 === ne ? Me.x = 1 : Me.normalizeFromLength(Math.sqrt(ne)), ie.CrossToRef(Re, Me, ae), ae.normalize();
        const Ye = -ie.Dot(Me, ee),
          re = -ie.Dot(ae, ee),
          oe = -ie.Dot(Re, ee);
        return fe.FromValuesToRef(Me._x, ae._x, Re._x, 0, Me._y, ae._y, Re._y, 0, Me._z, ae._z, Re._z, 0, Ye, re, oe, 1, le), le
      }
      static LookAtRH(ee, Qe, je) {
        const le = new fe;
        return fe.LookAtRHToRef(ee, Qe, je, le), le
      }
      static LookAtRHToRef(ee, Qe, je, le) {
        const Me = Ne.Qf[0],
          ae = Ne.Qf[1],
          Re = Ne.Qf[2];
        ee.subtractToRef(Qe, Re), Re.normalize(), ie.CrossToRef(je, Re, Me);
        const ne = Me.lengthSquared();
        0 === ne ? Me.x = 1 : Me.normalizeFromLength(Math.sqrt(ne)), ie.CrossToRef(Re, Me, ae), ae.normalize();
        const Ye = -ie.Dot(Me, ee),
          re = -ie.Dot(ae, ee),
          oe = -ie.Dot(Re, ee);
        return fe.FromValuesToRef(Me._x, ae._x, Re._x, 0, Me._y, ae._y, Re._y, 0, Me._z, ae._z, Re._z, 0, Ye, re, oe, 1, le), le
      }
      static LookDirectionLH(ee, Qe) {
        const je = new fe;
        return fe.LookDirectionLHToRef(ee, Qe, je), je
      }
      static LookDirectionLHToRef(ee, Qe, je) {
        const le = Ne.Qf[0];
        le.fC(ee), le.scaleInPlace(-1);
        const Me = Ne.Qf[1];
        return ie.CrossToRef(Qe, le, Me), fe.FromValuesToRef(Me._x, Me._y, Me._z, 0, Qe._x, Qe._y, Qe._z, 0, le._x, le._y, le._z, 0, 0, 0, 0, 1, je), je
      }
      static LookDirectionRH(ee, Qe) {
        const je = new fe;
        return fe.LookDirectionRHToRef(ee, Qe, je), je
      }
      static LookDirectionRHToRef(ee, Qe, je) {
        const le = Ne.Qf[2];
        return ie.CrossToRef(Qe, ee, le), fe.FromValuesToRef(le._x, le._y, le._z, 0, Qe._x, Qe._y, Qe._z, 0, ee._x, ee._y, ee._z, 0, 0, 0, 0, 1, je), je
      }
      static OrthoLH(ee, Qe, je, le, Me) {
        const ae = new fe;
        return fe.OrthoLHToRef(ee, Qe, je, le, ae, Me), ae
      }
      static OrthoLHToRef(ee, Qe, je, le, Me, ae) {
        const Re = 2 / ee,
          ne = 2 / Qe,
          Ye = 2 / (le - je),
          re = -(le + je) / (le - je);
        return fe.FromValuesToRef(Re, 0, 0, 0, 0, ne, 0, 0, 0, 0, Ye, 0, 0, 0, re, 1, Me), ae && Me.multiplyToRef(me, Me), Me._updateIdentityStatus(1 === Re && 1 === ne && 1 === Ye && 0 === re), Me
      }
      static OrthoOffCenterLH(ee, Qe, je, le, Me, ae, Re) {
        const ne = new fe;
        return fe.OrthoOffCenterLHToRef(ee, Qe, je, le, Me, ae, ne, Re), ne
      }
      static OrthoOffCenterLHToRef(ee, Qe, je, le, Me, ae, Re, ne) {
        const Ye = 2 / (Qe - ee),
          re = 2 / (le - je),
          oe = 2 / (ae - Me),
          Ke = -(ae + Me) / (ae - Me),
          ie = (ee + Qe) / (ee - Qe),
          Ae = (le + je) / (je - le);
        return fe.FromValuesToRef(Ye, 0, 0, 0, 0, re, 0, 0, 0, 0, oe, 0, ie, Ae, Ke, 1, Re), ne && Re.multiplyToRef(me, Re), Re.markAsUpdated(), Re
      }
      static ObliqueOffCenterLHToRef(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
        const Ke = -Re * Math.cos(ne),
          ie = -Re * Math.sin(ne);
        return fe.TranslationToRef(0, 0, -Ye, Ne.Matrix[1]), fe.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Ke, ie, 1, 0, 0, 0, 0, 1, Ne.Matrix[0]), Ne.Matrix[1].multiplyToRef(Ne.Matrix[0], Ne.Matrix[0]), fe.TranslationToRef(0, 0, Ye, Ne.Matrix[1]), Ne.Matrix[0].multiplyToRef(Ne.Matrix[1], Ne.Matrix[0]), fe.OrthoOffCenterLHToRef(ee, Qe, je, le, Me, ae, re, oe), Ne.Matrix[0].multiplyToRef(re, re), re
      }
      static OrthoOffCenterRH(ee, Qe, je, le, Me, ae, Re) {
        const ne = new fe;
        return fe.OrthoOffCenterRHToRef(ee, Qe, je, le, Me, ae, ne, Re), ne
      }
      static OrthoOffCenterRHToRef(ee, Qe, je, le, Me, ae, Re, ne) {
        return fe.OrthoOffCenterLHToRef(ee, Qe, je, le, Me, ae, Re, ne), Re._m[10] *= -1, Re
      }
      static ObliqueOffCenterRHToRef(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
        const Ke = Re * Math.cos(ne),
          ie = Re * Math.sin(ne);
        return fe.TranslationToRef(0, 0, Ye, Ne.Matrix[1]), fe.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Ke, ie, 1, 0, 0, 0, 0, 1, Ne.Matrix[0]), Ne.Matrix[1].multiplyToRef(Ne.Matrix[0], Ne.Matrix[0]), fe.TranslationToRef(0, 0, -Ye, Ne.Matrix[1]), Ne.Matrix[0].multiplyToRef(Ne.Matrix[1], Ne.Matrix[0]), fe.OrthoOffCenterRHToRef(ee, Qe, je, le, Me, ae, re, oe), Ne.Matrix[0].multiplyToRef(re, re), re
      }
      static PerspectiveLH(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Re = new fe,
          ne = 2 * je / ee,
          Ye = 2 * je / Qe,
          re = (le + je) / (le - je),
          oe = -2 * le * je / (le - je),
          Ke = Math.tan(ae);
        return fe.FromValuesToRef(ne, 0, 0, 0, 0, Ye, 0, Ke, 0, 0, re, 1, 0, 0, oe, 0, Re), Me && Re.multiplyToRef(me, Re), Re._updateIdentityStatus(!1), Re
      }
      static PerspectiveFovLH(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const ne = new fe;
        return fe.PerspectiveFovLHToRef(ee, Qe, je, le, ne, !0, Me, ae, Re), ne
      }
      static PerspectiveFovLHToRef(ee, Qe, je, le, Me) {
        let ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Re = arguments.length > 6 ? arguments[6] : void 0,
          ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const re = je,
          oe = le,
          Ke = 1 / Math.tan(.5 * ee),
          ie = ae ? Ke / Qe : Ke,
          Ae = ae ? Ke : Ke * Qe,
          we = Ye && 0 === re ? -1 : 0 !== oe ? (oe + re) / (oe - re) : 1,
          Ne = Ye && 0 === re ? 2 * oe : 0 !== oe ? -2 * oe * re / (oe - re) : -2 * re,
          Pe = Math.tan(ne);
        return fe.FromValuesToRef(ie, 0, 0, 0, 0, Ae, 0, Pe, 0, 0, we, 1, 0, 0, Ne, 0, Me), Re && Me.multiplyToRef(me, Me), Me._updateIdentityStatus(!1), Me
      }
      static PerspectiveFovReverseLHToRef(ee, Qe, je, le, Me) {
        let ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Re = arguments.length > 6 ? arguments[6] : void 0,
          ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Ye = 1 / Math.tan(.5 * ee),
          re = ae ? Ye / Qe : Ye,
          oe = ae ? Ye : Ye * Qe,
          Ke = Math.tan(ne);
        return fe.FromValuesToRef(re, 0, 0, 0, 0, oe, 0, Ke, 0, 0, -je, 1, 0, 0, 1, 0, Me), Re && Me.multiplyToRef(me, Me), Me._updateIdentityStatus(!1), Me
      }
      static PerspectiveFovRH(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const ne = new fe;
        return fe.PerspectiveFovRHToRef(ee, Qe, je, le, ne, !0, Me, ae, Re), ne
      }
      static PerspectiveFovRHToRef(ee, Qe, je, le, Me) {
        let ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Re = arguments.length > 6 ? arguments[6] : void 0,
          ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Ye = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const re = je,
          oe = le,
          Ke = 1 / Math.tan(.5 * ee),
          ie = ae ? Ke / Qe : Ke,
          Ae = ae ? Ke : Ke * Qe,
          we = Ye && 0 === re ? 1 : 0 !== oe ? -(oe + re) / (oe - re) : -1,
          Ne = Ye && 0 === re ? 2 * oe : 0 !== oe ? -2 * oe * re / (oe - re) : -2 * re,
          Pe = Math.tan(ne);
        return fe.FromValuesToRef(ie, 0, 0, 0, 0, Ae, 0, Pe, 0, 0, we, -1, 0, 0, Ne, 0, Me), Re && Me.multiplyToRef(me, Me), Me._updateIdentityStatus(!1), Me
      }
      static PerspectiveFovReverseRHToRef(ee, Qe, je, le, Me) {
        let ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Re = arguments.length > 6 ? arguments[6] : void 0,
          ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Ye = 1 / Math.tan(.5 * ee),
          re = ae ? Ye / Qe : Ye,
          oe = ae ? Ye : Ye * Qe,
          Ke = Math.tan(ne);
        return fe.FromValuesToRef(re, 0, 0, 0, 0, oe, 0, Ke, 0, 0, -je, -1, 0, 0, -1, 0, Me), Re && Me.multiplyToRef(me, Me), Me._updateIdentityStatus(!1), Me
      }
      static GetFinalMatrix(ee, Qe, je, le, Me, ae) {
        const Re = ee.width,
          ne = ee.height,
          Ye = ee.x,
          re = ee.y,
          oe = fe.FromValues(Re / 2, 0, 0, 0, 0, -ne / 2, 0, 0, 0, 0, ae - Me, 0, Ye + Re / 2, ne / 2 + re, Me, 1),
          Ke = new fe;
        return Qe.multiplyToRef(je, Ke), Ke.multiplyToRef(le, Ke), Ke.multiplyToRef(oe, Ke)
      }
      static GetAsMatrix2x2(ee) {
        const Qe = ee.m,
          je = [Qe[0], Qe[1], Qe[4], Qe[5]];
        return ae.e.MatrixUse64Bits ? je : new Float32Array(je)
      }
      static GetAsMatrix3x3(ee) {
        const Qe = ee.m,
          je = [Qe[0], Qe[1], Qe[2], Qe[4], Qe[5], Qe[6], Qe[8], Qe[9], Qe[10]];
        return ae.e.MatrixUse64Bits ? je : new Float32Array(je)
      }
      static Transpose(ee) {
        const Qe = new fe;
        return fe.TransposeToRef(ee, Qe), Qe
      }
      static TransposeToRef(ee, Qe) {
        const je = ee.m,
          le = je[0],
          Me = je[4],
          ae = je[8],
          Re = je[12],
          ne = je[1],
          Ye = je[5],
          re = je[9],
          oe = je[13],
          Ke = je[2],
          ie = je[6],
          Ae = je[10],
          we = je[14],
          fe = je[3],
          Ne = je[7],
          Pe = je[11],
          me = je[15],
          pe = Qe._m;
        return pe[0] = le, pe[1] = Me, pe[2] = ae, pe[3] = Re, pe[4] = ne, pe[5] = Ye, pe[6] = re, pe[7] = oe, pe[8] = Ke, pe[9] = ie, pe[10] = Ae, pe[11] = we, pe[12] = fe, pe[13] = Ne, pe[14] = Pe, pe[15] = me, Qe.markAsUpdated(), Qe._updateIdentityStatus(ee._isIdentity, ee._isIdentityDirty), Qe
      }
      static Reflection(ee) {
        const Qe = new fe;
        return fe.ReflectionToRef(ee, Qe), Qe
      }
      static ReflectionToRef(ee, Qe) {
        ee.normalize();
        const je = ee.normal.x,
          le = ee.normal.y,
          Me = ee.normal.z,
          ae = -2 * je,
          Re = -2 * le,
          ne = -2 * Me;
        return fe.FromValuesToRef(ae * je + 1, Re * je, ne * je, 0, ae * le, Re * le + 1, ne * le, 0, ae * Me, Re * Me, ne * Me + 1, 0, ae * ee.d, Re * ee.d, ne * ee.d, 1, Qe), Qe
      }
      static FromXYZAxesToRef(ee, Qe, je, le) {
        return fe.FromValuesToRef(ee._x, ee._y, ee._z, 0, Qe._x, Qe._y, Qe._z, 0, je._x, je._y, je._z, 0, 0, 0, 0, 1, le), le
      }
      static FromQuaternionToRef(ee, Qe) {
        const je = ee._x * ee._x,
          le = ee._y * ee._y,
          Me = ee._z * ee._z,
          ae = ee._x * ee._y,
          Re = ee._z * ee._w,
          ne = ee._z * ee._x,
          Ye = ee._y * ee._w,
          re = ee._y * ee._z,
          oe = ee._x * ee._w;
        return Qe._m[0] = 1 - 2 * (le + Me), Qe._m[1] = 2 * (ae + Re), Qe._m[2] = 2 * (ne - Ye), Qe._m[3] = 0, Qe._m[4] = 2 * (ae - Re), Qe._m[5] = 1 - 2 * (Me + je), Qe._m[6] = 2 * (re + oe), Qe._m[7] = 0, Qe._m[8] = 2 * (ne + Ye), Qe._m[9] = 2 * (re - oe), Qe._m[10] = 1 - 2 * (le + je), Qe._m[11] = 0, Qe._m[12] = 0, Qe._m[13] = 0, Qe._m[14] = 0, Qe._m[15] = 1, Qe.markAsUpdated(), Qe
      }
    }
    fe._IdentityReadOnly = fe.Identity();
    class Ne {}
    Ne.Qf = (0, Me.e)(11, ie.Zero), Ne.Matrix = (0, Me.e)(2, fe.Identity), Ne.Quaternion = (0, Me.e)(3, we.Zero);
    class Pe {}
    Pe.Vector2 = (0, Me.e)(3, Ke.Zero), Pe.Qf = (0, Me.e)(13, ie.Zero), Pe.Vector4 = (0, Me.e)(3, Ae.Zero), Pe.Quaternion = (0, Me.e)(3, we.Zero), Pe.Matrix = (0, Me.e)(8, fe.Identity);
    const me = fe.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let pe = !1;

    function ce() {
      pe || (pe = !0, Object.defineProperties(Ke.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ie.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ae.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(we.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(fe.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, re.e)("BABYLON.Vector2", Ke), (0, re.e)("BABYLON.Vector3", ie), (0, re.e)("BABYLON.Vector4", Ae), (0, re.e)("BABYLON.Matrix", fe))
    }
  },
  40942: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    const le = "undefined" !== typeof WeakRef;
    class Me {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ee, Qe, je, le)
      }
      initialize(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ee, this.skipNextObservers = Qe, this.target = je, this.currentTarget = le, this
      }
    }
    class ae {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ee, this.mask = Qe, this.scope = je, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ee)
      }
    }
    class Re {
      static FromPromise(ee, Qe) {
        const je = new Re;
        return ee.then((ee => {
          je.notifyObservers(ee)
        })).catch((ee => {
          if (!Qe) throw ee;
          Qe.notifyObservers(ee)
        })), je
      }
      get observers() {
        return this._observers
      }
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Qe, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Me(0), ee && (this._onObserverAdded = ee)
      }
      add(ee) {
        let Qe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          je = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ee) return null;
        const Me = new ae(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Me.unregisterOnNextCall = je, Qe ? this._observers.unshift(Me) : this._observers.push(Me), this._onObserverAdded && this._onObserverAdded(Me), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Me, this._lastNotifiedValue);
        const Re = le ? new WeakRef(this) : {
          deref: () => this
        };
        return Me._remove = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Qe = Re.deref();
          Qe && (ee ? Qe.remove(Me) : Qe._remove(Me))
        }, Me
      }
      addOnce(ee) {
        return this.add(ee, void 0, void 0, void 0, !0)
      }
      remove(ee) {
        if (!ee) return !1;
        ee._remove = null;
        return -1 !== this._observers.indexOf(ee) && (this._deferUnregister(ee), !0)
      }
      removeCallback(ee, Qe) {
        for (let je = 0; je < this._observers.length; je++) {
          const le = this._observers[je];
          if (!le._willBeUnregistered && (le.callback === ee && (!Qe || Qe === le.scope))) return this._deferUnregister(le), !0
        }
        return !1
      }
      _deferUnregister(ee) {
        ee._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ee.unregisterOnNextCall = !1, ee._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ee)
        }), 0))
      }
      _remove(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ee) return !1;
        const je = this._observers.indexOf(ee);
        return -1 !== je && (Qe && this._numObserversMarkedAsDeleted--, this._observers.splice(je, 1), !0)
      }
      makeObserverTopPriority(ee) {
        this._remove(ee, !1), this._observers.unshift(ee)
      }
      makeObserverBottomPriority(ee) {
        this._remove(ee, !1), this._observers.push(ee)
      }
      notifyObservers(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ee), !this._observers.length) return !0;
        const ae = this._eventState;
        ae.mask = Qe, ae.target = je, ae.currentTarget = le, ae.skipNextObservers = !1, ae.lastReturnValue = ee, ae.userInfo = Me;
        for (const Re of this._observers)
          if (!Re._willBeUnregistered && (Re.mask & Qe && (Re.unregisterOnNextCall && this._deferUnregister(Re), Re.scope ? ae.lastReturnValue = Re.callback.apply(Re.scope, [ee, ae]) : ae.lastReturnValue = Re.callback(ee, ae)), ae.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Qe), ee._willBeUnregistered) return;
        const le = this._eventState;
        le.mask = je, le.skipNextObservers = !1, ee.unregisterOnNextCall && this._deferUnregister(ee), ee.callback(Qe, le)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const ee = this._observers.pop();
          ee && (ee._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const ee = new Re;
        return ee._observers = this._observers.slice(0), ee
      }
      hasSpecificMask() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Qe of this._observers)
          if (Qe.mask & ee || Qe.mask === ee) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);