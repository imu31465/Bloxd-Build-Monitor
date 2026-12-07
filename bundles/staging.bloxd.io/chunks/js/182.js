export const id = 182;
export const ids = [182];
export const modules = {
  10139: (xx, px) => {
    var gx = "trophy",
      Zx = [127942],
      Px = "f091",
      Ux = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    px.e = {
      prefix: "fas",
      iconName: gx,
      icon: [512, 512, Zx, Px, Ux]
    }, px.i = px.e
  },
  43520: (xx, px, gx) => {
    xx.exports = Px;
    var Zx = gx(505);

    function Px(xx, px) {
      if (!(this instanceof Px)) return new Px(xx, px);
      var gx = Zx.create();
      Zx.add(gx, xx, px), this.base = Zx.min(Zx.create(), xx, gx), this.vec = Zx.clone(px), this.max = Zx.max(Zx.create(), xx, gx), this.mag = Zx.length(this.vec)
    }
    var Ux = Px.prototype;
    Ux.width = function() {
      return this.vec[0]
    }, Ux.height = function() {
      return this.vec[1]
    }, Ux.depth = function() {
      return this.vec[2]
    }, Ux.x0 = function() {
      return this.base[0]
    }, Ux.y0 = function() {
      return this.base[1]
    }, Ux.z0 = function() {
      return this.base[2]
    }, Ux.x1 = function() {
      return this.max[0]
    }, Ux.y1 = function() {
      return this.max[1]
    }, Ux.z1 = function() {
      return this.max[2]
    }, Ux.translate = function(xx) {
      return Zx.add(this.max, this.max, xx), Zx.add(this.base, this.base, xx), this
    }, Ux.setPosition = function(xx) {
      return Zx.add(this.max, xx, this.vec), Zx.copy(this.base, xx), this
    }, Ux.expand = function(xx) {
      var px = Zx.create(),
        gx = Zx.create();
      return Zx.max(px, xx.max, this.max), Zx.min(gx, xx.base, this.base), Zx.subtract(px, px, gx), new Px(gx, px)
    }, Ux.intersects = function(xx) {
      return !(xx.base[0] > this.max[0]) && (!(xx.base[1] > this.max[1]) && (!(xx.base[2] > this.max[2]) && (!(xx.max[0] < this.base[0]) && (!(xx.max[1] < this.base[1]) && !(xx.max[2] < this.base[2])))))
    }, Ux.touches = function(xx) {
      var px = this.union(xx);
      return null !== px && (0 == px.width() || 0 == px.height() || 0 == px.depth())
    }, Ux.union = function(xx) {
      if (!this.intersects(xx)) return null;
      var px = Math.max(xx.base[0], this.base[0]),
        gx = Math.max(xx.base[1], this.base[1]),
        Zx = Math.max(xx.base[2], this.base[2]);
      return new Px([px, gx, Zx], [Math.min(xx.max[0], this.max[0]) - px, Math.min(xx.max[1], this.max[1]) - gx, Math.min(xx.max[2], this.max[2]) - Zx])
    }
  },
  43515: xx => {
    xx.exports = function(xx, px, gx, Zx, Px, Ux) {
      var bx = +px[0],
        Fx = +px[1],
        fx = +px[2],
        zx = +gx[0],
        kx = +gx[1],
        sx = +gx[2],
        ax = Math.sqrt(zx * zx + kx * kx + sx * sx);
      if (0 === ax) throw new Error("Can't raycast along a zero vector");
      return function(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
        for (var kx = 0, sx = Math.floor, ax = 0 | sx(px), wx = 0 | sx(gx), Nx = 0 | sx(Zx), lx = Px > 0 ? 1 : -1, Ix = Ux > 0 ? 1 : -1, cx = bx > 0 ? 1 : -1, vx = Math.abs(1 / Px), dx = Math.abs(1 / Ux), Yx = Math.abs(1 / bx), qx = vx < 1 / 0 ? vx * (lx > 0 ? ax + 1 - px : px - ax) : 1 / 0, hx = dx < 1 / 0 ? dx * (Ix > 0 ? wx + 1 - gx : gx - wx) : 1 / 0, nx = Yx < 1 / 0 ? Yx * (cx > 0 ? Nx + 1 - Zx : Zx - Nx) : 1 / 0, ox = -1; kx <= Fx;) {
          var Lx = xx(ax, wx, Nx);
          if (Lx) return fx && (fx[0] = px + kx * Px, fx[1] = gx + kx * Ux, fx[2] = Zx + kx * bx), zx && (zx[0] = zx[1] = zx[2] = 0, 0 === ox && (zx[0] = -lx), 1 === ox && (zx[1] = -Ix), 2 === ox && (zx[2] = -cx)), Lx;
          qx < hx ? qx < nx ? (ax += lx, kx = qx, qx += vx, ox = 0) : (Nx += cx, kx = nx, nx += Yx, ox = 2) : hx < nx ? (wx += Ix, kx = hx, hx += dx, ox = 1) : (Nx += cx, kx = nx, nx += Yx, ox = 2)
        }
        return fx && (fx[0] = px + kx * Px, fx[1] = gx + kx * Ux, fx[2] = Zx + kx * bx), zx && (zx[0] = zx[1] = zx[2] = 0), 0
      }(xx, bx, Fx, fx, zx /= ax, kx /= ax, sx /= ax, Zx = "undefined" === typeof Zx ? 64 : +Zx, Px, Ux)
    }
  },
  43501: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    class Zx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.oR = !1, this.yR = !1, this.Pc = 30, this.WE = 0, this.JR = 100, this.cc = !1, this.fullscreen = !1, this.Iq = function(xx) {}, this.jR = function(xx, px, gx) {}, this.Xs = function() {}, this.wq = function() {}, this.Y1 = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(xx) {}, this._data = new Px(px),
          function(xx) {
            if ("loading" === document.readyState) {
              var px = () => {
                document.removeEventListener("readystatechange", px), xx()
              };
              document.addEventListener("readystatechange", px)
            } else setTimeout(xx, 0)
          }((() => {
            ! function(xx) {
              var px = xx._data,
                gx = px.nowObject.now();
              px.lastTickStarted = gx, px.lastFrameStarted = gx, px.lastRenderStarted = gx, px.frameCB = () => function(xx) {
                var px = xx._data;
                requestAnimationFrame(px.frameCB), Fx(xx);
                var gx = px.nowObject.now(),
                  Zx = gx - px.lastFrameStarted;
                if (px.lastFrameStarted = gx, xx.WE > 0) {
                  px.renderAccum += Zx;
                  var Px = 1e3 / xx.WE;
                  if (px.renderAccum < Px) return;
                  px.renderAccum -= Px, px.renderAccum > Px && (px.renderAccum = Px)
                }
                var Ux = gx - px.lastRenderStarted;
                px.lastRenderStarted = gx;
                var bx = 1e3 / xx.Pc,
                  fx = (gx - px.lastTickStarted) / bx;
                fx < 0 && (fx = 0);
                xx.jR(Ux, fx, bx), setTimeout(Fx, 0, xx, !0)
              }(xx), px.intervalCB = () => Fx(xx), requestAnimationFrame(px.frameCB), px.pollTime > 0 && (px.intervalID = setInterval(px.intervalCB, Math.max(px.pollTime, 1e3 / xx.Pc / 2)))
            }(this),
            function(xx, px) {
              if (!px) return;
              var gx = !1,
                Zx = !1,
                Px = xx => {
                  if (!!xx !== (gx = px === document.pointerLockElement))
                    if (xx) {
                      var Zx = px.requestPointerLock();
                      Zx && Zx.catch && Zx.catch((xx => {}))
                    } else document.exitPointerLock()
                },
                Ux = xx => {
                  !!xx !== (Zx = px === document.fullscreenElement) && (xx ? px.requestFullscreen ? px.requestFullscreen() : px.webkitRequestFullscreen && px.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (Zx => {
                gx = px === document.pointerLockElement, xx.Y1(gx)
              })), document.addEventListener("fullscreenchange", (gx => {
                Zx = px === document.fullscreenElement, xx.onFullscreenChanged(Zx)
              })), document.addEventListener("pointerlockerror", (Zx => {
                gx = px === document.pointerLockElement, xx.onPointerLockError(Zx)
              })), Object.defineProperty(xx, "cc", {
                get: () => gx,
                set: Px
              }), Object.defineProperty(xx, "fullscreen", {
                get: () => Zx,
                set: Ux
              }), px.addEventListener("click", (px => {
                xx.oR && Px(!0), xx.yR && Ux(!0)
              }));
              var bx = () => xx.wq();
              if (window.ResizeObserver) {
                new ResizeObserver(bx).observe(px)
              } else window.addEventListener("resize", bx)
            }(this, xx), this.Xs()
          }))
      }
    }

    function Px() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = xx, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Ux = 3,
      bx = 20;

    function Fx(xx) {
      for (var px = xx._data, gx = 1e3 / xx.Pc, Zx = px.nowObject.now() + bx, Px = 0; px.nowObject.now() >= px.lastTickStarted + gx && px.nowObject.now() < Zx && ++Px <= Ux;) xx.Iq(gx), px.lastTickStarted += gx;
      var Fx = 5 * (gx + 5),
        fx = px.nowObject.now();
      if (fx - px.lastTickStarted > Fx)
        for (; fx >= px.lastTickStarted + gx;) px.lastTickStarted += gx
    }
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
  42442: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      d: () => Ux,
      h: () => bx,
      i: () => Fx
    });
    var Zx = gx(40779);
    class Px {
      constructor(xx, px, gx) {
        this.gradient = xx, this.color1 = px, this.color2 = gx
      }
      getColorToRef(xx) {
        this.color2 ? Zx.c.LerpToRef(this.color1, this.color2, Math.random(), xx) : xx.iJ(this.color1)
      }
    }
    class Ux {
      constructor(xx, px) {
        this.gradient = xx, this.color = px
      }
    }
    class bx {
      constructor(xx, px, gx) {
        this.gradient = xx, this.factor1 = px, this.factor2 = gx
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Fx {
      static GetCurrentGradient(xx, px, gx) {
        if (px[0].gradient > xx) return void gx(px[0], px[0], 1);
        for (let Px = 0; Px < px.length - 1; Px++) {
          const Zx = px[Px],
            Ux = px[Px + 1];
          if (xx >= Zx.gradient && xx <= Ux.gradient) {
            return void gx(Zx, Ux, (xx - Zx.gradient) / (Ux.gradient - Zx.gradient))
          }
        }
        const Zx = px.length - 1;
        gx(px[Zx], px[Zx], 1)
      }
    }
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
  },
  42449: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(40666),
      Px = gx(40700),
      Ux = gx(42396);
    class bx {
      constructor() {
        this.direction1 = new Zx.o(0, 1, 0), this.direction2 = new Zx.o(0, 1, 0), this.minEmitBox = new Zx.o(-.5, -.5, -.5), this.maxEmitBox = new Zx.o(.5, .5, .5)
      }
      startDirectionFunction(xx, px, gx, Ux) {
        const bx = (0, Px.RandomRange)(this.direction1.x, this.direction2.x),
          Fx = (0, Px.RandomRange)(this.direction1.y, this.direction2.y),
          fx = (0, Px.RandomRange)(this.direction1.z, this.direction2.z);
        if (Ux) return px.x = bx, px.y = Fx, void(px.z = fx);
        Zx.o.TransformNormalFromFloatsToRef(bx, Fx, fx, xx, px)
      }
      startPositionFunction(xx, px, gx, Ux) {
        const bx = (0, Px.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Fx = (0, Px.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          fx = (0, Px.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Ux) return px.x = bx, px.y = Fx, void(px.z = fx);
        Zx.o.TransformCoordinatesFromFloatsToRef(bx, Fx, fx, xx, px)
      }
      clone() {
        const xx = new bx;
        return Ux.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2), xx.setVector3("minEmitBox", this.minEmitBox), xx.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3), xx.addUniform("minEmitBox", 3), xx.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.dbx(), xx.direction2 = this.direction2.dbx(), xx.minEmitBox = this.minEmitBox.dbx(), xx.maxEmitBox = this.maxEmitBox.dbx(), xx
      }
      parse(xx) {
        Zx.o.FromArrayToRef(xx.direction1, 0, this.direction1), Zx.o.FromArrayToRef(xx.direction2, 0, this.direction2), Zx.o.FromArrayToRef(xx.minEmitBox, 0, this.minEmitBox), Zx.o.FromArrayToRef(xx.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42392: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      f: () => bx
    });
    var Zx = gx(40666),
      Px = gx(40700),
      Ux = gx(42396);
    class bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = xx, this.height = px, this.radiusRange = gx, this.directionRandomizer = Px, this._tempVector = Zx.o.Zero()
      }
      startDirectionFunction(xx, px, gx, Ux, bx) {
        gx.position.subtractToRef(xx.getTranslation(), this._tempVector), this._tempVector.normalize(), Zx.o.TransformNormalToRef(this._tempVector, bx, this._tempVector);
        const Fx = (0, Px.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let fx = Math.atan2(this._tempVector.x, this._tempVector.z);
        fx += (0, Px.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Fx, this._tempVector.x = Math.sin(fx), this._tempVector.z = Math.cos(fx), this._tempVector.normalize(), Ux ? px.iJ(this._tempVector) : Zx.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, xx, px)
      }
      startPositionFunction(xx, px, gx, Ux) {
        const bx = (0, Px.RandomRange)(-this.height / 2, this.height / 2),
          Fx = (0, Px.RandomRange)(0, 2 * Math.PI),
          fx = (0, Px.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          zx = Math.sqrt(fx) * this.radius,
          kx = zx * Math.cos(Fx),
          sx = zx * Math.sin(Fx);
        Ux ? px.Egx(kx, bx, sx) : Zx.o.TransformCoordinatesFromFloatsToRef(kx, bx, sx, xx, px)
      }
      clone() {
        const xx = new bx(this.radius, this.directionRandomizer);
        return Ux.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.height = this.height, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.height = xx.height, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Fx extends bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Zx.o(0, 1, 0),
          Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Zx.o(0, 1, 0);
        super(xx, px, gx), this.direction1 = Px, this.direction2 = Ux
      }
      startDirectionFunction(xx, px, gx, Ux) {
        const bx = (0, Px.RandomRange)(this.direction1.x, this.direction2.x),
          Fx = (0, Px.RandomRange)(this.direction1.y, this.direction2.y),
          fx = (0, Px.RandomRange)(this.direction1.z, this.direction2.z);
        Ux ? px.Egx(bx, Fx, fx) : Zx.o.TransformNormalFromFloatsToRef(bx, Fx, fx, xx, px)
      }
      clone() {
        const xx = new Fx(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ux.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.dbx(), xx.direction2 = this.direction2.dbx(), xx
      }
      parse(xx) {
        super.parse(xx), Zx.o.FromArrayToRef(xx.direction1, 0, this.direction1), Zx.o.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
  },
  42526: (xx, px, gx) => {
    gx.d(px, {
      b: () => sx
    });
    const Zx = .5 * (Math.sqrt(3) - 1),
      Px = (3 - Math.sqrt(3)) / 6,
      Ux = 1 / 3,
      bx = 1 / 6,
      Fx = (Math.sqrt(5) - 1) / 4,
      fx = (5 - Math.sqrt(5)) / 20,
      zx = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      kx = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const sx = class {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const px = "function" == typeof xx ? xx : function(xx) {
          let px = 0,
            gx = 0,
            Zx = 0,
            Px = 1;
          const Ux = function() {
            let xx = 4022871197;
            return function(px) {
              px = px.toString();
              for (let gx = 0; gx < px.length; gx++) {
                xx += px.charCodeAt(gx);
                let Zx = .02519603282416938 * xx;
                xx = Zx >>> 0, Zx -= xx, Zx *= xx, xx = Zx >>> 0, Zx -= xx, xx += 4294967296 * Zx
              }
              return 2.3283064365386963e-10 * (xx >>> 0)
            }
          }();
          px = Ux(" "), gx = Ux(" "), Zx = Ux(" "), px -= Ux(xx), px < 0 && (px += 1);
          gx -= Ux(xx), gx < 0 && (gx += 1);
          Zx -= Ux(xx), Zx < 0 && (Zx += 1);
          return function() {
            const xx = 2091639 * px + 2.3283064365386963e-10 * Px;
            return px = gx, gx = Zx, Zx = xx - (Px = 0 | xx)
          }
        }(xx);
        this.p = function(xx) {
          const px = new Uint8Array(256);
          for (let gx = 0; gx < 256; gx++) px[gx] = gx;
          for (let gx = 0; gx < 255; gx++) {
            const Zx = gx + ~~(xx() * (256 - gx)),
              Px = px[gx];
            px[gx] = px[Zx], px[Zx] = Px
          }
          return px
        }(px), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let gx = 0; gx < 512; gx++) this.perm[gx] = this.p[255 & gx], this.permMod12[gx] = this.perm[gx] % 12
      }
      noise2D(xx, px) {
        const gx = this.permMod12,
          Ux = this.perm;
        let bx = 0,
          Fx = 0,
          fx = 0;
        const kx = (xx + px) * Zx,
          sx = Math.floor(xx + kx),
          ax = Math.floor(px + kx),
          wx = (sx + ax) * Px,
          Nx = xx - (sx - wx),
          lx = px - (ax - wx);
        let Ix, cx;
        Nx > lx ? (Ix = 1, cx = 0) : (Ix = 0, cx = 1);
        const vx = Nx - Ix + Px,
          dx = lx - cx + Px,
          Yx = Nx - 1 + 2 * Px,
          qx = lx - 1 + 2 * Px,
          hx = 255 & sx,
          nx = 255 & ax;
        let ox = .5 - Nx * Nx - lx * lx;
        if (ox >= 0) {
          const xx = 3 * gx[hx + Ux[nx]];
          ox *= ox, bx = ox * ox * (zx[xx] * Nx + zx[xx + 1] * lx)
        }
        let Lx = .5 - vx * vx - dx * dx;
        if (Lx >= 0) {
          const xx = 3 * gx[hx + Ix + Ux[nx + cx]];
          Lx *= Lx, Fx = Lx * Lx * (zx[xx] * vx + zx[xx + 1] * dx)
        }
        let Tx = .5 - Yx * Yx - qx * qx;
        if (Tx >= 0) {
          const xx = 3 * gx[hx + 1 + Ux[nx + 1]];
          Tx *= Tx, fx = Tx * Tx * (zx[xx] * Yx + zx[xx + 1] * qx)
        }
        return 70 * (bx + Fx + fx)
      }
      noise3D(xx, px, gx) {
        const Zx = this.permMod12,
          Px = this.perm;
        let Fx, fx, kx, sx;
        const ax = (xx + px + gx) * Ux,
          wx = Math.floor(xx + ax),
          Nx = Math.floor(px + ax),
          lx = Math.floor(gx + ax),
          Ix = (wx + Nx + lx) * bx,
          cx = xx - (wx - Ix),
          vx = px - (Nx - Ix),
          dx = gx - (lx - Ix);
        let Yx, qx, hx, nx, ox, Lx;
        cx >= vx ? vx >= dx ? (Yx = 1, qx = 0, hx = 0, nx = 1, ox = 1, Lx = 0) : cx >= dx ? (Yx = 1, qx = 0, hx = 0, nx = 1, ox = 0, Lx = 1) : (Yx = 0, qx = 0, hx = 1, nx = 1, ox = 0, Lx = 1) : vx < dx ? (Yx = 0, qx = 0, hx = 1, nx = 0, ox = 1, Lx = 1) : cx < dx ? (Yx = 0, qx = 1, hx = 0, nx = 0, ox = 1, Lx = 1) : (Yx = 0, qx = 1, hx = 0, nx = 1, ox = 1, Lx = 0);
        const Tx = cx - Yx + bx,
          Cx = vx - qx + bx,
          Hx = dx - hx + bx,
          Bx = cx - nx + 2 * bx,
          ex = vx - ox + 2 * bx,
          Xx = dx - Lx + 2 * bx,
          yx = cx - 1 + .5,
          Dx = vx - 1 + .5,
          Jx = dx - 1 + .5,
          Qx = 255 & wx,
          Kx = 255 & Nx,
          Wx = 255 & lx;
        let tx = .6 - cx * cx - vx * vx - dx * dx;
        if (tx < 0) Fx = 0;
        else {
          const xx = 3 * Zx[Qx + Px[Kx + Px[Wx]]];
          tx *= tx, Fx = tx * tx * (zx[xx] * cx + zx[xx + 1] * vx + zx[xx + 2] * dx)
        }
        let Ox = .6 - Tx * Tx - Cx * Cx - Hx * Hx;
        if (Ox < 0) fx = 0;
        else {
          const xx = 3 * Zx[Qx + Yx + Px[Kx + qx + Px[Wx + hx]]];
          Ox *= Ox, fx = Ox * Ox * (zx[xx] * Tx + zx[xx + 1] * Cx + zx[xx + 2] * Hx)
        }
        let Vx = .6 - Bx * Bx - ex * ex - Xx * Xx;
        if (Vx < 0) kx = 0;
        else {
          const xx = 3 * Zx[Qx + nx + Px[Kx + ox + Px[Wx + Lx]]];
          Vx *= Vx, kx = Vx * Vx * (zx[xx] * Bx + zx[xx + 1] * ex + zx[xx + 2] * Xx)
        }
        let Mx = .6 - yx * yx - Dx * Dx - Jx * Jx;
        if (Mx < 0) sx = 0;
        else {
          const xx = 3 * Zx[Qx + 1 + Px[Kx + 1 + Px[Wx + 1]]];
          Mx *= Mx, sx = Mx * Mx * (zx[xx] * yx + zx[xx + 1] * Dx + zx[xx + 2] * Jx)
        }
        return 32 * (Fx + fx + kx + sx)
      }
      noise4D(xx, px, gx, Zx) {
        const Px = this.perm;
        let Ux, bx, zx, sx, ax;
        const wx = (xx + px + gx + Zx) * Fx,
          Nx = Math.floor(xx + wx),
          lx = Math.floor(px + wx),
          Ix = Math.floor(gx + wx),
          cx = Math.floor(Zx + wx),
          vx = (Nx + lx + Ix + cx) * fx,
          dx = xx - (Nx - vx),
          Yx = px - (lx - vx),
          qx = gx - (Ix - vx),
          hx = Zx - (cx - vx);
        let nx = 0,
          ox = 0,
          Lx = 0,
          Tx = 0;
        dx > Yx ? nx++ : ox++, dx > qx ? nx++ : Lx++, dx > hx ? nx++ : Tx++, Yx > qx ? ox++ : Lx++, Yx > hx ? ox++ : Tx++, qx > hx ? Lx++ : Tx++;
        const Cx = nx >= 3 ? 1 : 0,
          Hx = ox >= 3 ? 1 : 0,
          Bx = Lx >= 3 ? 1 : 0,
          ex = Tx >= 3 ? 1 : 0,
          Xx = nx >= 2 ? 1 : 0,
          yx = ox >= 2 ? 1 : 0,
          Dx = Lx >= 2 ? 1 : 0,
          Jx = Tx >= 2 ? 1 : 0,
          Qx = nx >= 1 ? 1 : 0,
          Kx = ox >= 1 ? 1 : 0,
          Wx = Lx >= 1 ? 1 : 0,
          tx = Tx >= 1 ? 1 : 0,
          Ox = dx - Cx + fx,
          Vx = Yx - Hx + fx,
          Mx = qx - Bx + fx,
          Gx = hx - ex + fx,
          Sx = dx - Xx + 2 * fx,
          ux = Yx - yx + 2 * fx,
          ix = qx - Dx + 2 * fx,
          rx = hx - Jx + 2 * fx,
          mx = dx - Qx + 3 * fx,
          Ex = Yx - Kx + 3 * fx,
          jx = qx - Wx + 3 * fx,
          Rx = hx - tx + 3 * fx,
          Ax = dx - 1 + 4 * fx,
          xp = Yx - 1 + 4 * fx,
          pp = qx - 1 + 4 * fx,
          gp = hx - 1 + 4 * fx,
          Zp = 255 & Nx,
          Pp = 255 & lx,
          Up = 255 & Ix,
          bp = 255 & cx;
        let Fp = .6 - dx * dx - Yx * Yx - qx * qx - hx * hx;
        if (Fp < 0) Ux = 0;
        else {
          const xx = Px[Zp + Px[Pp + Px[Up + Px[bp]]]] % 32 * 4;
          Fp *= Fp, Ux = Fp * Fp * (kx[xx] * dx + kx[xx + 1] * Yx + kx[xx + 2] * qx + kx[xx + 3] * hx)
        }
        let fp = .6 - Ox * Ox - Vx * Vx - Mx * Mx - Gx * Gx;
        if (fp < 0) bx = 0;
        else {
          const xx = Px[Zp + Cx + Px[Pp + Hx + Px[Up + Bx + Px[bp + ex]]]] % 32 * 4;
          fp *= fp, bx = fp * fp * (kx[xx] * Ox + kx[xx + 1] * Vx + kx[xx + 2] * Mx + kx[xx + 3] * Gx)
        }
        let zp = .6 - Sx * Sx - ux * ux - ix * ix - rx * rx;
        if (zp < 0) zx = 0;
        else {
          const xx = Px[Zp + Xx + Px[Pp + yx + Px[Up + Dx + Px[bp + Jx]]]] % 32 * 4;
          zp *= zp, zx = zp * zp * (kx[xx] * Sx + kx[xx + 1] * ux + kx[xx + 2] * ix + kx[xx + 3] * rx)
        }
        let kp = .6 - mx * mx - Ex * Ex - jx * jx - Rx * Rx;
        if (kp < 0) sx = 0;
        else {
          const xx = Px[Zp + Qx + Px[Pp + Kx + Px[Up + Wx + Px[bp + tx]]]] % 32 * 4;
          kp *= kp, sx = kp * kp * (kx[xx] * mx + kx[xx + 1] * Ex + kx[xx + 2] * jx + kx[xx + 3] * Rx)
        }
        let sp = .6 - Ax * Ax - xp * xp - pp * pp - gp * gp;
        if (sp < 0) ax = 0;
        else {
          const xx = Px[Zp + 1 + Px[Pp + 1 + Px[Up + 1 + Px[bp + 1]]]] % 32 * 4;
          sp *= sp, ax = sp * sp * (kx[xx] * Ax + kx[xx + 1] * xp + kx[xx + 2] * pp + kx[xx + 3] * gp)
        }
        return 27 * (Ux + bx + zx + sx + ax)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);