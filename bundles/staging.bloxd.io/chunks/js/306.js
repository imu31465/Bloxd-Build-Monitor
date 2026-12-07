export const id = 306;
export const ids = [305, 306];
export const modules = {
  67616: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      RegisterShaderMaterial: () => Zx.b,
      ShaderMaterial: () => Zx.p,
      ShaderMaterialCreateFromSnippetAsync: () => Zx.e,
      ShaderMaterialParse: () => Zx.o,
      ShaderMaterialParseFromFileAsync: () => Zx.g,
      ShaderMaterialParseFromSnippetAsync: () => Zx.k
    });
    var Zx = gx(44567);
    (0, Zx.b)()
  },
  41373: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(41376);
    class Px {
      static GetPlanes(xx) {
        const px = [];
        for (let gx = 0; gx < 6; gx++) px.push(new Zx.d(0, 0, 0, 0));
        return Px.GetPlanesToRef(xx, px), px
      }
      static GetNearPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[2], px.normal.y = gx[7] + gx[6], px.normal.z = gx[11] + gx[10], px.d = gx[15] + gx[14], px.normalize()
      }
      static GetFarPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[2], px.normal.y = gx[7] - gx[6], px.normal.z = gx[11] - gx[10], px.d = gx[15] - gx[14], px.normalize()
      }
      static GetLeftPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[0], px.normal.y = gx[7] + gx[4], px.normal.z = gx[11] + gx[8], px.d = gx[15] + gx[12], px.normalize()
      }
      static GetRightPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[0], px.normal.y = gx[7] - gx[4], px.normal.z = gx[11] - gx[8], px.d = gx[15] - gx[12], px.normalize()
      }
      static GetTopPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] - gx[1], px.normal.y = gx[7] - gx[5], px.normal.z = gx[11] - gx[9], px.d = gx[15] - gx[13], px.normalize()
      }
      static GetBottomPlaneToRef(xx, px) {
        const gx = xx.m;
        px.normal.x = gx[3] + gx[1], px.normal.y = gx[7] + gx[5], px.normal.z = gx[11] + gx[9], px.d = gx[15] + gx[13], px.normalize()
      }
      static GetPlanesToRef(xx, px) {
        Px.GetNearPlaneToRef(xx, px[0]), Px.GetFarPlaneToRef(xx, px[1]), Px.GetLeftPlaneToRef(xx, px[2]), Px.GetRightPlaneToRef(xx, px[3]), Px.GetTopPlaneToRef(xx, px[4]), Px.GetBottomPlaneToRef(xx, px[5])
      }
      static IsPointInFrustum(xx, px) {
        for (let gx = 0; gx < 6; gx++)
          if (px[gx].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  41376: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(40666);
    class Px {
      constructor(xx, px, gx, Px) {
        this.normal = new Zx.o(xx, px, gx), this.d = Px
      }
      dbx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Px(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let px = 0;
        return 0 !== xx && (px = 1 / xx), this.normal.x *= px, this.normal.y *= px, this.normal.z *= px, this.d *= px, this
      }
      transform(xx) {
        const px = Px._TmpMatrix;
        xx.invertToRef(px);
        const gx = px.m,
          Zx = this.normal.x,
          Ux = this.normal.y,
          bx = this.normal.z,
          Fx = this.d,
          fx = Zx * gx[0] + Ux * gx[1] + bx * gx[2] + Fx * gx[3],
          zx = Zx * gx[4] + Ux * gx[5] + bx * gx[6] + Fx * gx[7],
          kx = Zx * gx[8] + Ux * gx[9] + bx * gx[10] + Fx * gx[11],
          sx = Zx * gx[12] + Ux * gx[13] + bx * gx[14] + Fx * gx[15];
        return new Px(fx, zx, kx, sx)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, px, gx) {
        const Zx = px.x - xx.x,
          Px = px.y - xx.y,
          Ux = px.z - xx.z,
          bx = gx.x - xx.x,
          Fx = gx.y - xx.y,
          fx = gx.z - xx.z,
          zx = Px * fx - Ux * Fx,
          kx = Ux * bx - Zx * fx,
          sx = Zx * Fx - Px * bx,
          ax = Math.sqrt(zx * zx + kx * kx + sx * sx);
        let wx;
        return wx = 0 !== ax ? 1 / ax : 0, this.normal.x = zx * wx, this.normal.y = kx * wx, this.normal.z = sx * wx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, px) {
        return Zx.o.Dot(this.normal, xx) <= px
      }
      signedDistanceTo(xx) {
        return Zx.o.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Px(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, px, gx) {
        const Zx = new Px(0, 0, 0, 0);
        return Zx.copyFromPoints(xx, px, gx), Zx
      }
      static FromPositionAndNormal(xx, px) {
        const gx = new Px(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, px, gx)
      }
      static FromPositionAndNormalToRef(xx, px, gx) {
        return gx.normal.iJ(px), gx.normal.normalize(), gx.d = -xx.dot(gx.normal), gx
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, px, gx) {
        const Px = -(px.x * xx.x + px.y * xx.y + px.z * xx.z);
        return Zx.o.Dot(gx, px) + Px
      }
    }
    Px._TmpMatrix = Zx.b.Identity()
  },
  42396: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(42401);
    const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(px) : null;
    class Ux {
      static DeepCopy(xx, px, gx, Ux) {
        let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Fx = function(xx) {
          const px = [];
          do {
            const gx = Object.getOwnPropertyNames(xx);
            for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return px
        }(xx);
        for (const zx of Fx) {
          if ("_" === zx[0] && (!Ux || -1 === Ux.indexOf(zx))) continue;
          if (zx.endsWith("Observable")) continue;
          if (gx && -1 !== gx.indexOf(zx)) continue;
          const Fx = xx[zx],
            kx = typeof Fx;
          if ("function" !== kx) try {
            if ("object" === kx)
              if (Fx instanceof Uint8Array) px[zx] = Uint8Array.from(Fx);
              else if (Fx instanceof Array) {
              if (px[zx] = [], Fx.length > 0)
                if ("object" == typeof Fx[0])
                  for (let xx = 0; xx < Fx.length; xx++) {
                    const gx = Px(Fx[xx], px, bx); - 1 === px[zx].indexOf(gx) && px[zx].push(gx)
                  } else px[zx] = Fx.slice(0)
            } else px[zx] = Px(Fx, px, bx);
            else px[zx] = Fx
          } catch (fx) {
            Zx.c.Warn(fx.message)
          }
        }
      }
    }
  },
  41539: (xx, px, gx) => {
    function Zx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const px = 16 * Math.random() | 0;
        return ("x" === xx ? px : 3 & px | 8).toString(16)
      }))
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  42401: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      static _CheckLimit(xx, px) {
        let gx = Zx._LogLimitOutputs[xx];
        return gx ? gx.current++ : (gx = {
          limit: px,
          current: 1
        }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
      }
      static _GenerateLimitMessage(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const gx = Zx._LogLimitOutputs[xx];
        if (!gx || !Zx.MessageLimitReached) return;
        const Px = this._Levels[px];
        gx.current === gx.limit && Zx[Px.name](Zx.MessageLimitReached.replace(/%LIMIT%/g, "" + gx.limit).replace(/%TYPE%/g, Px.name ?? ""))
      }
      static _AddLogEntry(xx) {
        Zx._LogCache = xx + Zx._LogCache, Zx.OnNewCacheEntry && Zx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const px = xx => xx < 10 ? "0" + xx : "" + xx,
          gx = new Date;
        return "[" + px(gx.getHours()) + ":" + px(gx.getMinutes()) + ":" + px(gx.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, px) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Px = Array.isArray(px) ? px[0] : px;
        if (void 0 !== gx && !Zx._CheckLimit(Px, gx)) return;
        const Ux = Zx._FormatMessage(Px),
          bx = this._Levels[xx],
          Fx = Array.isArray(px) ? px.slice(1) : [];
        bx.logFunc && bx.logFunc("BJS - " + Ux, ...Fx);
        const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
        Zx._AddLogEntry(fx), Zx._GenerateLimitMessage(Px, xx)
      }
      static get LogCache() {
        return Zx._LogCache
      }
      static ClearLogCache() {
        Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx.errorsCount = 0
      }
      static set LogLevels(xx) {
        Zx.Log = Zx._LogDisabled, Zx.Warn = Zx._LogDisabled, Zx.Error = Zx._LogDisabled;
        const px = [Zx.MessageLogLevel, Zx.WarningLogLevel, Zx.ErrorLogLevel];
        for (const gx of px)
          if ((xx & gx) === gx) {
            const xx = this._Levels[gx];
            Zx[xx.name] = Zx._LogEnabled.bind(Zx, gx)
          }
      }
    }
    Zx.NoneLogLevel = 0, Zx.MessageLogLevel = 1, Zx.WarningLogLevel = 2, Zx.ErrorLogLevel = 4, Zx.AllLogLevel = 7, Zx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx._Levels = [{}, {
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
    }], Zx.errorsCount = 0, Zx.Log = Zx._LogEnabled.bind(Zx, Zx.MessageLogLevel), Zx.Warn = Zx._LogEnabled.bind(Zx, Zx.WarningLogLevel), Zx.Error = Zx._LogEnabled.bind(Zx, Zx.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);