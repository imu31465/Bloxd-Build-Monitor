export const id = 183;
export const ids = [183];
export const modules = {
  10187: (PP, JP) => {
    var RP = "trophy",
      AP = [127942],
      fP = "f091",
      sP = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    JP.d = {
      prefix: "fas",
      iconName: RP,
      icon: [512, 512, AP, fP, sP]
    }, JP.e = JP.d
  },
  43850: (PP, JP, RP) => {
    PP.exports = fP;
    var AP = RP(467);

    function fP(PP, JP) {
      if (!(this instanceof fP)) return new fP(PP, JP);
      var RP = AP.create();
      AP.add(RP, PP, JP), this.base = AP.min(AP.create(), PP, RP), this.vec = AP.clone(JP), this.max = AP.max(AP.create(), PP, RP), this.mag = AP.length(this.vec)
    }
    var sP = fP.prototype;
    sP.width = function() {
      return this.vec[0]
    }, sP.height = function() {
      return this.vec[1]
    }, sP.depth = function() {
      return this.vec[2]
    }, sP.x0 = function() {
      return this.base[0]
    }, sP.y0 = function() {
      return this.base[1]
    }, sP.z0 = function() {
      return this.base[2]
    }, sP.x1 = function() {
      return this.max[0]
    }, sP.y1 = function() {
      return this.max[1]
    }, sP.z1 = function() {
      return this.max[2]
    }, sP.translate = function(PP) {
      return AP.add(this.max, this.max, PP), AP.add(this.base, this.base, PP), this
    }, sP.setPosition = function(PP) {
      return AP.add(this.max, PP, this.vec), AP.copy(this.base, PP), this
    }, sP.expand = function(PP) {
      var JP = AP.create(),
        RP = AP.create();
      return AP.max(JP, PP.max, this.max), AP.min(RP, PP.base, this.base), AP.subtract(JP, JP, RP), new fP(RP, JP)
    }, sP.intersects = function(PP) {
      return !(PP.base[0] > this.max[0]) && (!(PP.base[1] > this.max[1]) && (!(PP.base[2] > this.max[2]) && (!(PP.max[0] < this.base[0]) && (!(PP.max[1] < this.base[1]) && !(PP.max[2] < this.base[2])))))
    }, sP.touches = function(PP) {
      var JP = this.union(PP);
      return null !== JP && (0 == JP.width() || 0 == JP.height() || 0 == JP.depth())
    }, sP.union = function(PP) {
      if (!this.intersects(PP)) return null;
      var JP = Math.max(PP.base[0], this.base[0]),
        RP = Math.max(PP.base[1], this.base[1]),
        AP = Math.max(PP.base[2], this.base[2]);
      return new fP([JP, RP, AP], [Math.min(PP.max[0], this.max[0]) - JP, Math.min(PP.max[1], this.max[1]) - RP, Math.min(PP.max[2], this.max[2]) - AP])
    }
  },
  43844: PP => {
    PP.exports = function(PP, JP, RP, AP, fP, sP) {
      var SP = +JP[0],
        GP = +JP[1],
        lP = +JP[2],
        wP = +RP[0],
        IP = +RP[1],
        gP = +RP[2],
        jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
      if (0 === jP) throw new Error("Can't raycast along a zero vector");
      return function(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
        for (var IP = 0, gP = Math.floor, jP = 0 | gP(JP), vP = 0 | gP(RP), yP = 0 | gP(AP), zP = fP > 0 ? 1 : -1, pP = sP > 0 ? 1 : -1, xP = SP > 0 ? 1 : -1, LP = Math.abs(1 / fP), HP = Math.abs(1 / sP), ZP = Math.abs(1 / SP), nP = LP < 1 / 0 ? LP * (zP > 0 ? jP + 1 - JP : JP - jP) : 1 / 0, DP = HP < 1 / 0 ? HP * (pP > 0 ? vP + 1 - RP : RP - vP) : 1 / 0, TP = ZP < 1 / 0 ? ZP * (xP > 0 ? yP + 1 - AP : AP - yP) : 1 / 0, hP = -1; IP <= GP;) {
          var aP = PP(jP, vP, yP);
          if (aP) return lP && (lP[0] = JP + IP * fP, lP[1] = RP + IP * sP, lP[2] = AP + IP * SP), wP && (wP[0] = wP[1] = wP[2] = 0, 0 === hP && (wP[0] = -zP), 1 === hP && (wP[1] = -pP), 2 === hP && (wP[2] = -xP)), aP;
          nP < DP ? nP < TP ? (jP += zP, IP = nP, nP += LP, hP = 0) : (yP += xP, IP = TP, TP += ZP, hP = 2) : DP < TP ? (vP += pP, IP = DP, DP += HP, hP = 1) : (yP += xP, IP = TP, TP += ZP, hP = 2)
        }
        return lP && (lP[0] = JP + IP * fP, lP[1] = RP + IP * sP, lP[2] = AP + IP * SP), wP && (wP[0] = wP[1] = wP[2] = 0), 0
      }(PP, SP, GP, lP, wP /= jP, IP /= jP, gP /= jP, AP = "undefined" === typeof AP ? 64 : +AP, fP, sP)
    }
  },
  43833: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    class AP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.A_ = !1, this.f_ = !1, this.Ep = 30, this.Z2 = 0, this.S_ = 100, this.yx = !1, this.fullscreen = !1, this.nH = function(PP) {}, this.l_ = function(PP, JP, RP) {}, this.qg = function() {}, this.ZH = function() {}, this.j_ = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(PP) {}, this._data = new fP(JP),
          function(PP) {
            if ("loading" === document.readyState) {
              var JP = () => {
                document.removeEventListener("readystatechange", JP), PP()
              };
              document.addEventListener("readystatechange", JP)
            } else setTimeout(PP, 0)
          }((() => {
            ! function(PP) {
              var JP = PP._data,
                RP = JP.nowObject.now();
              JP.lastTickStarted = RP, JP.lastFrameStarted = RP, JP.lastRenderStarted = RP, JP.frameCB = () => function(PP) {
                var JP = PP._data;
                requestAnimationFrame(JP.frameCB), GP(PP);
                var RP = JP.nowObject.now(),
                  AP = RP - JP.lastFrameStarted;
                if (JP.lastFrameStarted = RP, PP.Z2 > 0) {
                  JP.renderAccum += AP;
                  var fP = 1e3 / PP.Z2;
                  if (JP.renderAccum < fP) return;
                  JP.renderAccum -= fP, JP.renderAccum > fP && (JP.renderAccum = fP)
                }
                var sP = RP - JP.lastRenderStarted;
                JP.lastRenderStarted = RP;
                var SP = 1e3 / PP.Ep,
                  lP = (RP - JP.lastTickStarted) / SP;
                lP < 0 && (lP = 0);
                PP.l_(sP, lP, SP), setTimeout(GP, 0, PP, !0)
              }(PP), JP.intervalCB = () => GP(PP), requestAnimationFrame(JP.frameCB), JP.pollTime > 0 && (JP.intervalID = setInterval(JP.intervalCB, Math.max(JP.pollTime, 1e3 / PP.Ep / 2)))
            }(this),
            function(PP, JP) {
              if (!JP) return;
              var RP = !1,
                AP = !1,
                fP = PP => {
                  if (!!PP !== (RP = JP === document.pointerLockElement))
                    if (PP) {
                      var AP = JP.requestPointerLock();
                      AP && AP.catch && AP.catch((PP => {}))
                    } else document.exitPointerLock()
                },
                sP = PP => {
                  !!PP !== (AP = JP === document.fullscreenElement) && (PP ? JP.requestFullscreen ? JP.requestFullscreen() : JP.webkitRequestFullscreen && JP.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (AP => {
                RP = JP === document.pointerLockElement, PP.j_(RP)
              })), document.addEventListener("fullscreenchange", (RP => {
                AP = JP === document.fullscreenElement, PP.onFullscreenChanged(AP)
              })), document.addEventListener("pointerlockerror", (AP => {
                RP = JP === document.pointerLockElement, PP.onPointerLockError(AP)
              })), Object.defineProperty(PP, "yx", {
                get: () => RP,
                set: fP
              }), Object.defineProperty(PP, "fullscreen", {
                get: () => AP,
                set: sP
              }), JP.addEventListener("click", (JP => {
                PP.A_ && fP(!0), PP.f_ && sP(!0)
              }));
              var SP = () => PP.ZH();
              if (window.ResizeObserver) {
                new ResizeObserver(SP).observe(JP)
              } else window.addEventListener("resize", SP)
            }(this, PP), this.qg()
          }))
      }
    }

    function fP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = PP, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var sP = 3,
      SP = 20;

    function GP(PP) {
      for (var JP = PP._data, RP = 1e3 / PP.Ep, AP = JP.nowObject.now() + SP, fP = 0; JP.nowObject.now() >= JP.lastTickStarted + RP && JP.nowObject.now() < AP && ++fP <= sP;) PP.nH(RP), JP.lastTickStarted += RP;
      var GP = 5 * (RP + 5),
        lP = JP.nowObject.now();
      if (lP - JP.lastTickStarted > GP)
        for (; lP >= JP.lastTickStarted + RP;) JP.lastTickStarted += RP
    }
  },
  42694: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(42702);
    const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
      ...PP
    } : null : PP.clone(JP) : null;
    class sP {
      static DeepCopy(PP, JP, RP, sP) {
        let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const GP = function(PP) {
          const JP = [];
          do {
            const RP = Object.getOwnPropertyNames(PP);
            for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
          } while (PP = Object.getPrototypeOf(PP));
          return JP
        }(PP);
        for (const wP of GP) {
          if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
          if (wP.endsWith("Observable")) continue;
          if (RP && -1 !== RP.indexOf(wP)) continue;
          const GP = PP[wP],
            IP = typeof GP;
          if ("function" !== IP) try {
            if ("object" === IP)
              if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
              else if (GP instanceof Array) {
              if (JP[wP] = [], GP.length > 0)
                if ("object" == typeof GP[0])
                  for (let PP = 0; PP < GP.length; PP++) {
                    const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
                  } else JP[wP] = GP.slice(0)
            } else JP[wP] = fP(GP, JP, SP);
            else JP[wP] = GP
          } catch (lP) {
            AP.e.Warn(lP.message)
          }
        }
      }
    }
  },
  42743: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => sP,
      j: () => SP,
      k: () => GP
    });
    var AP = RP(41088);
    class fP {
      constructor(PP, JP, RP) {
        this.gradient = PP, this.color1 = JP, this.color2 = RP
      }
      getColorToRef(PP) {
        this.color2 ? AP.g.LerpToRef(this.color1, this.color2, Math.random(), PP) : PP.Wk(this.color1)
      }
    }
    class sP {
      constructor(PP, JP) {
        this.gradient = PP, this.color = JP
      }
    }
    class SP {
      constructor(PP, JP, RP) {
        this.gradient = PP, this.factor1 = JP, this.factor2 = RP
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class GP {
      static GetCurrentGradient(PP, JP, RP) {
        if (JP[0].gradient > PP) return void RP(JP[0], JP[0], 1);
        for (let fP = 0; fP < JP.length - 1; fP++) {
          const AP = JP[fP],
            sP = JP[fP + 1];
          if (PP >= AP.gradient && PP <= sP.gradient) {
            return void RP(AP, sP, (PP - AP.gradient) / (sP.gradient - AP.gradient))
          }
        }
        const AP = JP.length - 1;
        RP(JP[AP], JP[AP], 1)
      }
    }
  },
  42702: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      static _CheckLimit(PP, JP) {
        let RP = AP._LogLimitOutputs[PP];
        return RP ? RP.current++ : (RP = {
          limit: JP,
          current: 1
        }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
      }
      static _GenerateLimitMessage(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const RP = AP._LogLimitOutputs[PP];
        if (!RP || !AP.MessageLimitReached) return;
        const fP = this._Levels[JP];
        RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
      }
      static _AddLogEntry(PP) {
        AP._LogCache = PP + AP._LogCache, AP.OnNewCacheEntry && AP.OnNewCacheEntry(PP)
      }
      static _FormatMessage(PP) {
        const JP = PP => PP < 10 ? "0" + PP : "" + PP,
          RP = new Date;
        return "[" + JP(RP.getHours()) + ":" + JP(RP.getMinutes()) + ":" + JP(RP.getSeconds()) + "]: " + PP
      }
      static _LogDisabled(PP, JP) {}
      static _LogEnabled() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const fP = Array.isArray(JP) ? JP[0] : JP;
        if (void 0 !== RP && !AP._CheckLimit(fP, RP)) return;
        const sP = AP._FormatMessage(fP),
          SP = this._Levels[PP],
          GP = Array.isArray(JP) ? JP.slice(1) : [];
        SP.logFunc && SP.logFunc("BJS - " + sP, ...GP);
        const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
        AP._AddLogEntry(lP), AP._GenerateLimitMessage(fP, PP)
      }
      static get LogCache() {
        return AP._LogCache
      }
      static ClearLogCache() {
        AP._LogCache = "", AP._LogLimitOutputs = {}, AP.errorsCount = 0
      }
      static set LogLevels(PP) {
        AP.Log = AP._LogDisabled, AP.Warn = AP._LogDisabled, AP.Error = AP._LogDisabled;
        const JP = [AP.MessageLogLevel, AP.WarningLogLevel, AP.ErrorLogLevel];
        for (const RP of JP)
          if ((PP & RP) === RP) {
            const PP = this._Levels[RP];
            AP[PP.name] = AP._LogEnabled.bind(AP, RP)
          }
      }
    }
    AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels = [{}, {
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
    }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
  },
  42752: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(40968),
      fP = RP(41003),
      sP = RP(42694);
    class SP {
      constructor() {
        this.direction1 = new AP.s(0, 1, 0), this.direction2 = new AP.s(0, 1, 0), this.minEmitBox = new AP.s(-.5, -.5, -.5), this.maxEmitBox = new AP.s(.5, .5, .5)
      }
      startDirectionFunction(PP, JP, RP, sP) {
        const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
          GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
          lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
        if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
        AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
      }
      startPositionFunction(PP, JP, RP, sP) {
        const SP = (0, fP.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          GP = (0, fP.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          lP = (0, fP.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (sP) return JP.x = SP, JP.y = GP, void(JP.z = lP);
        AP.s.TransformCoordinatesFromFloatsToRef(SP, GP, lP, PP, JP)
      }
      clone() {
        const PP = new SP;
        return sP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2), PP.setVector3("minEmitBox", this.minEmitBox), PP.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(PP) {
        PP.addUniform("direction1", 3), PP.addUniform("direction2", 3), PP.addUniform("minEmitBox", 3), PP.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP.minEmitBox = this.minEmitBox.sGP(), PP.maxEmitBox = this.maxEmitBox.sGP(), PP
      }
      parse(PP) {
        AP.s.FromArrayToRef(PP.direction1, 0, this.direction1), AP.s.FromArrayToRef(PP.direction2, 0, this.direction2), AP.s.FromArrayToRef(PP.minEmitBox, 0, this.minEmitBox), AP.s.FromArrayToRef(PP.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42688: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      e: () => SP
    });
    var AP = RP(40968),
      fP = RP(41003),
      sP = RP(42694);
    class SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = PP, this.height = JP, this.radiusRange = RP, this.directionRandomizer = fP, this._tempVector = AP.s.Zero()
      }
      startDirectionFunction(PP, JP, RP, sP, SP) {
        RP.position.subtractToRef(PP.getTranslation(), this._tempVector), this._tempVector.normalize(), AP.s.TransformNormalToRef(this._tempVector, SP, this._tempVector);
        const GP = (0, fP.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let lP = Math.atan2(this._tempVector.x, this._tempVector.z);
        lP += (0, fP.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = GP, this._tempVector.x = Math.sin(lP), this._tempVector.z = Math.cos(lP), this._tempVector.normalize(), sP ? JP.Wk(this._tempVector) : AP.s.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, PP, JP)
      }
      startPositionFunction(PP, JP, RP, sP) {
        const SP = (0, fP.RandomRange)(-this.height / 2, this.height / 2),
          GP = (0, fP.RandomRange)(0, 2 * Math.PI),
          lP = (0, fP.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          wP = Math.sqrt(lP) * this.radius,
          IP = wP * Math.cos(GP),
          gP = wP * Math.sin(GP);
        sP ? JP.nAP(IP, SP, gP) : AP.s.TransformCoordinatesFromFloatsToRef(IP, SP, gP, PP, JP)
      }
      clone() {
        const PP = new SP(this.radius, this.directionRandomizer);
        return sP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setFloat("radius", this.radius), PP.setFloat("height", this.height), PP.setFloat("radiusRange", this.radiusRange), PP.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(PP) {
        PP.addUniform("radius", 1), PP.addUniform("height", 1), PP.addUniform("radiusRange", 1), PP.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const PP = {};
        return PP.type = this.getClassName(), PP.radius = this.radius, PP.height = this.height, PP.radiusRange = this.radiusRange, PP.directionRandomizer = this.directionRandomizer, PP
      }
      parse(PP) {
        this.radius = PP.radius, this.height = PP.height, this.radiusRange = PP.radiusRange, this.directionRandomizer = PP.directionRandomizer
      }
    }
    class GP extends SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new AP.s(0, 1, 0),
          sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new AP.s(0, 1, 0);
        super(PP, JP, RP), this.direction1 = fP, this.direction2 = sP
      }
      startDirectionFunction(PP, JP, RP, sP) {
        const SP = (0, fP.RandomRange)(this.direction1.x, this.direction2.x),
          GP = (0, fP.RandomRange)(this.direction1.y, this.direction2.y),
          lP = (0, fP.RandomRange)(this.direction1.z, this.direction2.z);
        sP ? JP.nAP(SP, GP, lP) : AP.s.TransformNormalFromFloatsToRef(SP, GP, lP, PP, JP)
      }
      clone() {
        const PP = new GP(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return sP.b.DeepCopy(this, PP), PP
      }
      applyToShader(PP) {
        PP.setFloat("radius", this.radius), PP.setFloat("height", this.height), PP.setFloat("radiusRange", this.radiusRange), PP.setVector3("direction1", this.direction1), PP.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(PP) {
        PP.addUniform("radius", 1), PP.addUniform("height", 1), PP.addUniform("radiusRange", 1), PP.addUniform("direction1", 3), PP.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const PP = super.serialize();
        return PP.direction1 = this.direction1.sGP(), PP.direction2 = this.direction2.sGP(), PP
      }
      parse(PP) {
        super.parse(PP), AP.s.FromArrayToRef(PP.direction1, 0, this.direction1), AP.s.FromArrayToRef(PP.direction2, 0, this.direction2)
      }
    }
  },
  42842: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => gP
    });
    const AP = .5 * (Math.sqrt(3) - 1),
      fP = (3 - Math.sqrt(3)) / 6,
      sP = 1 / 3,
      SP = 1 / 6,
      GP = (Math.sqrt(5) - 1) / 4,
      lP = (5 - Math.sqrt(5)) / 20,
      wP = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      IP = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const gP = class {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const JP = "function" == typeof PP ? PP : function(PP) {
          let JP = 0,
            RP = 0,
            AP = 0,
            fP = 1;
          const sP = function() {
            let PP = 4022871197;
            return function(JP) {
              JP = JP.toString();
              for (let RP = 0; RP < JP.length; RP++) {
                PP += JP.charCodeAt(RP);
                let AP = .02519603282416938 * PP;
                PP = AP >>> 0, AP -= PP, AP *= PP, PP = AP >>> 0, AP -= PP, PP += 4294967296 * AP
              }
              return 2.3283064365386963e-10 * (PP >>> 0)
            }
          }();
          JP = sP(" "), RP = sP(" "), AP = sP(" "), JP -= sP(PP), JP < 0 && (JP += 1);
          RP -= sP(PP), RP < 0 && (RP += 1);
          AP -= sP(PP), AP < 0 && (AP += 1);
          return function() {
            const PP = 2091639 * JP + 2.3283064365386963e-10 * fP;
            return JP = RP, RP = AP, AP = PP - (fP = 0 | PP)
          }
        }(PP);
        this.p = function(PP) {
          const JP = new Uint8Array(256);
          for (let RP = 0; RP < 256; RP++) JP[RP] = RP;
          for (let RP = 0; RP < 255; RP++) {
            const AP = RP + ~~(PP() * (256 - RP)),
              fP = JP[RP];
            JP[RP] = JP[AP], JP[AP] = fP
          }
          return JP
        }(JP), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let RP = 0; RP < 512; RP++) this.perm[RP] = this.p[255 & RP], this.permMod12[RP] = this.perm[RP] % 12
      }
      noise2D(PP, JP) {
        const RP = this.permMod12,
          sP = this.perm;
        let SP = 0,
          GP = 0,
          lP = 0;
        const IP = (PP + JP) * AP,
          gP = Math.floor(PP + IP),
          jP = Math.floor(JP + IP),
          vP = (gP + jP) * fP,
          yP = PP - (gP - vP),
          zP = JP - (jP - vP);
        let pP, xP;
        yP > zP ? (pP = 1, xP = 0) : (pP = 0, xP = 1);
        const LP = yP - pP + fP,
          HP = zP - xP + fP,
          ZP = yP - 1 + 2 * fP,
          nP = zP - 1 + 2 * fP,
          DP = 255 & gP,
          TP = 255 & jP;
        let hP = .5 - yP * yP - zP * zP;
        if (hP >= 0) {
          const PP = 3 * RP[DP + sP[TP]];
          hP *= hP, SP = hP * hP * (wP[PP] * yP + wP[PP + 1] * zP)
        }
        let aP = .5 - LP * LP - HP * HP;
        if (aP >= 0) {
          const PP = 3 * RP[DP + pP + sP[TP + xP]];
          aP *= aP, GP = aP * aP * (wP[PP] * LP + wP[PP + 1] * HP)
        }
        let YP = .5 - ZP * ZP - nP * nP;
        if (YP >= 0) {
          const PP = 3 * RP[DP + 1 + sP[TP + 1]];
          YP *= YP, lP = YP * YP * (wP[PP] * ZP + wP[PP + 1] * nP)
        }
        return 70 * (SP + GP + lP)
      }
      noise3D(PP, JP, RP) {
        const AP = this.permMod12,
          fP = this.perm;
        let GP, lP, IP, gP;
        const jP = (PP + JP + RP) * sP,
          vP = Math.floor(PP + jP),
          yP = Math.floor(JP + jP),
          zP = Math.floor(RP + jP),
          pP = (vP + yP + zP) * SP,
          xP = PP - (vP - pP),
          LP = JP - (yP - pP),
          HP = RP - (zP - pP);
        let ZP, nP, DP, TP, hP, aP;
        xP >= LP ? LP >= HP ? (ZP = 1, nP = 0, DP = 0, TP = 1, hP = 1, aP = 0) : xP >= HP ? (ZP = 1, nP = 0, DP = 0, TP = 1, hP = 0, aP = 1) : (ZP = 0, nP = 0, DP = 1, TP = 1, hP = 0, aP = 1) : LP < HP ? (ZP = 0, nP = 0, DP = 1, TP = 0, hP = 1, aP = 1) : xP < HP ? (ZP = 0, nP = 1, DP = 0, TP = 0, hP = 1, aP = 1) : (ZP = 0, nP = 1, DP = 0, TP = 1, hP = 1, aP = 0);
        const YP = xP - ZP + SP,
          iP = LP - nP + SP,
          WP = HP - DP + SP,
          mP = xP - TP + 2 * SP,
          OP = LP - hP + 2 * SP,
          rP = HP - aP + 2 * SP,
          XP = xP - 1 + .5,
          oP = LP - 1 + .5,
          NP = HP - 1 + .5,
          cP = 255 & vP,
          FP = 255 & yP,
          kP = 255 & zP;
        let qP = .6 - xP * xP - LP * LP - HP * HP;
        if (qP < 0) GP = 0;
        else {
          const PP = 3 * AP[cP + fP[FP + fP[kP]]];
          qP *= qP, GP = qP * qP * (wP[PP] * xP + wP[PP + 1] * LP + wP[PP + 2] * HP)
        }
        let eP = .6 - YP * YP - iP * iP - WP * WP;
        if (eP < 0) lP = 0;
        else {
          const PP = 3 * AP[cP + ZP + fP[FP + nP + fP[kP + DP]]];
          eP *= eP, lP = eP * eP * (wP[PP] * YP + wP[PP + 1] * iP + wP[PP + 2] * WP)
        }
        let dP = .6 - mP * mP - OP * OP - rP * rP;
        if (dP < 0) IP = 0;
        else {
          const PP = 3 * AP[cP + TP + fP[FP + hP + fP[kP + aP]]];
          dP *= dP, IP = dP * dP * (wP[PP] * mP + wP[PP + 1] * OP + wP[PP + 2] * rP)
        }
        let KP = .6 - XP * XP - oP * oP - NP * NP;
        if (KP < 0) gP = 0;
        else {
          const PP = 3 * AP[cP + 1 + fP[FP + 1 + fP[kP + 1]]];
          KP *= KP, gP = KP * KP * (wP[PP] * XP + wP[PP + 1] * oP + wP[PP + 2] * NP)
        }
        return 32 * (GP + lP + IP + gP)
      }
      noise4D(PP, JP, RP, AP) {
        const fP = this.perm;
        let sP, SP, wP, gP, jP;
        const vP = (PP + JP + RP + AP) * GP,
          yP = Math.floor(PP + vP),
          zP = Math.floor(JP + vP),
          pP = Math.floor(RP + vP),
          xP = Math.floor(AP + vP),
          LP = (yP + zP + pP + xP) * lP,
          HP = PP - (yP - LP),
          ZP = JP - (zP - LP),
          nP = RP - (pP - LP),
          DP = AP - (xP - LP);
        let TP = 0,
          hP = 0,
          aP = 0,
          YP = 0;
        HP > ZP ? TP++ : hP++, HP > nP ? TP++ : aP++, HP > DP ? TP++ : YP++, ZP > nP ? hP++ : aP++, ZP > DP ? hP++ : YP++, nP > DP ? aP++ : YP++;
        const iP = TP >= 3 ? 1 : 0,
          WP = hP >= 3 ? 1 : 0,
          mP = aP >= 3 ? 1 : 0,
          OP = YP >= 3 ? 1 : 0,
          rP = TP >= 2 ? 1 : 0,
          XP = hP >= 2 ? 1 : 0,
          oP = aP >= 2 ? 1 : 0,
          NP = YP >= 2 ? 1 : 0,
          cP = TP >= 1 ? 1 : 0,
          FP = hP >= 1 ? 1 : 0,
          kP = aP >= 1 ? 1 : 0,
          qP = YP >= 1 ? 1 : 0,
          eP = HP - iP + lP,
          dP = ZP - WP + lP,
          KP = nP - mP + lP,
          BP = DP - OP + lP,
          QP = HP - rP + 2 * lP,
          CP = ZP - XP + 2 * lP,
          MP = nP - oP + 2 * lP,
          UP = DP - NP + 2 * lP,
          tP = HP - cP + 3 * lP,
          bP = ZP - FP + 3 * lP,
          VP = nP - kP + 3 * lP,
          EP = DP - qP + 3 * lP,
          uP = HP - 1 + 4 * lP,
          PJ = ZP - 1 + 4 * lP,
          JJ = nP - 1 + 4 * lP,
          RJ = DP - 1 + 4 * lP,
          AJ = 255 & yP,
          fJ = 255 & zP,
          sJ = 255 & pP,
          SJ = 255 & xP;
        let GJ = .6 - HP * HP - ZP * ZP - nP * nP - DP * DP;
        if (GJ < 0) sP = 0;
        else {
          const PP = fP[AJ + fP[fJ + fP[sJ + fP[SJ]]]] % 32 * 4;
          GJ *= GJ, sP = GJ * GJ * (IP[PP] * HP + IP[PP + 1] * ZP + IP[PP + 2] * nP + IP[PP + 3] * DP)
        }
        let lJ = .6 - eP * eP - dP * dP - KP * KP - BP * BP;
        if (lJ < 0) SP = 0;
        else {
          const PP = fP[AJ + iP + fP[fJ + WP + fP[sJ + mP + fP[SJ + OP]]]] % 32 * 4;
          lJ *= lJ, SP = lJ * lJ * (IP[PP] * eP + IP[PP + 1] * dP + IP[PP + 2] * KP + IP[PP + 3] * BP)
        }
        let wJ = .6 - QP * QP - CP * CP - MP * MP - UP * UP;
        if (wJ < 0) wP = 0;
        else {
          const PP = fP[AJ + rP + fP[fJ + XP + fP[sJ + oP + fP[SJ + NP]]]] % 32 * 4;
          wJ *= wJ, wP = wJ * wJ * (IP[PP] * QP + IP[PP + 1] * CP + IP[PP + 2] * MP + IP[PP + 3] * UP)
        }
        let IJ = .6 - tP * tP - bP * bP - VP * VP - EP * EP;
        if (IJ < 0) gP = 0;
        else {
          const PP = fP[AJ + cP + fP[fJ + FP + fP[sJ + kP + fP[SJ + qP]]]] % 32 * 4;
          IJ *= IJ, gP = IJ * IJ * (IP[PP] * tP + IP[PP + 1] * bP + IP[PP + 2] * VP + IP[PP + 3] * EP)
        }
        let gJ = .6 - uP * uP - PJ * PJ - JJ * JJ - RJ * RJ;
        if (gJ < 0) jP = 0;
        else {
          const PP = fP[AJ + 1 + fP[fJ + 1 + fP[sJ + 1 + fP[SJ + 1]]]] % 32 * 4;
          gJ *= gJ, jP = gJ * gJ * (IP[PP] * uP + IP[PP + 1] * PJ + IP[PP + 2] * JJ + IP[PP + 3] * RJ)
        }
        return 27 * (sP + SP + wP + gP + jP)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);