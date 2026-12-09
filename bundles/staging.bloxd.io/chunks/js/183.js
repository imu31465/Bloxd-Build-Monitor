export const id = 183;
export const ids = [183];
export const modules = {
  10142: (ee, Qe) => {
    var je = "trophy",
      le = [127942],
      Me = "f091",
      ae = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    Qe.d = {
      prefix: "fas",
      iconName: je,
      icon: [512, 512, le, Me, ae]
    }, Qe.e = Qe.d
  },
  43799: (ee, Qe, je) => {
    ee.exports = Me;
    var le = je(458);

    function Me(ee, Qe) {
      if (!(this instanceof Me)) return new Me(ee, Qe);
      var je = le.create();
      le.add(je, ee, Qe), this.base = le.min(le.create(), ee, je), this.vec = le.clone(Qe), this.max = le.max(le.create(), ee, je), this.mag = le.length(this.vec)
    }
    var ae = Me.prototype;
    ae.width = function() {
      return this.vec[0]
    }, ae.height = function() {
      return this.vec[1]
    }, ae.depth = function() {
      return this.vec[2]
    }, ae.x0 = function() {
      return this.base[0]
    }, ae.y0 = function() {
      return this.base[1]
    }, ae.z0 = function() {
      return this.base[2]
    }, ae.x1 = function() {
      return this.max[0]
    }, ae.y1 = function() {
      return this.max[1]
    }, ae.z1 = function() {
      return this.max[2]
    }, ae.translate = function(ee) {
      return le.add(this.max, this.max, ee), le.add(this.base, this.base, ee), this
    }, ae.setPosition = function(ee) {
      return le.add(this.max, ee, this.vec), le.copy(this.base, ee), this
    }, ae.expand = function(ee) {
      var Qe = le.create(),
        je = le.create();
      return le.max(Qe, ee.max, this.max), le.min(je, ee.base, this.base), le.subtract(Qe, Qe, je), new Me(je, Qe)
    }, ae.intersects = function(ee) {
      return !(ee.base[0] > this.max[0]) && (!(ee.base[1] > this.max[1]) && (!(ee.base[2] > this.max[2]) && (!(ee.max[0] < this.base[0]) && (!(ee.max[1] < this.base[1]) && !(ee.max[2] < this.base[2])))))
    }, ae.touches = function(ee) {
      var Qe = this.union(ee);
      return null !== Qe && (0 == Qe.width() || 0 == Qe.height() || 0 == Qe.depth())
    }, ae.union = function(ee) {
      if (!this.intersects(ee)) return null;
      var Qe = Math.max(ee.base[0], this.base[0]),
        je = Math.max(ee.base[1], this.base[1]),
        le = Math.max(ee.base[2], this.base[2]);
      return new Me([Qe, je, le], [Math.min(ee.max[0], this.max[0]) - Qe, Math.min(ee.max[1], this.max[1]) - je, Math.min(ee.max[2], this.max[2]) - le])
    }
  },
  43793: ee => {
    ee.exports = function(ee, Qe, je, le, Me, ae) {
      var Re = +Qe[0],
        ne = +Qe[1],
        Ye = +Qe[2],
        re = +je[0],
        oe = +je[1],
        Ke = +je[2],
        ie = Math.sqrt(re * re + oe * oe + Ke * Ke);
      if (0 === ie) throw new Error("Can't raycast along a zero vector");
      return function(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
        for (var oe = 0, Ke = Math.floor, ie = 0 | Ke(Qe), Ae = 0 | Ke(je), we = 0 | Ke(le), fe = Me > 0 ? 1 : -1, Ne = ae > 0 ? 1 : -1, Pe = Re > 0 ? 1 : -1, me = Math.abs(1 / Me), pe = Math.abs(1 / ae), ce = Math.abs(1 / Re), ve = me < 1 / 0 ? me * (fe > 0 ? ie + 1 - Qe : Qe - ie) : 1 / 0, Se = pe < 1 / 0 ? pe * (Ne > 0 ? Ae + 1 - je : je - Ae) : 1 / 0, he = ce < 1 / 0 ? ce * (Pe > 0 ? we + 1 - le : le - we) : 1 / 0, Ge = -1; oe <= ne;) {
          var Fe = ee(ie, Ae, we);
          if (Fe) return Ye && (Ye[0] = Qe + oe * Me, Ye[1] = je + oe * ae, Ye[2] = le + oe * Re), re && (re[0] = re[1] = re[2] = 0, 0 === Ge && (re[0] = -fe), 1 === Ge && (re[1] = -Ne), 2 === Ge && (re[2] = -Pe)), Fe;
          ve < Se ? ve < he ? (ie += fe, oe = ve, ve += me, Ge = 0) : (we += Pe, oe = he, he += ce, Ge = 2) : Se < he ? (Ae += Ne, oe = Se, Se += pe, Ge = 1) : (we += Pe, oe = he, he += ce, Ge = 2)
        }
        return Ye && (Ye[0] = Qe + oe * Me, Ye[1] = je + oe * ae, Ye[2] = le + oe * Re), re && (re[0] = re[1] = re[2] = 0), 0
      }(ee, Re, ne, Ye, re /= ie, oe /= ie, Ke /= ie, le = "undefined" === typeof le ? 64 : +le, Me, ae)
    }
  },
  43775: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.K4 = !1, this.f4 = !1, this.QP = 30, this.bD = 0, this.q4 = 100, this.mP = !1, this.fullscreen = !1, this.QG = function(ee) {}, this.O4 = function(ee, Qe, je) {}, this.bK = function() {}, this.kS = function() {}, this.E1 = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(ee) {}, this._data = new Me(Qe),
          function(ee) {
            if ("loading" === document.readyState) {
              var Qe = () => {
                document.removeEventListener("readystatechange", Qe), ee()
              };
              document.addEventListener("readystatechange", Qe)
            } else setTimeout(ee, 0)
          }((() => {
            ! function(ee) {
              var Qe = ee._data,
                je = Qe.nowObject.now();
              Qe.lastTickStarted = je, Qe.lastFrameStarted = je, Qe.lastRenderStarted = je, Qe.frameCB = () => function(ee) {
                var Qe = ee._data;
                requestAnimationFrame(Qe.frameCB), ne(ee);
                var je = Qe.nowObject.now(),
                  le = je - Qe.lastFrameStarted;
                if (Qe.lastFrameStarted = je, ee.bD > 0) {
                  Qe.renderAccum += le;
                  var Me = 1e3 / ee.bD;
                  if (Qe.renderAccum < Me) return;
                  Qe.renderAccum -= Me, Qe.renderAccum > Me && (Qe.renderAccum = Me)
                }
                var ae = je - Qe.lastRenderStarted;
                Qe.lastRenderStarted = je;
                var Re = 1e3 / ee.QP,
                  Ye = (je - Qe.lastTickStarted) / Re;
                Ye < 0 && (Ye = 0);
                ee.O4(ae, Ye, Re), setTimeout(ne, 0, ee, !0)
              }(ee), Qe.intervalCB = () => ne(ee), requestAnimationFrame(Qe.frameCB), Qe.pollTime > 0 && (Qe.intervalID = setInterval(Qe.intervalCB, Math.max(Qe.pollTime, 1e3 / ee.QP / 2)))
            }(this),
            function(ee, Qe) {
              if (!Qe) return;
              var je = !1,
                le = !1,
                Me = ee => {
                  if (!!ee !== (je = Qe === document.pointerLockElement))
                    if (ee) {
                      var le = Qe.requestPointerLock();
                      le && le.catch && le.catch((ee => {}))
                    } else document.exitPointerLock()
                },
                ae = ee => {
                  !!ee !== (le = Qe === document.fullscreenElement) && (ee ? Qe.requestFullscreen ? Qe.requestFullscreen() : Qe.webkitRequestFullscreen && Qe.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (le => {
                je = Qe === document.pointerLockElement, ee.E1(je)
              })), document.addEventListener("fullscreenchange", (je => {
                le = Qe === document.fullscreenElement, ee.onFullscreenChanged(le)
              })), document.addEventListener("pointerlockerror", (le => {
                je = Qe === document.pointerLockElement, ee.onPointerLockError(le)
              })), Object.defineProperty(ee, "mP", {
                get: () => je,
                set: Me
              }), Object.defineProperty(ee, "fullscreen", {
                get: () => le,
                set: ae
              }), Qe.addEventListener("click", (Qe => {
                ee.K4 && Me(!0), ee.f4 && ae(!0)
              }));
              var Re = () => ee.kS();
              if (window.ResizeObserver) {
                new ResizeObserver(Re).observe(Qe)
              } else window.addEventListener("resize", Re)
            }(this, ee), this.bK()
          }))
      }
    }

    function Me() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = ee, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var ae = 3,
      Re = 20;

    function ne(ee) {
      for (var Qe = ee._data, je = 1e3 / ee.QP, le = Qe.nowObject.now() + Re, Me = 0; Qe.nowObject.now() >= Qe.lastTickStarted + je && Qe.nowObject.now() < le && ++Me <= ae;) ee.QG(je), Qe.lastTickStarted += je;
      var ne = 5 * (je + 5),
        Ye = Qe.nowObject.now();
      if (Ye - Qe.lastTickStarted > ne)
        for (; Ye >= Qe.lastTickStarted + je;) Qe.lastTickStarted += je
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
  42697: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      c: () => ae,
      e: () => Re,
      h: () => ne
    });
    var le = je(41046);
    class Me {
      constructor(ee, Qe, je) {
        this.gradient = ee, this.color1 = Qe, this.color2 = je
      }
      getColorToRef(ee) {
        this.color2 ? le.h.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.fC(this.color1)
      }
    }
    class ae {
      constructor(ee, Qe) {
        this.gradient = ee, this.color = Qe
      }
    }
    class Re {
      constructor(ee, Qe, je) {
        this.gradient = ee, this.factor1 = Qe, this.factor2 = je
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class ne {
      static GetCurrentGradient(ee, Qe, je) {
        if (Qe[0].gradient > ee) return void je(Qe[0], Qe[0], 1);
        for (let Me = 0; Me < Qe.length - 1; Me++) {
          const le = Qe[Me],
            ae = Qe[Me + 1];
          if (ee >= le.gradient && ee <= ae.gradient) {
            return void je(le, ae, (ee - le.gradient) / (ae.gradient - le.gradient))
          }
        }
        const le = Qe.length - 1;
        je(Qe[le], Qe[le], 1)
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
  },
  42705: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(40916),
      Me = je(40951),
      ae = je(42664);
    class Re {
      constructor() {
        this.direction1 = new le.q(0, 1, 0), this.direction2 = new le.q(0, 1, 0), this.minEmitBox = new le.q(-.5, -.5, -.5), this.maxEmitBox = new le.q(.5, .5, .5)
      }
      startDirectionFunction(ee, Qe, je, ae) {
        const Re = (0, Me.RandomRange)(this.direction1.x, this.direction2.x),
          ne = (0, Me.RandomRange)(this.direction1.y, this.direction2.y),
          Ye = (0, Me.RandomRange)(this.direction1.z, this.direction2.z);
        if (ae) return Qe.x = Re, Qe.y = ne, void(Qe.z = Ye);
        le.q.TransformNormalFromFloatsToRef(Re, ne, Ye, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, ae) {
        const Re = (0, Me.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          ne = (0, Me.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Ye = (0, Me.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (ae) return Qe.x = Re, Qe.y = ne, void(Qe.z = Ye);
        le.q.TransformCoordinatesFromFloatsToRef(Re, ne, Ye, ee, Qe)
      }
      clone() {
        const ee = new Re;
        return ae.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setVector3("direction1", this.direction1), ee.setVector3("direction2", this.direction2), ee.setVector3("minEmitBox", this.minEmitBox), ee.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(ee) {
        ee.addUniform("direction1", 3), ee.addUniform("direction2", 3), ee.addUniform("minEmitBox", 3), ee.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.XRe(), ee.direction2 = this.direction2.XRe(), ee.minEmitBox = this.minEmitBox.XRe(), ee.maxEmitBox = this.maxEmitBox.XRe(), ee
      }
      parse(ee) {
        le.q.FromArrayToRef(ee.direction1, 0, this.direction1), le.q.FromArrayToRef(ee.direction2, 0, this.direction2), le.q.FromArrayToRef(ee.minEmitBox, 0, this.minEmitBox), le.q.FromArrayToRef(ee.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42659: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      c: () => Re
    });
    var le = je(40916),
      Me = je(40951),
      ae = je(42664);
    class Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ee, this.height = Qe, this.radiusRange = je, this.directionRandomizer = Me, this._tempVector = le.q.Zero()
      }
      startDirectionFunction(ee, Qe, je, ae, Re) {
        je.position.subtractToRef(ee.getTranslation(), this._tempVector), this._tempVector.normalize(), le.q.TransformNormalToRef(this._tempVector, Re, this._tempVector);
        const ne = (0, Me.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Ye = Math.atan2(this._tempVector.x, this._tempVector.z);
        Ye += (0, Me.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = ne, this._tempVector.x = Math.sin(Ye), this._tempVector.z = Math.cos(Ye), this._tempVector.normalize(), ae ? Qe.fC(this._tempVector) : le.q.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, ae) {
        const Re = (0, Me.RandomRange)(-this.height / 2, this.height / 2),
          ne = (0, Me.RandomRange)(0, 2 * Math.PI),
          Ye = (0, Me.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          re = Math.sqrt(Ye) * this.radius,
          oe = re * Math.cos(ne),
          Ke = re * Math.sin(ne);
        ae ? Qe.fle(oe, Re, Ke) : le.q.TransformCoordinatesFromFloatsToRef(oe, Re, Ke, ee, Qe)
      }
      clone() {
        const ee = new Re(this.radius, this.directionRandomizer);
        return ae.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setFloat("radius", this.radius), ee.setFloat("height", this.height), ee.setFloat("radiusRange", this.radiusRange), ee.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ee) {
        ee.addUniform("radius", 1), ee.addUniform("height", 1), ee.addUniform("radiusRange", 1), ee.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.radius = this.radius, ee.height = this.height, ee.radiusRange = this.radiusRange, ee.directionRandomizer = this.directionRandomizer, ee
      }
      parse(ee) {
        this.radius = ee.radius, this.height = ee.height, this.radiusRange = ee.radiusRange, this.directionRandomizer = ee.directionRandomizer
      }
    }
    class ne extends Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new le.q(0, 1, 0),
          ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new le.q(0, 1, 0);
        super(ee, Qe, je), this.direction1 = Me, this.direction2 = ae
      }
      startDirectionFunction(ee, Qe, je, ae) {
        const Re = (0, Me.RandomRange)(this.direction1.x, this.direction2.x),
          ne = (0, Me.RandomRange)(this.direction1.y, this.direction2.y),
          Ye = (0, Me.RandomRange)(this.direction1.z, this.direction2.z);
        ae ? Qe.fle(Re, ne, Ye) : le.q.TransformNormalFromFloatsToRef(Re, ne, Ye, ee, Qe)
      }
      clone() {
        const ee = new ne(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return ae.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setFloat("radius", this.radius), ee.setFloat("height", this.height), ee.setFloat("radiusRange", this.radiusRange), ee.setVector3("direction1", this.direction1), ee.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ee) {
        ee.addUniform("radius", 1), ee.addUniform("height", 1), ee.addUniform("radiusRange", 1), ee.addUniform("direction1", 3), ee.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const ee = super.serialize();
        return ee.direction1 = this.direction1.XRe(), ee.direction2 = this.direction2.XRe(), ee
      }
      parse(ee) {
        super.parse(ee), le.q.FromArrayToRef(ee.direction1, 0, this.direction1), le.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
  },
  42784: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke
    });
    const le = .5 * (Math.sqrt(3) - 1),
      Me = (3 - Math.sqrt(3)) / 6,
      ae = 1 / 3,
      Re = 1 / 6,
      ne = (Math.sqrt(5) - 1) / 4,
      Ye = (5 - Math.sqrt(5)) / 20,
      re = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      oe = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Ke = class {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const Qe = "function" == typeof ee ? ee : function(ee) {
          let Qe = 0,
            je = 0,
            le = 0,
            Me = 1;
          const ae = function() {
            let ee = 4022871197;
            return function(Qe) {
              Qe = Qe.toString();
              for (let je = 0; je < Qe.length; je++) {
                ee += Qe.charCodeAt(je);
                let le = .02519603282416938 * ee;
                ee = le >>> 0, le -= ee, le *= ee, ee = le >>> 0, le -= ee, ee += 4294967296 * le
              }
              return 2.3283064365386963e-10 * (ee >>> 0)
            }
          }();
          Qe = ae(" "), je = ae(" "), le = ae(" "), Qe -= ae(ee), Qe < 0 && (Qe += 1);
          je -= ae(ee), je < 0 && (je += 1);
          le -= ae(ee), le < 0 && (le += 1);
          return function() {
            const ee = 2091639 * Qe + 2.3283064365386963e-10 * Me;
            return Qe = je, je = le, le = ee - (Me = 0 | ee)
          }
        }(ee);
        this.p = function(ee) {
          const Qe = new Uint8Array(256);
          for (let je = 0; je < 256; je++) Qe[je] = je;
          for (let je = 0; je < 255; je++) {
            const le = je + ~~(ee() * (256 - je)),
              Me = Qe[je];
            Qe[je] = Qe[le], Qe[le] = Me
          }
          return Qe
        }(Qe), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let je = 0; je < 512; je++) this.perm[je] = this.p[255 & je], this.permMod12[je] = this.perm[je] % 12
      }
      noise2D(ee, Qe) {
        const je = this.permMod12,
          ae = this.perm;
        let Re = 0,
          ne = 0,
          Ye = 0;
        const oe = (ee + Qe) * le,
          Ke = Math.floor(ee + oe),
          ie = Math.floor(Qe + oe),
          Ae = (Ke + ie) * Me,
          we = ee - (Ke - Ae),
          fe = Qe - (ie - Ae);
        let Ne, Pe;
        we > fe ? (Ne = 1, Pe = 0) : (Ne = 0, Pe = 1);
        const me = we - Ne + Me,
          pe = fe - Pe + Me,
          ce = we - 1 + 2 * Me,
          ve = fe - 1 + 2 * Me,
          Se = 255 & Ke,
          he = 255 & ie;
        let Ge = .5 - we * we - fe * fe;
        if (Ge >= 0) {
          const ee = 3 * je[Se + ae[he]];
          Ge *= Ge, Re = Ge * Ge * (re[ee] * we + re[ee + 1] * fe)
        }
        let Fe = .5 - me * me - pe * pe;
        if (Fe >= 0) {
          const ee = 3 * je[Se + Ne + ae[he + Pe]];
          Fe *= Fe, ne = Fe * Fe * (re[ee] * me + re[ee + 1] * pe)
        }
        let ge = .5 - ce * ce - ve * ve;
        if (ge >= 0) {
          const ee = 3 * je[Se + 1 + ae[he + 1]];
          ge *= ge, Ye = ge * ge * (re[ee] * ce + re[ee + 1] * ve)
        }
        return 70 * (Re + ne + Ye)
      }
      noise3D(ee, Qe, je) {
        const le = this.permMod12,
          Me = this.perm;
        let ne, Ye, oe, Ke;
        const ie = (ee + Qe + je) * ae,
          Ae = Math.floor(ee + ie),
          we = Math.floor(Qe + ie),
          fe = Math.floor(je + ie),
          Ne = (Ae + we + fe) * Re,
          Pe = ee - (Ae - Ne),
          me = Qe - (we - Ne),
          pe = je - (fe - Ne);
        let ce, ve, Se, he, Ge, Fe;
        Pe >= me ? me >= pe ? (ce = 1, ve = 0, Se = 0, he = 1, Ge = 1, Fe = 0) : Pe >= pe ? (ce = 1, ve = 0, Se = 0, he = 1, Ge = 0, Fe = 1) : (ce = 0, ve = 0, Se = 1, he = 1, Ge = 0, Fe = 1) : me < pe ? (ce = 0, ve = 0, Se = 1, he = 0, Ge = 1, Fe = 1) : Pe < pe ? (ce = 0, ve = 1, Se = 0, he = 0, Ge = 1, Fe = 1) : (ce = 0, ve = 1, Se = 0, he = 1, Ge = 1, Fe = 0);
        const ge = Pe - ce + Re,
          te = me - ve + Re,
          Be = pe - Se + Re,
          ze = Pe - he + 2 * Re,
          Le = me - Ge + 2 * Re,
          Te = pe - Fe + 2 * Re,
          Ue = Pe - 1 + .5,
          qe = me - 1 + .5,
          Je = pe - 1 + .5,
          We = 255 & Ae,
          Ce = 255 & we,
          ye = 255 & fe;
        let Ie = .6 - Pe * Pe - me * me - pe * pe;
        if (Ie < 0) ne = 0;
        else {
          const ee = 3 * le[We + Me[Ce + Me[ye]]];
          Ie *= Ie, ne = Ie * Ie * (re[ee] * Pe + re[ee + 1] * me + re[ee + 2] * pe)
        }
        let He = .6 - ge * ge - te * te - Be * Be;
        if (He < 0) Ye = 0;
        else {
          const ee = 3 * le[We + ce + Me[Ce + ve + Me[ye + Se]]];
          He *= He, Ye = He * He * (re[ee] * ge + re[ee + 1] * te + re[ee + 2] * Be)
        }
        let se = .6 - ze * ze - Le * Le - Te * Te;
        if (se < 0) oe = 0;
        else {
          const ee = 3 * le[We + he + Me[Ce + Ge + Me[ye + Fe]]];
          se *= se, oe = se * se * (re[ee] * ze + re[ee + 1] * Le + re[ee + 2] * Te)
        }
        let be = .6 - Ue * Ue - qe * qe - Je * Je;
        if (be < 0) Ke = 0;
        else {
          const ee = 3 * le[We + 1 + Me[Ce + 1 + Me[ye + 1]]];
          be *= be, Ke = be * be * (re[ee] * Ue + re[ee + 1] * qe + re[ee + 2] * Je)
        }
        return 32 * (ne + Ye + oe + Ke)
      }
      noise4D(ee, Qe, je, le) {
        const Me = this.perm;
        let ae, Re, re, Ke, ie;
        const Ae = (ee + Qe + je + le) * ne,
          we = Math.floor(ee + Ae),
          fe = Math.floor(Qe + Ae),
          Ne = Math.floor(je + Ae),
          Pe = Math.floor(le + Ae),
          me = (we + fe + Ne + Pe) * Ye,
          pe = ee - (we - me),
          ce = Qe - (fe - me),
          ve = je - (Ne - me),
          Se = le - (Pe - me);
        let he = 0,
          Ge = 0,
          Fe = 0,
          ge = 0;
        pe > ce ? he++ : Ge++, pe > ve ? he++ : Fe++, pe > Se ? he++ : ge++, ce > ve ? Ge++ : Fe++, ce > Se ? Ge++ : ge++, ve > Se ? Fe++ : ge++;
        const te = he >= 3 ? 1 : 0,
          Be = Ge >= 3 ? 1 : 0,
          ze = Fe >= 3 ? 1 : 0,
          Le = ge >= 3 ? 1 : 0,
          Te = he >= 2 ? 1 : 0,
          Ue = Ge >= 2 ? 1 : 0,
          qe = Fe >= 2 ? 1 : 0,
          Je = ge >= 2 ? 1 : 0,
          We = he >= 1 ? 1 : 0,
          Ce = Ge >= 1 ? 1 : 0,
          ye = Fe >= 1 ? 1 : 0,
          Ie = ge >= 1 ? 1 : 0,
          He = pe - te + Ye,
          se = ce - Be + Ye,
          be = ve - ze + Ye,
          de = Se - Le + Ye,
          ke = pe - Te + 2 * Ye,
          Oe = ce - Ue + 2 * Ye,
          Xe = ve - qe + 2 * Ye,
          xe = Se - Je + 2 * Ye,
          Ee = pe - We + 3 * Ye,
          Ve = ce - Ce + 3 * Ye,
          ue = ve - ye + 3 * Ye,
          Ze = Se - Ie + 3 * Ye,
          De = pe - 1 + 4 * Ye,
          eQ = ce - 1 + 4 * Ye,
          QQ = ve - 1 + 4 * Ye,
          jQ = Se - 1 + 4 * Ye,
          lQ = 255 & we,
          MQ = 255 & fe,
          aQ = 255 & Ne,
          RQ = 255 & Pe;
        let nQ = .6 - pe * pe - ce * ce - ve * ve - Se * Se;
        if (nQ < 0) ae = 0;
        else {
          const ee = Me[lQ + Me[MQ + Me[aQ + Me[RQ]]]] % 32 * 4;
          nQ *= nQ, ae = nQ * nQ * (oe[ee] * pe + oe[ee + 1] * ce + oe[ee + 2] * ve + oe[ee + 3] * Se)
        }
        let YQ = .6 - He * He - se * se - be * be - de * de;
        if (YQ < 0) Re = 0;
        else {
          const ee = Me[lQ + te + Me[MQ + Be + Me[aQ + ze + Me[RQ + Le]]]] % 32 * 4;
          YQ *= YQ, Re = YQ * YQ * (oe[ee] * He + oe[ee + 1] * se + oe[ee + 2] * be + oe[ee + 3] * de)
        }
        let rQ = .6 - ke * ke - Oe * Oe - Xe * Xe - xe * xe;
        if (rQ < 0) re = 0;
        else {
          const ee = Me[lQ + Te + Me[MQ + Ue + Me[aQ + qe + Me[RQ + Je]]]] % 32 * 4;
          rQ *= rQ, re = rQ * rQ * (oe[ee] * ke + oe[ee + 1] * Oe + oe[ee + 2] * Xe + oe[ee + 3] * xe)
        }
        let oQ = .6 - Ee * Ee - Ve * Ve - ue * ue - Ze * Ze;
        if (oQ < 0) Ke = 0;
        else {
          const ee = Me[lQ + We + Me[MQ + Ce + Me[aQ + ye + Me[RQ + Ie]]]] % 32 * 4;
          oQ *= oQ, Ke = oQ * oQ * (oe[ee] * Ee + oe[ee + 1] * Ve + oe[ee + 2] * ue + oe[ee + 3] * Ze)
        }
        let KQ = .6 - De * De - eQ * eQ - QQ * QQ - jQ * jQ;
        if (KQ < 0) ie = 0;
        else {
          const ee = Me[lQ + 1 + Me[MQ + 1 + Me[aQ + 1 + Me[RQ + 1]]]] % 32 * 4;
          KQ *= KQ, ie = KQ * KQ * (oe[ee] * De + oe[ee + 1] * eQ + oe[ee + 2] * QQ + oe[ee + 3] * jQ)
        }
        return 27 * (ae + Re + re + Ke + ie)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);