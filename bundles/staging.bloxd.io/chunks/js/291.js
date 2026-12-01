export const id = 291;
export const ids = [291];
export const modules = {
  43691: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      f: () => Rr,
      h: () => Sr
    });
    var pr, sr = tr(39319),
      Kr = tr(39282);
    ! function(rr) {
      rr[rr.CW = 0] = "CW", rr[rr.CCW = 1] = "CCW"
    }(pr || (pr = {}));
    class Cr {
      static Interpolate(rr, Lr, tr, pr, sr) {
        if (0 === rr) return 0;
        const Kr = 1 - 3 * pr + 3 * Lr,
          Cr = 3 * pr - 6 * Lr,
          br = 3 * Lr;
        let kr = rr;
        for (let Sr = 0; Sr < 5; Sr++) {
          const Lr = kr * kr;
          kr -= (Kr * (Lr * kr) + Cr * Lr + br * kr - rr) * (1 / (3 * Kr * Lr + 2 * Cr * kr + br)), kr = Math.min(1, Math.max(0, kr))
        }
        return 3 * Math.pow(1 - kr, 2) * kr * tr + 3 * (1 - kr) * Math.pow(kr, 2) * sr + Math.pow(kr, 3)
      }
    }
    class br {
      constructor(rr) {
        this._radians = rr, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(rr, Lr) {
        const tr = Lr.subtract(rr),
          pr = Math.atan2(tr.y, tr.x);
        return new br(pr)
      }
      static BetweenTwoVectors(rr, Lr) {
        let tr = rr.lengthSquared() * Lr.lengthSquared();
        if (0 === tr) return new br(Math.PI / 2);
        tr = Math.sqrt(tr);
        let pr = rr.dot(Lr) / tr;
        pr = (0, sr.Clamp)(pr, -1, 1);
        const Kr = Math.acos(pr);
        return new br(Kr)
      }
      static FromRadians(rr) {
        return new br(rr)
      }
      static FromDegrees(rr) {
        return new br(rr * Math.PI / 180)
      }
    }
    class kr {
      constructor(rr, Lr, tr) {
        this.startPoint = rr, this.midPoint = Lr, this.endPoint = tr;
        const pr = Math.pow(Lr.x, 2) + Math.pow(Lr.y, 2),
          sr = (Math.pow(rr.x, 2) + Math.pow(rr.y, 2) - pr) / 2,
          Cr = (pr - Math.pow(tr.x, 2) - Math.pow(tr.y, 2)) / 2,
          kr = (rr.x - Lr.x) * (Lr.y - tr.y) - (Lr.x - tr.x) * (rr.y - Lr.y);
        this.centerPoint = new Kr.n((sr * (Lr.y - tr.y) - Cr * (rr.y - Lr.y)) / kr, ((rr.x - Lr.x) * Cr - (Lr.x - tr.x) * sr) / kr), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = br.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const Sr = this.startAngle.degrees();
        let Rr = br.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Nr = br.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        Rr - Sr > 180 && (Rr -= 360), Rr - Sr < -180 && (Rr += 360), Nr - Rr > 180 && (Nr -= 360), Nr - Rr < -180 && (Nr += 360), this.orientation = Rr - Sr < 0 ? 0 : 1, this.angle = br.FromDegrees(0 === this.orientation ? Sr - Nr : Nr - Sr)
      }
    }
    class Sr {
      constructor(rr, Lr) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Kr.n(rr, Lr))
      }
      addLineTo(rr, Lr) {
        if (this.closed) return this;
        const tr = new Kr.n(rr, Lr),
          pr = this._points[this._points.length - 1];
        return this._points.push(tr), this._length += tr.subtract(pr).length(), this
      }
      addArcTo(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Cr = this._points[this._points.length - 1],
          br = new Kr.n(rr, Lr),
          Sr = new Kr.n(tr, pr),
          Rr = new kr(Cr, br, Sr);
        let Nr = Rr.angle.radians() / sr;
        0 === Rr.orientation && (Nr *= -1);
        let yr = Rr.startAngle.radians() + Nr;
        for (let Kr = 0; Kr < sr; Kr++) {
          const rr = Math.cos(yr) * Rr.radius + Rr.centerPoint.x,
            Lr = Math.sin(yr) * Rr.radius + Rr.centerPoint.y;
          this.addLineTo(rr, Lr), yr += Nr
        }
        return this
      }
      addQuadraticCurveTo(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Kr = (rr, Lr, tr, pr) => (1 - rr) * (1 - rr) * Lr + 2 * rr * (1 - rr) * tr + rr * rr * pr,
          Cr = this._points[this._points.length - 1];
        for (let br = 0; br <= sr; br++) {
          const kr = br / sr,
            Sr = Kr(kr, Cr.x, rr, tr),
            Rr = Kr(kr, Cr.y, Lr, pr);
          this.addLineTo(Sr, Rr)
        }
        return this
      }
      addBezierCurveTo(rr, Lr, tr, pr, sr, Kr) {
        let Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const br = (rr, Lr, tr, pr, sr) => (1 - rr) * (1 - rr) * (1 - rr) * Lr + 3 * rr * (1 - rr) * (1 - rr) * tr + 3 * rr * rr * (1 - rr) * pr + rr * rr * rr * sr,
          kr = this._points[this._points.length - 1];
        for (let Sr = 0; Sr <= Cr; Sr++) {
          const Rr = Sr / Cr,
            Nr = br(Rr, kr.x, rr, tr, sr),
            yr = br(Rr, kr.y, Lr, pr, Kr);
          this.addLineTo(Nr, yr)
        }
        return this
      }
      isPointInside(rr) {
        let Lr = !1;
        const tr = this._points.length;
        for (let pr = tr - 1, sr = 0; sr < tr; pr = sr++) {
          let tr = this._points[pr],
            Kr = this._points[sr],
            Cr = Kr.x - tr.x,
            br = Kr.y - tr.y;
          if (Math.abs(br) > Number.EPSILON) {
            if (br < 0 && (tr = this._points[sr], Cr = -Cr, Kr = this._points[pr], br = -br), rr.y < tr.y || rr.y > Kr.y) continue;
            if (rr.y === tr.y && rr.x === tr.x) return !0;
            {
              const pr = br * (rr.x - tr.x) - Cr * (rr.y - tr.y);
              if (0 === pr) return !0;
              if (pr < 0) continue;
              Lr = !Lr
            }
          } else {
            if (rr.y !== tr.y) continue;
            if (Kr.x <= rr.x && rr.x <= tr.x || tr.x <= rr.x && rr.x <= Kr.x) return !0
          }
        }
        return Lr
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let rr = this._length;
        if (this.closed) {
          const Lr = this._points[this._points.length - 1];
          rr += this._points[0].subtract(Lr).length()
        }
        return rr
      }
      area() {
        const rr = this._points.length;
        let Lr = 0;
        for (let tr = rr - 1, pr = 0; pr < rr; tr = pr++) Lr += this._points[tr].x * this._points[pr].y - this._points[pr].x * this._points[tr].y;
        return .5 * Lr
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(rr) {
        if (rr < 0 || rr > 1) return Kr.n.Zero();
        const Lr = rr * this.length();
        let tr = 0;
        for (let pr = 0; pr < this._points.length; pr++) {
          const rr = (pr + 1) % this._points.length,
            sr = this._points[pr],
            Cr = this._points[rr].subtract(sr),
            br = Cr.length() + tr;
          if (Lr >= tr && Lr <= br) {
            const rr = Cr.normalize(),
              pr = Lr - tr;
            return new Kr.n(sr.x + rr.x * pr, sr.y + rr.y * pr)
          }
          tr = br
        }
        return Kr.n.Zero()
      }
      static StartingAt(rr, Lr) {
        return new Sr(rr, Lr)
      }
    }
    class Rr {
      static CreateQuadraticBezier(rr, Lr, tr, pr) {
        pr = pr > 2 ? pr : 3;
        const sr = [],
          Cr = (rr, Lr, tr, pr) => (1 - rr) * (1 - rr) * Lr + 2 * rr * (1 - rr) * tr + rr * rr * pr;
        for (let br = 0; br <= pr; br++) sr.push(new Kr.r(Cr(br / pr, rr.x, Lr.x, tr.x), Cr(br / pr, rr.y, Lr.y, tr.y), Cr(br / pr, rr.z, Lr.z, tr.z)));
        return new Rr(sr)
      }
      static CreateCubicBezier(rr, Lr, tr, pr, sr) {
        sr = sr > 3 ? sr : 4;
        const Cr = [],
          br = (rr, Lr, tr, pr, sr) => (1 - rr) * (1 - rr) * (1 - rr) * Lr + 3 * rr * (1 - rr) * (1 - rr) * tr + 3 * rr * rr * (1 - rr) * pr + rr * rr * rr * sr;
        for (let kr = 0; kr <= sr; kr++) Cr.push(new Kr.r(br(kr / sr, rr.x, Lr.x, tr.x, pr.x), br(kr / sr, rr.y, Lr.y, tr.y, pr.y), br(kr / sr, rr.z, Lr.z, tr.z, pr.z)));
        return new Rr(Cr)
      }
      static CreateHermiteSpline(rr, Lr, tr, pr, sr) {
        const Cr = [],
          br = 1 / sr;
        for (let kr = 0; kr <= sr; kr++) Cr.push(Kr.r.Hermite(rr, Lr, tr, pr, kr * br));
        return new Rr(Cr)
      }
      static CreateCatmullRomSpline(rr, Lr, tr) {
        const pr = [],
          sr = 1 / Lr;
        let Cr = 0;
        if (tr) {
          const tr = rr.length;
          for (let br = 0; br < tr; br++) {
            Cr = 0;
            for (let kr = 0; kr < Lr; kr++) pr.push(Kr.r.CatmullRom(rr[br % tr], rr[(br + 1) % tr], rr[(br + 2) % tr], rr[(br + 3) % tr], Cr)), Cr += sr
          }
          pr.push(pr[0])
        } else {
          const tr = [];
          tr.push(rr[0].clone()), tr.push(...rr), tr.push(rr[rr.length - 1].clone());
          let br = 0;
          for (; br < tr.length - 3; br++) {
            Cr = 0;
            for (let rr = 0; rr < Lr; rr++) pr.push(Kr.r.CatmullRom(tr[br], tr[br + 1], tr[br + 2], tr[br + 3], Cr)), Cr += sr
          }
          br--, pr.push(Kr.r.CatmullRom(tr[br], tr[br + 1], tr[br + 2], tr[br + 3], Cr))
        }
        return new Rr(pr)
      }
      static ArcThru3Points(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const br = [],
          kr = Lr.subtract(rr),
          Sr = tr.subtract(Lr),
          Nr = rr.subtract(tr),
          yr = Kr.r.Cross(kr, Sr),
          qr = yr.length();
        if (qr < Math.pow(10, -8)) return new Rr(br);
        const Br = kr.lengthSquared(),
          ar = Sr.lengthSquared(),
          er = Nr.lengthSquared(),
          Zr = yr.lengthSquared(),
          vr = .5 * kr.length() * Sr.length() * Nr.length() / qr,
          wr = -.5 * ar * Kr.r.Dot(kr, Nr) / Zr,
          xr = -.5 * er * Kr.r.Dot(kr, Sr) / Zr,
          jr = -.5 * Br * Kr.r.Dot(Sr, Nr) / Zr,
          gr = rr.scale(wr).add(Lr.scale(xr)).add(tr.scale(jr)),
          cr = rr.subtract(gr).normalize(),
          lr = Kr.r.Cross(yr, cr).normalize();
        if (Cr) {
          const Lr = 2 * Math.PI / pr;
          for (let rr = 0; rr <= 2 * Math.PI; rr += Lr) br.push(gr.add(cr.scale(vr * Math.cos(rr)).add(lr.scale(vr * Math.sin(rr)))));
          br.push(rr)
        } else {
          const Lr = 1 / pr;
          let Kr, Cr = 0;
          do {
            Kr = gr.add(cr.scale(vr * Math.cos(Cr)).add(lr.scale(vr * Math.sin(Cr)))), br.push(Kr), Cr += Lr
          } while (!Kr.equalsWithEpsilon(tr, vr * Lr * 1.1));
          br.push(tr), sr && br.push(rr)
        }
        return new Rr(br)
      }
      constructor(rr) {
        this._length = 0, this._points = rr, this._length = this._computeLength(rr)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (rr) {
        const Lr = this._points[this._points.length - 1],
          tr = this._points.slice(),
          pr = rr.getPoints();
        for (let sr = 1; sr < pr.length; sr++) tr.push(pr[sr].subtract(pr[0]).add(Lr));
        return new Rr(tr)
      }
      _computeLength(rr) {
        let Lr = 0;
        for (let tr = 1; tr < rr.length; tr++) Lr += rr[tr].subtract(rr[tr - 1]).length();
        return Lr
      }
    }
  },
  41024: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(41029);
    const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
      ...rr
    } : null : rr.clone(Lr) : null;
    class Kr {
      static DeepCopy(rr, Lr, tr, Kr) {
        let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const br = function(rr) {
          const Lr = [];
          do {
            const tr = Object.getOwnPropertyNames(rr);
            for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
          } while (rr = Object.getPrototypeOf(rr));
          return Lr
        }(rr);
        for (const Sr of br) {
          if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
          if (Sr.endsWith("Observable")) continue;
          if (tr && -1 !== tr.indexOf(Sr)) continue;
          const br = rr[Sr],
            Rr = typeof br;
          if ("function" !== Rr) try {
            if ("object" === Rr)
              if (br instanceof Uint8Array) Lr[Sr] = Uint8Array.from(br);
              else if (br instanceof Array) {
              if (Lr[Sr] = [], br.length > 0)
                if ("object" == typeof br[0])
                  for (let rr = 0; rr < br.length; rr++) {
                    const tr = sr(br[rr], Lr, Cr); - 1 === Lr[Sr].indexOf(tr) && Lr[Sr].push(tr)
                  } else Lr[Sr] = br.slice(0)
            } else Lr[Sr] = sr(br, Lr, Cr);
            else Lr[Sr] = br
          } catch (kr) {
            pr.b.Warn(kr.message)
          }
        }
      }
    }
  },
  41029: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static _CheckLimit(rr, Lr) {
        let tr = pr._LogLimitOutputs[rr];
        return tr ? tr.current++ : (tr = {
          limit: Lr,
          current: 1
        }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
      }
      static _GenerateLimitMessage(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const tr = pr._LogLimitOutputs[rr];
        if (!tr || !pr.MessageLimitReached) return;
        const sr = this._Levels[Lr];
        tr.current === tr.limit && pr[sr.name](pr.MessageLimitReached.replace(/%LIMIT%/g, "" + tr.limit).replace(/%TYPE%/g, sr.name ?? ""))
      }
      static _AddLogEntry(rr) {
        pr._LogCache = rr + pr._LogCache, pr.OnNewCacheEntry && pr.OnNewCacheEntry(rr)
      }
      static _FormatMessage(rr) {
        const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
          tr = new Date;
        return "[" + Lr(tr.getHours()) + ":" + Lr(tr.getMinutes()) + ":" + Lr(tr.getSeconds()) + "]: " + rr
      }
      static _LogDisabled(rr, Lr) {}
      static _LogEnabled() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const sr = Array.isArray(Lr) ? Lr[0] : Lr;
        if (void 0 !== tr && !pr._CheckLimit(sr, tr)) return;
        const Kr = pr._FormatMessage(sr),
          Cr = this._Levels[rr],
          br = Array.isArray(Lr) ? Lr.slice(1) : [];
        Cr.logFunc && Cr.logFunc("BJS - " + Kr, ...br);
        const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
        pr._AddLogEntry(kr), pr._GenerateLimitMessage(sr, rr)
      }
      static get LogCache() {
        return pr._LogCache
      }
      static ClearLogCache() {
        pr._LogCache = "", pr._LogLimitOutputs = {}, pr.errorsCount = 0
      }
      static set LogLevels(rr) {
        pr.Log = pr._LogDisabled, pr.Warn = pr._LogDisabled, pr.Error = pr._LogDisabled;
        const Lr = [pr.MessageLogLevel, pr.WarningLogLevel, pr.ErrorLogLevel];
        for (const tr of Lr)
          if ((rr & tr) === tr) {
            const rr = this._Levels[tr];
            pr[rr.name] = pr._LogEnabled.bind(pr, tr)
          }
      }
    }
    pr.NoneLogLevel = 0, pr.MessageLogLevel = 1, pr.WarningLogLevel = 2, pr.ErrorLogLevel = 4, pr.AllLogLevel = 7, pr.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", pr._LogCache = "", pr._LogLimitOutputs = {}, pr._Levels = [{}, {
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
    }], pr.errorsCount = 0, pr.Log = pr._LogEnabled.bind(pr, pr.MessageLogLevel), pr.Warn = pr._LogEnabled.bind(pr, pr.WarningLogLevel), pr.Error = pr._LogEnabled.bind(pr, pr.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);