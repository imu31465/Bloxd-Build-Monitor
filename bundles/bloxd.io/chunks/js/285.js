export const id = 285;
export const ids = [285];
export const modules = {
  43431: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      d: () => bC,
      g: () => vC
    });
    var oC, aC = lC(39177),
      PC = lC(39144);
    ! function(CC) {
      CC[CC.CW = 0] = "CW", CC[CC.CCW = 1] = "CCW"
    }(oC || (oC = {}));
    class AC {
      static Interpolate(CC, DC, lC, oC, aC) {
        if (0 === CC) return 0;
        const PC = 1 - 3 * oC + 3 * DC,
          AC = 3 * oC - 6 * DC,
          KC = 3 * DC;
        let LC = CC;
        for (let vC = 0; vC < 5; vC++) {
          const DC = LC * LC;
          LC -= (PC * (DC * LC) + AC * DC + KC * LC - CC) * (1 / (3 * PC * DC + 2 * AC * LC + KC)), LC = Math.min(1, Math.max(0, LC))
        }
        return 3 * Math.pow(1 - LC, 2) * LC * lC + 3 * (1 - LC) * Math.pow(LC, 2) * aC + Math.pow(LC, 3)
      }
    }
    class KC {
      constructor(CC) {
        this._radians = CC, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(CC, DC) {
        const lC = DC.subtract(CC),
          oC = Math.atan2(lC.y, lC.x);
        return new KC(oC)
      }
      static BetweenTwoVectors(CC, DC) {
        let lC = CC.lengthSquared() * DC.lengthSquared();
        if (0 === lC) return new KC(Math.PI / 2);
        lC = Math.sqrt(lC);
        let oC = CC.dot(DC) / lC;
        oC = (0, aC.Clamp)(oC, -1, 1);
        const PC = Math.acos(oC);
        return new KC(PC)
      }
      static FromRadians(CC) {
        return new KC(CC)
      }
      static FromDegrees(CC) {
        return new KC(CC * Math.PI / 180)
      }
    }
    class LC {
      constructor(CC, DC, lC) {
        this.startPoint = CC, this.midPoint = DC, this.endPoint = lC;
        const oC = Math.pow(DC.x, 2) + Math.pow(DC.y, 2),
          aC = (Math.pow(CC.x, 2) + Math.pow(CC.y, 2) - oC) / 2,
          AC = (oC - Math.pow(lC.x, 2) - Math.pow(lC.y, 2)) / 2,
          LC = (CC.x - DC.x) * (DC.y - lC.y) - (DC.x - lC.x) * (CC.y - DC.y);
        this.centerPoint = new PC.i((aC * (DC.y - lC.y) - AC * (CC.y - DC.y)) / LC, ((CC.x - DC.x) * AC - (DC.x - lC.x) * aC) / LC), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = KC.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const vC = this.startAngle.degrees();
        let bC = KC.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          cC = KC.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        bC - vC > 180 && (bC -= 360), bC - vC < -180 && (bC += 360), cC - bC > 180 && (cC -= 360), cC - bC < -180 && (cC += 360), this.orientation = bC - vC < 0 ? 0 : 1, this.angle = KC.FromDegrees(0 === this.orientation ? vC - cC : cC - vC)
      }
    }
    class vC {
      constructor(CC, DC) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new PC.i(CC, DC))
      }
      addLineTo(CC, DC) {
        if (this.closed) return this;
        const lC = new PC.i(CC, DC),
          oC = this._points[this._points.length - 1];
        return this._points.push(lC), this._length += lC.subtract(oC).length(), this
      }
      addArcTo(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const AC = this._points[this._points.length - 1],
          KC = new PC.i(CC, DC),
          vC = new PC.i(lC, oC),
          bC = new LC(AC, KC, vC);
        let cC = bC.angle.radians() / aC;
        0 === bC.orientation && (cC *= -1);
        let hC = bC.startAngle.radians() + cC;
        for (let PC = 0; PC < aC; PC++) {
          const CC = Math.cos(hC) * bC.radius + bC.centerPoint.x,
            DC = Math.sin(hC) * bC.radius + bC.centerPoint.y;
          this.addLineTo(CC, DC), hC += cC
        }
        return this
      }
      addQuadraticCurveTo(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const PC = (CC, DC, lC, oC) => (1 - CC) * (1 - CC) * DC + 2 * CC * (1 - CC) * lC + CC * CC * oC,
          AC = this._points[this._points.length - 1];
        for (let KC = 0; KC <= aC; KC++) {
          const LC = KC / aC,
            vC = PC(LC, AC.x, CC, lC),
            bC = PC(LC, AC.y, DC, oC);
          this.addLineTo(vC, bC)
        }
        return this
      }
      addBezierCurveTo(CC, DC, lC, oC, aC, PC) {
        let AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const KC = (CC, DC, lC, oC, aC) => (1 - CC) * (1 - CC) * (1 - CC) * DC + 3 * CC * (1 - CC) * (1 - CC) * lC + 3 * CC * CC * (1 - CC) * oC + CC * CC * CC * aC,
          LC = this._points[this._points.length - 1];
        for (let vC = 0; vC <= AC; vC++) {
          const bC = vC / AC,
            cC = KC(bC, LC.x, CC, lC, aC),
            hC = KC(bC, LC.y, DC, oC, PC);
          this.addLineTo(cC, hC)
        }
        return this
      }
      isPointInside(CC) {
        let DC = !1;
        const lC = this._points.length;
        for (let oC = lC - 1, aC = 0; aC < lC; oC = aC++) {
          let lC = this._points[oC],
            PC = this._points[aC],
            AC = PC.x - lC.x,
            KC = PC.y - lC.y;
          if (Math.abs(KC) > Number.EPSILON) {
            if (KC < 0 && (lC = this._points[aC], AC = -AC, PC = this._points[oC], KC = -KC), CC.y < lC.y || CC.y > PC.y) continue;
            if (CC.y === lC.y && CC.x === lC.x) return !0;
            {
              const oC = KC * (CC.x - lC.x) - AC * (CC.y - lC.y);
              if (0 === oC) return !0;
              if (oC < 0) continue;
              DC = !DC
            }
          } else {
            if (CC.y !== lC.y) continue;
            if (PC.x <= CC.x && CC.x <= lC.x || lC.x <= CC.x && CC.x <= PC.x) return !0
          }
        }
        return DC
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let CC = this._length;
        if (this.closed) {
          const DC = this._points[this._points.length - 1];
          CC += this._points[0].subtract(DC).length()
        }
        return CC
      }
      area() {
        const CC = this._points.length;
        let DC = 0;
        for (let lC = CC - 1, oC = 0; oC < CC; lC = oC++) DC += this._points[lC].x * this._points[oC].y - this._points[oC].x * this._points[lC].y;
        return .5 * DC
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(CC) {
        if (CC < 0 || CC > 1) return PC.i.Zero();
        const DC = CC * this.length();
        let lC = 0;
        for (let oC = 0; oC < this._points.length; oC++) {
          const CC = (oC + 1) % this._points.length,
            aC = this._points[oC],
            AC = this._points[CC].subtract(aC),
            KC = AC.length() + lC;
          if (DC >= lC && DC <= KC) {
            const CC = AC.normalize(),
              oC = DC - lC;
            return new PC.i(aC.x + CC.x * oC, aC.y + CC.y * oC)
          }
          lC = KC
        }
        return PC.i.Zero()
      }
      static StartingAt(CC, DC) {
        return new vC(CC, DC)
      }
    }
    class bC {
      static CreateQuadraticBezier(CC, DC, lC, oC) {
        oC = oC > 2 ? oC : 3;
        const aC = [],
          AC = (CC, DC, lC, oC) => (1 - CC) * (1 - CC) * DC + 2 * CC * (1 - CC) * lC + CC * CC * oC;
        for (let KC = 0; KC <= oC; KC++) aC.push(new PC.k(AC(KC / oC, CC.x, DC.x, lC.x), AC(KC / oC, CC.y, DC.y, lC.y), AC(KC / oC, CC.z, DC.z, lC.z)));
        return new bC(aC)
      }
      static CreateCubicBezier(CC, DC, lC, oC, aC) {
        aC = aC > 3 ? aC : 4;
        const AC = [],
          KC = (CC, DC, lC, oC, aC) => (1 - CC) * (1 - CC) * (1 - CC) * DC + 3 * CC * (1 - CC) * (1 - CC) * lC + 3 * CC * CC * (1 - CC) * oC + CC * CC * CC * aC;
        for (let LC = 0; LC <= aC; LC++) AC.push(new PC.k(KC(LC / aC, CC.x, DC.x, lC.x, oC.x), KC(LC / aC, CC.y, DC.y, lC.y, oC.y), KC(LC / aC, CC.z, DC.z, lC.z, oC.z)));
        return new bC(AC)
      }
      static CreateHermiteSpline(CC, DC, lC, oC, aC) {
        const AC = [],
          KC = 1 / aC;
        for (let LC = 0; LC <= aC; LC++) AC.push(PC.k.Hermite(CC, DC, lC, oC, LC * KC));
        return new bC(AC)
      }
      static CreateCatmullRomSpline(CC, DC, lC) {
        const oC = [],
          aC = 1 / DC;
        let AC = 0;
        if (lC) {
          const lC = CC.length;
          for (let KC = 0; KC < lC; KC++) {
            AC = 0;
            for (let LC = 0; LC < DC; LC++) oC.push(PC.k.CatmullRom(CC[KC % lC], CC[(KC + 1) % lC], CC[(KC + 2) % lC], CC[(KC + 3) % lC], AC)), AC += aC
          }
          oC.push(oC[0])
        } else {
          const lC = [];
          lC.push(CC[0].clone()), lC.push(...CC), lC.push(CC[CC.length - 1].clone());
          let KC = 0;
          for (; KC < lC.length - 3; KC++) {
            AC = 0;
            for (let CC = 0; CC < DC; CC++) oC.push(PC.k.CatmullRom(lC[KC], lC[KC + 1], lC[KC + 2], lC[KC + 3], AC)), AC += aC
          }
          KC--, oC.push(PC.k.CatmullRom(lC[KC], lC[KC + 1], lC[KC + 2], lC[KC + 3], AC))
        }
        return new bC(oC)
      }
      static ArcThru3Points(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const KC = [],
          LC = DC.subtract(CC),
          vC = lC.subtract(DC),
          cC = CC.subtract(lC),
          hC = PC.k.Cross(LC, vC),
          kC = hC.length();
        if (kC < Math.pow(10, -8)) return new bC(KC);
        const QC = LC.lengthSquared(),
          rC = vC.lengthSquared(),
          yC = cC.lengthSquared(),
          iC = hC.lengthSquared(),
          XC = .5 * LC.length() * vC.length() * cC.length() / kC,
          RC = -.5 * rC * PC.k.Dot(LC, cC) / iC,
          EC = -.5 * yC * PC.k.Dot(LC, vC) / iC,
          xC = -.5 * QC * PC.k.Dot(vC, cC) / iC,
          nC = CC.scale(RC).add(DC.scale(EC)).add(lC.scale(xC)),
          wC = CC.subtract(nC).normalize(),
          uC = PC.k.Cross(hC, wC).normalize();
        if (AC) {
          const DC = 2 * Math.PI / oC;
          for (let CC = 0; CC <= 2 * Math.PI; CC += DC) KC.push(nC.add(wC.scale(XC * Math.cos(CC)).add(uC.scale(XC * Math.sin(CC)))));
          KC.push(CC)
        } else {
          const DC = 1 / oC;
          let PC, AC = 0;
          do {
            PC = nC.add(wC.scale(XC * Math.cos(AC)).add(uC.scale(XC * Math.sin(AC)))), KC.push(PC), AC += DC
          } while (!PC.equalsWithEpsilon(lC, XC * DC * 1.1));
          KC.push(lC), aC && KC.push(CC)
        }
        return new bC(KC)
      }
      constructor(CC) {
        this._length = 0, this._points = CC, this._length = this._computeLength(CC)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (CC) {
        const DC = this._points[this._points.length - 1],
          lC = this._points.slice(),
          oC = CC.getPoints();
        for (let aC = 1; aC < oC.length; aC++) lC.push(oC[aC].subtract(oC[0]).add(DC));
        return new bC(lC)
      }
      _computeLength(CC) {
        let DC = 0;
        for (let lC = 1; lC < CC.length; lC++) DC += CC[lC].subtract(CC[lC - 1]).length();
        return DC
      }
    }
  },
  40806: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(40814);
    const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
      ...CC
    } : null : CC.clone(DC) : null;
    class PC {
      static DeepCopy(CC, DC, lC, PC) {
        let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KC = function(CC) {
          const DC = [];
          do {
            const lC = Object.getOwnPropertyNames(CC);
            for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
          } while (CC = Object.getPrototypeOf(CC));
          return DC
        }(CC);
        for (const vC of KC) {
          if ("_" === vC[0] && (!PC || -1 === PC.indexOf(vC))) continue;
          if (vC.endsWith("Observable")) continue;
          if (lC && -1 !== lC.indexOf(vC)) continue;
          const KC = CC[vC],
            bC = typeof KC;
          if ("function" !== bC) try {
            if ("object" === bC)
              if (KC instanceof Uint8Array) DC[vC] = Uint8Array.from(KC);
              else if (KC instanceof Array) {
              if (DC[vC] = [], KC.length > 0)
                if ("object" == typeof KC[0])
                  for (let CC = 0; CC < KC.length; CC++) {
                    const lC = aC(KC[CC], DC, AC); - 1 === DC[vC].indexOf(lC) && DC[vC].push(lC)
                  } else DC[vC] = KC.slice(0)
            } else DC[vC] = aC(KC, DC, AC);
            else DC[vC] = KC
          } catch (LC) {
            oC.c.Warn(LC.message)
          }
        }
      }
    }
  },
  40814: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      static _CheckLimit(CC, DC) {
        let lC = oC._LogLimitOutputs[CC];
        return lC ? lC.current++ : (lC = {
          limit: DC,
          current: 1
        }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
      }
      static _GenerateLimitMessage(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const lC = oC._LogLimitOutputs[CC];
        if (!lC || !oC.MessageLimitReached) return;
        const aC = this._Levels[DC];
        lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
      }
      static _AddLogEntry(CC) {
        oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
      }
      static _FormatMessage(CC) {
        const DC = CC => CC < 10 ? "0" + CC : "" + CC,
          lC = new Date;
        return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
      }
      static _LogDisabled(CC, DC) {}
      static _LogEnabled() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const aC = Array.isArray(DC) ? DC[0] : DC;
        if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
        const PC = oC._FormatMessage(aC),
          AC = this._Levels[CC],
          KC = Array.isArray(DC) ? DC.slice(1) : [];
        AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
        const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
        oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
      }
      static get LogCache() {
        return oC._LogCache
      }
      static ClearLogCache() {
        oC._LogCache = "", oC._LogLimitOutputs = {}, oC.errorsCount = 0
      }
      static set LogLevels(CC) {
        oC.Log = oC._LogDisabled, oC.Warn = oC._LogDisabled, oC.Error = oC._LogDisabled;
        const DC = [oC.MessageLogLevel, oC.WarningLogLevel, oC.ErrorLogLevel];
        for (const lC of DC)
          if ((CC & lC) === lC) {
            const CC = this._Levels[lC];
            oC[CC.name] = oC._LogEnabled.bind(oC, lC)
          }
      }
    }
    oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);