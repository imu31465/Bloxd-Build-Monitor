export const id = 262;
export const ids = [262];
export const modules = {
  41180: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Ds
    });
    var Ts = fs(2915);
    let ws = null;

    function Ds(ss) {
      return null !== ws && ss === ws
    }

    function Ks() {
      this.Q_ = !1, this.stopPropagation = !1, this.f_ = !1, this.disabled = !1
    }
    class ls {
      constructor(ss, Qs) {
        this.version = "0.7.0";
        var fs = Object.assign({}, new Ks, Qs || {});
        this.element = ss || document, this.Q_ = !!fs.Q_, this.stopPropagation = !!fs.stopPropagation, this.f_ = !!fs.f_, this.disabled = !!fs.disabled, this.filterEvents = (ss, Qs) => !0, this.ignoreEvent = ss => !1, this.down = new Ts.EventEmitter, this.up = new Ts.EventEmitter, this.state = {}, this.T_ = {
          dx: 0,
          dy: 0,
          KTs: 0,
          FTs: 0,
          vTs: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? vs(this) : document.addEventListener("DOMContentLoaded", (ss => {
          vs(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
        fs.forEach((Qs => {
          var fs = this._keyBindmap[Qs] || [];
          fs.includes(ss) || (fs.push(ss), this._keyBindmap[Qs] = fs)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var Qs in this._keyBindmap) {
          var fs = this._keyBindmap[Qs],
            Ts = fs.indexOf(ss);
          Ts > -1 && fs.splice(Ts, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var Qs in this._keyBindmap) {
          this._keyBindmap[Qs].forEach((fs => {
            ss[fs] = ss[fs] || [], ss[fs].push(Qs)
          }))
        }
        return ss
      }
      kH() {
        Fs(this.T_), Fs(this.pressCount), Fs(this.releaseCount)
      }
    }

    function Fs(ss) {
      for (var Qs in ss) ss[Qs] = 0
    }

    function vs(ss) {
      window.addEventListener("keydown", Ms.bind(null, ss, !0), !1), window.addEventListener("keyup", Ms.bind(null, ss, !1), !1);
      var Qs = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", Bs.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", As.bind(void 0, ss), Qs), ss.element.addEventListener("mousedown", ys.bind(null, ss, !0), Qs), window.document.addEventListener("mouseup", ys.bind(null, ss, !1), Qs), ss.element.addEventListener("touchmove", es.bind(null, ss), Qs), ss.element.addEventListener("mousemove", es.bind(null, ss), Qs), window.PointerEvent, ss.element.addEventListener("wheel", ns.bind(null, ss), Qs), ss.element.addEventListener("contextmenu", Ns.bind(null, ss), !1), window.addEventListener("blur", Cs.bind(null, ss), !1)
    }
    var Us = 0,
      Hs = 0,
      as = null;

    function Bs(ss, Qs) {
      Qs.preventDefault(), Os(Qs)
    }

    function Os(ss) {
      let Qs = !1;
      for (let fs = 0; fs < ss.touches.length; ++fs)
        if (ss.touches[fs].identifier === as) {
          Qs = !0;
          break
        } if (!Qs) {
        const Qs = ss.changedTouches[0];
        Us = Qs.clientX, Hs = Qs.clientY, as = Qs.identifier
      }
    }

    function As(ss, Qs) {
      for (var fs = Qs.changedTouches, Ts = 0; Ts < fs.length; ++Ts) fs[Ts].identifier === as && (as = null)
    }

    function Ms(ss, Qs, fs) {
      if (!ss.ignoreEvent(fs)) try {
        ks(ss, fs), Qs && fs.isTrusted && !fs.repeat && ss._keyStates[fs.code] && hs(ss, fs.code)
      } finally {
        Zs(fs.code, Qs, ss, fs)
      }
    }

    function ys(ss, Qs, fs) {
      if (!ss.ignoreEvent(fs)) try {
        ks(ss, fs)
      } finally {
        ! function(ss, Qs, fs) {
          if ("pointerId" in fs)
            if (Qs) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = fs.pointerId
            } else {
              if (ss._touches.currID !== fs.pointerId) return;
              ss._touches.currID = null
            } var Ts = "button" in fs ? fs.button + 1 : 1;
          Zs("Mouse" + Ts, Qs, ss, fs)
        }(ss, Qs, fs)
      }
    }

    function es(ss, Qs) {
      var fs = Qs.movementX || Qs.mozMovementX || 0,
        Ts = Qs.movementY || Qs.mozMovementY || 0;
      if (Qs.touches && 0 === (fs | Ts)) {
        var ws = function(ss) {
          Os(ss);
          for (let Qs = 0; Qs < ss.changedTouches.length; ++Qs)
            if (ss.changedTouches[Qs].identifier == as) {
              const fs = ss.changedTouches[Qs],
                Ts = [fs.clientX - Us, fs.clientY - Hs];
              return Us = fs.clientX, Hs = fs.clientY, Ts
            } return console.error(`Did not find touch id ${as}`), [0, 0]
        }(Qs);
        fs = ws[0], Ts = ws[1]
      }
      ss.T_.dx += fs, ss.T_.dy += Ts
    }

    function ns(ss, Qs) {
      ks(ss, Qs);
      var fs = 1;
      switch (Qs.deltaMode) {
        case 0:
          fs = 1;
          break;
        case 1:
          fs = 12;
          break;
        case 2:
          fs = ss.element.clientHeight || window.innerHeight
      }
      ss.T_.KTs += (Qs.deltaX || 0) * fs, ss.T_.FTs += (Qs.deltaY || 0) * fs, ss.T_.vTs += (Qs.deltaZ || 0) * fs
    }

    function Ns(ss, Qs) {
      if (!ss.f_) return Qs.preventDefault(), !1
    }
    var cs = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function Gs(ss, Qs) {
      return !!ss[cs[Qs]] || ("AltRight" === Qs || "ControlLeft" === Qs) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function Cs(ss, Qs) {
      for (var fs in ss._modifiersHeldThroughBlur = {}, cs) ss._keyStates[fs] && (ss._modifiersHeldThroughBlur[fs] = !0);
      Qs && Qs.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Qs in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[Qs] && !/^Mouse\d/.test(Qs) && hs(ss, Qs)
      }), 0))
    }

    function ks(ss, Qs) {
      var fs = ss._modifiersHeldThroughBlur;
      if (fs && Qs.isTrusted && document.hasFocus())
        for (var Ts in fs) delete fs[Ts], ss._keyStates[Ts] && Ts !== Qs.code && (Gs(Qs, Ts) || hs(ss, Ts))
    }

    function hs(ss, Qs) {
      const fs = {
          code: Qs,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        Ts = ws;
      ws = fs;
      try {
        Zs(Qs, !1, ss, fs)
      } finally {
        ws = Ts
      }
    }

    function Zs(ss, Qs, fs, Ts) {
      var ws = fs._keyBindmap[ss];
      ws && (Ls(fs._keyStates[ss], Qs) && (fs._keyStates[ss] = Qs, ws.forEach((ss => {
        (!fs.filterEvents || fs.filterEvents(Ts, ss)) && function(ss, Qs, fs, Ts) {
          var ws = Qs ? fs.pressCount : fs.releaseCount;
          ws[ss] = (ws[ss] || 0) + 1;
          var Ds = fs._bindPressCount[ss] || 0;
          (Ds += Qs ? 1 : -1) < 0 && (Ds = 0);
          fs._bindPressCount[ss] = Ds;
          var Ks = fs.state[ss];
          if (Ls(Ks, Ds)) {
            fs.state[ss] = Ds > 0;
            var ls = Qs ? fs.down : fs.up;
            fs.disabled || ls.emit(ss, Ts)
          }
        }(ss, Qs, fs, Ts)
      }))), "button" in Ts || (fs.Q_ && !Ts.defaultPrevented && Ts.preventDefault(), fs.stopPropagation && Ts.stopPropagation()))
    }

    function Ls(ss, Qs) {
      return ss ? !Qs : Qs
    }
  },
  38711: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => As,
      g: () => Ms
    });
    var Ts = fs(53),
      ws = fs(1600),
      Ds = fs(2192),
      Ks = fs(38707),
      ls = fs(641),
      Fs = fs(1165),
      vs = fs.n(Fs),
      Us = fs(1357);
    const Hs = [as()];

    function as() {
      return {
        source: null,
        direction: null,
        kY: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Bs(ss) {
      return Hs.find((Qs => null !== Qs.source && Qs.source === ss))
    }

    function Os(ss) {
      clearTimeout(ss.timeout), ss.source = null, ss.direction = null, ss.writtenAngle = null, ss.kY && (ss.kY.style.rotate = "")
    }
    const As = (0, Ts.memo)((function() {
      const [, ss] = (0, Ts.useReducer)((ss => ss + 1), 0);
      return (0, ws.f)("damagedByOtherPlayer", (Qs => {
        let {
          jT: fs,
          direction: Ts
        } = Qs;
        const ws = fs || "nonDirectional",
          Ds = function(ss) {
            var Qs;
            const fs = null !== (Qs = Bs(ss)) && void 0 !== Qs ? Qs : Hs.find((ss => null === ss.source));
            if (fs) return fs;
            const Ts = {
              source: null,
              direction: null,
              kY: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Hs.push(Ts), Ts
          }(ws);
        clearTimeout(Ds.timeout), Ds.source = ws, Ds.direction = Ts, Ds.timeout = setTimeout((() => {
          Os(Ds), ss()
        }), 800), ss()
      })), (0, Ds.b)("kill", (Qs => {
        let {
          killer: fs,
          victim: Ts
        } = Qs;
        const ws = fs.local && Bs(Ts.id);
        ws && (Os(ws), ss())
      })), (0, Ts.useEffect)((() => {
        const ss = (0, Ks.h)("turnDamageIndicators", Ms);
        return () => {
          ss(), Hs.forEach(Os)
        }
      }), []), (0, Us.jsx)("div", {
        className: "DirectionalDamage",
        children: Hs.map(((ss, Qs) => (0, Us.jsx)("div", {
          ref: Qs => {
            ss.kY = Qs
          },
          className: vs()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, ls.O)(ss.direction),
            DamageIndicatorIdle: null === ss.source
          })
        }, Qs)))
      })
    }));

    function Ms(ss) {
      for (const Qs of Hs) {
        if (null === Qs.source || (0, ls.O)(Qs.direction)) continue;
        const fs = Qs.direction - ss;
        fs !== Qs.writtenAngle && (Qs.writtenAngle = fs, Qs.kY.style.rotate = `${fs}rad`)
      }
    }
  },
  38718: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ls,
      e: () => hs
    });
    var Ts = fs(53),
      ws = fs(20),
      Ds = fs(38707),
      Ks = fs(38725),
      ls = fs(38487),
      Fs = fs(38600),
      vs = fs(2147),
      Us = fs(2192),
      Hs = fs(1357);
    const as = 20 * Math.PI / 180,
      Bs = new Map,
      Os = 25 * Math.PI / 180,
      As = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        kY: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Ms = null,
      ys = null,
      es = [];
    const ns = 2;

    function Ns(ss) {
      const Qs = "combat" === ss.kind || "explosion" === ss.kind,
        fs = null !== ys && null !== ss.writtenAngle && function(ss, Qs, fs, Ts) {
          const ws = Qs.width / 3.8,
            Ds = (Ts ? .7 : .35) * ws + 1,
            Ks = (Ts ? .175 : .1) * ws + 1,
            ls = Qs.width / 2 - Ks,
            Fs = Math.sin(ss),
            vs = Math.cos(ss),
            Us = Qs.left + Qs.width / 2 + Fs * ls,
            Hs = Qs.top + Qs.height / 2 - vs * ls,
            as = Math.abs(vs) * Ds + Math.abs(Fs) * Ks,
            Bs = Math.abs(Fs) * Ds + Math.abs(vs) * Ks;
          return fs.some((ss => Us + as > ss.left - ns && Us - as < ss.right + ns && Hs + Bs > ss.top - ns && Hs - Bs < ss.bottom + ns))
        }(ss.writtenAngle, ys, es, Qs);
      fs !== ss.away && ss.kY && (ss.away = fs, ss.kY.classList.toggle("SoundCueAway", fs))
    }
    let cs = 0;

    function Gs(ss) {
      var Qs;
      clearTimeout(ss.timeout), null === (Qs = ss.fade) || void 0 === Qs || Qs.cancel(), ss.fade = null, ss.kind = null, ss.writtenAngle = null, ss.away = !1, ss.kY && (ss.kY.className = "SoundCue SoundCueIdle", ss.kY.style.rotate = "")
    }

    function Cs(ss, Qs) {
      var fs, Ts, ws;
      const Ds = performance.now();
      if (Math.abs((0, Ks.C)(cs, Qs)) < as || Ds - (null !== (fs = Bs.get(ss)) && void 0 !== fs ? fs : -1 / 0) < 250) return;
      Bs.set(ss, Ds), null === (Ts = Ms) || void 0 === Ts || Ts();
      const ls = function(ss, Qs) {
          const fs = As.find((fs => fs.kind === ss && Math.abs((0, Ks.C)(fs.direction, Qs)) < Os));
          if (fs) return fs;
          return As.find((ss => null === ss.kind)) || As.reduce(((ss, Qs) => Qs.shownAt < ss.shownAt ? Qs : ss))
        }(ss, Qs),
        Fs = ls.kY;
      Fs && (clearTimeout(ls.timeout), null === (ws = ls.fade) || void 0 === ws || ws.cancel(), ls.kind = ss, ls.direction = Qs, ls.shownAt = Ds, Fs.className = `SoundCue SoundCue-${ss}`, ls.away = !1, ks(ls, cs), Ns(ls), ls.fade = Fs.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), ls.timeout = setTimeout((() => {
        Gs(ls)
      }), 1200))
    }

    function ks(ss, Qs) {
      const fs = ss.direction - Qs;
      fs !== ss.writtenAngle && ss.kY && (ss.writtenAngle = fs, ss.kY.style.rotate = `${fs}rad`, Ns(ss))
    }

    function hs(ss) {
      cs = ss;
      for (const Qs of As) null !== Qs.kind && ks(Qs, ss)
    }
    const Zs = (0, Ts.memo)((function() {
        const ss = (0, Ts.useRef)(null);
        return (0, Ts.useEffect)((() => {
          const Qs = ss.current,
            fs = () => {
              const {
                anywhere: ss,
                boxes: fs
              } = (0, Fs.c)();
              Qs.classList.toggle("SoundDirectionsHidden", ss), ys = Qs.getBoundingClientRect(), es = fs;
              for (const Qs of As) Ns(Qs)
            };
          let Ts = 0;
          const ws = () => {
            cancelAnimationFrame(Ts), Ts = requestAnimationFrame((() => {
              Ts = requestAnimationFrame(fs)
            }))
          };
          fs(), Ms = fs, window.addEventListener("resize", ws);
          const Ds = (0, Fs.e)(fs),
            Ks = new ResizeObserver(fs);
          return Ks.observe(Qs), () => {
            Ks.disconnect(), Ds(), window.removeEventListener("resize", ws), cancelAnimationFrame(Ts), Ms = null, ys = null, es = []
          }
        }), []), (0, Ts.useEffect)((() => {
          const ss = (0, Ds.h)("turnSoundCues", hs),
            Qs = (0, ls.d)(Cs);
          return () => {
            Qs(), ss(), As.forEach(Gs), Bs.clear()
          }
        }), []), (0, Hs.jsx)("div", {
          ref: ss,
          className: "SoundDirections",
          children: As.map(((ss, Qs) => (0, Hs.jsx)("div", {
            ref: Qs => {
              ss.kY = Qs
            },
            className: "SoundCue SoundCueIdle"
          }, Qs)))
        })
      })),
      Ls = (0, Ts.memo)((function() {
        const {
          clientEscMenuOptions: ss
        } = (0, ws.o)(["clientEscMenuOptions"]);
        return ss.showSoundDirections ? (0, Hs.jsxs)(Hs.Fragment, {
          children: [(0, Hs.jsx)(Zs, {}), (0, Hs.jsx)(ds, {})]
        }) : null
      })),
      ds = (0, Ts.memo)((function() {
        const [ss, Qs] = (0, Ts.useState)((() => {
          var ss;
          return null === (ss = vs.gameBridge.latest("localPlayerAlive")) || void 0 === ss || ss
        }));
        return (0, Us.b)("localPlayerAliveSet", Qs), (0, Fs.d)(!ss), null
      }))
  },
  38600: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      d: () => ls,
      e: () => vs
    });
    var Ts = fs(53);
    const ws = new Set,
      Ds = new Set;

    function Ks() {
      for (const ss of Ds) ss()
    }

    function ls(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Ts.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return ws.add(ss), Ks(), () => {
          ws.delete(ss) && Ks()
        }
      }(Qs) : void 0), [ss, Qs]), (0, Ts.useEffect)((() => {
        ss && Ks()
      }), [ss, fs])
    }

    function Fs() {
      const ss = [];
      for (const {
          element: fs
        }
        of ws) {
        var Qs;
        if (null === fs) return {
          anywhere: !0,
          boxes: []
        };
        const Ts = null === (Qs = fs.current) || void 0 === Qs ? void 0 : Qs.getBoundingClientRect();
        Ts && Ts.width > 0 && ss.push(Ts)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function vs(ss) {
      return Ds.add(ss), () => {
        Ds.delete(ss)
      }
    }
  },
  38584: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      f: () => Ds
    });
    let Ts = !1;

    function ws() {
      return Ts
    }

    function Ds(ss) {
      return Ts !== ss && (Ts = ss, !0)
    }
  },
  43062: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      startPadGameplay: () => cs
    });
    fs(42941);
    var Ts = fs(42946),
      ws = fs(2536),
      Ds = fs(20),
      Ks = fs(41138),
      ls = fs(2421),
      Fs = fs(41169),
      vs = fs(28),
      Us = fs(2438),
      Hs = fs(40442),
      as = fs(10239),
      Bs = fs(42951);
    const Os = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var As = fs(42969),
      Ms = fs(10214),
      ys = fs(41177);
    const es = ss => ss.padSneakToggled || !!Ds.d.get("clientEscMenuOptions").crouchIsToggle && ss.crouchToggled,
      ns = () => {
        const ss = (() => {
          const ss = (0, as.b)();
          let Qs = Os;
          const fs = new Bs.e;
          let Ts = !1,
            ws = 0;
          const Ds = () => {
            const fs = performance.now(),
              Ds = 0 === ws ? 0 : fs - ws;
            if (ws = fs, !Ts) return ss.discardPending(), null;
            const Ks = (0, Bs.r)(Qs, Ds),
              ls = ss.drainLookDelta(),
              Fs = (0, Hs.h)();
            return {
              Qq: (Ks.Qq + ls.Qq) * Fs,
              wq: (Ks.wq + ls.wq) * Fs
            }
          };
          return {
            update: (ss, ws, Ks, ls) => {
              ss.camera.o5 !== Ds && (ss.camera.o5 = Ds), Ts = !0, Qs = (0, Bs.v)(fs, ws, Ks, ls, performance.now())
            },
            release: () => {
              Ts = !1, Qs = Os, fs.reset()
            },
            uninstall: ss => {
              ss.camera.o5 === Ds && (ss.camera.o5 = null)
            }
          }
        })();
        return {
          update: (Qs, fs, Ts) => {
            ss.update((0, Us.h)(), Qs, fs, Ts)
          },
          release: ss.release,
          uninstall: () => {
            const Qs = (0, Us.h)();
            Qs && ss.uninstall(Qs)
          }
        }
      };
    var Ns = fs(42963);
    fs(39700), fs(10104);
    fs(10123).c;
    const cs = () => {
      const ss = (0, Ns.b)((() => {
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
            bodies: () => (0, Ks.b)(),
            look: ns(),
            move: (Qs, fs) => {
              const Ts = (0, Us.h)(),
                ws = Ts.YC.STs();
              if (ss.x = Qs.x, ss.y = Qs.y, ss.magnitude = Qs.magnitude, ss.headingOffset = Qs.headingOffset, ss.jumpHeld = Qs.jumpHeld, Qs.jumpPressed && (ss.jumpPressedSinceTick = !0), ss.running = Qs.running, ss.sprintHeld = Qs.sprintHeld, fs) {
                const Qs = (0, As.g)({
                  ...fs,
                  descending: Ts.YC.fTs(Ts.qm).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!Ts.aG.canCrouch,
                  toggled: es(ws)
                });
                ss.crouchHeld = Qs.crouchHeld, ws.padSneakToggled = Qs.toggled, ws.crouchToggled = !1, (0, Ms.f)(Qs.toggled)
              }
              ws.gamepad = ss
            },
            stopMoving: () => {
              var Qs;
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
              const fs = null === (Qs = (0, Us.h)()) || void 0 === Qs ? void 0 : Qs.YC.STs();
              (null === fs || void 0 === fs ? void 0 : fs.gamepad) === ss && (fs.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: ss => {
              const Qs = (0, Us.h)(),
                fs = null === Qs || void 0 === Qs ? void 0 : Qs.YC.STs();
              "touch" === ss ? ((0, Ms.f)(!1), null !== fs && void 0 !== fs && fs.padSneakToggled && (fs.padSneakToggled = !1, fs.isTouchscreen && !fs.gamepad && Qs.YC.GTs(Qs.qm).setCrouching(!!Qs.aG.canCrouch && fs.touchCrouch))) : "gamepad" === ss && fs && (0, Ms.f)(es(fs))
            },
            hasPlayer: () => {
              var ss;
              return !(null === (ss = (0, Us.h)()) || void 0 === ss || !ss.qm)
            },
            isPlayerDead: () => {
              var ss;
              const Qs = (0, Us.h)();
              return !1 === (null === (ss = Qs.YC.gTs(Qs.qm)) || void 0 === ss ? void 0 : ss.isAlive)
            },
            isReplayMode: () => {
              var ss, Qs;
              return !(null === (ss = (0, Us.e)()) || void 0 === ss || null === (Qs = ss.client) || void 0 === Qs || !Qs.isReplayMode())
            },
            isFreeCameraOn: () => {
              var ss, Qs, fs;
              return !(null === (ss = (0, Us.e)()) || void 0 === ss || null === (Qs = ss.client) || void 0 === Qs || null === (fs = Qs.freeCameraController) || void 0 === fs || !fs.isEnabled())
            },
            targetsBlock: () => !!(0, Us.h)().Cfs,
            selectedSlotEmpty: () => {
              var ss;
              const Qs = (0, Us.h)();
              return !(null !== (ss = Qs.YC.CTs(Qs.qm)) && void 0 !== ss && ss.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const ss = (0, Us.h)().aG;
              return !!ss.creative && !!ss.canPickBlocks
            },
            zoomAllowed: () => !!(0, Us.h)().aG.canUseZoomKey,
            scrollHotbar: ss => {
              vs.k.oU("ScrollInventorySlot", ss)
            },
            hasFullInventory: () => (0, Fs.b)((0, Us.h)()),
            hasLobbyTab: () => (0, ys.c)((0, Us.h)().aG),
            contextActionInputs: () => {
              var ss, Qs, fs, Ts;
              const ws = (0, Us.h)();
              return {
                holdingGun: !(null === (ss = ws.YC.bTs(ws.qm)) || void 0 === ss || null === (Qs = ss.uC) || void 0 === Qs || !Qs.isGun()),
                customButtons: null !== (fs = ws.aG.customButtons) && void 0 !== fs ? fs : null,
                touchscreenActionButton: null !== (Ts = ws.aG.touchscreenActionButton) && void 0 !== Ts ? Ts : null
              }
            },
            pressTouchButton: ss => {
              (0, ls.sendColyMessage)(ws.Xj, ss)
            }
          }
        })()),
        Qs = (0, Ts.c)(),
        fs = null,
        Ds = null;
      return () => {
        ss(), Qs(), null === fs || void 0 === fs || fs(), null === Ds || void 0 === Ds || Ds()
      }
    }
  },
  38725: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => ls,
      E: () => Us,
      c: () => Ts,
      f: () => Bs,
      h: () => as,
      l: () => Ks,
      p: () => As,
      q: () => Hs,
      s: () => Fs,
      v: () => Ms,
      z: () => vs
    });
    const Ts = Math.PI / 2 - .001,
      ws = 2 * Math.PI,
      Ds = 1e-9;

    function Ks(ss, Qs) {
      Qs.heading = ss.heading, Qs.pitch = ss.pitch
    }

    function ls(ss, Qs) {
      const fs = Qs - ss;
      return fs - ws * Math.floor((fs + Math.PI) / ws)
    }

    function Fs(ss, Qs, fs) {
      return ss + ls(ss, Qs) * fs
    }

    function vs(ss) {
      if (!Number.isFinite(ss)) return ss;
      const Qs = ss - ws * Math.floor(ss / ws);
      return Qs < ws ? Qs : 0
    }

    function Us(ss, Qs) {
      return ss + ls(ss, Qs)
    }

    function Hs(ss) {
      return ss < .5 ? 4 * ss * ss * ss : 1 - (-2 * ss + 2) ** 3 / 2
    }

    function as(ss) {
      return Math.max(-Ts, Math.min(Ts, ss))
    }

    function Bs(ss, Qs, fs) {
      const Ts = Math.cos(Qs);
      return fs[0] = Ts * Math.sin(ss), fs[1] = -Math.sin(Qs), fs[2] = Ts * Math.cos(ss), fs
    }

    function Os(ss, Qs, fs, Ts) {
      const ws = Math.sqrt(ss * ss + fs * fs);
      return ws < Ds && Math.abs(Qs) < Ds || (ws >= Ds && (Ts.heading = Math.atan2(ss, fs)), Ts.pitch = as(Math.atan2(-Qs, ws) + 0)), Ts
    }

    function As(ss, Qs) {
      return Os(ss[0], ss[1], ss[2], Qs)
    }

    function Ms(ss, Qs, fs) {
      return Os(Qs[0] - ss[0], Qs[1] - ss[1], Qs[2] - ss[2], fs)
    }
  },
  38575: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs
    });
    var Ts = fs(340),
      ws = fs(20),
      Ds = fs(38584),
      Ks = fs(1794),
      ls = fs(2207);

    function Fs(ss, Qs) {
      var fs, Fs, vs;
      if (!ws.d.get("isKeydownEnabled") || ss.repeat) return;
      const Us = ss.code;
      "Escape" === ss.key ? (0, Ks.f)(ss) : null !== (fs = ls.s.OpenSettings) && void 0 !== fs && fs.includes(Us) ? (0, Ks.A)(ss, Ts.p.SETTINGS) : null !== (Fs = ls.s.OpenCharacterCustomization) && void 0 !== Fs && Fs.includes(Us) ? (0, Ds.c)() || (0, Ks.A)(ss, Ts.p.CUSTOMISATION, Qs()) : null !== (vs = ls.s.ShowDebugOverlay) && void 0 !== vs && vs.includes(Us) && ws.d.set({
        showDebugOverlay: !ws.d.get("showDebugOverlay")
      })
    }
  },
  41063: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs, Ts, ws) {
      var Ds = {};
      return Object.keys(Ts).forEach((function(ss) {
        Ds[ss] = Ts[ss]
      })), Ds.enumerable = !!Ds.enumerable, Ds.configurable = !!Ds.configurable, ("value" in Ds || Ds.initializer) && (Ds.writable = !0), Ds = fs.slice().reverse().reduce((function(fs, Ts) {
        return Ts(ss, Qs, fs) || fs
      }), Ds), ws && void 0 !== Ds.initializer && (Ds.value = Ds.initializer ? Ds.initializer.call(ws) : void 0, Ds.initializer = void 0), void 0 === Ds.initializer && (Object.defineProperty(ss, Qs, Ds), Ds = null), Ds
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  41054: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs, Ts) {
      fs && Object.defineProperty(ss, Qs, {
        enumerable: fs.enumerable,
        configurable: fs.configurable,
        writable: fs.writable,
        value: fs.initializer ? fs.initializer.call(Ts) : void 0
      })
    }
    fs.d(Qs, {
      c: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);