export const id = 271;
export const ids = [271];
export const modules = {
  39165: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(39174);
    class aC {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    aC.Instances = [], aC.OnEnginesDisposedObservable = new oC.c, aC._LastCreatedScene = null, aC.UseFallbackTexture = !0, aC.FallbackTexture = ""
  },
  39157: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      static SetMatrixPrecision(CC) {
        if (oC.MatrixTrackPrecisionChange = !1, CC && !oC.MatrixUse64Bits && oC.MatrixTrackedMatrices)
          for (let DC = 0; DC < oC.MatrixTrackedMatrices.length; ++DC) {
            const CC = oC.MatrixTrackedMatrices[DC],
              lC = CC._m;
            CC._m = new Array(16);
            for (let DC = 0; DC < 16; ++DC) CC._m[DC] = lC[DC]
          }
        oC.MatrixUse64Bits = CC, oC.MatrixCurrentType = oC.MatrixUse64Bits ? Array : Float32Array, oC.MatrixTrackedMatrices = null
      }
    }
    oC.MatrixUse64Bits = !1, oC.MatrixTrackPrecisionChange = !0, oC.MatrixCurrentType = Float32Array, oC.MatrixTrackedMatrices = []
  },
  39179: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      g: () => vC,
      i: () => LC,
      m: () => oC,
      n: () => PC,
      p: () => AC
    });
    class oC {}

    function aC(CC) {
      CC.updateFlag = oC._UpdateFlagSeed++
    }

    function PC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const aC = CC.OaC(),
        PC = DC.OaC(),
        AC = aC[0],
        KC = aC[1],
        LC = aC[2],
        vC = aC[3],
        bC = aC[4],
        cC = aC[5],
        hC = aC[6],
        kC = aC[7],
        QC = aC[8],
        rC = aC[9],
        yC = aC[10],
        iC = aC[11],
        XC = aC[12],
        RC = aC[13],
        EC = aC[14],
        xC = aC[15],
        nC = PC[0],
        wC = PC[1],
        uC = PC[2],
        jC = PC[3],
        SC = PC[4],
        BC = PC[5],
        sC = PC[6],
        ZC = PC[7],
        UC = PC[8],
        TC = PC[9],
        dC = PC[10],
        MC = PC[11],
        IC = PC[12],
        eC = PC[13],
        qC = PC[14],
        tC = PC[15];
      lC[oC] = AC * nC + KC * SC + LC * UC + vC * IC, lC[oC + 1] = AC * wC + KC * BC + LC * TC + vC * eC, lC[oC + 2] = AC * uC + KC * sC + LC * dC + vC * qC, lC[oC + 3] = AC * jC + KC * ZC + LC * MC + vC * tC, lC[oC + 4] = bC * nC + cC * SC + hC * UC + kC * IC, lC[oC + 5] = bC * wC + cC * BC + hC * TC + kC * eC, lC[oC + 6] = bC * uC + cC * sC + hC * dC + kC * qC, lC[oC + 7] = bC * jC + cC * ZC + hC * MC + kC * tC, lC[oC + 8] = QC * nC + rC * SC + yC * UC + iC * IC, lC[oC + 9] = QC * wC + rC * BC + yC * TC + iC * eC, lC[oC + 10] = QC * uC + rC * sC + yC * dC + iC * qC, lC[oC + 11] = QC * jC + rC * ZC + yC * MC + iC * tC, lC[oC + 12] = XC * nC + RC * SC + EC * UC + xC * IC, lC[oC + 13] = XC * wC + RC * BC + EC * TC + xC * eC, lC[oC + 14] = XC * uC + RC * sC + EC * dC + xC * qC, lC[oC + 15] = XC * jC + RC * ZC + EC * MC + xC * tC
    }

    function AC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      PC(CC, DC, lC.OaC(), oC), aC(lC)
    }

    function KC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const oC = CC.OaC();
      DC[lC] = oC[0], DC[lC + 1] = oC[1], DC[lC + 2] = oC[2], DC[lC + 3] = oC[3], DC[lC + 4] = oC[4], DC[lC + 5] = oC[5], DC[lC + 6] = oC[6], DC[lC + 7] = oC[7], DC[lC + 8] = oC[8], DC[lC + 9] = oC[9], DC[lC + 10] = oC[10], DC[lC + 11] = oC[11], DC[lC + 12] = oC[12], DC[lC + 13] = oC[13], DC[lC + 14] = oC[14], DC[lC + 15] = oC[15]
    }

    function LC(CC, DC) {
      const lC = vC(CC, DC.OaC());
      return lC && aC(DC), lC
    }

    function vC(CC, DC) {
      const lC = CC.OaC(),
        oC = lC[0],
        aC = lC[1],
        PC = lC[2],
        AC = lC[3],
        KC = lC[4],
        LC = lC[5],
        vC = lC[6],
        bC = lC[7],
        cC = lC[8],
        hC = lC[9],
        kC = lC[10],
        QC = lC[11],
        rC = lC[12],
        yC = lC[13],
        iC = lC[14],
        XC = lC[15],
        RC = kC * XC - iC * QC,
        EC = hC * XC - yC * QC,
        xC = hC * iC - yC * kC,
        nC = cC * XC - rC * QC,
        wC = cC * iC - kC * rC,
        uC = cC * yC - rC * hC,
        jC = +(LC * RC - vC * EC + bC * xC),
        SC = -(KC * RC - vC * nC + bC * wC),
        BC = +(KC * EC - LC * nC + bC * uC),
        sC = -(KC * xC - LC * wC + vC * uC),
        ZC = oC * jC + aC * SC + PC * BC + AC * sC;
      if (0 === ZC) return !1;
      const UC = 1 / ZC,
        TC = vC * XC - iC * bC,
        dC = LC * XC - yC * bC,
        MC = LC * iC - yC * vC,
        IC = KC * XC - rC * bC,
        eC = KC * iC - rC * vC,
        qC = KC * yC - rC * LC,
        tC = vC * QC - kC * bC,
        FC = LC * QC - hC * bC,
        JC = LC * kC - hC * vC,
        OC = KC * QC - cC * bC,
        VC = KC * kC - cC * vC,
        HC = KC * hC - cC * LC,
        WC = -(aC * RC - PC * EC + AC * xC),
        mC = +(oC * RC - PC * nC + AC * wC),
        fC = -(oC * EC - aC * nC + AC * uC),
        GC = +(oC * xC - aC * wC + PC * uC),
        gC = +(aC * TC - PC * dC + AC * MC),
        zC = -(oC * TC - PC * IC + AC * eC),
        YC = +(oC * dC - aC * IC + AC * qC),
        NC = -(oC * MC - aC * eC + PC * qC),
        pC = -(aC * tC - PC * FC + AC * JC),
        CD = +(oC * tC - PC * OC + AC * VC),
        DD = -(oC * FC - aC * OC + AC * HC),
        lD = +(oC * JC - aC * VC + PC * HC);
      return DC[0] = jC * UC, DC[1] = WC * UC, DC[2] = gC * UC, DC[3] = pC * UC, DC[4] = SC * UC, DC[5] = mC * UC, DC[6] = zC * UC, DC[7] = CD * UC, DC[8] = BC * UC, DC[9] = fC * UC, DC[10] = YC * UC, DC[11] = DD * UC, DC[12] = sC * UC, DC[13] = GC * UC, DC[14] = NC * UC, DC[15] = lD * UC, !0
    }
    oC._UpdateFlagSeed = 0
  },
  39144: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => rC,
      e: () => QC,
      f: () => EC,
      g: () => iC,
      i: () => cC,
      k: () => hC,
      l: () => kC
    });
    var oC = lC(39147),
      aC = lC(39150),
      PC = lC(39157),
      AC = lC(39165),
      KC = lC(39177),
      LC = lC(39179),
      vC = lC(39182);
    const bC = CC => parseInt(CC.toString().replace(/\W/g, ""));
    class cC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = CC, this.y = DC
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let CC = bC(this.x);
        return CC = 397 * CC ^ bC(this.y), CC
      }
      toArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return CC[DC] = this.x, CC[DC + 1] = this.y, this
      }
      Nb(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return cC.FromArrayToRef(CC, DC, this), this
      }
      OaC() {
        return [this.x, this.y]
      }
      mF(CC) {
        return this.x = CC.x, this.y = CC.y, this
      }
      ZDC(CC, DC) {
        return this.x = CC, this.y = DC, this
      }
      set(CC, DC) {
        return this.ZDC(CC, DC)
      }
      pCC(CC) {
        return this.ZDC(CC, CC)
      }
      add(CC) {
        return new cC(this.x + CC.x, this.y + CC.y)
      }
      addToRef(CC, DC) {
        return DC.x = this.x + CC.x, DC.y = this.y + CC.y, DC
      }
      addInPlace(CC) {
        return this.x += CC.x, this.y += CC.y, this
      }
      addInPlaceFromFloats(CC, DC) {
        return this.x += CC, this.y += DC, this
      }
      addVector3(CC) {
        return new cC(this.x + CC.x, this.y + CC.y)
      }
      subtract(CC) {
        return new cC(this.x - CC.x, this.y - CC.y)
      }
      subtractToRef(CC, DC) {
        return DC.x = this.x - CC.x, DC.y = this.y - CC.y, DC
      }
      fKC(CC) {
        return this.x -= CC.x, this.y -= CC.y, this
      }
      multiplyInPlace(CC) {
        return this.x *= CC.x, this.y *= CC.y, this
      }
      multiply(CC) {
        return new cC(this.x * CC.x, this.y * CC.y)
      }
      multiplyToRef(CC, DC) {
        return DC.x = this.x * CC.x, DC.y = this.y * CC.y, DC
      }
      multiplyByFloats(CC, DC) {
        return new cC(this.x * CC, this.y * DC)
      }
      divide(CC) {
        return new cC(this.x / CC.x, this.y / CC.y)
      }
      divideToRef(CC, DC) {
        return DC.x = this.x / CC.x, DC.y = this.y / CC.y, DC
      }
      divideInPlace(CC) {
        return this.x = this.x / CC.x, this.y = this.y / CC.y, this
      }
      minimizeInPlace(CC) {
        return this.minimizeInPlaceFromFloats(CC.x, CC.y)
      }
      maximizeInPlace(CC) {
        return this.maximizeInPlaceFromFloats(CC.x, CC.y)
      }
      minimizeInPlaceFromFloats(CC, DC) {
        return this.x = Math.min(CC, this.x), this.y = Math.min(DC, this.y), this
      }
      maximizeInPlaceFromFloats(CC, DC) {
        return this.x = Math.max(CC, this.x), this.y = Math.max(DC, this.y), this
      }
      subtractFromFloats(CC, DC) {
        return new cC(this.x - CC, this.y - DC)
      }
      subtractFromFloatsToRef(CC, DC, lC) {
        return lC.x = this.x - CC, lC.y = this.y - DC, lC
      }
      gr() {
        return new cC(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(CC) {
        return CC.x = -this.x, CC.y = -this.y, CC
      }
      scaleInPlace(CC) {
        return this.x *= CC, this.y *= CC, this
      }
      scale(CC) {
        return new cC(this.x * CC, this.y * CC)
      }
      scaleToRef(CC, DC) {
        return DC.x = this.x * CC, DC.y = this.y * CC, DC
      }
      scaleAndAddToRef(CC, DC) {
        return DC.x += this.x * CC, DC.y += this.y * CC, DC
      }
      equals(CC) {
        return CC && this.x === CC.x && this.y === CC.y
      }
      equalsWithEpsilon(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.c;
        return CC && (0, KC.WithinEpsilon)(this.x, CC.x, DC) && (0, KC.WithinEpsilon)(this.y, CC.y, DC)
      }
      ILC(CC, DC) {
        return this.x === CC && this.y === DC
      }
      floor() {
        return new cC(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(CC) {
        return CC.x = Math.floor(this.x), CC.y = Math.floor(this.y), CC
      }
      fract() {
        return new cC(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(CC) {
        return CC.x = this.x - Math.floor(this.x), CC.y = this.y - Math.floor(this.y), CC
      }
      rotate(CC) {
        return this.rotateToRef(CC, new cC)
      }
      rotateToRef(CC, DC) {
        const lC = Math.cos(CC),
          oC = Math.sin(CC);
        return DC.x = lC * this.x - oC * this.y, DC.y = oC * this.x + lC * this.y, DC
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
      normalizeFromLength(CC) {
        return 0 === CC || 1 === CC ? this : this.scaleInPlace(1 / CC)
      }
      normalizeToNew() {
        const CC = new cC;
        return this.normalizeToRef(CC), CC
      }
      normalizeToRef(CC) {
        const DC = this.length();
        return 0 === DC || 1 === DC ? (CC.x = this.x, CC.y = this.y, CC) : this.scaleToRef(1 / DC, CC)
      }
      clone() {
        return new cC(this.x, this.y)
      }
      dot(CC) {
        return this.x * CC.x + this.y * CC.y
      }
      static Zero() {
        return new cC(0, 0)
      }
      static One() {
        return new cC(1, 1)
      }
      static Random() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new cC((0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC))
      }
      static RandomToRef() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).ZDC((0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC))
      }
      static get ZeroReadOnly() {
        return cC._ZeroReadOnly
      }
      static FromArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new cC(CC[DC], CC[DC + 1])
      }
      static FromArrayToRef(CC, DC, lC) {
        return lC.x = CC[DC], lC.y = CC[DC + 1], lC
      }
      static FromFloatsToRef(CC, DC, lC) {
        return lC.ZDC(CC, DC), lC
      }
      static CatmullRom(CC, DC, lC, oC, aC) {
        const PC = aC * aC,
          AC = aC * PC,
          KC = .5 * (2 * DC.x + (-CC.x + lC.x) * aC + (2 * CC.x - 5 * DC.x + 4 * lC.x - oC.x) * PC + (-CC.x + 3 * DC.x - 3 * lC.x + oC.x) * AC),
          LC = .5 * (2 * DC.y + (-CC.y + lC.y) * aC + (2 * CC.y - 5 * DC.y + 4 * lC.y - oC.y) * PC + (-CC.y + 3 * DC.y - 3 * lC.y + oC.y) * AC);
        return new cC(KC, LC)
      }
      static ClampToRef(CC, DC, lC, oC) {
        return oC.x = (0, KC.Clamp)(CC.x, DC.x, lC.x), oC.y = (0, KC.Clamp)(CC.y, DC.y, lC.y), oC
      }
      static Clamp(CC, DC, lC) {
        const oC = (0, KC.Clamp)(CC.x, DC.x, lC.x),
          aC = (0, KC.Clamp)(CC.y, DC.y, lC.y);
        return new cC(oC, aC)
      }
      static Hermite(CC, DC, lC, oC, aC) {
        const PC = aC * aC,
          AC = aC * PC,
          KC = 2 * AC - 3 * PC + 1,
          LC = -2 * AC + 3 * PC,
          vC = AC - 2 * PC + aC,
          bC = AC - PC,
          hC = CC.x * KC + lC.x * LC + DC.x * vC + oC.x * bC,
          kC = CC.y * KC + lC.y * LC + DC.y * vC + oC.y * bC;
        return new cC(hC, kC)
      }
      static Hermite1stDerivative(CC, DC, lC, oC, aC) {
        return this.Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, new cC)
      }
      static Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC) {
        const AC = aC * aC;
        return PC.x = 6 * (AC - aC) * CC.x + (3 * AC - 4 * aC + 1) * DC.x + 6 * (-AC + aC) * lC.x + (3 * AC - 2 * aC) * oC.x, PC.y = 6 * (AC - aC) * CC.y + (3 * AC - 4 * aC + 1) * DC.y + 6 * (-AC + aC) * lC.y + (3 * AC - 2 * aC) * oC.y, PC
      }
      static Lerp(CC, DC, lC) {
        return cC.LerpToRef(CC, DC, lC, new cC)
      }
      static LerpToRef(CC, DC, lC, oC) {
        return oC.x = CC.x + (DC.x - CC.x) * lC, oC.y = CC.y + (DC.y - CC.y) * lC, oC
      }
      static Dot(CC, DC) {
        return CC.x * DC.x + CC.y * DC.y
      }
      static Normalize(CC) {
        return cC.NormalizeToRef(CC, new cC)
      }
      static NormalizeToRef(CC, DC) {
        return CC.normalizeToRef(DC), DC
      }
      static Minimize(CC, DC) {
        const lC = CC.x < DC.x ? CC.x : DC.x,
          oC = CC.y < DC.y ? CC.y : DC.y;
        return new cC(lC, oC)
      }
      static Maximize(CC, DC) {
        const lC = CC.x > DC.x ? CC.x : DC.x,
          oC = CC.y > DC.y ? CC.y : DC.y;
        return new cC(lC, oC)
      }
      static Transform(CC, DC) {
        return cC.TransformToRef(CC, DC, new cC)
      }
      static TransformToRef(CC, DC, lC) {
        const oC = DC.m,
          aC = CC.x * oC[0] + CC.y * oC[4] + oC[12],
          PC = CC.x * oC[1] + CC.y * oC[5] + oC[13];
        return lC.x = aC, lC.y = PC, lC
      }
      static PointInTriangle(CC, DC, lC, oC) {
        const aC = .5 * (-lC.y * oC.x + DC.y * (-lC.x + oC.x) + DC.x * (lC.y - oC.y) + lC.x * oC.y),
          PC = aC < 0 ? -1 : 1,
          AC = (DC.y * oC.x - DC.x * oC.y + (oC.y - DC.y) * CC.x + (DC.x - oC.x) * CC.y) * PC,
          KC = (DC.x * lC.y - DC.y * lC.x + (DC.y - lC.y) * CC.x + (lC.x - DC.x) * CC.y) * PC;
        return AC > 0 && KC > 0 && AC + KC < 2 * aC * PC
      }
      static Distance(CC, DC) {
        return Math.sqrt(cC.DistanceSquared(CC, DC))
      }
      static DistanceSquared(CC, DC) {
        const lC = CC.x - DC.x,
          oC = CC.y - DC.y;
        return lC * lC + oC * oC
      }
      static Center(CC, DC) {
        return cC.CenterToRef(CC, DC, new cC)
      }
      static CenterToRef(CC, DC, lC) {
        return lC.ZDC((CC.x + DC.x) / 2, (CC.y + DC.y) / 2)
      }
      static DistanceOfPointFromSegment(CC, DC, lC) {
        const oC = cC.DistanceSquared(DC, lC);
        if (0 === oC) return cC.Distance(CC, DC);
        const aC = lC.subtract(DC),
          PC = Math.max(0, Math.min(1, cC.Dot(CC.subtract(DC), aC) / oC)),
          AC = DC.add(aC.multiplyByFloats(PC, PC));
        return cC.Distance(CC, AC)
      }
    }
    cC._V8PerformanceHack = new cC(.5, .5), cC._ZeroReadOnly = cC.Zero();
    class hC {
      get x() {
        return this._x
      }
      set x(CC) {
        this._x = CC, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(CC) {
        this._y = CC, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(CC) {
        this._z = CC, this._isDirty = !0
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = CC, this._y = DC, this._z = lC
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "tQ"
      }
      getHashCode() {
        let CC = bC(this._x);
        return CC = 397 * CC ^ bC(this._y), CC = 397 * CC ^ bC(this._z), CC
      }
      OaC() {
        return [this._x, this._y, this._z]
      }
      toArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return CC[DC] = this._x, CC[DC + 1] = this._y, CC[DC + 2] = this._z, this
      }
      Nb(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return hC.FromArrayToRef(CC, DC, this), this
      }
      toQuaternion() {
        return QC.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(CC) {
        return this._x += CC._x, this._y += CC._y, this._z += CC._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(CC, DC, lC) {
        return this._x += CC, this._y += DC, this._z += lC, this._isDirty = !0, this
      }
      add(CC) {
        return new hC(this._x + CC._x, this._y + CC._y, this._z + CC._z)
      }
      addToRef(CC, DC) {
        return DC._x = this._x + CC._x, DC._y = this._y + CC._y, DC._z = this._z + CC._z, DC._isDirty = !0, DC
      }
      fKC(CC) {
        return this._x -= CC._x, this._y -= CC._y, this._z -= CC._z, this._isDirty = !0, this
      }
      subtract(CC) {
        return new hC(this._x - CC._x, this._y - CC._y, this._z - CC._z)
      }
      subtractToRef(CC, DC) {
        return this.subtractFromFloatsToRef(CC._x, CC._y, CC._z, DC)
      }
      subtractFromFloats(CC, DC, lC) {
        return new hC(this._x - CC, this._y - DC, this._z - lC)
      }
      subtractFromFloatsToRef(CC, DC, lC, oC) {
        return oC._x = this._x - CC, oC._y = this._y - DC, oC._z = this._z - lC, oC._isDirty = !0, oC
      }
      gr() {
        return new hC(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(CC) {
        return CC._x = -1 * this._x, CC._y = -1 * this._y, CC._z = -1 * this._z, CC._isDirty = !0, CC
      }
      scaleInPlace(CC) {
        return this._x *= CC, this._y *= CC, this._z *= CC, this._isDirty = !0, this
      }
      scale(CC) {
        return new hC(this._x * CC, this._y * CC, this._z * CC)
      }
      scaleToRef(CC, DC) {
        return DC._x = this._x * CC, DC._y = this._y * CC, DC._z = this._z * CC, DC._isDirty = !0, DC
      }
      getNormalToRef(CC) {
        const DC = this.length();
        let lC = Math.acos(this._y / DC);
        const oC = Math.atan2(this._z, this._x);
        lC > Math.PI / 2 ? lC -= Math.PI / 2 : lC += Math.PI / 2;
        const aC = DC * Math.sin(lC) * Math.cos(oC),
          PC = DC * Math.cos(lC),
          AC = DC * Math.sin(lC) * Math.sin(oC);
        return CC.set(aC, PC, AC), CC
      }
      applyRotationQuaternionToRef(CC, DC) {
        const lC = this._x,
          oC = this._y,
          aC = this._z,
          PC = CC._x,
          AC = CC._y,
          KC = CC._z,
          LC = CC._w,
          vC = 2 * (AC * aC - KC * oC),
          bC = 2 * (KC * lC - PC * aC),
          cC = 2 * (PC * oC - AC * lC);
        return DC._x = lC + LC * vC + AC * cC - KC * bC, DC._y = oC + LC * bC + KC * vC - PC * cC, DC._z = aC + LC * cC + PC * bC - AC * vC, DC._isDirty = !0, DC
      }
      applyRotationQuaternionInPlace(CC) {
        return this.applyRotationQuaternionToRef(CC, this)
      }
      applyRotationQuaternion(CC) {
        return this.applyRotationQuaternionToRef(CC, new hC)
      }
      scaleAndAddToRef(CC, DC) {
        return DC._x += this._x * CC, DC._y += this._y * CC, DC._z += this._z * CC, DC._isDirty = !0, DC
      }
      projectOnPlane(CC, DC) {
        return this.projectOnPlaneToRef(CC, DC, new hC)
      }
      projectOnPlaneToRef(CC, DC, lC) {
        const oC = CC.normal,
          aC = CC.d,
          PC = yC.tQ[0];
        this.subtractToRef(DC, PC), PC.normalize();
        const AC = hC.Dot(PC, oC);
        if (Math.abs(AC) < 1e-10) lC.pCC(1 / 0);
        else {
          const CC = -(hC.Dot(DC, oC) + aC) / AC,
            KC = PC.scaleInPlace(CC);
          DC.addToRef(KC, lC)
        }
        return lC
      }
      equals(CC) {
        return CC && this._x === CC._x && this._y === CC._y && this._z === CC._z
      }
      equalsWithEpsilon(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.c;
        return CC && (0, KC.WithinEpsilon)(this._x, CC._x, DC) && (0, KC.WithinEpsilon)(this._y, CC._y, DC) && (0, KC.WithinEpsilon)(this._z, CC._z, DC)
      }
      ILC(CC, DC, lC) {
        return this._x === CC && this._y === DC && this._z === lC
      }
      multiplyInPlace(CC) {
        return this._x *= CC._x, this._y *= CC._y, this._z *= CC._z, this._isDirty = !0, this
      }
      multiply(CC) {
        return this.multiplyByFloats(CC._x, CC._y, CC._z)
      }
      multiplyToRef(CC, DC) {
        return DC._x = this._x * CC._x, DC._y = this._y * CC._y, DC._z = this._z * CC._z, DC._isDirty = !0, DC
      }
      multiplyByFloats(CC, DC, lC) {
        return new hC(this._x * CC, this._y * DC, this._z * lC)
      }
      divide(CC) {
        return new hC(this._x / CC._x, this._y / CC._y, this._z / CC._z)
      }
      divideToRef(CC, DC) {
        return DC._x = this._x / CC._x, DC._y = this._y / CC._y, DC._z = this._z / CC._z, DC._isDirty = !0, DC
      }
      divideInPlace(CC) {
        return this._x = this._x / CC._x, this._y = this._y / CC._y, this._z = this._z / CC._z, this._isDirty = !0, this
      }
      minimizeInPlace(CC) {
        return this.minimizeInPlaceFromFloats(CC._x, CC._y, CC._z)
      }
      maximizeInPlace(CC) {
        return this.maximizeInPlaceFromFloats(CC._x, CC._y, CC._z)
      }
      minimizeInPlaceFromFloats(CC, DC, lC) {
        return CC < this._x && (this.x = CC), DC < this._y && (this.y = DC), lC < this._z && (this.z = lC), this
      }
      maximizeInPlaceFromFloats(CC, DC, lC) {
        return CC > this._x && (this.x = CC), DC > this._y && (this.y = DC), lC > this._z && (this.z = lC), this
      }
      isNonUniformWithinEpsilon(CC) {
        const DC = Math.abs(this._x),
          lC = Math.abs(this._y);
        if (!(0, KC.WithinEpsilon)(DC, lC, CC)) return !0;
        const oC = Math.abs(this._z);
        return !(0, KC.WithinEpsilon)(DC, oC, CC) || !(0, KC.WithinEpsilon)(lC, oC, CC)
      }
      get isNonUniform() {
        const CC = Math.abs(this._x);
        if (CC !== Math.abs(this._y)) return !0;
        return CC !== Math.abs(this._z)
      }
      floorToRef(CC) {
        return CC._x = Math.floor(this._x), CC._y = Math.floor(this._y), CC._z = Math.floor(this._z), CC._isDirty = !0, CC
      }
      floor() {
        return new hC(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(CC) {
        return CC._x = this._x - Math.floor(this._x), CC._y = this._y - Math.floor(this._y), CC._z = this._z - Math.floor(this._z), CC._isDirty = !0, CC
      }
      fract() {
        return new hC(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
      reorderInPlace(CC) {
        if ("xyz" === (CC = CC.toLowerCase())) return this;
        const DC = yC.tQ[0].mF(this);
        return this.x = DC[CC[0]], this.y = DC[CC[1]], this.z = DC[CC[2]], this
      }
      rotateByQuaternionToRef(CC, DC) {
        return CC.toRotationMatrix(yC.Matrix[0]), hC.TransformCoordinatesToRef(this, yC.Matrix[0], DC), DC
      }
      rotateByQuaternionAroundPointToRef(CC, DC, lC) {
        return this.subtractToRef(DC, yC.tQ[0]), yC.tQ[0].rotateByQuaternionToRef(CC, yC.tQ[0]), DC.addToRef(yC.tQ[0], lC), lC
      }
      cross(CC) {
        return hC.CrossToRef(this, CC, new hC)
      }
      normalizeFromLength(CC) {
        return 0 === CC || 1 === CC ? this : this.scaleInPlace(1 / CC)
      }
      normalizeToNew() {
        return this.normalizeToRef(new hC)
      }
      normalizeToRef(CC) {
        const DC = this.length();
        return 0 === DC || 1 === DC ? (CC._x = this._x, CC._y = this._y, CC._z = this._z, CC._isDirty = !0, CC) : this.scaleToRef(1 / DC, CC)
      }
      clone() {
        return new hC(this._x, this._y, this._z)
      }
      mF(CC) {
        return this.ZDC(CC._x, CC._y, CC._z)
      }
      ZDC(CC, DC, lC) {
        return this._x = CC, this._y = DC, this._z = lC, this._isDirty = !0, this
      }
      set(CC, DC, lC) {
        return this.ZDC(CC, DC, lC)
      }
      pCC(CC) {
        return this._x = this._y = this._z = CC, this._isDirty = !0, this
      }
      static GetClipFactor(CC, DC, lC, oC) {
        const aC = hC.Dot(CC, lC);
        return (aC - oC) / (aC - hC.Dot(DC, lC))
      }
      static GetAngleBetweenVectors(CC, DC, lC) {
        const oC = CC.normalizeToRef(yC.tQ[1]),
          aC = DC.normalizeToRef(yC.tQ[2]);
        let PC = hC.Dot(oC, aC);
        PC = (0, KC.Clamp)(PC, -1, 1);
        const AC = Math.acos(PC),
          LC = yC.tQ[3];
        return hC.CrossToRef(oC, aC, LC), hC.Dot(LC, lC) > 0 ? isNaN(AC) ? 0 : AC : isNaN(AC) ? -Math.PI : -Math.acos(PC)
      }
      static GetAngleBetweenVectorsOnPlane(CC, DC, lC) {
        yC.tQ[0].mF(CC);
        const oC = yC.tQ[0];
        yC.tQ[1].mF(DC);
        const aC = yC.tQ[1];
        yC.tQ[2].mF(lC);
        const PC = yC.tQ[2],
          AC = yC.tQ[3],
          LC = yC.tQ[4];
        oC.normalize(), aC.normalize(), PC.normalize(), hC.CrossToRef(PC, oC, AC), hC.CrossToRef(AC, PC, LC);
        const vC = Math.atan2(hC.Dot(aC, AC), hC.Dot(aC, LC));
        return (0, KC.NormalizeRadians)(vC)
      }
      static PitchYawRollToMoveBetweenPointsToRef(CC, DC, lC) {
        const oC = iC.tQ[0];
        return DC.subtractToRef(CC, oC), lC._y = Math.atan2(oC.x, oC.z) || 0, lC._x = Math.atan2(Math.sqrt(oC.x ** 2 + oC.z ** 2), oC.y) || 0, lC._z = 0, lC._isDirty = !0, lC
      }
      static PitchYawRollToMoveBetweenPoints(CC, DC) {
        const lC = hC.Zero();
        return hC.PitchYawRollToMoveBetweenPointsToRef(CC, DC, lC)
      }
      static SlerpToRef(CC, DC, lC, aC) {
        lC = (0, KC.Clamp)(lC, 0, 1);
        const PC = yC.tQ[0],
          AC = yC.tQ[1];
        PC.mF(CC);
        const LC = PC.length();
        PC.normalizeFromLength(LC), AC.mF(DC);
        const vC = AC.length();
        AC.normalizeFromLength(vC);
        const bC = hC.Dot(PC, AC);
        let cC, kC;
        if (bC < 1 - oC.c) {
          const CC = Math.acos(bC),
            DC = 1 / Math.sin(CC);
          cC = Math.sin((1 - lC) * CC) * DC, kC = Math.sin(lC * CC) * DC
        } else cC = 1 - lC, kC = lC;
        return PC.scaleInPlace(cC), AC.scaleInPlace(kC), aC.mF(PC).addInPlace(AC), aC.scaleInPlace((0, KC.Lerp)(LC, vC, lC)), aC
      }
      static SmoothToRef(CC, DC, lC, oC, aC) {
        return hC.SlerpToRef(CC, DC, 0 === oC ? 1 : lC / oC, aC), aC
      }
      static FromArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new hC(CC[DC], CC[DC + 1], CC[DC + 2])
      }
      static FromFloatArray(CC, DC) {
        return hC.FromArray(CC, DC)
      }
      static FromArrayToRef(CC, DC, lC) {
        return lC._x = CC[DC], lC._y = CC[DC + 1], lC._z = CC[DC + 2], lC._isDirty = !0, lC
      }
      static FromFloatArrayToRef(CC, DC, lC) {
        return hC.FromArrayToRef(CC, DC, lC)
      }
      static FromFloatsToRef(CC, DC, lC, oC) {
        return oC.ZDC(CC, DC, lC), oC
      }
      static Zero() {
        return new hC(0, 0, 0)
      }
      static One() {
        return new hC(1, 1, 1)
      }
      static Up() {
        return new hC(0, 1, 0)
      }
      static get UpReadOnly() {
        return hC._UpReadOnly
      }
      static get DownReadOnly() {
        return hC._DownReadOnly
      }
      static get RightReadOnly() {
        return hC._RightReadOnly
      }
      static get LeftReadOnly() {
        return hC._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return hC._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return hC._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return hC._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return hC._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return hC._ZeroReadOnly
      }
      static get OneReadOnly() {
        return hC._OneReadOnly
      }
      static Down() {
        return new hC(0, -1, 0)
      }
      static Forward() {
        return new hC(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new hC(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new hC(1, 0, 0)
      }
      static Left() {
        return new hC(-1, 0, 0)
      }
      static Random() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new hC((0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC))
      }
      static RandomToRef() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).ZDC((0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC))
      }
      static TransformCoordinates(CC, DC) {
        const lC = hC.Zero();
        return hC.TransformCoordinatesToRef(CC, DC, lC), lC
      }
      static TransformCoordinatesToRef(CC, DC, lC) {
        return hC.TransformCoordinatesFromFloatsToRef(CC._x, CC._y, CC._z, DC, lC), lC
      }
      static TransformCoordinatesFromFloatsToRef(CC, DC, lC, oC, aC) {
        const PC = oC.m,
          AC = CC * PC[0] + DC * PC[4] + lC * PC[8] + PC[12],
          KC = CC * PC[1] + DC * PC[5] + lC * PC[9] + PC[13],
          LC = CC * PC[2] + DC * PC[6] + lC * PC[10] + PC[14],
          vC = 1 / (CC * PC[3] + DC * PC[7] + lC * PC[11] + PC[15]);
        return aC._x = AC * vC, aC._y = KC * vC, aC._z = LC * vC, aC._isDirty = !0, aC
      }
      static TransformNormal(CC, DC) {
        const lC = hC.Zero();
        return hC.TransformNormalToRef(CC, DC, lC), lC
      }
      static TransformNormalToRef(CC, DC, lC) {
        return this.TransformNormalFromFloatsToRef(CC._x, CC._y, CC._z, DC, lC), lC
      }
      static TransformNormalFromFloatsToRef(CC, DC, lC, oC, aC) {
        const PC = oC.m;
        return aC._x = CC * PC[0] + DC * PC[4] + lC * PC[8], aC._y = CC * PC[1] + DC * PC[5] + lC * PC[9], aC._z = CC * PC[2] + DC * PC[6] + lC * PC[10], aC._isDirty = !0, aC
      }
      static CatmullRom(CC, DC, lC, oC, aC) {
        const PC = aC * aC,
          AC = aC * PC,
          KC = .5 * (2 * DC._x + (-CC._x + lC._x) * aC + (2 * CC._x - 5 * DC._x + 4 * lC._x - oC._x) * PC + (-CC._x + 3 * DC._x - 3 * lC._x + oC._x) * AC),
          LC = .5 * (2 * DC._y + (-CC._y + lC._y) * aC + (2 * CC._y - 5 * DC._y + 4 * lC._y - oC._y) * PC + (-CC._y + 3 * DC._y - 3 * lC._y + oC._y) * AC),
          vC = .5 * (2 * DC._z + (-CC._z + lC._z) * aC + (2 * CC._z - 5 * DC._z + 4 * lC._z - oC._z) * PC + (-CC._z + 3 * DC._z - 3 * lC._z + oC._z) * AC);
        return new hC(KC, LC, vC)
      }
      static Clamp(CC, DC, lC) {
        const oC = new hC;
        return hC.ClampToRef(CC, DC, lC, oC), oC
      }
      static ClampToRef(CC, DC, lC, oC) {
        let aC = CC._x;
        aC = aC > lC._x ? lC._x : aC, aC = aC < DC._x ? DC._x : aC;
        let PC = CC._y;
        PC = PC > lC._y ? lC._y : PC, PC = PC < DC._y ? DC._y : PC;
        let AC = CC._z;
        return AC = AC > lC._z ? lC._z : AC, AC = AC < DC._z ? DC._z : AC, oC.ZDC(aC, PC, AC), oC
      }
      static CheckExtends(CC, DC, lC) {
        DC.minimizeInPlace(CC), lC.maximizeInPlace(CC)
      }
      static Hermite(CC, DC, lC, oC, aC) {
        const PC = aC * aC,
          AC = aC * PC,
          KC = 2 * AC - 3 * PC + 1,
          LC = -2 * AC + 3 * PC,
          vC = AC - 2 * PC + aC,
          bC = AC - PC,
          cC = CC._x * KC + lC._x * LC + DC._x * vC + oC._x * bC,
          kC = CC._y * KC + lC._y * LC + DC._y * vC + oC._y * bC,
          QC = CC._z * KC + lC._z * LC + DC._z * vC + oC._z * bC;
        return new hC(cC, kC, QC)
      }
      static Hermite1stDerivative(CC, DC, lC, oC, aC) {
        const PC = new hC;
        return this.Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC), PC
      }
      static Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC) {
        const AC = aC * aC;
        return PC._x = 6 * (AC - aC) * CC._x + (3 * AC - 4 * aC + 1) * DC._x + 6 * (-AC + aC) * lC._x + (3 * AC - 2 * aC) * oC._x, PC._y = 6 * (AC - aC) * CC._y + (3 * AC - 4 * aC + 1) * DC._y + 6 * (-AC + aC) * lC._y + (3 * AC - 2 * aC) * oC._y, PC._z = 6 * (AC - aC) * CC._z + (3 * AC - 4 * aC + 1) * DC._z + 6 * (-AC + aC) * lC._z + (3 * AC - 2 * aC) * oC._z, PC._isDirty = !0, PC
      }
      static Lerp(CC, DC, lC) {
        const oC = new hC(0, 0, 0);
        return hC.LerpToRef(CC, DC, lC, oC), oC
      }
      static LerpToRef(CC, DC, lC, oC) {
        return oC._x = CC._x + (DC._x - CC._x) * lC, oC._y = CC._y + (DC._y - CC._y) * lC, oC._z = CC._z + (DC._z - CC._z) * lC, oC._isDirty = !0, oC
      }
      static Dot(CC, DC) {
        return CC._x * DC._x + CC._y * DC._y + CC._z * DC._z
      }
      dot(CC) {
        return this._x * CC._x + this._y * CC._y + this._z * CC._z
      }
      static Cross(CC, DC) {
        const lC = new hC;
        return hC.CrossToRef(CC, DC, lC), lC
      }
      static CrossToRef(CC, DC, lC) {
        const oC = CC._y * DC._z - CC._z * DC._y,
          aC = CC._z * DC._x - CC._x * DC._z,
          PC = CC._x * DC._y - CC._y * DC._x;
        return lC.ZDC(oC, aC, PC), lC
      }
      static Normalize(CC) {
        const DC = hC.Zero();
        return hC.NormalizeToRef(CC, DC), DC
      }
      static NormalizeToRef(CC, DC) {
        return CC.normalizeToRef(DC), DC
      }
      static Project(CC, DC, lC, oC) {
        const aC = new hC;
        return hC.ProjectToRef(CC, DC, lC, oC, aC), aC
      }
      static ProjectToRef(CC, DC, lC, oC, aC) {
        const PC = oC.width,
          KC = oC.height,
          LC = oC.x,
          vC = oC.y,
          bC = yC.Matrix[1],
          cC = AC.b.LastCreatedEngine?.isNDCHalfZRange,
          kC = cC ? 1 : .5,
          QC = cC ? 0 : .5;
        rC.FromValuesToRef(PC / 2, 0, 0, 0, 0, -KC / 2, 0, 0, 0, 0, kC, 0, LC + PC / 2, KC / 2 + vC, QC, 1, bC);
        const iC = yC.Matrix[0];
        return DC.multiplyToRef(lC, iC), iC.multiplyToRef(bC, iC), hC.TransformCoordinatesToRef(CC, iC, aC), aC
      }
      static Reflect(CC, DC) {
        return this.ReflectToRef(CC, DC, new hC)
      }
      static ReflectToRef(CC, DC, lC) {
        const oC = iC.tQ[0];
        return oC.mF(DC).scaleInPlace(2 * hC.Dot(CC, DC)), lC.mF(CC).fKC(oC)
      }
      static UnprojectFromTransform(CC, DC, lC, oC, aC) {
        return this.Unproject(CC, DC, lC, oC, aC, rC.IdentityReadOnly)
      }
      static Unproject(CC, DC, lC, oC, aC, PC) {
        const AC = new hC;
        return hC.UnprojectToRef(CC, DC, lC, oC, aC, PC, AC), AC
      }
      static UnprojectToRef(CC, DC, lC, oC, aC, PC, AC) {
        return hC.UnprojectFloatsToRef(CC._x, CC._y, CC._z, DC, lC, oC, aC, PC, AC), AC
      }
      static UnprojectFloatsToRef(CC, DC, lC, oC, aC, PC, KC, LC, vC) {
        const bC = yC.Matrix[0];
        PC.multiplyToRef(KC, bC), bC.multiplyToRef(LC, bC), bC.invert();
        const cC = yC.tQ[0];
        return cC.x = CC / oC * 2 - 1, cC.y = -(DC / aC * 2 - 1), AC.b.LastCreatedEngine?.isNDCHalfZRange ? cC.z = lC : cC.z = 2 * lC - 1, hC.TransformCoordinatesToRef(cC, bC, vC), vC
      }
      static Minimize(CC, DC) {
        const lC = new hC;
        return lC.mF(CC), lC.minimizeInPlace(DC), lC
      }
      static Maximize(CC, DC) {
        const lC = new hC;
        return lC.mF(CC), lC.maximizeInPlace(DC), lC
      }
      static Distance(CC, DC) {
        return Math.sqrt(hC.DistanceSquared(CC, DC))
      }
      static DistanceSquared(CC, DC) {
        const lC = CC._x - DC._x,
          oC = CC._y - DC._y,
          aC = CC._z - DC._z;
        return lC * lC + oC * oC + aC * aC
      }
      static ProjectOnTriangleToRef(CC, DC, lC, aC, PC) {
        const AC = yC.tQ[0],
          LC = yC.tQ[1],
          vC = yC.tQ[2],
          bC = yC.tQ[3],
          cC = yC.tQ[4];
        lC.subtractToRef(DC, AC), aC.subtractToRef(DC, LC), aC.subtractToRef(lC, vC);
        const kC = AC.length(),
          QC = LC.length(),
          rC = vC.length();
        if (kC < oC.c || QC < oC.c || rC < oC.c) return PC.mF(DC), hC.Distance(CC, DC);
        CC.subtractToRef(DC, cC), hC.CrossToRef(AC, LC, bC);
        const iC = bC.length();
        if (iC < oC.c) return PC.mF(DC), hC.Distance(CC, DC);
        bC.normalizeFromLength(iC);
        let XC = cC.length();
        if (XC < oC.c) return PC.mF(DC), 0;
        cC.normalizeFromLength(XC);
        const RC = hC.Dot(bC, cC),
          EC = yC.tQ[5],
          xC = yC.tQ[6];
        EC.mF(bC).scaleInPlace(-XC * RC), xC.mF(CC).addInPlace(EC);
        const nC = yC.tQ[4],
          wC = yC.tQ[5],
          uC = yC.tQ[7],
          jC = yC.tQ[8];
        nC.mF(AC).scaleInPlace(1 / kC), jC.mF(LC).scaleInPlace(1 / QC), nC.addInPlace(jC).scaleInPlace(-1), wC.mF(AC).scaleInPlace(-1 / kC), jC.mF(vC).scaleInPlace(1 / rC), wC.addInPlace(jC).scaleInPlace(-1), uC.mF(vC).scaleInPlace(-1 / rC), jC.mF(LC).scaleInPlace(-1 / QC), uC.addInPlace(jC).scaleInPlace(-1);
        const SC = yC.tQ[9];
        let BC;
        SC.mF(xC).fKC(DC), hC.CrossToRef(nC, SC, jC), BC = hC.Dot(jC, bC);
        const sC = BC;
        SC.mF(xC).fKC(lC), hC.CrossToRef(wC, SC, jC), BC = hC.Dot(jC, bC);
        const ZC = BC;
        SC.mF(xC).fKC(aC), hC.CrossToRef(uC, SC, jC), BC = hC.Dot(jC, bC);
        const UC = BC,
          TC = yC.tQ[10];
        let dC, MC;
        sC > 0 && ZC < 0 ? (TC.mF(AC), dC = DC, MC = lC) : ZC > 0 && UC < 0 ? (TC.mF(vC), dC = lC, MC = aC) : (TC.mF(LC).scaleInPlace(-1), dC = aC, MC = DC);
        const IC = yC.tQ[9],
          eC = yC.tQ[4];
        dC.subtractToRef(xC, jC), MC.subtractToRef(xC, IC), hC.CrossToRef(jC, IC, eC);
        if (!(hC.Dot(eC, bC) < 0)) return PC.mF(xC), Math.abs(XC * RC);
        const qC = yC.tQ[5];
        hC.CrossToRef(TC, eC, qC), qC.normalize();
        const tC = yC.tQ[9];
        tC.mF(dC).fKC(xC);
        const FC = tC.length();
        if (FC < oC.c) return PC.mF(dC), hC.Distance(CC, dC);
        tC.normalizeFromLength(FC);
        const JC = hC.Dot(qC, tC),
          OC = yC.tQ[7];
        OC.mF(xC).addInPlace(qC.scaleInPlace(FC * JC)), jC.mF(OC).fKC(dC), XC = TC.length(), TC.normalizeFromLength(XC);
        let VC = hC.Dot(jC, TC) / Math.max(XC, oC.c);
        return VC = (0, KC.Clamp)(VC, 0, 1), OC.mF(dC).addInPlace(TC.scaleInPlace(VC * XC)), PC.mF(OC), hC.Distance(CC, OC)
      }
      static Center(CC, DC) {
        return hC.CenterToRef(CC, DC, hC.Zero())
      }
      static CenterToRef(CC, DC, lC) {
        return lC.ZDC((CC._x + DC._x) / 2, (CC._y + DC._y) / 2, (CC._z + DC._z) / 2)
      }
      static RotationFromAxis(CC, DC, lC) {
        const oC = new hC;
        return hC.RotationFromAxisToRef(CC, DC, lC, oC), oC
      }
      static RotationFromAxisToRef(CC, DC, lC, oC) {
        const aC = yC.Quaternion[0];
        return QC.RotationQuaternionFromAxisToRef(CC, DC, lC, aC), aC.toEulerAnglesToRef(oC), oC
      }
    }
    hC._V8PerformanceHack = new hC(.5, .5, .5), hC._UpReadOnly = hC.Up(), hC._DownReadOnly = hC.Down(), hC._LeftHandedForwardReadOnly = hC.Forward(!1), hC._RightHandedForwardReadOnly = hC.Forward(!0), hC._LeftHandedBackwardReadOnly = hC.Backward(!1), hC._RightHandedBackwardReadOnly = hC.Backward(!0), hC._RightReadOnly = hC.Right(), hC._LeftReadOnly = hC.Left(), hC._ZeroReadOnly = hC.Zero(), hC._OneReadOnly = hC.One();
    class kC {
      get x() {
        return this._x
      }
      set x(CC) {
        this._x = CC, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(CC) {
        this._y = CC, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(CC) {
        this._z = CC, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(CC) {
        this._w = CC, this._isDirty = !0
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = CC, this._y = DC, this._z = lC, this._w = oC
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let CC = bC(this._x);
        return CC = 397 * CC ^ bC(this._y), CC = 397 * CC ^ bC(this._z), CC = 397 * CC ^ bC(this._w), CC
      }
      OaC() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(CC, DC) {
        return void 0 === DC && (DC = 0), CC[DC] = this._x, CC[DC + 1] = this._y, CC[DC + 2] = this._z, CC[DC + 3] = this._w, this
      }
      Nb(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return kC.FromArrayToRef(CC, DC, this), this
      }
      addInPlace(CC) {
        return this.x += CC._x, this.y += CC._y, this.z += CC._z, this.w += CC._w, this
      }
      addInPlaceFromFloats(CC, DC, lC, oC) {
        return this.x += CC, this.y += DC, this.z += lC, this.w += oC, this
      }
      add(CC) {
        return new kC(this._x + CC.x, this._y + CC.y, this._z + CC.z, this._w + CC.w)
      }
      addToRef(CC, DC) {
        return DC.x = this._x + CC.x, DC.y = this._y + CC.y, DC.z = this._z + CC.z, DC.w = this._w + CC.w, DC
      }
      fKC(CC) {
        return this.x -= CC.x, this.y -= CC.y, this.z -= CC.z, this.w -= CC.w, this
      }
      subtract(CC) {
        return new kC(this._x - CC.x, this._y - CC.y, this._z - CC.z, this._w - CC.w)
      }
      subtractToRef(CC, DC) {
        return DC.x = this._x - CC.x, DC.y = this._y - CC.y, DC.z = this._z - CC.z, DC.w = this._w - CC.w, DC
      }
      subtractFromFloats(CC, DC, lC, oC) {
        return new kC(this._x - CC, this._y - DC, this._z - lC, this._w - oC)
      }
      subtractFromFloatsToRef(CC, DC, lC, oC, aC) {
        return aC.x = this._x - CC, aC.y = this._y - DC, aC.z = this._z - lC, aC.w = this._w - oC, aC
      }
      gr() {
        return new kC(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(CC) {
        return CC.x = -this._x, CC.y = -this._y, CC.z = -this._z, CC.w = -this._w, CC
      }
      scaleInPlace(CC) {
        return this.x *= CC, this.y *= CC, this.z *= CC, this.w *= CC, this
      }
      scale(CC) {
        return new kC(this._x * CC, this._y * CC, this._z * CC, this._w * CC)
      }
      scaleToRef(CC, DC) {
        return DC.x = this._x * CC, DC.y = this._y * CC, DC.z = this._z * CC, DC.w = this._w * CC, DC
      }
      scaleAndAddToRef(CC, DC) {
        return DC.x += this._x * CC, DC.y += this._y * CC, DC.z += this._z * CC, DC.w += this._w * CC, DC
      }
      equals(CC) {
        return CC && this._x === CC.x && this._y === CC.y && this._z === CC.z && this._w === CC.w
      }
      equalsWithEpsilon(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.c;
        return CC && (0, KC.WithinEpsilon)(this._x, CC.x, DC) && (0, KC.WithinEpsilon)(this._y, CC.y, DC) && (0, KC.WithinEpsilon)(this._z, CC.z, DC) && (0, KC.WithinEpsilon)(this._w, CC.w, DC)
      }
      ILC(CC, DC, lC, oC) {
        return this._x === CC && this._y === DC && this._z === lC && this._w === oC
      }
      multiplyInPlace(CC) {
        return this.x *= CC.x, this.y *= CC.y, this.z *= CC.z, this.w *= CC.w, this
      }
      multiply(CC) {
        return new kC(this._x * CC.x, this._y * CC.y, this._z * CC.z, this._w * CC.w)
      }
      multiplyToRef(CC, DC) {
        return DC.x = this._x * CC.x, DC.y = this._y * CC.y, DC.z = this._z * CC.z, DC.w = this._w * CC.w, DC
      }
      multiplyByFloats(CC, DC, lC, oC) {
        return new kC(this._x * CC, this._y * DC, this._z * lC, this._w * oC)
      }
      divide(CC) {
        return new kC(this._x / CC.x, this._y / CC.y, this._z / CC.z, this._w / CC.w)
      }
      divideToRef(CC, DC) {
        return DC.x = this._x / CC.x, DC.y = this._y / CC.y, DC.z = this._z / CC.z, DC.w = this._w / CC.w, DC
      }
      divideInPlace(CC) {
        return this.divideToRef(CC, this)
      }
      minimizeInPlace(CC) {
        return CC.x < this._x && (this.x = CC.x), CC.y < this._y && (this.y = CC.y), CC.z < this._z && (this.z = CC.z), CC.w < this._w && (this.w = CC.w), this
      }
      maximizeInPlace(CC) {
        return CC.x > this._x && (this.x = CC.x), CC.y > this._y && (this.y = CC.y), CC.z > this._z && (this.z = CC.z), CC.w > this._w && (this.w = CC.w), this
      }
      minimizeInPlaceFromFloats(CC, DC, lC, oC) {
        return this.x = Math.min(CC, this._x), this.y = Math.min(DC, this._y), this.z = Math.min(lC, this._z), this.w = Math.min(oC, this._w), this
      }
      maximizeInPlaceFromFloats(CC, DC, lC, oC) {
        return this.x = Math.max(CC, this._x), this.y = Math.max(DC, this._y), this.z = Math.max(lC, this._z), this.w = Math.max(oC, this._w), this
      }
      floorToRef(CC) {
        return CC.x = Math.floor(this._x), CC.y = Math.floor(this._y), CC.z = Math.floor(this._z), CC.w = Math.floor(this._w), CC
      }
      floor() {
        return new kC(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(CC) {
        return CC.x = this._x - Math.floor(this._x), CC.y = this._y - Math.floor(this._y), CC.z = this._z - Math.floor(this._z), CC.w = this._w - Math.floor(this._w), CC
      }
      fract() {
        return new kC(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
      normalizeFromLength(CC) {
        return 0 === CC || 1 === CC ? this : this.scaleInPlace(1 / CC)
      }
      normalizeToNew() {
        return this.normalizeToRef(new kC)
      }
      normalizeToRef(CC) {
        const DC = this.length();
        return 0 === DC || 1 === DC ? (CC.x = this._x, CC.y = this._y, CC.z = this._z, CC.w = this._w, CC) : this.scaleToRef(1 / DC, CC)
      }
      toVector3() {
        return new hC(this._x, this._y, this._z)
      }
      clone() {
        return new kC(this._x, this._y, this._z, this._w)
      }
      mF(CC) {
        return this.x = CC.x, this.y = CC.y, this.z = CC.z, this.w = CC.w, this
      }
      ZDC(CC, DC, lC, oC) {
        return this.x = CC, this.y = DC, this.z = lC, this.w = oC, this
      }
      set(CC, DC, lC, oC) {
        return this.ZDC(CC, DC, lC, oC)
      }
      pCC(CC) {
        return this.x = this.y = this.z = this.w = CC, this
      }
      dot(CC) {
        return this._x * CC.x + this._y * CC.y + this._z * CC.z + this._w * CC.w
      }
      static FromArray(CC, DC) {
        return DC || (DC = 0), new kC(CC[DC], CC[DC + 1], CC[DC + 2], CC[DC + 3])
      }
      static FromArrayToRef(CC, DC, lC) {
        return lC.x = CC[DC], lC.y = CC[DC + 1], lC.z = CC[DC + 2], lC.w = CC[DC + 3], lC
      }
      static FromFloatArrayToRef(CC, DC, lC) {
        return kC.FromArrayToRef(CC, DC, lC), lC
      }
      static FromFloatsToRef(CC, DC, lC, oC, aC) {
        return aC.x = CC, aC.y = DC, aC.z = lC, aC.w = oC, aC
      }
      static Zero() {
        return new kC(0, 0, 0, 0)
      }
      static One() {
        return new kC(1, 1, 1, 1)
      }
      static Random() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new kC((0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC))
      }
      static RandomToRef() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        return lC.x = (0, KC.RandomRange)(CC, DC), lC.y = (0, KC.RandomRange)(CC, DC), lC.z = (0, KC.RandomRange)(CC, DC), lC.w = (0, KC.RandomRange)(CC, DC), lC
      }
      static Clamp(CC, DC, lC) {
        return kC.ClampToRef(CC, DC, lC, new kC)
      }
      static ClampToRef(CC, DC, lC, oC) {
        return oC.x = (0, KC.Clamp)(CC.x, DC.x, lC.x), oC.y = (0, KC.Clamp)(CC.y, DC.y, lC.y), oC.z = (0, KC.Clamp)(CC.z, DC.z, lC.z), oC.w = (0, KC.Clamp)(CC.w, DC.w, lC.w), oC
      }
      static CheckExtends(CC, DC, lC) {
        DC.minimizeInPlace(CC), lC.maximizeInPlace(CC)
      }
      static get ZeroReadOnly() {
        return kC._ZeroReadOnly
      }
      static Normalize(CC) {
        return kC.NormalizeToRef(CC, new kC)
      }
      static NormalizeToRef(CC, DC) {
        return CC.normalizeToRef(DC), DC
      }
      static Minimize(CC, DC) {
        const lC = new kC;
        return lC.mF(CC), lC.minimizeInPlace(DC), lC
      }
      static Maximize(CC, DC) {
        const lC = new kC;
        return lC.mF(CC), lC.maximizeInPlace(DC), lC
      }
      static Distance(CC, DC) {
        return Math.sqrt(kC.DistanceSquared(CC, DC))
      }
      static DistanceSquared(CC, DC) {
        const lC = CC.x - DC.x,
          oC = CC.y - DC.y,
          aC = CC.z - DC.z,
          PC = CC.w - DC.w;
        return lC * lC + oC * oC + aC * aC + PC * PC
      }
      static Center(CC, DC) {
        return kC.CenterToRef(CC, DC, new kC)
      }
      static CenterToRef(CC, DC, lC) {
        return lC.x = (CC.x + DC.x) / 2, lC.y = (CC.y + DC.y) / 2, lC.z = (CC.z + DC.z) / 2, lC.w = (CC.w + DC.w) / 2, lC
      }
      static TransformCoordinates(CC, DC) {
        return kC.TransformCoordinatesToRef(CC, DC, new kC)
      }
      static TransformCoordinatesToRef(CC, DC, lC) {
        return kC.TransformCoordinatesFromFloatsToRef(CC._x, CC._y, CC._z, DC, lC), lC
      }
      static TransformCoordinatesFromFloatsToRef(CC, DC, lC, oC, aC) {
        const PC = oC.m,
          AC = CC * PC[0] + DC * PC[4] + lC * PC[8] + PC[12],
          KC = CC * PC[1] + DC * PC[5] + lC * PC[9] + PC[13],
          LC = CC * PC[2] + DC * PC[6] + lC * PC[10] + PC[14],
          vC = CC * PC[3] + DC * PC[7] + lC * PC[11] + PC[15];
        return aC.x = AC, aC.y = KC, aC.z = LC, aC.w = vC, aC
      }
      static TransformNormal(CC, DC) {
        return kC.TransformNormalToRef(CC, DC, new kC)
      }
      static TransformNormalToRef(CC, DC, lC) {
        const oC = DC.m,
          aC = CC.x * oC[0] + CC.y * oC[4] + CC.z * oC[8],
          PC = CC.x * oC[1] + CC.y * oC[5] + CC.z * oC[9],
          AC = CC.x * oC[2] + CC.y * oC[6] + CC.z * oC[10];
        return lC.x = aC, lC.y = PC, lC.z = AC, lC.w = CC.w, lC
      }
      static TransformNormalFromFloatsToRef(CC, DC, lC, oC, aC, PC) {
        const AC = aC.m;
        return PC.x = CC * AC[0] + DC * AC[4] + lC * AC[8], PC.y = CC * AC[1] + DC * AC[5] + lC * AC[9], PC.z = CC * AC[2] + DC * AC[6] + lC * AC[10], PC.w = oC, PC
      }
      static FromVector3(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new kC(CC._x, CC._y, CC._z, DC)
      }
      static Dot(CC, DC) {
        return CC.x * DC.x + CC.y * DC.y + CC.z * DC.z + CC.w * DC.w
      }
    }
    kC._V8PerformanceHack = new kC(.5, .5, .5, .5), kC._ZeroReadOnly = kC.Zero();
    class QC {
      get x() {
        return this._x
      }
      set x(CC) {
        this._x = CC, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(CC) {
        this._y = CC, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(CC) {
        this._z = CC, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(CC) {
        this._w = CC, this._isDirty = !0
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = CC, this._y = DC, this._z = lC, this._w = oC
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let CC = bC(this._x);
        return CC = 397 * CC ^ bC(this._y), CC = 397 * CC ^ bC(this._z), CC = 397 * CC ^ bC(this._w), CC
      }
      OaC() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return CC[DC] = this._x, CC[DC + 1] = this._y, CC[DC + 2] = this._z, CC[DC + 3] = this._w, this
      }
      Nb(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return QC.FromArrayToRef(CC, DC, this)
      }
      equals(CC) {
        return CC && this._x === CC._x && this._y === CC._y && this._z === CC._z && this._w === CC._w
      }
      equalsWithEpsilon(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.c;
        return CC && (0, KC.WithinEpsilon)(this._x, CC._x, DC) && (0, KC.WithinEpsilon)(this._y, CC._y, DC) && (0, KC.WithinEpsilon)(this._z, CC._z, DC) && (0, KC.WithinEpsilon)(this._w, CC._w, DC)
      }
      isApprox(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.c;
        return CC && ((0, KC.WithinEpsilon)(this._x, CC._x, DC) && (0, KC.WithinEpsilon)(this._y, CC._y, DC) && (0, KC.WithinEpsilon)(this._z, CC._z, DC) && (0, KC.WithinEpsilon)(this._w, CC._w, DC) || (0, KC.WithinEpsilon)(this._x, -CC._x, DC) && (0, KC.WithinEpsilon)(this._y, -CC._y, DC) && (0, KC.WithinEpsilon)(this._z, -CC._z, DC) && (0, KC.WithinEpsilon)(this._w, -CC._w, DC))
      }
      clone() {
        return new QC(this._x, this._y, this._z, this._w)
      }
      mF(CC) {
        return this._x = CC._x, this._y = CC._y, this._z = CC._z, this._w = CC._w, this._isDirty = !0, this
      }
      ZDC(CC, DC, lC, oC) {
        return this._x = CC, this._y = DC, this._z = lC, this._w = oC, this._isDirty = !0, this
      }
      set(CC, DC, lC, oC) {
        return this.ZDC(CC, DC, lC, oC)
      }
      pCC(CC) {
        return this.ZDC(CC, CC, CC, CC)
      }
      add(CC) {
        return new QC(this._x + CC._x, this._y + CC._y, this._z + CC._z, this._w + CC._w)
      }
      addInPlace(CC) {
        return this._x += CC._x, this._y += CC._y, this._z += CC._z, this._w += CC._w, this._isDirty = !0, this
      }
      addToRef(CC, DC) {
        return DC._x = this._x + CC._x, DC._y = this._y + CC._y, DC._z = this._z + CC._z, DC._w = this._w + CC._w, DC._isDirty = !0, DC
      }
      addInPlaceFromFloats(CC, DC, lC, oC) {
        return this._x += CC, this._y += DC, this._z += lC, this._w += oC, this._isDirty = !0, this
      }
      subtractToRef(CC, DC) {
        return DC._x = this._x - CC._x, DC._y = this._y - CC._y, DC._z = this._z - CC._z, DC._w = this._w - CC._w, DC._isDirty = !0, DC
      }
      subtractFromFloats(CC, DC, lC, oC) {
        return this.subtractFromFloatsToRef(CC, DC, lC, oC, new QC)
      }
      subtractFromFloatsToRef(CC, DC, lC, oC, aC) {
        return aC._x = this._x - CC, aC._y = this._y - DC, aC._z = this._z - lC, aC._w = this._w - oC, aC._isDirty = !0, aC
      }
      subtract(CC) {
        return new QC(this._x - CC._x, this._y - CC._y, this._z - CC._z, this._w - CC._w)
      }
      fKC(CC) {
        return this._x -= CC._x, this._y -= CC._y, this._z -= CC._z, this._w -= CC._w, this._isDirty = !0, this
      }
      scale(CC) {
        return new QC(this._x * CC, this._y * CC, this._z * CC, this._w * CC)
      }
      scaleToRef(CC, DC) {
        return DC._x = this._x * CC, DC._y = this._y * CC, DC._z = this._z * CC, DC._w = this._w * CC, DC._isDirty = !0, DC
      }
      scaleInPlace(CC) {
        return this._x *= CC, this._y *= CC, this._z *= CC, this._w *= CC, this._isDirty = !0, this
      }
      scaleAndAddToRef(CC, DC) {
        return DC._x += this._x * CC, DC._y += this._y * CC, DC._z += this._z * CC, DC._w += this._w * CC, DC._isDirty = !0, DC
      }
      multiply(CC) {
        const DC = new QC(0, 0, 0, 1);
        return this.multiplyToRef(CC, DC), DC
      }
      multiplyToRef(CC, DC) {
        const lC = this._x * CC._w + this._y * CC._z - this._z * CC._y + this._w * CC._x,
          oC = -this._x * CC._z + this._y * CC._w + this._z * CC._x + this._w * CC._y,
          aC = this._x * CC._y - this._y * CC._x + this._z * CC._w + this._w * CC._z,
          PC = -this._x * CC._x - this._y * CC._y - this._z * CC._z + this._w * CC._w;
        return DC.ZDC(lC, oC, aC, PC), DC
      }
      multiplyInPlace(CC) {
        return this.multiplyToRef(CC, this)
      }
      multiplyByFloats(CC, DC, lC, oC) {
        return this._x *= CC, this._y *= DC, this._z *= lC, this._w *= oC, this._isDirty = !0, this
      }
      divide(CC) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(CC, DC) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(CC) {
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
      gr() {
        return this.negateToRef(new QC)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(CC) {
        return CC._x = -this._x, CC._y = -this._y, CC._z = -this._z, CC._w = -this._w, CC._isDirty = !0, CC
      }
      ILC(CC, DC, lC, oC) {
        return this._x === CC && this._y === DC && this._z === lC && this._w === oC
      }
      floorToRef(CC) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(CC) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(CC) {
        return CC.ZDC(-this._x, -this._y, -this._z, this._w), CC
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new QC(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const CC = this.conjugate(),
          DC = this.lengthSquared();
        return 0 == DC || 1 == DC || CC.scaleInPlace(1 / DC), CC
      }
      invertInPlace() {
        this.conjugateInPlace();
        const CC = this.lengthSquared();
        return 0 == CC || 1 == CC || this.scaleInPlace(1 / CC), this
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
      normalizeFromLength(CC) {
        return 0 === CC || 1 === CC ? this : this.scaleInPlace(1 / CC)
      }
      normalizeToNew() {
        const CC = new QC(0, 0, 0, 1);
        return this.normalizeToRef(CC), CC
      }
      normalizeToRef(CC) {
        const DC = this.length();
        return 0 === DC || 1 === DC ? CC.ZDC(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / DC, CC)
      }
      toEulerAngles() {
        const CC = hC.Zero();
        return this.toEulerAnglesToRef(CC), CC
      }
      toEulerAnglesToRef(CC) {
        const DC = this._z,
          lC = this._x,
          oC = this._y,
          aC = this._w,
          PC = oC * DC - lC * aC,
          AC = .4999999;
        if (PC < -AC) CC._y = 2 * Math.atan2(oC, aC), CC._x = Math.PI / 2, CC._z = 0, CC._isDirty = !0;
        else if (PC > AC) CC._y = 2 * Math.atan2(oC, aC), CC._x = -Math.PI / 2, CC._z = 0, CC._isDirty = !0;
        else {
          const AC = aC * aC,
            KC = DC * DC,
            LC = lC * lC,
            vC = oC * oC;
          CC._z = Math.atan2(2 * (lC * oC + DC * aC), -KC - LC + vC + AC), CC._x = Math.asin(-2 * PC), CC._y = Math.atan2(2 * (DC * lC + oC * aC), KC - LC - vC + AC), CC._isDirty = !0
        }
        return CC
      }
      toAlphaBetaGammaToRef(CC) {
        const DC = this._z,
          lC = this._x,
          oC = this._y,
          aC = this._w,
          PC = Math.sqrt(lC * lC + oC * oC),
          AC = Math.sqrt(DC * DC + aC * aC),
          KC = 2 * Math.atan2(PC, AC),
          LC = 2 * Math.atan2(DC, aC),
          vC = 2 * Math.atan2(oC, lC),
          bC = (LC + vC) / 2,
          cC = (LC - vC) / 2;
        return CC.set(cC, KC, bC), CC
      }
      toRotationMatrix(CC) {
        return rC.FromQuaternionToRef(this, CC), CC
      }
      fromRotationMatrix(CC) {
        return QC.FromRotationMatrixToRef(CC, this), this
      }
      dot(CC) {
        return this._x * CC._x + this._y * CC._y + this._z * CC._z + this._w * CC._w
      }
      toAxisAngle() {
        const CC = hC.Zero();
        return {
          axis: CC,
          angle: this.toAxisAngleToRef(CC)
        }
      }
      toAxisAngleToRef(CC) {
        let DC;
        const lC = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          oC = this._w;
        return lC > 0 ? (DC = 2 * Math.atan2(lC, oC), CC.set(this._x / lC, this._y / lC, this._z / lC)) : (DC = 0, CC.set(1, 0, 0)), DC
      }
      static FromRotationMatrix(CC) {
        const DC = new QC;
        return QC.FromRotationMatrixToRef(CC, DC), DC
      }
      static FromRotationMatrixToRef(CC, DC) {
        const lC = CC.m,
          oC = lC[0],
          aC = lC[4],
          PC = lC[8],
          AC = lC[1],
          KC = lC[5],
          LC = lC[9],
          vC = lC[2],
          bC = lC[6],
          cC = lC[10],
          hC = oC + KC + cC;
        let kC;
        return hC > 0 ? (kC = .5 / Math.sqrt(hC + 1), DC._w = .25 / kC, DC._x = (bC - LC) * kC, DC._y = (PC - vC) * kC, DC._z = (AC - aC) * kC, DC._isDirty = !0) : oC > KC && oC > cC ? (kC = 2 * Math.sqrt(1 + oC - KC - cC), DC._w = (bC - LC) / kC, DC._x = .25 * kC, DC._y = (aC + AC) / kC, DC._z = (PC + vC) / kC, DC._isDirty = !0) : KC > cC ? (kC = 2 * Math.sqrt(1 + KC - oC - cC), DC._w = (PC - vC) / kC, DC._x = (aC + AC) / kC, DC._y = .25 * kC, DC._z = (LC + bC) / kC, DC._isDirty = !0) : (kC = 2 * Math.sqrt(1 + cC - oC - KC), DC._w = (AC - aC) / kC, DC._x = (PC + vC) / kC, DC._y = (LC + bC) / kC, DC._z = .25 * kC, DC._isDirty = !0), DC
      }
      static Dot(CC, DC) {
        return CC._x * DC._x + CC._y * DC._y + CC._z * DC._z + CC._w * DC._w
      }
      static AreClose(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const oC = QC.Dot(CC, DC);
        return 1 - oC * oC <= lC
      }
      static SmoothToRef(CC, DC, lC, oC, aC) {
        let PC = 0 === oC ? 1 : lC / oC;
        return PC = (0, KC.Clamp)(PC, 0, 1), QC.SlerpToRef(CC, DC, PC, aC), aC
      }
      static Zero() {
        return new QC(0, 0, 0, 0)
      }
      static Inverse(CC) {
        return new QC(-CC._x, -CC._y, -CC._z, CC._w)
      }
      static InverseToRef(CC, DC) {
        return DC.set(-CC._x, -CC._y, -CC._z, CC._w), DC
      }
      static Identity() {
        return new QC(0, 0, 0, 1)
      }
      static IsIdentity(CC) {
        return CC && 0 === CC._x && 0 === CC._y && 0 === CC._z && 1 === CC._w
      }
      static RotationAxis(CC, DC) {
        return QC.RotationAxisToRef(CC, DC, new QC)
      }
      static RotationAxisToRef(CC, DC, lC) {
        lC._w = Math.cos(DC / 2);
        const oC = Math.sin(DC / 2) / CC.length();
        return lC._x = CC._x * oC, lC._y = CC._y * oC, lC._z = CC._z * oC, lC._isDirty = !0, lC
      }
      static FromArray(CC, DC) {
        return DC || (DC = 0), new QC(CC[DC], CC[DC + 1], CC[DC + 2], CC[DC + 3])
      }
      static FromArrayToRef(CC, DC, lC) {
        return lC._x = CC[DC], lC._y = CC[DC + 1], lC._z = CC[DC + 2], lC._w = CC[DC + 3], lC._isDirty = !0, lC
      }
      static FromFloatsToRef(CC, DC, lC, oC, aC) {
        return aC.ZDC(CC, DC, lC, oC), aC
      }
      static FromEulerAngles(CC, DC, lC) {
        const oC = new QC;
        return QC.RotationYawPitchRollToRef(DC, CC, lC, oC), oC
      }
      static FromEulerAnglesToRef(CC, DC, lC, oC) {
        return QC.RotationYawPitchRollToRef(DC, CC, lC, oC), oC
      }
      static FromEulerVector(CC) {
        const DC = new QC;
        return QC.RotationYawPitchRollToRef(CC._y, CC._x, CC._z, DC), DC
      }
      static FromEulerVectorToRef(CC, DC) {
        return QC.RotationYawPitchRollToRef(CC._y, CC._x, CC._z, DC), DC
      }
      static FromUnitVectorsToRef(CC, DC, lC) {
        let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oC.c;
        const PC = hC.Dot(CC, DC) + 1;
        return PC < aC ? Math.abs(CC.x) > Math.abs(CC.z) ? lC.set(-CC.y, CC.x, 0, 0) : lC.set(0, -CC.z, CC.y, 0) : (hC.CrossToRef(CC, DC, iC.tQ[0]), lC.set(iC.tQ[0].x, iC.tQ[0].y, iC.tQ[0].z, PC)), lC.normalize()
      }
      static RotationYawPitchRoll(CC, DC, lC) {
        const oC = new QC;
        return QC.RotationYawPitchRollToRef(CC, DC, lC, oC), oC
      }
      static RotationYawPitchRollToRef(CC, DC, lC, oC) {
        const aC = .5 * lC,
          PC = .5 * DC,
          AC = .5 * CC,
          KC = Math.sin(aC),
          LC = Math.cos(aC),
          vC = Math.sin(PC),
          bC = Math.cos(PC),
          cC = Math.sin(AC),
          hC = Math.cos(AC);
        return oC._x = hC * vC * LC + cC * bC * KC, oC._y = cC * bC * LC - hC * vC * KC, oC._z = hC * bC * KC - cC * vC * LC, oC._w = hC * bC * LC + cC * vC * KC, oC._isDirty = !0, oC
      }
      static RotationAlphaBetaGamma(CC, DC, lC) {
        const oC = new QC;
        return QC.RotationAlphaBetaGammaToRef(CC, DC, lC, oC), oC
      }
      static RotationAlphaBetaGammaToRef(CC, DC, lC, oC) {
        const aC = .5 * (lC + CC),
          PC = .5 * (lC - CC),
          AC = .5 * DC;
        return oC._x = Math.cos(PC) * Math.sin(AC), oC._y = Math.sin(PC) * Math.sin(AC), oC._z = Math.sin(aC) * Math.cos(AC), oC._w = Math.cos(aC) * Math.cos(AC), oC._isDirty = !0, oC
      }
      static RotationQuaternionFromAxis(CC, DC, lC) {
        const oC = new QC(0, 0, 0, 0);
        return QC.RotationQuaternionFromAxisToRef(CC, DC, lC, oC), oC
      }
      static RotationQuaternionFromAxisToRef(CC, DC, lC, oC) {
        const aC = yC.Matrix[0];
        return CC = CC.normalizeToRef(yC.tQ[0]), DC = DC.normalizeToRef(yC.tQ[1]), lC = lC.normalizeToRef(yC.tQ[2]), rC.FromXYZAxesToRef(CC, DC, lC, aC), QC.FromRotationMatrixToRef(aC, oC), oC
      }
      static FromLookDirectionLH(CC, DC) {
        const lC = new QC;
        return QC.FromLookDirectionLHToRef(CC, DC, lC), lC
      }
      static FromLookDirectionLHToRef(CC, DC, lC) {
        const oC = yC.Matrix[0];
        return rC.LookDirectionLHToRef(CC, DC, oC), QC.FromRotationMatrixToRef(oC, lC), lC
      }
      static FromLookDirectionRH(CC, DC) {
        const lC = new QC;
        return QC.FromLookDirectionRHToRef(CC, DC, lC), lC
      }
      static FromLookDirectionRHToRef(CC, DC, lC) {
        const oC = yC.Matrix[0];
        return rC.LookDirectionRHToRef(CC, DC, oC), QC.FromRotationMatrixToRef(oC, lC)
      }
      static Slerp(CC, DC, lC) {
        const oC = QC.Identity();
        return QC.SlerpToRef(CC, DC, lC, oC), oC
      }
      static SlerpToRef(CC, DC, lC, oC) {
        let aC, PC, AC = CC._x * DC._x + CC._y * DC._y + CC._z * DC._z + CC._w * DC._w,
          KC = !1;
        if (AC < 0 && (KC = !0, AC = -AC), AC > .999999) PC = 1 - lC, aC = KC ? -lC : lC;
        else {
          const CC = Math.acos(AC),
            DC = 1 / Math.sin(CC);
          PC = Math.sin((1 - lC) * CC) * DC, aC = KC ? -Math.sin(lC * CC) * DC : Math.sin(lC * CC) * DC
        }
        return oC._x = PC * CC._x + aC * DC._x, oC._y = PC * CC._y + aC * DC._y, oC._z = PC * CC._z + aC * DC._z, oC._w = PC * CC._w + aC * DC._w, oC._isDirty = !0, oC
      }
      static Hermite(CC, DC, lC, oC, aC) {
        const PC = aC * aC,
          AC = aC * PC,
          KC = 2 * AC - 3 * PC + 1,
          LC = -2 * AC + 3 * PC,
          vC = AC - 2 * PC + aC,
          bC = AC - PC,
          cC = CC._x * KC + lC._x * LC + DC._x * vC + oC._x * bC,
          hC = CC._y * KC + lC._y * LC + DC._y * vC + oC._y * bC,
          kC = CC._z * KC + lC._z * LC + DC._z * vC + oC._z * bC,
          rC = CC._w * KC + lC._w * LC + DC._w * vC + oC._w * bC;
        return new QC(cC, hC, kC, rC)
      }
      static Hermite1stDerivative(CC, DC, lC, oC, aC) {
        const PC = new QC;
        return this.Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC), PC
      }
      static Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC) {
        const AC = aC * aC;
        return PC._x = 6 * (AC - aC) * CC._x + (3 * AC - 4 * aC + 1) * DC._x + 6 * (-AC + aC) * lC._x + (3 * AC - 2 * aC) * oC._x, PC._y = 6 * (AC - aC) * CC._y + (3 * AC - 4 * aC + 1) * DC._y + 6 * (-AC + aC) * lC._y + (3 * AC - 2 * aC) * oC._y, PC._z = 6 * (AC - aC) * CC._z + (3 * AC - 4 * aC + 1) * DC._z + 6 * (-AC + aC) * lC._z + (3 * AC - 2 * aC) * oC._z, PC._w = 6 * (AC - aC) * CC._w + (3 * AC - 4 * aC + 1) * DC._w + 6 * (-AC + aC) * lC._w + (3 * AC - 2 * aC) * oC._w, PC._isDirty = !0, PC
      }
      static Normalize(CC) {
        const DC = QC.Zero();
        return QC.NormalizeToRef(CC, DC), DC
      }
      static NormalizeToRef(CC, DC) {
        return CC.normalizeToRef(DC), DC
      }
      static Clamp(CC, DC, lC) {
        const oC = new QC;
        return QC.ClampToRef(CC, DC, lC, oC), oC
      }
      static ClampToRef(CC, DC, lC, oC) {
        return oC.ZDC((0, KC.Clamp)(CC.x, DC.x, lC.x), (0, KC.Clamp)(CC.y, DC.y, lC.y), (0, KC.Clamp)(CC.z, DC.z, lC.z), (0, KC.Clamp)(CC.w, DC.w, lC.w))
      }
      static Random() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new QC((0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC))
      }
      static RandomToRef() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).ZDC((0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC), (0, KC.RandomRange)(CC, DC))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(CC, DC) {
        return Math.sqrt(QC.DistanceSquared(CC, DC))
      }
      static DistanceSquared(CC, DC) {
        const lC = CC.x - DC.x,
          oC = CC.y - DC.y,
          aC = CC.z - DC.z,
          PC = CC.w - DC.w;
        return lC * lC + oC * oC + aC * aC + PC * PC
      }
      static Center(CC, DC) {
        return QC.CenterToRef(CC, DC, QC.Zero())
      }
      static CenterToRef(CC, DC, lC) {
        return lC.ZDC((CC.x + DC.x) / 2, (CC.y + DC.y) / 2, (CC.z + DC.z) / 2, (CC.w + DC.w) / 2)
      }
    }
    QC._V8PerformanceHack = new QC(.5, .5, .5, .5);
    class rC {
      static get Use64Bits() {
        return PC.d.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = LC.m._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = CC, this._isIdentity3x2 = CC || lC, this._isIdentityDirty = !this._isIdentity && DC, this._isIdentity3x2Dirty = !this._isIdentity3x2 && oC
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, PC.d.MatrixTrackPrecisionChange && PC.d.MatrixTrackedMatrices.push(this), this._m = new PC.d.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const CC = this._m;
          this._isIdentity = 1 === CC[0] && 0 === CC[1] && 0 === CC[2] && 0 === CC[3] && 0 === CC[4] && 1 === CC[5] && 0 === CC[6] && 0 === CC[7] && 0 === CC[8] && 0 === CC[9] && 1 === CC[10] && 0 === CC[11] && 0 === CC[12] && 0 === CC[13] && 0 === CC[14] && 1 === CC[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const CC = this._m,
          DC = CC[0],
          lC = CC[1],
          oC = CC[2],
          aC = CC[3],
          PC = CC[4],
          AC = CC[5],
          KC = CC[6],
          LC = CC[7],
          vC = CC[8],
          bC = CC[9],
          cC = CC[10],
          hC = CC[11],
          kC = CC[12],
          QC = CC[13],
          rC = CC[14],
          yC = CC[15],
          iC = cC * yC - rC * hC,
          XC = bC * yC - QC * hC,
          RC = bC * rC - QC * cC,
          EC = vC * yC - kC * hC,
          xC = vC * rC - cC * kC,
          nC = vC * QC - kC * bC;
        return DC * +(AC * iC - KC * XC + LC * RC) + lC * -(PC * iC - KC * EC + LC * xC) + oC * +(PC * XC - AC * EC + LC * nC) + aC * -(PC * RC - AC * xC + KC * nC)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!CC) return this._m;
        const lC = this._m;
        for (let oC = 0; oC < 16; oC++) CC[DC + oC] = lC[oC];
        return this
      }
      OaC() {
        return this._m
      }
      Nb(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rC.FromArrayToRef(CC, DC, this)
      }
      ZDC() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return rC.FromArrayToRef(DC, 0, this)
      }
      set() {
        const CC = this._m;
        for (let DC = 0; DC < 16; DC++) CC[DC] = DC < 0 || arguments.length <= DC ? void 0 : arguments[DC];
        return this.markAsUpdated(), this
      }
      pCC(CC) {
        const DC = this._m;
        for (let lC = 0; lC < 16; lC++) DC[lC] = CC;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return rC.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(CC) {
        const DC = new rC;
        return this.addToRef(CC, DC), DC
      }
      addToRef(CC, DC) {
        const lC = this._m,
          oC = DC._m,
          aC = CC.m;
        for (let PC = 0; PC < 16; PC++) oC[PC] = lC[PC] + aC[PC];
        return DC.markAsUpdated(), DC
      }
      addToSelf(CC) {
        const DC = this._m,
          lC = CC.m;
        return DC[0] += lC[0], DC[1] += lC[1], DC[2] += lC[2], DC[3] += lC[3], DC[4] += lC[4], DC[5] += lC[5], DC[6] += lC[6], DC[7] += lC[7], DC[8] += lC[8], DC[9] += lC[9], DC[10] += lC[10], DC[11] += lC[11], DC[12] += lC[12], DC[13] += lC[13], DC[14] += lC[14], DC[15] += lC[15], this.markAsUpdated(), this
      }
      addInPlace(CC) {
        const DC = this._m,
          lC = CC.m;
        for (let oC = 0; oC < 16; oC++) DC[oC] += lC[oC];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const CC = this._m;
        for (let DC = 0; DC < 16; DC++) CC[DC] += DC < 0 || arguments.length <= DC ? void 0 : arguments[DC];
        return this.markAsUpdated(), this
      }
      subtract(CC) {
        const DC = this._m,
          lC = CC.m;
        for (let oC = 0; oC < 16; oC++) DC[oC] -= lC[oC];
        return this.markAsUpdated(), this
      }
      subtractToRef(CC, DC) {
        const lC = this._m,
          oC = CC.m,
          aC = DC._m;
        for (let PC = 0; PC < 16; PC++) aC[PC] = lC[PC] - oC[PC];
        return DC.markAsUpdated(), DC
      }
      fKC(CC) {
        const DC = this._m,
          lC = CC.m;
        for (let oC = 0; oC < 16; oC++) DC[oC] -= lC[oC];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return this.subtractFromFloatsToRef(...DC, new rC)
      }
      subtractFromFloatsToRef() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        const oC = DC.pop(),
          aC = this._m,
          PC = oC._m,
          AC = DC;
        for (let KC = 0; KC < 16; KC++) PC[KC] = aC[KC] - AC[KC];
        return oC.markAsUpdated(), oC
      }
      invertToRef(CC) {
        return !0 === this._isIdentity ? (rC.IdentityToRef(CC), CC) : ((0, LC.g)(this, CC.OaC()) ? CC.markAsUpdated() : CC.mF(this), CC)
      }
      addAtIndex(CC, DC) {
        return this._m[CC] += DC, this.markAsUpdated(), this
      }
      multiplyAtIndex(CC, DC) {
        return this._m[CC] *= DC, this.markAsUpdated(), this
      }
      setTranslationFromFloats(CC, DC, lC) {
        return this._m[12] = CC, this._m[13] = DC, this._m[14] = lC, this.markAsUpdated(), this
      }
      addTranslationFromFloats(CC, DC, lC) {
        return this._m[12] += CC, this._m[13] += DC, this._m[14] += lC, this.markAsUpdated(), this
      }
      setTranslation(CC) {
        return this.setTranslationFromFloats(CC._x, CC._y, CC._z)
      }
      getTranslation() {
        return new hC(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(CC) {
        return CC.x = this._m[12], CC.y = this._m[13], CC.z = this._m[14], CC
      }
      removeRotationAndScaling() {
        const CC = this.m;
        return rC.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, CC[12], CC[13], CC[14], CC[15], this), this._updateIdentityStatus(0 === CC[12] && 0 === CC[13] && 0 === CC[14] && 1 === CC[15]), this
      }
      mF(CC) {
        CC.copyToArray(this._m);
        const DC = CC;
        return this.updateFlag = DC.updateFlag, this._updateIdentityStatus(DC._isIdentity, DC._isIdentityDirty, DC._isIdentity3x2, DC._isIdentity3x2Dirty), this
      }
      copyToArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, LC.c)(this, CC, DC), this
      }
      multiply(CC) {
        const DC = new rC;
        return this.multiplyToRef(CC, DC), DC
      }
      multiplyInPlace(CC) {
        const DC = this._m,
          lC = CC.m;
        for (let oC = 0; oC < 16; oC++) DC[oC] *= lC[oC];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const CC = this._m;
        for (let DC = 0; DC < 16; DC++) CC[DC] *= DC < 0 || arguments.length <= DC ? void 0 : arguments[DC];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        const oC = DC.pop(),
          aC = this._m,
          PC = oC._m,
          AC = DC;
        for (let KC = 0; KC < 16; KC++) PC[KC] = aC[KC] * AC[KC];
        return oC.markAsUpdated(), oC
      }
      multiplyToRef(CC, DC) {
        return this._isIdentity ? (DC.mF(CC), DC) : CC._isIdentity ? (DC.mF(this), DC) : (this.multiplyToArray(CC, DC._m, 0), DC.markAsUpdated(), DC)
      }
      multiplyToArray(CC, DC, lC) {
        return (0, LC.n)(this, CC, DC, lC), this
      }
      divide(CC) {
        return this.divideToRef(CC, new rC)
      }
      divideToRef(CC, DC) {
        const lC = this._m,
          oC = CC.m,
          aC = DC._m;
        for (let PC = 0; PC < 16; PC++) aC[PC] = lC[PC] / oC[PC];
        return DC.markAsUpdated(), DC
      }
      divideInPlace(CC) {
        const DC = this._m,
          lC = CC.m;
        for (let oC = 0; oC < 16; oC++) DC[oC] /= lC[oC];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(CC) {
        const DC = this._m,
          lC = CC.m;
        for (let oC = 0; oC < 16; oC++) DC[oC] = Math.min(DC[oC], lC[oC]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const CC = this._m;
        for (let DC = 0; DC < 16; DC++) CC[DC] = Math.min(CC[DC], DC < 0 || arguments.length <= DC ? void 0 : arguments[DC]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(CC) {
        const DC = this._m,
          lC = CC.m;
        for (let oC = 0; oC < 16; oC++) DC[oC] = Math.max(DC[oC], lC[oC]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const CC = this._m;
        for (let DC = 0; DC < 16; DC++) CC[DC] = Math.max(CC[DC], DC < 0 || arguments.length <= DC ? void 0 : arguments[DC]);
        return this.markAsUpdated(), this
      }
      gr() {
        return this.negateToRef(new rC)
      }
      negateInPlace() {
        const CC = this._m;
        for (let DC = 0; DC < 16; DC++) CC[DC] = -CC[DC];
        return this.markAsUpdated(), this
      }
      negateToRef(CC) {
        const DC = this._m,
          lC = CC._m;
        for (let oC = 0; oC < 16; oC++) lC[oC] = -DC[oC];
        return CC.markAsUpdated(), CC
      }
      equals(CC) {
        const DC = CC;
        if (!DC) return !1;
        if ((this._isIdentity || DC._isIdentity) && !this._isIdentityDirty && !DC._isIdentityDirty) return this._isIdentity && DC._isIdentity;
        const lC = this.m,
          oC = DC.m;
        return lC[0] === oC[0] && lC[1] === oC[1] && lC[2] === oC[2] && lC[3] === oC[3] && lC[4] === oC[4] && lC[5] === oC[5] && lC[6] === oC[6] && lC[7] === oC[7] && lC[8] === oC[8] && lC[9] === oC[9] && lC[10] === oC[10] && lC[11] === oC[11] && lC[12] === oC[12] && lC[13] === oC[13] && lC[14] === oC[14] && lC[15] === oC[15]
      }
      equalsWithEpsilon(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = this._m,
          oC = CC.m;
        for (let aC = 0; aC < 16; aC++)
          if (!(0, KC.WithinEpsilon)(lC[aC], oC[aC], DC)) return !1;
        return !0
      }
      ILC() {
        const CC = this._m;
        for (let DC = 0; DC < 16; DC++)
          if (CC[DC] != (DC < 0 || arguments.length <= DC ? void 0 : arguments[DC])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new rC)
      }
      floorToRef(CC) {
        const DC = this._m,
          lC = CC._m;
        for (let oC = 0; oC < 16; oC++) lC[oC] = Math.floor(DC[oC]);
        return CC.markAsUpdated(), CC
      }
      fract() {
        return this.fractToRef(new rC)
      }
      fractToRef(CC) {
        const DC = this._m,
          lC = CC._m;
        for (let oC = 0; oC < 16; oC++) lC[oC] = DC[oC] - Math.floor(DC[oC]);
        return CC.markAsUpdated(), CC
      }
      clone() {
        const CC = new rC;
        return CC.mF(this), CC
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let CC = bC(this._m[0]);
        for (let DC = 1; DC < 16; DC++) CC = 397 * CC ^ bC(this._m[DC]);
        return CC
      }
      decomposeToTransformNode(CC) {
        return CC.rotationQuaternion = CC.rotationQuaternion || new QC, this.decompose(CC.xc, CC.rotationQuaternion, CC.position)
      }
      decompose(CC, DC, lC, oC) {
        let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return lC && lC.pCC(0), CC && CC.pCC(1), DC && DC.ZDC(0, 0, 0, 1), !0;
        const PC = this._m;
        if (lC && lC.ZDC(PC[12], PC[13], PC[14]), (CC = CC || yC.tQ[0]).x = Math.sqrt(PC[0] * PC[0] + PC[1] * PC[1] + PC[2] * PC[2]), CC.y = Math.sqrt(PC[4] * PC[4] + PC[5] * PC[5] + PC[6] * PC[6]), CC.z = Math.sqrt(PC[8] * PC[8] + PC[9] * PC[9] + PC[10] * PC[10]), oC) {
          const DC = (aC ? oC.absoluteScaling.x : oC.xc.x) < 0 ? -1 : 1,
            lC = (aC ? oC.absoluteScaling.y : oC.xc.y) < 0 ? -1 : 1,
            PC = (aC ? oC.absoluteScaling.z : oC.xc.z) < 0 ? -1 : 1;
          CC.x *= DC, CC.y *= lC, CC.z *= PC
        } else this.determinant() <= 0 && (CC.y *= -1);
        if (0 === CC._x || 0 === CC._y || 0 === CC._z) return DC && DC.ZDC(0, 0, 0, 1), !1;
        if (DC) {
          const lC = 1 / CC._x,
            oC = 1 / CC._y,
            aC = 1 / CC._z;
          rC.FromValuesToRef(PC[0] * lC, PC[1] * lC, PC[2] * lC, 0, PC[4] * oC, PC[5] * oC, PC[6] * oC, 0, PC[8] * aC, PC[9] * aC, PC[10] * aC, 0, 0, 0, 0, 1, yC.Matrix[0]), QC.FromRotationMatrixToRef(yC.Matrix[0], DC)
        }
        return !0
      }
      getRow(CC) {
        if (CC < 0 || CC > 3) return null;
        const DC = 4 * CC;
        return new kC(this._m[DC + 0], this._m[DC + 1], this._m[DC + 2], this._m[DC + 3])
      }
      getRowToRef(CC, DC) {
        if (CC >= 0 && CC <= 3) {
          const lC = 4 * CC;
          DC.x = this._m[lC + 0], DC.y = this._m[lC + 1], DC.z = this._m[lC + 2], DC.w = this._m[lC + 3]
        }
        return DC
      }
      setRow(CC, DC) {
        return this.setRowFromFloats(CC, DC.x, DC.y, DC.z, DC.w)
      }
      transpose() {
        const CC = new rC;
        return rC.TransposeToRef(this, CC), CC
      }
      transposeToRef(CC) {
        return rC.TransposeToRef(this, CC), CC
      }
      setRowFromFloats(CC, DC, lC, oC, aC) {
        if (CC < 0 || CC > 3) return this;
        const PC = 4 * CC;
        return this._m[PC + 0] = DC, this._m[PC + 1] = lC, this._m[PC + 2] = oC, this._m[PC + 3] = aC, this.markAsUpdated(), this
      }
      scale(CC) {
        const DC = new rC;
        return this.scaleToRef(CC, DC), DC
      }
      scaleToRef(CC, DC) {
        for (let lC = 0; lC < 16; lC++) DC._m[lC] = this._m[lC] * CC;
        return DC.markAsUpdated(), DC
      }
      scaleAndAddToRef(CC, DC) {
        for (let lC = 0; lC < 16; lC++) DC._m[lC] += this._m[lC] * CC;
        return DC.markAsUpdated(), DC
      }
      scaleInPlace(CC) {
        const DC = this._m;
        for (let lC = 0; lC < 16; lC++) DC[lC] *= CC;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(CC) {
        const DC = yC.Matrix[0];
        this.invertToRef(DC), DC.transposeToRef(CC);
        const lC = CC._m;
        return rC.FromValuesToRef(lC[0], lC[1], lC[2], 0, lC[4], lC[5], lC[6], 0, lC[8], lC[9], lC[10], 0, 0, 0, 0, 1, CC), CC
      }
      getRotationMatrix() {
        const CC = new rC;
        return this.getRotationMatrixToRef(CC), CC
      }
      getRotationMatrixToRef(CC) {
        const DC = yC.tQ[0];
        if (!this.decompose(DC)) return rC.IdentityToRef(CC), CC;
        const lC = this._m,
          oC = 1 / DC._x,
          aC = 1 / DC._y,
          PC = 1 / DC._z;
        return rC.FromValuesToRef(lC[0] * oC, lC[1] * oC, lC[2] * oC, 0, lC[4] * aC, lC[5] * aC, lC[6] * aC, 0, lC[8] * PC, lC[9] * PC, lC[10] * PC, 0, 0, 0, 0, 1, CC), CC
      }
      toggleModelMatrixHandInPlace() {
        const CC = this._m;
        return CC[2] *= -1, CC[6] *= -1, CC[8] *= -1, CC[9] *= -1, CC[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const CC = this._m;
        return CC[8] *= -1, CC[9] *= -1, CC[10] *= -1, CC[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(XC, this), this
      }
      static FromArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = new rC;
        return rC.FromArrayToRef(CC, DC, lC), lC
      }
      static FromArrayToRef(CC, DC, lC) {
        for (let oC = 0; oC < 16; oC++) lC._m[oC] = CC[oC + DC];
        return lC.markAsUpdated(), lC
      }
      static FromFloat32ArrayToRefScaled(CC, DC, lC, oC) {
        return oC._m[0] = CC[0 + DC] * lC, oC._m[1] = CC[1 + DC] * lC, oC._m[2] = CC[2 + DC] * lC, oC._m[3] = CC[3 + DC] * lC, oC._m[4] = CC[4 + DC] * lC, oC._m[5] = CC[5 + DC] * lC, oC._m[6] = CC[6 + DC] * lC, oC._m[7] = CC[7 + DC] * lC, oC._m[8] = CC[8 + DC] * lC, oC._m[9] = CC[9 + DC] * lC, oC._m[10] = CC[10 + DC] * lC, oC._m[11] = CC[11 + DC] * lC, oC._m[12] = CC[12 + DC] * lC, oC._m[13] = CC[13 + DC] * lC, oC._m[14] = CC[14 + DC] * lC, oC._m[15] = CC[15 + DC] * lC, oC.markAsUpdated(), oC
      }
      static get IdentityReadOnly() {
        return rC._IdentityReadOnly
      }
      static FromValuesToRef(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC) {
        const iC = yC._m;
        iC[0] = CC, iC[1] = DC, iC[2] = lC, iC[3] = oC, iC[4] = aC, iC[5] = PC, iC[6] = AC, iC[7] = KC, iC[8] = LC, iC[9] = vC, iC[10] = bC, iC[11] = cC, iC[12] = hC, iC[13] = kC, iC[14] = QC, iC[15] = rC, yC.markAsUpdated()
      }
      static FromValues(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, yC) {
        const iC = new rC,
          XC = iC._m;
        return XC[0] = CC, XC[1] = DC, XC[2] = lC, XC[3] = oC, XC[4] = aC, XC[5] = PC, XC[6] = AC, XC[7] = KC, XC[8] = LC, XC[9] = vC, XC[10] = bC, XC[11] = cC, XC[12] = hC, XC[13] = kC, XC[14] = QC, XC[15] = yC, iC.markAsUpdated(), iC
      }
      static Compose(CC, DC, lC) {
        const oC = new rC;
        return rC.ComposeToRef(CC, DC, lC, oC), oC
      }
      static ComposeToRef(CC, DC, lC, oC) {
        const aC = oC._m,
          PC = DC._x,
          AC = DC._y,
          KC = DC._z,
          LC = DC._w,
          vC = PC + PC,
          bC = AC + AC,
          cC = KC + KC,
          hC = PC * vC,
          kC = PC * bC,
          QC = PC * cC,
          rC = AC * bC,
          yC = AC * cC,
          iC = KC * cC,
          XC = LC * vC,
          RC = LC * bC,
          EC = LC * cC,
          xC = CC._x,
          nC = CC._y,
          wC = CC._z;
        return aC[0] = (1 - (rC + iC)) * xC, aC[1] = (kC + EC) * xC, aC[2] = (QC - RC) * xC, aC[3] = 0, aC[4] = (kC - EC) * nC, aC[5] = (1 - (hC + iC)) * nC, aC[6] = (yC + XC) * nC, aC[7] = 0, aC[8] = (QC + RC) * wC, aC[9] = (yC - XC) * wC, aC[10] = (1 - (hC + rC)) * wC, aC[11] = 0, aC[12] = lC._x, aC[13] = lC._y, aC[14] = lC._z, aC[15] = 1, oC.markAsUpdated(), oC
      }
      static Identity() {
        const CC = rC.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return CC._updateIdentityStatus(!0), CC
      }
      static IdentityToRef(CC) {
        return rC.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, CC), CC._updateIdentityStatus(!0), CC
      }
      static Zero() {
        const CC = rC.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return CC._updateIdentityStatus(!1), CC
      }
      static RotationX(CC) {
        const DC = new rC;
        return rC.RotationXToRef(CC, DC), DC
      }
      static Invert(CC) {
        const DC = new rC;
        return CC.invertToRef(DC), DC
      }
      static RotationXToRef(CC, DC) {
        const lC = Math.sin(CC),
          oC = Math.cos(CC);
        return rC.FromValuesToRef(1, 0, 0, 0, 0, oC, lC, 0, 0, -lC, oC, 0, 0, 0, 0, 1, DC), DC._updateIdentityStatus(1 === oC && 0 === lC), DC
      }
      static RotationY(CC) {
        const DC = new rC;
        return rC.RotationYToRef(CC, DC), DC
      }
      static RotationYToRef(CC, DC) {
        const lC = Math.sin(CC),
          oC = Math.cos(CC);
        return rC.FromValuesToRef(oC, 0, -lC, 0, 0, 1, 0, 0, lC, 0, oC, 0, 0, 0, 0, 1, DC), DC._updateIdentityStatus(1 === oC && 0 === lC), DC
      }
      static RotationZ(CC) {
        const DC = new rC;
        return rC.RotationZToRef(CC, DC), DC
      }
      static RotationZToRef(CC, DC) {
        const lC = Math.sin(CC),
          oC = Math.cos(CC);
        return rC.FromValuesToRef(oC, lC, 0, 0, -lC, oC, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, DC), DC._updateIdentityStatus(1 === oC && 0 === lC), DC
      }
      static RotationAxis(CC, DC) {
        const lC = new rC;
        return rC.RotationAxisToRef(CC, DC, lC), lC
      }
      static RotationAxisToRef(CC, DC, lC) {
        const oC = Math.sin(-DC),
          aC = Math.cos(-DC),
          PC = 1 - aC;
        CC = CC.normalizeToRef(yC.tQ[0]);
        const AC = lC._m;
        return AC[0] = CC._x * CC._x * PC + aC, AC[1] = CC._x * CC._y * PC - CC._z * oC, AC[2] = CC._x * CC._z * PC + CC._y * oC, AC[3] = 0, AC[4] = CC._y * CC._x * PC + CC._z * oC, AC[5] = CC._y * CC._y * PC + aC, AC[6] = CC._y * CC._z * PC - CC._x * oC, AC[7] = 0, AC[8] = CC._z * CC._x * PC - CC._y * oC, AC[9] = CC._z * CC._y * PC + CC._x * oC, AC[10] = CC._z * CC._z * PC + aC, AC[11] = 0, AC[12] = 0, AC[13] = 0, AC[14] = 0, AC[15] = 1, lC.markAsUpdated(), lC
      }
      static RotationAlignToRef(CC, DC, lC) {
        let aC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const PC = hC.Dot(DC, CC),
          AC = lC._m;
        if (PC < -1 + oC.c) AC[0] = -1, AC[1] = 0, AC[2] = 0, AC[3] = 0, AC[4] = 0, AC[5] = aC ? 1 : -1, AC[6] = 0, AC[7] = 0, AC[8] = 0, AC[9] = 0, AC[10] = aC ? -1 : 1, AC[11] = 0;
        else {
          const lC = hC.Cross(DC, CC),
            oC = 1 / (1 + PC);
          AC[0] = lC._x * lC._x * oC + PC, AC[1] = lC._y * lC._x * oC - lC._z, AC[2] = lC._z * lC._x * oC + lC._y, AC[3] = 0, AC[4] = lC._x * lC._y * oC + lC._z, AC[5] = lC._y * lC._y * oC + PC, AC[6] = lC._z * lC._y * oC - lC._x, AC[7] = 0, AC[8] = lC._x * lC._z * oC - lC._y, AC[9] = lC._y * lC._z * oC + lC._x, AC[10] = lC._z * lC._z * oC + PC, AC[11] = 0
        }
        return AC[12] = 0, AC[13] = 0, AC[14] = 0, AC[15] = 1, lC.markAsUpdated(), lC
      }
      static RotationYawPitchRoll(CC, DC, lC) {
        const oC = new rC;
        return rC.RotationYawPitchRollToRef(CC, DC, lC, oC), oC
      }
      static RotationYawPitchRollToRef(CC, DC, lC, oC) {
        return QC.RotationYawPitchRollToRef(CC, DC, lC, yC.Quaternion[0]), yC.Quaternion[0].toRotationMatrix(oC), oC
      }
      static Scaling(CC, DC, lC) {
        const oC = new rC;
        return rC.ScalingToRef(CC, DC, lC, oC), oC
      }
      static ScalingToRef(CC, DC, lC, oC) {
        return rC.FromValuesToRef(CC, 0, 0, 0, 0, DC, 0, 0, 0, 0, lC, 0, 0, 0, 0, 1, oC), oC._updateIdentityStatus(1 === CC && 1 === DC && 1 === lC), oC
      }
      static Translation(CC, DC, lC) {
        const oC = new rC;
        return rC.TranslationToRef(CC, DC, lC, oC), oC
      }
      static TranslationToRef(CC, DC, lC, oC) {
        return rC.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, CC, DC, lC, 1, oC), oC._updateIdentityStatus(0 === CC && 0 === DC && 0 === lC), oC
      }
      static Lerp(CC, DC, lC) {
        const oC = new rC;
        return rC.LerpToRef(CC, DC, lC, oC), oC
      }
      static LerpToRef(CC, DC, lC, oC) {
        const aC = oC._m,
          PC = CC.m,
          AC = DC.m;
        for (let KC = 0; KC < 16; KC++) aC[KC] = PC[KC] * (1 - lC) + AC[KC] * lC;
        return oC.markAsUpdated(), oC
      }
      static DecomposeLerp(CC, DC, lC) {
        const oC = new rC;
        return rC.DecomposeLerpToRef(CC, DC, lC, oC), oC
      }
      static DecomposeLerpToRef(CC, DC, lC, oC) {
        const aC = yC.tQ[0],
          PC = yC.Quaternion[0],
          AC = yC.tQ[1];
        CC.decompose(aC, PC, AC);
        const KC = yC.tQ[2],
          LC = yC.Quaternion[1],
          vC = yC.tQ[3];
        DC.decompose(KC, LC, vC);
        const bC = yC.tQ[4];
        hC.LerpToRef(aC, KC, lC, bC);
        const cC = yC.Quaternion[2];
        QC.SlerpToRef(PC, LC, lC, cC);
        const kC = yC.tQ[5];
        return hC.LerpToRef(AC, vC, lC, kC), rC.ComposeToRef(bC, cC, kC, oC), oC
      }
      static LookAtLH(CC, DC, lC) {
        const oC = new rC;
        return rC.LookAtLHToRef(CC, DC, lC, oC), oC
      }
      static LookAtLHToRef(CC, DC, lC, oC) {
        const aC = yC.tQ[0],
          PC = yC.tQ[1],
          AC = yC.tQ[2];
        DC.subtractToRef(CC, AC), AC.normalize(), hC.CrossToRef(lC, AC, aC);
        const KC = aC.lengthSquared();
        0 === KC ? aC.x = 1 : aC.normalizeFromLength(Math.sqrt(KC)), hC.CrossToRef(AC, aC, PC), PC.normalize();
        const LC = -hC.Dot(aC, CC),
          vC = -hC.Dot(PC, CC),
          bC = -hC.Dot(AC, CC);
        return rC.FromValuesToRef(aC._x, PC._x, AC._x, 0, aC._y, PC._y, AC._y, 0, aC._z, PC._z, AC._z, 0, LC, vC, bC, 1, oC), oC
      }
      static LookAtRH(CC, DC, lC) {
        const oC = new rC;
        return rC.LookAtRHToRef(CC, DC, lC, oC), oC
      }
      static LookAtRHToRef(CC, DC, lC, oC) {
        const aC = yC.tQ[0],
          PC = yC.tQ[1],
          AC = yC.tQ[2];
        CC.subtractToRef(DC, AC), AC.normalize(), hC.CrossToRef(lC, AC, aC);
        const KC = aC.lengthSquared();
        0 === KC ? aC.x = 1 : aC.normalizeFromLength(Math.sqrt(KC)), hC.CrossToRef(AC, aC, PC), PC.normalize();
        const LC = -hC.Dot(aC, CC),
          vC = -hC.Dot(PC, CC),
          bC = -hC.Dot(AC, CC);
        return rC.FromValuesToRef(aC._x, PC._x, AC._x, 0, aC._y, PC._y, AC._y, 0, aC._z, PC._z, AC._z, 0, LC, vC, bC, 1, oC), oC
      }
      static LookDirectionLH(CC, DC) {
        const lC = new rC;
        return rC.LookDirectionLHToRef(CC, DC, lC), lC
      }
      static LookDirectionLHToRef(CC, DC, lC) {
        const oC = yC.tQ[0];
        oC.mF(CC), oC.scaleInPlace(-1);
        const aC = yC.tQ[1];
        return hC.CrossToRef(DC, oC, aC), rC.FromValuesToRef(aC._x, aC._y, aC._z, 0, DC._x, DC._y, DC._z, 0, oC._x, oC._y, oC._z, 0, 0, 0, 0, 1, lC), lC
      }
      static LookDirectionRH(CC, DC) {
        const lC = new rC;
        return rC.LookDirectionRHToRef(CC, DC, lC), lC
      }
      static LookDirectionRHToRef(CC, DC, lC) {
        const oC = yC.tQ[2];
        return hC.CrossToRef(DC, CC, oC), rC.FromValuesToRef(oC._x, oC._y, oC._z, 0, DC._x, DC._y, DC._z, 0, CC._x, CC._y, CC._z, 0, 0, 0, 0, 1, lC), lC
      }
      static OrthoLH(CC, DC, lC, oC, aC) {
        const PC = new rC;
        return rC.OrthoLHToRef(CC, DC, lC, oC, PC, aC), PC
      }
      static OrthoLHToRef(CC, DC, lC, oC, aC, PC) {
        const AC = 2 / CC,
          KC = 2 / DC,
          LC = 2 / (oC - lC),
          vC = -(oC + lC) / (oC - lC);
        return rC.FromValuesToRef(AC, 0, 0, 0, 0, KC, 0, 0, 0, 0, LC, 0, 0, 0, vC, 1, aC), PC && aC.multiplyToRef(XC, aC), aC._updateIdentityStatus(1 === AC && 1 === KC && 1 === LC && 0 === vC), aC
      }
      static OrthoOffCenterLH(CC, DC, lC, oC, aC, PC, AC) {
        const KC = new rC;
        return rC.OrthoOffCenterLHToRef(CC, DC, lC, oC, aC, PC, KC, AC), KC
      }
      static OrthoOffCenterLHToRef(CC, DC, lC, oC, aC, PC, AC, KC) {
        const LC = 2 / (DC - CC),
          vC = 2 / (oC - lC),
          bC = 2 / (PC - aC),
          cC = -(PC + aC) / (PC - aC),
          hC = (CC + DC) / (CC - DC),
          kC = (oC + lC) / (lC - oC);
        return rC.FromValuesToRef(LC, 0, 0, 0, 0, vC, 0, 0, 0, 0, bC, 0, hC, kC, cC, 1, AC), KC && AC.multiplyToRef(XC, AC), AC.markAsUpdated(), AC
      }
      static ObliqueOffCenterLHToRef(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
        const cC = -AC * Math.cos(KC),
          hC = -AC * Math.sin(KC);
        return rC.TranslationToRef(0, 0, -LC, yC.Matrix[1]), rC.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, cC, hC, 1, 0, 0, 0, 0, 1, yC.Matrix[0]), yC.Matrix[1].multiplyToRef(yC.Matrix[0], yC.Matrix[0]), rC.TranslationToRef(0, 0, LC, yC.Matrix[1]), yC.Matrix[0].multiplyToRef(yC.Matrix[1], yC.Matrix[0]), rC.OrthoOffCenterLHToRef(CC, DC, lC, oC, aC, PC, vC, bC), yC.Matrix[0].multiplyToRef(vC, vC), vC
      }
      static OrthoOffCenterRH(CC, DC, lC, oC, aC, PC, AC) {
        const KC = new rC;
        return rC.OrthoOffCenterRHToRef(CC, DC, lC, oC, aC, PC, KC, AC), KC
      }
      static OrthoOffCenterRHToRef(CC, DC, lC, oC, aC, PC, AC, KC) {
        return rC.OrthoOffCenterLHToRef(CC, DC, lC, oC, aC, PC, AC, KC), AC._m[10] *= -1, AC
      }
      static ObliqueOffCenterRHToRef(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
        const cC = AC * Math.cos(KC),
          hC = AC * Math.sin(KC);
        return rC.TranslationToRef(0, 0, LC, yC.Matrix[1]), rC.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, cC, hC, 1, 0, 0, 0, 0, 1, yC.Matrix[0]), yC.Matrix[1].multiplyToRef(yC.Matrix[0], yC.Matrix[0]), rC.TranslationToRef(0, 0, -LC, yC.Matrix[1]), yC.Matrix[0].multiplyToRef(yC.Matrix[1], yC.Matrix[0]), rC.OrthoOffCenterRHToRef(CC, DC, lC, oC, aC, PC, vC, bC), yC.Matrix[0].multiplyToRef(vC, vC), vC
      }
      static PerspectiveLH(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const AC = new rC,
          KC = 2 * lC / CC,
          LC = 2 * lC / DC,
          vC = (oC + lC) / (oC - lC),
          bC = -2 * oC * lC / (oC - lC),
          cC = Math.tan(PC);
        return rC.FromValuesToRef(KC, 0, 0, 0, 0, LC, 0, cC, 0, 0, vC, 1, 0, 0, bC, 0, AC), aC && AC.multiplyToRef(XC, AC), AC._updateIdentityStatus(!1), AC
      }
      static PerspectiveFovLH(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const KC = new rC;
        return rC.PerspectiveFovLHToRef(CC, DC, lC, oC, KC, !0, aC, PC, AC), KC
      }
      static PerspectiveFovLHToRef(CC, DC, lC, oC, aC) {
        let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const vC = lC,
          bC = oC,
          cC = 1 / Math.tan(.5 * CC),
          hC = PC ? cC / DC : cC,
          kC = PC ? cC : cC * DC,
          QC = LC && 0 === vC ? -1 : 0 !== bC ? (bC + vC) / (bC - vC) : 1,
          yC = LC && 0 === vC ? 2 * bC : 0 !== bC ? -2 * bC * vC / (bC - vC) : -2 * vC,
          iC = Math.tan(KC);
        return rC.FromValuesToRef(hC, 0, 0, 0, 0, kC, 0, iC, 0, 0, QC, 1, 0, 0, yC, 0, aC), AC && aC.multiplyToRef(XC, aC), aC._updateIdentityStatus(!1), aC
      }
      static PerspectiveFovReverseLHToRef(CC, DC, lC, oC, aC) {
        let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const LC = 1 / Math.tan(.5 * CC),
          vC = PC ? LC / DC : LC,
          bC = PC ? LC : LC * DC,
          cC = Math.tan(KC);
        return rC.FromValuesToRef(vC, 0, 0, 0, 0, bC, 0, cC, 0, 0, -lC, 1, 0, 0, 1, 0, aC), AC && aC.multiplyToRef(XC, aC), aC._updateIdentityStatus(!1), aC
      }
      static PerspectiveFovRH(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const KC = new rC;
        return rC.PerspectiveFovRHToRef(CC, DC, lC, oC, KC, !0, aC, PC, AC), KC
      }
      static PerspectiveFovRHToRef(CC, DC, lC, oC, aC) {
        let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const vC = lC,
          bC = oC,
          cC = 1 / Math.tan(.5 * CC),
          hC = PC ? cC / DC : cC,
          kC = PC ? cC : cC * DC,
          QC = LC && 0 === vC ? 1 : 0 !== bC ? -(bC + vC) / (bC - vC) : -1,
          yC = LC && 0 === vC ? 2 * bC : 0 !== bC ? -2 * bC * vC / (bC - vC) : -2 * vC,
          iC = Math.tan(KC);
        return rC.FromValuesToRef(hC, 0, 0, 0, 0, kC, 0, iC, 0, 0, QC, -1, 0, 0, yC, 0, aC), AC && aC.multiplyToRef(XC, aC), aC._updateIdentityStatus(!1), aC
      }
      static PerspectiveFovReverseRHToRef(CC, DC, lC, oC, aC) {
        let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AC = arguments.length > 6 ? arguments[6] : void 0,
          KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const LC = 1 / Math.tan(.5 * CC),
          vC = PC ? LC / DC : LC,
          bC = PC ? LC : LC * DC,
          cC = Math.tan(KC);
        return rC.FromValuesToRef(vC, 0, 0, 0, 0, bC, 0, cC, 0, 0, -lC, -1, 0, 0, -1, 0, aC), AC && aC.multiplyToRef(XC, aC), aC._updateIdentityStatus(!1), aC
      }
      static GetFinalMatrix(CC, DC, lC, oC, aC, PC) {
        const AC = CC.width,
          KC = CC.height,
          LC = CC.x,
          vC = CC.y,
          bC = rC.FromValues(AC / 2, 0, 0, 0, 0, -KC / 2, 0, 0, 0, 0, PC - aC, 0, LC + AC / 2, KC / 2 + vC, aC, 1),
          cC = new rC;
        return DC.multiplyToRef(lC, cC), cC.multiplyToRef(oC, cC), cC.multiplyToRef(bC, cC)
      }
      static GetAsMatrix2x2(CC) {
        const DC = CC.m,
          lC = [DC[0], DC[1], DC[4], DC[5]];
        return PC.d.MatrixUse64Bits ? lC : new Float32Array(lC)
      }
      static GetAsMatrix3x3(CC) {
        const DC = CC.m,
          lC = [DC[0], DC[1], DC[2], DC[4], DC[5], DC[6], DC[8], DC[9], DC[10]];
        return PC.d.MatrixUse64Bits ? lC : new Float32Array(lC)
      }
      static Transpose(CC) {
        const DC = new rC;
        return rC.TransposeToRef(CC, DC), DC
      }
      static TransposeToRef(CC, DC) {
        const lC = CC.m,
          oC = lC[0],
          aC = lC[4],
          PC = lC[8],
          AC = lC[12],
          KC = lC[1],
          LC = lC[5],
          vC = lC[9],
          bC = lC[13],
          cC = lC[2],
          hC = lC[6],
          kC = lC[10],
          QC = lC[14],
          rC = lC[3],
          yC = lC[7],
          iC = lC[11],
          XC = lC[15],
          RC = DC._m;
        return RC[0] = oC, RC[1] = aC, RC[2] = PC, RC[3] = AC, RC[4] = KC, RC[5] = LC, RC[6] = vC, RC[7] = bC, RC[8] = cC, RC[9] = hC, RC[10] = kC, RC[11] = QC, RC[12] = rC, RC[13] = yC, RC[14] = iC, RC[15] = XC, DC.markAsUpdated(), DC._updateIdentityStatus(CC._isIdentity, CC._isIdentityDirty), DC
      }
      static Reflection(CC) {
        const DC = new rC;
        return rC.ReflectionToRef(CC, DC), DC
      }
      static ReflectionToRef(CC, DC) {
        CC.normalize();
        const lC = CC.normal.x,
          oC = CC.normal.y,
          aC = CC.normal.z,
          PC = -2 * lC,
          AC = -2 * oC,
          KC = -2 * aC;
        return rC.FromValuesToRef(PC * lC + 1, AC * lC, KC * lC, 0, PC * oC, AC * oC + 1, KC * oC, 0, PC * aC, AC * aC, KC * aC + 1, 0, PC * CC.d, AC * CC.d, KC * CC.d, 1, DC), DC
      }
      static FromXYZAxesToRef(CC, DC, lC, oC) {
        return rC.FromValuesToRef(CC._x, CC._y, CC._z, 0, DC._x, DC._y, DC._z, 0, lC._x, lC._y, lC._z, 0, 0, 0, 0, 1, oC), oC
      }
      static FromQuaternionToRef(CC, DC) {
        const lC = CC._x * CC._x,
          oC = CC._y * CC._y,
          aC = CC._z * CC._z,
          PC = CC._x * CC._y,
          AC = CC._z * CC._w,
          KC = CC._z * CC._x,
          LC = CC._y * CC._w,
          vC = CC._y * CC._z,
          bC = CC._x * CC._w;
        return DC._m[0] = 1 - 2 * (oC + aC), DC._m[1] = 2 * (PC + AC), DC._m[2] = 2 * (KC - LC), DC._m[3] = 0, DC._m[4] = 2 * (PC - AC), DC._m[5] = 1 - 2 * (aC + lC), DC._m[6] = 2 * (vC + bC), DC._m[7] = 0, DC._m[8] = 2 * (KC + LC), DC._m[9] = 2 * (vC - bC), DC._m[10] = 1 - 2 * (oC + lC), DC._m[11] = 0, DC._m[12] = 0, DC._m[13] = 0, DC._m[14] = 0, DC._m[15] = 1, DC.markAsUpdated(), DC
      }
    }
    rC._IdentityReadOnly = rC.Identity();
    class yC {}
    yC.tQ = (0, aC.h)(11, hC.Zero), yC.Matrix = (0, aC.h)(2, rC.Identity), yC.Quaternion = (0, aC.h)(3, QC.Zero);
    class iC {}
    iC.Vector2 = (0, aC.h)(3, cC.Zero), iC.tQ = (0, aC.h)(13, hC.Zero), iC.Vector4 = (0, aC.h)(3, kC.Zero), iC.Quaternion = (0, aC.h)(3, QC.Zero), iC.Matrix = (0, aC.h)(8, rC.Identity);
    const XC = rC.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let RC = !1;

    function EC() {
      RC || (RC = !0, Object.defineProperties(cC.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(hC.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(kC.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(QC.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(rC.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, vC.f)("BABYLON.Vector2", cC), (0, vC.f)("BABYLON.Vector3", hC), (0, vC.f)("BABYLON.Vector4", kC), (0, vC.f)("BABYLON.Matrix", rC))
    }
  },
  39174: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    const oC = "undefined" !== typeof WeakRef;
    class aC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(CC, DC, lC, oC)
      }
      initialize(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = CC, this.skipNextObservers = DC, this.target = lC, this.currentTarget = oC, this
      }
    }
    class PC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = CC, this.mask = DC, this.scope = lC, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(CC)
      }
    }
    class AC {
      static FromPromise(CC, DC) {
        const lC = new AC;
        return CC.then((CC => {
          lC.notifyObservers(CC)
        })).catch((CC => {
          if (!DC) throw CC;
          DC.notifyObservers(CC)
        })), lC
      }
      get observers() {
        return this._observers
      }
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = DC, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new aC(0), CC && (this._onObserverAdded = CC)
      }
      add(CC) {
        let DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!CC) return null;
        const aC = new PC(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        aC.unregisterOnNextCall = lC, DC ? this._observers.unshift(aC) : this._observers.push(aC), this._onObserverAdded && this._onObserverAdded(aC), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(aC, this._lastNotifiedValue);
        const AC = oC ? new WeakRef(this) : {
          deref: () => this
        };
        return aC._remove = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const DC = AC.deref();
          DC && (CC ? DC.remove(aC) : DC._remove(aC))
        }, aC
      }
      addOnce(CC) {
        return this.add(CC, void 0, void 0, void 0, !0)
      }
      remove(CC) {
        if (!CC) return !1;
        CC._remove = null;
        return -1 !== this._observers.indexOf(CC) && (this._deferUnregister(CC), !0)
      }
      removeCallback(CC, DC) {
        for (let lC = 0; lC < this._observers.length; lC++) {
          const oC = this._observers[lC];
          if (!oC._willBeUnregistered && (oC.callback === CC && (!DC || DC === oC.scope))) return this._deferUnregister(oC), !0
        }
        return !1
      }
      _deferUnregister(CC) {
        CC._willBeUnregistered || (this._numObserversMarkedAsDeleted++, CC.unregisterOnNextCall = !1, CC._willBeUnregistered = !0, setTimeout((() => {
          this._remove(CC)
        }), 0))
      }
      _remove(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!CC) return !1;
        const lC = this._observers.indexOf(CC);
        return -1 !== lC && (DC && this._numObserversMarkedAsDeleted--, this._observers.splice(lC, 1), !0)
      }
      makeObserverTopPriority(CC) {
        this._remove(CC, !1), this._observers.unshift(CC)
      }
      makeObserverBottomPriority(CC) {
        this._remove(CC, !1), this._observers.push(CC)
      }
      notifyObservers(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = CC), !this._observers.length) return !0;
        const PC = this._eventState;
        PC.mask = DC, PC.target = lC, PC.currentTarget = oC, PC.skipNextObservers = !1, PC.lastReturnValue = CC, PC.userInfo = aC;
        for (const AC of this._observers)
          if (!AC._willBeUnregistered && (AC.mask & DC && (AC.unregisterOnNextCall && this._deferUnregister(AC), AC.scope ? PC.lastReturnValue = AC.callback.apply(AC.scope, [CC, PC]) : PC.lastReturnValue = AC.callback(CC, PC)), PC.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = DC), CC._willBeUnregistered) return;
        const oC = this._eventState;
        oC.mask = lC, oC.skipNextObservers = !1, CC.unregisterOnNextCall && this._deferUnregister(CC), CC.callback(DC, oC)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const CC = this._observers.pop();
          CC && (CC._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const CC = new AC;
        return CC._observers = this._observers.slice(0), CC
      }
      hasSpecificMask() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const DC of this._observers)
          if (DC.mask & CC || DC.mask === CC) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);