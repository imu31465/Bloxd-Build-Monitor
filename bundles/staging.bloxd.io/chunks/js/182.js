export const id = 182;
export const ids = [182];
export const modules = {
  10596: (NN, nN) => {
    var eN = "trophy",
      tN = [127942],
      ON = "f091",
      VN = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    nN.e = {
      prefix: "fas",
      iconName: eN,
      icon: [512, 512, tN, ON, VN]
    }, nN.i = nN.e
  },
  44133: (NN, nN, eN) => {
    NN.exports = ON;
    var tN = eN(456);

    function ON(NN, nN) {
      if (!(this instanceof ON)) return new ON(NN, nN);
      var eN = tN.create();
      tN.add(eN, NN, nN), this.base = tN.min(tN.create(), NN, eN), this.vec = tN.clone(nN), this.max = tN.max(tN.create(), NN, eN), this.mag = tN.length(this.vec)
    }
    var VN = ON.prototype;
    VN.width = function() {
      return this.vec[0]
    }, VN.height = function() {
      return this.vec[1]
    }, VN.depth = function() {
      return this.vec[2]
    }, VN.x0 = function() {
      return this.base[0]
    }, VN.y0 = function() {
      return this.base[1]
    }, VN.z0 = function() {
      return this.base[2]
    }, VN.x1 = function() {
      return this.max[0]
    }, VN.y1 = function() {
      return this.max[1]
    }, VN.z1 = function() {
      return this.max[2]
    }, VN.translate = function(NN) {
      return tN.add(this.max, this.max, NN), tN.add(this.base, this.base, NN), this
    }, VN.setPosition = function(NN) {
      return tN.add(this.max, NN, this.vec), tN.copy(this.base, NN), this
    }, VN.expand = function(NN) {
      var nN = tN.create(),
        eN = tN.create();
      return tN.max(nN, NN.max, this.max), tN.min(eN, NN.base, this.base), tN.subtract(nN, nN, eN), new ON(eN, nN)
    }, VN.intersects = function(NN) {
      return !(NN.base[0] > this.max[0]) && (!(NN.base[1] > this.max[1]) && (!(NN.base[2] > this.max[2]) && (!(NN.max[0] < this.base[0]) && (!(NN.max[1] < this.base[1]) && !(NN.max[2] < this.base[2])))))
    }, VN.touches = function(NN) {
      var nN = this.union(NN);
      return null !== nN && (0 == nN.width() || 0 == nN.height() || 0 == nN.depth())
    }, VN.union = function(NN) {
      if (!this.intersects(NN)) return null;
      var nN = Math.max(NN.base[0], this.base[0]),
        eN = Math.max(NN.base[1], this.base[1]),
        tN = Math.max(NN.base[2], this.base[2]);
      return new ON([nN, eN, tN], [Math.min(NN.max[0], this.max[0]) - nN, Math.min(NN.max[1], this.max[1]) - eN, Math.min(NN.max[2], this.max[2]) - tN])
    }
  },
  44125: NN => {
    NN.exports = function(NN, nN, eN, tN, ON, VN) {
      var uN = +nN[0],
        KN = +nN[1],
        HN = +nN[2],
        FN = +eN[0],
        fN = +eN[1],
        rN = +eN[2],
        dN = Math.sqrt(FN * FN + fN * fN + rN * rN);
      if (0 === dN) throw new Error("Can't raycast along a zero vector");
      return function(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
        for (var fN = 0, rN = Math.floor, dN = 0 | rN(nN), LN = 0 | rN(eN), BN = 0 | rN(tN), jN = ON > 0 ? 1 : -1, TN = VN > 0 ? 1 : -1, hN = uN > 0 ? 1 : -1, RN = Math.abs(1 / ON), XN = Math.abs(1 / VN), YN = Math.abs(1 / uN), gN = RN < 1 / 0 ? RN * (jN > 0 ? dN + 1 - nN : nN - dN) : 1 / 0, JN = XN < 1 / 0 ? XN * (TN > 0 ? LN + 1 - eN : eN - LN) : 1 / 0, iN = YN < 1 / 0 ? YN * (hN > 0 ? BN + 1 - tN : tN - BN) : 1 / 0, wN = -1; fN <= KN;) {
          var ZN = NN(dN, LN, BN);
          if (ZN) return HN && (HN[0] = nN + fN * ON, HN[1] = eN + fN * VN, HN[2] = tN + fN * uN), FN && (FN[0] = FN[1] = FN[2] = 0, 0 === wN && (FN[0] = -jN), 1 === wN && (FN[1] = -TN), 2 === wN && (FN[2] = -hN)), ZN;
          gN < JN ? gN < iN ? (dN += jN, fN = gN, gN += RN, wN = 0) : (BN += hN, fN = iN, iN += YN, wN = 2) : JN < iN ? (LN += TN, fN = JN, JN += XN, wN = 1) : (BN += hN, fN = iN, iN += YN, wN = 2)
        }
        return HN && (HN[0] = nN + fN * ON, HN[1] = eN + fN * VN, HN[2] = tN + fN * uN), FN && (FN[0] = FN[1] = FN[2] = 0), 0
      }(NN, uN, KN, HN, FN /= dN, fN /= dN, rN /= dN, tN = "undefined" === typeof tN ? 64 : +tN, ON, VN)
    }
  },
  44112: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    class tN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.S_ = !1, this.k_ = !1, this.qT = 30, this.b_ = 0, this.U_ = 100, this.Bh = !1, this.fullscreen = !1, this.pY = function(NN) {}, this.Q_ = function(NN, nN, eN) {}, this.lr = function() {}, this.ZY = function() {}, this.l_ = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(NN) {}, this._data = new ON(nN),
          function(NN) {
            if ("loading" === document.readyState) {
              var nN = () => {
                document.removeEventListener("readystatechange", nN), NN()
              };
              document.addEventListener("readystatechange", nN)
            } else setTimeout(NN, 0)
          }((() => {
            ! function(NN) {
              var nN = NN._data,
                eN = nN.nowObject.now();
              nN.lastTickStarted = eN, nN.lastFrameStarted = eN, nN.lastRenderStarted = eN, nN.frameCB = () => function(NN) {
                var nN = NN._data;
                requestAnimationFrame(nN.frameCB), KN(NN);
                var eN = nN.nowObject.now(),
                  tN = eN - nN.lastFrameStarted;
                if (nN.lastFrameStarted = eN, NN.b_ > 0) {
                  nN.renderAccum += tN;
                  var ON = 1e3 / NN.b_;
                  if (nN.renderAccum < ON) return;
                  nN.renderAccum -= ON, nN.renderAccum > ON && (nN.renderAccum = ON)
                }
                var VN = eN - nN.lastRenderStarted;
                nN.lastRenderStarted = eN;
                var uN = 1e3 / NN.qT,
                  HN = (eN - nN.lastTickStarted) / uN;
                HN < 0 && (HN = 0);
                NN.Q_(VN, HN, uN), setTimeout(KN, 0, NN, !0)
              }(NN), nN.intervalCB = () => KN(NN), requestAnimationFrame(nN.frameCB), nN.pollTime > 0 && (nN.intervalID = setInterval(nN.intervalCB, Math.max(nN.pollTime, 1e3 / NN.qT / 2)))
            }(this),
            function(NN, nN) {
              if (!nN) return;
              var eN = !1,
                tN = !1,
                ON = NN => {
                  if (!!NN !== (eN = nN === document.pointerLockElement))
                    if (NN) {
                      var tN = nN.requestPointerLock();
                      tN && tN.catch && tN.catch((NN => {}))
                    } else document.exitPointerLock()
                },
                VN = NN => {
                  !!NN !== (tN = nN === document.fullscreenElement) && (NN ? nN.requestFullscreen ? nN.requestFullscreen() : nN.webkitRequestFullscreen && nN.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (tN => {
                eN = nN === document.pointerLockElement, NN.l_(eN)
              })), document.addEventListener("fullscreenchange", (eN => {
                tN = nN === document.fullscreenElement, NN.onFullscreenChanged(tN)
              })), document.addEventListener("pointerlockerror", (tN => {
                eN = nN === document.pointerLockElement, NN.onPointerLockError(tN)
              })), Object.defineProperty(NN, "Bh", {
                get: () => eN,
                set: ON
              }), Object.defineProperty(NN, "fullscreen", {
                get: () => tN,
                set: VN
              }), nN.addEventListener("click", (nN => {
                NN.S_ && ON(!0), NN.k_ && VN(!0)
              }));
              var uN = () => NN.ZY();
              if (window.ResizeObserver) {
                new ResizeObserver(uN).observe(nN)
              } else window.addEventListener("resize", uN)
            }(this, NN), this.lr()
          }))
      }
    }

    function ON() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = NN, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var VN = 3,
      uN = 20;

    function KN(NN) {
      for (var nN = NN._data, eN = 1e3 / NN.qT, tN = nN.nowObject.now() + uN, ON = 0; nN.nowObject.now() >= nN.lastTickStarted + eN && nN.nowObject.now() < tN && ++ON <= VN;) NN.pY(eN), nN.lastTickStarted += eN;
      var KN = 5 * (eN + 5),
        HN = nN.nowObject.now();
      if (HN - nN.lastTickStarted > KN)
        for (; HN >= nN.lastTickStarted + eN;) nN.lastTickStarted += eN
    }
  },
  42986: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(42991);
    const ON = (NN, nN, eN) => NN ? NN.getClassName && "Mesh" === NN.getClassName() ? null : !NN.getClassName || "SubMesh" !== NN.getClassName() && "PhysicsBody" !== NN.getClassName() ? NN.clone ? NN.clone() : Array.isArray(NN) ? NN.slice() : eN && "object" === typeof NN ? {
      ...NN
    } : null : NN.clone(nN) : null;
    class VN {
      static DeepCopy(NN, nN, eN, VN) {
        let uN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KN = function(NN) {
          const nN = [];
          do {
            const eN = Object.getOwnPropertyNames(NN);
            for (const NN of eN) - 1 === nN.indexOf(NN) && nN.push(NN)
          } while (NN = Object.getPrototypeOf(NN));
          return nN
        }(NN);
        for (const FN of KN) {
          if ("_" === FN[0] && (!VN || -1 === VN.indexOf(FN))) continue;
          if (FN.endsWith("Observable")) continue;
          if (eN && -1 !== eN.indexOf(FN)) continue;
          const KN = NN[FN],
            fN = typeof KN;
          if ("function" !== fN) try {
            if ("object" === fN)
              if (KN instanceof Uint8Array) nN[FN] = Uint8Array.from(KN);
              else if (KN instanceof Array) {
              if (nN[FN] = [], KN.length > 0)
                if ("object" == typeof KN[0])
                  for (let NN = 0; NN < KN.length; NN++) {
                    const eN = ON(KN[NN], nN, uN); - 1 === nN[FN].indexOf(eN) && nN[FN].push(eN)
                  } else nN[FN] = KN.slice(0)
            } else nN[FN] = ON(KN, nN, uN);
            else nN[FN] = KN
          } catch (HN) {
            tN.c.Warn(HN.message)
          }
        }
      }
    }
  },
  43031: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      g: () => VN,
      h: () => uN,
      l: () => KN
    });
    var tN = eN(41365);
    class ON {
      constructor(NN, nN, eN) {
        this.gradient = NN, this.color1 = nN, this.color2 = eN
      }
      getColorToRef(NN) {
        this.color2 ? tN.f.LerpToRef(this.color1, this.color2, Math.random(), NN) : NN.bS(this.color1)
      }
    }
    class VN {
      constructor(NN, nN) {
        this.gradient = NN, this.color = nN
      }
    }
    class uN {
      constructor(NN, nN, eN) {
        this.gradient = NN, this.factor1 = nN, this.factor2 = eN
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class KN {
      static GetCurrentGradient(NN, nN, eN) {
        if (nN[0].gradient > NN) return void eN(nN[0], nN[0], 1);
        for (let ON = 0; ON < nN.length - 1; ON++) {
          const tN = nN[ON],
            VN = nN[ON + 1];
          if (NN >= tN.gradient && NN <= VN.gradient) {
            return void eN(tN, VN, (NN - tN.gradient) / (VN.gradient - tN.gradient))
          }
        }
        const tN = nN.length - 1;
        eN(nN[tN], nN[tN], 1)
      }
    }
  },
  42991: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      static _CheckLimit(NN, nN) {
        let eN = tN._LogLimitOutputs[NN];
        return eN ? eN.current++ : (eN = {
          limit: nN,
          current: 1
        }, tN._LogLimitOutputs[NN] = eN), eN.current <= eN.limit
      }
      static _GenerateLimitMessage(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = tN._LogLimitOutputs[NN];
        if (!eN || !tN.MessageLimitReached) return;
        const ON = this._Levels[nN];
        eN.current === eN.limit && tN[ON.name](tN.MessageLimitReached.replace(/%LIMIT%/g, "" + eN.limit).replace(/%TYPE%/g, ON.name ?? ""))
      }
      static _AddLogEntry(NN) {
        tN._LogCache = NN + tN._LogCache, tN.OnNewCacheEntry && tN.OnNewCacheEntry(NN)
      }
      static _FormatMessage(NN) {
        const nN = NN => NN < 10 ? "0" + NN : "" + NN,
          eN = new Date;
        return "[" + nN(eN.getHours()) + ":" + nN(eN.getMinutes()) + ":" + nN(eN.getSeconds()) + "]: " + NN
      }
      static _LogDisabled(NN, nN) {}
      static _LogEnabled() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const ON = Array.isArray(nN) ? nN[0] : nN;
        if (void 0 !== eN && !tN._CheckLimit(ON, eN)) return;
        const VN = tN._FormatMessage(ON),
          uN = this._Levels[NN],
          KN = Array.isArray(nN) ? nN.slice(1) : [];
        uN.logFunc && uN.logFunc("BJS - " + VN, ...KN);
        const HN = `<div style='color:${uN.color}'>${VN}</div><br>`;
        tN._AddLogEntry(HN), tN._GenerateLimitMessage(ON, NN)
      }
      static get LogCache() {
        return tN._LogCache
      }
      static ClearLogCache() {
        tN._LogCache = "", tN._LogLimitOutputs = {}, tN.errorsCount = 0
      }
      static set LogLevels(NN) {
        tN.Log = tN._LogDisabled, tN.Warn = tN._LogDisabled, tN.Error = tN._LogDisabled;
        const nN = [tN.MessageLogLevel, tN.WarningLogLevel, tN.ErrorLogLevel];
        for (const eN of nN)
          if ((NN & eN) === eN) {
            const NN = this._Levels[eN];
            tN[NN.name] = tN._LogEnabled.bind(tN, eN)
          }
      }
    }
    tN.NoneLogLevel = 0, tN.MessageLogLevel = 1, tN.WarningLogLevel = 2, tN.ErrorLogLevel = 4, tN.AllLogLevel = 7, tN.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tN._LogCache = "", tN._LogLimitOutputs = {}, tN._Levels = [{}, {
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
    }], tN.errorsCount = 0, tN.Log = tN._LogEnabled.bind(tN, tN.MessageLogLevel), tN.Warn = tN._LogEnabled.bind(tN, tN.WarningLogLevel), tN.Error = tN._LogEnabled.bind(tN, tN.ErrorLogLevel)
  },
  43033: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(41256),
      ON = eN(41289),
      VN = eN(42986);
    class uN {
      constructor() {
        this.direction1 = new tN.q(0, 1, 0), this.direction2 = new tN.q(0, 1, 0), this.minEmitBox = new tN.q(-.5, -.5, -.5), this.maxEmitBox = new tN.q(.5, .5, .5)
      }
      startDirectionFunction(NN, nN, eN, VN) {
        const uN = (0, ON.RandomRange)(this.direction1.x, this.direction2.x),
          KN = (0, ON.RandomRange)(this.direction1.y, this.direction2.y),
          HN = (0, ON.RandomRange)(this.direction1.z, this.direction2.z);
        if (VN) return nN.x = uN, nN.y = KN, void(nN.z = HN);
        tN.q.TransformNormalFromFloatsToRef(uN, KN, HN, NN, nN)
      }
      startPositionFunction(NN, nN, eN, VN) {
        const uN = (0, ON.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          KN = (0, ON.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          HN = (0, ON.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (VN) return nN.x = uN, nN.y = KN, void(nN.z = HN);
        tN.q.TransformCoordinatesFromFloatsToRef(uN, KN, HN, NN, nN)
      }
      clone() {
        const NN = new uN;
        return VN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setVector3("direction1", this.direction1), NN.setVector3("direction2", this.direction2), NN.setVector3("minEmitBox", this.minEmitBox), NN.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(NN) {
        NN.addUniform("direction1", 3), NN.addUniform("direction2", 3), NN.addUniform("minEmitBox", 3), NN.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.direction1 = this.direction1.muN(), NN.direction2 = this.direction2.muN(), NN.minEmitBox = this.minEmitBox.muN(), NN.maxEmitBox = this.maxEmitBox.muN(), NN
      }
      parse(NN) {
        tN.q.FromArrayToRef(NN.direction1, 0, this.direction1), tN.q.FromArrayToRef(NN.direction2, 0, this.direction2), tN.q.FromArrayToRef(NN.minEmitBox, 0, this.minEmitBox), tN.q.FromArrayToRef(NN.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42983: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      e: () => uN
    });
    var tN = eN(41256),
      ON = eN(41289),
      VN = eN(42986);
    class uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = NN, this.height = nN, this.radiusRange = eN, this.directionRandomizer = ON, this._tempVector = tN.q.Zero()
      }
      startDirectionFunction(NN, nN, eN, VN, uN) {
        eN.position.subtractToRef(NN.getTranslation(), this._tempVector), this._tempVector.normalize(), tN.q.TransformNormalToRef(this._tempVector, uN, this._tempVector);
        const KN = (0, ON.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let HN = Math.atan2(this._tempVector.x, this._tempVector.z);
        HN += (0, ON.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = KN, this._tempVector.x = Math.sin(HN), this._tempVector.z = Math.cos(HN), this._tempVector.normalize(), VN ? nN.bS(this._tempVector) : tN.q.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, NN, nN)
      }
      startPositionFunction(NN, nN, eN, VN) {
        const uN = (0, ON.RandomRange)(-this.height / 2, this.height / 2),
          KN = (0, ON.RandomRange)(0, 2 * Math.PI),
          HN = (0, ON.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          FN = Math.sqrt(HN) * this.radius,
          fN = FN * Math.cos(KN),
          rN = FN * Math.sin(KN);
        VN ? nN.RtN(fN, uN, rN) : tN.q.TransformCoordinatesFromFloatsToRef(fN, uN, rN, NN, nN)
      }
      clone() {
        const NN = new uN(this.radius, this.directionRandomizer);
        return VN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setFloat("radius", this.radius), NN.setFloat("height", this.height), NN.setFloat("radiusRange", this.radiusRange), NN.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(NN) {
        NN.addUniform("radius", 1), NN.addUniform("height", 1), NN.addUniform("radiusRange", 1), NN.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const NN = {};
        return NN.type = this.getClassName(), NN.radius = this.radius, NN.height = this.height, NN.radiusRange = this.radiusRange, NN.directionRandomizer = this.directionRandomizer, NN
      }
      parse(NN) {
        this.radius = NN.radius, this.height = NN.height, this.radiusRange = NN.radiusRange, this.directionRandomizer = NN.directionRandomizer
      }
    }
    class KN extends uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tN.q(0, 1, 0),
          VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tN.q(0, 1, 0);
        super(NN, nN, eN), this.direction1 = ON, this.direction2 = VN
      }
      startDirectionFunction(NN, nN, eN, VN) {
        const uN = (0, ON.RandomRange)(this.direction1.x, this.direction2.x),
          KN = (0, ON.RandomRange)(this.direction1.y, this.direction2.y),
          HN = (0, ON.RandomRange)(this.direction1.z, this.direction2.z);
        VN ? nN.RtN(uN, KN, HN) : tN.q.TransformNormalFromFloatsToRef(uN, KN, HN, NN, nN)
      }
      clone() {
        const NN = new KN(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return VN.d.DeepCopy(this, NN), NN
      }
      applyToShader(NN) {
        NN.setFloat("radius", this.radius), NN.setFloat("height", this.height), NN.setFloat("radiusRange", this.radiusRange), NN.setVector3("direction1", this.direction1), NN.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(NN) {
        NN.addUniform("radius", 1), NN.addUniform("height", 1), NN.addUniform("radiusRange", 1), NN.addUniform("direction1", 3), NN.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const NN = super.serialize();
        return NN.direction1 = this.direction1.muN(), NN.direction2 = this.direction2.muN(), NN
      }
      parse(NN) {
        super.parse(NN), tN.q.FromArrayToRef(NN.direction1, 0, this.direction1), tN.q.FromArrayToRef(NN.direction2, 0, this.direction2)
      }
    }
  },
  43101: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => rN
    });
    const tN = .5 * (Math.sqrt(3) - 1),
      ON = (3 - Math.sqrt(3)) / 6,
      VN = 1 / 3,
      uN = 1 / 6,
      KN = (Math.sqrt(5) - 1) / 4,
      HN = (5 - Math.sqrt(5)) / 20,
      FN = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      fN = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const rN = class {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const nN = "function" == typeof NN ? NN : function(NN) {
          let nN = 0,
            eN = 0,
            tN = 0,
            ON = 1;
          const VN = function() {
            let NN = 4022871197;
            return function(nN) {
              nN = nN.toString();
              for (let eN = 0; eN < nN.length; eN++) {
                NN += nN.charCodeAt(eN);
                let tN = .02519603282416938 * NN;
                NN = tN >>> 0, tN -= NN, tN *= NN, NN = tN >>> 0, tN -= NN, NN += 4294967296 * tN
              }
              return 2.3283064365386963e-10 * (NN >>> 0)
            }
          }();
          nN = VN(" "), eN = VN(" "), tN = VN(" "), nN -= VN(NN), nN < 0 && (nN += 1);
          eN -= VN(NN), eN < 0 && (eN += 1);
          tN -= VN(NN), tN < 0 && (tN += 1);
          return function() {
            const NN = 2091639 * nN + 2.3283064365386963e-10 * ON;
            return nN = eN, eN = tN, tN = NN - (ON = 0 | NN)
          }
        }(NN);
        this.p = function(NN) {
          const nN = new Uint8Array(256);
          for (let eN = 0; eN < 256; eN++) nN[eN] = eN;
          for (let eN = 0; eN < 255; eN++) {
            const tN = eN + ~~(NN() * (256 - eN)),
              ON = nN[eN];
            nN[eN] = nN[tN], nN[tN] = ON
          }
          return nN
        }(nN), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let eN = 0; eN < 512; eN++) this.perm[eN] = this.p[255 & eN], this.permMod12[eN] = this.perm[eN] % 12
      }
      noise2D(NN, nN) {
        const eN = this.permMod12,
          VN = this.perm;
        let uN = 0,
          KN = 0,
          HN = 0;
        const fN = (NN + nN) * tN,
          rN = Math.floor(NN + fN),
          dN = Math.floor(nN + fN),
          LN = (rN + dN) * ON,
          BN = NN - (rN - LN),
          jN = nN - (dN - LN);
        let TN, hN;
        BN > jN ? (TN = 1, hN = 0) : (TN = 0, hN = 1);
        const RN = BN - TN + ON,
          XN = jN - hN + ON,
          YN = BN - 1 + 2 * ON,
          gN = jN - 1 + 2 * ON,
          JN = 255 & rN,
          iN = 255 & dN;
        let wN = .5 - BN * BN - jN * jN;
        if (wN >= 0) {
          const NN = 3 * eN[JN + VN[iN]];
          wN *= wN, uN = wN * wN * (FN[NN] * BN + FN[NN + 1] * jN)
        }
        let ZN = .5 - RN * RN - XN * XN;
        if (ZN >= 0) {
          const NN = 3 * eN[JN + TN + VN[iN + hN]];
          ZN *= ZN, KN = ZN * ZN * (FN[NN] * RN + FN[NN + 1] * XN)
        }
        let bN = .5 - YN * YN - gN * gN;
        if (bN >= 0) {
          const NN = 3 * eN[JN + 1 + VN[iN + 1]];
          bN *= bN, HN = bN * bN * (FN[NN] * YN + FN[NN + 1] * gN)
        }
        return 70 * (uN + KN + HN)
      }
      noise3D(NN, nN, eN) {
        const tN = this.permMod12,
          ON = this.perm;
        let KN, HN, fN, rN;
        const dN = (NN + nN + eN) * VN,
          LN = Math.floor(NN + dN),
          BN = Math.floor(nN + dN),
          jN = Math.floor(eN + dN),
          TN = (LN + BN + jN) * uN,
          hN = NN - (LN - TN),
          RN = nN - (BN - TN),
          XN = eN - (jN - TN);
        let YN, gN, JN, iN, wN, ZN;
        hN >= RN ? RN >= XN ? (YN = 1, gN = 0, JN = 0, iN = 1, wN = 1, ZN = 0) : hN >= XN ? (YN = 1, gN = 0, JN = 0, iN = 1, wN = 0, ZN = 1) : (YN = 0, gN = 0, JN = 1, iN = 1, wN = 0, ZN = 1) : RN < XN ? (YN = 0, gN = 0, JN = 1, iN = 0, wN = 1, ZN = 1) : hN < XN ? (YN = 0, gN = 1, JN = 0, iN = 0, wN = 1, ZN = 1) : (YN = 0, gN = 1, JN = 0, iN = 1, wN = 1, ZN = 0);
        const bN = hN - YN + uN,
          GN = RN - gN + uN,
          sN = XN - JN + uN,
          cN = hN - iN + 2 * uN,
          oN = RN - wN + 2 * uN,
          yN = XN - ZN + 2 * uN,
          CN = hN - 1 + .5,
          MN = RN - 1 + .5,
          DN = XN - 1 + .5,
          pN = 255 & LN,
          vN = 255 & BN,
          IN = 255 & jN;
        let SN = .6 - hN * hN - RN * RN - XN * XN;
        if (SN < 0) KN = 0;
        else {
          const NN = 3 * tN[pN + ON[vN + ON[IN]]];
          SN *= SN, KN = SN * SN * (FN[NN] * hN + FN[NN + 1] * RN + FN[NN + 2] * XN)
        }
        let kN = .6 - bN * bN - GN * GN - sN * sN;
        if (kN < 0) HN = 0;
        else {
          const NN = 3 * tN[pN + YN + ON[vN + gN + ON[IN + JN]]];
          kN *= kN, HN = kN * kN * (FN[NN] * bN + FN[NN + 1] * GN + FN[NN + 2] * sN)
        }
        let UN = .6 - cN * cN - oN * oN - yN * yN;
        if (UN < 0) fN = 0;
        else {
          const NN = 3 * tN[pN + iN + ON[vN + wN + ON[IN + ZN]]];
          UN *= UN, fN = UN * UN * (FN[NN] * cN + FN[NN + 1] * oN + FN[NN + 2] * yN)
        }
        let QN = .6 - CN * CN - MN * MN - DN * DN;
        if (QN < 0) rN = 0;
        else {
          const NN = 3 * tN[pN + 1 + ON[vN + 1 + ON[IN + 1]]];
          QN *= QN, rN = QN * QN * (FN[NN] * CN + FN[NN + 1] * MN + FN[NN + 2] * DN)
        }
        return 32 * (KN + HN + fN + rN)
      }
      noise4D(NN, nN, eN, tN) {
        const ON = this.perm;
        let VN, uN, FN, rN, dN;
        const LN = (NN + nN + eN + tN) * KN,
          BN = Math.floor(NN + LN),
          jN = Math.floor(nN + LN),
          TN = Math.floor(eN + LN),
          hN = Math.floor(tN + LN),
          RN = (BN + jN + TN + hN) * HN,
          XN = NN - (BN - RN),
          YN = nN - (jN - RN),
          gN = eN - (TN - RN),
          JN = tN - (hN - RN);
        let iN = 0,
          wN = 0,
          ZN = 0,
          bN = 0;
        XN > YN ? iN++ : wN++, XN > gN ? iN++ : ZN++, XN > JN ? iN++ : bN++, YN > gN ? wN++ : ZN++, YN > JN ? wN++ : bN++, gN > JN ? ZN++ : bN++;
        const GN = iN >= 3 ? 1 : 0,
          sN = wN >= 3 ? 1 : 0,
          cN = ZN >= 3 ? 1 : 0,
          oN = bN >= 3 ? 1 : 0,
          yN = iN >= 2 ? 1 : 0,
          CN = wN >= 2 ? 1 : 0,
          MN = ZN >= 2 ? 1 : 0,
          DN = bN >= 2 ? 1 : 0,
          pN = iN >= 1 ? 1 : 0,
          vN = wN >= 1 ? 1 : 0,
          IN = ZN >= 1 ? 1 : 0,
          SN = bN >= 1 ? 1 : 0,
          kN = XN - GN + HN,
          UN = YN - sN + HN,
          QN = gN - cN + HN,
          lN = JN - oN + HN,
          xN = XN - yN + 2 * HN,
          aN = YN - CN + 2 * HN,
          PN = gN - MN + 2 * HN,
          EN = JN - DN + 2 * HN,
          mN = XN - pN + 3 * HN,
          WN = YN - vN + 3 * HN,
          zN = gN - IN + 3 * HN,
          qN = JN - SN + 3 * HN,
          AN = XN - 1 + 4 * HN,
          Nn = YN - 1 + 4 * HN,
          nn = gN - 1 + 4 * HN,
          en = JN - 1 + 4 * HN,
          tn = 255 & BN,
          On = 255 & jN,
          Vn = 255 & TN,
          un = 255 & hN;
        let Kn = .6 - XN * XN - YN * YN - gN * gN - JN * JN;
        if (Kn < 0) VN = 0;
        else {
          const NN = ON[tn + ON[On + ON[Vn + ON[un]]]] % 32 * 4;
          Kn *= Kn, VN = Kn * Kn * (fN[NN] * XN + fN[NN + 1] * YN + fN[NN + 2] * gN + fN[NN + 3] * JN)
        }
        let Hn = .6 - kN * kN - UN * UN - QN * QN - lN * lN;
        if (Hn < 0) uN = 0;
        else {
          const NN = ON[tn + GN + ON[On + sN + ON[Vn + cN + ON[un + oN]]]] % 32 * 4;
          Hn *= Hn, uN = Hn * Hn * (fN[NN] * kN + fN[NN + 1] * UN + fN[NN + 2] * QN + fN[NN + 3] * lN)
        }
        let Fn = .6 - xN * xN - aN * aN - PN * PN - EN * EN;
        if (Fn < 0) FN = 0;
        else {
          const NN = ON[tn + yN + ON[On + CN + ON[Vn + MN + ON[un + DN]]]] % 32 * 4;
          Fn *= Fn, FN = Fn * Fn * (fN[NN] * xN + fN[NN + 1] * aN + fN[NN + 2] * PN + fN[NN + 3] * EN)
        }
        let fn = .6 - mN * mN - WN * WN - zN * zN - qN * qN;
        if (fn < 0) rN = 0;
        else {
          const NN = ON[tn + pN + ON[On + vN + ON[Vn + IN + ON[un + SN]]]] % 32 * 4;
          fn *= fn, rN = fn * fn * (fN[NN] * mN + fN[NN + 1] * WN + fN[NN + 2] * zN + fN[NN + 3] * qN)
        }
        let rn = .6 - AN * AN - Nn * Nn - nn * nn - en * en;
        if (rn < 0) dN = 0;
        else {
          const NN = ON[tn + 1 + ON[On + 1 + ON[Vn + 1 + ON[un + 1]]]] % 32 * 4;
          rn *= rn, dN = rn * rn * (fN[NN] * AN + fN[NN + 1] * Nn + fN[NN + 2] * nn + fN[NN + 3] * en)
        }
        return 27 * (VN + uN + FN + rN + dN)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);