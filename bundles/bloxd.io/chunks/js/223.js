export const id = 223;
export const ids = [223];
export const modules = {
  42277: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      f: () => Es
    });
    var ks = ts(3226);
    let os = null;

    function Es(ss) {
      return null !== os && ss === os
    }

    function Ps() {
      this.Hss = !1, this.stopPropagation = !1, this.Tss = !1, this.disabled = !1
    }
    class Os {
      constructor(ss, Cs) {
        this.version = "0.7.0";
        var ts = Object.assign({}, new Ps, Cs || {});
        this.element = ss || document, this.Hss = !!ts.Hss, this.stopPropagation = !!ts.stopPropagation, this.Tss = !!ts.Tss, this.disabled = !!ts.disabled, this.filterEvents = (ss, Cs) => !0, this.ignoreEvent = ss => !1, this.down = new ks.EventEmitter, this.up = new ks.EventEmitter, this.state = {}, this.Mss = {
          dx: 0,
          dy: 0,
          Nos: 0,
          jos: 0,
          sEs: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? hs(this) : document.addEventListener("DOMContentLoaded", (ss => {
          hs(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
        ts.forEach((Cs => {
          var ts = this._keyBindmap[Cs] || [];
          ts.includes(ss) || (ts.push(ss), this._keyBindmap[Cs] = ts)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var Cs in this._keyBindmap) {
          var ts = this._keyBindmap[Cs],
            ks = ts.indexOf(ss);
          ks > -1 && ts.splice(ks, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var Cs in this._keyBindmap) {
          this._keyBindmap[Cs].forEach((ts => {
            ss[ts] = ss[ts] || [], ss[ts].push(Cs)
          }))
        }
        return ss
      }
      kD() {
        zs(this.Mss), zs(this.pressCount), zs(this.releaseCount)
      }
    }

    function zs(ss) {
      for (var Cs in ss) ss[Cs] = 0
    }

    function hs(ss) {
      window.addEventListener("keydown", Ts.bind(null, ss, !0), !1), window.addEventListener("keyup", Ts.bind(null, ss, !1), !1);
      var Cs = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", qs.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", Hs.bind(void 0, ss), Cs), ss.element.addEventListener("mousedown", Ms.bind(null, ss, !0), Cs), window.document.addEventListener("mouseup", Ms.bind(null, ss, !1), Cs), ss.element.addEventListener("touchmove", ws.bind(null, ss), Cs), ss.element.addEventListener("mousemove", ws.bind(null, ss), Cs), window.PointerEvent, ss.element.addEventListener("wheel", Xs.bind(null, ss), Cs), ss.element.addEventListener("contextmenu", As.bind(null, ss), !1), window.addEventListener("blur", ns.bind(null, ss), !1)
    }
    var ps = 0,
      xs = 0,
      Ds = null;

    function qs(ss, Cs) {
      Cs.preventDefault(), fs(Cs)
    }

    function fs(ss) {
      let Cs = !1;
      for (let ts = 0; ts < ss.touches.length; ++ts)
        if (ss.touches[ts].identifier === Ds) {
          Cs = !0;
          break
        } if (!Cs) {
        const Cs = ss.changedTouches[0];
        ps = Cs.clientX, xs = Cs.clientY, Ds = Cs.identifier
      }
    }

    function Hs(ss, Cs) {
      for (var ts = Cs.changedTouches, ks = 0; ks < ts.length; ++ks) ts[ks].identifier === Ds && (Ds = null)
    }

    function Ts(ss, Cs, ts) {
      if (!ss.ignoreEvent(ts)) try {
        vs(ss, ts), Cs && ts.isTrusted && !ts.repeat && ss._keyStates[ts.code] && ls(ss, ts.code)
      } finally {
        Vs(ts.code, Cs, ss, ts)
      }
    }

    function Ms(ss, Cs, ts) {
      if (!ss.ignoreEvent(ts)) try {
        vs(ss, ts)
      } finally {
        ! function(ss, Cs, ts) {
          if ("pointerId" in ts)
            if (Cs) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = ts.pointerId
            } else {
              if (ss._touches.currID !== ts.pointerId) return;
              ss._touches.currID = null
            } var ks = "button" in ts ? ts.button + 1 : 1;
          Vs("Mouse" + ks, Cs, ss, ts)
        }(ss, Cs, ts)
      }
    }

    function ws(ss, Cs) {
      var ts = Cs.movementX || Cs.mozMovementX || 0,
        ks = Cs.movementY || Cs.mozMovementY || 0;
      if (Cs.touches && 0 === (ts | ks)) {
        var os = function(ss) {
          fs(ss);
          for (let Cs = 0; Cs < ss.changedTouches.length; ++Cs)
            if (ss.changedTouches[Cs].identifier == Ds) {
              const ts = ss.changedTouches[Cs],
                ks = [ts.clientX - ps, ts.clientY - xs];
              return ps = ts.clientX, xs = ts.clientY, ks
            } return console.error(`Did not find touch id ${Ds}`), [0, 0]
        }(Cs);
        ts = os[0], ks = os[1]
      }
      ss.Mss.dx += ts, ss.Mss.dy += ks
    }

    function Xs(ss, Cs) {
      vs(ss, Cs);
      var ts = 1;
      switch (Cs.deltaMode) {
        case 0:
          ts = 1;
          break;
        case 1:
          ts = 12;
          break;
        case 2:
          ts = ss.element.clientHeight || window.innerHeight
      }
      ss.Mss.Nos += (Cs.deltaX || 0) * ts, ss.Mss.jos += (Cs.deltaY || 0) * ts, ss.Mss.sEs += (Cs.deltaZ || 0) * ts
    }

    function As(ss, Cs) {
      if (!ss.Tss) return Cs.preventDefault(), !1
    }
    var Ss = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function us(ss, Cs) {
      return !!ss[Ss[Cs]] || ("AltRight" === Cs || "ControlLeft" === Cs) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function ns(ss, Cs) {
      for (var ts in ss._modifiersHeldThroughBlur = {}, Ss) ss._keyStates[ts] && (ss._modifiersHeldThroughBlur[ts] = !0);
      Cs && Cs.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Cs in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[Cs] && !/^Mouse\d/.test(Cs) && ls(ss, Cs)
      }), 0))
    }

    function vs(ss, Cs) {
      var ts = ss._modifiersHeldThroughBlur;
      if (ts && Cs.isTrusted && document.hasFocus())
        for (var ks in ts) delete ts[ks], ss._keyStates[ks] && ks !== Cs.code && (us(Cs, ks) || ls(ss, ks))
    }

    function ls(ss, Cs) {
      const ts = {
          code: Cs,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        ks = os;
      os = ts;
      try {
        Vs(Cs, !1, ss, ts)
      } finally {
        os = ks
      }
    }

    function Vs(ss, Cs, ts, ks) {
      var os = ts._keyBindmap[ss];
      os && (Gs(ts._keyStates[ss], Cs) && (ts._keyStates[ss] = Cs, os.forEach((ss => {
        (!ts.filterEvents || ts.filterEvents(ks, ss)) && function(ss, Cs, ts, ks) {
          var os = Cs ? ts.pressCount : ts.releaseCount;
          os[ss] = (os[ss] || 0) + 1;
          var Es = ts._bindPressCount[ss] || 0;
          (Es += Cs ? 1 : -1) < 0 && (Es = 0);
          ts._bindPressCount[ss] = Es;
          var Ps = ts.state[ss];
          if (Gs(Ps, Es)) {
            ts.state[ss] = Es > 0;
            var Os = Cs ? ts.down : ts.up;
            ts.disabled || Os.emit(ss, ks)
          }
        }(ss, Cs, ts, ks)
      }))), "button" in ks || (ts.Hss && !ks.defaultPrevented && ks.preventDefault(), ts.stopPropagation && ks.stopPropagation()))
    }

    function Gs(ss, Cs) {
      return ss ? !Cs : Cs
    }
  },
  39768: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Hs,
      d: () => Ts
    });
    var ks = ts(49),
      os = ts(1762),
      Es = ts(2418),
      Ps = ts(39761),
      Os = ts(707),
      zs = ts(1325),
      hs = ts.n(zs),
      ps = ts(1516);
    const xs = [Ds()];

    function Ds() {
      return {
        source: null,
        direction: null,
        N_: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function qs(ss) {
      return xs.find((Cs => null !== Cs.source && Cs.source === ss))
    }

    function fs(ss) {
      clearTimeout(ss.timeout), ss.source = null, ss.direction = null, ss.writtenAngle = null, ss.N_ && (ss.N_.style.rotate = "")
    }
    const Hs = (0, ks.memo)((function() {
      const [, ss] = (0, ks.useReducer)((ss => ss + 1), 0);
      return (0, os.e)("damagedByOtherPlayer", (Cs => {
        let {
          ro: ts,
          direction: ks
        } = Cs;
        const os = ts || "nonDirectional",
          Es = function(ss) {
            var Cs;
            const ts = null !== (Cs = qs(ss)) && void 0 !== Cs ? Cs : xs.find((ss => null === ss.source));
            if (ts) return ts;
            const ks = {
              source: null,
              direction: null,
              N_: null,
              timeout: void 0,
              writtenAngle: null
            };
            return xs.push(ks), ks
          }(os);
        clearTimeout(Es.timeout), Es.source = os, Es.direction = ks, Es.timeout = setTimeout((() => {
          fs(Es), ss()
        }), 800), ss()
      })), (0, Es.c)("kill", (Cs => {
        let {
          killer: ts,
          victim: ks
        } = Cs;
        const os = ts.local && qs(ks.id);
        os && (fs(os), ss())
      })), (0, ks.useEffect)((() => {
        const ss = (0, Ps.g)("turnDamageIndicators", Ts);
        return () => {
          ss(), xs.forEach(fs)
        }
      }), []), (0, ps.jsx)("div", {
        className: "DirectionalDamage",
        children: xs.map(((ss, Cs) => (0, ps.jsx)("div", {
          ref: Cs => {
            ss.N_ = Cs
          },
          className: hs()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Os.N)(ss.direction),
            DamageIndicatorIdle: null === ss.source
          })
        }, Cs)))
      })
    }));

    function Ts(ss) {
      for (const Cs of xs) {
        if (null === Cs.source || (0, Os.N)(Cs.direction)) continue;
        const ts = Cs.direction - ss;
        ts !== Cs.writtenAngle && (Cs.writtenAngle = ts, Cs.N_.style.rotate = `${ts}rad`)
      }
    }
  },
  39776: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Gs,
      d: () => ls
    });
    var ks = ts(49),
      os = ts(12),
      Es = ts(39761),
      Ps = ts(39778),
      Os = ts(39456),
      zs = ts(39599),
      hs = ts(2347),
      ps = ts(2418),
      xs = ts(1516);
    const Ds = 20 * Math.PI / 180,
      qs = new Map,
      fs = 25 * Math.PI / 180,
      Hs = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        N_: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Ts = null,
      Ms = null,
      ws = [];
    const Xs = 2;

    function As(ss) {
      const Cs = "combat" === ss.kind || "explosion" === ss.kind,
        ts = null !== Ms && null !== ss.writtenAngle && function(ss, Cs, ts, ks) {
          const os = Cs.width / 3.8,
            Es = (ks ? .7 : .35) * os + 1,
            Ps = (ks ? .175 : .1) * os + 1,
            Os = Cs.width / 2 - Ps,
            zs = Math.sin(ss),
            hs = Math.cos(ss),
            ps = Cs.left + Cs.width / 2 + zs * Os,
            xs = Cs.top + Cs.height / 2 - hs * Os,
            Ds = Math.abs(hs) * Es + Math.abs(zs) * Ps,
            qs = Math.abs(zs) * Es + Math.abs(hs) * Ps;
          return ts.some((ss => ps + Ds > ss.left - Xs && ps - Ds < ss.right + Xs && xs + qs > ss.top - Xs && xs - qs < ss.bottom + Xs))
        }(ss.writtenAngle, Ms, ws, Cs);
      ts !== ss.away && ss.N_ && (ss.away = ts, ss.N_.classList.toggle("SoundCueAway", ts))
    }
    let Ss = 0;

    function us(ss) {
      var Cs;
      clearTimeout(ss.timeout), null === (Cs = ss.fade) || void 0 === Cs || Cs.cancel(), ss.fade = null, ss.kind = null, ss.writtenAngle = null, ss.away = !1, ss.N_ && (ss.N_.className = "SoundCue SoundCueIdle", ss.N_.style.rotate = "")
    }

    function ns(ss, Cs) {
      var ts, ks, os;
      const Es = performance.now();
      if (Math.abs((0, Ps.C)(Ss, Cs)) < Ds || Es - (null !== (ts = qs.get(ss)) && void 0 !== ts ? ts : -1 / 0) < 250) return;
      qs.set(ss, Es), null === (ks = Ts) || void 0 === ks || ks();
      const Os = function(ss, Cs) {
          const ts = Hs.find((ts => ts.kind === ss && Math.abs((0, Ps.C)(ts.direction, Cs)) < fs));
          if (ts) return ts;
          return Hs.find((ss => null === ss.kind)) || Hs.reduce(((ss, Cs) => Cs.shownAt < ss.shownAt ? Cs : ss))
        }(ss, Cs),
        zs = Os.N_;
      zs && (clearTimeout(Os.timeout), null === (os = Os.fade) || void 0 === os || os.cancel(), Os.kind = ss, Os.direction = Cs, Os.shownAt = Es, zs.className = `SoundCue SoundCue-${ss}`, Os.away = !1, vs(Os, Ss), As(Os), Os.fade = zs.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Os.timeout = setTimeout((() => {
        us(Os)
      }), 1200))
    }

    function vs(ss, Cs) {
      const ts = ss.direction - Cs;
      ts !== ss.writtenAngle && ss.N_ && (ss.writtenAngle = ts, ss.N_.style.rotate = `${ts}rad`, As(ss))
    }

    function ls(ss) {
      Ss = ss;
      for (const Cs of Hs) null !== Cs.kind && vs(Cs, ss)
    }
    const Vs = (0, ks.memo)((function() {
        const ss = (0, ks.useRef)(null);
        return (0, ks.useEffect)((() => {
          const Cs = ss.current,
            ts = () => {
              const {
                anywhere: ss,
                boxes: ts
              } = (0, zs.e)();
              Cs.classList.toggle("SoundDirectionsHidden", ss), Ms = Cs.getBoundingClientRect(), ws = ts;
              for (const Cs of Hs) As(Cs)
            };
          let ks = 0;
          const os = () => {
            cancelAnimationFrame(ks), ks = requestAnimationFrame((() => {
              ks = requestAnimationFrame(ts)
            }))
          };
          ts(), Ts = ts, window.addEventListener("resize", os);
          const Es = (0, zs.h)(ts),
            Ps = new ResizeObserver(ts);
          return Ps.observe(Cs), () => {
            Ps.disconnect(), Es(), window.removeEventListener("resize", os), cancelAnimationFrame(ks), Ts = null, Ms = null, ws = []
          }
        }), []), (0, ks.useEffect)((() => {
          const ss = (0, Es.g)("turnSoundCues", ls),
            Cs = (0, Os.e)(ns);
          return () => {
            Cs(), ss(), Hs.forEach(us), qs.clear()
          }
        }), []), (0, xs.jsx)("div", {
          ref: ss,
          className: "SoundDirections",
          children: Hs.map(((ss, Cs) => (0, xs.jsx)("div", {
            ref: Cs => {
              ss.N_ = Cs
            },
            className: "SoundCue SoundCueIdle"
          }, Cs)))
        })
      })),
      Gs = (0, ks.memo)((function() {
        const {
          clientEscMenuOptions: ss
        } = (0, os.j)(["clientEscMenuOptions"]);
        return ss.showSoundDirections ? (0, xs.jsxs)(xs.Fragment, {
          children: [(0, xs.jsx)(Vs, {}), (0, xs.jsx)(as, {})]
        }) : null
      })),
      as = (0, ks.memo)((function() {
        const [ss, Cs] = (0, ks.useState)((() => {
          var ss;
          return null === (ss = hs.gameBridge.latest("localPlayerAlive")) || void 0 === ss || ss
        }));
        return (0, ps.c)("localPlayerAliveSet", Cs), (0, zs.g)(!ss), null
      }))
  },
  39599: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => zs,
      g: () => Os,
      h: () => hs
    });
    var ks = ts(49);
    const os = new Set,
      Es = new Set;

    function Ps() {
      for (const ss of Es) ss()
    }

    function Os(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, ks.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return os.add(ss), Ps(), () => {
          os.delete(ss) && Ps()
        }
      }(Cs) : void 0), [ss, Cs]), (0, ks.useEffect)((() => {
        ss && Ps()
      }), [ss, ts])
    }

    function zs() {
      const ss = [];
      for (const {
          element: ts
        }
        of os) {
        var Cs;
        if (null === ts) return {
          anywhere: !0,
          boxes: []
        };
        const ks = null === (Cs = ts.current) || void 0 === Cs ? void 0 : Cs.getBoundingClientRect();
        ks && ks.width > 0 && ss.push(ks)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function hs(ss) {
      return Es.add(ss), () => {
        Es.delete(ss)
      }
    }
  },
  39584: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      c: () => Es
    });
    let ks = !1;

    function os() {
      return ks
    }

    function Es(ss) {
      return ks !== ss && (ks = ss, !0)
    }
  },
  44220: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      startPadGameplay: () => Ss
    });
    ts(44103);
    var ks = ts(44109),
      os = ts(2908),
      Es = ts(12),
      Ps = ts(42233),
      Os = ts(2785),
      zs = ts(42259),
      hs = ts(14),
      ps = ts(2808),
      xs = ts(41535),
      Ds = ts(11046),
      qs = ts(44112);
    const fs = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var Hs = ts(44130),
      Ts = ts(11018),
      Ms = ts(42268);
    const ws = ss => ss.padSneakToggled || !!Es.c.get("clientEscMenuOptions").crouchIsToggle && ss.crouchToggled,
      Xs = () => {
        const ss = (() => {
          const ss = (0, Ds.e)();
          let Cs = fs;
          const ts = new qs.b;
          let ks = !1,
            os = 0;
          const Es = () => {
            const ts = performance.now(),
              Es = 0 === os ? 0 : ts - os;
            if (os = ts, !ks) return ss.discardPending(), null;
            const Ps = (0, qs.l)(Cs, Es),
              Os = ss.drainLookDelta(),
              zs = (0, xs.e)();
            return {
              gJ: (Ps.gJ + Os.gJ) * zs,
              WJ: (Ps.WJ + Os.WJ) * zs
            }
          };
          return {
            update: (ss, os, Ps, Os) => {
              ss.camera.hCs !== Es && (ss.camera.hCs = Es), ks = !0, Cs = (0, qs.p)(ts, os, Ps, Os, performance.now())
            },
            release: () => {
              ks = !1, Cs = fs, ts.reset()
            },
            uninstall: ss => {
              ss.camera.hCs === Es && (ss.camera.hCs = null)
            }
          }
        })();
        return {
          update: (Cs, ts, ks) => {
            ss.update((0, ps.e)(), Cs, ts, ks)
          },
          release: ss.release,
          uninstall: () => {
            const Cs = (0, ps.e)();
            Cs && ss.uninstall(Cs)
          }
        }
      };
    var As = ts(44124);
    ts(40762), ts(10919);
    ts(10936).d;
    const Ss = () => {
      const ss = (0, As.e)((() => {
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
            bodies: () => (0, Ps.d)(),
            look: Xs(),
            move: (Cs, ts) => {
              const ks = (0, ps.e)(),
                os = ks.jF.iEs();
              if (ss.x = Cs.x, ss.y = Cs.y, ss.magnitude = Cs.magnitude, ss.headingOffset = Cs.headingOffset, ss.jumpHeld = Cs.jumpHeld, Cs.jumpPressed && (ss.jumpPressedSinceTick = !0), ss.running = Cs.running, ss.sprintHeld = Cs.sprintHeld, ts) {
                const Cs = (0, Hs.h)({
                  ...ts,
                  descending: ks.jF.Qos(ks.RY).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!ks.mV.canCrouch,
                  toggled: ws(os)
                });
                ss.crouchHeld = Cs.crouchHeld, os.padSneakToggled = Cs.toggled, os.crouchToggled = !1, (0, Ts.g)(Cs.toggled)
              }
              os.gamepad = ss
            },
            stopMoving: () => {
              var Cs;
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
              const ts = null === (Cs = (0, ps.e)()) || void 0 === Cs ? void 0 : Cs.jF.iEs();
              (null === ts || void 0 === ts ? void 0 : ts.gamepad) === ss && (ts.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: ss => {
              const Cs = (0, ps.e)(),
                ts = null === Cs || void 0 === Cs ? void 0 : Cs.jF.iEs();
              "touch" === ss ? ((0, Ts.g)(!1), null !== ts && void 0 !== ts && ts.padSneakToggled && (ts.padSneakToggled = !1, ts.isTouchscreen && !ts.gamepad && Cs.jF.qEs(Cs.RY).setCrouching(!!Cs.mV.canCrouch && ts.touchCrouch))) : "gamepad" === ss && ts && (0, Ts.g)(ws(ts))
            },
            hasPlayer: () => {
              var ss;
              return !(null === (ss = (0, ps.e)()) || void 0 === ss || !ss.RY)
            },
            isPlayerDead: () => {
              var ss;
              const Cs = (0, ps.e)();
              return !1 === (null === (ss = Cs.jF.KEs(Cs.RY)) || void 0 === ss ? void 0 : ss.isAlive)
            },
            isReplayMode: () => {
              var ss, Cs;
              return !(null === (ss = (0, ps.c)()) || void 0 === ss || null === (Cs = ss.client) || void 0 === Cs || !Cs.isReplayMode())
            },
            isFreeCameraOn: () => {
              var ss, Cs, ts;
              return !(null === (ss = (0, ps.c)()) || void 0 === ss || null === (Cs = ss.client) || void 0 === Cs || null === (ts = Cs.freeCameraController) || void 0 === ts || !ts.isEnabled())
            },
            targetsBlock: () => !!(0, ps.e)().zos,
            selectedSlotEmpty: () => {
              var ss;
              const Cs = (0, ps.e)();
              return !(null !== (ss = Cs.jF.HEs(Cs.RY)) && void 0 !== ss && ss.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const ss = (0, ps.e)().mV;
              return !!ss.creative && !!ss.canPickBlocks
            },
            zoomAllowed: () => !!(0, ps.e)().mV.canUseZoomKey,
            scrollHotbar: ss => {
              hs.j.vx("ScrollInventorySlot", ss)
            },
            hasFullInventory: () => (0, zs.e)((0, ps.e)()),
            hasLobbyTab: () => (0, Ms.b)((0, ps.e)().mV),
            contextActionInputs: () => {
              var ss, Cs, ts, ks;
              const os = (0, ps.e)();
              return {
                holdingGun: !(null === (ss = os.jF.REs(os.RY)) || void 0 === ss || null === (Cs = ss.uF) || void 0 === Cs || !Cs.isGun()),
                customButtons: null !== (ts = os.mV.customButtons) && void 0 !== ts ? ts : null,
                touchscreenActionButton: null !== (ks = os.mV.touchscreenActionButton) && void 0 !== ks ? ks : null
              }
            },
            pressTouchButton: ss => {
              (0, Os.sendColyMessage)(os.uj, ss)
            }
          }
        })()),
        Cs = (0, ks.c)(),
        ts = null,
        Es = null;
      return () => {
        ss(), Cs(), null === ts || void 0 === ts || ts(), null === Es || void 0 === Es || Es()
      }
    }
  },
  39778: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => hs,
      C: () => Os,
      G: () => ps,
      d: () => ks,
      f: () => qs,
      h: () => Ds,
      i: () => Ps,
      l: () => Hs,
      p: () => xs,
      s: () => zs,
      w: () => Ts
    });
    const ks = Math.PI / 2 - .001,
      os = 2 * Math.PI,
      Es = 1e-9;

    function Ps(ss, Cs) {
      Cs.heading = ss.heading, Cs.pitch = ss.pitch
    }

    function Os(ss, Cs) {
      const ts = Cs - ss;
      return ts - os * Math.floor((ts + Math.PI) / os)
    }

    function zs(ss, Cs, ts) {
      return ss + Os(ss, Cs) * ts
    }

    function hs(ss) {
      if (!Number.isFinite(ss)) return ss;
      const Cs = ss - os * Math.floor(ss / os);
      return Cs < os ? Cs : 0
    }

    function ps(ss, Cs) {
      return ss + Os(ss, Cs)
    }

    function xs(ss) {
      return ss < .5 ? 4 * ss * ss * ss : 1 - (-2 * ss + 2) ** 3 / 2
    }

    function Ds(ss) {
      return Math.max(-ks, Math.min(ks, ss))
    }

    function qs(ss, Cs, ts) {
      const ks = Math.cos(Cs);
      return ts[0] = ks * Math.sin(ss), ts[1] = -Math.sin(Cs), ts[2] = ks * Math.cos(ss), ts
    }

    function fs(ss, Cs, ts, ks) {
      const os = Math.sqrt(ss * ss + ts * ts);
      return os < Es && Math.abs(Cs) < Es || (os >= Es && (ks.heading = Math.atan2(ss, ts)), ks.pitch = Ds(Math.atan2(-Cs, os) + 0)), ks
    }

    function Hs(ss, Cs) {
      return fs(ss[0], ss[1], ss[2], Cs)
    }

    function Ts(ss, Cs, ts) {
      return fs(Cs[0] - ss[0], Cs[1] - ss[1], Cs[2] - ss[2], ts)
    }
  },
  39577: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(392),
      os = ts(12),
      Es = ts(39584),
      Ps = ts(1974),
      Os = ts(2312);

    function zs(ss, Cs) {
      var ts, zs, hs;
      if (!os.c.get("isKeydownEnabled") || ss.repeat) return;
      const ps = ss.code;
      "Escape" === ss.key ? (0, Ps.i)(ss) : null !== (ts = Os.p.OpenSettings) && void 0 !== ts && ts.includes(ps) ? (0, Ps.K)(ss, ks.l.SETTINGS) : null !== (zs = Os.p.OpenCharacterCustomization) && void 0 !== zs && zs.includes(ps) ? (0, Es.b)() || (0, Ps.K)(ss, ks.l.CUSTOMISATION, Cs()) : null !== (hs = Os.p.ShowDebugOverlay) && void 0 !== hs && hs.includes(ps) && os.c.set({
        showDebugOverlay: !os.c.get("showDebugOverlay")
      })
    }
  },
  39904: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => qs,
      e: () => Ds,
      g: () => ps,
      j: () => xs
    });
    const ks = "Plugin|SeasonPass|RewardsCredited",
      os = 40;
    var Es = ts(11547),
      Ps = ts(39912),
      Os = ts(3995),
      zs = ts(14);
    let hs = null;

    function ps(ss) {
      hs = ss
    }

    function xs() {
      const ss = hs;
      return hs = null, ss
    }

    function Ds(ss) {
      return "refetchCode" === ss || "devDownloadJson" === ss || ss.startsWith("Plugin")
    }

    function qs(ss, Cs) {
      if ("refetchCode" !== ss)
        if ("Plugin|WorldBuilder|WorldLinked" !== ss)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== ss)
            if (ss !== Ps.h)
              if (ss !== ks)
                if (ss !== Es.e) Promise.all([ts.e(130), ts.e(131), ts.e(127), ts.e(128), ts.e(273)]).then((() => ts(56394))).then((ts => {
                  let {
                    runClientGameMessage: ks
                  } = ts;
                  ks(ss, Cs)
                })).catch((Cs => {
                  console.error(`Game message ${ss} failed`, Cs)
                }));
                else {
                  const ks = (0, Es.b)(Cs);
                  if (null === ks) return;
                  Promise.all([ts.e(222), ts.e(221)]).then((() => ts(11512))).then((ss => {
                    let {
                      openRankBenefitPopup: Cs
                    } = ss;
                    Cs(ks)
                  })).catch((Cs => {
                    console.error(`Game message ${ss} failed`, Cs)
                  }))
                }
      else {
        const ks = function(ss) {
          if (!Array.isArray(ss)) return null;
          const Cs = ss.filter((ss => "string" === typeof(null === ss || void 0 === ss ? void 0 : ss.name) && "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.amount))).slice(0, os).map((ss => {
            let {
              name: Cs,
              amount: ts
            } = ss;
            return {
              name: Cs,
              amount: ts
            }
          }));
          return Cs.length > 0 ? Cs : null
        }(Cs);
        if (null === ks) return;
        ts.e(654).then((() => ts(56389))).then((ss => {
          let {
            openSeasonPassRewardsCreditedPopup: Cs
          } = ss;
          Cs(ks)
        })).catch((Cs => {
          console.error(`Game message ${ss} failed`, Cs)
        }))
      } else(0, Os.c)() && Promise.all([ts.e(277), ts.e(336), ts.e(250)]).then((() => ts(44456))).then((ss => {
        let {
          achievementClientState: ts
        } = ss;
        ts.applyServerMessage(Cs)
      })).catch((ss => {
        console.error("Achievements message failed", ss)
      }));
      else zs.j.vx("showPetUi", Cs);
      else zs.j.vx("WorldLinkedSchematic", Cs);
      else zs.j.vx("refetchCode")
    }
  },
  39912: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      h: () => ks,
      l: () => Os
    });
    const ks = "Plugin|Achievements",
      os = 8,
      Es = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Ps(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Os(ss) {
      return Ps(ss) && Es.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11547: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      c: () => Ps,
      e: () => ks
    });
    const ks = "Plugin|RankBenefits|Popup",
      os = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Es = 32,
      Ps = 4e3,
      Os = 200;

    function zs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: Cs,
        titleKey: ts,
        textKey: ks,
        params: Ps,
        lapsed: zs,
        textKeyNoPurchase: hs,
        details: ps,
        noteKey: xs,
        onlyWhereSold: Ds,
        limitLine: qs
      } = ss;
      if (fs = Cs, !os.includes(fs) || "string" !== typeof ts || "string" !== typeof ks || "boolean" !== typeof zs) return null;
      var fs;
      const Hs = {};
      if ("object" === typeof Ps && null !== Ps)
        for (const [os, Es] of Object.entries(Ps)) "string" !== typeof Es && "number" !== typeof Es || (Hs[os] = Es);
      const Ts = Array.isArray(ps) ? ps.filter((ss => "string" === typeof ss)).slice(0, Es) : [];
      return {
        benefit: Cs,
        titleKey: ts,
        textKey: ks,
        params: Hs,
        lapsed: zs,
        ..."string" === typeof hs ? {
          textKeyNoPurchase: hs
        } : {},
        ...Ts.length > 0 ? {
          details: Ts
        } : {},
        ..."string" === typeof xs ? {
          noteKey: xs
        } : {},
        ...!0 === Ds ? {
          onlyWhereSold: Ds
        } : {},
        ..."string" === typeof qs && "" !== qs ? {
          limitLine: qs.slice(0, Os)
        } : {}
      }
    }
  },
  42167: (ss, Cs, ts) => {
    function ks(ss, Cs, ts, ks, os) {
      var Es = {};
      return Object.keys(ks).forEach((function(ss) {
        Es[ss] = ks[ss]
      })), Es.enumerable = !!Es.enumerable, Es.configurable = !!Es.configurable, ("value" in Es || Es.initializer) && (Es.writable = !0), Es = ts.slice().reverse().reduce((function(ts, ks) {
        return ks(ss, Cs, ts) || ts
      }), Es), os && void 0 !== Es.initializer && (Es.value = Es.initializer ? Es.initializer.call(os) : void 0, Es.initializer = void 0), void 0 === Es.initializer && (Object.defineProperty(ss, Cs, Es), Es = null), Es
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  42163: (ss, Cs, ts) => {
    function ks(ss, Cs, ts, ks) {
      ts && Object.defineProperty(ss, Cs, {
        enumerable: ts.enumerable,
        configurable: ts.configurable,
        writable: ts.writable,
        value: ts.initializer ? ts.initializer.call(ks) : void 0
      })
    }
    ts.d(Cs, {
      b: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);