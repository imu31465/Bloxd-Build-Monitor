export const id = 182;
export const ids = [182];
export const modules = {
  10334: (ss, ws) => {
    var Gs = "trophy",
      us = [127942],
      ns = "f091",
      cs = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    ws.b = {
      prefix: "fas",
      iconName: Gs,
      icon: [512, 512, us, ns, cs]
    }, ws.d = ws.b
  },
  43837: (ss, ws, Gs) => {
    ss.exports = ns;
    var us = Gs(431);

    function ns(ss, ws) {
      if (!(this instanceof ns)) return new ns(ss, ws);
      var Gs = us.create();
      us.add(Gs, ss, ws), this.base = us.min(us.create(), ss, Gs), this.vec = us.clone(ws), this.max = us.max(us.create(), ss, Gs), this.mag = us.length(this.vec)
    }
    var cs = ns.prototype;
    cs.width = function() {
      return this.vec[0]
    }, cs.height = function() {
      return this.vec[1]
    }, cs.depth = function() {
      return this.vec[2]
    }, cs.x0 = function() {
      return this.base[0]
    }, cs.y0 = function() {
      return this.base[1]
    }, cs.z0 = function() {
      return this.base[2]
    }, cs.x1 = function() {
      return this.max[0]
    }, cs.y1 = function() {
      return this.max[1]
    }, cs.z1 = function() {
      return this.max[2]
    }, cs.translate = function(ss) {
      return us.add(this.max, this.max, ss), us.add(this.base, this.base, ss), this
    }, cs.setPosition = function(ss) {
      return us.add(this.max, ss, this.vec), us.copy(this.base, ss), this
    }, cs.expand = function(ss) {
      var ws = us.create(),
        Gs = us.create();
      return us.max(ws, ss.max, this.max), us.min(Gs, ss.base, this.base), us.subtract(ws, ws, Gs), new ns(Gs, ws)
    }, cs.intersects = function(ss) {
      return !(ss.base[0] > this.max[0]) && (!(ss.base[1] > this.max[1]) && (!(ss.base[2] > this.max[2]) && (!(ss.max[0] < this.base[0]) && (!(ss.max[1] < this.base[1]) && !(ss.max[2] < this.base[2])))))
    }, cs.touches = function(ss) {
      var ws = this.union(ss);
      return null !== ws && (0 == ws.width() || 0 == ws.height() || 0 == ws.depth())
    }, cs.union = function(ss) {
      if (!this.intersects(ss)) return null;
      var ws = Math.max(ss.base[0], this.base[0]),
        Gs = Math.max(ss.base[1], this.base[1]),
        us = Math.max(ss.base[2], this.base[2]);
      return new ns([ws, Gs, us], [Math.min(ss.max[0], this.max[0]) - ws, Math.min(ss.max[1], this.max[1]) - Gs, Math.min(ss.max[2], this.max[2]) - us])
    }
  },
  43832: ss => {
    ss.exports = function(ss, ws, Gs, us, ns, cs) {
      var Es = +ws[0],
        Ks = +ws[1],
        bs = +ws[2],
        os = +Gs[0],
        Zs = +Gs[1],
        Us = +Gs[2],
        Ps = Math.sqrt(os * os + Zs * Zs + Us * Us);
      if (0 === Ps) throw new Error("Can't raycast along a zero vector");
      return function(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
        for (var Zs = 0, Us = Math.floor, Ps = 0 | Us(ws), xs = 0 | Us(Gs), qs = 0 | Us(us), ks = ns > 0 ? 1 : -1, Qs = cs > 0 ? 1 : -1, Ms = Es > 0 ? 1 : -1, ls = Math.abs(1 / ns), Cs = Math.abs(1 / cs), ms = Math.abs(1 / Es), gs = ls < 1 / 0 ? ls * (ks > 0 ? Ps + 1 - ws : ws - Ps) : 1 / 0, rs = Cs < 1 / 0 ? Cs * (Qs > 0 ? xs + 1 - Gs : Gs - xs) : 1 / 0, Ds = ms < 1 / 0 ? ms * (Ms > 0 ? qs + 1 - us : us - qs) : 1 / 0, ys = -1; Zs <= Ks;) {
          var Fs = ss(Ps, xs, qs);
          if (Fs) return bs && (bs[0] = ws + Zs * ns, bs[1] = Gs + Zs * cs, bs[2] = us + Zs * Es), os && (os[0] = os[1] = os[2] = 0, 0 === ys && (os[0] = -ks), 1 === ys && (os[1] = -Qs), 2 === ys && (os[2] = -Ms)), Fs;
          gs < rs ? gs < Ds ? (Ps += ks, Zs = gs, gs += ls, ys = 0) : (qs += Ms, Zs = Ds, Ds += ms, ys = 2) : rs < Ds ? (xs += Qs, Zs = rs, rs += Cs, ys = 1) : (qs += Ms, Zs = Ds, Ds += ms, ys = 2)
        }
        return bs && (bs[0] = ws + Zs * ns, bs[1] = Gs + Zs * cs, bs[2] = us + Zs * Es), os && (os[0] = os[1] = os[2] = 0), 0
      }(ss, Es, Ks, bs, os /= Ps, Zs /= Ps, Us /= Ps, us = "undefined" === typeof us ? 64 : +us, ns, cs)
    }
  },
  43822: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.L_ = !1, this.f_ = !1, this.bk = 30, this.y_ = 0, this.N_ = 100, this.Dk = !1, this.fullscreen = !1, this.mC = function(ss) {}, this.A_ = function(ss, ws, Gs) {}, this.fo = function() {}, this.ZC = function() {}, this.i_ = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(ss) {}, this._data = new ns(ws),
          function(ss) {
            if ("loading" === document.readyState) {
              var ws = () => {
                document.removeEventListener("readystatechange", ws), ss()
              };
              document.addEventListener("readystatechange", ws)
            } else setTimeout(ss, 0)
          }((() => {
            ! function(ss) {
              var ws = ss._data,
                Gs = ws.nowObject.now();
              ws.lastTickStarted = Gs, ws.lastFrameStarted = Gs, ws.lastRenderStarted = Gs, ws.frameCB = () => function(ss) {
                var ws = ss._data;
                requestAnimationFrame(ws.frameCB), Ks(ss);
                var Gs = ws.nowObject.now(),
                  us = Gs - ws.lastFrameStarted;
                if (ws.lastFrameStarted = Gs, ss.y_ > 0) {
                  ws.renderAccum += us;
                  var ns = 1e3 / ss.y_;
                  if (ws.renderAccum < ns) return;
                  ws.renderAccum -= ns, ws.renderAccum > ns && (ws.renderAccum = ns)
                }
                var cs = Gs - ws.lastRenderStarted;
                ws.lastRenderStarted = Gs;
                var Es = 1e3 / ss.bk,
                  bs = (Gs - ws.lastTickStarted) / Es;
                bs < 0 && (bs = 0);
                ss.A_(cs, bs, Es), setTimeout(Ks, 0, ss, !0)
              }(ss), ws.intervalCB = () => Ks(ss), requestAnimationFrame(ws.frameCB), ws.pollTime > 0 && (ws.intervalID = setInterval(ws.intervalCB, Math.max(ws.pollTime, 1e3 / ss.bk / 2)))
            }(this),
            function(ss, ws) {
              if (!ws) return;
              var Gs = !1,
                us = !1,
                ns = ss => {
                  if (!!ss !== (Gs = ws === document.pointerLockElement))
                    if (ss) {
                      var us = ws.requestPointerLock();
                      us && us.catch && us.catch((ss => {}))
                    } else document.exitPointerLock()
                },
                cs = ss => {
                  !!ss !== (us = ws === document.fullscreenElement) && (ss ? ws.requestFullscreen ? ws.requestFullscreen() : ws.webkitRequestFullscreen && ws.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (us => {
                Gs = ws === document.pointerLockElement, ss.i_(Gs)
              })), document.addEventListener("fullscreenchange", (Gs => {
                us = ws === document.fullscreenElement, ss.onFullscreenChanged(us)
              })), document.addEventListener("pointerlockerror", (us => {
                Gs = ws === document.pointerLockElement, ss.onPointerLockError(us)
              })), Object.defineProperty(ss, "Dk", {
                get: () => Gs,
                set: ns
              }), Object.defineProperty(ss, "fullscreen", {
                get: () => us,
                set: cs
              }), ws.addEventListener("click", (ws => {
                ss.L_ && ns(!0), ss.f_ && cs(!0)
              }));
              var Es = () => ss.ZC();
              if (window.ResizeObserver) {
                new ResizeObserver(Es).observe(ws)
              } else window.addEventListener("resize", Es)
            }(this, ss), this.fo()
          }))
      }
    }

    function ns() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = ss, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var cs = 3,
      Es = 20;

    function Ks(ss) {
      for (var ws = ss._data, Gs = 1e3 / ss.bk, us = ws.nowObject.now() + Es, ns = 0; ws.nowObject.now() >= ws.lastTickStarted + Gs && ws.nowObject.now() < us && ++ns <= cs;) ss.mC(Gs), ws.lastTickStarted += Gs;
      var Ks = 5 * (Gs + 5),
        bs = ws.nowObject.now();
      if (bs - ws.lastTickStarted > Ks)
        for (; bs >= ws.lastTickStarted + Gs;) ws.lastTickStarted += Gs
    }
  },
  42718: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(42727);
    const ns = (ss, ws, Gs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : Gs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ws) : null;
    class cs {
      static DeepCopy(ss, ws, Gs, cs) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ks = function(ss) {
          const ws = [];
          do {
            const Gs = Object.getOwnPropertyNames(ss);
            for (const ss of Gs) - 1 === ws.indexOf(ss) && ws.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ws
        }(ss);
        for (const os of Ks) {
          if ("_" === os[0] && (!cs || -1 === cs.indexOf(os))) continue;
          if (os.endsWith("Observable")) continue;
          if (Gs && -1 !== Gs.indexOf(os)) continue;
          const Ks = ss[os],
            Zs = typeof Ks;
          if ("function" !== Zs) try {
            if ("object" === Zs)
              if (Ks instanceof Uint8Array) ws[os] = Uint8Array.from(Ks);
              else if (Ks instanceof Array) {
              if (ws[os] = [], Ks.length > 0)
                if ("object" == typeof Ks[0])
                  for (let ss = 0; ss < Ks.length; ss++) {
                    const Gs = ns(Ks[ss], ws, Es); - 1 === ws[os].indexOf(Gs) && ws[os].push(Gs)
                  } else ws[os] = Ks.slice(0)
            } else ws[os] = ns(Ks, ws, Es);
            else ws[os] = Ks
          } catch (bs) {
            us.c.Warn(bs.message)
          }
        }
      }
    }
  },
  42765: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      f: () => cs,
      j: () => Es,
      n: () => Ks
    });
    var us = Gs(41193);
    class ns {
      constructor(ss, ws, Gs) {
        this.gradient = ss, this.color1 = ws, this.color2 = Gs
      }
      getColorToRef(ss) {
        this.color2 ? us.e.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.iW(this.color1)
      }
    }
    class cs {
      constructor(ss, ws) {
        this.gradient = ss, this.color = ws
      }
    }
    class Es {
      constructor(ss, ws, Gs) {
        this.gradient = ss, this.factor1 = ws, this.factor2 = Gs
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Ks {
      static GetCurrentGradient(ss, ws, Gs) {
        if (ws[0].gradient > ss) return void Gs(ws[0], ws[0], 1);
        for (let ns = 0; ns < ws.length - 1; ns++) {
          const us = ws[ns],
            cs = ws[ns + 1];
          if (ss >= us.gradient && ss <= cs.gradient) {
            return void Gs(us, cs, (ss - us.gradient) / (cs.gradient - us.gradient))
          }
        }
        const us = ws.length - 1;
        Gs(ws[us], ws[us], 1)
      }
    }
  },
  42727: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      static _CheckLimit(ss, ws) {
        let Gs = us._LogLimitOutputs[ss];
        return Gs ? Gs.current++ : (Gs = {
          limit: ws,
          current: 1
        }, us._LogLimitOutputs[ss] = Gs), Gs.current <= Gs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = us._LogLimitOutputs[ss];
        if (!Gs || !us.MessageLimitReached) return;
        const ns = this._Levels[ws];
        Gs.current === Gs.limit && us[ns.name](us.MessageLimitReached.replace(/%LIMIT%/g, "" + Gs.limit).replace(/%TYPE%/g, ns.name ?? ""))
      }
      static _AddLogEntry(ss) {
        us._LogCache = ss + us._LogCache, us.OnNewCacheEntry && us.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ws = ss => ss < 10 ? "0" + ss : "" + ss,
          Gs = new Date;
        return "[" + ws(Gs.getHours()) + ":" + ws(Gs.getMinutes()) + ":" + ws(Gs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ws) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const ns = Array.isArray(ws) ? ws[0] : ws;
        if (void 0 !== Gs && !us._CheckLimit(ns, Gs)) return;
        const cs = us._FormatMessage(ns),
          Es = this._Levels[ss],
          Ks = Array.isArray(ws) ? ws.slice(1) : [];
        Es.logFunc && Es.logFunc("BJS - " + cs, ...Ks);
        const bs = `<div style='color:${Es.color}'>${cs}</div><br>`;
        us._AddLogEntry(bs), us._GenerateLimitMessage(ns, ss)
      }
      static get LogCache() {
        return us._LogCache
      }
      static ClearLogCache() {
        us._LogCache = "", us._LogLimitOutputs = {}, us.errorsCount = 0
      }
      static set LogLevels(ss) {
        us.Log = us._LogDisabled, us.Warn = us._LogDisabled, us.Error = us._LogDisabled;
        const ws = [us.MessageLogLevel, us.WarningLogLevel, us.ErrorLogLevel];
        for (const Gs of ws)
          if ((ss & Gs) === Gs) {
            const ss = this._Levels[Gs];
            us[ss.name] = us._LogEnabled.bind(us, Gs)
          }
      }
    }
    us.NoneLogLevel = 0, us.MessageLogLevel = 1, us.WarningLogLevel = 2, us.ErrorLogLevel = 4, us.AllLogLevel = 7, us.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", us._LogCache = "", us._LogLimitOutputs = {}, us._Levels = [{}, {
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
    }], us.errorsCount = 0, us.Log = us._LogEnabled.bind(us, us.MessageLogLevel), us.Warn = us._LogEnabled.bind(us, us.WarningLogLevel), us.Error = us._LogEnabled.bind(us, us.ErrorLogLevel)
  },
  42767: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(41092),
      ns = Gs(41124),
      cs = Gs(42718);
    class Es {
      constructor() {
        this.direction1 = new us.o(0, 1, 0), this.direction2 = new us.o(0, 1, 0), this.minEmitBox = new us.o(-.5, -.5, -.5), this.maxEmitBox = new us.o(.5, .5, .5)
      }
      startDirectionFunction(ss, ws, Gs, cs) {
        const Es = (0, ns.RandomRange)(this.direction1.x, this.direction2.x),
          Ks = (0, ns.RandomRange)(this.direction1.y, this.direction2.y),
          bs = (0, ns.RandomRange)(this.direction1.z, this.direction2.z);
        if (cs) return ws.x = Es, ws.y = Ks, void(ws.z = bs);
        us.o.TransformNormalFromFloatsToRef(Es, Ks, bs, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, cs) {
        const Es = (0, ns.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Ks = (0, ns.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          bs = (0, ns.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (cs) return ws.x = Es, ws.y = Ks, void(ws.z = bs);
        us.o.TransformCoordinatesFromFloatsToRef(Es, Ks, bs, ss, ws)
      }
      clone() {
        const ss = new Es;
        return cs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2), ss.setVector3("minEmitBox", this.minEmitBox), ss.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(ss) {
        ss.addUniform("direction1", 3), ss.addUniform("direction2", 3), ss.addUniform("minEmitBox", 3), ss.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.MJs(), ss.direction2 = this.direction2.MJs(), ss.minEmitBox = this.minEmitBox.MJs(), ss.maxEmitBox = this.maxEmitBox.MJs(), ss
      }
      parse(ss) {
        us.o.FromArrayToRef(ss.direction1, 0, this.direction1), us.o.FromArrayToRef(ss.direction2, 0, this.direction2), us.o.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), us.o.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42715: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      i: () => Es
    });
    var us = Gs(41092),
      ns = Gs(41124),
      cs = Gs(42718);
    class Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = ws, this.radiusRange = Gs, this.directionRandomizer = ns, this._tempVector = us.o.Zero()
      }
      startDirectionFunction(ss, ws, Gs, cs, Es) {
        Gs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), us.o.TransformNormalToRef(this._tempVector, Es, this._tempVector);
        const Ks = (0, ns.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let bs = Math.atan2(this._tempVector.x, this._tempVector.z);
        bs += (0, ns.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Ks, this._tempVector.x = Math.sin(bs), this._tempVector.z = Math.cos(bs), this._tempVector.normalize(), cs ? ws.iW(this._tempVector) : us.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, cs) {
        const Es = (0, ns.RandomRange)(-this.height / 2, this.height / 2),
          Ks = (0, ns.RandomRange)(0, 2 * Math.PI),
          bs = (0, ns.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          os = Math.sqrt(bs) * this.radius,
          Zs = os * Math.cos(Ks),
          Us = os * Math.sin(Ks);
        cs ? ws.Hus(Zs, Es, Us) : us.o.TransformCoordinatesFromFloatsToRef(Zs, Es, Us, ss, ws)
      }
      clone() {
        const ss = new Es(this.radius, this.directionRandomizer);
        return cs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("height", this.height), ss.setFloat("radiusRange", this.radiusRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("height", 1), ss.addUniform("radiusRange", 1), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this.radius, ss.height = this.height, ss.radiusRange = this.radiusRange, ss.directionRandomizer = this.directionRandomizer, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.height = ss.height, this.radiusRange = ss.radiusRange, this.directionRandomizer = ss.directionRandomizer
      }
    }
    class Ks extends Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new us.o(0, 1, 0),
          cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new us.o(0, 1, 0);
        super(ss, ws, Gs), this.direction1 = ns, this.direction2 = cs
      }
      startDirectionFunction(ss, ws, Gs, cs) {
        const Es = (0, ns.RandomRange)(this.direction1.x, this.direction2.x),
          Ks = (0, ns.RandomRange)(this.direction1.y, this.direction2.y),
          bs = (0, ns.RandomRange)(this.direction1.z, this.direction2.z);
        cs ? ws.Hus(Es, Ks, bs) : us.o.TransformNormalFromFloatsToRef(Es, Ks, bs, ss, ws)
      }
      clone() {
        const ss = new Ks(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return cs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("height", this.height), ss.setFloat("radiusRange", this.radiusRange), ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("height", 1), ss.addUniform("radiusRange", 1), ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const ss = super.serialize();
        return ss.direction1 = this.direction1.MJs(), ss.direction2 = this.direction2.MJs(), ss
      }
      parse(ss) {
        super.parse(ss), us.o.FromArrayToRef(ss.direction1, 0, this.direction1), us.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  42832: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Us
    });
    const us = .5 * (Math.sqrt(3) - 1),
      ns = (3 - Math.sqrt(3)) / 6,
      cs = 1 / 3,
      Es = 1 / 6,
      Ks = (Math.sqrt(5) - 1) / 4,
      bs = (5 - Math.sqrt(5)) / 20,
      os = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      Zs = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Us = class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const ws = "function" == typeof ss ? ss : function(ss) {
          let ws = 0,
            Gs = 0,
            us = 0,
            ns = 1;
          const cs = function() {
            let ss = 4022871197;
            return function(ws) {
              ws = ws.toString();
              for (let Gs = 0; Gs < ws.length; Gs++) {
                ss += ws.charCodeAt(Gs);
                let us = .02519603282416938 * ss;
                ss = us >>> 0, us -= ss, us *= ss, ss = us >>> 0, us -= ss, ss += 4294967296 * us
              }
              return 2.3283064365386963e-10 * (ss >>> 0)
            }
          }();
          ws = cs(" "), Gs = cs(" "), us = cs(" "), ws -= cs(ss), ws < 0 && (ws += 1);
          Gs -= cs(ss), Gs < 0 && (Gs += 1);
          us -= cs(ss), us < 0 && (us += 1);
          return function() {
            const ss = 2091639 * ws + 2.3283064365386963e-10 * ns;
            return ws = Gs, Gs = us, us = ss - (ns = 0 | ss)
          }
        }(ss);
        this.p = function(ss) {
          const ws = new Uint8Array(256);
          for (let Gs = 0; Gs < 256; Gs++) ws[Gs] = Gs;
          for (let Gs = 0; Gs < 255; Gs++) {
            const us = Gs + ~~(ss() * (256 - Gs)),
              ns = ws[Gs];
            ws[Gs] = ws[us], ws[us] = ns
          }
          return ws
        }(ws), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let Gs = 0; Gs < 512; Gs++) this.perm[Gs] = this.p[255 & Gs], this.permMod12[Gs] = this.perm[Gs] % 12
      }
      noise2D(ss, ws) {
        const Gs = this.permMod12,
          cs = this.perm;
        let Es = 0,
          Ks = 0,
          bs = 0;
        const Zs = (ss + ws) * us,
          Us = Math.floor(ss + Zs),
          Ps = Math.floor(ws + Zs),
          xs = (Us + Ps) * ns,
          qs = ss - (Us - xs),
          ks = ws - (Ps - xs);
        let Qs, Ms;
        qs > ks ? (Qs = 1, Ms = 0) : (Qs = 0, Ms = 1);
        const ls = qs - Qs + ns,
          Cs = ks - Ms + ns,
          ms = qs - 1 + 2 * ns,
          gs = ks - 1 + 2 * ns,
          rs = 255 & Us,
          Ds = 255 & Ps;
        let ys = .5 - qs * qs - ks * ks;
        if (ys >= 0) {
          const ss = 3 * Gs[rs + cs[Ds]];
          ys *= ys, Es = ys * ys * (os[ss] * qs + os[ss + 1] * ks)
        }
        let Fs = .5 - ls * ls - Cs * Cs;
        if (Fs >= 0) {
          const ss = 3 * Gs[rs + Qs + cs[Ds + Ms]];
          Fs *= Fs, Ks = Fs * Fs * (os[ss] * ls + os[ss + 1] * Cs)
        }
        let zs = .5 - ms * ms - gs * gs;
        if (zs >= 0) {
          const ss = 3 * Gs[rs + 1 + cs[Ds + 1]];
          zs *= zs, bs = zs * zs * (os[ss] * ms + os[ss + 1] * gs)
        }
        return 70 * (Es + Ks + bs)
      }
      noise3D(ss, ws, Gs) {
        const us = this.permMod12,
          ns = this.perm;
        let Ks, bs, Zs, Us;
        const Ps = (ss + ws + Gs) * cs,
          xs = Math.floor(ss + Ps),
          qs = Math.floor(ws + Ps),
          ks = Math.floor(Gs + Ps),
          Qs = (xs + qs + ks) * Es,
          Ms = ss - (xs - Qs),
          ls = ws - (qs - Qs),
          Cs = Gs - (ks - Qs);
        let ms, gs, rs, Ds, ys, Fs;
        Ms >= ls ? ls >= Cs ? (ms = 1, gs = 0, rs = 0, Ds = 1, ys = 1, Fs = 0) : Ms >= Cs ? (ms = 1, gs = 0, rs = 0, Ds = 1, ys = 0, Fs = 1) : (ms = 0, gs = 0, rs = 1, Ds = 1, ys = 0, Fs = 1) : ls < Cs ? (ms = 0, gs = 0, rs = 1, Ds = 0, ys = 1, Fs = 1) : Ms < Cs ? (ms = 0, gs = 1, rs = 0, Ds = 0, ys = 1, Fs = 1) : (ms = 0, gs = 1, rs = 0, Ds = 1, ys = 1, Fs = 0);
        const zs = Ms - ms + Es,
          Os = ls - gs + Es,
          Is = Cs - rs + Es,
          es = Ms - Ds + 2 * Es,
          Bs = ls - ys + 2 * Es,
          Hs = Cs - Fs + 2 * Es,
          Ts = Ms - 1 + .5,
          hs = ls - 1 + .5,
          Ss = Cs - 1 + .5,
          ts = 255 & xs,
          Rs = 255 & qs,
          Ws = 255 & ks;
        let Vs = .6 - Ms * Ms - ls * ls - Cs * Cs;
        if (Vs < 0) Ks = 0;
        else {
          const ss = 3 * us[ts + ns[Rs + ns[Ws]]];
          Vs *= Vs, Ks = Vs * Vs * (os[ss] * Ms + os[ss + 1] * ls + os[ss + 2] * Cs)
        }
        let Ls = .6 - zs * zs - Os * Os - Is * Is;
        if (Ls < 0) bs = 0;
        else {
          const ss = 3 * us[ts + ms + ns[Rs + gs + ns[Ws + rs]]];
          Ls *= Ls, bs = Ls * Ls * (os[ss] * zs + os[ss + 1] * Os + os[ss + 2] * Is)
        }
        let ps = .6 - es * es - Bs * Bs - Hs * Hs;
        if (ps < 0) Zs = 0;
        else {
          const ss = 3 * us[ts + Ds + ns[Rs + ys + ns[Ws + Fs]]];
          ps *= ps, Zs = ps * ps * (os[ss] * es + os[ss + 1] * Bs + os[ss + 2] * Hs)
        }
        let vs = .6 - Ts * Ts - hs * hs - Ss * Ss;
        if (vs < 0) Us = 0;
        else {
          const ss = 3 * us[ts + 1 + ns[Rs + 1 + ns[Ws + 1]]];
          vs *= vs, Us = vs * vs * (os[ss] * Ts + os[ss + 1] * hs + os[ss + 2] * Ss)
        }
        return 32 * (Ks + bs + Zs + Us)
      }
      noise4D(ss, ws, Gs, us) {
        const ns = this.perm;
        let cs, Es, os, Us, Ps;
        const xs = (ss + ws + Gs + us) * Ks,
          qs = Math.floor(ss + xs),
          ks = Math.floor(ws + xs),
          Qs = Math.floor(Gs + xs),
          Ms = Math.floor(us + xs),
          ls = (qs + ks + Qs + Ms) * bs,
          Cs = ss - (qs - ls),
          ms = ws - (ks - ls),
          gs = Gs - (Qs - ls),
          rs = us - (Ms - ls);
        let Ds = 0,
          ys = 0,
          Fs = 0,
          zs = 0;
        Cs > ms ? Ds++ : ys++, Cs > gs ? Ds++ : Fs++, Cs > rs ? Ds++ : zs++, ms > gs ? ys++ : Fs++, ms > rs ? ys++ : zs++, gs > rs ? Fs++ : zs++;
        const Os = Ds >= 3 ? 1 : 0,
          Is = ys >= 3 ? 1 : 0,
          es = Fs >= 3 ? 1 : 0,
          Bs = zs >= 3 ? 1 : 0,
          Hs = Ds >= 2 ? 1 : 0,
          Ts = ys >= 2 ? 1 : 0,
          hs = Fs >= 2 ? 1 : 0,
          Ss = zs >= 2 ? 1 : 0,
          ts = Ds >= 1 ? 1 : 0,
          Rs = ys >= 1 ? 1 : 0,
          Ws = Fs >= 1 ? 1 : 0,
          Vs = zs >= 1 ? 1 : 0,
          Ls = Cs - Os + bs,
          ps = ms - Is + bs,
          vs = gs - es + bs,
          Ys = rs - Bs + bs,
          as = Cs - Hs + 2 * bs,
          fs = ms - Ts + 2 * bs,
          Ns = gs - hs + 2 * bs,
          Xs = rs - Ss + 2 * bs,
          As = Cs - ts + 3 * bs,
          ds = ms - Rs + 3 * bs,
          is = gs - Ws + 3 * bs,
          sw = rs - Vs + 3 * bs,
          ww = Cs - 1 + 4 * bs,
          Gw = ms - 1 + 4 * bs,
          uw = gs - 1 + 4 * bs,
          nw = rs - 1 + 4 * bs,
          Ew = 255 & qs,
          Jw = 255 & ks,
          Kw = 255 & Qs,
          jw = 255 & Ms;
        let bw = .6 - Cs * Cs - ms * ms - gs * gs - rs * rs;
        if (bw < 0) cs = 0;
        else {
          const ss = ns[Ew + ns[Jw + ns[Kw + ns[jw]]]] % 32 * 4;
          bw *= bw, cs = bw * bw * (Zs[ss] * Cs + Zs[ss + 1] * ms + Zs[ss + 2] * gs + Zs[ss + 3] * rs)
        }
        let ow = .6 - Ls * Ls - ps * ps - vs * vs - Ys * Ys;
        if (ow < 0) Es = 0;
        else {
          const ss = ns[Ew + Os + ns[Jw + Is + ns[Kw + es + ns[jw + Bs]]]] % 32 * 4;
          ow *= ow, Es = ow * ow * (Zs[ss] * Ls + Zs[ss + 1] * ps + Zs[ss + 2] * vs + Zs[ss + 3] * Ys)
        }
        let Zw = .6 - as * as - fs * fs - Ns * Ns - Xs * Xs;
        if (Zw < 0) os = 0;
        else {
          const ss = ns[Ew + Hs + ns[Jw + Ts + ns[Kw + hs + ns[jw + Ss]]]] % 32 * 4;
          Zw *= Zw, os = Zw * Zw * (Zs[ss] * as + Zs[ss + 1] * fs + Zs[ss + 2] * Ns + Zs[ss + 3] * Xs)
        }
        let Uw = .6 - As * As - ds * ds - is * is - sw * sw;
        if (Uw < 0) Us = 0;
        else {
          const ss = ns[Ew + ts + ns[Jw + Rs + ns[Kw + Ws + ns[jw + Vs]]]] % 32 * 4;
          Uw *= Uw, Us = Uw * Uw * (Zs[ss] * As + Zs[ss + 1] * ds + Zs[ss + 2] * is + Zs[ss + 3] * sw)
        }
        let Pw = .6 - ww * ww - Gw * Gw - uw * uw - nw * nw;
        if (Pw < 0) Ps = 0;
        else {
          const ss = ns[Ew + 1 + ns[Jw + 1 + ns[Kw + 1 + ns[jw + 1]]]] % 32 * 4;
          Pw *= Pw, Ps = Pw * Pw * (Zs[ss] * ww + Zs[ss + 1] * Gw + Zs[ss + 2] * uw + Zs[ss + 3] * nw)
        }
        return 27 * (cs + Es + os + Us + Ps)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);