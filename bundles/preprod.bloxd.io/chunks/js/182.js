export const id = 182;
export const ids = [182];
export const modules = {
  10106: (bb, Lb) => {
    var Qb = "trophy",
      Yb = [127942],
      Vb = "f091",
      Hb = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    Lb.c = {
      prefix: "fas",
      iconName: Qb,
      icon: [512, 512, Yb, Vb, Hb]
    }, Lb.d = Lb.c
  },
  43475: (bb, Lb, Qb) => {
    bb.exports = Vb;
    var Yb = Qb(453);

    function Vb(bb, Lb) {
      if (!(this instanceof Vb)) return new Vb(bb, Lb);
      var Qb = Yb.create();
      Yb.add(Qb, bb, Lb), this.base = Yb.min(Yb.create(), bb, Qb), this.vec = Yb.clone(Lb), this.max = Yb.max(Yb.create(), bb, Qb), this.mag = Yb.length(this.vec)
    }
    var Hb = Vb.prototype;
    Hb.width = function() {
      return this.vec[0]
    }, Hb.height = function() {
      return this.vec[1]
    }, Hb.depth = function() {
      return this.vec[2]
    }, Hb.x0 = function() {
      return this.base[0]
    }, Hb.y0 = function() {
      return this.base[1]
    }, Hb.z0 = function() {
      return this.base[2]
    }, Hb.x1 = function() {
      return this.max[0]
    }, Hb.y1 = function() {
      return this.max[1]
    }, Hb.z1 = function() {
      return this.max[2]
    }, Hb.translate = function(bb) {
      return Yb.add(this.max, this.max, bb), Yb.add(this.base, this.base, bb), this
    }, Hb.setPosition = function(bb) {
      return Yb.add(this.max, bb, this.vec), Yb.copy(this.base, bb), this
    }, Hb.expand = function(bb) {
      var Lb = Yb.create(),
        Qb = Yb.create();
      return Yb.max(Lb, bb.max, this.max), Yb.min(Qb, bb.base, this.base), Yb.subtract(Lb, Lb, Qb), new Vb(Qb, Lb)
    }, Hb.intersects = function(bb) {
      return !(bb.base[0] > this.max[0]) && (!(bb.base[1] > this.max[1]) && (!(bb.base[2] > this.max[2]) && (!(bb.max[0] < this.base[0]) && (!(bb.max[1] < this.base[1]) && !(bb.max[2] < this.base[2])))))
    }, Hb.touches = function(bb) {
      var Lb = this.union(bb);
      return null !== Lb && (0 == Lb.width() || 0 == Lb.height() || 0 == Lb.depth())
    }, Hb.union = function(bb) {
      if (!this.intersects(bb)) return null;
      var Lb = Math.max(bb.base[0], this.base[0]),
        Qb = Math.max(bb.base[1], this.base[1]),
        Yb = Math.max(bb.base[2], this.base[2]);
      return new Vb([Lb, Qb, Yb], [Math.min(bb.max[0], this.max[0]) - Lb, Math.min(bb.max[1], this.max[1]) - Qb, Math.min(bb.max[2], this.max[2]) - Yb])
    }
  },
  43469: bb => {
    bb.exports = function(bb, Lb, Qb, Yb, Vb, Hb) {
      var Sb = +Lb[0],
        rb = +Lb[1],
        fb = +Lb[2],
        mb = +Qb[0],
        Ab = +Qb[1],
        Fb = +Qb[2],
        wb = Math.sqrt(mb * mb + Ab * Ab + Fb * Fb);
      if (0 === wb) throw new Error("Can't raycast along a zero vector");
      return function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
        for (var Ab = 0, Fb = Math.floor, wb = 0 | Fb(Lb), Xb = 0 | Fb(Qb), Gb = 0 | Fb(Yb), Tb = Vb > 0 ? 1 : -1, kb = Hb > 0 ? 1 : -1, ib = Sb > 0 ? 1 : -1, ab = Math.abs(1 / Vb), lb = Math.abs(1 / Hb), Nb = Math.abs(1 / Sb), sb = ab < 1 / 0 ? ab * (Tb > 0 ? wb + 1 - Lb : Lb - wb) : 1 / 0, xb = lb < 1 / 0 ? lb * (kb > 0 ? Xb + 1 - Qb : Qb - Xb) : 1 / 0, zb = Nb < 1 / 0 ? Nb * (ib > 0 ? Gb + 1 - Yb : Yb - Gb) : 1 / 0, Pb = -1; Ab <= rb;) {
          var gb = bb(wb, Xb, Gb);
          if (gb) return fb && (fb[0] = Lb + Ab * Vb, fb[1] = Qb + Ab * Hb, fb[2] = Yb + Ab * Sb), mb && (mb[0] = mb[1] = mb[2] = 0, 0 === Pb && (mb[0] = -Tb), 1 === Pb && (mb[1] = -kb), 2 === Pb && (mb[2] = -ib)), gb;
          sb < xb ? sb < zb ? (wb += Tb, Ab = sb, sb += ab, Pb = 0) : (Gb += ib, Ab = zb, zb += Nb, Pb = 2) : xb < zb ? (Xb += kb, Ab = xb, xb += lb, Pb = 1) : (Gb += ib, Ab = zb, zb += Nb, Pb = 2)
        }
        return fb && (fb[0] = Lb + Ab * Vb, fb[1] = Qb + Ab * Hb, fb[2] = Yb + Ab * Sb), mb && (mb[0] = mb[1] = mb[2] = 0), 0
      }(bb, Sb, rb, fb, mb /= wb, Ab /= wb, Fb /= wb, Yb = "undefined" === typeof Yb ? 64 : +Yb, Vb, Hb)
    }
  },
  43457: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.Sbb = !1, this.rbb = !1, this.Uk = 30, this.W8 = 0, this.fbb = 100, this.fi = !1, this.fullscreen = !1, this.PJ = function(bb) {}, this.Abb = function(bb, Lb, Qb) {}, this.jF = function() {}, this.xJ = function() {}, this.Fbb = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(bb) {}, this._data = new Vb(Lb),
          function(bb) {
            if ("loading" === document.readyState) {
              var Lb = () => {
                document.removeEventListener("readystatechange", Lb), bb()
              };
              document.addEventListener("readystatechange", Lb)
            } else setTimeout(bb, 0)
          }((() => {
            ! function(bb) {
              var Lb = bb._data,
                Qb = Lb.nowObject.now();
              Lb.lastTickStarted = Qb, Lb.lastFrameStarted = Qb, Lb.lastRenderStarted = Qb, Lb.frameCB = () => function(bb) {
                var Lb = bb._data;
                requestAnimationFrame(Lb.frameCB), rb(bb);
                var Qb = Lb.nowObject.now(),
                  Yb = Qb - Lb.lastFrameStarted;
                if (Lb.lastFrameStarted = Qb, bb.W8 > 0) {
                  Lb.renderAccum += Yb;
                  var Vb = 1e3 / bb.W8;
                  if (Lb.renderAccum < Vb) return;
                  Lb.renderAccum -= Vb, Lb.renderAccum > Vb && (Lb.renderAccum = Vb)
                }
                var Hb = Qb - Lb.lastRenderStarted;
                Lb.lastRenderStarted = Qb;
                var Sb = 1e3 / bb.Uk,
                  fb = (Qb - Lb.lastTickStarted) / Sb;
                fb < 0 && (fb = 0);
                bb.Abb(Hb, fb, Sb), setTimeout(rb, 0, bb, !0)
              }(bb), Lb.intervalCB = () => rb(bb), requestAnimationFrame(Lb.frameCB), Lb.pollTime > 0 && (Lb.intervalID = setInterval(Lb.intervalCB, Math.max(Lb.pollTime, 1e3 / bb.Uk / 2)))
            }(this),
            function(bb, Lb) {
              if (!Lb) return;
              var Qb = !1,
                Yb = !1,
                Vb = bb => {
                  if (!!bb !== (Qb = Lb === document.pointerLockElement))
                    if (bb) {
                      var Yb = Lb.requestPointerLock();
                      Yb && Yb.catch && Yb.catch((bb => {}))
                    } else document.exitPointerLock()
                },
                Hb = bb => {
                  !!bb !== (Yb = Lb === document.fullscreenElement) && (bb ? Lb.requestFullscreen ? Lb.requestFullscreen() : Lb.webkitRequestFullscreen && Lb.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (Yb => {
                Qb = Lb === document.pointerLockElement, bb.Fbb(Qb)
              })), document.addEventListener("fullscreenchange", (Qb => {
                Yb = Lb === document.fullscreenElement, bb.onFullscreenChanged(Yb)
              })), document.addEventListener("pointerlockerror", (Yb => {
                Qb = Lb === document.pointerLockElement, bb.onPointerLockError(Yb)
              })), Object.defineProperty(bb, "fi", {
                get: () => Qb,
                set: Vb
              }), Object.defineProperty(bb, "fullscreen", {
                get: () => Yb,
                set: Hb
              }), Lb.addEventListener("click", (Lb => {
                bb.Sbb && Vb(!0), bb.rbb && Hb(!0)
              }));
              var Sb = () => bb.xJ();
              if (window.ResizeObserver) {
                new ResizeObserver(Sb).observe(Lb)
              } else window.addEventListener("resize", Sb)
            }(this, bb), this.jF()
          }))
      }
    }

    function Vb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = bb, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Hb = 3,
      Sb = 20;

    function rb(bb) {
      for (var Lb = bb._data, Qb = 1e3 / bb.Uk, Yb = Lb.nowObject.now() + Sb, Vb = 0; Lb.nowObject.now() >= Lb.lastTickStarted + Qb && Lb.nowObject.now() < Yb && ++Vb <= Hb;) bb.PJ(Qb), Lb.lastTickStarted += Qb;
      var rb = 5 * (Qb + 5),
        fb = Lb.nowObject.now();
      if (fb - Lb.lastTickStarted > rb)
        for (; fb >= Lb.lastTickStarted + Qb;) Lb.lastTickStarted += Qb
    }
  },
  42357: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(42366);
    const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
      ...bb
    } : null : bb.clone(Lb) : null;
    class Hb {
      static DeepCopy(bb, Lb, Qb, Hb) {
        let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const rb = function(bb) {
          const Lb = [];
          do {
            const Qb = Object.getOwnPropertyNames(bb);
            for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
          } while (bb = Object.getPrototypeOf(bb));
          return Lb
        }(bb);
        for (const mb of rb) {
          if ("_" === mb[0] && (!Hb || -1 === Hb.indexOf(mb))) continue;
          if (mb.endsWith("Observable")) continue;
          if (Qb && -1 !== Qb.indexOf(mb)) continue;
          const rb = bb[mb],
            Ab = typeof rb;
          if ("function" !== Ab) try {
            if ("object" === Ab)
              if (rb instanceof Uint8Array) Lb[mb] = Uint8Array.from(rb);
              else if (rb instanceof Array) {
              if (Lb[mb] = [], rb.length > 0)
                if ("object" == typeof rb[0])
                  for (let bb = 0; bb < rb.length; bb++) {
                    const Qb = Vb(rb[bb], Lb, Sb); - 1 === Lb[mb].indexOf(Qb) && Lb[mb].push(Qb)
                  } else Lb[mb] = rb.slice(0)
            } else Lb[mb] = Vb(rb, Lb, Sb);
            else Lb[mb] = rb
          } catch (fb) {
            Yb.d.Warn(fb.message)
          }
        }
      }
    }
  },
  42390: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      d: () => Hb,
      f: () => Sb,
      j: () => rb
    });
    var Yb = Qb(40749);
    class Vb {
      constructor(bb, Lb, Qb) {
        this.gradient = bb, this.color1 = Lb, this.color2 = Qb
      }
      getColorToRef(bb) {
        this.color2 ? Yb.e.LerpToRef(this.color1, this.color2, Math.random(), bb) : bb.qD(this.color1)
      }
    }
    class Hb {
      constructor(bb, Lb) {
        this.gradient = bb, this.color = Lb
      }
    }
    class Sb {
      constructor(bb, Lb, Qb) {
        this.gradient = bb, this.factor1 = Lb, this.factor2 = Qb
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class rb {
      static GetCurrentGradient(bb, Lb, Qb) {
        if (Lb[0].gradient > bb) return void Qb(Lb[0], Lb[0], 1);
        for (let Vb = 0; Vb < Lb.length - 1; Vb++) {
          const Yb = Lb[Vb],
            Hb = Lb[Vb + 1];
          if (bb >= Yb.gradient && bb <= Hb.gradient) {
            return void Qb(Yb, Hb, (bb - Yb.gradient) / (Hb.gradient - Yb.gradient))
          }
        }
        const Yb = Lb.length - 1;
        Qb(Lb[Yb], Lb[Yb], 1)
      }
    }
  },
  42366: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      static _CheckLimit(bb, Lb) {
        let Qb = Yb._LogLimitOutputs[bb];
        return Qb ? Qb.current++ : (Qb = {
          limit: Lb,
          current: 1
        }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
      }
      static _GenerateLimitMessage(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qb = Yb._LogLimitOutputs[bb];
        if (!Qb || !Yb.MessageLimitReached) return;
        const Vb = this._Levels[Lb];
        Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
      }
      static _AddLogEntry(bb) {
        Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
      }
      static _FormatMessage(bb) {
        const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
          Qb = new Date;
        return "[" + Lb(Qb.getHours()) + ":" + Lb(Qb.getMinutes()) + ":" + Lb(Qb.getSeconds()) + "]: " + bb
      }
      static _LogDisabled(bb, Lb) {}
      static _LogEnabled() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Vb = Array.isArray(Lb) ? Lb[0] : Lb;
        if (void 0 !== Qb && !Yb._CheckLimit(Vb, Qb)) return;
        const Hb = Yb._FormatMessage(Vb),
          Sb = this._Levels[bb],
          rb = Array.isArray(Lb) ? Lb.slice(1) : [];
        Sb.logFunc && Sb.logFunc("BJS - " + Hb, ...rb);
        const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
        Yb._AddLogEntry(fb), Yb._GenerateLimitMessage(Vb, bb)
      }
      static get LogCache() {
        return Yb._LogCache
      }
      static ClearLogCache() {
        Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb.errorsCount = 0
      }
      static set LogLevels(bb) {
        Yb.Log = Yb._LogDisabled, Yb.Warn = Yb._LogDisabled, Yb.Error = Yb._LogDisabled;
        const Lb = [Yb.MessageLogLevel, Yb.WarningLogLevel, Yb.ErrorLogLevel];
        for (const Qb of Lb)
          if ((bb & Qb) === Qb) {
            const bb = this._Levels[Qb];
            Yb[bb.name] = Yb._LogEnabled.bind(Yb, Qb)
          }
      }
    }
    Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels = [{}, {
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
    }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
  },
  42392: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(40628),
      Vb = Qb(40659),
      Hb = Qb(42357);
    class Sb {
      constructor() {
        this.direction1 = new Yb.l(0, 1, 0), this.direction2 = new Yb.l(0, 1, 0), this.minEmitBox = new Yb.l(-.5, -.5, -.5), this.maxEmitBox = new Yb.l(.5, .5, .5)
      }
      startDirectionFunction(bb, Lb, Qb, Hb) {
        const Sb = (0, Vb.RandomRange)(this.direction1.x, this.direction2.x),
          rb = (0, Vb.RandomRange)(this.direction1.y, this.direction2.y),
          fb = (0, Vb.RandomRange)(this.direction1.z, this.direction2.z);
        if (Hb) return Lb.x = Sb, Lb.y = rb, void(Lb.z = fb);
        Yb.l.TransformNormalFromFloatsToRef(Sb, rb, fb, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Hb) {
        const Sb = (0, Vb.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          rb = (0, Vb.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          fb = (0, Vb.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Hb) return Lb.x = Sb, Lb.y = rb, void(Lb.z = fb);
        Yb.l.TransformCoordinatesFromFloatsToRef(Sb, rb, fb, bb, Lb)
      }
      clone() {
        const bb = new Sb;
        return Hb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setVector3("direction1", this.direction1), bb.setVector3("direction2", this.direction2), bb.setVector3("minEmitBox", this.minEmitBox), bb.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(bb) {
        bb.addUniform("direction1", 3), bb.addUniform("direction2", 3), bb.addUniform("minEmitBox", 3), bb.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.direction1 = this.direction1.hrb(), bb.direction2 = this.direction2.hrb(), bb.minEmitBox = this.minEmitBox.hrb(), bb.maxEmitBox = this.maxEmitBox.hrb(), bb
      }
      parse(bb) {
        Yb.l.FromArrayToRef(bb.direction1, 0, this.direction1), Yb.l.FromArrayToRef(bb.direction2, 0, this.direction2), Yb.l.FromArrayToRef(bb.minEmitBox, 0, this.minEmitBox), Yb.l.FromArrayToRef(bb.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42354: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      h: () => Sb
    });
    var Yb = Qb(40628),
      Vb = Qb(40659),
      Hb = Qb(42357);
    class Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = bb, this.height = Lb, this.radiusRange = Qb, this.directionRandomizer = Vb, this._tempVector = Yb.l.Zero()
      }
      startDirectionFunction(bb, Lb, Qb, Hb, Sb) {
        Qb.position.subtractToRef(bb.getTranslation(), this._tempVector), this._tempVector.normalize(), Yb.l.TransformNormalToRef(this._tempVector, Sb, this._tempVector);
        const rb = (0, Vb.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let fb = Math.atan2(this._tempVector.x, this._tempVector.z);
        fb += (0, Vb.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = rb, this._tempVector.x = Math.sin(fb), this._tempVector.z = Math.cos(fb), this._tempVector.normalize(), Hb ? Lb.qD(this._tempVector) : Yb.l.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, bb, Lb)
      }
      startPositionFunction(bb, Lb, Qb, Hb) {
        const Sb = (0, Vb.RandomRange)(-this.height / 2, this.height / 2),
          rb = (0, Vb.RandomRange)(0, 2 * Math.PI),
          fb = (0, Vb.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          mb = Math.sqrt(fb) * this.radius,
          Ab = mb * Math.cos(rb),
          Fb = mb * Math.sin(rb);
        Hb ? Lb.vYb(Ab, Sb, Fb) : Yb.l.TransformCoordinatesFromFloatsToRef(Ab, Sb, Fb, bb, Lb)
      }
      clone() {
        const bb = new Sb(this.radius, this.directionRandomizer);
        return Hb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setFloat("radius", this.radius), bb.setFloat("height", this.height), bb.setFloat("radiusRange", this.radiusRange), bb.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(bb) {
        bb.addUniform("radius", 1), bb.addUniform("height", 1), bb.addUniform("radiusRange", 1), bb.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const bb = {};
        return bb.type = this.getClassName(), bb.radius = this.radius, bb.height = this.height, bb.radiusRange = this.radiusRange, bb.directionRandomizer = this.directionRandomizer, bb
      }
      parse(bb) {
        this.radius = bb.radius, this.height = bb.height, this.radiusRange = bb.radiusRange, this.directionRandomizer = bb.directionRandomizer
      }
    }
    class rb extends Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Yb.l(0, 1, 0),
          Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Yb.l(0, 1, 0);
        super(bb, Lb, Qb), this.direction1 = Vb, this.direction2 = Hb
      }
      startDirectionFunction(bb, Lb, Qb, Hb) {
        const Sb = (0, Vb.RandomRange)(this.direction1.x, this.direction2.x),
          rb = (0, Vb.RandomRange)(this.direction1.y, this.direction2.y),
          fb = (0, Vb.RandomRange)(this.direction1.z, this.direction2.z);
        Hb ? Lb.vYb(Sb, rb, fb) : Yb.l.TransformNormalFromFloatsToRef(Sb, rb, fb, bb, Lb)
      }
      clone() {
        const bb = new rb(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Hb.d.DeepCopy(this, bb), bb
      }
      applyToShader(bb) {
        bb.setFloat("radius", this.radius), bb.setFloat("height", this.height), bb.setFloat("radiusRange", this.radiusRange), bb.setVector3("direction1", this.direction1), bb.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(bb) {
        bb.addUniform("radius", 1), bb.addUniform("height", 1), bb.addUniform("radiusRange", 1), bb.addUniform("direction1", 3), bb.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const bb = super.serialize();
        return bb.direction1 = this.direction1.hrb(), bb.direction2 = this.direction2.hrb(), bb
      }
      parse(bb) {
        super.parse(bb), Yb.l.FromArrayToRef(bb.direction1, 0, this.direction1), Yb.l.FromArrayToRef(bb.direction2, 0, this.direction2)
      }
    }
  },
  42472: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb
    });
    const Yb = .5 * (Math.sqrt(3) - 1),
      Vb = (3 - Math.sqrt(3)) / 6,
      Hb = 1 / 3,
      Sb = 1 / 6,
      rb = (Math.sqrt(5) - 1) / 4,
      fb = (5 - Math.sqrt(5)) / 20,
      mb = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      Ab = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Fb = class {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const Lb = "function" == typeof bb ? bb : function(bb) {
          let Lb = 0,
            Qb = 0,
            Yb = 0,
            Vb = 1;
          const Hb = function() {
            let bb = 4022871197;
            return function(Lb) {
              Lb = Lb.toString();
              for (let Qb = 0; Qb < Lb.length; Qb++) {
                bb += Lb.charCodeAt(Qb);
                let Yb = .02519603282416938 * bb;
                bb = Yb >>> 0, Yb -= bb, Yb *= bb, bb = Yb >>> 0, Yb -= bb, bb += 4294967296 * Yb
              }
              return 2.3283064365386963e-10 * (bb >>> 0)
            }
          }();
          Lb = Hb(" "), Qb = Hb(" "), Yb = Hb(" "), Lb -= Hb(bb), Lb < 0 && (Lb += 1);
          Qb -= Hb(bb), Qb < 0 && (Qb += 1);
          Yb -= Hb(bb), Yb < 0 && (Yb += 1);
          return function() {
            const bb = 2091639 * Lb + 2.3283064365386963e-10 * Vb;
            return Lb = Qb, Qb = Yb, Yb = bb - (Vb = 0 | bb)
          }
        }(bb);
        this.p = function(bb) {
          const Lb = new Uint8Array(256);
          for (let Qb = 0; Qb < 256; Qb++) Lb[Qb] = Qb;
          for (let Qb = 0; Qb < 255; Qb++) {
            const Yb = Qb + ~~(bb() * (256 - Qb)),
              Vb = Lb[Qb];
            Lb[Qb] = Lb[Yb], Lb[Yb] = Vb
          }
          return Lb
        }(Lb), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let Qb = 0; Qb < 512; Qb++) this.perm[Qb] = this.p[255 & Qb], this.permMod12[Qb] = this.perm[Qb] % 12
      }
      noise2D(bb, Lb) {
        const Qb = this.permMod12,
          Hb = this.perm;
        let Sb = 0,
          rb = 0,
          fb = 0;
        const Ab = (bb + Lb) * Yb,
          Fb = Math.floor(bb + Ab),
          wb = Math.floor(Lb + Ab),
          Xb = (Fb + wb) * Vb,
          Gb = bb - (Fb - Xb),
          Tb = Lb - (wb - Xb);
        let kb, ib;
        Gb > Tb ? (kb = 1, ib = 0) : (kb = 0, ib = 1);
        const ab = Gb - kb + Vb,
          lb = Tb - ib + Vb,
          Nb = Gb - 1 + 2 * Vb,
          sb = Tb - 1 + 2 * Vb,
          xb = 255 & Fb,
          zb = 255 & wb;
        let Pb = .5 - Gb * Gb - Tb * Tb;
        if (Pb >= 0) {
          const bb = 3 * Qb[xb + Hb[zb]];
          Pb *= Pb, Sb = Pb * Pb * (mb[bb] * Gb + mb[bb + 1] * Tb)
        }
        let gb = .5 - ab * ab - lb * lb;
        if (gb >= 0) {
          const bb = 3 * Qb[xb + kb + Hb[zb + ib]];
          gb *= gb, rb = gb * gb * (mb[bb] * ab + mb[bb + 1] * lb)
        }
        let Jb = .5 - Nb * Nb - sb * sb;
        if (Jb >= 0) {
          const bb = 3 * Qb[xb + 1 + Hb[zb + 1]];
          Jb *= Jb, fb = Jb * Jb * (mb[bb] * Nb + mb[bb + 1] * sb)
        }
        return 70 * (Sb + rb + fb)
      }
      noise3D(bb, Lb, Qb) {
        const Yb = this.permMod12,
          Vb = this.perm;
        let rb, fb, Ab, Fb;
        const wb = (bb + Lb + Qb) * Hb,
          Xb = Math.floor(bb + wb),
          Gb = Math.floor(Lb + wb),
          Tb = Math.floor(Qb + wb),
          kb = (Xb + Gb + Tb) * Sb,
          ib = bb - (Xb - kb),
          ab = Lb - (Gb - kb),
          lb = Qb - (Tb - kb);
        let Nb, sb, xb, zb, Pb, gb;
        ib >= ab ? ab >= lb ? (Nb = 1, sb = 0, xb = 0, zb = 1, Pb = 1, gb = 0) : ib >= lb ? (Nb = 1, sb = 0, xb = 0, zb = 1, Pb = 0, gb = 1) : (Nb = 0, sb = 0, xb = 1, zb = 1, Pb = 0, gb = 1) : ab < lb ? (Nb = 0, sb = 0, xb = 1, zb = 0, Pb = 1, gb = 1) : ib < lb ? (Nb = 0, sb = 1, xb = 0, zb = 0, Pb = 1, gb = 1) : (Nb = 0, sb = 1, xb = 0, zb = 1, Pb = 1, gb = 0);
        const Jb = ib - Nb + Sb,
          eb = ab - sb + Sb,
          Kb = lb - xb + Sb,
          pb = ib - zb + 2 * Sb,
          Mb = ab - Pb + 2 * Sb,
          ob = lb - gb + 2 * Sb,
          jb = ib - 1 + .5,
          Ib = ab - 1 + .5,
          Eb = lb - 1 + .5,
          Ob = 255 & Xb,
          Bb = 255 & Gb,
          hb = 255 & Tb;
        let tb = .6 - ib * ib - ab * ab - lb * lb;
        if (tb < 0) rb = 0;
        else {
          const bb = 3 * Yb[Ob + Vb[Bb + Vb[hb]]];
          tb *= tb, rb = tb * tb * (mb[bb] * ib + mb[bb + 1] * ab + mb[bb + 2] * lb)
        }
        let Cb = .6 - Jb * Jb - eb * eb - Kb * Kb;
        if (Cb < 0) fb = 0;
        else {
          const bb = 3 * Yb[Ob + Nb + Vb[Bb + sb + Vb[hb + xb]]];
          Cb *= Cb, fb = Cb * Cb * (mb[bb] * Jb + mb[bb + 1] * eb + mb[bb + 2] * Kb)
        }
        let qb = .6 - pb * pb - Mb * Mb - ob * ob;
        if (qb < 0) Ab = 0;
        else {
          const bb = 3 * Yb[Ob + zb + Vb[Bb + Pb + Vb[hb + gb]]];
          qb *= qb, Ab = qb * qb * (mb[bb] * pb + mb[bb + 1] * Mb + mb[bb + 2] * ob)
        }
        let ub = .6 - jb * jb - Ib * Ib - Eb * Eb;
        if (ub < 0) Fb = 0;
        else {
          const bb = 3 * Yb[Ob + 1 + Vb[Bb + 1 + Vb[hb + 1]]];
          ub *= ub, Fb = ub * ub * (mb[bb] * jb + mb[bb + 1] * Ib + mb[bb + 2] * Eb)
        }
        return 32 * (rb + fb + Ab + Fb)
      }
      noise4D(bb, Lb, Qb, Yb) {
        const Vb = this.perm;
        let Hb, Sb, mb, Fb, wb;
        const Xb = (bb + Lb + Qb + Yb) * rb,
          Gb = Math.floor(bb + Xb),
          Tb = Math.floor(Lb + Xb),
          kb = Math.floor(Qb + Xb),
          ib = Math.floor(Yb + Xb),
          ab = (Gb + Tb + kb + ib) * fb,
          lb = bb - (Gb - ab),
          Nb = Lb - (Tb - ab),
          sb = Qb - (kb - ab),
          xb = Yb - (ib - ab);
        let zb = 0,
          Pb = 0,
          gb = 0,
          Jb = 0;
        lb > Nb ? zb++ : Pb++, lb > sb ? zb++ : gb++, lb > xb ? zb++ : Jb++, Nb > sb ? Pb++ : gb++, Nb > xb ? Pb++ : Jb++, sb > xb ? gb++ : Jb++;
        const eb = zb >= 3 ? 1 : 0,
          Kb = Pb >= 3 ? 1 : 0,
          pb = gb >= 3 ? 1 : 0,
          Mb = Jb >= 3 ? 1 : 0,
          ob = zb >= 2 ? 1 : 0,
          jb = Pb >= 2 ? 1 : 0,
          Ib = gb >= 2 ? 1 : 0,
          Eb = Jb >= 2 ? 1 : 0,
          Ob = zb >= 1 ? 1 : 0,
          Bb = Pb >= 1 ? 1 : 0,
          hb = gb >= 1 ? 1 : 0,
          tb = Jb >= 1 ? 1 : 0,
          Cb = lb - eb + fb,
          qb = Nb - Kb + fb,
          ub = sb - pb + fb,
          cb = xb - Mb + fb,
          yb = lb - ob + 2 * fb,
          Wb = Nb - jb + 2 * fb,
          Db = sb - Ib + 2 * fb,
          Ub = xb - Eb + 2 * fb,
          Zb = lb - Ob + 3 * fb,
          nb = Nb - Bb + 3 * fb,
          vb = sb - hb + 3 * fb,
          Rb = xb - tb + 3 * fb,
          db = lb - 1 + 4 * fb,
          bL = Nb - 1 + 4 * fb,
          LL = sb - 1 + 4 * fb,
          QL = xb - 1 + 4 * fb,
          YL = 255 & Gb,
          VL = 255 & Tb,
          HL = 255 & kb,
          SL = 255 & ib;
        let rL = .6 - lb * lb - Nb * Nb - sb * sb - xb * xb;
        if (rL < 0) Hb = 0;
        else {
          const bb = Vb[YL + Vb[VL + Vb[HL + Vb[SL]]]] % 32 * 4;
          rL *= rL, Hb = rL * rL * (Ab[bb] * lb + Ab[bb + 1] * Nb + Ab[bb + 2] * sb + Ab[bb + 3] * xb)
        }
        let fL = .6 - Cb * Cb - qb * qb - ub * ub - cb * cb;
        if (fL < 0) Sb = 0;
        else {
          const bb = Vb[YL + eb + Vb[VL + Kb + Vb[HL + pb + Vb[SL + Mb]]]] % 32 * 4;
          fL *= fL, Sb = fL * fL * (Ab[bb] * Cb + Ab[bb + 1] * qb + Ab[bb + 2] * ub + Ab[bb + 3] * cb)
        }
        let mL = .6 - yb * yb - Wb * Wb - Db * Db - Ub * Ub;
        if (mL < 0) mb = 0;
        else {
          const bb = Vb[YL + ob + Vb[VL + jb + Vb[HL + Ib + Vb[SL + Eb]]]] % 32 * 4;
          mL *= mL, mb = mL * mL * (Ab[bb] * yb + Ab[bb + 1] * Wb + Ab[bb + 2] * Db + Ab[bb + 3] * Ub)
        }
        let AL = .6 - Zb * Zb - nb * nb - vb * vb - Rb * Rb;
        if (AL < 0) Fb = 0;
        else {
          const bb = Vb[YL + Ob + Vb[VL + Bb + Vb[HL + hb + Vb[SL + tb]]]] % 32 * 4;
          AL *= AL, Fb = AL * AL * (Ab[bb] * Zb + Ab[bb + 1] * nb + Ab[bb + 2] * vb + Ab[bb + 3] * Rb)
        }
        let FL = .6 - db * db - bL * bL - LL * LL - QL * QL;
        if (FL < 0) wb = 0;
        else {
          const bb = Vb[YL + 1 + Vb[VL + 1 + Vb[HL + 1 + Vb[SL + 1]]]] % 32 * 4;
          FL *= FL, wb = FL * FL * (Ab[bb] * db + Ab[bb + 1] * bL + Ab[bb + 2] * LL + Ab[bb + 3] * QL)
        }
        return 27 * (Hb + Sb + mb + Fb + wb)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);