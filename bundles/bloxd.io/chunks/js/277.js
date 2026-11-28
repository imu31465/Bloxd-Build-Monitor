export const id = 277;
export const ids = [277];
export const modules = {
  41149: (tt, jt, bt) => {
    tt.exports = qt;
    var dt = bt(365);

    function qt(tt, jt) {
      if (!(this instanceof qt)) return new qt(tt, jt);
      var bt = dt.create();
      dt.add(bt, tt, jt), this.base = dt.min(dt.create(), tt, bt), this.vec = dt.clone(jt), this.max = dt.max(dt.create(), tt, bt), this.mag = dt.length(this.vec)
    }
    var Kt = qt.prototype;
    Kt.width = function() {
      return this.vec[0]
    }, Kt.height = function() {
      return this.vec[1]
    }, Kt.depth = function() {
      return this.vec[2]
    }, Kt.x0 = function() {
      return this.base[0]
    }, Kt.y0 = function() {
      return this.base[1]
    }, Kt.z0 = function() {
      return this.base[2]
    }, Kt.x1 = function() {
      return this.max[0]
    }, Kt.y1 = function() {
      return this.max[1]
    }, Kt.z1 = function() {
      return this.max[2]
    }, Kt.translate = function(tt) {
      return dt.add(this.max, this.max, tt), dt.add(this.base, this.base, tt), this
    }, Kt.setPosition = function(tt) {
      return dt.add(this.max, tt, this.vec), dt.copy(this.base, tt), this
    }, Kt.expand = function(tt) {
      var jt = dt.create(),
        bt = dt.create();
      return dt.max(jt, tt.max, this.max), dt.min(bt, tt.base, this.base), dt.subtract(jt, jt, bt), new qt(bt, jt)
    }, Kt.intersects = function(tt) {
      return !(tt.base[0] > this.max[0]) && (!(tt.base[1] > this.max[1]) && (!(tt.base[2] > this.max[2]) && (!(tt.max[0] < this.base[0]) && (!(tt.max[1] < this.base[1]) && !(tt.max[2] < this.base[2])))))
    }, Kt.touches = function(tt) {
      var jt = this.union(tt);
      return null !== jt && (0 == jt.width() || 0 == jt.height() || 0 == jt.depth())
    }, Kt.union = function(tt) {
      if (!this.intersects(tt)) return null;
      var jt = Math.max(tt.base[0], this.base[0]),
        bt = Math.max(tt.base[1], this.base[1]),
        dt = Math.max(tt.base[2], this.base[2]);
      return new qt([jt, bt, dt], [Math.min(tt.max[0], this.max[0]) - jt, Math.min(tt.max[1], this.max[1]) - bt, Math.min(tt.max[2], this.max[2]) - dt])
    }
  },
  41147: tt => {
    tt.exports = function(tt, jt, bt, dt, qt, Kt) {
      var Wt = +jt[0],
        Dt = +jt[1],
        Qt = +jt[2],
        Ct = +bt[0],
        Jt = +bt[1],
        Vt = +bt[2],
        pt = Math.sqrt(Ct * Ct + Jt * Jt + Vt * Vt);
      if (0 === pt) throw new Error("Can't raycast along a zero vector");
      return function(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
        for (var Jt = 0, Vt = Math.floor, pt = 0 | Vt(jt), It = 0 | Vt(bt), Tt = 0 | Vt(dt), nt = qt > 0 ? 1 : -1, ot = Kt > 0 ? 1 : -1, rt = Wt > 0 ? 1 : -1, it = Math.abs(1 / qt), Rt = Math.abs(1 / Kt), zt = Math.abs(1 / Wt), lt = it < 1 / 0 ? it * (nt > 0 ? pt + 1 - jt : jt - pt) : 1 / 0, Bt = Rt < 1 / 0 ? Rt * (ot > 0 ? It + 1 - bt : bt - It) : 1 / 0, Yt = zt < 1 / 0 ? zt * (rt > 0 ? Tt + 1 - dt : dt - Tt) : 1 / 0, Nt = -1; Jt <= Dt;) {
          var vt = tt(pt, It, Tt);
          if (vt) return Qt && (Qt[0] = jt + Jt * qt, Qt[1] = bt + Jt * Kt, Qt[2] = dt + Jt * Wt), Ct && (Ct[0] = Ct[1] = Ct[2] = 0, 0 === Nt && (Ct[0] = -nt), 1 === Nt && (Ct[1] = -ot), 2 === Nt && (Ct[2] = -rt)), vt;
          lt < Bt ? lt < Yt ? (pt += nt, Jt = lt, lt += it, Nt = 0) : (Tt += rt, Jt = Yt, Yt += zt, Nt = 2) : Bt < Yt ? (It += ot, Jt = Bt, Bt += Rt, Nt = 1) : (Tt += rt, Jt = Yt, Yt += zt, Nt = 2)
        }
        return Qt && (Qt[0] = jt + Jt * qt, Qt[1] = bt + Jt * Kt, Qt[2] = dt + Jt * Wt), Ct && (Ct[0] = Ct[1] = Ct[2] = 0), 0
      }(tt, Wt, Dt, Qt, Ct /= pt, Jt /= pt, Vt /= pt, dt = "undefined" === typeof dt ? 64 : +dt, qt, Kt)
    }
  },
  40585: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt,
      g: () => Kt
    });
    var dt = bt(2807);
    let qt = null;

    function Kt(tt) {
      return null !== qt && tt === qt
    }

    function Wt() {
      this.JA = !1, this.stopPropagation = !1, this.HA = !1, this.disabled = !1
    }
    class Dt {
      constructor(tt, jt) {
        this.version = "0.7.0";
        var bt = Object.assign({}, new Wt, jt || {});
        this.element = tt || document, this.JA = !!bt.JA, this.stopPropagation = !!bt.stopPropagation, this.HA = !!bt.HA, this.disabled = !!bt.disabled, this.filterEvents = (tt, jt) => !0, this.ignoreEvent = tt => !1, this.down = new dt.EventEmitter, this.up = new dt.EventEmitter, this.state = {}, this.sA = {
          dx: 0,
          dy: 0,
          xbt: 0,
          hbt: 0,
          Zbt: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? Ct(this) : document.addEventListener("DOMContentLoaded", (tt => {
          Ct(this)
        }), {
          once: !0
        })
      }
      bind(tt) {
        for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
        bt.forEach((jt => {
          var bt = this._keyBindmap[jt] || [];
          bt.includes(tt) || (bt.push(tt), this._keyBindmap[jt] = bt)
        })), this.state[tt] = !!this.state[tt], this.pressCount[tt] = this.pressCount[tt] || 0, this.releaseCount[tt] = this.releaseCount[tt] || 0
      }
      unbind(tt) {
        for (var jt in this._keyBindmap) {
          var bt = this._keyBindmap[jt],
            dt = bt.indexOf(tt);
          dt > -1 && bt.splice(dt, 1)
        }
      }
      getBindings() {
        var tt = {};
        for (var jt in this._keyBindmap) {
          this._keyBindmap[jt].forEach((bt => {
            tt[bt] = tt[bt] || [], tt[bt].push(jt)
          }))
        }
        return tt
      }
      BJ() {
        Qt(this.sA), Qt(this.pressCount), Qt(this.releaseCount)
      }
    }

    function Qt(tt) {
      for (var jt in tt) tt[jt] = 0
    }

    function Ct(tt) {
      window.addEventListener("keydown", ot.bind(null, tt, !0), !1), window.addEventListener("keyup", ot.bind(null, tt, !1), !1);
      var jt = {
        passive: !0
      };
      tt.element.addEventListener("touchstart", It.bind(void 0, tt), {
        passive: !1
      }), tt.element.addEventListener("touchend", nt.bind(void 0, tt), jt), tt.element.addEventListener("mousedown", rt.bind(null, tt, !0), jt), window.document.addEventListener("mouseup", rt.bind(null, tt, !1), jt), tt.element.addEventListener("touchmove", it.bind(null, tt), jt), tt.element.addEventListener("mousemove", it.bind(null, tt), jt), window.PointerEvent, tt.element.addEventListener("wheel", Rt.bind(null, tt), jt), tt.element.addEventListener("contextmenu", zt.bind(null, tt), !1), window.addEventListener("blur", Yt.bind(null, tt), !1)
    }
    var Jt = 0,
      Vt = 0,
      pt = null;

    function It(tt, jt) {
      jt.preventDefault(), Tt(jt)
    }

    function Tt(tt) {
      let jt = !1;
      for (let bt = 0; bt < tt.touches.length; ++bt)
        if (tt.touches[bt].identifier === pt) {
          jt = !0;
          break
        } if (!jt) {
        const jt = tt.changedTouches[0];
        Jt = jt.clientX, Vt = jt.clientY, pt = jt.identifier
      }
    }

    function nt(tt, jt) {
      for (var bt = jt.changedTouches, dt = 0; dt < bt.length; ++dt) bt[dt].identifier === pt && (pt = null)
    }

    function ot(tt, jt, bt) {
      if (!tt.ignoreEvent(bt)) try {
        Nt(tt, bt), jt && bt.isTrusted && !bt.repeat && tt._keyStates[bt.code] && vt(tt, bt.code)
      } finally {
        Ot(bt.code, jt, tt, bt)
      }
    }

    function rt(tt, jt, bt) {
      if (!tt.ignoreEvent(bt)) try {
        Nt(tt, bt)
      } finally {
        ! function(tt, jt, bt) {
          if ("pointerId" in bt)
            if (jt) {
              if (null !== tt._touches.currID) return;
              tt._touches.currID = bt.pointerId
            } else {
              if (tt._touches.currID !== bt.pointerId) return;
              tt._touches.currID = null
            } var dt = "button" in bt ? bt.button + 1 : 1;
          Ot("Mouse" + dt, jt, tt, bt)
        }(tt, jt, bt)
      }
    }

    function it(tt, jt) {
      var bt = jt.movementX || jt.mozMovementX || 0,
        dt = jt.movementY || jt.mozMovementY || 0;
      if (jt.touches && 0 === (bt | dt)) {
        var qt = function(tt) {
          Tt(tt);
          for (let jt = 0; jt < tt.changedTouches.length; ++jt)
            if (tt.changedTouches[jt].identifier == pt) {
              const bt = tt.changedTouches[jt],
                dt = [bt.clientX - Jt, bt.clientY - Vt];
              return Jt = bt.clientX, Vt = bt.clientY, dt
            } return console.error(`Did not find touch id ${pt}`), [0, 0]
        }(jt);
        bt = qt[0], dt = qt[1]
      }
      tt.sA.dx += bt, tt.sA.dy += dt
    }

    function Rt(tt, jt) {
      Nt(tt, jt);
      var bt = 1;
      switch (jt.deltaMode) {
        case 0:
          bt = 1;
          break;
        case 1:
          bt = 12;
          break;
        case 2:
          bt = tt.element.clientHeight || window.innerHeight
      }
      tt.sA.xbt += (jt.deltaX || 0) * bt, tt.sA.hbt += (jt.deltaY || 0) * bt, tt.sA.Zbt += (jt.deltaZ || 0) * bt
    }

    function zt(tt, jt) {
      if (!tt.HA) return jt.preventDefault(), !1
    }
    var lt = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function Bt(tt, jt) {
      return !!tt[lt[jt]] || ("AltRight" === jt || "ControlLeft" === jt) && "function" === typeof tt.getModifierState && !0 === tt.getModifierState("AltGraph")
    }

    function Yt(tt, jt) {
      for (var bt in tt._modifiersHeldThroughBlur = {}, lt) tt._keyStates[bt] && (tt._modifiersHeldThroughBlur[bt] = !0);
      jt && jt.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (tt) {
          return !0
        }
      }() && (clearTimeout(tt._blurRelease), tt._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var jt in tt._modifiersHeldThroughBlur = {}, tt._keyStates) tt._keyStates[jt] && !/^Mouse\d/.test(jt) && vt(tt, jt)
      }), 0))
    }

    function Nt(tt, jt) {
      var bt = tt._modifiersHeldThroughBlur;
      if (bt && jt.isTrusted && document.hasFocus())
        for (var dt in bt) delete bt[dt], tt._keyStates[dt] && dt !== jt.code && (Bt(jt, dt) || vt(tt, dt))
    }

    function vt(tt, jt) {
      const bt = {
          code: jt,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        dt = qt;
      qt = bt;
      try {
        Ot(jt, !1, tt, bt)
      } finally {
        qt = dt
      }
    }

    function Ot(tt, jt, bt, dt) {
      var qt = bt._keyBindmap[tt];
      qt && (St(bt._keyStates[tt], jt) && (bt._keyStates[tt] = jt, qt.forEach((tt => {
        (!bt.filterEvents || bt.filterEvents(dt, tt)) && function(tt, jt, bt, dt) {
          var qt = jt ? bt.pressCount : bt.releaseCount;
          qt[tt] = (qt[tt] || 0) + 1;
          var Kt = bt._bindPressCount[tt] || 0;
          (Kt += jt ? 1 : -1) < 0 && (Kt = 0);
          bt._bindPressCount[tt] = Kt;
          var Wt = bt.state[tt];
          if (St(Wt, Kt)) {
            bt.state[tt] = Kt > 0;
            var Dt = jt ? bt.down : bt.up;
            bt.disabled || Dt.emit(tt, dt)
          }
        }(tt, jt, bt, dt)
      }))), "button" in dt || (bt.JA && !dt.defaultPrevented && dt.preventDefault(), bt.stopPropagation && dt.stopPropagation()))
    }

    function St(tt, jt) {
      return tt ? !jt : jt
    }
  },
  41141: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.jF = !1, this.JF = !1, this.hG = 30, this.uE = 0, this.lF = 100, this.bo = !1, this.fullscreen = !1, this.nB = function(tt) {}, this.YF = function(tt, jt, bt) {}, this.vJ = function() {}, this.jB = function() {}, this.SF = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(tt) {}, this._data = new qt(jt),
          function(tt) {
            if ("loading" === document.readyState) {
              var jt = () => {
                document.removeEventListener("readystatechange", jt), tt()
              };
              document.addEventListener("readystatechange", jt)
            } else setTimeout(tt, 0)
          }((() => {
            ! function(tt) {
              var jt = tt._data,
                bt = jt.nowObject.now();
              jt.lastTickStarted = bt, jt.lastFrameStarted = bt, jt.lastRenderStarted = bt, jt.frameCB = () => function(tt) {
                var jt = tt._data;
                requestAnimationFrame(jt.frameCB), Dt(tt);
                var bt = jt.nowObject.now(),
                  dt = bt - jt.lastFrameStarted;
                if (jt.lastFrameStarted = bt, tt.uE > 0) {
                  jt.renderAccum += dt;
                  var qt = 1e3 / tt.uE;
                  if (jt.renderAccum < qt) return;
                  jt.renderAccum -= qt, jt.renderAccum > qt && (jt.renderAccum = qt)
                }
                var Kt = bt - jt.lastRenderStarted;
                jt.lastRenderStarted = bt;
                var Wt = 1e3 / tt.hG,
                  Qt = (bt - jt.lastTickStarted) / Wt;
                Qt < 0 && (Qt = 0);
                tt.YF(Kt, Qt, Wt), setTimeout(Dt, 0, tt, !0)
              }(tt), jt.intervalCB = () => Dt(tt), requestAnimationFrame(jt.frameCB), jt.pollTime > 0 && (jt.intervalID = setInterval(jt.intervalCB, Math.max(jt.pollTime, 1e3 / tt.hG / 2)))
            }(this),
            function(tt, jt) {
              if (!jt) return;
              var bt = !1,
                dt = !1,
                qt = tt => {
                  if (!!tt !== (bt = jt === document.pointerLockElement))
                    if (tt) {
                      var dt = jt.requestPointerLock();
                      dt && dt.catch && dt.catch((tt => {}))
                    } else document.exitPointerLock()
                },
                Kt = tt => {
                  !!tt !== (dt = jt === document.fullscreenElement) && (tt ? jt.requestFullscreen ? jt.requestFullscreen() : jt.webkitRequestFullscreen && jt.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (dt => {
                bt = jt === document.pointerLockElement, tt.SF(bt)
              })), document.addEventListener("fullscreenchange", (bt => {
                dt = jt === document.fullscreenElement, tt.onFullscreenChanged(dt)
              })), document.addEventListener("pointerlockerror", (dt => {
                bt = jt === document.pointerLockElement, tt.onPointerLockError(dt)
              })), Object.defineProperty(tt, "bo", {
                get: () => bt,
                set: qt
              }), Object.defineProperty(tt, "fullscreen", {
                get: () => dt,
                set: Kt
              }), jt.addEventListener("click", (jt => {
                tt.jF && qt(!0), tt.JF && Kt(!0)
              }));
              var Wt = () => tt.jB();
              if (window.ResizeObserver) {
                new ResizeObserver(Wt).observe(jt)
              } else window.addEventListener("resize", Wt)
            }(this, tt), this.vJ()
          }))
      }
    }

    function qt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = tt, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Kt = 3,
      Wt = 20;

    function Dt(tt) {
      for (var jt = tt._data, bt = 1e3 / tt.hG, dt = jt.nowObject.now() + Wt, qt = 0; jt.nowObject.now() >= jt.lastTickStarted + bt && jt.nowObject.now() < dt && ++qt <= Kt;) tt.nB(bt), jt.lastTickStarted += bt;
      var Dt = 5 * (bt + 5),
        Qt = jt.nowObject.now();
      if (Qt - jt.lastTickStarted > Dt)
        for (; Qt >= jt.lastTickStarted + bt;) jt.lastTickStarted += bt
    }
  },
  40479: (tt, jt, bt) => {
    function dt(tt, jt, bt, dt, qt) {
      var Kt = {};
      return Object.keys(dt).forEach((function(tt) {
        Kt[tt] = dt[tt]
      })), Kt.enumerable = !!Kt.enumerable, Kt.configurable = !!Kt.configurable, ("value" in Kt || Kt.initializer) && (Kt.writable = !0), Kt = bt.slice().reverse().reduce((function(bt, dt) {
        return dt(tt, jt, bt) || bt
      }), Kt), qt && void 0 !== Kt.initializer && (Kt.value = Kt.initializer ? Kt.initializer.call(qt) : void 0, Kt.initializer = void 0), void 0 === Kt.initializer && (Object.defineProperty(tt, jt, Kt), Kt = null), Kt
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  40477: (tt, jt, bt) => {
    function dt(tt, jt, bt, dt) {
      bt && Object.defineProperty(tt, jt, {
        enumerable: bt.enumerable,
        configurable: bt.configurable,
        writable: bt.writable,
        value: bt.initializer ? bt.initializer.call(dt) : void 0
      })
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  40185: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(40187);
    const qt = (tt, jt, bt) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : bt && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(jt) : null;
    class Kt {
      static DeepCopy(tt, jt, bt, Kt) {
        let Wt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Dt = function(tt) {
          const jt = [];
          do {
            const bt = Object.getOwnPropertyNames(tt);
            for (const tt of bt) - 1 === jt.indexOf(tt) && jt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return jt
        }(tt);
        for (const Ct of Dt) {
          if ("_" === Ct[0] && (!Kt || -1 === Kt.indexOf(Ct))) continue;
          if (Ct.endsWith("Observable")) continue;
          if (bt && -1 !== bt.indexOf(Ct)) continue;
          const Dt = tt[Ct],
            Jt = typeof Dt;
          if ("function" !== Jt) try {
            if ("object" === Jt)
              if (Dt instanceof Uint8Array) jt[Ct] = Uint8Array.from(Dt);
              else if (Dt instanceof Array) {
              if (jt[Ct] = [], Dt.length > 0)
                if ("object" == typeof Dt[0])
                  for (let tt = 0; tt < Dt.length; tt++) {
                    const bt = qt(Dt[tt], jt, Wt); - 1 === jt[Ct].indexOf(bt) && jt[Ct].push(bt)
                  } else jt[Ct] = Dt.slice(0)
            } else jt[Ct] = qt(Dt, jt, Wt);
            else jt[Ct] = Dt
          } catch (Qt) {
            dt.d.Warn(Qt.message)
          }
        }
      }
    }
  },
  40221: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      e: () => Kt,
      i: () => Wt,
      k: () => Dt
    });
    var dt = bt(38663);
    class qt {
      constructor(tt, jt, bt) {
        this.gradient = tt, this.color1 = jt, this.color2 = bt
      }
      getColorToRef(tt) {
        this.color2 ? dt.d.LerpToRef(this.color1, this.color2, Math.random(), tt) : tt.Tm(this.color1)
      }
    }
    class Kt {
      constructor(tt, jt) {
        this.gradient = tt, this.color = jt
      }
    }
    class Wt {
      constructor(tt, jt, bt) {
        this.gradient = tt, this.factor1 = jt, this.factor2 = bt
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Dt {
      static GetCurrentGradient(tt, jt, bt) {
        if (jt[0].gradient > tt) return void bt(jt[0], jt[0], 1);
        for (let qt = 0; qt < jt.length - 1; qt++) {
          const dt = jt[qt],
            Kt = jt[qt + 1];
          if (tt >= dt.gradient && tt <= Kt.gradient) {
            return void bt(dt, Kt, (tt - dt.gradient) / (Kt.gradient - dt.gradient))
          }
        }
        const dt = jt.length - 1;
        bt(jt[dt], jt[dt], 1)
      }
    }
  },
  40187: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      static _CheckLimit(tt, jt) {
        let bt = dt._LogLimitOutputs[tt];
        return bt ? bt.current++ : (bt = {
          limit: jt,
          current: 1
        }, dt._LogLimitOutputs[tt] = bt), bt.current <= bt.limit
      }
      static _GenerateLimitMessage(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const bt = dt._LogLimitOutputs[tt];
        if (!bt || !dt.MessageLimitReached) return;
        const qt = this._Levels[jt];
        bt.current === bt.limit && dt[qt.name](dt.MessageLimitReached.replace(/%LIMIT%/g, "" + bt.limit).replace(/%TYPE%/g, qt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        dt._LogCache = tt + dt._LogCache, dt.OnNewCacheEntry && dt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const jt = tt => tt < 10 ? "0" + tt : "" + tt,
          bt = new Date;
        return "[" + jt(bt.getHours()) + ":" + jt(bt.getMinutes()) + ":" + jt(bt.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, jt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const qt = Array.isArray(jt) ? jt[0] : jt;
        if (void 0 !== bt && !dt._CheckLimit(qt, bt)) return;
        const Kt = dt._FormatMessage(qt),
          Wt = this._Levels[tt],
          Dt = Array.isArray(jt) ? jt.slice(1) : [];
        Wt.logFunc && Wt.logFunc("BJS - " + Kt, ...Dt);
        const Qt = `<div style='color:${Wt.color}'>${Kt}</div><br>`;
        dt._AddLogEntry(Qt), dt._GenerateLimitMessage(qt, tt)
      }
      static get LogCache() {
        return dt._LogCache
      }
      static ClearLogCache() {
        dt._LogCache = "", dt._LogLimitOutputs = {}, dt.errorsCount = 0
      }
      static set LogLevels(tt) {
        dt.Log = dt._LogDisabled, dt.Warn = dt._LogDisabled, dt.Error = dt._LogDisabled;
        const jt = [dt.MessageLogLevel, dt.WarningLogLevel, dt.ErrorLogLevel];
        for (const bt of jt)
          if ((tt & bt) === bt) {
            const tt = this._Levels[bt];
            dt[tt.name] = dt._LogEnabled.bind(dt, bt)
          }
      }
    }
    dt.NoneLogLevel = 0, dt.MessageLogLevel = 1, dt.WarningLogLevel = 2, dt.ErrorLogLevel = 4, dt.AllLogLevel = 7, dt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", dt._LogCache = "", dt._LogLimitOutputs = {}, dt._Levels = [{}, {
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
    }], dt.errorsCount = 0, dt.Log = dt._LogEnabled.bind(dt, dt.MessageLogLevel), dt.Warn = dt._LogEnabled.bind(dt, dt.WarningLogLevel), dt.Error = dt._LogEnabled.bind(dt, dt.ErrorLogLevel)
  },
  40223: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(38548),
      qt = bt(38584),
      Kt = bt(40185);
    class Wt {
      constructor() {
        this.direction1 = new dt.o(0, 1, 0), this.direction2 = new dt.o(0, 1, 0), this.minEmitBox = new dt.o(-.5, -.5, -.5), this.maxEmitBox = new dt.o(.5, .5, .5)
      }
      startDirectionFunction(tt, jt, bt, Kt) {
        const Wt = (0, qt.RandomRange)(this.direction1.x, this.direction2.x),
          Dt = (0, qt.RandomRange)(this.direction1.y, this.direction2.y),
          Qt = (0, qt.RandomRange)(this.direction1.z, this.direction2.z);
        if (Kt) return jt.x = Wt, jt.y = Dt, void(jt.z = Qt);
        dt.o.TransformNormalFromFloatsToRef(Wt, Dt, Qt, tt, jt)
      }
      startPositionFunction(tt, jt, bt, Kt) {
        const Wt = (0, qt.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Dt = (0, qt.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Qt = (0, qt.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Kt) return jt.x = Wt, jt.y = Dt, void(jt.z = Qt);
        dt.o.TransformCoordinatesFromFloatsToRef(Wt, Dt, Qt, tt, jt)
      }
      clone() {
        const tt = new Wt;
        return Kt.d.DeepCopy(this, tt), tt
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
        return tt.type = this.getClassName(), tt.direction1 = this.direction1.RKt(), tt.direction2 = this.direction2.RKt(), tt.minEmitBox = this.minEmitBox.RKt(), tt.maxEmitBox = this.maxEmitBox.RKt(), tt
      }
      parse(tt) {
        dt.o.FromArrayToRef(tt.direction1, 0, this.direction1), dt.o.FromArrayToRef(tt.direction2, 0, this.direction2), dt.o.FromArrayToRef(tt.minEmitBox, 0, this.minEmitBox), dt.o.FromArrayToRef(tt.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40182: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      e: () => Wt
    });
    var dt = bt(38548),
      qt = bt(38584),
      Kt = bt(40185);
    class Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = tt, this.height = jt, this.radiusRange = bt, this.directionRandomizer = qt, this._tempVector = dt.o.Zero()
      }
      startDirectionFunction(tt, jt, bt, Kt, Wt) {
        bt.position.subtractToRef(tt.getTranslation(), this._tempVector), this._tempVector.normalize(), dt.o.TransformNormalToRef(this._tempVector, Wt, this._tempVector);
        const Dt = (0, qt.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Qt = Math.atan2(this._tempVector.x, this._tempVector.z);
        Qt += (0, qt.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Dt, this._tempVector.x = Math.sin(Qt), this._tempVector.z = Math.cos(Qt), this._tempVector.normalize(), Kt ? jt.Tm(this._tempVector) : dt.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, tt, jt)
      }
      startPositionFunction(tt, jt, bt, Kt) {
        const Wt = (0, qt.RandomRange)(-this.height / 2, this.height / 2),
          Dt = (0, qt.RandomRange)(0, 2 * Math.PI),
          Qt = (0, qt.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Ct = Math.sqrt(Qt) * this.radius,
          Jt = Ct * Math.cos(Dt),
          Vt = Ct * Math.sin(Dt);
        Kt ? jt.ljt(Jt, Wt, Vt) : dt.o.TransformCoordinatesFromFloatsToRef(Jt, Wt, Vt, tt, jt)
      }
      clone() {
        const tt = new Wt(this.radius, this.directionRandomizer);
        return Kt.d.DeepCopy(this, tt), tt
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
    class Dt extends Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new dt.o(0, 1, 0),
          Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new dt.o(0, 1, 0);
        super(tt, jt, bt), this.direction1 = qt, this.direction2 = Kt
      }
      startDirectionFunction(tt, jt, bt, Kt) {
        const Wt = (0, qt.RandomRange)(this.direction1.x, this.direction2.x),
          Dt = (0, qt.RandomRange)(this.direction1.y, this.direction2.y),
          Qt = (0, qt.RandomRange)(this.direction1.z, this.direction2.z);
        Kt ? jt.ljt(Wt, Dt, Qt) : dt.o.TransformNormalFromFloatsToRef(Wt, Dt, Qt, tt, jt)
      }
      clone() {
        const tt = new Dt(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Kt.d.DeepCopy(this, tt), tt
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
        return tt.direction1 = this.direction1.RKt(), tt.direction2 = this.direction2.RKt(), tt
      }
      parse(tt) {
        super.parse(tt), dt.o.FromArrayToRef(tt.direction1, 0, this.direction1), dt.o.FromArrayToRef(tt.direction2, 0, this.direction2)
      }
    }
  },
  40289: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Vt
    });
    const dt = .5 * (Math.sqrt(3) - 1),
      qt = (3 - Math.sqrt(3)) / 6,
      Kt = 1 / 3,
      Wt = 1 / 6,
      Dt = (Math.sqrt(5) - 1) / 4,
      Qt = (5 - Math.sqrt(5)) / 20,
      Ct = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      Jt = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Vt = class {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const jt = "function" == typeof tt ? tt : function(tt) {
          let jt = 0,
            bt = 0,
            dt = 0,
            qt = 1;
          const Kt = function() {
            let tt = 4022871197;
            return function(jt) {
              jt = jt.toString();
              for (let bt = 0; bt < jt.length; bt++) {
                tt += jt.charCodeAt(bt);
                let dt = .02519603282416938 * tt;
                tt = dt >>> 0, dt -= tt, dt *= tt, tt = dt >>> 0, dt -= tt, tt += 4294967296 * dt
              }
              return 2.3283064365386963e-10 * (tt >>> 0)
            }
          }();
          jt = Kt(" "), bt = Kt(" "), dt = Kt(" "), jt -= Kt(tt), jt < 0 && (jt += 1);
          bt -= Kt(tt), bt < 0 && (bt += 1);
          dt -= Kt(tt), dt < 0 && (dt += 1);
          return function() {
            const tt = 2091639 * jt + 2.3283064365386963e-10 * qt;
            return jt = bt, bt = dt, dt = tt - (qt = 0 | tt)
          }
        }(tt);
        this.p = function(tt) {
          const jt = new Uint8Array(256);
          for (let bt = 0; bt < 256; bt++) jt[bt] = bt;
          for (let bt = 0; bt < 255; bt++) {
            const dt = bt + ~~(tt() * (256 - bt)),
              qt = jt[bt];
            jt[bt] = jt[dt], jt[dt] = qt
          }
          return jt
        }(jt), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let bt = 0; bt < 512; bt++) this.perm[bt] = this.p[255 & bt], this.permMod12[bt] = this.perm[bt] % 12
      }
      noise2D(tt, jt) {
        const bt = this.permMod12,
          Kt = this.perm;
        let Wt = 0,
          Dt = 0,
          Qt = 0;
        const Jt = (tt + jt) * dt,
          Vt = Math.floor(tt + Jt),
          pt = Math.floor(jt + Jt),
          It = (Vt + pt) * qt,
          Tt = tt - (Vt - It),
          nt = jt - (pt - It);
        let ot, rt;
        Tt > nt ? (ot = 1, rt = 0) : (ot = 0, rt = 1);
        const it = Tt - ot + qt,
          Rt = nt - rt + qt,
          zt = Tt - 1 + 2 * qt,
          lt = nt - 1 + 2 * qt,
          Bt = 255 & Vt,
          Yt = 255 & pt;
        let Nt = .5 - Tt * Tt - nt * nt;
        if (Nt >= 0) {
          const tt = 3 * bt[Bt + Kt[Yt]];
          Nt *= Nt, Wt = Nt * Nt * (Ct[tt] * Tt + Ct[tt + 1] * nt)
        }
        let vt = .5 - it * it - Rt * Rt;
        if (vt >= 0) {
          const tt = 3 * bt[Bt + ot + Kt[Yt + rt]];
          vt *= vt, Dt = vt * vt * (Ct[tt] * it + Ct[tt + 1] * Rt)
        }
        let Ot = .5 - zt * zt - lt * lt;
        if (Ot >= 0) {
          const tt = 3 * bt[Bt + 1 + Kt[Yt + 1]];
          Ot *= Ot, Qt = Ot * Ot * (Ct[tt] * zt + Ct[tt + 1] * lt)
        }
        return 70 * (Wt + Dt + Qt)
      }
      noise3D(tt, jt, bt) {
        const dt = this.permMod12,
          qt = this.perm;
        let Dt, Qt, Jt, Vt;
        const pt = (tt + jt + bt) * Kt,
          It = Math.floor(tt + pt),
          Tt = Math.floor(jt + pt),
          nt = Math.floor(bt + pt),
          ot = (It + Tt + nt) * Wt,
          rt = tt - (It - ot),
          it = jt - (Tt - ot),
          Rt = bt - (nt - ot);
        let zt, lt, Bt, Yt, Nt, vt;
        rt >= it ? it >= Rt ? (zt = 1, lt = 0, Bt = 0, Yt = 1, Nt = 1, vt = 0) : rt >= Rt ? (zt = 1, lt = 0, Bt = 0, Yt = 1, Nt = 0, vt = 1) : (zt = 0, lt = 0, Bt = 1, Yt = 1, Nt = 0, vt = 1) : it < Rt ? (zt = 0, lt = 0, Bt = 1, Yt = 0, Nt = 1, vt = 1) : rt < Rt ? (zt = 0, lt = 1, Bt = 0, Yt = 0, Nt = 1, vt = 1) : (zt = 0, lt = 1, Bt = 0, Yt = 1, Nt = 1, vt = 0);
        const Ot = rt - zt + Wt,
          St = it - lt + Wt,
          Mt = Rt - Bt + Wt,
          Ht = rt - Yt + 2 * Wt,
          ct = it - Nt + 2 * Wt,
          st = Rt - vt + 2 * Wt,
          mt = rt - 1 + .5,
          et = it - 1 + .5,
          Ut = Rt - 1 + .5,
          Gt = 255 & It,
          xt = 255 & Tt,
          ht = 255 & nt;
        let Zt = .6 - rt * rt - it * it - Rt * Rt;
        if (Zt < 0) Dt = 0;
        else {
          const tt = 3 * dt[Gt + qt[xt + qt[ht]]];
          Zt *= Zt, Dt = Zt * Zt * (Ct[tt] * rt + Ct[tt + 1] * it + Ct[tt + 2] * Rt)
        }
        let Pt = .6 - Ot * Ot - St * St - Mt * Mt;
        if (Pt < 0) Qt = 0;
        else {
          const tt = 3 * dt[Gt + zt + qt[xt + lt + qt[ht + Bt]]];
          Pt *= Pt, Qt = Pt * Pt * (Ct[tt] * Ot + Ct[tt + 1] * St + Ct[tt + 2] * Mt)
        }
        let ut = .6 - Ht * Ht - ct * ct - st * st;
        if (ut < 0) Jt = 0;
        else {
          const tt = 3 * dt[Gt + Yt + qt[xt + Nt + qt[ht + vt]]];
          ut *= ut, Jt = ut * ut * (Ct[tt] * Ht + Ct[tt + 1] * ct + Ct[tt + 2] * st)
        }
        let gt = .6 - mt * mt - et * et - Ut * Ut;
        if (gt < 0) Vt = 0;
        else {
          const tt = 3 * dt[Gt + 1 + qt[xt + 1 + qt[ht + 1]]];
          gt *= gt, Vt = gt * gt * (Ct[tt] * mt + Ct[tt + 1] * et + Ct[tt + 2] * Ut)
        }
        return 32 * (Dt + Qt + Jt + Vt)
      }
      noise4D(tt, jt, bt, dt) {
        const qt = this.perm;
        let Kt, Wt, Ct, Vt, pt;
        const It = (tt + jt + bt + dt) * Dt,
          Tt = Math.floor(tt + It),
          nt = Math.floor(jt + It),
          ot = Math.floor(bt + It),
          rt = Math.floor(dt + It),
          it = (Tt + nt + ot + rt) * Qt,
          Rt = tt - (Tt - it),
          zt = jt - (nt - it),
          lt = bt - (ot - it),
          Bt = dt - (rt - it);
        let Yt = 0,
          Nt = 0,
          vt = 0,
          Ot = 0;
        Rt > zt ? Yt++ : Nt++, Rt > lt ? Yt++ : vt++, Rt > Bt ? Yt++ : Ot++, zt > lt ? Nt++ : vt++, zt > Bt ? Nt++ : Ot++, lt > Bt ? vt++ : Ot++;
        const St = Yt >= 3 ? 1 : 0,
          Mt = Nt >= 3 ? 1 : 0,
          Ht = vt >= 3 ? 1 : 0,
          ct = Ot >= 3 ? 1 : 0,
          st = Yt >= 2 ? 1 : 0,
          mt = Nt >= 2 ? 1 : 0,
          et = vt >= 2 ? 1 : 0,
          Ut = Ot >= 2 ? 1 : 0,
          Gt = Yt >= 1 ? 1 : 0,
          xt = Nt >= 1 ? 1 : 0,
          ht = vt >= 1 ? 1 : 0,
          Zt = Ot >= 1 ? 1 : 0,
          Pt = Rt - St + Qt,
          ut = zt - Mt + Qt,
          gt = lt - Ht + Qt,
          Xt = Bt - ct + Qt,
          Et = Rt - st + 2 * Qt,
          Ft = zt - mt + 2 * Qt,
          yt = lt - et + 2 * Qt,
          Lt = Bt - Ut + 2 * Qt,
          kt = Rt - Gt + 3 * Qt,
          ft = zt - xt + 3 * Qt,
          wt = lt - ht + 3 * Qt,
          At = Bt - Zt + 3 * Qt,
          tj = Rt - 1 + 4 * Qt,
          jj = zt - 1 + 4 * Qt,
          bj = lt - 1 + 4 * Qt,
          dj = Bt - 1 + 4 * Qt,
          qj = 255 & Tt,
          Kj = 255 & nt,
          Wj = 255 & ot,
          Dj = 255 & rt;
        let aj = .6 - Rt * Rt - zt * zt - lt * lt - Bt * Bt;
        if (aj < 0) Kt = 0;
        else {
          const tt = qt[qj + qt[Kj + qt[Wj + qt[Dj]]]] % 32 * 4;
          aj *= aj, Kt = aj * aj * (Jt[tt] * Rt + Jt[tt + 1] * zt + Jt[tt + 2] * lt + Jt[tt + 3] * Bt)
        }
        let Qj = .6 - Pt * Pt - ut * ut - gt * gt - Xt * Xt;
        if (Qj < 0) Wt = 0;
        else {
          const tt = qt[qj + St + qt[Kj + Mt + qt[Wj + Ht + qt[Dj + ct]]]] % 32 * 4;
          Qj *= Qj, Wt = Qj * Qj * (Jt[tt] * Pt + Jt[tt + 1] * ut + Jt[tt + 2] * gt + Jt[tt + 3] * Xt)
        }
        let Cj = .6 - Et * Et - Ft * Ft - yt * yt - Lt * Lt;
        if (Cj < 0) Ct = 0;
        else {
          const tt = qt[qj + st + qt[Kj + mt + qt[Wj + et + qt[Dj + Ut]]]] % 32 * 4;
          Cj *= Cj, Ct = Cj * Cj * (Jt[tt] * Et + Jt[tt + 1] * Ft + Jt[tt + 2] * yt + Jt[tt + 3] * Lt)
        }
        let Jj = .6 - kt * kt - ft * ft - wt * wt - At * At;
        if (Jj < 0) Vt = 0;
        else {
          const tt = qt[qj + Gt + qt[Kj + xt + qt[Wj + ht + qt[Dj + Zt]]]] % 32 * 4;
          Jj *= Jj, Vt = Jj * Jj * (Jt[tt] * kt + Jt[tt + 1] * ft + Jt[tt + 2] * wt + Jt[tt + 3] * At)
        }
        let Vj = .6 - tj * tj - jj * jj - bj * bj - dj * dj;
        if (Vj < 0) pt = 0;
        else {
          const tt = qt[qj + 1 + qt[Kj + 1 + qt[Wj + 1 + qt[Dj + 1]]]] % 32 * 4;
          Vj *= Vj, pt = Vj * Vj * (Jt[tt] * tj + Jt[tt + 1] * jj + Jt[tt + 2] * bj + Jt[tt + 3] * dj)
        }
        return 27 * (Kt + Wt + Ct + Vt + pt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);