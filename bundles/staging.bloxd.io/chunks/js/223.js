export const id = 223;
export const ids = [223];
export const modules = {
  42208: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      f: () => Ys
    });
    var Ps = qs(3220);
    let as = null;

    function Ys(ss) {
      return null !== as && ss === as
    }

    function bs() {
      this.vss = !1, this.stopPropagation = !1, this.Fss = !1, this.disabled = !1
    }
    class gs {
      constructor(ss, Ms) {
        this.version = "0.7.0";
        var qs = Object.assign({}, new bs, Ms || {});
        this.element = ss || document, this.vss = !!qs.vss, this.stopPropagation = !!qs.stopPropagation, this.Fss = !!qs.Fss, this.disabled = !!qs.disabled, this.filterEvents = (ss, Ms) => !0, this.ignoreEvent = ss => !1, this.down = new Ps.EventEmitter, this.up = new Ps.EventEmitter, this.state = {}, this.zss = {
          dx: 0,
          dy: 0,
          cas: 0,
          Sas: 0,
          Kas: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? Fs(this) : document.addEventListener("DOMContentLoaded", (ss => {
          Fs(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
        qs.forEach((Ms => {
          var qs = this._keyBindmap[Ms] || [];
          qs.includes(ss) || (qs.push(ss), this._keyBindmap[Ms] = qs)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var Ms in this._keyBindmap) {
          var qs = this._keyBindmap[Ms],
            Ps = qs.indexOf(ss);
          Ps > -1 && qs.splice(Ps, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var Ms in this._keyBindmap) {
          this._keyBindmap[Ms].forEach((qs => {
            ss[qs] = ss[qs] || [], ss[qs].push(Ms)
          }))
        }
        return ss
      }
      iX() {
        vs(this.zss), vs(this.pressCount), vs(this.releaseCount)
      }
    }

    function vs(ss) {
      for (var Ms in ss) ss[Ms] = 0
    }

    function Fs(ss) {
      window.addEventListener("keydown", is.bind(null, ss, !0), !1), window.addEventListener("keyup", is.bind(null, ss, !1), !1);
      var Ms = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", os.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", Os.bind(void 0, ss), Ms), ss.element.addEventListener("mousedown", Ds.bind(null, ss, !0), Ms), window.document.addEventListener("mouseup", Ds.bind(null, ss, !1), Ms), ss.element.addEventListener("touchmove", ts.bind(null, ss), Ms), ss.element.addEventListener("mousemove", ts.bind(null, ss), Ms), window.PointerEvent, ss.element.addEventListener("wheel", Gs.bind(null, ss), Ms), ss.element.addEventListener("contextmenu", Zs.bind(null, ss), !1), window.addEventListener("blur", Ws.bind(null, ss), !1)
    }
    var zs = 0,
      Xs = 0,
      ds = null;

    function os(ss, Ms) {
      Ms.preventDefault(), Bs(Ms)
    }

    function Bs(ss) {
      let Ms = !1;
      for (let qs = 0; qs < ss.touches.length; ++qs)
        if (ss.touches[qs].identifier === ds) {
          Ms = !0;
          break
        } if (!Ms) {
        const Ms = ss.changedTouches[0];
        zs = Ms.clientX, Xs = Ms.clientY, ds = Ms.identifier
      }
    }

    function Os(ss, Ms) {
      for (var qs = Ms.changedTouches, Ps = 0; Ps < qs.length; ++Ps) qs[Ps].identifier === ds && (ds = null)
    }

    function is(ss, Ms, qs) {
      if (!ss.ignoreEvent(qs)) try {
        Es(ss, qs), Ms && qs.isTrusted && !qs.repeat && ss._keyStates[qs.code] && cs(ss, qs.code)
      } finally {
        Ss(qs.code, Ms, ss, qs)
      }
    }

    function Ds(ss, Ms, qs) {
      if (!ss.ignoreEvent(qs)) try {
        Es(ss, qs)
      } finally {
        ! function(ss, Ms, qs) {
          if ("pointerId" in qs)
            if (Ms) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = qs.pointerId
            } else {
              if (ss._touches.currID !== qs.pointerId) return;
              ss._touches.currID = null
            } var Ps = "button" in qs ? qs.button + 1 : 1;
          Ss("Mouse" + Ps, Ms, ss, qs)
        }(ss, Ms, qs)
      }
    }

    function ts(ss, Ms) {
      var qs = Ms.movementX || Ms.mozMovementX || 0,
        Ps = Ms.movementY || Ms.mozMovementY || 0;
      if (Ms.touches && 0 === (qs | Ps)) {
        var as = function(ss) {
          Bs(ss);
          for (let Ms = 0; Ms < ss.changedTouches.length; ++Ms)
            if (ss.changedTouches[Ms].identifier == ds) {
              const qs = ss.changedTouches[Ms],
                Ps = [qs.clientX - zs, qs.clientY - Xs];
              return zs = qs.clientX, Xs = qs.clientY, Ps
            } return console.error(`Did not find touch id ${ds}`), [0, 0]
        }(Ms);
        qs = as[0], Ps = as[1]
      }
      ss.zss.dx += qs, ss.zss.dy += Ps
    }

    function Gs(ss, Ms) {
      Es(ss, Ms);
      var qs = 1;
      switch (Ms.deltaMode) {
        case 0:
          qs = 1;
          break;
        case 1:
          qs = 12;
          break;
        case 2:
          qs = ss.element.clientHeight || window.innerHeight
      }
      ss.zss.cas += (Ms.deltaX || 0) * qs, ss.zss.Sas += (Ms.deltaY || 0) * qs, ss.zss.Kas += (Ms.deltaZ || 0) * qs
    }

    function Zs(ss, Ms) {
      if (!ss.Fss) return Ms.preventDefault(), !1
    }
    var Us = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function Qs(ss, Ms) {
      return !!ss[Us[Ms]] || ("AltRight" === Ms || "ControlLeft" === Ms) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function Ws(ss, Ms) {
      for (var qs in ss._modifiersHeldThroughBlur = {}, Us) ss._keyStates[qs] && (ss._modifiersHeldThroughBlur[qs] = !0);
      Ms && Ms.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Ms in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[Ms] && !/^Mouse\d/.test(Ms) && cs(ss, Ms)
      }), 0))
    }

    function Es(ss, Ms) {
      var qs = ss._modifiersHeldThroughBlur;
      if (qs && Ms.isTrusted && document.hasFocus())
        for (var Ps in qs) delete qs[Ps], ss._keyStates[Ps] && Ps !== Ms.code && (Qs(Ms, Ps) || cs(ss, Ps))
    }

    function cs(ss, Ms) {
      const qs = {
          code: Ms,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        Ps = as;
      as = qs;
      try {
        Ss(Ms, !1, ss, qs)
      } finally {
        as = Ps
      }
    }

    function Ss(ss, Ms, qs, Ps) {
      var as = qs._keyBindmap[ss];
      as && (ps(qs._keyStates[ss], Ms) && (qs._keyStates[ss] = Ms, as.forEach((ss => {
        (!qs.filterEvents || qs.filterEvents(Ps, ss)) && function(ss, Ms, qs, Ps) {
          var as = Ms ? qs.pressCount : qs.releaseCount;
          as[ss] = (as[ss] || 0) + 1;
          var Ys = qs._bindPressCount[ss] || 0;
          (Ys += Ms ? 1 : -1) < 0 && (Ys = 0);
          qs._bindPressCount[ss] = Ys;
          var bs = qs.state[ss];
          if (ps(bs, Ys)) {
            qs.state[ss] = Ys > 0;
            var gs = Ms ? qs.down : qs.up;
            qs.disabled || gs.emit(ss, Ps)
          }
        }(ss, Ms, qs, Ps)
      }))), "button" in Ps || (qs.vss && !Ps.defaultPrevented && Ps.preventDefault(), qs.stopPropagation && Ps.stopPropagation()))
    }

    function ps(ss, Ms) {
      return ss ? !Ms : Ms
    }
  },
  39653: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Os,
      h: () => is
    });
    var Ps = qs(60),
      as = qs(1777),
      Ys = qs(2431),
      bs = qs(39645),
      gs = qs(766),
      vs = qs(1345),
      Fs = qs.n(vs),
      zs = qs(1552);
    const Xs = [ds()];

    function ds() {
      return {
        source: null,
        direction: null,
        q_: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function os(ss) {
      return Xs.find((Ms => null !== Ms.source && Ms.source === ss))
    }

    function Bs(ss) {
      clearTimeout(ss.timeout), ss.source = null, ss.direction = null, ss.writtenAngle = null, ss.q_ && (ss.q_.style.rotate = "")
    }
    const Os = (0, Ps.memo)((function() {
      const [, ss] = (0, Ps.useReducer)((ss => ss + 1), 0);
      return (0, as.f)("damagedByOtherPlayer", (Ms => {
        let {
          Ua: qs,
          direction: Ps
        } = Ms;
        const as = qs || "nonDirectional",
          Ys = function(ss) {
            var Ms;
            const qs = null !== (Ms = os(ss)) && void 0 !== Ms ? Ms : Xs.find((ss => null === ss.source));
            if (qs) return qs;
            const Ps = {
              source: null,
              direction: null,
              q_: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Xs.push(Ps), Ps
          }(as);
        clearTimeout(Ys.timeout), Ys.source = as, Ys.direction = Ps, Ys.timeout = setTimeout((() => {
          Bs(Ys), ss()
        }), 800), ss()
      })), (0, Ys.c)("kill", (Ms => {
        let {
          killer: qs,
          victim: Ps
        } = Ms;
        const as = qs.local && os(Ps.id);
        as && (Bs(as), ss())
      })), (0, Ps.useEffect)((() => {
        const ss = (0, bs.i)("turnDamageIndicators", is);
        return () => {
          ss(), Xs.forEach(Bs)
        }
      }), []), (0, zs.jsx)("div", {
        className: "DirectionalDamage",
        children: Xs.map(((ss, Ms) => (0, zs.jsx)("div", {
          ref: Ms => {
            ss.q_ = Ms
          },
          className: Fs()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, gs.F)(ss.direction),
            DamageIndicatorIdle: null === ss.source
          })
        }, Ms)))
      })
    }));

    function is(ss) {
      for (const Ms of Xs) {
        if (null === Ms.source || (0, gs.F)(Ms.direction)) continue;
        const qs = Ms.direction - ss;
        qs !== Ms.writtenAngle && (Ms.writtenAngle = qs, Ms.q_.style.rotate = `${qs}rad`)
      }
    }
  },
  39658: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ps,
      e: () => cs
    });
    var Ps = qs(60),
      as = qs(25),
      Ys = qs(39645),
      bs = qs(39661),
      gs = qs(39311),
      vs = qs(39494),
      Fs = qs(2375),
      zs = qs(2431),
      Xs = qs(1552);
    const ds = 20 * Math.PI / 180,
      os = new Map,
      Bs = 25 * Math.PI / 180,
      Os = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        q_: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let is = null,
      Ds = null,
      ts = [];
    const Gs = 2;

    function Zs(ss) {
      const Ms = "combat" === ss.kind || "explosion" === ss.kind,
        qs = null !== Ds && null !== ss.writtenAngle && function(ss, Ms, qs, Ps) {
          const as = Ms.width / 3.8,
            Ys = (Ps ? .7 : .35) * as + 1,
            bs = (Ps ? .175 : .1) * as + 1,
            gs = Ms.width / 2 - bs,
            vs = Math.sin(ss),
            Fs = Math.cos(ss),
            zs = Ms.left + Ms.width / 2 + vs * gs,
            Xs = Ms.top + Ms.height / 2 - Fs * gs,
            ds = Math.abs(Fs) * Ys + Math.abs(vs) * bs,
            os = Math.abs(vs) * Ys + Math.abs(Fs) * bs;
          return qs.some((ss => zs + ds > ss.left - Gs && zs - ds < ss.right + Gs && Xs + os > ss.top - Gs && Xs - os < ss.bottom + Gs))
        }(ss.writtenAngle, Ds, ts, Ms);
      qs !== ss.away && ss.q_ && (ss.away = qs, ss.q_.classList.toggle("SoundCueAway", qs))
    }
    let Us = 0;

    function Qs(ss) {
      var Ms;
      clearTimeout(ss.timeout), null === (Ms = ss.fade) || void 0 === Ms || Ms.cancel(), ss.fade = null, ss.kind = null, ss.writtenAngle = null, ss.away = !1, ss.q_ && (ss.q_.className = "SoundCue SoundCueIdle", ss.q_.style.rotate = "")
    }

    function Ws(ss, Ms) {
      var qs, Ps, as;
      const Ys = performance.now();
      if (Math.abs((0, bs.C)(Us, Ms)) < ds || Ys - (null !== (qs = os.get(ss)) && void 0 !== qs ? qs : -1 / 0) < 250) return;
      os.set(ss, Ys), null === (Ps = is) || void 0 === Ps || Ps();
      const gs = function(ss, Ms) {
          const qs = Os.find((qs => qs.kind === ss && Math.abs((0, bs.C)(qs.direction, Ms)) < Bs));
          if (qs) return qs;
          return Os.find((ss => null === ss.kind)) || Os.reduce(((ss, Ms) => Ms.shownAt < ss.shownAt ? Ms : ss))
        }(ss, Ms),
        vs = gs.q_;
      vs && (clearTimeout(gs.timeout), null === (as = gs.fade) || void 0 === as || as.cancel(), gs.kind = ss, gs.direction = Ms, gs.shownAt = Ys, vs.className = `SoundCue SoundCue-${ss}`, gs.away = !1, Es(gs, Us), Zs(gs), gs.fade = vs.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), gs.timeout = setTimeout((() => {
        Qs(gs)
      }), 1200))
    }

    function Es(ss, Ms) {
      const qs = ss.direction - Ms;
      qs !== ss.writtenAngle && ss.q_ && (ss.writtenAngle = qs, ss.q_.style.rotate = `${qs}rad`, Zs(ss))
    }

    function cs(ss) {
      Us = ss;
      for (const Ms of Os) null !== Ms.kind && Es(Ms, ss)
    }
    const Ss = (0, Ps.memo)((function() {
        const ss = (0, Ps.useRef)(null);
        return (0, Ps.useEffect)((() => {
          const Ms = ss.current,
            qs = () => {
              const {
                anywhere: ss,
                boxes: qs
              } = (0, vs.d)();
              Ms.classList.toggle("SoundDirectionsHidden", ss), Ds = Ms.getBoundingClientRect(), ts = qs;
              for (const Ms of Os) Zs(Ms)
            };
          let Ps = 0;
          const as = () => {
            cancelAnimationFrame(Ps), Ps = requestAnimationFrame((() => {
              Ps = requestAnimationFrame(qs)
            }))
          };
          qs(), is = qs, window.addEventListener("resize", as);
          const Ys = (0, vs.j)(qs),
            bs = new ResizeObserver(qs);
          return bs.observe(Ms), () => {
            bs.disconnect(), Ys(), window.removeEventListener("resize", as), cancelAnimationFrame(Ps), is = null, Ds = null, ts = []
          }
        }), []), (0, Ps.useEffect)((() => {
          const ss = (0, Ys.i)("turnSoundCues", cs),
            Ms = (0, gs.c)(Ws);
          return () => {
            Ms(), ss(), Os.forEach(Qs), os.clear()
          }
        }), []), (0, Xs.jsx)("div", {
          ref: ss,
          className: "SoundDirections",
          children: Os.map(((ss, Ms) => (0, Xs.jsx)("div", {
            ref: Ms => {
              ss.q_ = Ms
            },
            className: "SoundCue SoundCueIdle"
          }, Ms)))
        })
      })),
      ps = (0, Ps.memo)((function() {
        const {
          clientEscMenuOptions: ss
        } = (0, as.p)(["clientEscMenuOptions"]);
        return ss.showSoundDirections ? (0, Xs.jsxs)(Xs.Fragment, {
          children: [(0, Xs.jsx)(Ss, {}), (0, Xs.jsx)(Hs, {})]
        }) : null
      })),
      Hs = (0, Ps.memo)((function() {
        const [ss, Ms] = (0, Ps.useState)((() => {
          var ss;
          return null === (ss = Fs.gameBridge.latest("localPlayerAlive")) || void 0 === ss || ss
        }));
        return (0, zs.c)("localPlayerAliveSet", Ms), (0, vs.f)(!ss), null
      }))
  },
  39494: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      f: () => gs,
      j: () => Fs
    });
    var Ps = qs(60);
    const as = new Set,
      Ys = new Set;

    function bs() {
      for (const ss of Ys) ss()
    }

    function gs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Ps.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return as.add(ss), bs(), () => {
          as.delete(ss) && bs()
        }
      }(Ms) : void 0), [ss, Ms]), (0, Ps.useEffect)((() => {
        ss && bs()
      }), [ss, qs])
    }

    function vs() {
      const ss = [];
      for (const {
          element: qs
        }
        of as) {
        var Ms;
        if (null === qs) return {
          anywhere: !0,
          boxes: []
        };
        const Ps = null === (Ms = qs.current) || void 0 === Ms ? void 0 : Ms.getBoundingClientRect();
        Ps && Ps.width > 0 && ss.push(Ps)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function Fs(ss) {
      return Ys.add(ss), () => {
        Ys.delete(ss)
      }
    }
  },
  39474: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => Ys
    });
    let Ps = !1;

    function as() {
      return Ps
    }

    function Ys(ss) {
      return Ps !== ss && (Ps = ss, !0)
    }
  },
  44189: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      startPadGameplay: () => Us
    });
    qs(44079);
    var Ps = qs(44084),
      as = qs(2875),
      Ys = qs(25),
      bs = qs(42167),
      gs = qs(2762),
      vs = qs(42191),
      Fs = qs(28),
      zs = qs(2779),
      Xs = qs(41489),
      ds = qs(10808),
      os = qs(44092);
    const Bs = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var Os = qs(44111),
      is = qs(10790),
      Ds = qs(42199);
    const ts = ss => ss.padSneakToggled || !!Ys.d.get("clientEscMenuOptions").crouchIsToggle && ss.crouchToggled,
      Gs = () => {
        const ss = (() => {
          const ss = (0, ds.e)();
          let Ms = Bs;
          const qs = new os.d;
          let Ps = !1,
            as = 0;
          const Ys = () => {
            const qs = performance.now(),
              Ys = 0 === as ? 0 : qs - as;
            if (as = qs, !Ps) return ss.discardPending(), null;
            const bs = (0, os.s)(Ms, Ys),
              gs = ss.drainLookDelta(),
              vs = (0, Xs.f)();
            return {
              Sy: (bs.Sy + gs.Sy) * vs,
              Iy: (bs.Iy + gs.Iy) * vs
            }
          };
          return {
            update: (ss, as, bs, gs) => {
              ss.camera.qMs !== Ys && (ss.camera.qMs = Ys), Ps = !0, Ms = (0, os.t)(qs, as, bs, gs, performance.now())
            },
            release: () => {
              Ps = !1, Ms = Bs, qs.reset()
            },
            uninstall: ss => {
              ss.camera.qMs === Ys && (ss.camera.qMs = null)
            }
          }
        })();
        return {
          update: (Ms, qs, Ps) => {
            ss.update((0, zs.h)(), Ms, qs, Ps)
          },
          release: ss.release,
          uninstall: () => {
            const Ms = (0, zs.h)();
            Ms && ss.uninstall(Ms)
          }
        }
      };
    var Zs = qs(44109);
    qs(40733), qs(10678);
    qs(10697).e;
    const Us = () => {
      const ss = (0, Zs.b)((() => {
          const ss = {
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
            bodies: () => (0, bs.b)(),
            look: Gs(),
            move: (Ms, qs) => {
              const Ps = (0, zs.h)(),
                as = Ps.pE.QYs();
              if (ss.x = Ms.x, ss.y = Ms.y, ss.magnitude = Ms.magnitude, ss.headingOffset = Ms.headingOffset, ss.jumpHeld = Ms.jumpHeld, Ms.jumpPressed && (ss.jumpPressedSinceTick = !0), ss.running = Ms.running, ss.sprintHeld = Ms.sprintHeld, qs) {
                const Ms = (0, Os.h)({
                  ...qs,
                  descending: Ps.pE.Zas(Ps.iN).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!Ps.eZ.canCrouch,
                  toggled: ts(as)
                });
                ss.crouchHeld = Ms.crouchHeld, as.padSneakToggled = Ms.toggled, as.crouchToggled = !1, (0, is.e)(Ms.toggled)
              }
              as.gamepad = ss
            },
            stopMoving: () => {
              var Ms;
              Object.assign(ss, {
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
              const qs = null === (Ms = (0, zs.h)()) || void 0 === Ms ? void 0 : Ms.pE.QYs();
              (null === qs || void 0 === qs ? void 0 : qs.gamepad) === ss && (qs.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: ss => {
              const Ms = (0, zs.h)(),
                qs = null === Ms || void 0 === Ms ? void 0 : Ms.pE.QYs();
              "touch" === ss ? ((0, is.e)(!1), null !== qs && void 0 !== qs && qs.padSneakToggled && (qs.padSneakToggled = !1, qs.isTouchscreen && !qs.gamepad && Ms.pE.Vas(Ms.iN).setCrouching(!!Ms.eZ.canCrouch && qs.touchCrouch))) : "gamepad" === ss && qs && (0, is.e)(ts(qs))
            },
            hasPlayer: () => {
              var ss;
              return !(null === (ss = (0, zs.h)()) || void 0 === ss || !ss.iN)
            },
            isPlayerDead: () => {
              var ss;
              const Ms = (0, zs.h)();
              return !1 === (null === (ss = Ms.pE.JYs(Ms.iN)) || void 0 === ss ? void 0 : ss.isAlive)
            },
            isReplayMode: () => {
              var ss, Ms;
              return !(null === (ss = (0, zs.e)()) || void 0 === ss || null === (Ms = ss.client) || void 0 === Ms || !Ms.isReplayMode())
            },
            isFreeCameraOn: () => {
              var ss, Ms, qs;
              return !(null === (ss = (0, zs.e)()) || void 0 === ss || null === (Ms = ss.client) || void 0 === Ms || null === (qs = Ms.freeCameraController) || void 0 === qs || !qs.isEnabled())
            },
            targetsBlock: () => !!(0, zs.h)().yPs,
            selectedSlotEmpty: () => {
              var ss;
              const Ms = (0, zs.h)();
              return !(null !== (ss = Ms.pE.jas(Ms.iN)) && void 0 !== ss && ss.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const ss = (0, zs.h)().eZ;
              return !!ss.creative && !!ss.canPickBlocks
            },
            zoomAllowed: () => !!(0, zs.h)().eZ.canUseZoomKey,
            scrollHotbar: ss => {
              Fs.l.ez("ScrollInventorySlot", ss)
            },
            hasFullInventory: () => (0, vs.b)((0, zs.h)()),
            hasLobbyTab: () => (0, Ds.b)((0, zs.h)().eZ),
            contextActionInputs: () => {
              var ss, Ms, qs, Ps;
              const as = (0, zs.h)();
              return {
                holdingGun: !(null === (ss = as.pE.iYs(as.iN)) || void 0 === ss || null === (Ms = ss.XE) || void 0 === Ms || !Ms.isGun()),
                customButtons: null !== (qs = as.eZ.customButtons) && void 0 !== qs ? qs : null,
                touchscreenActionButton: null !== (Ps = as.eZ.touchscreenActionButton) && void 0 !== Ps ? Ps : null
              }
            },
            pressTouchButton: ss => {
              (0, gs.sendColyMessage)(as.Pj, ss)
            }
          }
        })()),
        Ms = (0, Ps.b)(),
        qs = null,
        Ys = null;
      return () => {
        ss(), Ms(), null === qs || void 0 === qs || qs(), null === Ys || void 0 === Ys || Ys()
      }
    }
  },
  39661: (ss, Ms, qs) => {
    qs.d(Ms, {
      C: () => gs,
      E: () => zs,
      c: () => Ps,
      g: () => os,
      i: () => ds,
      m: () => bs,
      o: () => Os,
      r: () => Xs,
      u: () => vs,
      x: () => is,
      z: () => Fs
    });
    const Ps = Math.PI / 2 - .001,
      as = 2 * Math.PI,
      Ys = 1e-9;

    function bs(ss, Ms) {
      Ms.heading = ss.heading, Ms.pitch = ss.pitch
    }

    function gs(ss, Ms) {
      const qs = Ms - ss;
      return qs - as * Math.floor((qs + Math.PI) / as)
    }

    function vs(ss, Ms, qs) {
      return ss + gs(ss, Ms) * qs
    }

    function Fs(ss) {
      if (!Number.isFinite(ss)) return ss;
      const Ms = ss - as * Math.floor(ss / as);
      return Ms < as ? Ms : 0
    }

    function zs(ss, Ms) {
      return ss + gs(ss, Ms)
    }

    function Xs(ss) {
      return ss < .5 ? 4 * ss * ss * ss : 1 - (-2 * ss + 2) ** 3 / 2
    }

    function ds(ss) {
      return Math.max(-Ps, Math.min(Ps, ss))
    }

    function os(ss, Ms, qs) {
      const Ps = Math.cos(Ms);
      return qs[0] = Ps * Math.sin(ss), qs[1] = -Math.sin(Ms), qs[2] = Ps * Math.cos(ss), qs
    }

    function Bs(ss, Ms, qs, Ps) {
      const as = Math.sqrt(ss * ss + qs * qs);
      return as < Ys && Math.abs(Ms) < Ys || (as >= Ys && (Ps.heading = Math.atan2(ss, qs)), Ps.pitch = ds(Math.atan2(-Ms, as) + 0)), Ps
    }

    function Os(ss, Ms) {
      return Bs(ss[0], ss[1], ss[2], Ms)
    }

    function is(ss, Ms, qs) {
      return Bs(Ms[0] - ss[0], Ms[1] - ss[1], Ms[2] - ss[2], qs)
    }
  },
  39466: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs
    });
    var Ps = qs(436),
      as = qs(25),
      Ys = qs(39474),
      bs = qs(1985),
      gs = qs(2348);

    function vs(ss, Ms) {
      var qs, vs, Fs;
      if (!as.d.get("isKeydownEnabled") || ss.repeat) return;
      const zs = ss.code;
      "Escape" === ss.key ? (0, bs.j)(ss) : null !== (qs = gs.z.OpenSettings) && void 0 !== qs && qs.includes(zs) ? (0, bs.P)(ss, Ps.q.SETTINGS) : null !== (vs = gs.z.OpenCharacterCustomization) && void 0 !== vs && vs.includes(zs) ? (0, Ys.e)() || (0, bs.P)(ss, Ps.q.CUSTOMISATION, Ms()) : null !== (Fs = gs.z.ShowDebugOverlay) && void 0 !== Fs && Fs.includes(zs) && as.d.set({
        showDebugOverlay: !as.d.get("showDebugOverlay")
      })
    }
  },
  39789: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => os,
      g: () => ds,
      h: () => zs,
      l: () => Xs
    });
    const Ps = "Plugin|SeasonPass|RewardsCredited",
      as = 40;
    var Ys = qs(11268),
      bs = qs(39797),
      gs = qs(3968),
      vs = qs(28);
    let Fs = null;

    function zs(ss) {
      Fs = ss
    }

    function Xs() {
      const ss = Fs;
      return Fs = null, ss
    }

    function ds(ss) {
      return "refetchCode" === ss || "devDownloadJson" === ss || ss.startsWith("Plugin")
    }

    function os(ss, Ms) {
      if ("refetchCode" !== ss)
        if ("Plugin|WorldBuilder|WorldLinked" !== ss)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== ss)
            if (ss !== bs.g)
              if (ss !== Ps)
                if (ss !== Ys.i) Promise.all([qs.e(130), qs.e(131), qs.e(127), qs.e(128), qs.e(273)]).then((() => qs(56423))).then((qs => {
                  let {
                    runClientGameMessage: Ps
                  } = qs;
                  Ps(ss, Ms)
                })).catch((Ms => {
                  console.error(`Game message ${ss} failed`, Ms)
                }));
                else {
                  const Ps = (0, Ys.d)(Ms);
                  if (null === Ps) return;
                  Promise.all([qs.e(222), qs.e(221)]).then((() => qs(11245))).then((ss => {
                    let {
                      openRankBenefitPopup: Ms
                    } = ss;
                    Ms(Ps)
                  })).catch((Ms => {
                    console.error(`Game message ${ss} failed`, Ms)
                  }))
                }
      else {
        const Ps = function(ss) {
          if (!Array.isArray(ss)) return null;
          const Ms = ss.filter((ss => "string" === typeof(null === ss || void 0 === ss ? void 0 : ss.name) && "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.amount))).slice(0, as).map((ss => {
            let {
              name: Ms,
              amount: qs
            } = ss;
            return {
              name: Ms,
              amount: qs
            }
          }));
          return Ms.length > 0 ? Ms : null
        }(Ms);
        if (null === Ps) return;
        qs.e(654).then((() => qs(56417))).then((ss => {
          let {
            openSeasonPassRewardsCreditedPopup: Ms
          } = ss;
          Ms(Ps)
        })).catch((Ms => {
          console.error(`Game message ${ss} failed`, Ms)
        }))
      } else(0, gs.b)() && Promise.all([qs.e(277), qs.e(336), qs.e(250)]).then((() => qs(44400))).then((ss => {
        let {
          achievementClientState: qs
        } = ss;
        qs.applyServerMessage(Ms)
      })).catch((ss => {
        console.error("Achievements message failed", ss)
      }));
      else vs.l.ez("showPetUi", Ms);
      else vs.l.ez("WorldLinkedSchematic", Ms);
      else vs.l.ez("refetchCode")
    }
  },
  39797: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => Ps,
      h: () => gs
    });
    const Ps = "Plugin|Achievements",
      as = 8,
      Ys = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function bs(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function gs(ss) {
      return bs(ss) && Ys.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11268: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      h: () => bs,
      i: () => Ps
    });
    const Ps = "Plugin|RankBenefits|Popup",
      as = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Ys = 32,
      bs = 4e3,
      gs = 200;

    function vs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: Ms,
        titleKey: qs,
        textKey: Ps,
        params: bs,
        lapsed: vs,
        textKeyNoPurchase: Fs,
        details: zs,
        noteKey: Xs,
        onlyWhereSold: ds,
        limitLine: os
      } = ss;
      if (Bs = Ms, !as.includes(Bs) || "string" !== typeof qs || "string" !== typeof Ps || "boolean" !== typeof vs) return null;
      var Bs;
      const Os = {};
      if ("object" === typeof bs && null !== bs)
        for (const [as, Ys] of Object.entries(bs)) "string" !== typeof Ys && "number" !== typeof Ys || (Os[as] = Ys);
      const is = Array.isArray(zs) ? zs.filter((ss => "string" === typeof ss)).slice(0, Ys) : [];
      return {
        benefit: Ms,
        titleKey: qs,
        textKey: Ps,
        params: Os,
        lapsed: vs,
        ..."string" === typeof Fs ? {
          textKeyNoPurchase: Fs
        } : {},
        ...is.length > 0 ? {
          details: is
        } : {},
        ..."string" === typeof Xs ? {
          noteKey: Xs
        } : {},
        ...!0 === ds ? {
          onlyWhereSold: ds
        } : {},
        ..."string" === typeof os && "" !== os ? {
          limitLine: os.slice(0, gs)
        } : {}
      }
    }
  },
  42088: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs, Ps, as) {
      var Ys = {};
      return Object.keys(Ps).forEach((function(ss) {
        Ys[ss] = Ps[ss]
      })), Ys.enumerable = !!Ys.enumerable, Ys.configurable = !!Ys.configurable, ("value" in Ys || Ys.initializer) && (Ys.writable = !0), Ys = qs.slice().reverse().reduce((function(qs, Ps) {
        return Ps(ss, Ms, qs) || qs
      }), Ys), as && void 0 !== Ys.initializer && (Ys.value = Ys.initializer ? Ys.initializer.call(as) : void 0, Ys.initializer = void 0), void 0 === Ys.initializer && (Object.defineProperty(ss, Ms, Ys), Ys = null), Ys
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  42080: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs, Ps) {
      qs && Object.defineProperty(ss, Ms, {
        enumerable: qs.enumerable,
        configurable: qs.configurable,
        writable: qs.writable,
        value: qs.initializer ? qs.initializer.call(Ps) : void 0
      })
    }
    qs.d(Ms, {
      e: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);