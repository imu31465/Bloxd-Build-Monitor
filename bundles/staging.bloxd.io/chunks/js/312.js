export const id = 312;
export const ids = [312];
export const modules = {
  45509: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => oe,
      j: () => re
    });
    var le, Me = je(40951),
      ae = je(40916);
    ! function(ee) {
      ee[ee.CW = 0] = "CW", ee[ee.CCW = 1] = "CCW"
    }(le || (le = {}));
    class Re {
      static Interpolate(ee, Qe, je, le, Me) {
        if (0 === ee) return 0;
        const ae = 1 - 3 * le + 3 * Qe,
          Re = 3 * le - 6 * Qe,
          ne = 3 * Qe;
        let Ye = ee;
        for (let re = 0; re < 5; re++) {
          const Qe = Ye * Ye;
          Ye -= (ae * (Qe * Ye) + Re * Qe + ne * Ye - ee) * (1 / (3 * ae * Qe + 2 * Re * Ye + ne)), Ye = Math.min(1, Math.max(0, Ye))
        }
        return 3 * Math.pow(1 - Ye, 2) * Ye * je + 3 * (1 - Ye) * Math.pow(Ye, 2) * Me + Math.pow(Ye, 3)
      }
    }
    class ne {
      constructor(ee) {
        this._radians = ee, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(ee, Qe) {
        const je = Qe.subtract(ee),
          le = Math.atan2(je.y, je.x);
        return new ne(le)
      }
      static BetweenTwoVectors(ee, Qe) {
        let je = ee.lengthSquared() * Qe.lengthSquared();
        if (0 === je) return new ne(Math.PI / 2);
        je = Math.sqrt(je);
        let le = ee.dot(Qe) / je;
        le = (0, Me.Clamp)(le, -1, 1);
        const ae = Math.acos(le);
        return new ne(ae)
      }
      static FromRadians(ee) {
        return new ne(ee)
      }
      static FromDegrees(ee) {
        return new ne(ee * Math.PI / 180)
      }
    }
    class Ye {
      constructor(ee, Qe, je) {
        this.startPoint = ee, this.midPoint = Qe, this.endPoint = je;
        const le = Math.pow(Qe.x, 2) + Math.pow(Qe.y, 2),
          Me = (Math.pow(ee.x, 2) + Math.pow(ee.y, 2) - le) / 2,
          Re = (le - Math.pow(je.x, 2) - Math.pow(je.y, 2)) / 2,
          Ye = (ee.x - Qe.x) * (Qe.y - je.y) - (Qe.x - je.x) * (ee.y - Qe.y);
        this.centerPoint = new ae.o((Me * (Qe.y - je.y) - Re * (ee.y - Qe.y)) / Ye, ((ee.x - Qe.x) * Re - (Qe.x - je.x) * Me) / Ye), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = ne.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const re = this.startAngle.degrees();
        let oe = ne.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Ke = ne.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        oe - re > 180 && (oe -= 360), oe - re < -180 && (oe += 360), Ke - oe > 180 && (Ke -= 360), Ke - oe < -180 && (Ke += 360), this.orientation = oe - re < 0 ? 0 : 1, this.angle = ne.FromDegrees(0 === this.orientation ? re - Ke : Ke - re)
      }
    }
    class re {
      constructor(ee, Qe) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new ae.o(ee, Qe))
      }
      addLineTo(ee, Qe) {
        if (this.closed) return this;
        const je = new ae.o(ee, Qe),
          le = this._points[this._points.length - 1];
        return this._points.push(je), this._length += je.subtract(le).length(), this
      }
      addArcTo(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Re = this._points[this._points.length - 1],
          ne = new ae.o(ee, Qe),
          re = new ae.o(je, le),
          oe = new Ye(Re, ne, re);
        let Ke = oe.angle.radians() / Me;
        0 === oe.orientation && (Ke *= -1);
        let ie = oe.startAngle.radians() + Ke;
        for (let ae = 0; ae < Me; ae++) {
          const ee = Math.cos(ie) * oe.radius + oe.centerPoint.x,
            Qe = Math.sin(ie) * oe.radius + oe.centerPoint.y;
          this.addLineTo(ee, Qe), ie += Ke
        }
        return this
      }
      addQuadraticCurveTo(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const ae = (ee, Qe, je, le) => (1 - ee) * (1 - ee) * Qe + 2 * ee * (1 - ee) * je + ee * ee * le,
          Re = this._points[this._points.length - 1];
        for (let ne = 0; ne <= Me; ne++) {
          const Ye = ne / Me,
            re = ae(Ye, Re.x, ee, je),
            oe = ae(Ye, Re.y, Qe, le);
          this.addLineTo(re, oe)
        }
        return this
      }
      addBezierCurveTo(ee, Qe, je, le, Me, ae) {
        let Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const ne = (ee, Qe, je, le, Me) => (1 - ee) * (1 - ee) * (1 - ee) * Qe + 3 * ee * (1 - ee) * (1 - ee) * je + 3 * ee * ee * (1 - ee) * le + ee * ee * ee * Me,
          Ye = this._points[this._points.length - 1];
        for (let re = 0; re <= Re; re++) {
          const oe = re / Re,
            Ke = ne(oe, Ye.x, ee, je, Me),
            ie = ne(oe, Ye.y, Qe, le, ae);
          this.addLineTo(Ke, ie)
        }
        return this
      }
      isPointInside(ee) {
        let Qe = !1;
        const je = this._points.length;
        for (let le = je - 1, Me = 0; Me < je; le = Me++) {
          let je = this._points[le],
            ae = this._points[Me],
            Re = ae.x - je.x,
            ne = ae.y - je.y;
          if (Math.abs(ne) > Number.EPSILON) {
            if (ne < 0 && (je = this._points[Me], Re = -Re, ae = this._points[le], ne = -ne), ee.y < je.y || ee.y > ae.y) continue;
            if (ee.y === je.y && ee.x === je.x) return !0;
            {
              const le = ne * (ee.x - je.x) - Re * (ee.y - je.y);
              if (0 === le) return !0;
              if (le < 0) continue;
              Qe = !Qe
            }
          } else {
            if (ee.y !== je.y) continue;
            if (ae.x <= ee.x && ee.x <= je.x || je.x <= ee.x && ee.x <= ae.x) return !0
          }
        }
        return Qe
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let ee = this._length;
        if (this.closed) {
          const Qe = this._points[this._points.length - 1];
          ee += this._points[0].subtract(Qe).length()
        }
        return ee
      }
      area() {
        const ee = this._points.length;
        let Qe = 0;
        for (let je = ee - 1, le = 0; le < ee; je = le++) Qe += this._points[je].x * this._points[le].y - this._points[le].x * this._points[je].y;
        return .5 * Qe
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(ee) {
        if (ee < 0 || ee > 1) return ae.o.Zero();
        const Qe = ee * this.length();
        let je = 0;
        for (let le = 0; le < this._points.length; le++) {
          const ee = (le + 1) % this._points.length,
            Me = this._points[le],
            Re = this._points[ee].subtract(Me),
            ne = Re.length() + je;
          if (Qe >= je && Qe <= ne) {
            const ee = Re.normalize(),
              le = Qe - je;
            return new ae.o(Me.x + ee.x * le, Me.y + ee.y * le)
          }
          je = ne
        }
        return ae.o.Zero()
      }
      static StartingAt(ee, Qe) {
        return new re(ee, Qe)
      }
    }
    class oe {
      static CreateQuadraticBezier(ee, Qe, je, le) {
        le = le > 2 ? le : 3;
        const Me = [],
          Re = (ee, Qe, je, le) => (1 - ee) * (1 - ee) * Qe + 2 * ee * (1 - ee) * je + ee * ee * le;
        for (let ne = 0; ne <= le; ne++) Me.push(new ae.q(Re(ne / le, ee.x, Qe.x, je.x), Re(ne / le, ee.y, Qe.y, je.y), Re(ne / le, ee.z, Qe.z, je.z)));
        return new oe(Me)
      }
      static CreateCubicBezier(ee, Qe, je, le, Me) {
        Me = Me > 3 ? Me : 4;
        const Re = [],
          ne = (ee, Qe, je, le, Me) => (1 - ee) * (1 - ee) * (1 - ee) * Qe + 3 * ee * (1 - ee) * (1 - ee) * je + 3 * ee * ee * (1 - ee) * le + ee * ee * ee * Me;
        for (let Ye = 0; Ye <= Me; Ye++) Re.push(new ae.q(ne(Ye / Me, ee.x, Qe.x, je.x, le.x), ne(Ye / Me, ee.y, Qe.y, je.y, le.y), ne(Ye / Me, ee.z, Qe.z, je.z, le.z)));
        return new oe(Re)
      }
      static CreateHermiteSpline(ee, Qe, je, le, Me) {
        const Re = [],
          ne = 1 / Me;
        for (let Ye = 0; Ye <= Me; Ye++) Re.push(ae.q.Hermite(ee, Qe, je, le, Ye * ne));
        return new oe(Re)
      }
      static CreateCatmullRomSpline(ee, Qe, je) {
        const le = [],
          Me = 1 / Qe;
        let Re = 0;
        if (je) {
          const je = ee.length;
          for (let ne = 0; ne < je; ne++) {
            Re = 0;
            for (let Ye = 0; Ye < Qe; Ye++) le.push(ae.q.CatmullRom(ee[ne % je], ee[(ne + 1) % je], ee[(ne + 2) % je], ee[(ne + 3) % je], Re)), Re += Me
          }
          le.push(le[0])
        } else {
          const je = [];
          je.push(ee[0].clone()), je.push(...ee), je.push(ee[ee.length - 1].clone());
          let ne = 0;
          for (; ne < je.length - 3; ne++) {
            Re = 0;
            for (let ee = 0; ee < Qe; ee++) le.push(ae.q.CatmullRom(je[ne], je[ne + 1], je[ne + 2], je[ne + 3], Re)), Re += Me
          }
          ne--, le.push(ae.q.CatmullRom(je[ne], je[ne + 1], je[ne + 2], je[ne + 3], Re))
        }
        return new oe(le)
      }
      static ArcThru3Points(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const ne = [],
          Ye = Qe.subtract(ee),
          re = je.subtract(Qe),
          Ke = ee.subtract(je),
          ie = ae.q.Cross(Ye, re),
          Ae = ie.length();
        if (Ae < Math.pow(10, -8)) return new oe(ne);
        const we = Ye.lengthSquared(),
          fe = re.lengthSquared(),
          Ne = Ke.lengthSquared(),
          Pe = ie.lengthSquared(),
          me = .5 * Ye.length() * re.length() * Ke.length() / Ae,
          pe = -.5 * fe * ae.q.Dot(Ye, Ke) / Pe,
          ce = -.5 * Ne * ae.q.Dot(Ye, re) / Pe,
          ve = -.5 * we * ae.q.Dot(re, Ke) / Pe,
          Se = ee.scale(pe).add(Qe.scale(ce)).add(je.scale(ve)),
          he = ee.subtract(Se).normalize(),
          Ge = ae.q.Cross(ie, he).normalize();
        if (Re) {
          const Qe = 2 * Math.PI / le;
          for (let ee = 0; ee <= 2 * Math.PI; ee += Qe) ne.push(Se.add(he.scale(me * Math.cos(ee)).add(Ge.scale(me * Math.sin(ee)))));
          ne.push(ee)
        } else {
          const Qe = 1 / le;
          let ae, Re = 0;
          do {
            ae = Se.add(he.scale(me * Math.cos(Re)).add(Ge.scale(me * Math.sin(Re)))), ne.push(ae), Re += Qe
          } while (!ae.equalsWithEpsilon(je, me * Qe * 1.1));
          ne.push(je), Me && ne.push(ee)
        }
        return new oe(ne)
      }
      constructor(ee) {
        this._length = 0, this._points = ee, this._length = this._computeLength(ee)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (ee) {
        const Qe = this._points[this._points.length - 1],
          je = this._points.slice(),
          le = ee.getPoints();
        for (let Me = 1; Me < le.length; Me++) je.push(le[Me].subtract(le[0]).add(Qe));
        return new oe(je)
      }
      _computeLength(ee) {
        let Qe = 0;
        for (let je = 1; je < ee.length; je++) Qe += ee[je].subtract(ee[je - 1]).length();
        return Qe
      }
    }
  },
  42664: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(42668);
    const Me = (ee, Qe, je) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : je && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Qe) : null;
    class ae {
      static DeepCopy(ee, Qe, je, ae) {
        let Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ne = function(ee) {
          const Qe = [];
          do {
            const je = Object.getOwnPropertyNames(ee);
            for (const ee of je) - 1 === Qe.indexOf(ee) && Qe.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Qe
        }(ee);
        for (const re of ne) {
          if ("_" === re[0] && (!ae || -1 === ae.indexOf(re))) continue;
          if (re.endsWith("Observable")) continue;
          if (je && -1 !== je.indexOf(re)) continue;
          const ne = ee[re],
            oe = typeof ne;
          if ("function" !== oe) try {
            if ("object" === oe)
              if (ne instanceof Uint8Array) Qe[re] = Uint8Array.from(ne);
              else if (ne instanceof Array) {
              if (Qe[re] = [], ne.length > 0)
                if ("object" == typeof ne[0])
                  for (let ee = 0; ee < ne.length; ee++) {
                    const je = Me(ne[ee], Qe, Re); - 1 === Qe[re].indexOf(je) && Qe[re].push(je)
                  } else Qe[re] = ne.slice(0)
            } else Qe[re] = Me(ne, Qe, Re);
            else Qe[re] = ne
          } catch (Ye) {
            le.d.Warn(Ye.message)
          }
        }
      }
    }
  },
  42668: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static _CheckLimit(ee, Qe) {
        let je = le._LogLimitOutputs[ee];
        return je ? je.current++ : (je = {
          limit: Qe,
          current: 1
        }, le._LogLimitOutputs[ee] = je), je.current <= je.limit
      }
      static _GenerateLimitMessage(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const je = le._LogLimitOutputs[ee];
        if (!je || !le.MessageLimitReached) return;
        const Me = this._Levels[Qe];
        je.current === je.limit && le[Me.name](le.MessageLimitReached.replace(/%LIMIT%/g, "" + je.limit).replace(/%TYPE%/g, Me.name ?? ""))
      }
      static _AddLogEntry(ee) {
        le._LogCache = ee + le._LogCache, le.OnNewCacheEntry && le.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Qe = ee => ee < 10 ? "0" + ee : "" + ee,
          je = new Date;
        return "[" + Qe(je.getHours()) + ":" + Qe(je.getMinutes()) + ":" + Qe(je.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Qe) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Array.isArray(Qe) ? Qe[0] : Qe;
        if (void 0 !== je && !le._CheckLimit(Me, je)) return;
        const ae = le._FormatMessage(Me),
          Re = this._Levels[ee],
          ne = Array.isArray(Qe) ? Qe.slice(1) : [];
        Re.logFunc && Re.logFunc("BJS - " + ae, ...ne);
        const Ye = `<div style='color:${Re.color}'>${ae}</div><br>`;
        le._AddLogEntry(Ye), le._GenerateLimitMessage(Me, ee)
      }
      static get LogCache() {
        return le._LogCache
      }
      static ClearLogCache() {
        le._LogCache = "", le._LogLimitOutputs = {}, le.errorsCount = 0
      }
      static set LogLevels(ee) {
        le.Log = le._LogDisabled, le.Warn = le._LogDisabled, le.Error = le._LogDisabled;
        const Qe = [le.MessageLogLevel, le.WarningLogLevel, le.ErrorLogLevel];
        for (const je of Qe)
          if ((ee & je) === je) {
            const ee = this._Levels[je];
            le[ee.name] = le._LogEnabled.bind(le, je)
          }
      }
    }
    le.NoneLogLevel = 0, le.MessageLogLevel = 1, le.WarningLogLevel = 2, le.ErrorLogLevel = 4, le.AllLogLevel = 7, le.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", le._LogCache = "", le._LogLimitOutputs = {}, le._Levels = [{}, {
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
    }], le.errorsCount = 0, le.Log = le._LogEnabled.bind(le, le.MessageLogLevel), le.Warn = le._LogEnabled.bind(le, le.WarningLogLevel), le.Error = le._LogEnabled.bind(le, le.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);