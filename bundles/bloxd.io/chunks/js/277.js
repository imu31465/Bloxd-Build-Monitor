export const id = 277;
export const ids = [277];
export const modules = {
  39574: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    var Be = Pe(39579);
    class fe {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    fe.Instances = [], fe.OnEnginesDisposedObservable = new Be.d, fe._LastCreatedScene = null, fe.UseFallbackTexture = !0, fe.FallbackTexture = ""
  },
  39567: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      static SetMatrixPrecision(ee) {
        if (Be.MatrixTrackPrecisionChange = !1, ee && !Be.MatrixUse64Bits && Be.MatrixTrackedMatrices)
          for (let Me = 0; Me < Be.MatrixTrackedMatrices.length; ++Me) {
            const ee = Be.MatrixTrackedMatrices[Me],
              Pe = ee._m;
            ee._m = new Array(16);
            for (let Me = 0; Me < 16; ++Me) ee._m[Me] = Pe[Me]
          }
        Be.MatrixUse64Bits = ee, Be.MatrixCurrentType = Be.MatrixUse64Bits ? Array : Float32Array, Be.MatrixTrackedMatrices = null
      }
    }
    Be.MatrixUse64Bits = !1, Be.MatrixTrackPrecisionChange = !0, Be.MatrixCurrentType = Float32Array, Be.MatrixTrackedMatrices = []
  },
  39586: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      h: () => ge,
      i: () => Fe,
      k: () => Be,
      m: () => Ee,
      q: () => Ne
    });
    class Be {}

    function fe(ee) {
      ee.updateFlag = Be._UpdateFlagSeed++
    }

    function Ee(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const fe = ee.GEe(),
        Ee = Me.GEe(),
        Ne = fe[0],
        Qe = fe[1],
        Fe = fe[2],
        ge = fe[3],
        Ue = fe[4],
        Ke = fe[5],
        ke = fe[6],
        ie = fe[7],
        de = fe[8],
        me = fe[9],
        Oe = fe[10],
        Re = fe[11],
        ue = fe[12],
        Ze = fe[13],
        Se = fe[14],
        re = fe[15],
        Ie = Ee[0],
        De = Ee[1],
        be = Ee[2],
        ve = Ee[3],
        ne = Ee[4],
        Ae = Ee[5],
        ae = Ee[6],
        oe = Ee[7],
        we = Ee[8],
        Je = Ee[9],
        Xe = Ee[10],
        le = Ee[11],
        Ge = Ee[12],
        Ve = Ee[13],
        ye = Ee[14],
        Le = Ee[15];
      Pe[Be] = Ne * Ie + Qe * ne + Fe * we + ge * Ge, Pe[Be + 1] = Ne * De + Qe * Ae + Fe * Je + ge * Ve, Pe[Be + 2] = Ne * be + Qe * ae + Fe * Xe + ge * ye, Pe[Be + 3] = Ne * ve + Qe * oe + Fe * le + ge * Le, Pe[Be + 4] = Ue * Ie + Ke * ne + ke * we + ie * Ge, Pe[Be + 5] = Ue * De + Ke * Ae + ke * Je + ie * Ve, Pe[Be + 6] = Ue * be + Ke * ae + ke * Xe + ie * ye, Pe[Be + 7] = Ue * ve + Ke * oe + ke * le + ie * Le, Pe[Be + 8] = de * Ie + me * ne + Oe * we + Re * Ge, Pe[Be + 9] = de * De + me * Ae + Oe * Je + Re * Ve, Pe[Be + 10] = de * be + me * ae + Oe * Xe + Re * ye, Pe[Be + 11] = de * ve + me * oe + Oe * le + Re * Le, Pe[Be + 12] = ue * Ie + Ze * ne + Se * we + re * Ge, Pe[Be + 13] = ue * De + Ze * Ae + Se * Je + re * Ve, Pe[Be + 14] = ue * be + Ze * ae + Se * Xe + re * ye, Pe[Be + 15] = ue * ve + Ze * oe + Se * le + re * Le
    }

    function Ne(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Ee(ee, Me, Pe.GEe(), Be), fe(Pe)
    }

    function Qe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Be = ee.GEe();
      Me[Pe] = Be[0], Me[Pe + 1] = Be[1], Me[Pe + 2] = Be[2], Me[Pe + 3] = Be[3], Me[Pe + 4] = Be[4], Me[Pe + 5] = Be[5], Me[Pe + 6] = Be[6], Me[Pe + 7] = Be[7], Me[Pe + 8] = Be[8], Me[Pe + 9] = Be[9], Me[Pe + 10] = Be[10], Me[Pe + 11] = Be[11], Me[Pe + 12] = Be[12], Me[Pe + 13] = Be[13], Me[Pe + 14] = Be[14], Me[Pe + 15] = Be[15]
    }

    function Fe(ee, Me) {
      const Pe = ge(ee, Me.GEe());
      return Pe && fe(Me), Pe
    }

    function ge(ee, Me) {
      const Pe = ee.GEe(),
        Be = Pe[0],
        fe = Pe[1],
        Ee = Pe[2],
        Ne = Pe[3],
        Qe = Pe[4],
        Fe = Pe[5],
        ge = Pe[6],
        Ue = Pe[7],
        Ke = Pe[8],
        ke = Pe[9],
        ie = Pe[10],
        de = Pe[11],
        me = Pe[12],
        Oe = Pe[13],
        Re = Pe[14],
        ue = Pe[15],
        Ze = ie * ue - Re * de,
        Se = ke * ue - Oe * de,
        re = ke * Re - Oe * ie,
        Ie = Ke * ue - me * de,
        De = Ke * Re - ie * me,
        be = Ke * Oe - me * ke,
        ve = +(Fe * Ze - ge * Se + Ue * re),
        ne = -(Qe * Ze - ge * Ie + Ue * De),
        Ae = +(Qe * Se - Fe * Ie + Ue * be),
        ae = -(Qe * re - Fe * De + ge * be),
        oe = Be * ve + fe * ne + Ee * Ae + Ne * ae;
      if (0 === oe) return !1;
      const we = 1 / oe,
        Je = ge * ue - Re * Ue,
        Xe = Fe * ue - Oe * Ue,
        le = Fe * Re - Oe * ge,
        Ge = Qe * ue - me * Ue,
        Ve = Qe * Re - me * ge,
        ye = Qe * Oe - me * Fe,
        Le = ge * de - ie * Ue,
        Ce = Fe * de - ke * Ue,
        We = Fe * ie - ke * ge,
        Ye = Qe * de - Ke * Ue,
        Te = Qe * ie - Ke * ge,
        xe = Qe * ke - Ke * Fe,
        He = -(fe * Ze - Ee * Se + Ne * re),
        qe = +(Be * Ze - Ee * Ie + Ne * De),
        ze = -(Be * Se - fe * Ie + Ne * be),
        pe = +(Be * re - fe * De + Ee * be),
        ce = +(fe * Je - Ee * Xe + Ne * le),
        je = -(Be * Je - Ee * Ge + Ne * Ve),
        se = +(Be * Xe - fe * Ge + Ne * ye),
        he = -(Be * le - fe * Ve + Ee * ye),
        te = -(fe * Le - Ee * Ce + Ne * We),
        eM = +(Be * Le - Ee * Ye + Ne * Te),
        MM = -(Be * Ce - fe * Ye + Ne * xe),
        PM = +(Be * We - fe * Te + Ee * xe);
      return Me[0] = ve * we, Me[1] = He * we, Me[2] = ce * we, Me[3] = te * we, Me[4] = ne * we, Me[5] = qe * we, Me[6] = je * we, Me[7] = eM * we, Me[8] = Ae * we, Me[9] = ze * we, Me[10] = se * we, Me[11] = MM * we, Me[12] = ae * we, Me[13] = pe * we, Me[14] = he * we, Me[15] = PM * we, !0
    }
    Be._UpdateFlagSeed = 0
  },
  39549: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => me,
      g: () => de,
      k: () => Se,
      o: () => Re,
      s: () => Ke,
      v: () => ke,
      x: () => ie
    });
    var Be = Pe(39558),
      fe = Pe(39564),
      Ee = Pe(39567),
      Ne = Pe(39574),
      Qe = Pe(39582),
      Fe = Pe(39586),
      ge = Pe(39593);
    const Ue = ee => parseInt(ee.toString().replace(/\W/g, ""));
    class Ke {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = ee, this.y = Me
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let ee = Ue(this.x);
        return ee = 397 * ee ^ Ue(this.y), ee
      }
      toArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Me] = this.x, ee[Me + 1] = this.y, this
      }
      sU(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ke.FromArrayToRef(ee, Me, this), this
      }
      GEe() {
        return [this.x, this.y]
      }
      tV(ee) {
        return this.x = ee.x, this.y = ee.y, this
      }
      FPe(ee, Me) {
        return this.x = ee, this.y = Me, this
      }
      set(ee, Me) {
        return this.FPe(ee, Me)
      }
      XMe(ee) {
        return this.FPe(ee, ee)
      }
      add(ee) {
        return new Ke(this.x + ee.x, this.y + ee.y)
      }
      addToRef(ee, Me) {
        return Me.x = this.x + ee.x, Me.y = this.y + ee.y, Me
      }
      addInPlace(ee) {
        return this.x += ee.x, this.y += ee.y, this
      }
      addInPlaceFromFloats(ee, Me) {
        return this.x += ee, this.y += Me, this
      }
      addVector3(ee) {
        return new Ke(this.x + ee.x, this.y + ee.y)
      }
      subtract(ee) {
        return new Ke(this.x - ee.x, this.y - ee.y)
      }
      subtractToRef(ee, Me) {
        return Me.x = this.x - ee.x, Me.y = this.y - ee.y, Me
      }
      wFe(ee) {
        return this.x -= ee.x, this.y -= ee.y, this
      }
      multiplyInPlace(ee) {
        return this.x *= ee.x, this.y *= ee.y, this
      }
      multiply(ee) {
        return new Ke(this.x * ee.x, this.y * ee.y)
      }
      multiplyToRef(ee, Me) {
        return Me.x = this.x * ee.x, Me.y = this.y * ee.y, Me
      }
      multiplyByFloats(ee, Me) {
        return new Ke(this.x * ee, this.y * Me)
      }
      divide(ee) {
        return new Ke(this.x / ee.x, this.y / ee.y)
      }
      divideToRef(ee, Me) {
        return Me.x = this.x / ee.x, Me.y = this.y / ee.y, Me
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
      minimizeInPlaceFromFloats(ee, Me) {
        return this.x = Math.min(ee, this.x), this.y = Math.min(Me, this.y), this
      }
      maximizeInPlaceFromFloats(ee, Me) {
        return this.x = Math.max(ee, this.x), this.y = Math.max(Me, this.y), this
      }
      subtractFromFloats(ee, Me) {
        return new Ke(this.x - ee, this.y - Me)
      }
      subtractFromFloatsToRef(ee, Me, Pe) {
        return Pe.x = this.x - ee, Pe.y = this.y - Me, Pe
      }
      ei() {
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
      scaleToRef(ee, Me) {
        return Me.x = this.x * ee, Me.y = this.y * ee, Me
      }
      scaleAndAddToRef(ee, Me) {
        return Me.x += this.x * ee, Me.y += this.y * ee, Me
      }
      equals(ee) {
        return ee && this.x === ee.x && this.y === ee.y
      }
      equalsWithEpsilon(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.e;
        return ee && (0, Qe.WithinEpsilon)(this.x, ee.x, Me) && (0, Qe.WithinEpsilon)(this.y, ee.y, Me)
      }
      Fge(ee, Me) {
        return this.x === ee && this.y === Me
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
      rotateToRef(ee, Me) {
        const Pe = Math.cos(ee),
          Be = Math.sin(ee);
        return Me.x = Pe * this.x - Be * this.y, Me.y = Be * this.x + Pe * this.y, Me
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
        const Me = this.length();
        return 0 === Me || 1 === Me ? (ee.x = this.x, ee.y = this.y, ee) : this.scaleToRef(1 / Me, ee)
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
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ke((0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me))
      }
      static RandomToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).FPe((0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me))
      }
      static get ZeroReadOnly() {
        return Ke._ZeroReadOnly
      }
      static FromArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ke(ee[Me], ee[Me + 1])
      }
      static FromArrayToRef(ee, Me, Pe) {
        return Pe.x = ee[Me], Pe.y = ee[Me + 1], Pe
      }
      static FromFloatsToRef(ee, Me, Pe) {
        return Pe.FPe(ee, Me), Pe
      }
      static CatmullRom(ee, Me, Pe, Be, fe) {
        const Ee = fe * fe,
          Ne = fe * Ee,
          Qe = .5 * (2 * Me.x + (-ee.x + Pe.x) * fe + (2 * ee.x - 5 * Me.x + 4 * Pe.x - Be.x) * Ee + (-ee.x + 3 * Me.x - 3 * Pe.x + Be.x) * Ne),
          Fe = .5 * (2 * Me.y + (-ee.y + Pe.y) * fe + (2 * ee.y - 5 * Me.y + 4 * Pe.y - Be.y) * Ee + (-ee.y + 3 * Me.y - 3 * Pe.y + Be.y) * Ne);
        return new Ke(Qe, Fe)
      }
      static ClampToRef(ee, Me, Pe, Be) {
        return Be.x = (0, Qe.Clamp)(ee.x, Me.x, Pe.x), Be.y = (0, Qe.Clamp)(ee.y, Me.y, Pe.y), Be
      }
      static Clamp(ee, Me, Pe) {
        const Be = (0, Qe.Clamp)(ee.x, Me.x, Pe.x),
          fe = (0, Qe.Clamp)(ee.y, Me.y, Pe.y);
        return new Ke(Be, fe)
      }
      static Hermite(ee, Me, Pe, Be, fe) {
        const Ee = fe * fe,
          Ne = fe * Ee,
          Qe = 2 * Ne - 3 * Ee + 1,
          Fe = -2 * Ne + 3 * Ee,
          ge = Ne - 2 * Ee + fe,
          Ue = Ne - Ee,
          ke = ee.x * Qe + Pe.x * Fe + Me.x * ge + Be.x * Ue,
          ie = ee.y * Qe + Pe.y * Fe + Me.y * ge + Be.y * Ue;
        return new Ke(ke, ie)
      }
      static Hermite1stDerivative(ee, Me, Pe, Be, fe) {
        return this.Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, new Ke)
      }
      static Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee) {
        const Ne = fe * fe;
        return Ee.x = 6 * (Ne - fe) * ee.x + (3 * Ne - 4 * fe + 1) * Me.x + 6 * (-Ne + fe) * Pe.x + (3 * Ne - 2 * fe) * Be.x, Ee.y = 6 * (Ne - fe) * ee.y + (3 * Ne - 4 * fe + 1) * Me.y + 6 * (-Ne + fe) * Pe.y + (3 * Ne - 2 * fe) * Be.y, Ee
      }
      static Lerp(ee, Me, Pe) {
        return Ke.LerpToRef(ee, Me, Pe, new Ke)
      }
      static LerpToRef(ee, Me, Pe, Be) {
        return Be.x = ee.x + (Me.x - ee.x) * Pe, Be.y = ee.y + (Me.y - ee.y) * Pe, Be
      }
      static Dot(ee, Me) {
        return ee.x * Me.x + ee.y * Me.y
      }
      static Normalize(ee) {
        return Ke.NormalizeToRef(ee, new Ke)
      }
      static NormalizeToRef(ee, Me) {
        return ee.normalizeToRef(Me), Me
      }
      static Minimize(ee, Me) {
        const Pe = ee.x < Me.x ? ee.x : Me.x,
          Be = ee.y < Me.y ? ee.y : Me.y;
        return new Ke(Pe, Be)
      }
      static Maximize(ee, Me) {
        const Pe = ee.x > Me.x ? ee.x : Me.x,
          Be = ee.y > Me.y ? ee.y : Me.y;
        return new Ke(Pe, Be)
      }
      static Transform(ee, Me) {
        return Ke.TransformToRef(ee, Me, new Ke)
      }
      static TransformToRef(ee, Me, Pe) {
        const Be = Me.m,
          fe = ee.x * Be[0] + ee.y * Be[4] + Be[12],
          Ee = ee.x * Be[1] + ee.y * Be[5] + Be[13];
        return Pe.x = fe, Pe.y = Ee, Pe
      }
      static PointInTriangle(ee, Me, Pe, Be) {
        const fe = .5 * (-Pe.y * Be.x + Me.y * (-Pe.x + Be.x) + Me.x * (Pe.y - Be.y) + Pe.x * Be.y),
          Ee = fe < 0 ? -1 : 1,
          Ne = (Me.y * Be.x - Me.x * Be.y + (Be.y - Me.y) * ee.x + (Me.x - Be.x) * ee.y) * Ee,
          Qe = (Me.x * Pe.y - Me.y * Pe.x + (Me.y - Pe.y) * ee.x + (Pe.x - Me.x) * ee.y) * Ee;
        return Ne > 0 && Qe > 0 && Ne + Qe < 2 * fe * Ee
      }
      static Distance(ee, Me) {
        return Math.sqrt(Ke.DistanceSquared(ee, Me))
      }
      static DistanceSquared(ee, Me) {
        const Pe = ee.x - Me.x,
          Be = ee.y - Me.y;
        return Pe * Pe + Be * Be
      }
      static Center(ee, Me) {
        return Ke.CenterToRef(ee, Me, new Ke)
      }
      static CenterToRef(ee, Me, Pe) {
        return Pe.FPe((ee.x + Me.x) / 2, (ee.y + Me.y) / 2)
      }
      static DistanceOfPointFromSegment(ee, Me, Pe) {
        const Be = Ke.DistanceSquared(Me, Pe);
        if (0 === Be) return Ke.Distance(ee, Me);
        const fe = Pe.subtract(Me),
          Ee = Math.max(0, Math.min(1, Ke.Dot(ee.subtract(Me), fe) / Be)),
          Ne = Me.add(fe.multiplyByFloats(Ee, Ee));
        return Ke.Distance(ee, Ne)
      }
    }
    Ke._V8PerformanceHack = new Ke(.5, .5), Ke._ZeroReadOnly = Ke.Zero();
    class ke {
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
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = ee, this._y = Me, this._z = Pe
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "qd"
      }
      getHashCode() {
        let ee = Ue(this._x);
        return ee = 397 * ee ^ Ue(this._y), ee = 397 * ee ^ Ue(this._z), ee
      }
      GEe() {
        return [this._x, this._y, this._z]
      }
      toArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Me] = this._x, ee[Me + 1] = this._y, ee[Me + 2] = this._z, this
      }
      sU(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ke.FromArrayToRef(ee, Me, this), this
      }
      toQuaternion() {
        return de.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(ee) {
        return this._x += ee._x, this._y += ee._y, this._z += ee._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(ee, Me, Pe) {
        return this._x += ee, this._y += Me, this._z += Pe, this._isDirty = !0, this
      }
      add(ee) {
        return new ke(this._x + ee._x, this._y + ee._y, this._z + ee._z)
      }
      addToRef(ee, Me) {
        return Me._x = this._x + ee._x, Me._y = this._y + ee._y, Me._z = this._z + ee._z, Me._isDirty = !0, Me
      }
      wFe(ee) {
        return this._x -= ee._x, this._y -= ee._y, this._z -= ee._z, this._isDirty = !0, this
      }
      subtract(ee) {
        return new ke(this._x - ee._x, this._y - ee._y, this._z - ee._z)
      }
      subtractToRef(ee, Me) {
        return this.subtractFromFloatsToRef(ee._x, ee._y, ee._z, Me)
      }
      subtractFromFloats(ee, Me, Pe) {
        return new ke(this._x - ee, this._y - Me, this._z - Pe)
      }
      subtractFromFloatsToRef(ee, Me, Pe, Be) {
        return Be._x = this._x - ee, Be._y = this._y - Me, Be._z = this._z - Pe, Be._isDirty = !0, Be
      }
      ei() {
        return new ke(-this._x, -this._y, -this._z)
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
        return new ke(this._x * ee, this._y * ee, this._z * ee)
      }
      scaleToRef(ee, Me) {
        return Me._x = this._x * ee, Me._y = this._y * ee, Me._z = this._z * ee, Me._isDirty = !0, Me
      }
      getNormalToRef(ee) {
        const Me = this.length();
        let Pe = Math.acos(this._y / Me);
        const Be = Math.atan2(this._z, this._x);
        Pe > Math.PI / 2 ? Pe -= Math.PI / 2 : Pe += Math.PI / 2;
        const fe = Me * Math.sin(Pe) * Math.cos(Be),
          Ee = Me * Math.cos(Pe),
          Ne = Me * Math.sin(Pe) * Math.sin(Be);
        return ee.set(fe, Ee, Ne), ee
      }
      applyRotationQuaternionToRef(ee, Me) {
        const Pe = this._x,
          Be = this._y,
          fe = this._z,
          Ee = ee._x,
          Ne = ee._y,
          Qe = ee._z,
          Fe = ee._w,
          ge = 2 * (Ne * fe - Qe * Be),
          Ue = 2 * (Qe * Pe - Ee * fe),
          Ke = 2 * (Ee * Be - Ne * Pe);
        return Me._x = Pe + Fe * ge + Ne * Ke - Qe * Ue, Me._y = Be + Fe * Ue + Qe * ge - Ee * Ke, Me._z = fe + Fe * Ke + Ee * Ue - Ne * ge, Me._isDirty = !0, Me
      }
      applyRotationQuaternionInPlace(ee) {
        return this.applyRotationQuaternionToRef(ee, this)
      }
      applyRotationQuaternion(ee) {
        return this.applyRotationQuaternionToRef(ee, new ke)
      }
      scaleAndAddToRef(ee, Me) {
        return Me._x += this._x * ee, Me._y += this._y * ee, Me._z += this._z * ee, Me._isDirty = !0, Me
      }
      projectOnPlane(ee, Me) {
        return this.projectOnPlaneToRef(ee, Me, new ke)
      }
      projectOnPlaneToRef(ee, Me, Pe) {
        const Be = ee.normal,
          fe = ee.d,
          Ee = Oe.qd[0];
        this.subtractToRef(Me, Ee), Ee.normalize();
        const Ne = ke.Dot(Ee, Be);
        if (Math.abs(Ne) < 1e-10) Pe.XMe(1 / 0);
        else {
          const ee = -(ke.Dot(Me, Be) + fe) / Ne,
            Qe = Ee.scaleInPlace(ee);
          Me.addToRef(Qe, Pe)
        }
        return Pe
      }
      equals(ee) {
        return ee && this._x === ee._x && this._y === ee._y && this._z === ee._z
      }
      equalsWithEpsilon(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.e;
        return ee && (0, Qe.WithinEpsilon)(this._x, ee._x, Me) && (0, Qe.WithinEpsilon)(this._y, ee._y, Me) && (0, Qe.WithinEpsilon)(this._z, ee._z, Me)
      }
      Fge(ee, Me, Pe) {
        return this._x === ee && this._y === Me && this._z === Pe
      }
      multiplyInPlace(ee) {
        return this._x *= ee._x, this._y *= ee._y, this._z *= ee._z, this._isDirty = !0, this
      }
      multiply(ee) {
        return this.multiplyByFloats(ee._x, ee._y, ee._z)
      }
      multiplyToRef(ee, Me) {
        return Me._x = this._x * ee._x, Me._y = this._y * ee._y, Me._z = this._z * ee._z, Me._isDirty = !0, Me
      }
      multiplyByFloats(ee, Me, Pe) {
        return new ke(this._x * ee, this._y * Me, this._z * Pe)
      }
      divide(ee) {
        return new ke(this._x / ee._x, this._y / ee._y, this._z / ee._z)
      }
      divideToRef(ee, Me) {
        return Me._x = this._x / ee._x, Me._y = this._y / ee._y, Me._z = this._z / ee._z, Me._isDirty = !0, Me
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
      minimizeInPlaceFromFloats(ee, Me, Pe) {
        return ee < this._x && (this.x = ee), Me < this._y && (this.y = Me), Pe < this._z && (this.z = Pe), this
      }
      maximizeInPlaceFromFloats(ee, Me, Pe) {
        return ee > this._x && (this.x = ee), Me > this._y && (this.y = Me), Pe > this._z && (this.z = Pe), this
      }
      isNonUniformWithinEpsilon(ee) {
        const Me = Math.abs(this._x),
          Pe = Math.abs(this._y);
        if (!(0, Qe.WithinEpsilon)(Me, Pe, ee)) return !0;
        const Be = Math.abs(this._z);
        return !(0, Qe.WithinEpsilon)(Me, Be, ee) || !(0, Qe.WithinEpsilon)(Pe, Be, ee)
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
        return new ke(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(ee) {
        return ee._x = this._x - Math.floor(this._x), ee._y = this._y - Math.floor(this._y), ee._z = this._z - Math.floor(this._z), ee._isDirty = !0, ee
      }
      fract() {
        return new ke(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
        const Me = Oe.qd[0].tV(this);
        return this.x = Me[ee[0]], this.y = Me[ee[1]], this.z = Me[ee[2]], this
      }
      rotateByQuaternionToRef(ee, Me) {
        return ee.toRotationMatrix(Oe.Matrix[0]), ke.TransformCoordinatesToRef(this, Oe.Matrix[0], Me), Me
      }
      rotateByQuaternionAroundPointToRef(ee, Me, Pe) {
        return this.subtractToRef(Me, Oe.qd[0]), Oe.qd[0].rotateByQuaternionToRef(ee, Oe.qd[0]), Me.addToRef(Oe.qd[0], Pe), Pe
      }
      cross(ee) {
        return ke.CrossToRef(this, ee, new ke)
      }
      normalizeFromLength(ee) {
        return 0 === ee || 1 === ee ? this : this.scaleInPlace(1 / ee)
      }
      normalizeToNew() {
        return this.normalizeToRef(new ke)
      }
      normalizeToRef(ee) {
        const Me = this.length();
        return 0 === Me || 1 === Me ? (ee._x = this._x, ee._y = this._y, ee._z = this._z, ee._isDirty = !0, ee) : this.scaleToRef(1 / Me, ee)
      }
      clone() {
        return new ke(this._x, this._y, this._z)
      }
      tV(ee) {
        return this.FPe(ee._x, ee._y, ee._z)
      }
      FPe(ee, Me, Pe) {
        return this._x = ee, this._y = Me, this._z = Pe, this._isDirty = !0, this
      }
      set(ee, Me, Pe) {
        return this.FPe(ee, Me, Pe)
      }
      XMe(ee) {
        return this._x = this._y = this._z = ee, this._isDirty = !0, this
      }
      static GetClipFactor(ee, Me, Pe, Be) {
        const fe = ke.Dot(ee, Pe);
        return (fe - Be) / (fe - ke.Dot(Me, Pe))
      }
      static GetAngleBetweenVectors(ee, Me, Pe) {
        const Be = ee.normalizeToRef(Oe.qd[1]),
          fe = Me.normalizeToRef(Oe.qd[2]);
        let Ee = ke.Dot(Be, fe);
        Ee = (0, Qe.Clamp)(Ee, -1, 1);
        const Ne = Math.acos(Ee),
          Fe = Oe.qd[3];
        return ke.CrossToRef(Be, fe, Fe), ke.Dot(Fe, Pe) > 0 ? isNaN(Ne) ? 0 : Ne : isNaN(Ne) ? -Math.PI : -Math.acos(Ee)
      }
      static GetAngleBetweenVectorsOnPlane(ee, Me, Pe) {
        Oe.qd[0].tV(ee);
        const Be = Oe.qd[0];
        Oe.qd[1].tV(Me);
        const fe = Oe.qd[1];
        Oe.qd[2].tV(Pe);
        const Ee = Oe.qd[2],
          Ne = Oe.qd[3],
          Fe = Oe.qd[4];
        Be.normalize(), fe.normalize(), Ee.normalize(), ke.CrossToRef(Ee, Be, Ne), ke.CrossToRef(Ne, Ee, Fe);
        const ge = Math.atan2(ke.Dot(fe, Ne), ke.Dot(fe, Fe));
        return (0, Qe.NormalizeRadians)(ge)
      }
      static PitchYawRollToMoveBetweenPointsToRef(ee, Me, Pe) {
        const Be = Re.qd[0];
        return Me.subtractToRef(ee, Be), Pe._y = Math.atan2(Be.x, Be.z) || 0, Pe._x = Math.atan2(Math.sqrt(Be.x ** 2 + Be.z ** 2), Be.y) || 0, Pe._z = 0, Pe._isDirty = !0, Pe
      }
      static PitchYawRollToMoveBetweenPoints(ee, Me) {
        const Pe = ke.Zero();
        return ke.PitchYawRollToMoveBetweenPointsToRef(ee, Me, Pe)
      }
      static SlerpToRef(ee, Me, Pe, fe) {
        Pe = (0, Qe.Clamp)(Pe, 0, 1);
        const Ee = Oe.qd[0],
          Ne = Oe.qd[1];
        Ee.tV(ee);
        const Fe = Ee.length();
        Ee.normalizeFromLength(Fe), Ne.tV(Me);
        const ge = Ne.length();
        Ne.normalizeFromLength(ge);
        const Ue = ke.Dot(Ee, Ne);
        let Ke, ie;
        if (Ue < 1 - Be.e) {
          const ee = Math.acos(Ue),
            Me = 1 / Math.sin(ee);
          Ke = Math.sin((1 - Pe) * ee) * Me, ie = Math.sin(Pe * ee) * Me
        } else Ke = 1 - Pe, ie = Pe;
        return Ee.scaleInPlace(Ke), Ne.scaleInPlace(ie), fe.tV(Ee).addInPlace(Ne), fe.scaleInPlace((0, Qe.Lerp)(Fe, ge, Pe)), fe
      }
      static SmoothToRef(ee, Me, Pe, Be, fe) {
        return ke.SlerpToRef(ee, Me, 0 === Be ? 1 : Pe / Be, fe), fe
      }
      static FromArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ke(ee[Me], ee[Me + 1], ee[Me + 2])
      }
      static FromFloatArray(ee, Me) {
        return ke.FromArray(ee, Me)
      }
      static FromArrayToRef(ee, Me, Pe) {
        return Pe._x = ee[Me], Pe._y = ee[Me + 1], Pe._z = ee[Me + 2], Pe._isDirty = !0, Pe
      }
      static FromFloatArrayToRef(ee, Me, Pe) {
        return ke.FromArrayToRef(ee, Me, Pe)
      }
      static FromFloatsToRef(ee, Me, Pe, Be) {
        return Be.FPe(ee, Me, Pe), Be
      }
      static Zero() {
        return new ke(0, 0, 0)
      }
      static One() {
        return new ke(1, 1, 1)
      }
      static Up() {
        return new ke(0, 1, 0)
      }
      static get UpReadOnly() {
        return ke._UpReadOnly
      }
      static get DownReadOnly() {
        return ke._DownReadOnly
      }
      static get RightReadOnly() {
        return ke._RightReadOnly
      }
      static get LeftReadOnly() {
        return ke._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return ke._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return ke._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return ke._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return ke._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return ke._ZeroReadOnly
      }
      static get OneReadOnly() {
        return ke._OneReadOnly
      }
      static Down() {
        return new ke(0, -1, 0)
      }
      static Forward() {
        return new ke(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new ke(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new ke(1, 0, 0)
      }
      static Left() {
        return new ke(-1, 0, 0)
      }
      static Random() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ke((0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me))
      }
      static RandomToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).FPe((0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me))
      }
      static TransformCoordinates(ee, Me) {
        const Pe = ke.Zero();
        return ke.TransformCoordinatesToRef(ee, Me, Pe), Pe
      }
      static TransformCoordinatesToRef(ee, Me, Pe) {
        return ke.TransformCoordinatesFromFloatsToRef(ee._x, ee._y, ee._z, Me, Pe), Pe
      }
      static TransformCoordinatesFromFloatsToRef(ee, Me, Pe, Be, fe) {
        const Ee = Be.m,
          Ne = ee * Ee[0] + Me * Ee[4] + Pe * Ee[8] + Ee[12],
          Qe = ee * Ee[1] + Me * Ee[5] + Pe * Ee[9] + Ee[13],
          Fe = ee * Ee[2] + Me * Ee[6] + Pe * Ee[10] + Ee[14],
          ge = 1 / (ee * Ee[3] + Me * Ee[7] + Pe * Ee[11] + Ee[15]);
        return fe._x = Ne * ge, fe._y = Qe * ge, fe._z = Fe * ge, fe._isDirty = !0, fe
      }
      static TransformNormal(ee, Me) {
        const Pe = ke.Zero();
        return ke.TransformNormalToRef(ee, Me, Pe), Pe
      }
      static TransformNormalToRef(ee, Me, Pe) {
        return this.TransformNormalFromFloatsToRef(ee._x, ee._y, ee._z, Me, Pe), Pe
      }
      static TransformNormalFromFloatsToRef(ee, Me, Pe, Be, fe) {
        const Ee = Be.m;
        return fe._x = ee * Ee[0] + Me * Ee[4] + Pe * Ee[8], fe._y = ee * Ee[1] + Me * Ee[5] + Pe * Ee[9], fe._z = ee * Ee[2] + Me * Ee[6] + Pe * Ee[10], fe._isDirty = !0, fe
      }
      static CatmullRom(ee, Me, Pe, Be, fe) {
        const Ee = fe * fe,
          Ne = fe * Ee,
          Qe = .5 * (2 * Me._x + (-ee._x + Pe._x) * fe + (2 * ee._x - 5 * Me._x + 4 * Pe._x - Be._x) * Ee + (-ee._x + 3 * Me._x - 3 * Pe._x + Be._x) * Ne),
          Fe = .5 * (2 * Me._y + (-ee._y + Pe._y) * fe + (2 * ee._y - 5 * Me._y + 4 * Pe._y - Be._y) * Ee + (-ee._y + 3 * Me._y - 3 * Pe._y + Be._y) * Ne),
          ge = .5 * (2 * Me._z + (-ee._z + Pe._z) * fe + (2 * ee._z - 5 * Me._z + 4 * Pe._z - Be._z) * Ee + (-ee._z + 3 * Me._z - 3 * Pe._z + Be._z) * Ne);
        return new ke(Qe, Fe, ge)
      }
      static Clamp(ee, Me, Pe) {
        const Be = new ke;
        return ke.ClampToRef(ee, Me, Pe, Be), Be
      }
      static ClampToRef(ee, Me, Pe, Be) {
        let fe = ee._x;
        fe = fe > Pe._x ? Pe._x : fe, fe = fe < Me._x ? Me._x : fe;
        let Ee = ee._y;
        Ee = Ee > Pe._y ? Pe._y : Ee, Ee = Ee < Me._y ? Me._y : Ee;
        let Ne = ee._z;
        return Ne = Ne > Pe._z ? Pe._z : Ne, Ne = Ne < Me._z ? Me._z : Ne, Be.FPe(fe, Ee, Ne), Be
      }
      static CheckExtends(ee, Me, Pe) {
        Me.minimizeInPlace(ee), Pe.maximizeInPlace(ee)
      }
      static Hermite(ee, Me, Pe, Be, fe) {
        const Ee = fe * fe,
          Ne = fe * Ee,
          Qe = 2 * Ne - 3 * Ee + 1,
          Fe = -2 * Ne + 3 * Ee,
          ge = Ne - 2 * Ee + fe,
          Ue = Ne - Ee,
          Ke = ee._x * Qe + Pe._x * Fe + Me._x * ge + Be._x * Ue,
          ie = ee._y * Qe + Pe._y * Fe + Me._y * ge + Be._y * Ue,
          de = ee._z * Qe + Pe._z * Fe + Me._z * ge + Be._z * Ue;
        return new ke(Ke, ie, de)
      }
      static Hermite1stDerivative(ee, Me, Pe, Be, fe) {
        const Ee = new ke;
        return this.Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee), Ee
      }
      static Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee) {
        const Ne = fe * fe;
        return Ee._x = 6 * (Ne - fe) * ee._x + (3 * Ne - 4 * fe + 1) * Me._x + 6 * (-Ne + fe) * Pe._x + (3 * Ne - 2 * fe) * Be._x, Ee._y = 6 * (Ne - fe) * ee._y + (3 * Ne - 4 * fe + 1) * Me._y + 6 * (-Ne + fe) * Pe._y + (3 * Ne - 2 * fe) * Be._y, Ee._z = 6 * (Ne - fe) * ee._z + (3 * Ne - 4 * fe + 1) * Me._z + 6 * (-Ne + fe) * Pe._z + (3 * Ne - 2 * fe) * Be._z, Ee._isDirty = !0, Ee
      }
      static Lerp(ee, Me, Pe) {
        const Be = new ke(0, 0, 0);
        return ke.LerpToRef(ee, Me, Pe, Be), Be
      }
      static LerpToRef(ee, Me, Pe, Be) {
        return Be._x = ee._x + (Me._x - ee._x) * Pe, Be._y = ee._y + (Me._y - ee._y) * Pe, Be._z = ee._z + (Me._z - ee._z) * Pe, Be._isDirty = !0, Be
      }
      static Dot(ee, Me) {
        return ee._x * Me._x + ee._y * Me._y + ee._z * Me._z
      }
      dot(ee) {
        return this._x * ee._x + this._y * ee._y + this._z * ee._z
      }
      static Cross(ee, Me) {
        const Pe = new ke;
        return ke.CrossToRef(ee, Me, Pe), Pe
      }
      static CrossToRef(ee, Me, Pe) {
        const Be = ee._y * Me._z - ee._z * Me._y,
          fe = ee._z * Me._x - ee._x * Me._z,
          Ee = ee._x * Me._y - ee._y * Me._x;
        return Pe.FPe(Be, fe, Ee), Pe
      }
      static Normalize(ee) {
        const Me = ke.Zero();
        return ke.NormalizeToRef(ee, Me), Me
      }
      static NormalizeToRef(ee, Me) {
        return ee.normalizeToRef(Me), Me
      }
      static Project(ee, Me, Pe, Be) {
        const fe = new ke;
        return ke.ProjectToRef(ee, Me, Pe, Be, fe), fe
      }
      static ProjectToRef(ee, Me, Pe, Be, fe) {
        const Ee = Be.width,
          Qe = Be.height,
          Fe = Be.x,
          ge = Be.y,
          Ue = Oe.Matrix[1],
          Ke = Ne.c.LastCreatedEngine?.isNDCHalfZRange,
          ie = Ke ? 1 : .5,
          de = Ke ? 0 : .5;
        me.FromValuesToRef(Ee / 2, 0, 0, 0, 0, -Qe / 2, 0, 0, 0, 0, ie, 0, Fe + Ee / 2, Qe / 2 + ge, de, 1, Ue);
        const Re = Oe.Matrix[0];
        return Me.multiplyToRef(Pe, Re), Re.multiplyToRef(Ue, Re), ke.TransformCoordinatesToRef(ee, Re, fe), fe
      }
      static Reflect(ee, Me) {
        return this.ReflectToRef(ee, Me, new ke)
      }
      static ReflectToRef(ee, Me, Pe) {
        const Be = Re.qd[0];
        return Be.tV(Me).scaleInPlace(2 * ke.Dot(ee, Me)), Pe.tV(ee).wFe(Be)
      }
      static UnprojectFromTransform(ee, Me, Pe, Be, fe) {
        return this.Unproject(ee, Me, Pe, Be, fe, me.IdentityReadOnly)
      }
      static Unproject(ee, Me, Pe, Be, fe, Ee) {
        const Ne = new ke;
        return ke.UnprojectToRef(ee, Me, Pe, Be, fe, Ee, Ne), Ne
      }
      static UnprojectToRef(ee, Me, Pe, Be, fe, Ee, Ne) {
        return ke.UnprojectFloatsToRef(ee._x, ee._y, ee._z, Me, Pe, Be, fe, Ee, Ne), Ne
      }
      static UnprojectFloatsToRef(ee, Me, Pe, Be, fe, Ee, Qe, Fe, ge) {
        const Ue = Oe.Matrix[0];
        Ee.multiplyToRef(Qe, Ue), Ue.multiplyToRef(Fe, Ue), Ue.invert();
        const Ke = Oe.qd[0];
        return Ke.x = ee / Be * 2 - 1, Ke.y = -(Me / fe * 2 - 1), Ne.c.LastCreatedEngine?.isNDCHalfZRange ? Ke.z = Pe : Ke.z = 2 * Pe - 1, ke.TransformCoordinatesToRef(Ke, Ue, ge), ge
      }
      static Minimize(ee, Me) {
        const Pe = new ke;
        return Pe.tV(ee), Pe.minimizeInPlace(Me), Pe
      }
      static Maximize(ee, Me) {
        const Pe = new ke;
        return Pe.tV(ee), Pe.maximizeInPlace(Me), Pe
      }
      static Distance(ee, Me) {
        return Math.sqrt(ke.DistanceSquared(ee, Me))
      }
      static DistanceSquared(ee, Me) {
        const Pe = ee._x - Me._x,
          Be = ee._y - Me._y,
          fe = ee._z - Me._z;
        return Pe * Pe + Be * Be + fe * fe
      }
      static ProjectOnTriangleToRef(ee, Me, Pe, fe, Ee) {
        const Ne = Oe.qd[0],
          Fe = Oe.qd[1],
          ge = Oe.qd[2],
          Ue = Oe.qd[3],
          Ke = Oe.qd[4];
        Pe.subtractToRef(Me, Ne), fe.subtractToRef(Me, Fe), fe.subtractToRef(Pe, ge);
        const ie = Ne.length(),
          de = Fe.length(),
          me = ge.length();
        if (ie < Be.e || de < Be.e || me < Be.e) return Ee.tV(Me), ke.Distance(ee, Me);
        ee.subtractToRef(Me, Ke), ke.CrossToRef(Ne, Fe, Ue);
        const Re = Ue.length();
        if (Re < Be.e) return Ee.tV(Me), ke.Distance(ee, Me);
        Ue.normalizeFromLength(Re);
        let ue = Ke.length();
        if (ue < Be.e) return Ee.tV(Me), 0;
        Ke.normalizeFromLength(ue);
        const Ze = ke.Dot(Ue, Ke),
          Se = Oe.qd[5],
          re = Oe.qd[6];
        Se.tV(Ue).scaleInPlace(-ue * Ze), re.tV(ee).addInPlace(Se);
        const Ie = Oe.qd[4],
          De = Oe.qd[5],
          be = Oe.qd[7],
          ve = Oe.qd[8];
        Ie.tV(Ne).scaleInPlace(1 / ie), ve.tV(Fe).scaleInPlace(1 / de), Ie.addInPlace(ve).scaleInPlace(-1), De.tV(Ne).scaleInPlace(-1 / ie), ve.tV(ge).scaleInPlace(1 / me), De.addInPlace(ve).scaleInPlace(-1), be.tV(ge).scaleInPlace(-1 / me), ve.tV(Fe).scaleInPlace(-1 / de), be.addInPlace(ve).scaleInPlace(-1);
        const ne = Oe.qd[9];
        let Ae;
        ne.tV(re).wFe(Me), ke.CrossToRef(Ie, ne, ve), Ae = ke.Dot(ve, Ue);
        const ae = Ae;
        ne.tV(re).wFe(Pe), ke.CrossToRef(De, ne, ve), Ae = ke.Dot(ve, Ue);
        const oe = Ae;
        ne.tV(re).wFe(fe), ke.CrossToRef(be, ne, ve), Ae = ke.Dot(ve, Ue);
        const we = Ae,
          Je = Oe.qd[10];
        let Xe, le;
        ae > 0 && oe < 0 ? (Je.tV(Ne), Xe = Me, le = Pe) : oe > 0 && we < 0 ? (Je.tV(ge), Xe = Pe, le = fe) : (Je.tV(Fe).scaleInPlace(-1), Xe = fe, le = Me);
        const Ge = Oe.qd[9],
          Ve = Oe.qd[4];
        Xe.subtractToRef(re, ve), le.subtractToRef(re, Ge), ke.CrossToRef(ve, Ge, Ve);
        if (!(ke.Dot(Ve, Ue) < 0)) return Ee.tV(re), Math.abs(ue * Ze);
        const ye = Oe.qd[5];
        ke.CrossToRef(Je, Ve, ye), ye.normalize();
        const Le = Oe.qd[9];
        Le.tV(Xe).wFe(re);
        const Ce = Le.length();
        if (Ce < Be.e) return Ee.tV(Xe), ke.Distance(ee, Xe);
        Le.normalizeFromLength(Ce);
        const We = ke.Dot(ye, Le),
          Ye = Oe.qd[7];
        Ye.tV(re).addInPlace(ye.scaleInPlace(Ce * We)), ve.tV(Ye).wFe(Xe), ue = Je.length(), Je.normalizeFromLength(ue);
        let Te = ke.Dot(ve, Je) / Math.max(ue, Be.e);
        return Te = (0, Qe.Clamp)(Te, 0, 1), Ye.tV(Xe).addInPlace(Je.scaleInPlace(Te * ue)), Ee.tV(Ye), ke.Distance(ee, Ye)
      }
      static Center(ee, Me) {
        return ke.CenterToRef(ee, Me, ke.Zero())
      }
      static CenterToRef(ee, Me, Pe) {
        return Pe.FPe((ee._x + Me._x) / 2, (ee._y + Me._y) / 2, (ee._z + Me._z) / 2)
      }
      static RotationFromAxis(ee, Me, Pe) {
        const Be = new ke;
        return ke.RotationFromAxisToRef(ee, Me, Pe, Be), Be
      }
      static RotationFromAxisToRef(ee, Me, Pe, Be) {
        const fe = Oe.Quaternion[0];
        return de.RotationQuaternionFromAxisToRef(ee, Me, Pe, fe), fe.toEulerAnglesToRef(Be), Be
      }
    }
    ke._V8PerformanceHack = new ke(.5, .5, .5), ke._UpReadOnly = ke.Up(), ke._DownReadOnly = ke.Down(), ke._LeftHandedForwardReadOnly = ke.Forward(!1), ke._RightHandedForwardReadOnly = ke.Forward(!0), ke._LeftHandedBackwardReadOnly = ke.Backward(!1), ke._RightHandedBackwardReadOnly = ke.Backward(!0), ke._RightReadOnly = ke.Right(), ke._LeftReadOnly = ke.Left(), ke._ZeroReadOnly = ke.Zero(), ke._OneReadOnly = ke.One();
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
      get w() {
        return this._w
      }
      set w(ee) {
        this._w = ee, this._isDirty = !0
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = ee, this._y = Me, this._z = Pe, this._w = Be
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let ee = Ue(this._x);
        return ee = 397 * ee ^ Ue(this._y), ee = 397 * ee ^ Ue(this._z), ee = 397 * ee ^ Ue(this._w), ee
      }
      GEe() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ee, Me) {
        return void 0 === Me && (Me = 0), ee[Me] = this._x, ee[Me + 1] = this._y, ee[Me + 2] = this._z, ee[Me + 3] = this._w, this
      }
      sU(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ie.FromArrayToRef(ee, Me, this), this
      }
      addInPlace(ee) {
        return this.x += ee._x, this.y += ee._y, this.z += ee._z, this.w += ee._w, this
      }
      addInPlaceFromFloats(ee, Me, Pe, Be) {
        return this.x += ee, this.y += Me, this.z += Pe, this.w += Be, this
      }
      add(ee) {
        return new ie(this._x + ee.x, this._y + ee.y, this._z + ee.z, this._w + ee.w)
      }
      addToRef(ee, Me) {
        return Me.x = this._x + ee.x, Me.y = this._y + ee.y, Me.z = this._z + ee.z, Me.w = this._w + ee.w, Me
      }
      wFe(ee) {
        return this.x -= ee.x, this.y -= ee.y, this.z -= ee.z, this.w -= ee.w, this
      }
      subtract(ee) {
        return new ie(this._x - ee.x, this._y - ee.y, this._z - ee.z, this._w - ee.w)
      }
      subtractToRef(ee, Me) {
        return Me.x = this._x - ee.x, Me.y = this._y - ee.y, Me.z = this._z - ee.z, Me.w = this._w - ee.w, Me
      }
      subtractFromFloats(ee, Me, Pe, Be) {
        return new ie(this._x - ee, this._y - Me, this._z - Pe, this._w - Be)
      }
      subtractFromFloatsToRef(ee, Me, Pe, Be, fe) {
        return fe.x = this._x - ee, fe.y = this._y - Me, fe.z = this._z - Pe, fe.w = this._w - Be, fe
      }
      ei() {
        return new ie(-this._x, -this._y, -this._z, -this._w)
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
        return new ie(this._x * ee, this._y * ee, this._z * ee, this._w * ee)
      }
      scaleToRef(ee, Me) {
        return Me.x = this._x * ee, Me.y = this._y * ee, Me.z = this._z * ee, Me.w = this._w * ee, Me
      }
      scaleAndAddToRef(ee, Me) {
        return Me.x += this._x * ee, Me.y += this._y * ee, Me.z += this._z * ee, Me.w += this._w * ee, Me
      }
      equals(ee) {
        return ee && this._x === ee.x && this._y === ee.y && this._z === ee.z && this._w === ee.w
      }
      equalsWithEpsilon(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.e;
        return ee && (0, Qe.WithinEpsilon)(this._x, ee.x, Me) && (0, Qe.WithinEpsilon)(this._y, ee.y, Me) && (0, Qe.WithinEpsilon)(this._z, ee.z, Me) && (0, Qe.WithinEpsilon)(this._w, ee.w, Me)
      }
      Fge(ee, Me, Pe, Be) {
        return this._x === ee && this._y === Me && this._z === Pe && this._w === Be
      }
      multiplyInPlace(ee) {
        return this.x *= ee.x, this.y *= ee.y, this.z *= ee.z, this.w *= ee.w, this
      }
      multiply(ee) {
        return new ie(this._x * ee.x, this._y * ee.y, this._z * ee.z, this._w * ee.w)
      }
      multiplyToRef(ee, Me) {
        return Me.x = this._x * ee.x, Me.y = this._y * ee.y, Me.z = this._z * ee.z, Me.w = this._w * ee.w, Me
      }
      multiplyByFloats(ee, Me, Pe, Be) {
        return new ie(this._x * ee, this._y * Me, this._z * Pe, this._w * Be)
      }
      divide(ee) {
        return new ie(this._x / ee.x, this._y / ee.y, this._z / ee.z, this._w / ee.w)
      }
      divideToRef(ee, Me) {
        return Me.x = this._x / ee.x, Me.y = this._y / ee.y, Me.z = this._z / ee.z, Me.w = this._w / ee.w, Me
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
      minimizeInPlaceFromFloats(ee, Me, Pe, Be) {
        return this.x = Math.min(ee, this._x), this.y = Math.min(Me, this._y), this.z = Math.min(Pe, this._z), this.w = Math.min(Be, this._w), this
      }
      maximizeInPlaceFromFloats(ee, Me, Pe, Be) {
        return this.x = Math.max(ee, this._x), this.y = Math.max(Me, this._y), this.z = Math.max(Pe, this._z), this.w = Math.max(Be, this._w), this
      }
      floorToRef(ee) {
        return ee.x = Math.floor(this._x), ee.y = Math.floor(this._y), ee.z = Math.floor(this._z), ee.w = Math.floor(this._w), ee
      }
      floor() {
        return new ie(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(ee) {
        return ee.x = this._x - Math.floor(this._x), ee.y = this._y - Math.floor(this._y), ee.z = this._z - Math.floor(this._z), ee.w = this._w - Math.floor(this._w), ee
      }
      fract() {
        return new ie(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
        return this.normalizeToRef(new ie)
      }
      normalizeToRef(ee) {
        const Me = this.length();
        return 0 === Me || 1 === Me ? (ee.x = this._x, ee.y = this._y, ee.z = this._z, ee.w = this._w, ee) : this.scaleToRef(1 / Me, ee)
      }
      toVector3() {
        return new ke(this._x, this._y, this._z)
      }
      clone() {
        return new ie(this._x, this._y, this._z, this._w)
      }
      tV(ee) {
        return this.x = ee.x, this.y = ee.y, this.z = ee.z, this.w = ee.w, this
      }
      FPe(ee, Me, Pe, Be) {
        return this.x = ee, this.y = Me, this.z = Pe, this.w = Be, this
      }
      set(ee, Me, Pe, Be) {
        return this.FPe(ee, Me, Pe, Be)
      }
      XMe(ee) {
        return this.x = this.y = this.z = this.w = ee, this
      }
      dot(ee) {
        return this._x * ee.x + this._y * ee.y + this._z * ee.z + this._w * ee.w
      }
      static FromArray(ee, Me) {
        return Me || (Me = 0), new ie(ee[Me], ee[Me + 1], ee[Me + 2], ee[Me + 3])
      }
      static FromArrayToRef(ee, Me, Pe) {
        return Pe.x = ee[Me], Pe.y = ee[Me + 1], Pe.z = ee[Me + 2], Pe.w = ee[Me + 3], Pe
      }
      static FromFloatArrayToRef(ee, Me, Pe) {
        return ie.FromArrayToRef(ee, Me, Pe), Pe
      }
      static FromFloatsToRef(ee, Me, Pe, Be, fe) {
        return fe.x = ee, fe.y = Me, fe.z = Pe, fe.w = Be, fe
      }
      static Zero() {
        return new ie(0, 0, 0, 0)
      }
      static One() {
        return new ie(1, 1, 1, 1)
      }
      static Random() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ie((0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me))
      }
      static RandomToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        return Pe.x = (0, Qe.RandomRange)(ee, Me), Pe.y = (0, Qe.RandomRange)(ee, Me), Pe.z = (0, Qe.RandomRange)(ee, Me), Pe.w = (0, Qe.RandomRange)(ee, Me), Pe
      }
      static Clamp(ee, Me, Pe) {
        return ie.ClampToRef(ee, Me, Pe, new ie)
      }
      static ClampToRef(ee, Me, Pe, Be) {
        return Be.x = (0, Qe.Clamp)(ee.x, Me.x, Pe.x), Be.y = (0, Qe.Clamp)(ee.y, Me.y, Pe.y), Be.z = (0, Qe.Clamp)(ee.z, Me.z, Pe.z), Be.w = (0, Qe.Clamp)(ee.w, Me.w, Pe.w), Be
      }
      static CheckExtends(ee, Me, Pe) {
        Me.minimizeInPlace(ee), Pe.maximizeInPlace(ee)
      }
      static get ZeroReadOnly() {
        return ie._ZeroReadOnly
      }
      static Normalize(ee) {
        return ie.NormalizeToRef(ee, new ie)
      }
      static NormalizeToRef(ee, Me) {
        return ee.normalizeToRef(Me), Me
      }
      static Minimize(ee, Me) {
        const Pe = new ie;
        return Pe.tV(ee), Pe.minimizeInPlace(Me), Pe
      }
      static Maximize(ee, Me) {
        const Pe = new ie;
        return Pe.tV(ee), Pe.maximizeInPlace(Me), Pe
      }
      static Distance(ee, Me) {
        return Math.sqrt(ie.DistanceSquared(ee, Me))
      }
      static DistanceSquared(ee, Me) {
        const Pe = ee.x - Me.x,
          Be = ee.y - Me.y,
          fe = ee.z - Me.z,
          Ee = ee.w - Me.w;
        return Pe * Pe + Be * Be + fe * fe + Ee * Ee
      }
      static Center(ee, Me) {
        return ie.CenterToRef(ee, Me, new ie)
      }
      static CenterToRef(ee, Me, Pe) {
        return Pe.x = (ee.x + Me.x) / 2, Pe.y = (ee.y + Me.y) / 2, Pe.z = (ee.z + Me.z) / 2, Pe.w = (ee.w + Me.w) / 2, Pe
      }
      static TransformCoordinates(ee, Me) {
        return ie.TransformCoordinatesToRef(ee, Me, new ie)
      }
      static TransformCoordinatesToRef(ee, Me, Pe) {
        return ie.TransformCoordinatesFromFloatsToRef(ee._x, ee._y, ee._z, Me, Pe), Pe
      }
      static TransformCoordinatesFromFloatsToRef(ee, Me, Pe, Be, fe) {
        const Ee = Be.m,
          Ne = ee * Ee[0] + Me * Ee[4] + Pe * Ee[8] + Ee[12],
          Qe = ee * Ee[1] + Me * Ee[5] + Pe * Ee[9] + Ee[13],
          Fe = ee * Ee[2] + Me * Ee[6] + Pe * Ee[10] + Ee[14],
          ge = ee * Ee[3] + Me * Ee[7] + Pe * Ee[11] + Ee[15];
        return fe.x = Ne, fe.y = Qe, fe.z = Fe, fe.w = ge, fe
      }
      static TransformNormal(ee, Me) {
        return ie.TransformNormalToRef(ee, Me, new ie)
      }
      static TransformNormalToRef(ee, Me, Pe) {
        const Be = Me.m,
          fe = ee.x * Be[0] + ee.y * Be[4] + ee.z * Be[8],
          Ee = ee.x * Be[1] + ee.y * Be[5] + ee.z * Be[9],
          Ne = ee.x * Be[2] + ee.y * Be[6] + ee.z * Be[10];
        return Pe.x = fe, Pe.y = Ee, Pe.z = Ne, Pe.w = ee.w, Pe
      }
      static TransformNormalFromFloatsToRef(ee, Me, Pe, Be, fe, Ee) {
        const Ne = fe.m;
        return Ee.x = ee * Ne[0] + Me * Ne[4] + Pe * Ne[8], Ee.y = ee * Ne[1] + Me * Ne[5] + Pe * Ne[9], Ee.z = ee * Ne[2] + Me * Ne[6] + Pe * Ne[10], Ee.w = Be, Ee
      }
      static FromVector3(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ie(ee._x, ee._y, ee._z, Me)
      }
      static Dot(ee, Me) {
        return ee.x * Me.x + ee.y * Me.y + ee.z * Me.z + ee.w * Me.w
      }
    }
    ie._V8PerformanceHack = new ie(.5, .5, .5, .5), ie._ZeroReadOnly = ie.Zero();
    class de {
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
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = ee, this._y = Me, this._z = Pe, this._w = Be
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let ee = Ue(this._x);
        return ee = 397 * ee ^ Ue(this._y), ee = 397 * ee ^ Ue(this._z), ee = 397 * ee ^ Ue(this._w), ee
      }
      GEe() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Me] = this._x, ee[Me + 1] = this._y, ee[Me + 2] = this._z, ee[Me + 3] = this._w, this
      }
      sU(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return de.FromArrayToRef(ee, Me, this)
      }
      equals(ee) {
        return ee && this._x === ee._x && this._y === ee._y && this._z === ee._z && this._w === ee._w
      }
      equalsWithEpsilon(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.e;
        return ee && (0, Qe.WithinEpsilon)(this._x, ee._x, Me) && (0, Qe.WithinEpsilon)(this._y, ee._y, Me) && (0, Qe.WithinEpsilon)(this._z, ee._z, Me) && (0, Qe.WithinEpsilon)(this._w, ee._w, Me)
      }
      isApprox(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.e;
        return ee && ((0, Qe.WithinEpsilon)(this._x, ee._x, Me) && (0, Qe.WithinEpsilon)(this._y, ee._y, Me) && (0, Qe.WithinEpsilon)(this._z, ee._z, Me) && (0, Qe.WithinEpsilon)(this._w, ee._w, Me) || (0, Qe.WithinEpsilon)(this._x, -ee._x, Me) && (0, Qe.WithinEpsilon)(this._y, -ee._y, Me) && (0, Qe.WithinEpsilon)(this._z, -ee._z, Me) && (0, Qe.WithinEpsilon)(this._w, -ee._w, Me))
      }
      clone() {
        return new de(this._x, this._y, this._z, this._w)
      }
      tV(ee) {
        return this._x = ee._x, this._y = ee._y, this._z = ee._z, this._w = ee._w, this._isDirty = !0, this
      }
      FPe(ee, Me, Pe, Be) {
        return this._x = ee, this._y = Me, this._z = Pe, this._w = Be, this._isDirty = !0, this
      }
      set(ee, Me, Pe, Be) {
        return this.FPe(ee, Me, Pe, Be)
      }
      XMe(ee) {
        return this.FPe(ee, ee, ee, ee)
      }
      add(ee) {
        return new de(this._x + ee._x, this._y + ee._y, this._z + ee._z, this._w + ee._w)
      }
      addInPlace(ee) {
        return this._x += ee._x, this._y += ee._y, this._z += ee._z, this._w += ee._w, this._isDirty = !0, this
      }
      addToRef(ee, Me) {
        return Me._x = this._x + ee._x, Me._y = this._y + ee._y, Me._z = this._z + ee._z, Me._w = this._w + ee._w, Me._isDirty = !0, Me
      }
      addInPlaceFromFloats(ee, Me, Pe, Be) {
        return this._x += ee, this._y += Me, this._z += Pe, this._w += Be, this._isDirty = !0, this
      }
      subtractToRef(ee, Me) {
        return Me._x = this._x - ee._x, Me._y = this._y - ee._y, Me._z = this._z - ee._z, Me._w = this._w - ee._w, Me._isDirty = !0, Me
      }
      subtractFromFloats(ee, Me, Pe, Be) {
        return this.subtractFromFloatsToRef(ee, Me, Pe, Be, new de)
      }
      subtractFromFloatsToRef(ee, Me, Pe, Be, fe) {
        return fe._x = this._x - ee, fe._y = this._y - Me, fe._z = this._z - Pe, fe._w = this._w - Be, fe._isDirty = !0, fe
      }
      subtract(ee) {
        return new de(this._x - ee._x, this._y - ee._y, this._z - ee._z, this._w - ee._w)
      }
      wFe(ee) {
        return this._x -= ee._x, this._y -= ee._y, this._z -= ee._z, this._w -= ee._w, this._isDirty = !0, this
      }
      scale(ee) {
        return new de(this._x * ee, this._y * ee, this._z * ee, this._w * ee)
      }
      scaleToRef(ee, Me) {
        return Me._x = this._x * ee, Me._y = this._y * ee, Me._z = this._z * ee, Me._w = this._w * ee, Me._isDirty = !0, Me
      }
      scaleInPlace(ee) {
        return this._x *= ee, this._y *= ee, this._z *= ee, this._w *= ee, this._isDirty = !0, this
      }
      scaleAndAddToRef(ee, Me) {
        return Me._x += this._x * ee, Me._y += this._y * ee, Me._z += this._z * ee, Me._w += this._w * ee, Me._isDirty = !0, Me
      }
      multiply(ee) {
        const Me = new de(0, 0, 0, 1);
        return this.multiplyToRef(ee, Me), Me
      }
      multiplyToRef(ee, Me) {
        const Pe = this._x * ee._w + this._y * ee._z - this._z * ee._y + this._w * ee._x,
          Be = -this._x * ee._z + this._y * ee._w + this._z * ee._x + this._w * ee._y,
          fe = this._x * ee._y - this._y * ee._x + this._z * ee._w + this._w * ee._z,
          Ee = -this._x * ee._x - this._y * ee._y - this._z * ee._z + this._w * ee._w;
        return Me.FPe(Pe, Be, fe, Ee), Me
      }
      multiplyInPlace(ee) {
        return this.multiplyToRef(ee, this)
      }
      multiplyByFloats(ee, Me, Pe, Be) {
        return this._x *= ee, this._y *= Me, this._z *= Pe, this._w *= Be, this._isDirty = !0, this
      }
      divide(ee) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(ee, Me) {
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
      ei() {
        return this.negateToRef(new de)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(ee) {
        return ee._x = -this._x, ee._y = -this._y, ee._z = -this._z, ee._w = -this._w, ee._isDirty = !0, ee
      }
      Fge(ee, Me, Pe, Be) {
        return this._x === ee && this._y === Me && this._z === Pe && this._w === Be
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
        return ee.FPe(-this._x, -this._y, -this._z, this._w), ee
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new de(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const ee = this.conjugate(),
          Me = this.lengthSquared();
        return 0 == Me || 1 == Me || ee.scaleInPlace(1 / Me), ee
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
        const ee = new de(0, 0, 0, 1);
        return this.normalizeToRef(ee), ee
      }
      normalizeToRef(ee) {
        const Me = this.length();
        return 0 === Me || 1 === Me ? ee.FPe(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Me, ee)
      }
      toEulerAngles() {
        const ee = ke.Zero();
        return this.toEulerAnglesToRef(ee), ee
      }
      toEulerAnglesToRef(ee) {
        const Me = this._z,
          Pe = this._x,
          Be = this._y,
          fe = this._w,
          Ee = Be * Me - Pe * fe,
          Ne = .4999999;
        if (Ee < -Ne) ee._y = 2 * Math.atan2(Be, fe), ee._x = Math.PI / 2, ee._z = 0, ee._isDirty = !0;
        else if (Ee > Ne) ee._y = 2 * Math.atan2(Be, fe), ee._x = -Math.PI / 2, ee._z = 0, ee._isDirty = !0;
        else {
          const Ne = fe * fe,
            Qe = Me * Me,
            Fe = Pe * Pe,
            ge = Be * Be;
          ee._z = Math.atan2(2 * (Pe * Be + Me * fe), -Qe - Fe + ge + Ne), ee._x = Math.asin(-2 * Ee), ee._y = Math.atan2(2 * (Me * Pe + Be * fe), Qe - Fe - ge + Ne), ee._isDirty = !0
        }
        return ee
      }
      toAlphaBetaGammaToRef(ee) {
        const Me = this._z,
          Pe = this._x,
          Be = this._y,
          fe = this._w,
          Ee = Math.sqrt(Pe * Pe + Be * Be),
          Ne = Math.sqrt(Me * Me + fe * fe),
          Qe = 2 * Math.atan2(Ee, Ne),
          Fe = 2 * Math.atan2(Me, fe),
          ge = 2 * Math.atan2(Be, Pe),
          Ue = (Fe + ge) / 2,
          Ke = (Fe - ge) / 2;
        return ee.set(Ke, Qe, Ue), ee
      }
      toRotationMatrix(ee) {
        return me.FromQuaternionToRef(this, ee), ee
      }
      fromRotationMatrix(ee) {
        return de.FromRotationMatrixToRef(ee, this), this
      }
      dot(ee) {
        return this._x * ee._x + this._y * ee._y + this._z * ee._z + this._w * ee._w
      }
      toAxisAngle() {
        const ee = ke.Zero();
        return {
          axis: ee,
          angle: this.toAxisAngleToRef(ee)
        }
      }
      toAxisAngleToRef(ee) {
        let Me;
        const Pe = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          Be = this._w;
        return Pe > 0 ? (Me = 2 * Math.atan2(Pe, Be), ee.set(this._x / Pe, this._y / Pe, this._z / Pe)) : (Me = 0, ee.set(1, 0, 0)), Me
      }
      static FromRotationMatrix(ee) {
        const Me = new de;
        return de.FromRotationMatrixToRef(ee, Me), Me
      }
      static FromRotationMatrixToRef(ee, Me) {
        const Pe = ee.m,
          Be = Pe[0],
          fe = Pe[4],
          Ee = Pe[8],
          Ne = Pe[1],
          Qe = Pe[5],
          Fe = Pe[9],
          ge = Pe[2],
          Ue = Pe[6],
          Ke = Pe[10],
          ke = Be + Qe + Ke;
        let ie;
        return ke > 0 ? (ie = .5 / Math.sqrt(ke + 1), Me._w = .25 / ie, Me._x = (Ue - Fe) * ie, Me._y = (Ee - ge) * ie, Me._z = (Ne - fe) * ie, Me._isDirty = !0) : Be > Qe && Be > Ke ? (ie = 2 * Math.sqrt(1 + Be - Qe - Ke), Me._w = (Ue - Fe) / ie, Me._x = .25 * ie, Me._y = (fe + Ne) / ie, Me._z = (Ee + ge) / ie, Me._isDirty = !0) : Qe > Ke ? (ie = 2 * Math.sqrt(1 + Qe - Be - Ke), Me._w = (Ee - ge) / ie, Me._x = (fe + Ne) / ie, Me._y = .25 * ie, Me._z = (Fe + Ue) / ie, Me._isDirty = !0) : (ie = 2 * Math.sqrt(1 + Ke - Be - Qe), Me._w = (Ne - fe) / ie, Me._x = (Ee + ge) / ie, Me._y = (Fe + Ue) / ie, Me._z = .25 * ie, Me._isDirty = !0), Me
      }
      static Dot(ee, Me) {
        return ee._x * Me._x + ee._y * Me._y + ee._z * Me._z + ee._w * Me._w
      }
      static AreClose(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const Be = de.Dot(ee, Me);
        return 1 - Be * Be <= Pe
      }
      static SmoothToRef(ee, Me, Pe, Be, fe) {
        let Ee = 0 === Be ? 1 : Pe / Be;
        return Ee = (0, Qe.Clamp)(Ee, 0, 1), de.SlerpToRef(ee, Me, Ee, fe), fe
      }
      static Zero() {
        return new de(0, 0, 0, 0)
      }
      static Inverse(ee) {
        return new de(-ee._x, -ee._y, -ee._z, ee._w)
      }
      static InverseToRef(ee, Me) {
        return Me.set(-ee._x, -ee._y, -ee._z, ee._w), Me
      }
      static Identity() {
        return new de(0, 0, 0, 1)
      }
      static IsIdentity(ee) {
        return ee && 0 === ee._x && 0 === ee._y && 0 === ee._z && 1 === ee._w
      }
      static RotationAxis(ee, Me) {
        return de.RotationAxisToRef(ee, Me, new de)
      }
      static RotationAxisToRef(ee, Me, Pe) {
        Pe._w = Math.cos(Me / 2);
        const Be = Math.sin(Me / 2) / ee.length();
        return Pe._x = ee._x * Be, Pe._y = ee._y * Be, Pe._z = ee._z * Be, Pe._isDirty = !0, Pe
      }
      static FromArray(ee, Me) {
        return Me || (Me = 0), new de(ee[Me], ee[Me + 1], ee[Me + 2], ee[Me + 3])
      }
      static FromArrayToRef(ee, Me, Pe) {
        return Pe._x = ee[Me], Pe._y = ee[Me + 1], Pe._z = ee[Me + 2], Pe._w = ee[Me + 3], Pe._isDirty = !0, Pe
      }
      static FromFloatsToRef(ee, Me, Pe, Be, fe) {
        return fe.FPe(ee, Me, Pe, Be), fe
      }
      static FromEulerAngles(ee, Me, Pe) {
        const Be = new de;
        return de.RotationYawPitchRollToRef(Me, ee, Pe, Be), Be
      }
      static FromEulerAnglesToRef(ee, Me, Pe, Be) {
        return de.RotationYawPitchRollToRef(Me, ee, Pe, Be), Be
      }
      static FromEulerVector(ee) {
        const Me = new de;
        return de.RotationYawPitchRollToRef(ee._y, ee._x, ee._z, Me), Me
      }
      static FromEulerVectorToRef(ee, Me) {
        return de.RotationYawPitchRollToRef(ee._y, ee._x, ee._z, Me), Me
      }
      static FromUnitVectorsToRef(ee, Me, Pe) {
        let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Be.e;
        const Ee = ke.Dot(ee, Me) + 1;
        return Ee < fe ? Math.abs(ee.x) > Math.abs(ee.z) ? Pe.set(-ee.y, ee.x, 0, 0) : Pe.set(0, -ee.z, ee.y, 0) : (ke.CrossToRef(ee, Me, Re.qd[0]), Pe.set(Re.qd[0].x, Re.qd[0].y, Re.qd[0].z, Ee)), Pe.normalize()
      }
      static RotationYawPitchRoll(ee, Me, Pe) {
        const Be = new de;
        return de.RotationYawPitchRollToRef(ee, Me, Pe, Be), Be
      }
      static RotationYawPitchRollToRef(ee, Me, Pe, Be) {
        const fe = .5 * Pe,
          Ee = .5 * Me,
          Ne = .5 * ee,
          Qe = Math.sin(fe),
          Fe = Math.cos(fe),
          ge = Math.sin(Ee),
          Ue = Math.cos(Ee),
          Ke = Math.sin(Ne),
          ke = Math.cos(Ne);
        return Be._x = ke * ge * Fe + Ke * Ue * Qe, Be._y = Ke * Ue * Fe - ke * ge * Qe, Be._z = ke * Ue * Qe - Ke * ge * Fe, Be._w = ke * Ue * Fe + Ke * ge * Qe, Be._isDirty = !0, Be
      }
      static RotationAlphaBetaGamma(ee, Me, Pe) {
        const Be = new de;
        return de.RotationAlphaBetaGammaToRef(ee, Me, Pe, Be), Be
      }
      static RotationAlphaBetaGammaToRef(ee, Me, Pe, Be) {
        const fe = .5 * (Pe + ee),
          Ee = .5 * (Pe - ee),
          Ne = .5 * Me;
        return Be._x = Math.cos(Ee) * Math.sin(Ne), Be._y = Math.sin(Ee) * Math.sin(Ne), Be._z = Math.sin(fe) * Math.cos(Ne), Be._w = Math.cos(fe) * Math.cos(Ne), Be._isDirty = !0, Be
      }
      static RotationQuaternionFromAxis(ee, Me, Pe) {
        const Be = new de(0, 0, 0, 0);
        return de.RotationQuaternionFromAxisToRef(ee, Me, Pe, Be), Be
      }
      static RotationQuaternionFromAxisToRef(ee, Me, Pe, Be) {
        const fe = Oe.Matrix[0];
        return ee = ee.normalizeToRef(Oe.qd[0]), Me = Me.normalizeToRef(Oe.qd[1]), Pe = Pe.normalizeToRef(Oe.qd[2]), me.FromXYZAxesToRef(ee, Me, Pe, fe), de.FromRotationMatrixToRef(fe, Be), Be
      }
      static FromLookDirectionLH(ee, Me) {
        const Pe = new de;
        return de.FromLookDirectionLHToRef(ee, Me, Pe), Pe
      }
      static FromLookDirectionLHToRef(ee, Me, Pe) {
        const Be = Oe.Matrix[0];
        return me.LookDirectionLHToRef(ee, Me, Be), de.FromRotationMatrixToRef(Be, Pe), Pe
      }
      static FromLookDirectionRH(ee, Me) {
        const Pe = new de;
        return de.FromLookDirectionRHToRef(ee, Me, Pe), Pe
      }
      static FromLookDirectionRHToRef(ee, Me, Pe) {
        const Be = Oe.Matrix[0];
        return me.LookDirectionRHToRef(ee, Me, Be), de.FromRotationMatrixToRef(Be, Pe)
      }
      static Slerp(ee, Me, Pe) {
        const Be = de.Identity();
        return de.SlerpToRef(ee, Me, Pe, Be), Be
      }
      static SlerpToRef(ee, Me, Pe, Be) {
        let fe, Ee, Ne = ee._x * Me._x + ee._y * Me._y + ee._z * Me._z + ee._w * Me._w,
          Qe = !1;
        if (Ne < 0 && (Qe = !0, Ne = -Ne), Ne > .999999) Ee = 1 - Pe, fe = Qe ? -Pe : Pe;
        else {
          const ee = Math.acos(Ne),
            Me = 1 / Math.sin(ee);
          Ee = Math.sin((1 - Pe) * ee) * Me, fe = Qe ? -Math.sin(Pe * ee) * Me : Math.sin(Pe * ee) * Me
        }
        return Be._x = Ee * ee._x + fe * Me._x, Be._y = Ee * ee._y + fe * Me._y, Be._z = Ee * ee._z + fe * Me._z, Be._w = Ee * ee._w + fe * Me._w, Be._isDirty = !0, Be
      }
      static Hermite(ee, Me, Pe, Be, fe) {
        const Ee = fe * fe,
          Ne = fe * Ee,
          Qe = 2 * Ne - 3 * Ee + 1,
          Fe = -2 * Ne + 3 * Ee,
          ge = Ne - 2 * Ee + fe,
          Ue = Ne - Ee,
          Ke = ee._x * Qe + Pe._x * Fe + Me._x * ge + Be._x * Ue,
          ke = ee._y * Qe + Pe._y * Fe + Me._y * ge + Be._y * Ue,
          ie = ee._z * Qe + Pe._z * Fe + Me._z * ge + Be._z * Ue,
          me = ee._w * Qe + Pe._w * Fe + Me._w * ge + Be._w * Ue;
        return new de(Ke, ke, ie, me)
      }
      static Hermite1stDerivative(ee, Me, Pe, Be, fe) {
        const Ee = new de;
        return this.Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee), Ee
      }
      static Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee) {
        const Ne = fe * fe;
        return Ee._x = 6 * (Ne - fe) * ee._x + (3 * Ne - 4 * fe + 1) * Me._x + 6 * (-Ne + fe) * Pe._x + (3 * Ne - 2 * fe) * Be._x, Ee._y = 6 * (Ne - fe) * ee._y + (3 * Ne - 4 * fe + 1) * Me._y + 6 * (-Ne + fe) * Pe._y + (3 * Ne - 2 * fe) * Be._y, Ee._z = 6 * (Ne - fe) * ee._z + (3 * Ne - 4 * fe + 1) * Me._z + 6 * (-Ne + fe) * Pe._z + (3 * Ne - 2 * fe) * Be._z, Ee._w = 6 * (Ne - fe) * ee._w + (3 * Ne - 4 * fe + 1) * Me._w + 6 * (-Ne + fe) * Pe._w + (3 * Ne - 2 * fe) * Be._w, Ee._isDirty = !0, Ee
      }
      static Normalize(ee) {
        const Me = de.Zero();
        return de.NormalizeToRef(ee, Me), Me
      }
      static NormalizeToRef(ee, Me) {
        return ee.normalizeToRef(Me), Me
      }
      static Clamp(ee, Me, Pe) {
        const Be = new de;
        return de.ClampToRef(ee, Me, Pe, Be), Be
      }
      static ClampToRef(ee, Me, Pe, Be) {
        return Be.FPe((0, Qe.Clamp)(ee.x, Me.x, Pe.x), (0, Qe.Clamp)(ee.y, Me.y, Pe.y), (0, Qe.Clamp)(ee.z, Me.z, Pe.z), (0, Qe.Clamp)(ee.w, Me.w, Pe.w))
      }
      static Random() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new de((0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me))
      }
      static RandomToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).FPe((0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me), (0, Qe.RandomRange)(ee, Me))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(ee, Me) {
        return Math.sqrt(de.DistanceSquared(ee, Me))
      }
      static DistanceSquared(ee, Me) {
        const Pe = ee.x - Me.x,
          Be = ee.y - Me.y,
          fe = ee.z - Me.z,
          Ee = ee.w - Me.w;
        return Pe * Pe + Be * Be + fe * fe + Ee * Ee
      }
      static Center(ee, Me) {
        return de.CenterToRef(ee, Me, de.Zero())
      }
      static CenterToRef(ee, Me, Pe) {
        return Pe.FPe((ee.x + Me.x) / 2, (ee.y + Me.y) / 2, (ee.z + Me.z) / 2, (ee.w + Me.w) / 2)
      }
    }
    de._V8PerformanceHack = new de(.5, .5, .5, .5);
    class me {
      static get Use64Bits() {
        return Ee.b.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = Fe.k._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = ee, this._isIdentity3x2 = ee || Pe, this._isIdentityDirty = !this._isIdentity && Me, this._isIdentity3x2Dirty = !this._isIdentity3x2 && Be
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Ee.b.MatrixTrackPrecisionChange && Ee.b.MatrixTrackedMatrices.push(this), this._m = new Ee.b.MatrixCurrentType(16), this.markAsUpdated()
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
          Me = ee[0],
          Pe = ee[1],
          Be = ee[2],
          fe = ee[3],
          Ee = ee[4],
          Ne = ee[5],
          Qe = ee[6],
          Fe = ee[7],
          ge = ee[8],
          Ue = ee[9],
          Ke = ee[10],
          ke = ee[11],
          ie = ee[12],
          de = ee[13],
          me = ee[14],
          Oe = ee[15],
          Re = Ke * Oe - me * ke,
          ue = Ue * Oe - de * ke,
          Ze = Ue * me - de * Ke,
          Se = ge * Oe - ie * ke,
          re = ge * me - Ke * ie,
          Ie = ge * de - ie * Ue;
        return Me * +(Ne * Re - Qe * ue + Fe * Ze) + Pe * -(Ee * Re - Qe * Se + Fe * re) + Be * +(Ee * ue - Ne * Se + Fe * Ie) + fe * -(Ee * Ze - Ne * re + Qe * Ie)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!ee) return this._m;
        const Pe = this._m;
        for (let Be = 0; Be < 16; Be++) ee[Me + Be] = Pe[Be];
        return this
      }
      GEe() {
        return this._m
      }
      sU(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return me.FromArrayToRef(ee, Me, this)
      }
      FPe() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return me.FromArrayToRef(Me, 0, this)
      }
      set() {
        const ee = this._m;
        for (let Me = 0; Me < 16; Me++) ee[Me] = Me < 0 || arguments.length <= Me ? void 0 : arguments[Me];
        return this.markAsUpdated(), this
      }
      XMe(ee) {
        const Me = this._m;
        for (let Pe = 0; Pe < 16; Pe++) Me[Pe] = ee;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return me.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(ee) {
        const Me = new me;
        return this.addToRef(ee, Me), Me
      }
      addToRef(ee, Me) {
        const Pe = this._m,
          Be = Me._m,
          fe = ee.m;
        for (let Ee = 0; Ee < 16; Ee++) Be[Ee] = Pe[Ee] + fe[Ee];
        return Me.markAsUpdated(), Me
      }
      addToSelf(ee) {
        const Me = this._m,
          Pe = ee.m;
        return Me[0] += Pe[0], Me[1] += Pe[1], Me[2] += Pe[2], Me[3] += Pe[3], Me[4] += Pe[4], Me[5] += Pe[5], Me[6] += Pe[6], Me[7] += Pe[7], Me[8] += Pe[8], Me[9] += Pe[9], Me[10] += Pe[10], Me[11] += Pe[11], Me[12] += Pe[12], Me[13] += Pe[13], Me[14] += Pe[14], Me[15] += Pe[15], this.markAsUpdated(), this
      }
      addInPlace(ee) {
        const Me = this._m,
          Pe = ee.m;
        for (let Be = 0; Be < 16; Be++) Me[Be] += Pe[Be];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const ee = this._m;
        for (let Me = 0; Me < 16; Me++) ee[Me] += Me < 0 || arguments.length <= Me ? void 0 : arguments[Me];
        return this.markAsUpdated(), this
      }
      subtract(ee) {
        const Me = this._m,
          Pe = ee.m;
        for (let Be = 0; Be < 16; Be++) Me[Be] -= Pe[Be];
        return this.markAsUpdated(), this
      }
      subtractToRef(ee, Me) {
        const Pe = this._m,
          Be = ee.m,
          fe = Me._m;
        for (let Ee = 0; Ee < 16; Ee++) fe[Ee] = Pe[Ee] - Be[Ee];
        return Me.markAsUpdated(), Me
      }
      wFe(ee) {
        const Me = this._m,
          Pe = ee.m;
        for (let Be = 0; Be < 16; Be++) Me[Be] -= Pe[Be];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return this.subtractFromFloatsToRef(...Me, new me)
      }
      subtractFromFloatsToRef() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        const Be = Me.pop(),
          fe = this._m,
          Ee = Be._m,
          Ne = Me;
        for (let Qe = 0; Qe < 16; Qe++) Ee[Qe] = fe[Qe] - Ne[Qe];
        return Be.markAsUpdated(), Be
      }
      invertToRef(ee) {
        return !0 === this._isIdentity ? (me.IdentityToRef(ee), ee) : ((0, Fe.h)(this, ee.GEe()) ? ee.markAsUpdated() : ee.tV(this), ee)
      }
      addAtIndex(ee, Me) {
        return this._m[ee] += Me, this.markAsUpdated(), this
      }
      multiplyAtIndex(ee, Me) {
        return this._m[ee] *= Me, this.markAsUpdated(), this
      }
      setTranslationFromFloats(ee, Me, Pe) {
        return this._m[12] = ee, this._m[13] = Me, this._m[14] = Pe, this.markAsUpdated(), this
      }
      addTranslationFromFloats(ee, Me, Pe) {
        return this._m[12] += ee, this._m[13] += Me, this._m[14] += Pe, this.markAsUpdated(), this
      }
      setTranslation(ee) {
        return this.setTranslationFromFloats(ee._x, ee._y, ee._z)
      }
      getTranslation() {
        return new ke(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(ee) {
        return ee.x = this._m[12], ee.y = this._m[13], ee.z = this._m[14], ee
      }
      removeRotationAndScaling() {
        const ee = this.m;
        return me.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ee[12], ee[13], ee[14], ee[15], this), this._updateIdentityStatus(0 === ee[12] && 0 === ee[13] && 0 === ee[14] && 1 === ee[15]), this
      }
      tV(ee) {
        ee.copyToArray(this._m);
        const Me = ee;
        return this.updateFlag = Me.updateFlag, this._updateIdentityStatus(Me._isIdentity, Me._isIdentityDirty, Me._isIdentity3x2, Me._isIdentity3x2Dirty), this
      }
      copyToArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, Fe.d)(this, ee, Me), this
      }
      multiply(ee) {
        const Me = new me;
        return this.multiplyToRef(ee, Me), Me
      }
      multiplyInPlace(ee) {
        const Me = this._m,
          Pe = ee.m;
        for (let Be = 0; Be < 16; Be++) Me[Be] *= Pe[Be];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const ee = this._m;
        for (let Me = 0; Me < 16; Me++) ee[Me] *= Me < 0 || arguments.length <= Me ? void 0 : arguments[Me];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        const Be = Me.pop(),
          fe = this._m,
          Ee = Be._m,
          Ne = Me;
        for (let Qe = 0; Qe < 16; Qe++) Ee[Qe] = fe[Qe] * Ne[Qe];
        return Be.markAsUpdated(), Be
      }
      multiplyToRef(ee, Me) {
        return this._isIdentity ? (Me.tV(ee), Me) : ee._isIdentity ? (Me.tV(this), Me) : (this.multiplyToArray(ee, Me._m, 0), Me.markAsUpdated(), Me)
      }
      multiplyToArray(ee, Me, Pe) {
        return (0, Fe.m)(this, ee, Me, Pe), this
      }
      divide(ee) {
        return this.divideToRef(ee, new me)
      }
      divideToRef(ee, Me) {
        const Pe = this._m,
          Be = ee.m,
          fe = Me._m;
        for (let Ee = 0; Ee < 16; Ee++) fe[Ee] = Pe[Ee] / Be[Ee];
        return Me.markAsUpdated(), Me
      }
      divideInPlace(ee) {
        const Me = this._m,
          Pe = ee.m;
        for (let Be = 0; Be < 16; Be++) Me[Be] /= Pe[Be];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(ee) {
        const Me = this._m,
          Pe = ee.m;
        for (let Be = 0; Be < 16; Be++) Me[Be] = Math.min(Me[Be], Pe[Be]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const ee = this._m;
        for (let Me = 0; Me < 16; Me++) ee[Me] = Math.min(ee[Me], Me < 0 || arguments.length <= Me ? void 0 : arguments[Me]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(ee) {
        const Me = this._m,
          Pe = ee.m;
        for (let Be = 0; Be < 16; Be++) Me[Be] = Math.max(Me[Be], Pe[Be]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const ee = this._m;
        for (let Me = 0; Me < 16; Me++) ee[Me] = Math.max(ee[Me], Me < 0 || arguments.length <= Me ? void 0 : arguments[Me]);
        return this.markAsUpdated(), this
      }
      ei() {
        return this.negateToRef(new me)
      }
      negateInPlace() {
        const ee = this._m;
        for (let Me = 0; Me < 16; Me++) ee[Me] = -ee[Me];
        return this.markAsUpdated(), this
      }
      negateToRef(ee) {
        const Me = this._m,
          Pe = ee._m;
        for (let Be = 0; Be < 16; Be++) Pe[Be] = -Me[Be];
        return ee.markAsUpdated(), ee
      }
      equals(ee) {
        const Me = ee;
        if (!Me) return !1;
        if ((this._isIdentity || Me._isIdentity) && !this._isIdentityDirty && !Me._isIdentityDirty) return this._isIdentity && Me._isIdentity;
        const Pe = this.m,
          Be = Me.m;
        return Pe[0] === Be[0] && Pe[1] === Be[1] && Pe[2] === Be[2] && Pe[3] === Be[3] && Pe[4] === Be[4] && Pe[5] === Be[5] && Pe[6] === Be[6] && Pe[7] === Be[7] && Pe[8] === Be[8] && Pe[9] === Be[9] && Pe[10] === Be[10] && Pe[11] === Be[11] && Pe[12] === Be[12] && Pe[13] === Be[13] && Pe[14] === Be[14] && Pe[15] === Be[15]
      }
      equalsWithEpsilon(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = this._m,
          Be = ee.m;
        for (let fe = 0; fe < 16; fe++)
          if (!(0, Qe.WithinEpsilon)(Pe[fe], Be[fe], Me)) return !1;
        return !0
      }
      Fge() {
        const ee = this._m;
        for (let Me = 0; Me < 16; Me++)
          if (ee[Me] != (Me < 0 || arguments.length <= Me ? void 0 : arguments[Me])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new me)
      }
      floorToRef(ee) {
        const Me = this._m,
          Pe = ee._m;
        for (let Be = 0; Be < 16; Be++) Pe[Be] = Math.floor(Me[Be]);
        return ee.markAsUpdated(), ee
      }
      fract() {
        return this.fractToRef(new me)
      }
      fractToRef(ee) {
        const Me = this._m,
          Pe = ee._m;
        for (let Be = 0; Be < 16; Be++) Pe[Be] = Me[Be] - Math.floor(Me[Be]);
        return ee.markAsUpdated(), ee
      }
      clone() {
        const ee = new me;
        return ee.tV(this), ee
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let ee = Ue(this._m[0]);
        for (let Me = 1; Me < 16; Me++) ee = 397 * ee ^ Ue(this._m[Me]);
        return ee
      }
      decomposeToTransformNode(ee) {
        return ee.rotationQuaternion = ee.rotationQuaternion || new de, this.decompose(ee.uK, ee.rotationQuaternion, ee.position)
      }
      decompose(ee, Me, Pe, Be) {
        let fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return Pe && Pe.XMe(0), ee && ee.XMe(1), Me && Me.FPe(0, 0, 0, 1), !0;
        const Ee = this._m;
        if (Pe && Pe.FPe(Ee[12], Ee[13], Ee[14]), (ee = ee || Oe.qd[0]).x = Math.sqrt(Ee[0] * Ee[0] + Ee[1] * Ee[1] + Ee[2] * Ee[2]), ee.y = Math.sqrt(Ee[4] * Ee[4] + Ee[5] * Ee[5] + Ee[6] * Ee[6]), ee.z = Math.sqrt(Ee[8] * Ee[8] + Ee[9] * Ee[9] + Ee[10] * Ee[10]), Be) {
          const Me = (fe ? Be.absoluteScaling.x : Be.uK.x) < 0 ? -1 : 1,
            Pe = (fe ? Be.absoluteScaling.y : Be.uK.y) < 0 ? -1 : 1,
            Ee = (fe ? Be.absoluteScaling.z : Be.uK.z) < 0 ? -1 : 1;
          ee.x *= Me, ee.y *= Pe, ee.z *= Ee
        } else this.determinant() <= 0 && (ee.y *= -1);
        if (0 === ee._x || 0 === ee._y || 0 === ee._z) return Me && Me.FPe(0, 0, 0, 1), !1;
        if (Me) {
          const Pe = 1 / ee._x,
            Be = 1 / ee._y,
            fe = 1 / ee._z;
          me.FromValuesToRef(Ee[0] * Pe, Ee[1] * Pe, Ee[2] * Pe, 0, Ee[4] * Be, Ee[5] * Be, Ee[6] * Be, 0, Ee[8] * fe, Ee[9] * fe, Ee[10] * fe, 0, 0, 0, 0, 1, Oe.Matrix[0]), de.FromRotationMatrixToRef(Oe.Matrix[0], Me)
        }
        return !0
      }
      getRow(ee) {
        if (ee < 0 || ee > 3) return null;
        const Me = 4 * ee;
        return new ie(this._m[Me + 0], this._m[Me + 1], this._m[Me + 2], this._m[Me + 3])
      }
      getRowToRef(ee, Me) {
        if (ee >= 0 && ee <= 3) {
          const Pe = 4 * ee;
          Me.x = this._m[Pe + 0], Me.y = this._m[Pe + 1], Me.z = this._m[Pe + 2], Me.w = this._m[Pe + 3]
        }
        return Me
      }
      setRow(ee, Me) {
        return this.setRowFromFloats(ee, Me.x, Me.y, Me.z, Me.w)
      }
      transpose() {
        const ee = new me;
        return me.TransposeToRef(this, ee), ee
      }
      transposeToRef(ee) {
        return me.TransposeToRef(this, ee), ee
      }
      setRowFromFloats(ee, Me, Pe, Be, fe) {
        if (ee < 0 || ee > 3) return this;
        const Ee = 4 * ee;
        return this._m[Ee + 0] = Me, this._m[Ee + 1] = Pe, this._m[Ee + 2] = Be, this._m[Ee + 3] = fe, this.markAsUpdated(), this
      }
      scale(ee) {
        const Me = new me;
        return this.scaleToRef(ee, Me), Me
      }
      scaleToRef(ee, Me) {
        for (let Pe = 0; Pe < 16; Pe++) Me._m[Pe] = this._m[Pe] * ee;
        return Me.markAsUpdated(), Me
      }
      scaleAndAddToRef(ee, Me) {
        for (let Pe = 0; Pe < 16; Pe++) Me._m[Pe] += this._m[Pe] * ee;
        return Me.markAsUpdated(), Me
      }
      scaleInPlace(ee) {
        const Me = this._m;
        for (let Pe = 0; Pe < 16; Pe++) Me[Pe] *= ee;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(ee) {
        const Me = Oe.Matrix[0];
        this.invertToRef(Me), Me.transposeToRef(ee);
        const Pe = ee._m;
        return me.FromValuesToRef(Pe[0], Pe[1], Pe[2], 0, Pe[4], Pe[5], Pe[6], 0, Pe[8], Pe[9], Pe[10], 0, 0, 0, 0, 1, ee), ee
      }
      getRotationMatrix() {
        const ee = new me;
        return this.getRotationMatrixToRef(ee), ee
      }
      getRotationMatrixToRef(ee) {
        const Me = Oe.qd[0];
        if (!this.decompose(Me)) return me.IdentityToRef(ee), ee;
        const Pe = this._m,
          Be = 1 / Me._x,
          fe = 1 / Me._y,
          Ee = 1 / Me._z;
        return me.FromValuesToRef(Pe[0] * Be, Pe[1] * Be, Pe[2] * Be, 0, Pe[4] * fe, Pe[5] * fe, Pe[6] * fe, 0, Pe[8] * Ee, Pe[9] * Ee, Pe[10] * Ee, 0, 0, 0, 0, 1, ee), ee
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
        return this.multiplyToRef(ue, this), this
      }
      static FromArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = new me;
        return me.FromArrayToRef(ee, Me, Pe), Pe
      }
      static FromArrayToRef(ee, Me, Pe) {
        for (let Be = 0; Be < 16; Be++) Pe._m[Be] = ee[Be + Me];
        return Pe.markAsUpdated(), Pe
      }
      static FromFloat32ArrayToRefScaled(ee, Me, Pe, Be) {
        return Be._m[0] = ee[0 + Me] * Pe, Be._m[1] = ee[1 + Me] * Pe, Be._m[2] = ee[2 + Me] * Pe, Be._m[3] = ee[3 + Me] * Pe, Be._m[4] = ee[4 + Me] * Pe, Be._m[5] = ee[5 + Me] * Pe, Be._m[6] = ee[6 + Me] * Pe, Be._m[7] = ee[7 + Me] * Pe, Be._m[8] = ee[8 + Me] * Pe, Be._m[9] = ee[9 + Me] * Pe, Be._m[10] = ee[10 + Me] * Pe, Be._m[11] = ee[11 + Me] * Pe, Be._m[12] = ee[12 + Me] * Pe, Be._m[13] = ee[13 + Me] * Pe, Be._m[14] = ee[14 + Me] * Pe, Be._m[15] = ee[15 + Me] * Pe, Be.markAsUpdated(), Be
      }
      static get IdentityReadOnly() {
        return me._IdentityReadOnly
      }
      static FromValuesToRef(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe) {
        const Re = Oe._m;
        Re[0] = ee, Re[1] = Me, Re[2] = Pe, Re[3] = Be, Re[4] = fe, Re[5] = Ee, Re[6] = Ne, Re[7] = Qe, Re[8] = Fe, Re[9] = ge, Re[10] = Ue, Re[11] = Ke, Re[12] = ke, Re[13] = ie, Re[14] = de, Re[15] = me, Oe.markAsUpdated()
      }
      static FromValues(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, Oe) {
        const Re = new me,
          ue = Re._m;
        return ue[0] = ee, ue[1] = Me, ue[2] = Pe, ue[3] = Be, ue[4] = fe, ue[5] = Ee, ue[6] = Ne, ue[7] = Qe, ue[8] = Fe, ue[9] = ge, ue[10] = Ue, ue[11] = Ke, ue[12] = ke, ue[13] = ie, ue[14] = de, ue[15] = Oe, Re.markAsUpdated(), Re
      }
      static Compose(ee, Me, Pe) {
        const Be = new me;
        return me.ComposeToRef(ee, Me, Pe, Be), Be
      }
      static ComposeToRef(ee, Me, Pe, Be) {
        const fe = Be._m,
          Ee = Me._x,
          Ne = Me._y,
          Qe = Me._z,
          Fe = Me._w,
          ge = Ee + Ee,
          Ue = Ne + Ne,
          Ke = Qe + Qe,
          ke = Ee * ge,
          ie = Ee * Ue,
          de = Ee * Ke,
          me = Ne * Ue,
          Oe = Ne * Ke,
          Re = Qe * Ke,
          ue = Fe * ge,
          Ze = Fe * Ue,
          Se = Fe * Ke,
          re = ee._x,
          Ie = ee._y,
          De = ee._z;
        return fe[0] = (1 - (me + Re)) * re, fe[1] = (ie + Se) * re, fe[2] = (de - Ze) * re, fe[3] = 0, fe[4] = (ie - Se) * Ie, fe[5] = (1 - (ke + Re)) * Ie, fe[6] = (Oe + ue) * Ie, fe[7] = 0, fe[8] = (de + Ze) * De, fe[9] = (Oe - ue) * De, fe[10] = (1 - (ke + me)) * De, fe[11] = 0, fe[12] = Pe._x, fe[13] = Pe._y, fe[14] = Pe._z, fe[15] = 1, Be.markAsUpdated(), Be
      }
      static Identity() {
        const ee = me.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return ee._updateIdentityStatus(!0), ee
      }
      static IdentityToRef(ee) {
        return me.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, ee), ee._updateIdentityStatus(!0), ee
      }
      static Zero() {
        const ee = me.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return ee._updateIdentityStatus(!1), ee
      }
      static RotationX(ee) {
        const Me = new me;
        return me.RotationXToRef(ee, Me), Me
      }
      static Invert(ee) {
        const Me = new me;
        return ee.invertToRef(Me), Me
      }
      static RotationXToRef(ee, Me) {
        const Pe = Math.sin(ee),
          Be = Math.cos(ee);
        return me.FromValuesToRef(1, 0, 0, 0, 0, Be, Pe, 0, 0, -Pe, Be, 0, 0, 0, 0, 1, Me), Me._updateIdentityStatus(1 === Be && 0 === Pe), Me
      }
      static RotationY(ee) {
        const Me = new me;
        return me.RotationYToRef(ee, Me), Me
      }
      static RotationYToRef(ee, Me) {
        const Pe = Math.sin(ee),
          Be = Math.cos(ee);
        return me.FromValuesToRef(Be, 0, -Pe, 0, 0, 1, 0, 0, Pe, 0, Be, 0, 0, 0, 0, 1, Me), Me._updateIdentityStatus(1 === Be && 0 === Pe), Me
      }
      static RotationZ(ee) {
        const Me = new me;
        return me.RotationZToRef(ee, Me), Me
      }
      static RotationZToRef(ee, Me) {
        const Pe = Math.sin(ee),
          Be = Math.cos(ee);
        return me.FromValuesToRef(Be, Pe, 0, 0, -Pe, Be, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Me), Me._updateIdentityStatus(1 === Be && 0 === Pe), Me
      }
      static RotationAxis(ee, Me) {
        const Pe = new me;
        return me.RotationAxisToRef(ee, Me, Pe), Pe
      }
      static RotationAxisToRef(ee, Me, Pe) {
        const Be = Math.sin(-Me),
          fe = Math.cos(-Me),
          Ee = 1 - fe;
        ee = ee.normalizeToRef(Oe.qd[0]);
        const Ne = Pe._m;
        return Ne[0] = ee._x * ee._x * Ee + fe, Ne[1] = ee._x * ee._y * Ee - ee._z * Be, Ne[2] = ee._x * ee._z * Ee + ee._y * Be, Ne[3] = 0, Ne[4] = ee._y * ee._x * Ee + ee._z * Be, Ne[5] = ee._y * ee._y * Ee + fe, Ne[6] = ee._y * ee._z * Ee - ee._x * Be, Ne[7] = 0, Ne[8] = ee._z * ee._x * Ee - ee._y * Be, Ne[9] = ee._z * ee._y * Ee + ee._x * Be, Ne[10] = ee._z * ee._z * Ee + fe, Ne[11] = 0, Ne[12] = 0, Ne[13] = 0, Ne[14] = 0, Ne[15] = 1, Pe.markAsUpdated(), Pe
      }
      static RotationAlignToRef(ee, Me, Pe) {
        let fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Ee = ke.Dot(Me, ee),
          Ne = Pe._m;
        if (Ee < -1 + Be.e) Ne[0] = -1, Ne[1] = 0, Ne[2] = 0, Ne[3] = 0, Ne[4] = 0, Ne[5] = fe ? 1 : -1, Ne[6] = 0, Ne[7] = 0, Ne[8] = 0, Ne[9] = 0, Ne[10] = fe ? -1 : 1, Ne[11] = 0;
        else {
          const Pe = ke.Cross(Me, ee),
            Be = 1 / (1 + Ee);
          Ne[0] = Pe._x * Pe._x * Be + Ee, Ne[1] = Pe._y * Pe._x * Be - Pe._z, Ne[2] = Pe._z * Pe._x * Be + Pe._y, Ne[3] = 0, Ne[4] = Pe._x * Pe._y * Be + Pe._z, Ne[5] = Pe._y * Pe._y * Be + Ee, Ne[6] = Pe._z * Pe._y * Be - Pe._x, Ne[7] = 0, Ne[8] = Pe._x * Pe._z * Be - Pe._y, Ne[9] = Pe._y * Pe._z * Be + Pe._x, Ne[10] = Pe._z * Pe._z * Be + Ee, Ne[11] = 0
        }
        return Ne[12] = 0, Ne[13] = 0, Ne[14] = 0, Ne[15] = 1, Pe.markAsUpdated(), Pe
      }
      static RotationYawPitchRoll(ee, Me, Pe) {
        const Be = new me;
        return me.RotationYawPitchRollToRef(ee, Me, Pe, Be), Be
      }
      static RotationYawPitchRollToRef(ee, Me, Pe, Be) {
        return de.RotationYawPitchRollToRef(ee, Me, Pe, Oe.Quaternion[0]), Oe.Quaternion[0].toRotationMatrix(Be), Be
      }
      static Scaling(ee, Me, Pe) {
        const Be = new me;
        return me.ScalingToRef(ee, Me, Pe, Be), Be
      }
      static ScalingToRef(ee, Me, Pe, Be) {
        return me.FromValuesToRef(ee, 0, 0, 0, 0, Me, 0, 0, 0, 0, Pe, 0, 0, 0, 0, 1, Be), Be._updateIdentityStatus(1 === ee && 1 === Me && 1 === Pe), Be
      }
      static Translation(ee, Me, Pe) {
        const Be = new me;
        return me.TranslationToRef(ee, Me, Pe, Be), Be
      }
      static TranslationToRef(ee, Me, Pe, Be) {
        return me.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ee, Me, Pe, 1, Be), Be._updateIdentityStatus(0 === ee && 0 === Me && 0 === Pe), Be
      }
      static Lerp(ee, Me, Pe) {
        const Be = new me;
        return me.LerpToRef(ee, Me, Pe, Be), Be
      }
      static LerpToRef(ee, Me, Pe, Be) {
        const fe = Be._m,
          Ee = ee.m,
          Ne = Me.m;
        for (let Qe = 0; Qe < 16; Qe++) fe[Qe] = Ee[Qe] * (1 - Pe) + Ne[Qe] * Pe;
        return Be.markAsUpdated(), Be
      }
      static DecomposeLerp(ee, Me, Pe) {
        const Be = new me;
        return me.DecomposeLerpToRef(ee, Me, Pe, Be), Be
      }
      static DecomposeLerpToRef(ee, Me, Pe, Be) {
        const fe = Oe.qd[0],
          Ee = Oe.Quaternion[0],
          Ne = Oe.qd[1];
        ee.decompose(fe, Ee, Ne);
        const Qe = Oe.qd[2],
          Fe = Oe.Quaternion[1],
          ge = Oe.qd[3];
        Me.decompose(Qe, Fe, ge);
        const Ue = Oe.qd[4];
        ke.LerpToRef(fe, Qe, Pe, Ue);
        const Ke = Oe.Quaternion[2];
        de.SlerpToRef(Ee, Fe, Pe, Ke);
        const ie = Oe.qd[5];
        return ke.LerpToRef(Ne, ge, Pe, ie), me.ComposeToRef(Ue, Ke, ie, Be), Be
      }
      static LookAtLH(ee, Me, Pe) {
        const Be = new me;
        return me.LookAtLHToRef(ee, Me, Pe, Be), Be
      }
      static LookAtLHToRef(ee, Me, Pe, Be) {
        const fe = Oe.qd[0],
          Ee = Oe.qd[1],
          Ne = Oe.qd[2];
        Me.subtractToRef(ee, Ne), Ne.normalize(), ke.CrossToRef(Pe, Ne, fe);
        const Qe = fe.lengthSquared();
        0 === Qe ? fe.x = 1 : fe.normalizeFromLength(Math.sqrt(Qe)), ke.CrossToRef(Ne, fe, Ee), Ee.normalize();
        const Fe = -ke.Dot(fe, ee),
          ge = -ke.Dot(Ee, ee),
          Ue = -ke.Dot(Ne, ee);
        return me.FromValuesToRef(fe._x, Ee._x, Ne._x, 0, fe._y, Ee._y, Ne._y, 0, fe._z, Ee._z, Ne._z, 0, Fe, ge, Ue, 1, Be), Be
      }
      static LookAtRH(ee, Me, Pe) {
        const Be = new me;
        return me.LookAtRHToRef(ee, Me, Pe, Be), Be
      }
      static LookAtRHToRef(ee, Me, Pe, Be) {
        const fe = Oe.qd[0],
          Ee = Oe.qd[1],
          Ne = Oe.qd[2];
        ee.subtractToRef(Me, Ne), Ne.normalize(), ke.CrossToRef(Pe, Ne, fe);
        const Qe = fe.lengthSquared();
        0 === Qe ? fe.x = 1 : fe.normalizeFromLength(Math.sqrt(Qe)), ke.CrossToRef(Ne, fe, Ee), Ee.normalize();
        const Fe = -ke.Dot(fe, ee),
          ge = -ke.Dot(Ee, ee),
          Ue = -ke.Dot(Ne, ee);
        return me.FromValuesToRef(fe._x, Ee._x, Ne._x, 0, fe._y, Ee._y, Ne._y, 0, fe._z, Ee._z, Ne._z, 0, Fe, ge, Ue, 1, Be), Be
      }
      static LookDirectionLH(ee, Me) {
        const Pe = new me;
        return me.LookDirectionLHToRef(ee, Me, Pe), Pe
      }
      static LookDirectionLHToRef(ee, Me, Pe) {
        const Be = Oe.qd[0];
        Be.tV(ee), Be.scaleInPlace(-1);
        const fe = Oe.qd[1];
        return ke.CrossToRef(Me, Be, fe), me.FromValuesToRef(fe._x, fe._y, fe._z, 0, Me._x, Me._y, Me._z, 0, Be._x, Be._y, Be._z, 0, 0, 0, 0, 1, Pe), Pe
      }
      static LookDirectionRH(ee, Me) {
        const Pe = new me;
        return me.LookDirectionRHToRef(ee, Me, Pe), Pe
      }
      static LookDirectionRHToRef(ee, Me, Pe) {
        const Be = Oe.qd[2];
        return ke.CrossToRef(Me, ee, Be), me.FromValuesToRef(Be._x, Be._y, Be._z, 0, Me._x, Me._y, Me._z, 0, ee._x, ee._y, ee._z, 0, 0, 0, 0, 1, Pe), Pe
      }
      static OrthoLH(ee, Me, Pe, Be, fe) {
        const Ee = new me;
        return me.OrthoLHToRef(ee, Me, Pe, Be, Ee, fe), Ee
      }
      static OrthoLHToRef(ee, Me, Pe, Be, fe, Ee) {
        const Ne = 2 / ee,
          Qe = 2 / Me,
          Fe = 2 / (Be - Pe),
          ge = -(Be + Pe) / (Be - Pe);
        return me.FromValuesToRef(Ne, 0, 0, 0, 0, Qe, 0, 0, 0, 0, Fe, 0, 0, 0, ge, 1, fe), Ee && fe.multiplyToRef(ue, fe), fe._updateIdentityStatus(1 === Ne && 1 === Qe && 1 === Fe && 0 === ge), fe
      }
      static OrthoOffCenterLH(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = new me;
        return me.OrthoOffCenterLHToRef(ee, Me, Pe, Be, fe, Ee, Qe, Ne), Qe
      }
      static OrthoOffCenterLHToRef(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        const Fe = 2 / (Me - ee),
          ge = 2 / (Be - Pe),
          Ue = 2 / (Ee - fe),
          Ke = -(Ee + fe) / (Ee - fe),
          ke = (ee + Me) / (ee - Me),
          ie = (Be + Pe) / (Pe - Be);
        return me.FromValuesToRef(Fe, 0, 0, 0, 0, ge, 0, 0, 0, 0, Ue, 0, ke, ie, Ke, 1, Ne), Qe && Ne.multiplyToRef(ue, Ne), Ne.markAsUpdated(), Ne
      }
      static ObliqueOffCenterLHToRef(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
        const Ke = -Ne * Math.cos(Qe),
          ke = -Ne * Math.sin(Qe);
        return me.TranslationToRef(0, 0, -Fe, Oe.Matrix[1]), me.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Ke, ke, 1, 0, 0, 0, 0, 1, Oe.Matrix[0]), Oe.Matrix[1].multiplyToRef(Oe.Matrix[0], Oe.Matrix[0]), me.TranslationToRef(0, 0, Fe, Oe.Matrix[1]), Oe.Matrix[0].multiplyToRef(Oe.Matrix[1], Oe.Matrix[0]), me.OrthoOffCenterLHToRef(ee, Me, Pe, Be, fe, Ee, ge, Ue), Oe.Matrix[0].multiplyToRef(ge, ge), ge
      }
      static OrthoOffCenterRH(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = new me;
        return me.OrthoOffCenterRHToRef(ee, Me, Pe, Be, fe, Ee, Qe, Ne), Qe
      }
      static OrthoOffCenterRHToRef(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        return me.OrthoOffCenterLHToRef(ee, Me, Pe, Be, fe, Ee, Ne, Qe), Ne._m[10] *= -1, Ne
      }
      static ObliqueOffCenterRHToRef(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
        const Ke = Ne * Math.cos(Qe),
          ke = Ne * Math.sin(Qe);
        return me.TranslationToRef(0, 0, Fe, Oe.Matrix[1]), me.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, Ke, ke, 1, 0, 0, 0, 0, 1, Oe.Matrix[0]), Oe.Matrix[1].multiplyToRef(Oe.Matrix[0], Oe.Matrix[0]), me.TranslationToRef(0, 0, -Fe, Oe.Matrix[1]), Oe.Matrix[0].multiplyToRef(Oe.Matrix[1], Oe.Matrix[0]), me.OrthoOffCenterRHToRef(ee, Me, Pe, Be, fe, Ee, ge, Ue), Oe.Matrix[0].multiplyToRef(ge, ge), ge
      }
      static PerspectiveLH(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Ne = new me,
          Qe = 2 * Pe / ee,
          Fe = 2 * Pe / Me,
          ge = (Be + Pe) / (Be - Pe),
          Ue = -2 * Be * Pe / (Be - Pe),
          Ke = Math.tan(Ee);
        return me.FromValuesToRef(Qe, 0, 0, 0, 0, Fe, 0, Ke, 0, 0, ge, 1, 0, 0, Ue, 0, Ne), fe && Ne.multiplyToRef(ue, Ne), Ne._updateIdentityStatus(!1), Ne
      }
      static PerspectiveFovLH(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Qe = new me;
        return me.PerspectiveFovLHToRef(ee, Me, Pe, Be, Qe, !0, fe, Ee, Ne), Qe
      }
      static PerspectiveFovLHToRef(ee, Me, Pe, Be, fe) {
        let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ne = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const ge = Pe,
          Ue = Be,
          Ke = 1 / Math.tan(.5 * ee),
          ke = Ee ? Ke / Me : Ke,
          ie = Ee ? Ke : Ke * Me,
          de = Fe && 0 === ge ? -1 : 0 !== Ue ? (Ue + ge) / (Ue - ge) : 1,
          Oe = Fe && 0 === ge ? 2 * Ue : 0 !== Ue ? -2 * Ue * ge / (Ue - ge) : -2 * ge,
          Re = Math.tan(Qe);
        return me.FromValuesToRef(ke, 0, 0, 0, 0, ie, 0, Re, 0, 0, de, 1, 0, 0, Oe, 0, fe), Ne && fe.multiplyToRef(ue, fe), fe._updateIdentityStatus(!1), fe
      }
      static PerspectiveFovReverseLHToRef(ee, Me, Pe, Be, fe) {
        let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ne = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Fe = 1 / Math.tan(.5 * ee),
          ge = Ee ? Fe / Me : Fe,
          Ue = Ee ? Fe : Fe * Me,
          Ke = Math.tan(Qe);
        return me.FromValuesToRef(ge, 0, 0, 0, 0, Ue, 0, Ke, 0, 0, -Pe, 1, 0, 0, 1, 0, fe), Ne && fe.multiplyToRef(ue, fe), fe._updateIdentityStatus(!1), fe
      }
      static PerspectiveFovRH(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Qe = new me;
        return me.PerspectiveFovRHToRef(ee, Me, Pe, Be, Qe, !0, fe, Ee, Ne), Qe
      }
      static PerspectiveFovRHToRef(ee, Me, Pe, Be, fe) {
        let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ne = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          Fe = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const ge = Pe,
          Ue = Be,
          Ke = 1 / Math.tan(.5 * ee),
          ke = Ee ? Ke / Me : Ke,
          ie = Ee ? Ke : Ke * Me,
          de = Fe && 0 === ge ? 1 : 0 !== Ue ? -(Ue + ge) / (Ue - ge) : -1,
          Oe = Fe && 0 === ge ? 2 * Ue : 0 !== Ue ? -2 * Ue * ge / (Ue - ge) : -2 * ge,
          Re = Math.tan(Qe);
        return me.FromValuesToRef(ke, 0, 0, 0, 0, ie, 0, Re, 0, 0, de, -1, 0, 0, Oe, 0, fe), Ne && fe.multiplyToRef(ue, fe), fe._updateIdentityStatus(!1), fe
      }
      static PerspectiveFovReverseRHToRef(ee, Me, Pe, Be, fe) {
        let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ne = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const Fe = 1 / Math.tan(.5 * ee),
          ge = Ee ? Fe / Me : Fe,
          Ue = Ee ? Fe : Fe * Me,
          Ke = Math.tan(Qe);
        return me.FromValuesToRef(ge, 0, 0, 0, 0, Ue, 0, Ke, 0, 0, -Pe, -1, 0, 0, -1, 0, fe), Ne && fe.multiplyToRef(ue, fe), fe._updateIdentityStatus(!1), fe
      }
      static GetFinalMatrix(ee, Me, Pe, Be, fe, Ee) {
        const Ne = ee.width,
          Qe = ee.height,
          Fe = ee.x,
          ge = ee.y,
          Ue = me.FromValues(Ne / 2, 0, 0, 0, 0, -Qe / 2, 0, 0, 0, 0, Ee - fe, 0, Fe + Ne / 2, Qe / 2 + ge, fe, 1),
          Ke = new me;
        return Me.multiplyToRef(Pe, Ke), Ke.multiplyToRef(Be, Ke), Ke.multiplyToRef(Ue, Ke)
      }
      static GetAsMatrix2x2(ee) {
        const Me = ee.m,
          Pe = [Me[0], Me[1], Me[4], Me[5]];
        return Ee.b.MatrixUse64Bits ? Pe : new Float32Array(Pe)
      }
      static GetAsMatrix3x3(ee) {
        const Me = ee.m,
          Pe = [Me[0], Me[1], Me[2], Me[4], Me[5], Me[6], Me[8], Me[9], Me[10]];
        return Ee.b.MatrixUse64Bits ? Pe : new Float32Array(Pe)
      }
      static Transpose(ee) {
        const Me = new me;
        return me.TransposeToRef(ee, Me), Me
      }
      static TransposeToRef(ee, Me) {
        const Pe = ee.m,
          Be = Pe[0],
          fe = Pe[4],
          Ee = Pe[8],
          Ne = Pe[12],
          Qe = Pe[1],
          Fe = Pe[5],
          ge = Pe[9],
          Ue = Pe[13],
          Ke = Pe[2],
          ke = Pe[6],
          ie = Pe[10],
          de = Pe[14],
          me = Pe[3],
          Oe = Pe[7],
          Re = Pe[11],
          ue = Pe[15],
          Ze = Me._m;
        return Ze[0] = Be, Ze[1] = fe, Ze[2] = Ee, Ze[3] = Ne, Ze[4] = Qe, Ze[5] = Fe, Ze[6] = ge, Ze[7] = Ue, Ze[8] = Ke, Ze[9] = ke, Ze[10] = ie, Ze[11] = de, Ze[12] = me, Ze[13] = Oe, Ze[14] = Re, Ze[15] = ue, Me.markAsUpdated(), Me._updateIdentityStatus(ee._isIdentity, ee._isIdentityDirty), Me
      }
      static Reflection(ee) {
        const Me = new me;
        return me.ReflectionToRef(ee, Me), Me
      }
      static ReflectionToRef(ee, Me) {
        ee.normalize();
        const Pe = ee.normal.x,
          Be = ee.normal.y,
          fe = ee.normal.z,
          Ee = -2 * Pe,
          Ne = -2 * Be,
          Qe = -2 * fe;
        return me.FromValuesToRef(Ee * Pe + 1, Ne * Pe, Qe * Pe, 0, Ee * Be, Ne * Be + 1, Qe * Be, 0, Ee * fe, Ne * fe, Qe * fe + 1, 0, Ee * ee.d, Ne * ee.d, Qe * ee.d, 1, Me), Me
      }
      static FromXYZAxesToRef(ee, Me, Pe, Be) {
        return me.FromValuesToRef(ee._x, ee._y, ee._z, 0, Me._x, Me._y, Me._z, 0, Pe._x, Pe._y, Pe._z, 0, 0, 0, 0, 1, Be), Be
      }
      static FromQuaternionToRef(ee, Me) {
        const Pe = ee._x * ee._x,
          Be = ee._y * ee._y,
          fe = ee._z * ee._z,
          Ee = ee._x * ee._y,
          Ne = ee._z * ee._w,
          Qe = ee._z * ee._x,
          Fe = ee._y * ee._w,
          ge = ee._y * ee._z,
          Ue = ee._x * ee._w;
        return Me._m[0] = 1 - 2 * (Be + fe), Me._m[1] = 2 * (Ee + Ne), Me._m[2] = 2 * (Qe - Fe), Me._m[3] = 0, Me._m[4] = 2 * (Ee - Ne), Me._m[5] = 1 - 2 * (fe + Pe), Me._m[6] = 2 * (ge + Ue), Me._m[7] = 0, Me._m[8] = 2 * (Qe + Fe), Me._m[9] = 2 * (ge - Ue), Me._m[10] = 1 - 2 * (Be + Pe), Me._m[11] = 0, Me._m[12] = 0, Me._m[13] = 0, Me._m[14] = 0, Me._m[15] = 1, Me.markAsUpdated(), Me
      }
    }
    me._IdentityReadOnly = me.Identity();
    class Oe {}
    Oe.qd = (0, fe.d)(11, ke.Zero), Oe.Matrix = (0, fe.d)(2, me.Identity), Oe.Quaternion = (0, fe.d)(3, de.Zero);
    class Re {}
    Re.Vector2 = (0, fe.d)(3, Ke.Zero), Re.qd = (0, fe.d)(13, ke.Zero), Re.Vector4 = (0, fe.d)(3, ie.Zero), Re.Quaternion = (0, fe.d)(3, de.Zero), Re.Matrix = (0, fe.d)(8, me.Identity);
    const ue = me.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let Ze = !1;

    function Se() {
      Ze || (Ze = !0, Object.defineProperties(Ke.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ke.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ie.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(de.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(me.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, ge.h)("BABYLON.Vector2", Ke), (0, ge.h)("BABYLON.Vector3", ke), (0, ge.h)("BABYLON.Vector4", ie), (0, ge.h)("BABYLON.Matrix", me))
    }
  },
  39579: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    const Be = "undefined" !== typeof WeakRef;
    class fe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ee, Me, Pe, Be)
      }
      initialize(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ee, this.skipNextObservers = Me, this.target = Pe, this.currentTarget = Be, this
      }
    }
    class Ee {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ee, this.mask = Me, this.scope = Pe, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ee)
      }
    }
    class Ne {
      static FromPromise(ee, Me) {
        const Pe = new Ne;
        return ee.then((ee => {
          Pe.notifyObservers(ee)
        })).catch((ee => {
          if (!Me) throw ee;
          Me.notifyObservers(ee)
        })), Pe
      }
      get observers() {
        return this._observers
      }
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Me, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fe(0), ee && (this._onObserverAdded = ee)
      }
      add(ee) {
        let Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Pe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ee) return null;
        const fe = new Ee(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        fe.unregisterOnNextCall = Pe, Me ? this._observers.unshift(fe) : this._observers.push(fe), this._onObserverAdded && this._onObserverAdded(fe), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(fe, this._lastNotifiedValue);
        const Ne = Be ? new WeakRef(this) : {
          deref: () => this
        };
        return fe._remove = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Me = Ne.deref();
          Me && (ee ? Me.remove(fe) : Me._remove(fe))
        }, fe
      }
      addOnce(ee) {
        return this.add(ee, void 0, void 0, void 0, !0)
      }
      remove(ee) {
        if (!ee) return !1;
        ee._remove = null;
        return -1 !== this._observers.indexOf(ee) && (this._deferUnregister(ee), !0)
      }
      removeCallback(ee, Me) {
        for (let Pe = 0; Pe < this._observers.length; Pe++) {
          const Be = this._observers[Pe];
          if (!Be._willBeUnregistered && (Be.callback === ee && (!Me || Me === Be.scope))) return this._deferUnregister(Be), !0
        }
        return !1
      }
      _deferUnregister(ee) {
        ee._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ee.unregisterOnNextCall = !1, ee._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ee)
        }), 0))
      }
      _remove(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ee) return !1;
        const Pe = this._observers.indexOf(ee);
        return -1 !== Pe && (Me && this._numObserversMarkedAsDeleted--, this._observers.splice(Pe, 1), !0)
      }
      makeObserverTopPriority(ee) {
        this._remove(ee, !1), this._observers.unshift(ee)
      }
      makeObserverBottomPriority(ee) {
        this._remove(ee, !1), this._observers.push(ee)
      }
      notifyObservers(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ee), !this._observers.length) return !0;
        const Ee = this._eventState;
        Ee.mask = Me, Ee.target = Pe, Ee.currentTarget = Be, Ee.skipNextObservers = !1, Ee.lastReturnValue = ee, Ee.userInfo = fe;
        for (const Ne of this._observers)
          if (!Ne._willBeUnregistered && (Ne.mask & Me && (Ne.unregisterOnNextCall && this._deferUnregister(Ne), Ne.scope ? Ee.lastReturnValue = Ne.callback.apply(Ne.scope, [ee, Ee]) : Ee.lastReturnValue = Ne.callback(ee, Ee)), Ee.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Me), ee._willBeUnregistered) return;
        const Be = this._eventState;
        Be.mask = Pe, Be.skipNextObservers = !1, ee.unregisterOnNextCall && this._deferUnregister(ee), ee.callback(Me, Be)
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
        const ee = new Ne;
        return ee._observers = this._observers.slice(0), ee
      }
      hasSpecificMask() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Me of this._observers)
          if (Me.mask & ee || Me.mask === ee) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);