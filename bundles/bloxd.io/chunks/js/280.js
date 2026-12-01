export const id = 280;
export const ids = [279, 280];
export const modules = {
  65467: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      RegisterShaderMaterial: () => rx.d,
      ShaderMaterial: () => rx.u,
      ShaderMaterialCreateFromSnippetAsync: () => rx.h,
      ShaderMaterialParse: () => rx.s,
      ShaderMaterialParseFromFileAsync: () => rx.k,
      ShaderMaterialParseFromSnippetAsync: () => rx.o
    });
    var rx = Ox(43221);
    (0, rx.d)()
  },
  40111: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = Ox(40114);
    class Kx {
      static GetPlanes(xx) {
        const Hx = [];
        for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
        return Kx.GetPlanesToRef(xx, Hx), Hx
      }
      static GetNearPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
      }
      static GetFarPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
      }
      static GetLeftPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
      }
      static GetRightPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[0], Hx.normal.y = Ox[7] - Ox[4], Hx.normal.z = Ox[11] - Ox[8], Hx.d = Ox[15] - Ox[12], Hx.normalize()
      }
      static GetTopPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[1], Hx.normal.y = Ox[7] - Ox[5], Hx.normal.z = Ox[11] - Ox[9], Hx.d = Ox[15] - Ox[13], Hx.normalize()
      }
      static GetBottomPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[1], Hx.normal.y = Ox[7] + Ox[5], Hx.normal.z = Ox[11] + Ox[9], Hx.d = Ox[15] + Ox[13], Hx.normalize()
      }
      static GetPlanesToRef(xx, Hx) {
        Kx.GetNearPlaneToRef(xx, Hx[0]), Kx.GetFarPlaneToRef(xx, Hx[1]), Kx.GetLeftPlaneToRef(xx, Hx[2]), Kx.GetRightPlaneToRef(xx, Hx[3]), Kx.GetTopPlaneToRef(xx, Hx[4]), Kx.GetBottomPlaneToRef(xx, Hx[5])
      }
      static IsPointInFrustum(xx, Hx) {
        for (let Ox = 0; Ox < 6; Ox++)
          if (Hx[Ox].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  40114: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(39428);
    class Kx {
      constructor(xx, Hx, Ox, Kx) {
        this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
      }
      Jhx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let xx = this.normal.getHashCode();
        return xx = 397 * xx ^ this.d, xx
      }
      normalize() {
        const xx = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Hx = 0;
        return 0 !== xx && (Hx = 1 / xx), this.normal.x *= Hx, this.normal.y *= Hx, this.normal.z *= Hx, this.d *= Hx, this
      }
      transform(xx) {
        const Hx = Kx._TmpMatrix;
        xx.invertToRef(Hx);
        const Ox = Hx.m,
          rx = this.normal.x,
          hx = this.normal.y,
          cx = this.normal.z,
          Jx = this.d,
          tx = rx * Ox[0] + hx * Ox[1] + cx * Ox[2] + Jx * Ox[3],
          Sx = rx * Ox[4] + hx * Ox[5] + cx * Ox[6] + Jx * Ox[7],
          Dx = rx * Ox[8] + hx * Ox[9] + cx * Ox[10] + Jx * Ox[11],
          ox = rx * Ox[12] + hx * Ox[13] + cx * Ox[14] + Jx * Ox[15];
        return new Kx(tx, Sx, Dx, ox)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, Hx, Ox) {
        const rx = Hx.x - xx.x,
          Kx = Hx.y - xx.y,
          hx = Hx.z - xx.z,
          cx = Ox.x - xx.x,
          Jx = Ox.y - xx.y,
          tx = Ox.z - xx.z,
          Sx = Kx * tx - hx * Jx,
          Dx = hx * cx - rx * tx,
          ox = rx * Jx - Kx * cx,
          ix = Math.sqrt(Sx * Sx + Dx * Dx + ox * ox);
        let Xx;
        return Xx = 0 !== ix ? 1 / ix : 0, this.normal.x = Sx * Xx, this.normal.y = Dx * Xx, this.normal.z = ox * Xx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, Hx) {
        return rx.n.Dot(this.normal, xx) <= Hx
      }
      signedDistanceTo(xx) {
        return rx.n.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Kx(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, Hx, Ox) {
        const rx = new Kx(0, 0, 0, 0);
        return rx.copyFromPoints(xx, Hx, Ox), rx
      }
      static FromPositionAndNormal(xx, Hx) {
        const Ox = new Kx(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, Hx, Ox)
      }
      static FromPositionAndNormalToRef(xx, Hx, Ox) {
        return Ox.normal.xR(Hx), Ox.normal.normalize(), Ox.d = -xx.dot(Ox.normal), Ox
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, Hx, Ox) {
        const Kx = -(Hx.x * xx.x + Hx.y * xx.y + Hx.z * xx.z);
        return rx.n.Dot(Ox, Hx) + Kx
      }
    }
    Kx._TmpMatrix = rx.b.Identity()
  },
  41062: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(41066);
    const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(Hx) : null;
    class hx {
      static DeepCopy(xx, Hx, Ox, hx) {
        let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Jx = function(xx) {
          const Hx = [];
          do {
            const Ox = Object.getOwnPropertyNames(xx);
            for (const xx of Ox) - 1 === Hx.indexOf(xx) && Hx.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return Hx
        }(xx);
        for (const Sx of Jx) {
          if ("_" === Sx[0] && (!hx || -1 === hx.indexOf(Sx))) continue;
          if (Sx.endsWith("Observable")) continue;
          if (Ox && -1 !== Ox.indexOf(Sx)) continue;
          const Jx = xx[Sx],
            Dx = typeof Jx;
          if ("function" !== Dx) try {
            if ("object" === Dx)
              if (Jx instanceof Uint8Array) Hx[Sx] = Uint8Array.from(Jx);
              else if (Jx instanceof Array) {
              if (Hx[Sx] = [], Jx.length > 0)
                if ("object" == typeof Jx[0])
                  for (let xx = 0; xx < Jx.length; xx++) {
                    const Ox = Kx(Jx[xx], Hx, cx); - 1 === Hx[Sx].indexOf(Ox) && Hx[Sx].push(Ox)
                  } else Hx[Sx] = Jx.slice(0)
            } else Hx[Sx] = Kx(Jx, Hx, cx);
            else Hx[Sx] = Jx
          } catch (tx) {
            rx.d.Warn(tx.message)
          }
        }
      }
    }
  },
  40270: (xx, Hx, Ox) => {
    function rx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const Hx = 16 * Math.random() | 0;
        return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
      }))
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  41066: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static _CheckLimit(xx, Hx) {
        let Ox = rx._LogLimitOutputs[xx];
        return Ox ? Ox.current++ : (Ox = {
          limit: Hx,
          current: 1
        }, rx._LogLimitOutputs[xx] = Ox), Ox.current <= Ox.limit
      }
      static _GenerateLimitMessage(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ox = rx._LogLimitOutputs[xx];
        if (!Ox || !rx.MessageLimitReached) return;
        const Kx = this._Levels[Hx];
        Ox.current === Ox.limit && rx[Kx.name](rx.MessageLimitReached.replace(/%LIMIT%/g, "" + Ox.limit).replace(/%TYPE%/g, Kx.name ?? ""))
      }
      static _AddLogEntry(xx) {
        rx._LogCache = xx + rx._LogCache, rx.OnNewCacheEntry && rx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const Hx = xx => xx < 10 ? "0" + xx : "" + xx,
          Ox = new Date;
        return "[" + Hx(Ox.getHours()) + ":" + Hx(Ox.getMinutes()) + ":" + Hx(Ox.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, Hx) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = Array.isArray(Hx) ? Hx[0] : Hx;
        if (void 0 !== Ox && !rx._CheckLimit(Kx, Ox)) return;
        const hx = rx._FormatMessage(Kx),
          cx = this._Levels[xx],
          Jx = Array.isArray(Hx) ? Hx.slice(1) : [];
        cx.logFunc && cx.logFunc("BJS - " + hx, ...Jx);
        const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
        rx._AddLogEntry(tx), rx._GenerateLimitMessage(Kx, xx)
      }
      static get LogCache() {
        return rx._LogCache
      }
      static ClearLogCache() {
        rx._LogCache = "", rx._LogLimitOutputs = {}, rx.errorsCount = 0
      }
      static set LogLevels(xx) {
        rx.Log = rx._LogDisabled, rx.Warn = rx._LogDisabled, rx.Error = rx._LogDisabled;
        const Hx = [rx.MessageLogLevel, rx.WarningLogLevel, rx.ErrorLogLevel];
        for (const Ox of Hx)
          if ((xx & Ox) === Ox) {
            const xx = this._Levels[Ox];
            rx[xx.name] = rx._LogEnabled.bind(rx, Ox)
          }
      }
    }
    rx.NoneLogLevel = 0, rx.MessageLogLevel = 1, rx.WarningLogLevel = 2, rx.ErrorLogLevel = 4, rx.AllLogLevel = 7, rx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", rx._LogCache = "", rx._LogLimitOutputs = {}, rx._Levels = [{}, {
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
    }], rx.errorsCount = 0, rx.Log = rx._LogEnabled.bind(rx, rx.MessageLogLevel), rx.Warn = rx._LogEnabled.bind(rx, rx.WarningLogLevel), rx.Error = rx._LogEnabled.bind(rx, rx.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);