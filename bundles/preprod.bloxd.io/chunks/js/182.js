export const id = 182;
export const ids = [182];
export const modules = {
  10481: (tt, pt) => {
    var ht = "trophy",
      Lt = [127942],
      Rt = "f091",
      At = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    pt.c = {
      prefix: "fas",
      iconName: ht,
      icon: [512, 512, Lt, Rt, At]
    }, pt.e = pt.c
  },
  44155: (tt, pt, ht) => {
    tt.exports = Rt;
    var Lt = ht(441);

    function Rt(tt, pt) {
      if (!(this instanceof Rt)) return new Rt(tt, pt);
      var ht = Lt.create();
      Lt.add(ht, tt, pt), this.base = Lt.min(Lt.create(), tt, ht), this.vec = Lt.clone(pt), this.max = Lt.max(Lt.create(), tt, ht), this.mag = Lt.length(this.vec)
    }
    var At = Rt.prototype;
    At.width = function() {
      return this.vec[0]
    }, At.height = function() {
      return this.vec[1]
    }, At.depth = function() {
      return this.vec[2]
    }, At.x0 = function() {
      return this.base[0]
    }, At.y0 = function() {
      return this.base[1]
    }, At.z0 = function() {
      return this.base[2]
    }, At.x1 = function() {
      return this.max[0]
    }, At.y1 = function() {
      return this.max[1]
    }, At.z1 = function() {
      return this.max[2]
    }, At.translate = function(tt) {
      return Lt.add(this.max, this.max, tt), Lt.add(this.base, this.base, tt), this
    }, At.setPosition = function(tt) {
      return Lt.add(this.max, tt, this.vec), Lt.copy(this.base, tt), this
    }, At.expand = function(tt) {
      var pt = Lt.create(),
        ht = Lt.create();
      return Lt.max(pt, tt.max, this.max), Lt.min(ht, tt.base, this.base), Lt.subtract(pt, pt, ht), new Rt(ht, pt)
    }, At.intersects = function(tt) {
      return !(tt.base[0] > this.max[0]) && (!(tt.base[1] > this.max[1]) && (!(tt.base[2] > this.max[2]) && (!(tt.max[0] < this.base[0]) && (!(tt.max[1] < this.base[1]) && !(tt.max[2] < this.base[2])))))
    }, At.touches = function(tt) {
      var pt = this.union(tt);
      return null !== pt && (0 == pt.width() || 0 == pt.height() || 0 == pt.depth())
    }, At.union = function(tt) {
      if (!this.intersects(tt)) return null;
      var pt = Math.max(tt.base[0], this.base[0]),
        ht = Math.max(tt.base[1], this.base[1]),
        Lt = Math.max(tt.base[2], this.base[2]);
      return new Rt([pt, ht, Lt], [Math.min(tt.max[0], this.max[0]) - pt, Math.min(tt.max[1], this.max[1]) - ht, Math.min(tt.max[2], this.max[2]) - Lt])
    }
  },
  44149: tt => {
    tt.exports = function(tt, pt, ht, Lt, Rt, At) {
      var bt = +pt[0],
        Ut = +pt[1],
        Gt = +pt[2],
        et = +ht[0],
        kt = +ht[1],
        mt = +ht[2],
        Tt = Math.sqrt(et * et + kt * kt + mt * mt);
      if (0 === Tt) throw new Error("Can't raycast along a zero vector");
      return function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
        for (var kt = 0, mt = Math.floor, Tt = 0 | mt(pt), Ot = 0 | mt(ht), rt = 0 | mt(Lt), ft = Rt > 0 ? 1 : -1, Kt = At > 0 ? 1 : -1, it = bt > 0 ? 1 : -1, qt = Math.abs(1 / Rt), ot = Math.abs(1 / At), It = Math.abs(1 / bt), Qt = qt < 1 / 0 ? qt * (ft > 0 ? Tt + 1 - pt : pt - Tt) : 1 / 0, Yt = ot < 1 / 0 ? ot * (Kt > 0 ? Ot + 1 - ht : ht - Ot) : 1 / 0, Bt = It < 1 / 0 ? It * (it > 0 ? rt + 1 - Lt : Lt - rt) : 1 / 0, Dt = -1; kt <= Ut;) {
          var Mt = tt(Tt, Ot, rt);
          if (Mt) return Gt && (Gt[0] = pt + kt * Rt, Gt[1] = ht + kt * At, Gt[2] = Lt + kt * bt), et && (et[0] = et[1] = et[2] = 0, 0 === Dt && (et[0] = -ft), 1 === Dt && (et[1] = -Kt), 2 === Dt && (et[2] = -it)), Mt;
          Qt < Yt ? Qt < Bt ? (Tt += ft, kt = Qt, Qt += qt, Dt = 0) : (rt += it, kt = Bt, Bt += It, Dt = 2) : Yt < Bt ? (Ot += Kt, kt = Yt, Yt += ot, Dt = 1) : (rt += it, kt = Bt, Bt += It, Dt = 2)
        }
        return Gt && (Gt[0] = pt + kt * Rt, Gt[1] = ht + kt * At, Gt[2] = Lt + kt * bt), et && (et[0] = et[1] = et[2] = 0), 0
      }(tt, bt, Ut, Gt, et /= Tt, kt /= Tt, mt /= Tt, Lt = "undefined" === typeof Lt ? 64 : +Lt, Rt, At)
    }
  },
  44138: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    class Lt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.k_ = !1, this.m_ = !1, this.Ri = 30, this.L_ = 0, this.T_ = 100, this.oi = !1, this.fullscreen = !1, this.ZY = function(tt) {}, this.r_ = function(tt, pt, ht) {}, this.nm = function() {}, this.FY = function() {}, this.f_ = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(tt) {}, this._data = new Rt(pt),
          function(tt) {
            if ("loading" === document.readyState) {
              var pt = () => {
                document.removeEventListener("readystatechange", pt), tt()
              };
              document.addEventListener("readystatechange", pt)
            } else setTimeout(tt, 0)
          }((() => {
            ! function(tt) {
              var pt = tt._data,
                ht = pt.nowObject.now();
              pt.lastTickStarted = ht, pt.lastFrameStarted = ht, pt.lastRenderStarted = ht, pt.frameCB = () => function(tt) {
                var pt = tt._data;
                requestAnimationFrame(pt.frameCB), Ut(tt);
                var ht = pt.nowObject.now(),
                  Lt = ht - pt.lastFrameStarted;
                if (pt.lastFrameStarted = ht, tt.L_ > 0) {
                  pt.renderAccum += Lt;
                  var Rt = 1e3 / tt.L_;
                  if (pt.renderAccum < Rt) return;
                  pt.renderAccum -= Rt, pt.renderAccum > Rt && (pt.renderAccum = Rt)
                }
                var At = ht - pt.lastRenderStarted;
                pt.lastRenderStarted = ht;
                var bt = 1e3 / tt.Ri,
                  Gt = (ht - pt.lastTickStarted) / bt;
                Gt < 0 && (Gt = 0);
                tt.r_(At, Gt, bt), setTimeout(Ut, 0, tt, !0)
              }(tt), pt.intervalCB = () => Ut(tt), requestAnimationFrame(pt.frameCB), pt.pollTime > 0 && (pt.intervalID = setInterval(pt.intervalCB, Math.max(pt.pollTime, 1e3 / tt.Ri / 2)))
            }(this),
            function(tt, pt) {
              if (!pt) return;
              var ht = !1,
                Lt = !1,
                Rt = tt => {
                  if (!!tt !== (ht = pt === document.pointerLockElement))
                    if (tt) {
                      var Lt = pt.requestPointerLock();
                      Lt && Lt.catch && Lt.catch((tt => {}))
                    } else document.exitPointerLock()
                },
                At = tt => {
                  !!tt !== (Lt = pt === document.fullscreenElement) && (tt ? pt.requestFullscreen ? pt.requestFullscreen() : pt.webkitRequestFullscreen && pt.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (Lt => {
                ht = pt === document.pointerLockElement, tt.f_(ht)
              })), document.addEventListener("fullscreenchange", (ht => {
                Lt = pt === document.fullscreenElement, tt.onFullscreenChanged(Lt)
              })), document.addEventListener("pointerlockerror", (Lt => {
                ht = pt === document.pointerLockElement, tt.onPointerLockError(Lt)
              })), Object.defineProperty(tt, "oi", {
                get: () => ht,
                set: Rt
              }), Object.defineProperty(tt, "fullscreen", {
                get: () => Lt,
                set: At
              }), pt.addEventListener("click", (pt => {
                tt.k_ && Rt(!0), tt.m_ && At(!0)
              }));
              var bt = () => tt.FY();
              if (window.ResizeObserver) {
                new ResizeObserver(bt).observe(pt)
              } else window.addEventListener("resize", bt)
            }(this, tt), this.nm()
          }))
      }
    }

    function Rt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = tt, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var At = 3,
      bt = 20;

    function Ut(tt) {
      for (var pt = tt._data, ht = 1e3 / tt.Ri, Lt = pt.nowObject.now() + bt, Rt = 0; pt.nowObject.now() >= pt.lastTickStarted + ht && pt.nowObject.now() < Lt && ++Rt <= At;) tt.ZY(ht), pt.lastTickStarted += ht;
      var Ut = 5 * (ht + 5),
        Gt = pt.nowObject.now();
      if (Gt - pt.lastTickStarted > Ut)
        for (; Gt >= pt.lastTickStarted + ht;) pt.lastTickStarted += ht
    }
  },
  42956: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(42964);
    const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(pt) : null;
    class At {
      static DeepCopy(tt, pt, ht, At) {
        let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ut = function(tt) {
          const pt = [];
          do {
            const ht = Object.getOwnPropertyNames(tt);
            for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return pt
        }(tt);
        for (const et of Ut) {
          if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
          if (et.endsWith("Observable")) continue;
          if (ht && -1 !== ht.indexOf(et)) continue;
          const Ut = tt[et],
            kt = typeof Ut;
          if ("function" !== kt) try {
            if ("object" === kt)
              if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
              else if (Ut instanceof Array) {
              if (pt[et] = [], Ut.length > 0)
                if ("object" == typeof Ut[0])
                  for (let tt = 0; tt < Ut.length; tt++) {
                    const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
                  } else pt[et] = Ut.slice(0)
            } else pt[et] = Rt(Ut, pt, bt);
            else pt[et] = Ut
          } catch (Gt) {
            Lt.c.Warn(Gt.message)
          }
        }
      }
    }
  },
  43006: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => At,
      e: () => bt,
      i: () => Ut
    });
    var Lt = ht(41329);
    class Rt {
      constructor(tt, pt, ht) {
        this.gradient = tt, this.color1 = pt, this.color2 = ht
      }
      getColorToRef(tt) {
        this.color2 ? Lt.e.LerpToRef(this.color1, this.color2, Math.random(), tt) : tt.Jw(this.color1)
      }
    }
    class At {
      constructor(tt, pt) {
        this.gradient = tt, this.color = pt
      }
    }
    class bt {
      constructor(tt, pt, ht) {
        this.gradient = tt, this.factor1 = pt, this.factor2 = ht
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Ut {
      static GetCurrentGradient(tt, pt, ht) {
        if (pt[0].gradient > tt) return void ht(pt[0], pt[0], 1);
        for (let Rt = 0; Rt < pt.length - 1; Rt++) {
          const Lt = pt[Rt],
            At = pt[Rt + 1];
          if (tt >= Lt.gradient && tt <= At.gradient) {
            return void ht(Lt, At, (tt - Lt.gradient) / (At.gradient - Lt.gradient))
          }
        }
        const Lt = pt.length - 1;
        ht(pt[Lt], pt[Lt], 1)
      }
    }
  },
  42964: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      static _CheckLimit(tt, pt) {
        let ht = Lt._LogLimitOutputs[tt];
        return ht ? ht.current++ : (ht = {
          limit: pt,
          current: 1
        }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
      }
      static _GenerateLimitMessage(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = Lt._LogLimitOutputs[tt];
        if (!ht || !Lt.MessageLimitReached) return;
        const Rt = this._Levels[pt];
        ht.current === ht.limit && Lt[Rt.name](Lt.MessageLimitReached.replace(/%LIMIT%/g, "" + ht.limit).replace(/%TYPE%/g, Rt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        Lt._LogCache = tt + Lt._LogCache, Lt.OnNewCacheEntry && Lt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const pt = tt => tt < 10 ? "0" + tt : "" + tt,
          ht = new Date;
        return "[" + pt(ht.getHours()) + ":" + pt(ht.getMinutes()) + ":" + pt(ht.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, pt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Rt = Array.isArray(pt) ? pt[0] : pt;
        if (void 0 !== ht && !Lt._CheckLimit(Rt, ht)) return;
        const At = Lt._FormatMessage(Rt),
          bt = this._Levels[tt],
          Ut = Array.isArray(pt) ? pt.slice(1) : [];
        bt.logFunc && bt.logFunc("BJS - " + At, ...Ut);
        const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
        Lt._AddLogEntry(Gt), Lt._GenerateLimitMessage(Rt, tt)
      }
      static get LogCache() {
        return Lt._LogCache
      }
      static ClearLogCache() {
        Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
      }
      static set LogLevels(tt) {
        Lt.Log = Lt._LogDisabled, Lt.Warn = Lt._LogDisabled, Lt.Error = Lt._LogDisabled;
        const pt = [Lt.MessageLogLevel, Lt.WarningLogLevel, Lt.ErrorLogLevel];
        for (const ht of pt)
          if ((tt & ht) === ht) {
            const tt = this._Levels[ht];
            Lt[tt.name] = Lt._LogEnabled.bind(Lt, ht)
          }
      }
    }
    Lt.NoneLogLevel = 0, Lt.MessageLogLevel = 1, Lt.WarningLogLevel = 2, Lt.ErrorLogLevel = 4, Lt.AllLogLevel = 7, Lt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt._Levels = [{}, {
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
    }], Lt.errorsCount = 0, Lt.Log = Lt._LogEnabled.bind(Lt, Lt.MessageLogLevel), Lt.Warn = Lt._LogEnabled.bind(Lt, Lt.WarningLogLevel), Lt.Error = Lt._LogEnabled.bind(Lt, Lt.ErrorLogLevel)
  },
  43015: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(41225),
      Rt = ht(41267),
      At = ht(42956);
    class bt {
      constructor() {
        this.direction1 = new Lt.s(0, 1, 0), this.direction2 = new Lt.s(0, 1, 0), this.minEmitBox = new Lt.s(-.5, -.5, -.5), this.maxEmitBox = new Lt.s(.5, .5, .5)
      }
      startDirectionFunction(tt, pt, ht, At) {
        const bt = (0, Rt.RandomRange)(this.direction1.x, this.direction2.x),
          Ut = (0, Rt.RandomRange)(this.direction1.y, this.direction2.y),
          Gt = (0, Rt.RandomRange)(this.direction1.z, this.direction2.z);
        if (At) return pt.x = bt, pt.y = Ut, void(pt.z = Gt);
        Lt.s.TransformNormalFromFloatsToRef(bt, Ut, Gt, tt, pt)
      }
      startPositionFunction(tt, pt, ht, At) {
        const bt = (0, Rt.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Ut = (0, Rt.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Gt = (0, Rt.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (At) return pt.x = bt, pt.y = Ut, void(pt.z = Gt);
        Lt.s.TransformCoordinatesFromFloatsToRef(bt, Ut, Gt, tt, pt)
      }
      clone() {
        const tt = new bt;
        return At.b.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setVector3("direction1", this.direction1), tt.setVector3("direction2", this.direction2), tt.setVector3("minEmitBox", this.minEmitBox), tt.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(tt) {
        tt.addUniform("direction1", 3), tt.addUniform("direction2", 3), tt.addUniform("minEmitBox", 3), tt.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.direction1 = this.direction1.bUt(), tt.direction2 = this.direction2.bUt(), tt.minEmitBox = this.minEmitBox.bUt(), tt.maxEmitBox = this.maxEmitBox.bUt(), tt
      }
      parse(tt) {
        Lt.s.FromArrayToRef(tt.direction1, 0, this.direction1), Lt.s.FromArrayToRef(tt.direction2, 0, this.direction2), Lt.s.FromArrayToRef(tt.minEmitBox, 0, this.minEmitBox), Lt.s.FromArrayToRef(tt.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42951: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      c: () => bt
    });
    var Lt = ht(41225),
      Rt = ht(41267),
      At = ht(42956);
    class bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = tt, this.height = pt, this.radiusRange = ht, this.directionRandomizer = Rt, this._tempVector = Lt.s.Zero()
      }
      startDirectionFunction(tt, pt, ht, At, bt) {
        ht.position.subtractToRef(tt.getTranslation(), this._tempVector), this._tempVector.normalize(), Lt.s.TransformNormalToRef(this._tempVector, bt, this._tempVector);
        const Ut = (0, Rt.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Gt = Math.atan2(this._tempVector.x, this._tempVector.z);
        Gt += (0, Rt.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Ut, this._tempVector.x = Math.sin(Gt), this._tempVector.z = Math.cos(Gt), this._tempVector.normalize(), At ? pt.Jw(this._tempVector) : Lt.s.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, tt, pt)
      }
      startPositionFunction(tt, pt, ht, At) {
        const bt = (0, Rt.RandomRange)(-this.height / 2, this.height / 2),
          Ut = (0, Rt.RandomRange)(0, 2 * Math.PI),
          Gt = (0, Rt.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          et = Math.sqrt(Gt) * this.radius,
          kt = et * Math.cos(Ut),
          mt = et * Math.sin(Ut);
        At ? pt.MLt(kt, bt, mt) : Lt.s.TransformCoordinatesFromFloatsToRef(kt, bt, mt, tt, pt)
      }
      clone() {
        const tt = new bt(this.radius, this.directionRandomizer);
        return At.b.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setFloat("radius", this.radius), tt.setFloat("height", this.height), tt.setFloat("radiusRange", this.radiusRange), tt.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(tt) {
        tt.addUniform("radius", 1), tt.addUniform("height", 1), tt.addUniform("radiusRange", 1), tt.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const tt = {};
        return tt.type = this.getClassName(), tt.radius = this.radius, tt.height = this.height, tt.radiusRange = this.radiusRange, tt.directionRandomizer = this.directionRandomizer, tt
      }
      parse(tt) {
        this.radius = tt.radius, this.height = tt.height, this.radiusRange = tt.radiusRange, this.directionRandomizer = tt.directionRandomizer
      }
    }
    class Ut extends bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Lt.s(0, 1, 0),
          At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Lt.s(0, 1, 0);
        super(tt, pt, ht), this.direction1 = Rt, this.direction2 = At
      }
      startDirectionFunction(tt, pt, ht, At) {
        const bt = (0, Rt.RandomRange)(this.direction1.x, this.direction2.x),
          Ut = (0, Rt.RandomRange)(this.direction1.y, this.direction2.y),
          Gt = (0, Rt.RandomRange)(this.direction1.z, this.direction2.z);
        At ? pt.MLt(bt, Ut, Gt) : Lt.s.TransformNormalFromFloatsToRef(bt, Ut, Gt, tt, pt)
      }
      clone() {
        const tt = new Ut(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return At.b.DeepCopy(this, tt), tt
      }
      applyToShader(tt) {
        tt.setFloat("radius", this.radius), tt.setFloat("height", this.height), tt.setFloat("radiusRange", this.radiusRange), tt.setVector3("direction1", this.direction1), tt.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(tt) {
        tt.addUniform("radius", 1), tt.addUniform("height", 1), tt.addUniform("radiusRange", 1), tt.addUniform("direction1", 3), tt.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const tt = super.serialize();
        return tt.direction1 = this.direction1.bUt(), tt.direction2 = this.direction2.bUt(), tt
      }
      parse(tt) {
        super.parse(tt), Lt.s.FromArrayToRef(tt.direction1, 0, this.direction1), Lt.s.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
  },
  43090: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => mt
    });
    const Lt = .5 * (Math.sqrt(3) - 1),
      Rt = (3 - Math.sqrt(3)) / 6,
      At = 1 / 3,
      bt = 1 / 6,
      Ut = (Math.sqrt(5) - 1) / 4,
      Gt = (5 - Math.sqrt(5)) / 20,
      et = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      kt = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const mt = class {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const pt = "function" == typeof tt ? tt : function(tt) {
          let pt = 0,
            ht = 0,
            Lt = 0,
            Rt = 1;
          const At = function() {
            let tt = 4022871197;
            return function(pt) {
              pt = pt.toString();
              for (let ht = 0; ht < pt.length; ht++) {
                tt += pt.charCodeAt(ht);
                let Lt = .02519603282416938 * tt;
                tt = Lt >>> 0, Lt -= tt, Lt *= tt, tt = Lt >>> 0, Lt -= tt, tt += 4294967296 * Lt
              }
              return 2.3283064365386963e-10 * (tt >>> 0)
            }
          }();
          pt = At(" "), ht = At(" "), Lt = At(" "), pt -= At(tt), pt < 0 && (pt += 1);
          ht -= At(tt), ht < 0 && (ht += 1);
          Lt -= At(tt), Lt < 0 && (Lt += 1);
          return function() {
            const tt = 2091639 * pt + 2.3283064365386963e-10 * Rt;
            return pt = ht, ht = Lt, Lt = tt - (Rt = 0 | tt)
          }
        }(tt);
        this.p = function(tt) {
          const pt = new Uint8Array(256);
          for (let ht = 0; ht < 256; ht++) pt[ht] = ht;
          for (let ht = 0; ht < 255; ht++) {
            const Lt = ht + ~~(tt() * (256 - ht)),
              Rt = pt[ht];
            pt[ht] = pt[Lt], pt[Lt] = Rt
          }
          return pt
        }(pt), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let ht = 0; ht < 512; ht++) this.perm[ht] = this.p[255 & ht], this.permMod12[ht] = this.perm[ht] % 12
      }
      noise2D(tt, pt) {
        const ht = this.permMod12,
          At = this.perm;
        let bt = 0,
          Ut = 0,
          Gt = 0;
        const kt = (tt + pt) * Lt,
          mt = Math.floor(tt + kt),
          Tt = Math.floor(pt + kt),
          Ot = (mt + Tt) * Rt,
          rt = tt - (mt - Ot),
          ft = pt - (Tt - Ot);
        let Kt, it;
        rt > ft ? (Kt = 1, it = 0) : (Kt = 0, it = 1);
        const qt = rt - Kt + Rt,
          ot = ft - it + Rt,
          It = rt - 1 + 2 * Rt,
          Qt = ft - 1 + 2 * Rt,
          Yt = 255 & mt,
          Bt = 255 & Tt;
        let Dt = .5 - rt * rt - ft * ft;
        if (Dt >= 0) {
          const tt = 3 * ht[Yt + At[Bt]];
          Dt *= Dt, bt = Dt * Dt * (et[tt] * rt + et[tt + 1] * ft)
        }
        let Mt = .5 - qt * qt - ot * ot;
        if (Mt >= 0) {
          const tt = 3 * ht[Yt + Kt + At[Bt + it]];
          Mt *= Mt, Ut = Mt * Mt * (et[tt] * qt + et[tt + 1] * ot)
        }
        let Ct = .5 - It * It - Qt * Qt;
        if (Ct >= 0) {
          const tt = 3 * ht[Yt + 1 + At[Bt + 1]];
          Ct *= Ct, Gt = Ct * Ct * (et[tt] * It + et[tt + 1] * Qt)
        }
        return 70 * (bt + Ut + Gt)
      }
      noise3D(tt, pt, ht) {
        const Lt = this.permMod12,
          Rt = this.perm;
        let Ut, Gt, kt, mt;
        const Tt = (tt + pt + ht) * At,
          Ot = Math.floor(tt + Tt),
          rt = Math.floor(pt + Tt),
          ft = Math.floor(ht + Tt),
          Kt = (Ot + rt + ft) * bt,
          it = tt - (Ot - Kt),
          qt = pt - (rt - Kt),
          ot = ht - (ft - Kt);
        let It, Qt, Yt, Bt, Dt, Mt;
        it >= qt ? qt >= ot ? (It = 1, Qt = 0, Yt = 0, Bt = 1, Dt = 1, Mt = 0) : it >= ot ? (It = 1, Qt = 0, Yt = 0, Bt = 1, Dt = 0, Mt = 1) : (It = 0, Qt = 0, Yt = 1, Bt = 1, Dt = 0, Mt = 1) : qt < ot ? (It = 0, Qt = 0, Yt = 1, Bt = 0, Dt = 1, Mt = 1) : it < ot ? (It = 0, Qt = 1, Yt = 0, Bt = 0, Dt = 1, Mt = 1) : (It = 0, Qt = 1, Yt = 0, Bt = 1, Dt = 1, Mt = 0);
        const Ct = it - It + bt,
          jt = qt - Qt + bt,
          lt = ot - Yt + bt,
          Xt = it - Bt + 2 * bt,
          st = qt - Dt + 2 * bt,
          dt = ot - Mt + 2 * bt,
          Wt = it - 1 + .5,
          ut = qt - 1 + .5,
          Pt = ot - 1 + .5,
          gt = 255 & Ot,
          Ft = 255 & rt,
          nt = 255 & ft;
        let vt = .6 - it * it - qt * qt - ot * ot;
        if (vt < 0) Ut = 0;
        else {
          const tt = 3 * Lt[gt + Rt[Ft + Rt[nt]]];
          vt *= vt, Ut = vt * vt * (et[tt] * it + et[tt + 1] * qt + et[tt + 2] * ot)
        }
        let Zt = .6 - Ct * Ct - jt * jt - lt * lt;
        if (Zt < 0) Gt = 0;
        else {
          const tt = 3 * Lt[gt + It + Rt[Ft + Qt + Rt[nt + Yt]]];
          Zt *= Zt, Gt = Zt * Zt * (et[tt] * Ct + et[tt + 1] * jt + et[tt + 2] * lt)
        }
        let yt = .6 - Xt * Xt - st * st - dt * dt;
        if (yt < 0) kt = 0;
        else {
          const tt = 3 * Lt[gt + Bt + Rt[Ft + Dt + Rt[nt + Mt]]];
          yt *= yt, kt = yt * yt * (et[tt] * Xt + et[tt + 1] * st + et[tt + 2] * dt)
        }
        let Nt = .6 - Wt * Wt - ut * ut - Pt * Pt;
        if (Nt < 0) mt = 0;
        else {
          const tt = 3 * Lt[gt + 1 + Rt[Ft + 1 + Rt[nt + 1]]];
          Nt *= Nt, mt = Nt * Nt * (et[tt] * Wt + et[tt + 1] * ut + et[tt + 2] * Pt)
        }
        return 32 * (Ut + Gt + kt + mt)
      }
      noise4D(tt, pt, ht, Lt) {
        const Rt = this.perm;
        let At, bt, et, mt, Tt;
        const Ot = (tt + pt + ht + Lt) * Ut,
          rt = Math.floor(tt + Ot),
          ft = Math.floor(pt + Ot),
          Kt = Math.floor(ht + Ot),
          it = Math.floor(Lt + Ot),
          qt = (rt + ft + Kt + it) * Gt,
          ot = tt - (rt - qt),
          It = pt - (ft - qt),
          Qt = ht - (Kt - qt),
          Yt = Lt - (it - qt);
        let Bt = 0,
          Dt = 0,
          Mt = 0,
          Ct = 0;
        ot > It ? Bt++ : Dt++, ot > Qt ? Bt++ : Mt++, ot > Yt ? Bt++ : Ct++, It > Qt ? Dt++ : Mt++, It > Yt ? Dt++ : Ct++, Qt > Yt ? Mt++ : Ct++;
        const jt = Bt >= 3 ? 1 : 0,
          lt = Dt >= 3 ? 1 : 0,
          Xt = Mt >= 3 ? 1 : 0,
          st = Ct >= 3 ? 1 : 0,
          dt = Bt >= 2 ? 1 : 0,
          Wt = Dt >= 2 ? 1 : 0,
          ut = Mt >= 2 ? 1 : 0,
          Pt = Ct >= 2 ? 1 : 0,
          gt = Bt >= 1 ? 1 : 0,
          Ft = Dt >= 1 ? 1 : 0,
          nt = Mt >= 1 ? 1 : 0,
          vt = Ct >= 1 ? 1 : 0,
          Zt = ot - jt + Gt,
          yt = It - lt + Gt,
          Nt = Qt - Xt + Gt,
          wt = Yt - st + Gt,
          xt = ot - dt + 2 * Gt,
          Ht = It - Wt + 2 * Gt,
          Vt = Qt - ut + 2 * Gt,
          ct = Yt - Pt + 2 * Gt,
          zt = ot - gt + 3 * Gt,
          Et = It - Ft + 3 * Gt,
          St = Qt - nt + 3 * Gt,
          Jt = Yt - vt + 3 * Gt,
          tp = ot - 1 + 4 * Gt,
          pp = It - 1 + 4 * Gt,
          hp = Qt - 1 + 4 * Gt,
          Lp = Yt - 1 + 4 * Gt,
          Rp = 255 & rt,
          Ap = 255 & ft,
          bp = 255 & Kt,
          Up = 255 & it;
        let Gp = .6 - ot * ot - It * It - Qt * Qt - Yt * Yt;
        if (Gp < 0) At = 0;
        else {
          const tt = Rt[Rp + Rt[Ap + Rt[bp + Rt[Up]]]] % 32 * 4;
          Gp *= Gp, At = Gp * Gp * (kt[tt] * ot + kt[tt + 1] * It + kt[tt + 2] * Qt + kt[tt + 3] * Yt)
        }
        let ep = .6 - Zt * Zt - yt * yt - Nt * Nt - wt * wt;
        if (ep < 0) bt = 0;
        else {
          const tt = Rt[Rp + jt + Rt[Ap + lt + Rt[bp + Xt + Rt[Up + st]]]] % 32 * 4;
          ep *= ep, bt = ep * ep * (kt[tt] * Zt + kt[tt + 1] * yt + kt[tt + 2] * Nt + kt[tt + 3] * wt)
        }
        let kp = .6 - xt * xt - Ht * Ht - Vt * Vt - ct * ct;
        if (kp < 0) et = 0;
        else {
          const tt = Rt[Rp + dt + Rt[Ap + Wt + Rt[bp + ut + Rt[Up + Pt]]]] % 32 * 4;
          kp *= kp, et = kp * kp * (kt[tt] * xt + kt[tt + 1] * Ht + kt[tt + 2] * Vt + kt[tt + 3] * ct)
        }
        let mp = .6 - zt * zt - Et * Et - St * St - Jt * Jt;
        if (mp < 0) mt = 0;
        else {
          const tt = Rt[Rp + gt + Rt[Ap + Ft + Rt[bp + nt + Rt[Up + vt]]]] % 32 * 4;
          mp *= mp, mt = mp * mp * (kt[tt] * zt + kt[tt + 1] * Et + kt[tt + 2] * St + kt[tt + 3] * Jt)
        }
        let Tp = .6 - tp * tp - pp * pp - hp * hp - Lp * Lp;
        if (Tp < 0) Tt = 0;
        else {
          const tt = Rt[Rp + 1 + Rt[Ap + 1 + Rt[bp + 1 + Rt[Up + 1]]]] % 32 * 4;
          Tp *= Tp, Tt = Tp * Tp * (kt[tt] * tp + kt[tt + 1] * pp + kt[tt + 2] * hp + kt[tt + 3] * Lp)
        }
        return 27 * (At + bt + et + mt + Tt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);