export const id = 123;
export const ids = [123];
export const modules = {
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
  38162: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => nt,
      d: () => ot
    });
    var dt = bt(44),
      qt = bt(1539),
      Kt = bt(2098),
      Wt = bt(38159),
      Dt = bt(645),
      Qt = bt(1116),
      Ct = bt.n(Qt),
      Jt = bt(1317);
    const Vt = [pt()];

    function pt() {
      return {
        source: null,
        direction: null,
        uF: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function It(tt) {
      return Vt.find((jt => null !== jt.source && jt.source === tt))
    }

    function Tt(tt) {
      clearTimeout(tt.timeout), tt.source = null, tt.direction = null, tt.writtenAngle = null, tt.uF && (tt.uF.style.rotate = "")
    }
    const nt = (0, dt.memo)((function() {
      const [, tt] = (0, dt.useReducer)((tt => tt + 1), 0);
      return (0, qt.g)("damagedByOtherPlayer", (jt => {
        let {
          Yq: bt,
          direction: dt
        } = jt;
        const qt = bt || "nonDirectional",
          Kt = function(tt) {
            var jt;
            const bt = null !== (jt = It(tt)) && void 0 !== jt ? jt : Vt.find((tt => null === tt.source));
            if (bt) return bt;
            const dt = {
              source: null,
              direction: null,
              uF: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Vt.push(dt), dt
          }(qt);
        clearTimeout(Kt.timeout), Kt.source = qt, Kt.direction = dt, Kt.timeout = setTimeout((() => {
          Tt(Kt), tt()
        }), 800), tt()
      })), (0, Kt.d)("kill", (jt => {
        let {
          killer: bt,
          victim: dt
        } = jt;
        const qt = bt.local && It(dt.id);
        qt && (Tt(qt), tt())
      })), (0, dt.useEffect)((() => {
        const tt = (0, Wt.e)("turnDamageIndicators", ot);
        return () => {
          tt(), Vt.forEach(Tt)
        }
      }), []), (0, Jt.jsx)("div", {
        className: "DirectionalDamage",
        children: Vt.map(((tt, jt) => (0, Jt.jsx)("div", {
          ref: jt => {
            tt.uF = jt
          },
          className: Ct()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Dt.C)(tt.direction),
            DamageIndicatorIdle: null === tt.source
          })
        }, jt)))
      })
    }));

    function ot(tt) {
      for (const jt of Vt) {
        if (null === jt.source || (0, Dt.C)(jt.direction)) continue;
        const bt = jt.direction - tt;
        bt !== jt.writtenAngle && (jt.writtenAngle = bt, jt.uF.style.rotate = `${bt}rad`)
      }
    }
  },
  38170: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => St,
      e: () => vt
    });
    var dt = bt(44),
      qt = bt(16),
      Kt = bt(38159),
      Wt = bt(38172),
      Dt = bt(37856),
      Qt = bt(38029),
      Ct = bt(2063),
      Jt = bt(2098),
      Vt = bt(1317);
    const pt = 20 * Math.PI / 180,
      It = new Map,
      Tt = 25 * Math.PI / 180,
      nt = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        uF: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let ot = null,
      rt = null,
      it = [];
    const Rt = 2;

    function zt(tt) {
      const jt = "combat" === tt.kind || "explosion" === tt.kind,
        bt = null !== rt && null !== tt.writtenAngle && function(tt, jt, bt, dt) {
          const qt = jt.width / 3.8,
            Kt = (dt ? .7 : .35) * qt + 1,
            Wt = (dt ? .175 : .1) * qt + 1,
            Dt = jt.width / 2 - Wt,
            Qt = Math.sin(tt),
            Ct = Math.cos(tt),
            Jt = jt.left + jt.width / 2 + Qt * Dt,
            Vt = jt.top + jt.height / 2 - Ct * Dt,
            pt = Math.abs(Ct) * Kt + Math.abs(Qt) * Wt,
            It = Math.abs(Qt) * Kt + Math.abs(Ct) * Wt;
          return bt.some((tt => Jt + pt > tt.left - Rt && Jt - pt < tt.right + Rt && Vt + It > tt.top - Rt && Vt - It < tt.bottom + Rt))
        }(tt.writtenAngle, rt, it, jt);
      bt !== tt.away && tt.uF && (tt.away = bt, tt.uF.classList.toggle("SoundCueAway", bt))
    }
    let lt = 0;

    function Bt(tt) {
      var jt;
      clearTimeout(tt.timeout), null === (jt = tt.fade) || void 0 === jt || jt.cancel(), tt.fade = null, tt.kind = null, tt.writtenAngle = null, tt.away = !1, tt.uF && (tt.uF.className = "SoundCue SoundCueIdle", tt.uF.style.rotate = "")
    }

    function Yt(tt, jt) {
      var bt, dt, qt;
      const Kt = performance.now();
      if (Math.abs((0, Wt.u)(lt, jt)) < pt || Kt - (null !== (bt = It.get(tt)) && void 0 !== bt ? bt : -1 / 0) < 250) return;
      It.set(tt, Kt), null === (dt = ot) || void 0 === dt || dt();
      const Dt = function(tt, jt) {
          const bt = nt.find((bt => bt.kind === tt && Math.abs((0, Wt.u)(bt.direction, jt)) < Tt));
          if (bt) return bt;
          return nt.find((tt => null === tt.kind)) || nt.reduce(((tt, jt) => jt.shownAt < tt.shownAt ? jt : tt))
        }(tt, jt),
        Qt = Dt.uF;
      Qt && (clearTimeout(Dt.timeout), null === (qt = Dt.fade) || void 0 === qt || qt.cancel(), Dt.kind = tt, Dt.direction = jt, Dt.shownAt = Kt, Qt.className = `SoundCue SoundCue-${tt}`, Dt.away = !1, Nt(Dt, lt), zt(Dt), Dt.fade = Qt.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Dt.timeout = setTimeout((() => {
        Bt(Dt)
      }), 1200))
    }

    function Nt(tt, jt) {
      const bt = tt.direction - jt;
      bt !== tt.writtenAngle && tt.uF && (tt.writtenAngle = bt, tt.uF.style.rotate = `${bt}rad`, zt(tt))
    }

    function vt(tt) {
      lt = tt;
      for (const jt of nt) null !== jt.kind && Nt(jt, tt)
    }
    const Ot = (0, dt.memo)((function() {
        const tt = (0, dt.useRef)(null);
        return (0, dt.useEffect)((() => {
          const jt = tt.current,
            bt = () => {
              const {
                anywhere: tt,
                boxes: bt
              } = (0, Qt.c)();
              jt.classList.toggle("SoundDirectionsHidden", tt), rt = jt.getBoundingClientRect(), it = bt;
              for (const jt of nt) zt(jt)
            };
          let dt = 0;
          const qt = () => {
            cancelAnimationFrame(dt), dt = requestAnimationFrame((() => {
              dt = requestAnimationFrame(bt)
            }))
          };
          bt(), ot = bt, window.addEventListener("resize", qt);
          const Kt = (0, Qt.h)(bt),
            Wt = new ResizeObserver(bt);
          return Wt.observe(jt), () => {
            Wt.disconnect(), Kt(), window.removeEventListener("resize", qt), cancelAnimationFrame(dt), ot = null, rt = null, it = []
          }
        }), []), (0, dt.useEffect)((() => {
          const tt = (0, Kt.e)("turnSoundCues", vt),
            jt = (0, Dt.d)(Yt);
          return () => {
            jt(), tt(), nt.forEach(Bt), It.clear()
          }
        }), []), (0, Vt.jsx)("div", {
          ref: tt,
          className: "SoundDirections",
          children: nt.map(((tt, jt) => (0, Vt.jsx)("div", {
            ref: jt => {
              tt.uF = jt
            },
            className: "SoundCue SoundCueIdle"
          }, jt)))
        })
      })),
      St = (0, dt.memo)((function() {
        const {
          clientEscMenuOptions: tt
        } = (0, qt.m)(["clientEscMenuOptions"]);
        return tt.showSoundDirections ? (0, Vt.jsxs)(Vt.Fragment, {
          children: [(0, Vt.jsx)(Ot, {}), (0, Vt.jsx)(Mt, {})]
        }) : null
      })),
      Mt = (0, dt.memo)((function() {
        const [tt, jt] = (0, dt.useState)((() => {
          var tt;
          return null === (tt = Ct.gameBridge.latest("localPlayerAlive")) || void 0 === tt || tt
        }));
        return (0, Jt.d)("localPlayerAliveSet", jt), (0, Qt.e)(!tt), null
      }))
  },
  38029: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt,
      e: () => Dt,
      h: () => Ct
    });
    var dt = bt(44);
    const qt = new Set,
      Kt = new Set;

    function Wt() {
      for (const tt of Kt) tt()
    }

    function Dt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, dt.useEffect)((() => tt ? function() {
        const tt = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return qt.add(tt), Wt(), () => {
          qt.delete(tt) && Wt()
        }
      }(jt) : void 0), [tt, jt]), (0, dt.useEffect)((() => {
        tt && Wt()
      }), [tt, bt])
    }

    function Qt() {
      const tt = [];
      for (const {
          element: bt
        }
        of qt) {
        var jt;
        if (null === bt) return {
          anywhere: !0,
          boxes: []
        };
        const dt = null === (jt = bt.current) || void 0 === jt ? void 0 : jt.getBoundingClientRect();
        dt && dt.width > 0 && tt.push(dt)
      }
      return {
        anywhere: !1,
        boxes: tt
      }
    }

    function Ct(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }
  },
  38003: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => Kt
    });
    let dt = !1;

    function qt() {
      return dt
    }

    function Kt(tt) {
      return dt !== tt && (dt = tt, !0)
    }
  },
  42515: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      startPadGameplay: () => lt
    });
    bt(42392);
    var dt = bt(42394),
      qt = bt(2470),
      Kt = bt(16),
      Wt = bt(40557),
      Dt = bt(2367),
      Qt = bt(40578),
      Ct = bt(19),
      Jt = bt(2381),
      Vt = bt(39889),
      pt = bt(10008),
      It = bt(42397);
    const Tt = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var nt = bt(42412),
      ot = bt(9993),
      rt = bt(40580);
    const it = tt => tt.padSneakToggled || !!Kt.e.get("clientEscMenuOptions").crouchIsToggle && tt.crouchToggled,
      Rt = () => {
        const tt = (() => {
          const tt = (0, pt.d)();
          let jt = Tt;
          const bt = new It.d;
          let dt = !1,
            qt = 0;
          const Kt = () => {
            const bt = performance.now(),
              Kt = 0 === qt ? 0 : bt - qt;
            if (qt = bt, !dt) return tt.discardPending(), null;
            const Wt = (0, It.p)(jt, Kt),
              Dt = tt.drainLookDelta(),
              Qt = (0, Vt.e)();
            return {
              QG: (Wt.QG + Dt.QG) * Qt,
              JG: (Wt.JG + Dt.JG) * Qt
            }
          };
          return {
            update: (tt, qt, Wt, Dt) => {
              tt.camera.l_ !== Kt && (tt.camera.l_ = Kt), dt = !0, jt = (0, It.t)(bt, qt, Wt, Dt, performance.now())
            },
            release: () => {
              dt = !1, jt = Tt, bt.reset()
            },
            uninstall: tt => {
              tt.camera.l_ === Kt && (tt.camera.l_ = null)
            }
          }
        })();
        return {
          update: (jt, bt, dt) => {
            tt.update((0, Jt.g)(), jt, bt, dt)
          },
          release: tt.release,
          uninstall: () => {
            const jt = (0, Jt.g)();
            jt && tt.uninstall(jt)
          }
        }
      };
    var zt = bt(42408);
    bt(39174), bt(9883);
    bt(9910).d;
    const lt = () => {
      const tt = (0, zt.e)((() => {
          const tt = {
            x: 0,
            y: 0,
            magnitude: 0,
            headingOffset: 0,
            jumpHeld: !1,
            jumpPressedSinceTick: !1,
            crouchHeld: !1,
            running: !1,
            sprintHeld: !1
          };
          return {
            bodies: () => (0, Wt.b)(),
            look: Rt(),
            move: (jt, bt) => {
              const dt = (0, Jt.g)(),
                qt = dt.lN.cdt();
              if (tt.x = jt.x, tt.y = jt.y, tt.magnitude = jt.magnitude, tt.headingOffset = jt.headingOffset, tt.jumpHeld = jt.jumpHeld, jt.jumpPressed && (tt.jumpPressedSinceTick = !0), tt.running = jt.running, tt.sprintHeld = jt.sprintHeld, bt) {
                const jt = (0, nt.i)({
                  ...bt,
                  descending: dt.lN.sbt(dt.xG).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!dt.aY.canCrouch,
                  toggled: it(qt)
                });
                tt.crouchHeld = jt.crouchHeld, qt.padSneakToggled = jt.toggled, qt.crouchToggled = !1, (0, ot.e)(jt.toggled)
              }
              qt.gamepad = tt
            },
            stopMoving: () => {
              var jt;
              Object.assign(tt, {
                x: 0,
                y: 0,
                magnitude: 0,
                headingOffset: 0,
                jumpHeld: !1,
                jumpPressedSinceTick: !1,
                crouchHeld: !1,
                running: !1,
                sprintHeld: !1
              });
              const bt = null === (jt = (0, Jt.g)()) || void 0 === jt ? void 0 : jt.lN.cdt();
              (null === bt || void 0 === bt ? void 0 : bt.gamepad) === tt && (bt.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: tt => {
              const jt = (0, Jt.g)(),
                bt = null === jt || void 0 === jt ? void 0 : jt.lN.cdt();
              "touch" === tt ? ((0, ot.e)(!1), null !== bt && void 0 !== bt && bt.padSneakToggled && (bt.padSneakToggled = !1, bt.isTouchscreen && !bt.gamepad && jt.lN.tdt(jt.xG).setCrouching(!!jt.aY.canCrouch && bt.touchCrouch))) : "gamepad" === tt && bt && (0, ot.e)(it(bt))
            },
            hasPlayer: () => {
              var tt;
              return !(null === (tt = (0, Jt.g)()) || void 0 === tt || !tt.xG)
            },
            isPlayerDead: () => {
              var tt;
              const jt = (0, Jt.g)();
              return !1 === (null === (tt = jt.lN.Bdt(jt.xG)) || void 0 === tt ? void 0 : tt.isAlive)
            },
            isReplayMode: () => {
              var tt, jt;
              return !(null === (tt = (0, Jt.d)()) || void 0 === tt || null === (jt = tt.client) || void 0 === jt || !jt.isReplayMode())
            },
            isFreeCameraOn: () => {
              var tt, jt, bt;
              return !(null === (tt = (0, Jt.d)()) || void 0 === tt || null === (jt = tt.client) || void 0 === jt || null === (bt = jt.freeCameraController) || void 0 === bt || !bt.isEnabled())
            },
            targetsBlock: () => !!(0, Jt.g)().Ajt,
            selectedSlotEmpty: () => {
              var tt;
              const jt = (0, Jt.g)();
              return !(null !== (tt = jt.lN.ddt(jt.xG)) && void 0 !== tt && tt.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const tt = (0, Jt.g)().aY;
              return !!tt.creative && !!tt.canPickBlocks
            },
            zoomAllowed: () => !!(0, Jt.g)().aY.canUseZoomKey,
            scrollHotbar: tt => {
              Ct.k.kC("ScrollInventorySlot", tt)
            },
            hasFullInventory: () => (0, Qt.d)((0, Jt.g)()),
            hasLobbyTab: () => (0, rt.b)((0, Jt.g)().aY),
            contextActionInputs: () => {
              var tt, jt, bt, dt;
              const qt = (0, Jt.g)();
              return {
                holdingGun: !(null === (tt = qt.lN.Ydt(qt.xG)) || void 0 === tt || null === (jt = tt.oN) || void 0 === jt || !jt.isGun()),
                customButtons: null !== (bt = qt.aY.customButtons) && void 0 !== bt ? bt : null,
                touchscreenActionButton: null !== (dt = qt.aY.touchscreenActionButton) && void 0 !== dt ? dt : null
              }
            },
            pressTouchButton: tt => {
              (0, Dt.sendColyMessage)(qt.Xj, tt)
            }
          }
        })()),
        jt = (0, dt.d)(),
        bt = null,
        Kt = null;
      return () => {
        tt(), jt(), null === bt || void 0 === bt || bt(), null === Kt || void 0 === Kt || Kt()
      }
    }
  },
  38172: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      g: () => pt,
      h: () => Vt,
      j: () => Wt,
      k: () => Tt,
      m: () => Qt,
      q: () => nt,
      s: () => Ct,
      u: () => Dt,
      w: () => Jt
    });
    const dt = Math.PI / 2 - .001,
      qt = 2 * Math.PI,
      Kt = 1e-9;

    function Wt(tt, jt) {
      jt.heading = tt.heading, jt.pitch = tt.pitch
    }

    function Dt(tt, jt) {
      const bt = jt - tt;
      return bt - qt * Math.floor((bt + Math.PI) / qt)
    }

    function Qt(tt, jt, bt) {
      return tt + Dt(tt, jt) * bt
    }

    function Ct(tt) {
      if (!Number.isFinite(tt)) return tt;
      const jt = tt - qt * Math.floor(tt / qt);
      return jt < qt ? jt : 0
    }

    function Jt(tt, jt) {
      return tt + Dt(tt, jt)
    }

    function Vt(tt) {
      return Math.max(-dt, Math.min(dt, tt))
    }

    function pt(tt, jt, bt) {
      const dt = Math.cos(jt);
      return bt[0] = dt * Math.sin(tt), bt[1] = -Math.sin(jt), bt[2] = dt * Math.cos(tt), bt
    }

    function It(tt, jt, bt, dt) {
      const qt = Math.sqrt(tt * tt + bt * bt);
      return qt < Kt && Math.abs(jt) < Kt || (qt >= Kt && (dt.heading = Math.atan2(tt, bt)), dt.pitch = Vt(Math.atan2(-jt, qt) + 0)), dt
    }

    function Tt(tt, jt) {
      return It(tt[0], tt[1], tt[2], jt)
    }

    function nt(tt, jt, bt) {
      return It(jt[0] - tt[0], jt[1] - tt[1], jt[2] - tt[2], bt)
    }
  },
  37996: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt
    });
    var dt = bt(331),
      qt = bt(16),
      Kt = bt(38003),
      Wt = bt(1745),
      Dt = bt(2116);

    function Qt(tt, jt) {
      var bt, Qt, Ct;
      if (!qt.e.get("isKeydownEnabled") || tt.repeat) return;
      const Jt = tt.code;
      "Escape" === tt.key ? (0, Wt.k)(tt) : null !== (bt = Dt.y.OpenSettings) && void 0 !== bt && bt.includes(Jt) ? (0, Wt.z)(tt, dt.t.SETTINGS) : null !== (Qt = Dt.y.OpenCharacterCustomization) && void 0 !== Qt && Qt.includes(Jt) ? (0, Kt.d)() || (0, Wt.z)(tt, dt.t.CUSTOMISATION, jt()) : null !== (Ct = Dt.y.ShowDebugOverlay) && void 0 !== Ct && Ct.includes(Jt) && qt.e.set({
        showDebugOverlay: !qt.e.get("showDebugOverlay")
      })
    }
  },
  37959: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt,
      e: () => Jt,
      h: () => It,
      j: () => Vt
    });
    var dt = bt(348),
      qt = bt(680),
      Kt = bt(686),
      Wt = bt(27);
    const Dt = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Qt = "playSessionGameNameWithVariation",
      Ct = "wasMatchmakePlayer";

    function Jt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j;
      (0, Kt.g)(tt, Dt)
    }

    function Vt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j).setItem(Ct, !0)
    }

    function pt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j;
      return (0, Kt.d)(tt, Dt)
    }

    function It(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt.j;
      const bt = (0, Kt.d)(jt, Dt),
        Jt = function(tt) {
          const jt = tt.getItem(Qt);
          return "string" !== typeof jt ? null : jt
        }(jt),
        Vt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j).getItem(Ct)
        }(jt);
      let pt;
      return pt = null !== bt && null !== Jt && (0, Kt.f)(jt, Dt) && function(tt, jt, bt) {
          const qt = (0, dt._b)(tt),
            Kt = (0, dt._b)(jt),
            Wt = (0, dt.Tb)(tt),
            Dt = (0, dt.Tb)(jt);
          return !(qt !== Kt || !bt) || qt === Kt && Wt === Dt
        }(Jt, tt, Vt) ? bt : (0, qt.i)(), (0, Kt.j)(jt, Dt, pt), jt.setItem(Qt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j).removeItem(Ct)
        }(jt), pt
    }
  },
  37951: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => lt,
      f: () => Bt
    });
    var dt = bt(1076),
      qt = bt(193),
      Kt = bt(345),
      Wt = bt(651),
      Dt = bt(348),
      Qt = bt(1085),
      Ct = bt(670),
      Jt = bt(704),
      Vt = bt(5274),
      pt = bt(75),
      It = bt(111),
      Tt = bt(1880),
      nt = bt(92),
      ot = bt(37959),
      rt = bt(27),
      it = bt(684),
      Rt = bt(655),
      zt = bt(37968);

    function lt() {
      var tt, jt;
      return [...null !== (tt = navigator.languages) && void 0 !== tt ? tt : [null !== (jt = navigator.language) && void 0 !== jt ? jt : "none"], "EN-gb"]
    }

    function Bt(tt, jt, bt, Bt, Yt) {
      const Nt = (0, dt.m)(jt) ? (0, dt.q)(jt) : null,
        vt = tt.isLoggedIn() && void 0 !== (0, qt.d)(Kt.m, It.siteUsed) ? (0, Rt.f)() : null,
        Ot = {
          cookies: (0, Tt.getAllCookiesForGameNameWithVariation)(jt),
          isMobile: (0, pt.isMobile)(),
          isUsingCustomGameTexturePack: null !== Nt && Yt(Nt),
          generalCookies: {
            joinDiscord: !!rt.f.getItem("DiscordPressed"),
            newGo: Vt.b,
            ...tt.getMetricsCookies(),
            trafficCode: Bt,
            compliance: pt.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, pt.getBrowserName)(),
            version: (0, pt.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, pt.getPlatformType)(),
            deviceType: (0, nt.b)()
          },
          isLoggedIn: tt.isLoggedIn(),
          lobbyName: bt,
          languages: lt(),
          version: Wt.c,
          siteUsed: It.siteUsed,
          subsiteUsed: It.subsiteUsed,
          playSessionId: (0, ot.h)(jt),
          visitSessionId: (0, it.getVisitSessionId)(),
          clientReason: Ct.u.reason,
          budgetBasis: (0, zt.j)(),
          ...null !== Jt.o && {
            diagClaim: Jt.o.claimId
          },
          ...null !== vt && {
            webGpuLoss: vt
          }
        };
      return null !== Nt && (0, Dt.Mc)(Nt) ? (Ot.lobbyName = (0, dt.i)(Nt, (0, dt.p)(jt), bt), {
        roomName: `classic_${Qt.i}`,
        joinOptions: Ot
      }) : {
        roomName: jt,
        joinOptions: Ot
      }
    }
  },
  5739: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => pt,
      i: () => Qt,
      j: () => Tt,
      m: () => Ct,
      o: () => It
    });
    var dt = bt(5747),
      qt = bt(5751);
    const Kt = !1,
      Wt = dt.g.map((tt => {
        const jt = [];
        for (let Kt = 1; Kt <= tt.reach; Kt++) jt.push(qt.h[(0, dt.f)(tt.source, Kt)].id);
        const bt = "water" === tt.family;
        return Object.freeze({
          name: tt.kind,
          family: tt.family,
          reach: tt.reach,
          stepTicks: bt ? 5 : 10,
          slopeDistance: bt ? 4 : 2,
          sourceId: qt.h[tt.source].id,
          fallingId: qt.h[(0, dt.d)(tt.source)].id,
          flowingIds: Object.freeze(jt),
          makesSources: bt,
          stillId: qt.h[tt.still].id
        })
      })),
      Dt = new Map;
    for (const nt of Wt) Dt.set(nt.sourceId, Object.freeze({
      kind: nt,
      state: "source",
      distance: 0
    })), Dt.set(nt.fallingId, Object.freeze({
      kind: nt,
      state: "falling",
      distance: 0
    })), nt.flowingIds.forEach(((tt, jt) => {
      Dt.set(tt, Object.freeze({
        kind: nt,
        state: "flowing",
        distance: jt + 1
      }))
    }));

    function Qt(tt) {
      return Wt.find((jt => jt.name === tt))
    }

    function Ct(tt) {
      return null === tt ? void 0 : Dt.get(tt)
    }
    const Jt = new Uint8Array(65536);
    for (const [nt, ot] of Dt) Jt[nt] = "source" === ot.state ? 1 : 2;
    const Vt = new Map;
    for (const nt of Wt) Vt.set(nt.stillId, nt.family);

    function pt(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = Ct(tt)) || void 0 === bt ? void 0 : bt.kind.family) && void 0 !== jt ? jt : It(tt)
    }

    function It(tt) {
      var jt;
      return null === tt ? null : null !== (jt = Vt.get(tt)) && void 0 !== jt ? jt : null
    }
    qt.h.Obsidian.id, qt.h["Messy Stone"].id;

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let tt = 0;
        for (const jt of Wt) tt = Math.max(tt, jt.stillId, jt.sourceId, jt.fallingId, ...jt.flowingIds);
        return tt
      }() + 1;
      const jt = new Uint8Array(tt);
      for (const bt of Wt) {
        const dt = ("water" === bt.family ? 1 : 2) << 4;
        for (const qt of [bt.stillId, bt.sourceId, bt.fallingId, ...bt.flowingIds]) qt < tt && (jt[qt] = dt)
      }
      return jt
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
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);