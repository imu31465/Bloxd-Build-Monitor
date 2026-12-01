export const id = 179;
export const ids = [179];
export const modules = {
  9289: (ee, Me) => {
    var Pe = "trophy",
      Be = [127942],
      fe = "f091",
      Ee = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    Me.c = {
      prefix: "fas",
      iconName: Pe,
      icon: [512, 512, Be, fe, Ee]
    }, Me.f = Me.c
  },
  42345: (ee, Me, Pe) => {
    ee.exports = fe;
    var Be = Pe(359);

    function fe(ee, Me) {
      if (!(this instanceof fe)) return new fe(ee, Me);
      var Pe = Be.create();
      Be.add(Pe, ee, Me), this.base = Be.min(Be.create(), ee, Pe), this.vec = Be.clone(Me), this.max = Be.max(Be.create(), ee, Pe), this.mag = Be.length(this.vec)
    }
    var Ee = fe.prototype;
    Ee.width = function() {
      return this.vec[0]
    }, Ee.height = function() {
      return this.vec[1]
    }, Ee.depth = function() {
      return this.vec[2]
    }, Ee.x0 = function() {
      return this.base[0]
    }, Ee.y0 = function() {
      return this.base[1]
    }, Ee.z0 = function() {
      return this.base[2]
    }, Ee.x1 = function() {
      return this.max[0]
    }, Ee.y1 = function() {
      return this.max[1]
    }, Ee.z1 = function() {
      return this.max[2]
    }, Ee.translate = function(ee) {
      return Be.add(this.max, this.max, ee), Be.add(this.base, this.base, ee), this
    }, Ee.setPosition = function(ee) {
      return Be.add(this.max, ee, this.vec), Be.copy(this.base, ee), this
    }, Ee.expand = function(ee) {
      var Me = Be.create(),
        Pe = Be.create();
      return Be.max(Me, ee.max, this.max), Be.min(Pe, ee.base, this.base), Be.subtract(Me, Me, Pe), new fe(Pe, Me)
    }, Ee.intersects = function(ee) {
      return !(ee.base[0] > this.max[0]) && (!(ee.base[1] > this.max[1]) && (!(ee.base[2] > this.max[2]) && (!(ee.max[0] < this.base[0]) && (!(ee.max[1] < this.base[1]) && !(ee.max[2] < this.base[2])))))
    }, Ee.touches = function(ee) {
      var Me = this.union(ee);
      return null !== Me && (0 == Me.width() || 0 == Me.height() || 0 == Me.depth())
    }, Ee.union = function(ee) {
      if (!this.intersects(ee)) return null;
      var Me = Math.max(ee.base[0], this.base[0]),
        Pe = Math.max(ee.base[1], this.base[1]),
        Be = Math.max(ee.base[2], this.base[2]);
      return new fe([Me, Pe, Be], [Math.min(ee.max[0], this.max[0]) - Me, Math.min(ee.max[1], this.max[1]) - Pe, Math.min(ee.max[2], this.max[2]) - Be])
    }
  },
  42342: ee => {
    ee.exports = function(ee, Me, Pe, Be, fe, Ee) {
      var Ne = +Me[0],
        Qe = +Me[1],
        Fe = +Me[2],
        ge = +Pe[0],
        Ue = +Pe[1],
        Ke = +Pe[2],
        ke = Math.sqrt(ge * ge + Ue * Ue + Ke * Ke);
      if (0 === ke) throw new Error("Can't raycast along a zero vector");
      return function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
        for (var Ue = 0, Ke = Math.floor, ke = 0 | Ke(Me), ie = 0 | Ke(Pe), de = 0 | Ke(Be), me = fe > 0 ? 1 : -1, Oe = Ee > 0 ? 1 : -1, Re = Ne > 0 ? 1 : -1, ue = Math.abs(1 / fe), Ze = Math.abs(1 / Ee), Se = Math.abs(1 / Ne), re = ue < 1 / 0 ? ue * (me > 0 ? ke + 1 - Me : Me - ke) : 1 / 0, Ie = Ze < 1 / 0 ? Ze * (Oe > 0 ? ie + 1 - Pe : Pe - ie) : 1 / 0, De = Se < 1 / 0 ? Se * (Re > 0 ? de + 1 - Be : Be - de) : 1 / 0, be = -1; Ue <= Qe;) {
          var ve = ee(ke, ie, de);
          if (ve) return Fe && (Fe[0] = Me + Ue * fe, Fe[1] = Pe + Ue * Ee, Fe[2] = Be + Ue * Ne), ge && (ge[0] = ge[1] = ge[2] = 0, 0 === be && (ge[0] = -me), 1 === be && (ge[1] = -Oe), 2 === be && (ge[2] = -Re)), ve;
          re < Ie ? re < De ? (ke += me, Ue = re, re += ue, be = 0) : (de += Re, Ue = De, De += Se, be = 2) : Ie < De ? (ie += Oe, Ue = Ie, Ie += Ze, be = 1) : (de += Re, Ue = De, De += Se, be = 2)
        }
        return Fe && (Fe[0] = Me + Ue * fe, Fe[1] = Pe + Ue * Ee, Fe[2] = Be + Ue * Ne), ge && (ge[0] = ge[1] = ge[2] = 0), 0
      }(ee, Ne, Qe, Fe, ge /= ke, Ue /= ke, Ke /= ke, Be = "undefined" === typeof Be ? 64 : +Be, fe, Ee)
    }
  },
  41687: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      d: () => Ee
    });
    var Be = Pe(2977);
    let fe = null;

    function Ee(ee) {
      return null !== fe && ee === fe
    }

    function Ne() {
      this.U_ = !1, this.stopPropagation = !1, this.k_ = !1, this.disabled = !1
    }
    class Qe {
      constructor(ee, Me) {
        this.version = "0.7.0";
        var Pe = Object.assign({}, new Ne, Me || {});
        this.element = ee || document, this.U_ = !!Pe.U_, this.stopPropagation = !!Pe.stopPropagation, this.k_ = !!Pe.k_, this.disabled = !!Pe.disabled, this.filterEvents = (ee, Me) => !0, this.ignoreEvent = ee => !1, this.down = new Be.EventEmitter, this.up = new Be.EventEmitter, this.state = {}, this.i_ = {
          dx: 0,
          dy: 0,
          RBe: 0,
          uBe: 0,
          ZBe: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? ge(this) : document.addEventListener("DOMContentLoaded", (ee => {
          ge(this)
        }), {
          once: !0
        })
      }
      bind(ee) {
        for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
        Pe.forEach((Me => {
          var Pe = this._keyBindmap[Me] || [];
          Pe.includes(ee) || (Pe.push(ee), this._keyBindmap[Me] = Pe)
        })), this.state[ee] = !!this.state[ee], this.pressCount[ee] = this.pressCount[ee] || 0, this.releaseCount[ee] = this.releaseCount[ee] || 0
      }
      unbind(ee) {
        for (var Me in this._keyBindmap) {
          var Pe = this._keyBindmap[Me],
            Be = Pe.indexOf(ee);
          Be > -1 && Pe.splice(Be, 1)
        }
      }
      getBindings() {
        var ee = {};
        for (var Me in this._keyBindmap) {
          this._keyBindmap[Me].forEach((Pe => {
            ee[Pe] = ee[Pe] || [], ee[Pe].push(Me)
          }))
        }
        return ee
      }
      IK() {
        Fe(this.i_), Fe(this.pressCount), Fe(this.releaseCount)
      }
    }

    function Fe(ee) {
      for (var Me in ee) ee[Me] = 0
    }

    function ge(ee) {
      window.addEventListener("keydown", Oe.bind(null, ee, !0), !1), window.addEventListener("keyup", Oe.bind(null, ee, !1), !1);
      var Me = {
        passive: !0
      };
      ee.element.addEventListener("touchstart", ie.bind(void 0, ee), {
        passive: !1
      }), ee.element.addEventListener("touchend", me.bind(void 0, ee), Me), ee.element.addEventListener("mousedown", Re.bind(null, ee, !0), Me), window.document.addEventListener("mouseup", Re.bind(null, ee, !1), Me), ee.element.addEventListener("touchmove", ue.bind(null, ee), Me), ee.element.addEventListener("mousemove", ue.bind(null, ee), Me), window.PointerEvent, ee.element.addEventListener("wheel", Ze.bind(null, ee), Me), ee.element.addEventListener("contextmenu", Se.bind(null, ee), !1), window.addEventListener("blur", De.bind(null, ee), !1)
    }
    var Ue = 0,
      Ke = 0,
      ke = null;

    function ie(ee, Me) {
      Me.preventDefault(), de(Me)
    }

    function de(ee) {
      let Me = !1;
      for (let Pe = 0; Pe < ee.touches.length; ++Pe)
        if (ee.touches[Pe].identifier === ke) {
          Me = !0;
          break
        } if (!Me) {
        const Me = ee.changedTouches[0];
        Ue = Me.clientX, Ke = Me.clientY, ke = Me.identifier
      }
    }

    function me(ee, Me) {
      for (var Pe = Me.changedTouches, Be = 0; Be < Pe.length; ++Be) Pe[Be].identifier === ke && (ke = null)
    }

    function Oe(ee, Me, Pe) {
      if (!ee.ignoreEvent(Pe)) try {
        be(ee, Pe), Me && Pe.isTrusted && !Pe.repeat && ee._keyStates[Pe.code] && ve(ee, Pe.code)
      } finally {
        ne(Pe.code, Me, ee, Pe)
      }
    }

    function Re(ee, Me, Pe) {
      if (!ee.ignoreEvent(Pe)) try {
        be(ee, Pe)
      } finally {
        ! function(ee, Me, Pe) {
          if ("pointerId" in Pe)
            if (Me) {
              if (null !== ee._touches.currID) return;
              ee._touches.currID = Pe.pointerId
            } else {
              if (ee._touches.currID !== Pe.pointerId) return;
              ee._touches.currID = null
            } var Be = "button" in Pe ? Pe.button + 1 : 1;
          ne("Mouse" + Be, Me, ee, Pe)
        }(ee, Me, Pe)
      }
    }

    function ue(ee, Me) {
      var Pe = Me.movementX || Me.mozMovementX || 0,
        Be = Me.movementY || Me.mozMovementY || 0;
      if (Me.touches && 0 === (Pe | Be)) {
        var fe = function(ee) {
          de(ee);
          for (let Me = 0; Me < ee.changedTouches.length; ++Me)
            if (ee.changedTouches[Me].identifier == ke) {
              const Pe = ee.changedTouches[Me],
                Be = [Pe.clientX - Ue, Pe.clientY - Ke];
              return Ue = Pe.clientX, Ke = Pe.clientY, Be
            } return console.error(`Did not find touch id ${ke}`), [0, 0]
        }(Me);
        Pe = fe[0], Be = fe[1]
      }
      ee.i_.dx += Pe, ee.i_.dy += Be
    }

    function Ze(ee, Me) {
      be(ee, Me);
      var Pe = 1;
      switch (Me.deltaMode) {
        case 0:
          Pe = 1;
          break;
        case 1:
          Pe = 12;
          break;
        case 2:
          Pe = ee.element.clientHeight || window.innerHeight
      }
      ee.i_.RBe += (Me.deltaX || 0) * Pe, ee.i_.uBe += (Me.deltaY || 0) * Pe, ee.i_.ZBe += (Me.deltaZ || 0) * Pe
    }

    function Se(ee, Me) {
      if (!ee.k_) return Me.preventDefault(), !1
    }
    var re = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function Ie(ee, Me) {
      return !!ee[re[Me]] || ("AltRight" === Me || "ControlLeft" === Me) && "function" === typeof ee.getModifierState && !0 === ee.getModifierState("AltGraph")
    }

    function De(ee, Me) {
      for (var Pe in ee._modifiersHeldThroughBlur = {}, re) ee._keyStates[Pe] && (ee._modifiersHeldThroughBlur[Pe] = !0);
      Me && Me.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ee) {
          return !0
        }
      }() && (clearTimeout(ee._blurRelease), ee._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Me in ee._modifiersHeldThroughBlur = {}, ee._keyStates) ee._keyStates[Me] && !/^Mouse\d/.test(Me) && ve(ee, Me)
      }), 0))
    }

    function be(ee, Me) {
      var Pe = ee._modifiersHeldThroughBlur;
      if (Pe && Me.isTrusted && document.hasFocus())
        for (var Be in Pe) delete Pe[Be], ee._keyStates[Be] && Be !== Me.code && (Ie(Me, Be) || ve(ee, Be))
    }

    function ve(ee, Me) {
      const Pe = {
          code: Me,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        Be = fe;
      fe = Pe;
      try {
        ne(Me, !1, ee, Pe)
      } finally {
        fe = Be
      }
    }

    function ne(ee, Me, Pe, Be) {
      var fe = Pe._keyBindmap[ee];
      fe && (Ae(Pe._keyStates[ee], Me) && (Pe._keyStates[ee] = Me, fe.forEach((ee => {
        (!Pe.filterEvents || Pe.filterEvents(Be, ee)) && function(ee, Me, Pe, Be) {
          var fe = Me ? Pe.pressCount : Pe.releaseCount;
          fe[ee] = (fe[ee] || 0) + 1;
          var Ee = Pe._bindPressCount[ee] || 0;
          (Ee += Me ? 1 : -1) < 0 && (Ee = 0);
          Pe._bindPressCount[ee] = Ee;
          var Ne = Pe.state[ee];
          if (Ae(Ne, Ee)) {
            Pe.state[ee] = Ee > 0;
            var Qe = Me ? Pe.down : Pe.up;
            Pe.disabled || Qe.emit(ee, Be)
          }
        }(ee, Me, Pe, Be)
      }))), "button" in Be || (Pe.U_ && !Be.defaultPrevented && Be.preventDefault(), Pe.stopPropagation && Be.stopPropagation()))
    }

    function Ae(ee, Me) {
      return ee ? !Me : Me
    }
  },
  42326: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    class Be {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.vx = !1, this.Hx = !1, this.qO = 30, this.qT = 0, this.UH = 100, this.ER = !1, this.fullscreen = !1, this.JI = function(ee) {}, this.kH = function(ee, Me, Pe) {}, this.vK = function() {}, this.nS = function() {}, this.iH = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(ee) {}, this._data = new fe(Me),
          function(ee) {
            if ("loading" === document.readyState) {
              var Me = () => {
                document.removeEventListener("readystatechange", Me), ee()
              };
              document.addEventListener("readystatechange", Me)
            } else setTimeout(ee, 0)
          }((() => {
            ! function(ee) {
              var Me = ee._data,
                Pe = Me.nowObject.now();
              Me.lastTickStarted = Pe, Me.lastFrameStarted = Pe, Me.lastRenderStarted = Pe, Me.frameCB = () => function(ee) {
                var Me = ee._data;
                requestAnimationFrame(Me.frameCB), Qe(ee);
                var Pe = Me.nowObject.now(),
                  Be = Pe - Me.lastFrameStarted;
                if (Me.lastFrameStarted = Pe, ee.qT > 0) {
                  Me.renderAccum += Be;
                  var fe = 1e3 / ee.qT;
                  if (Me.renderAccum < fe) return;
                  Me.renderAccum -= fe, Me.renderAccum > fe && (Me.renderAccum = fe)
                }
                var Ee = Pe - Me.lastRenderStarted;
                Me.lastRenderStarted = Pe;
                var Ne = 1e3 / ee.qO,
                  Fe = (Pe - Me.lastTickStarted) / Ne;
                Fe < 0 && (Fe = 0);
                ee.kH(Ee, Fe, Ne), setTimeout(Qe, 0, ee, !0)
              }(ee), Me.intervalCB = () => Qe(ee), requestAnimationFrame(Me.frameCB), Me.pollTime > 0 && (Me.intervalID = setInterval(Me.intervalCB, Math.max(Me.pollTime, 1e3 / ee.qO / 2)))
            }(this),
            function(ee, Me) {
              if (!Me) return;
              var Pe = !1,
                Be = !1,
                fe = ee => {
                  if (!!ee !== (Pe = Me === document.pointerLockElement))
                    if (ee) {
                      var Be = Me.requestPointerLock();
                      Be && Be.catch && Be.catch((ee => {}))
                    } else document.exitPointerLock()
                },
                Ee = ee => {
                  !!ee !== (Be = Me === document.fullscreenElement) && (ee ? Me.requestFullscreen ? Me.requestFullscreen() : Me.webkitRequestFullscreen && Me.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (Be => {
                Pe = Me === document.pointerLockElement, ee.iH(Pe)
              })), document.addEventListener("fullscreenchange", (Pe => {
                Be = Me === document.fullscreenElement, ee.onFullscreenChanged(Be)
              })), document.addEventListener("pointerlockerror", (Be => {
                Pe = Me === document.pointerLockElement, ee.onPointerLockError(Be)
              })), Object.defineProperty(ee, "ER", {
                get: () => Pe,
                set: fe
              }), Object.defineProperty(ee, "fullscreen", {
                get: () => Be,
                set: Ee
              }), Me.addEventListener("click", (Me => {
                ee.vx && fe(!0), ee.Hx && Ee(!0)
              }));
              var Ne = () => ee.nS();
              if (window.ResizeObserver) {
                new ResizeObserver(Ne).observe(Me)
              } else window.addEventListener("resize", Ne)
            }(this, ee), this.vK()
          }))
      }
    }

    function fe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = ee, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Ee = 3,
      Ne = 20;

    function Qe(ee) {
      for (var Me = ee._data, Pe = 1e3 / ee.qO, Be = Me.nowObject.now() + Ne, fe = 0; Me.nowObject.now() >= Me.lastTickStarted + Pe && Me.nowObject.now() < Be && ++fe <= Ee;) ee.JI(Pe), Me.lastTickStarted += Pe;
      var Qe = 5 * (Pe + 5),
        Fe = Me.nowObject.now();
      if (Fe - Me.lastTickStarted > Qe)
        for (; Fe >= Me.lastTickStarted + Pe;) Me.lastTickStarted += Pe
    }
  },
  41574: (ee, Me, Pe) => {
    function Be(ee, Me, Pe, Be, fe) {
      var Ee = {};
      return Object.keys(Be).forEach((function(ee) {
        Ee[ee] = Be[ee]
      })), Ee.enumerable = !!Ee.enumerable, Ee.configurable = !!Ee.configurable, ("value" in Ee || Ee.initializer) && (Ee.writable = !0), Ee = Pe.slice().reverse().reduce((function(Pe, Be) {
        return Be(ee, Me, Pe) || Pe
      }), Ee), fe && void 0 !== Ee.initializer && (Ee.value = Ee.initializer ? Ee.initializer.call(fe) : void 0, Ee.initializer = void 0), void 0 === Ee.initializer && (Object.defineProperty(ee, Me, Ee), Ee = null), Ee
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  41568: (ee, Me, Pe) => {
    function Be(ee, Me, Pe, Be) {
      Pe && Object.defineProperty(ee, Me, {
        enumerable: Pe.enumerable,
        configurable: Pe.configurable,
        writable: Pe.writable,
        value: Pe.initializer ? Pe.initializer.call(Be) : void 0
      })
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41285: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(41287);
    const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Me) : null;
    class Ee {
      static DeepCopy(ee, Me, Pe, Ee) {
        let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Qe = function(ee) {
          const Me = [];
          do {
            const Pe = Object.getOwnPropertyNames(ee);
            for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Me
        }(ee);
        for (const ge of Qe) {
          if ("_" === ge[0] && (!Ee || -1 === Ee.indexOf(ge))) continue;
          if (ge.endsWith("Observable")) continue;
          if (Pe && -1 !== Pe.indexOf(ge)) continue;
          const Qe = ee[ge],
            Ue = typeof Qe;
          if ("function" !== Ue) try {
            if ("object" === Ue)
              if (Qe instanceof Uint8Array) Me[ge] = Uint8Array.from(Qe);
              else if (Qe instanceof Array) {
              if (Me[ge] = [], Qe.length > 0)
                if ("object" == typeof Qe[0])
                  for (let ee = 0; ee < Qe.length; ee++) {
                    const Pe = fe(Qe[ee], Me, Ne); - 1 === Me[ge].indexOf(Pe) && Me[ge].push(Pe)
                  } else Me[ge] = Qe.slice(0)
            } else Me[ge] = fe(Qe, Me, Ne);
            else Me[ge] = Qe
          } catch (Fe) {
            Be.d.Warn(Fe.message)
          }
        }
      }
    }
  },
  41314: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Ee,
      g: () => Ne,
      i: () => Qe
    });
    var Be = Pe(39674);
    class fe {
      constructor(ee, Me, Pe) {
        this.gradient = ee, this.color1 = Me, this.color2 = Pe
      }
      getColorToRef(ee) {
        this.color2 ? Be.c.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.tV(this.color1)
      }
    }
    class Ee {
      constructor(ee, Me) {
        this.gradient = ee, this.color = Me
      }
    }
    class Ne {
      constructor(ee, Me, Pe) {
        this.gradient = ee, this.factor1 = Me, this.factor2 = Pe
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Qe {
      static GetCurrentGradient(ee, Me, Pe) {
        if (Me[0].gradient > ee) return void Pe(Me[0], Me[0], 1);
        for (let fe = 0; fe < Me.length - 1; fe++) {
          const Be = Me[fe],
            Ee = Me[fe + 1];
          if (ee >= Be.gradient && ee <= Ee.gradient) {
            return void Pe(Be, Ee, (ee - Be.gradient) / (Ee.gradient - Be.gradient))
          }
        }
        const Be = Me.length - 1;
        Pe(Me[Be], Me[Be], 1)
      }
    }
  },
  41287: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static _CheckLimit(ee, Me) {
        let Pe = Be._LogLimitOutputs[ee];
        return Pe ? Pe.current++ : (Pe = {
          limit: Me,
          current: 1
        }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
      }
      static _GenerateLimitMessage(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Pe = Be._LogLimitOutputs[ee];
        if (!Pe || !Be.MessageLimitReached) return;
        const fe = this._Levels[Me];
        Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
      }
      static _AddLogEntry(ee) {
        Be._LogCache = ee + Be._LogCache, Be.OnNewCacheEntry && Be.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Me = ee => ee < 10 ? "0" + ee : "" + ee,
          Pe = new Date;
        return "[" + Me(Pe.getHours()) + ":" + Me(Pe.getMinutes()) + ":" + Me(Pe.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Me) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const fe = Array.isArray(Me) ? Me[0] : Me;
        if (void 0 !== Pe && !Be._CheckLimit(fe, Pe)) return;
        const Ee = Be._FormatMessage(fe),
          Ne = this._Levels[ee],
          Qe = Array.isArray(Me) ? Me.slice(1) : [];
        Ne.logFunc && Ne.logFunc("BJS - " + Ee, ...Qe);
        const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
        Be._AddLogEntry(Fe), Be._GenerateLimitMessage(fe, ee)
      }
      static get LogCache() {
        return Be._LogCache
      }
      static ClearLogCache() {
        Be._LogCache = "", Be._LogLimitOutputs = {}, Be.errorsCount = 0
      }
      static set LogLevels(ee) {
        Be.Log = Be._LogDisabled, Be.Warn = Be._LogDisabled, Be.Error = Be._LogDisabled;
        const Me = [Be.MessageLogLevel, Be.WarningLogLevel, Be.ErrorLogLevel];
        for (const Pe of Me)
          if ((ee & Pe) === Pe) {
            const ee = this._Levels[Pe];
            Be[ee.name] = Be._LogEnabled.bind(Be, Pe)
          }
      }
    }
    Be.NoneLogLevel = 0, Be.MessageLogLevel = 1, Be.WarningLogLevel = 2, Be.ErrorLogLevel = 4, Be.AllLogLevel = 7, Be.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Be._LogCache = "", Be._LogLimitOutputs = {}, Be._Levels = [{}, {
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
    }], Be.errorsCount = 0, Be.Log = Be._LogEnabled.bind(Be, Be.MessageLogLevel), Be.Warn = Be._LogEnabled.bind(Be, Be.WarningLogLevel), Be.Error = Be._LogEnabled.bind(Be, Be.ErrorLogLevel)
  },
  41322: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(39549),
      fe = Pe(39582),
      Ee = Pe(41285);
    class Ne {
      constructor() {
        this.direction1 = new Be.v(0, 1, 0), this.direction2 = new Be.v(0, 1, 0), this.minEmitBox = new Be.v(-.5, -.5, -.5), this.maxEmitBox = new Be.v(.5, .5, .5)
      }
      startDirectionFunction(ee, Me, Pe, Ee) {
        const Ne = (0, fe.RandomRange)(this.direction1.x, this.direction2.x),
          Qe = (0, fe.RandomRange)(this.direction1.y, this.direction2.y),
          Fe = (0, fe.RandomRange)(this.direction1.z, this.direction2.z);
        if (Ee) return Me.x = Ne, Me.y = Qe, void(Me.z = Fe);
        Be.v.TransformNormalFromFloatsToRef(Ne, Qe, Fe, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Ee) {
        const Ne = (0, fe.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Qe = (0, fe.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Fe = (0, fe.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Ee) return Me.x = Ne, Me.y = Qe, void(Me.z = Fe);
        Be.v.TransformCoordinatesFromFloatsToRef(Ne, Qe, Fe, ee, Me)
      }
      clone() {
        const ee = new Ne;
        return Ee.c.DeepCopy(this, ee), ee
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
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.GEe(), ee.direction2 = this.direction2.GEe(), ee.minEmitBox = this.minEmitBox.GEe(), ee.maxEmitBox = this.maxEmitBox.GEe(), ee
      }
      parse(ee) {
        Be.v.FromArrayToRef(ee.direction1, 0, this.direction1), Be.v.FromArrayToRef(ee.direction2, 0, this.direction2), Be.v.FromArrayToRef(ee.minEmitBox, 0, this.minEmitBox), Be.v.FromArrayToRef(ee.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41280: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      c: () => Ne
    });
    var Be = Pe(39549),
      fe = Pe(39582),
      Ee = Pe(41285);
    class Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ee, this.height = Me, this.radiusRange = Pe, this.directionRandomizer = fe, this._tempVector = Be.v.Zero()
      }
      startDirectionFunction(ee, Me, Pe, Ee, Ne) {
        Pe.position.subtractToRef(ee.getTranslation(), this._tempVector), this._tempVector.normalize(), Be.v.TransformNormalToRef(this._tempVector, Ne, this._tempVector);
        const Qe = (0, fe.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Fe = Math.atan2(this._tempVector.x, this._tempVector.z);
        Fe += (0, fe.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Qe, this._tempVector.x = Math.sin(Fe), this._tempVector.z = Math.cos(Fe), this._tempVector.normalize(), Ee ? Me.tV(this._tempVector) : Be.v.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Ee) {
        const Ne = (0, fe.RandomRange)(-this.height / 2, this.height / 2),
          Qe = (0, fe.RandomRange)(0, 2 * Math.PI),
          Fe = (0, fe.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          ge = Math.sqrt(Fe) * this.radius,
          Ue = ge * Math.cos(Qe),
          Ke = ge * Math.sin(Qe);
        Ee ? Me.FPe(Ue, Ne, Ke) : Be.v.TransformCoordinatesFromFloatsToRef(Ue, Ne, Ke, ee, Me)
      }
      clone() {
        const ee = new Ne(this.radius, this.directionRandomizer);
        return Ee.c.DeepCopy(this, ee), ee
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
    class Qe extends Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Be.v(0, 1, 0),
          Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Be.v(0, 1, 0);
        super(ee, Me, Pe), this.direction1 = fe, this.direction2 = Ee
      }
      startDirectionFunction(ee, Me, Pe, Ee) {
        const Ne = (0, fe.RandomRange)(this.direction1.x, this.direction2.x),
          Qe = (0, fe.RandomRange)(this.direction1.y, this.direction2.y),
          Fe = (0, fe.RandomRange)(this.direction1.z, this.direction2.z);
        Ee ? Me.FPe(Ne, Qe, Fe) : Be.v.TransformNormalFromFloatsToRef(Ne, Qe, Fe, ee, Me)
      }
      clone() {
        const ee = new Qe(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ee.c.DeepCopy(this, ee), ee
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
        return ee.direction1 = this.direction1.GEe(), ee.direction2 = this.direction2.GEe(), ee
      }
      parse(ee) {
        super.parse(ee), Be.v.FromArrayToRef(ee.direction1, 0, this.direction1), Be.v.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
  },
  41390: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ke
    });
    const Be = .5 * (Math.sqrt(3) - 1),
      fe = (3 - Math.sqrt(3)) / 6,
      Ee = 1 / 3,
      Ne = 1 / 6,
      Qe = (Math.sqrt(5) - 1) / 4,
      Fe = (5 - Math.sqrt(5)) / 20,
      ge = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      Ue = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Ke = class {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const Me = "function" == typeof ee ? ee : function(ee) {
          let Me = 0,
            Pe = 0,
            Be = 0,
            fe = 1;
          const Ee = function() {
            let ee = 4022871197;
            return function(Me) {
              Me = Me.toString();
              for (let Pe = 0; Pe < Me.length; Pe++) {
                ee += Me.charCodeAt(Pe);
                let Be = .02519603282416938 * ee;
                ee = Be >>> 0, Be -= ee, Be *= ee, ee = Be >>> 0, Be -= ee, ee += 4294967296 * Be
              }
              return 2.3283064365386963e-10 * (ee >>> 0)
            }
          }();
          Me = Ee(" "), Pe = Ee(" "), Be = Ee(" "), Me -= Ee(ee), Me < 0 && (Me += 1);
          Pe -= Ee(ee), Pe < 0 && (Pe += 1);
          Be -= Ee(ee), Be < 0 && (Be += 1);
          return function() {
            const ee = 2091639 * Me + 2.3283064365386963e-10 * fe;
            return Me = Pe, Pe = Be, Be = ee - (fe = 0 | ee)
          }
        }(ee);
        this.p = function(ee) {
          const Me = new Uint8Array(256);
          for (let Pe = 0; Pe < 256; Pe++) Me[Pe] = Pe;
          for (let Pe = 0; Pe < 255; Pe++) {
            const Be = Pe + ~~(ee() * (256 - Pe)),
              fe = Me[Pe];
            Me[Pe] = Me[Be], Me[Be] = fe
          }
          return Me
        }(Me), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let Pe = 0; Pe < 512; Pe++) this.perm[Pe] = this.p[255 & Pe], this.permMod12[Pe] = this.perm[Pe] % 12
      }
      noise2D(ee, Me) {
        const Pe = this.permMod12,
          Ee = this.perm;
        let Ne = 0,
          Qe = 0,
          Fe = 0;
        const Ue = (ee + Me) * Be,
          Ke = Math.floor(ee + Ue),
          ke = Math.floor(Me + Ue),
          ie = (Ke + ke) * fe,
          de = ee - (Ke - ie),
          me = Me - (ke - ie);
        let Oe, Re;
        de > me ? (Oe = 1, Re = 0) : (Oe = 0, Re = 1);
        const ue = de - Oe + fe,
          Ze = me - Re + fe,
          Se = de - 1 + 2 * fe,
          re = me - 1 + 2 * fe,
          Ie = 255 & Ke,
          De = 255 & ke;
        let be = .5 - de * de - me * me;
        if (be >= 0) {
          const ee = 3 * Pe[Ie + Ee[De]];
          be *= be, Ne = be * be * (ge[ee] * de + ge[ee + 1] * me)
        }
        let ve = .5 - ue * ue - Ze * Ze;
        if (ve >= 0) {
          const ee = 3 * Pe[Ie + Oe + Ee[De + Re]];
          ve *= ve, Qe = ve * ve * (ge[ee] * ue + ge[ee + 1] * Ze)
        }
        let ne = .5 - Se * Se - re * re;
        if (ne >= 0) {
          const ee = 3 * Pe[Ie + 1 + Ee[De + 1]];
          ne *= ne, Fe = ne * ne * (ge[ee] * Se + ge[ee + 1] * re)
        }
        return 70 * (Ne + Qe + Fe)
      }
      noise3D(ee, Me, Pe) {
        const Be = this.permMod12,
          fe = this.perm;
        let Qe, Fe, Ue, Ke;
        const ke = (ee + Me + Pe) * Ee,
          ie = Math.floor(ee + ke),
          de = Math.floor(Me + ke),
          me = Math.floor(Pe + ke),
          Oe = (ie + de + me) * Ne,
          Re = ee - (ie - Oe),
          ue = Me - (de - Oe),
          Ze = Pe - (me - Oe);
        let Se, re, Ie, De, be, ve;
        Re >= ue ? ue >= Ze ? (Se = 1, re = 0, Ie = 0, De = 1, be = 1, ve = 0) : Re >= Ze ? (Se = 1, re = 0, Ie = 0, De = 1, be = 0, ve = 1) : (Se = 0, re = 0, Ie = 1, De = 1, be = 0, ve = 1) : ue < Ze ? (Se = 0, re = 0, Ie = 1, De = 0, be = 1, ve = 1) : Re < Ze ? (Se = 0, re = 1, Ie = 0, De = 0, be = 1, ve = 1) : (Se = 0, re = 1, Ie = 0, De = 1, be = 1, ve = 0);
        const ne = Re - Se + Ne,
          Ae = ue - re + Ne,
          ae = Ze - Ie + Ne,
          oe = Re - De + 2 * Ne,
          we = ue - be + 2 * Ne,
          Je = Ze - ve + 2 * Ne,
          Xe = Re - 1 + .5,
          le = ue - 1 + .5,
          Ge = Ze - 1 + .5,
          Ve = 255 & ie,
          ye = 255 & de,
          Le = 255 & me;
        let Ce = .6 - Re * Re - ue * ue - Ze * Ze;
        if (Ce < 0) Qe = 0;
        else {
          const ee = 3 * Be[Ve + fe[ye + fe[Le]]];
          Ce *= Ce, Qe = Ce * Ce * (ge[ee] * Re + ge[ee + 1] * ue + ge[ee + 2] * Ze)
        }
        let We = .6 - ne * ne - Ae * Ae - ae * ae;
        if (We < 0) Fe = 0;
        else {
          const ee = 3 * Be[Ve + Se + fe[ye + re + fe[Le + Ie]]];
          We *= We, Fe = We * We * (ge[ee] * ne + ge[ee + 1] * Ae + ge[ee + 2] * ae)
        }
        let Ye = .6 - oe * oe - we * we - Je * Je;
        if (Ye < 0) Ue = 0;
        else {
          const ee = 3 * Be[Ve + De + fe[ye + be + fe[Le + ve]]];
          Ye *= Ye, Ue = Ye * Ye * (ge[ee] * oe + ge[ee + 1] * we + ge[ee + 2] * Je)
        }
        let Te = .6 - Xe * Xe - le * le - Ge * Ge;
        if (Te < 0) Ke = 0;
        else {
          const ee = 3 * Be[Ve + 1 + fe[ye + 1 + fe[Le + 1]]];
          Te *= Te, Ke = Te * Te * (ge[ee] * Xe + ge[ee + 1] * le + ge[ee + 2] * Ge)
        }
        return 32 * (Qe + Fe + Ue + Ke)
      }
      noise4D(ee, Me, Pe, Be) {
        const fe = this.perm;
        let Ee, Ne, ge, Ke, ke;
        const ie = (ee + Me + Pe + Be) * Qe,
          de = Math.floor(ee + ie),
          me = Math.floor(Me + ie),
          Oe = Math.floor(Pe + ie),
          Re = Math.floor(Be + ie),
          ue = (de + me + Oe + Re) * Fe,
          Ze = ee - (de - ue),
          Se = Me - (me - ue),
          re = Pe - (Oe - ue),
          Ie = Be - (Re - ue);
        let De = 0,
          be = 0,
          ve = 0,
          ne = 0;
        Ze > Se ? De++ : be++, Ze > re ? De++ : ve++, Ze > Ie ? De++ : ne++, Se > re ? be++ : ve++, Se > Ie ? be++ : ne++, re > Ie ? ve++ : ne++;
        const Ae = De >= 3 ? 1 : 0,
          ae = be >= 3 ? 1 : 0,
          oe = ve >= 3 ? 1 : 0,
          we = ne >= 3 ? 1 : 0,
          Je = De >= 2 ? 1 : 0,
          Xe = be >= 2 ? 1 : 0,
          le = ve >= 2 ? 1 : 0,
          Ge = ne >= 2 ? 1 : 0,
          Ve = De >= 1 ? 1 : 0,
          ye = be >= 1 ? 1 : 0,
          Le = ve >= 1 ? 1 : 0,
          Ce = ne >= 1 ? 1 : 0,
          We = Ze - Ae + Fe,
          Ye = Se - ae + Fe,
          Te = re - oe + Fe,
          xe = Ie - we + Fe,
          He = Ze - Je + 2 * Fe,
          qe = Se - Xe + 2 * Fe,
          ze = re - le + 2 * Fe,
          pe = Ie - Ge + 2 * Fe,
          ce = Ze - Ve + 3 * Fe,
          je = Se - ye + 3 * Fe,
          se = re - Le + 3 * Fe,
          he = Ie - Ce + 3 * Fe,
          te = Ze - 1 + 4 * Fe,
          eM = Se - 1 + 4 * Fe,
          MM = re - 1 + 4 * Fe,
          PM = Ie - 1 + 4 * Fe,
          BM = 255 & de,
          fM = 255 & me,
          EM = 255 & Oe,
          NM = 255 & Re;
        let QM = .6 - Ze * Ze - Se * Se - re * re - Ie * Ie;
        if (QM < 0) Ee = 0;
        else {
          const ee = fe[BM + fe[fM + fe[EM + fe[NM]]]] % 32 * 4;
          QM *= QM, Ee = QM * QM * (Ue[ee] * Ze + Ue[ee + 1] * Se + Ue[ee + 2] * re + Ue[ee + 3] * Ie)
        }
        let FM = .6 - We * We - Ye * Ye - Te * Te - xe * xe;
        if (FM < 0) Ne = 0;
        else {
          const ee = fe[BM + Ae + fe[fM + ae + fe[EM + oe + fe[NM + we]]]] % 32 * 4;
          FM *= FM, Ne = FM * FM * (Ue[ee] * We + Ue[ee + 1] * Ye + Ue[ee + 2] * Te + Ue[ee + 3] * xe)
        }
        let gM = .6 - He * He - qe * qe - ze * ze - pe * pe;
        if (gM < 0) ge = 0;
        else {
          const ee = fe[BM + Je + fe[fM + Xe + fe[EM + le + fe[NM + Ge]]]] % 32 * 4;
          gM *= gM, ge = gM * gM * (Ue[ee] * He + Ue[ee + 1] * qe + Ue[ee + 2] * ze + Ue[ee + 3] * pe)
        }
        let UM = .6 - ce * ce - je * je - se * se - he * he;
        if (UM < 0) Ke = 0;
        else {
          const ee = fe[BM + Ve + fe[fM + ye + fe[EM + Le + fe[NM + Ce]]]] % 32 * 4;
          UM *= UM, Ke = UM * UM * (Ue[ee] * ce + Ue[ee + 1] * je + Ue[ee + 2] * se + Ue[ee + 3] * he)
        }
        let KM = .6 - te * te - eM * eM - MM * MM - PM * PM;
        if (KM < 0) ke = 0;
        else {
          const ee = fe[BM + 1 + fe[fM + 1 + fe[EM + 1 + fe[NM + 1]]]] % 32 * 4;
          KM *= KM, ke = KM * KM * (Ue[ee] * te + Ue[ee + 1] * eM + Ue[ee + 2] * MM + Ue[ee + 3] * PM)
        }
        return 27 * (Ee + Ne + ge + Ke + ke)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);