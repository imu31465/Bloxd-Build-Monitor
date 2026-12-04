export const id = 223;
export const ids = [223];
export const modules = {
  42429: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      e: () => Gs
    });
    var fs = xs(3266);
    let Bs = null;

    function Gs(ss) {
      return null !== Bs && ss === Bs
    }

    function Ys() {
      this.djs = !1, this.stopPropagation = !1, this.xjs = !1, this.disabled = !1
    }
    class Xs {
      constructor(ss, ds) {
        this.version = "0.7.0";
        var xs = Object.assign({}, new Ys, ds || {});
        this.element = ss || document, this.djs = !!xs.djs, this.stopPropagation = !!xs.stopPropagation, this.xjs = !!xs.xjs, this.disabled = !!xs.disabled, this.filterEvents = (ss, ds) => !0, this.ignoreEvent = ss => !1, this.down = new fs.EventEmitter, this.up = new fs.EventEmitter, this.state = {}, this.fjs = {
          dx: 0,
          dy: 0,
          LJs: 0,
          VJs: 0,
          FJs: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? Es(this) : document.addEventListener("DOMContentLoaded", (ss => {
          Es(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
        xs.forEach((ds => {
          var xs = this._keyBindmap[ds] || [];
          xs.includes(ss) || (xs.push(ss), this._keyBindmap[ds] = xs)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var ds in this._keyBindmap) {
          var xs = this._keyBindmap[ds],
            fs = xs.indexOf(ss);
          fs > -1 && xs.splice(fs, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var ds in this._keyBindmap) {
          this._keyBindmap[ds].forEach((xs => {
            ss[xs] = ss[xs] || [], ss[xs].push(ds)
          }))
        }
        return ss
      }
      zE() {
        rs(this.fjs), rs(this.pressCount), rs(this.releaseCount)
      }
    }

    function rs(ss) {
      for (var ds in ss) ss[ds] = 0
    }

    function Es(ss) {
      window.addEventListener("keydown", Fs.bind(null, ss, !0), !1), window.addEventListener("keyup", Fs.bind(null, ss, !1), !1);
      var ds = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", ws.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", Vs.bind(void 0, ss), ds), ss.element.addEventListener("mousedown", is.bind(null, ss, !0), ds), window.document.addEventListener("mouseup", is.bind(null, ss, !1), ds), ss.element.addEventListener("touchmove", Os.bind(null, ss), ds), ss.element.addEventListener("mousemove", Os.bind(null, ss), ds), window.PointerEvent, ss.element.addEventListener("wheel", ps.bind(null, ss), ds), ss.element.addEventListener("contextmenu", us.bind(null, ss), !1), window.addEventListener("blur", Rs.bind(null, ss), !1)
    }
    var qs = 0,
      Ns = 0,
      Ks = null;

    function ws(ss, ds) {
      ds.preventDefault(), Ls(ds)
    }

    function Ls(ss) {
      let ds = !1;
      for (let xs = 0; xs < ss.touches.length; ++xs)
        if (ss.touches[xs].identifier === Ks) {
          ds = !0;
          break
        } if (!ds) {
        const ds = ss.changedTouches[0];
        qs = ds.clientX, Ns = ds.clientY, Ks = ds.identifier
      }
    }

    function Vs(ss, ds) {
      for (var xs = ds.changedTouches, fs = 0; fs < xs.length; ++fs) xs[fs].identifier === Ks && (Ks = null)
    }

    function Fs(ss, ds, xs) {
      if (!ss.ignoreEvent(xs)) try {
        Ss(ss, xs), ds && xs.isTrusted && !xs.repeat && ss._keyStates[xs.code] && bs(ss, xs.code)
      } finally {
        Ws(xs.code, ds, ss, xs)
      }
    }

    function is(ss, ds, xs) {
      if (!ss.ignoreEvent(xs)) try {
        Ss(ss, xs)
      } finally {
        ! function(ss, ds, xs) {
          if ("pointerId" in xs)
            if (ds) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = xs.pointerId
            } else {
              if (ss._touches.currID !== xs.pointerId) return;
              ss._touches.currID = null
            } var fs = "button" in xs ? xs.button + 1 : 1;
          Ws("Mouse" + fs, ds, ss, xs)
        }(ss, ds, xs)
      }
    }

    function Os(ss, ds) {
      var xs = ds.movementX || ds.mozMovementX || 0,
        fs = ds.movementY || ds.mozMovementY || 0;
      if (ds.touches && 0 === (xs | fs)) {
        var Bs = function(ss) {
          Ls(ss);
          for (let ds = 0; ds < ss.changedTouches.length; ++ds)
            if (ss.changedTouches[ds].identifier == Ks) {
              const xs = ss.changedTouches[ds],
                fs = [xs.clientX - qs, xs.clientY - Ns];
              return qs = xs.clientX, Ns = xs.clientY, fs
            } return console.error(`Did not find touch id ${Ks}`), [0, 0]
        }(ds);
        xs = Bs[0], fs = Bs[1]
      }
      ss.fjs.dx += xs, ss.fjs.dy += fs
    }

    function ps(ss, ds) {
      Ss(ss, ds);
      var xs = 1;
      switch (ds.deltaMode) {
        case 0:
          xs = 1;
          break;
        case 1:
          xs = 12;
          break;
        case 2:
          xs = ss.element.clientHeight || window.innerHeight
      }
      ss.fjs.LJs += (ds.deltaX || 0) * xs, ss.fjs.VJs += (ds.deltaY || 0) * xs, ss.fjs.FJs += (ds.deltaZ || 0) * xs
    }

    function us(ss, ds) {
      if (!ss.xjs) return ds.preventDefault(), !1
    }
    var gs = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function es(ss, ds) {
      return !!ss[gs[ds]] || ("AltRight" === ds || "ControlLeft" === ds) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function Rs(ss, ds) {
      for (var xs in ss._modifiersHeldThroughBlur = {}, gs) ss._keyStates[xs] && (ss._modifiersHeldThroughBlur[xs] = !0);
      ds && ds.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var ds in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[ds] && !/^Mouse\d/.test(ds) && bs(ss, ds)
      }), 0))
    }

    function Ss(ss, ds) {
      var xs = ss._modifiersHeldThroughBlur;
      if (xs && ds.isTrusted && document.hasFocus())
        for (var fs in xs) delete xs[fs], ss._keyStates[fs] && fs !== ds.code && (es(ds, fs) || bs(ss, fs))
    }

    function bs(ss, ds) {
      const xs = {
          code: ds,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        fs = Bs;
      Bs = xs;
      try {
        Ws(ds, !1, ss, xs)
      } finally {
        Bs = fs
      }
    }

    function Ws(ss, ds, xs, fs) {
      var Bs = xs._keyBindmap[ss];
      Bs && (cs(xs._keyStates[ss], ds) && (xs._keyStates[ss] = ds, Bs.forEach((ss => {
        (!xs.filterEvents || xs.filterEvents(fs, ss)) && function(ss, ds, xs, fs) {
          var Bs = ds ? xs.pressCount : xs.releaseCount;
          Bs[ss] = (Bs[ss] || 0) + 1;
          var Gs = xs._bindPressCount[ss] || 0;
          (Gs += ds ? 1 : -1) < 0 && (Gs = 0);
          xs._bindPressCount[ss] = Gs;
          var Ys = xs.state[ss];
          if (cs(Ys, Gs)) {
            xs.state[ss] = Gs > 0;
            var Xs = ds ? xs.down : xs.up;
            xs.disabled || Xs.emit(ss, fs)
          }
        }(ss, ds, xs, fs)
      }))), "button" in fs || (xs.djs && !fs.defaultPrevented && fs.preventDefault(), xs.stopPropagation && fs.stopPropagation()))
    }

    function cs(ss, ds) {
      return ss ? !ds : ds
    }
  },
  39860: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs,
      g: () => Fs
    });
    var fs = xs(66),
      Bs = xs(1765),
      Gs = xs(2421),
      Ys = xs(39857),
      Xs = xs(744),
      rs = xs(1311),
      Es = xs.n(rs),
      qs = xs(1518);
    const Ns = [Ks()];

    function Ks() {
      return {
        source: null,
        direction: null,
        Jss: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function ws(ss) {
      return Ns.find((ds => null !== ds.source && ds.source === ss))
    }

    function Ls(ss) {
      clearTimeout(ss.timeout), ss.source = null, ss.direction = null, ss.writtenAngle = null, ss.Jss && (ss.Jss.style.rotate = "")
    }
    const Vs = (0, fs.memo)((function() {
      const [, ss] = (0, fs.useReducer)((ss => ss + 1), 0);
      return (0, Bs.e)("damagedByOtherPlayer", (ds => {
        let {
          Vf: xs,
          direction: fs
        } = ds;
        const Bs = xs || "nonDirectional",
          Gs = function(ss) {
            var ds;
            const xs = null !== (ds = ws(ss)) && void 0 !== ds ? ds : Ns.find((ss => null === ss.source));
            if (xs) return xs;
            const fs = {
              source: null,
              direction: null,
              Jss: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Ns.push(fs), fs
          }(Bs);
        clearTimeout(Gs.timeout), Gs.source = Bs, Gs.direction = fs, Gs.timeout = setTimeout((() => {
          Ls(Gs), ss()
        }), 800), ss()
      })), (0, Gs.d)("kill", (ds => {
        let {
          killer: xs,
          victim: fs
        } = ds;
        const Bs = xs.local && ws(fs.id);
        Bs && (Ls(Bs), ss())
      })), (0, fs.useEffect)((() => {
        const ss = (0, Ys.f)("turnDamageIndicators", Fs);
        return () => {
          ss(), Ns.forEach(Ls)
        }
      }), []), (0, qs.jsx)("div", {
        className: "DirectionalDamage",
        children: Ns.map(((ss, ds) => (0, qs.jsx)("div", {
          ref: ds => {
            ss.Jss = ds
          },
          className: Es()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Xs.P)(ss.direction),
            DamageIndicatorIdle: null === ss.source
          })
        }, ds)))
      })
    }));

    function Fs(ss) {
      for (const ds of Ns) {
        if (null === ds.source || (0, Xs.P)(ds.direction)) continue;
        const xs = ds.direction - ss;
        xs !== ds.writtenAngle && (ds.writtenAngle = xs, ds.Jss.style.rotate = `${xs}rad`)
      }
    }
  },
  39864: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => cs,
      e: () => bs
    });
    var fs = xs(66),
      Bs = xs(16),
      Gs = xs(39857),
      Ys = xs(39868),
      Xs = xs(39538),
      rs = xs(39685),
      Es = xs(2367),
      qs = xs(2421),
      Ns = xs(1518);
    const Ks = 20 * Math.PI / 180,
      ws = new Map,
      Ls = 25 * Math.PI / 180,
      Vs = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        Jss: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Fs = null,
      is = null,
      Os = [];
    const ps = 2;

    function us(ss) {
      const ds = "combat" === ss.kind || "explosion" === ss.kind,
        xs = null !== is && null !== ss.writtenAngle && function(ss, ds, xs, fs) {
          const Bs = ds.width / 3.8,
            Gs = (fs ? .7 : .35) * Bs + 1,
            Ys = (fs ? .175 : .1) * Bs + 1,
            Xs = ds.width / 2 - Ys,
            rs = Math.sin(ss),
            Es = Math.cos(ss),
            qs = ds.left + ds.width / 2 + rs * Xs,
            Ns = ds.top + ds.height / 2 - Es * Xs,
            Ks = Math.abs(Es) * Gs + Math.abs(rs) * Ys,
            ws = Math.abs(rs) * Gs + Math.abs(Es) * Ys;
          return xs.some((ss => qs + Ks > ss.left - ps && qs - Ks < ss.right + ps && Ns + ws > ss.top - ps && Ns - ws < ss.bottom + ps))
        }(ss.writtenAngle, is, Os, ds);
      xs !== ss.away && ss.Jss && (ss.away = xs, ss.Jss.classList.toggle("SoundCueAway", xs))
    }
    let gs = 0;

    function es(ss) {
      var ds;
      clearTimeout(ss.timeout), null === (ds = ss.fade) || void 0 === ds || ds.cancel(), ss.fade = null, ss.kind = null, ss.writtenAngle = null, ss.away = !1, ss.Jss && (ss.Jss.className = "SoundCue SoundCueIdle", ss.Jss.style.rotate = "")
    }

    function Rs(ss, ds) {
      var xs, fs, Bs;
      const Gs = performance.now();
      if (Math.abs((0, Ys.u)(gs, ds)) < Ks || Gs - (null !== (xs = ws.get(ss)) && void 0 !== xs ? xs : -1 / 0) < 250) return;
      ws.set(ss, Gs), null === (fs = Fs) || void 0 === fs || fs();
      const Xs = function(ss, ds) {
          const xs = Vs.find((xs => xs.kind === ss && Math.abs((0, Ys.u)(xs.direction, ds)) < Ls));
          if (xs) return xs;
          return Vs.find((ss => null === ss.kind)) || Vs.reduce(((ss, ds) => ds.shownAt < ss.shownAt ? ds : ss))
        }(ss, ds),
        rs = Xs.Jss;
      rs && (clearTimeout(Xs.timeout), null === (Bs = Xs.fade) || void 0 === Bs || Bs.cancel(), Xs.kind = ss, Xs.direction = ds, Xs.shownAt = Gs, rs.className = `SoundCue SoundCue-${ss}`, Xs.away = !1, Ss(Xs, gs), us(Xs), Xs.fade = rs.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Xs.timeout = setTimeout((() => {
        es(Xs)
      }), 1200))
    }

    function Ss(ss, ds) {
      const xs = ss.direction - ds;
      xs !== ss.writtenAngle && ss.Jss && (ss.writtenAngle = xs, ss.Jss.style.rotate = `${xs}rad`, us(ss))
    }

    function bs(ss) {
      gs = ss;
      for (const ds of Vs) null !== ds.kind && Ss(ds, ss)
    }
    const Ws = (0, fs.memo)((function() {
        const ss = (0, fs.useRef)(null);
        return (0, fs.useEffect)((() => {
          const ds = ss.current,
            xs = () => {
              const {
                anywhere: ss,
                boxes: xs
              } = (0, rs.c)();
              ds.classList.toggle("SoundDirectionsHidden", ss), is = ds.getBoundingClientRect(), Os = xs;
              for (const ds of Vs) us(ds)
            };
          let fs = 0;
          const Bs = () => {
            cancelAnimationFrame(fs), fs = requestAnimationFrame((() => {
              fs = requestAnimationFrame(xs)
            }))
          };
          xs(), Fs = xs, window.addEventListener("resize", Bs);
          const Gs = (0, rs.g)(xs),
            Ys = new ResizeObserver(xs);
          return Ys.observe(ds), () => {
            Ys.disconnect(), Gs(), window.removeEventListener("resize", Bs), cancelAnimationFrame(fs), Fs = null, is = null, Os = []
          }
        }), []), (0, fs.useEffect)((() => {
          const ss = (0, Gs.f)("turnSoundCues", bs),
            ds = (0, Xs.d)(Rs);
          return () => {
            ds(), ss(), Vs.forEach(es), ws.clear()
          }
        }), []), (0, Ns.jsx)("div", {
          ref: ss,
          className: "SoundDirections",
          children: Vs.map(((ss, ds) => (0, Ns.jsx)("div", {
            ref: ds => {
              ss.Jss = ds
            },
            className: "SoundCue SoundCueIdle"
          }, ds)))
        })
      })),
      cs = (0, fs.memo)((function() {
        const {
          clientEscMenuOptions: ss
        } = (0, Bs.o)(["clientEscMenuOptions"]);
        return ss.showSoundDirections ? (0, Ns.jsxs)(Ns.Fragment, {
          children: [(0, Ns.jsx)(Ws, {}), (0, Ns.jsx)(Hs, {})]
        }) : null
      })),
      Hs = (0, fs.memo)((function() {
        const [ss, ds] = (0, fs.useState)((() => {
          var ss;
          return null === (ss = Es.gameBridge.latest("localPlayerAlive")) || void 0 === ss || ss
        }));
        return (0, qs.d)("localPlayerAliveSet", ds), (0, rs.d)(!ss), null
      }))
  },
  39685: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs,
      d: () => Xs,
      g: () => Es
    });
    var fs = xs(66);
    const Bs = new Set,
      Gs = new Set;

    function Ys() {
      for (const ss of Gs) ss()
    }

    function Xs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, fs.useEffect)((() => ss ? function() {
        const ss = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Bs.add(ss), Ys(), () => {
          Bs.delete(ss) && Ys()
        }
      }(ds) : void 0), [ss, ds]), (0, fs.useEffect)((() => {
        ss && Ys()
      }), [ss, xs])
    }

    function rs() {
      const ss = [];
      for (const {
          element: xs
        }
        of Bs) {
        var ds;
        if (null === xs) return {
          anywhere: !0,
          boxes: []
        };
        const fs = null === (ds = xs.current) || void 0 === ds ? void 0 : ds.getBoundingClientRect();
        fs && fs.width > 0 && ss.push(fs)
      }
      return {
        anywhere: !1,
        boxes: ss
      }
    }

    function Es(ss) {
      return Gs.add(ss), () => {
        Gs.delete(ss)
      }
    }
  },
  39662: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Gs
    });
    let fs = !1;

    function Bs() {
      return fs
    }

    function Gs(ss) {
      return fs !== ss && (fs = ss, !0)
    }
  },
  44428: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      startPadGameplay: () => gs
    });
    xs(44309);
    var fs = xs(44311),
      Bs = xs(2912),
      Gs = xs(16),
      Ys = xs(42389),
      Xs = xs(2793),
      rs = xs(42419),
      Es = xs(19),
      qs = xs(2807),
      Ns = xs(41679),
      Ks = xs(10906),
      ws = xs(44319);
    const Ls = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var Vs = xs(44334),
      Fs = xs(10880),
      is = xs(42425);
    const Os = ss => ss.padSneakToggled || !!Gs.c.get("clientEscMenuOptions").crouchIsToggle && ss.crouchToggled,
      ps = () => {
        const ss = (() => {
          const ss = (0, Ks.c)();
          let ds = Ls;
          const xs = new ws.b;
          let fs = !1,
            Bs = 0;
          const Gs = () => {
            const xs = performance.now(),
              Gs = 0 === Bs ? 0 : xs - Bs;
            if (Bs = xs, !fs) return ss.discardPending(), null;
            const Ys = (0, ws.m)(ds, Gs),
              Xs = ss.drainLookDelta(),
              rs = (0, Ns.k)();
            return {
              bD: (Ys.bD + Xs.bD) * rs,
              zD: (Ys.zD + Xs.zD) * rs
            }
          };
          return {
            update: (ss, Bs, Ys, Xs) => {
              ss.camera.Ijs !== Gs && (ss.camera.Ijs = Gs), fs = !0, ds = (0, ws.o)(xs, Bs, Ys, Xs, performance.now())
            },
            release: () => {
              fs = !1, ds = Ls, xs.reset()
            },
            uninstall: ss => {
              ss.camera.Ijs === Gs && (ss.camera.Ijs = null)
            }
          }
        })();
        return {
          update: (ds, xs, fs) => {
            ss.update((0, qs.e)(), ds, xs, fs)
          },
          release: ss.release,
          uninstall: () => {
            const ds = (0, qs.e)();
            ds && ss.uninstall(ds)
          }
        }
      };
    var us = xs(44327);
    xs(40909), xs(10795);
    xs(10805).e;
    const gs = () => {
      const ss = (0, us.b)((() => {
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
            bodies: () => (0, Ys.b)(),
            look: ps(),
            move: (ds, xs) => {
              const fs = (0, qs.e)(),
                Bs = fs.uH.GBs();
              if (ss.x = ds.x, ss.y = ds.y, ss.magnitude = ds.magnitude, ss.headingOffset = ds.headingOffset, ss.jumpHeld = ds.jumpHeld, ds.jumpPressed && (ss.jumpPressedSinceTick = !0), ss.running = ds.running, ss.sprintHeld = ds.sprintHeld, xs) {
                const ds = (0, Vs.i)({
                  ...xs,
                  descending: fs.uH.qJs(fs.I5).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!fs.oR.canCrouch,
                  toggled: Os(Bs)
                });
                ss.crouchHeld = ds.crouchHeld, Bs.padSneakToggled = ds.toggled, Bs.crouchToggled = !1, (0, Fs.e)(ds.toggled)
              }
              Bs.gamepad = ss
            },
            stopMoving: () => {
              var ds;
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
              const xs = null === (ds = (0, qs.e)()) || void 0 === ds ? void 0 : ds.uH.GBs();
              (null === xs || void 0 === xs ? void 0 : xs.gamepad) === ss && (xs.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: ss => {
              const ds = (0, qs.e)(),
                xs = null === ds || void 0 === ds ? void 0 : ds.uH.GBs();
              "touch" === ss ? ((0, Fs.e)(!1), null !== xs && void 0 !== xs && xs.padSneakToggled && (xs.padSneakToggled = !1, xs.isTouchscreen && !xs.gamepad && ds.uH.vJs(ds.I5).setCrouching(!!ds.oR.canCrouch && xs.touchCrouch))) : "gamepad" === ss && xs && (0, Fs.e)(Os(xs))
            },
            hasPlayer: () => {
              var ss;
              return !(null === (ss = (0, qs.e)()) || void 0 === ss || !ss.I5)
            },
            isPlayerDead: () => {
              var ss;
              const ds = (0, qs.e)();
              return !1 === (null === (ss = ds.uH.sBs(ds.I5)) || void 0 === ss ? void 0 : ss.isAlive)
            },
            isReplayMode: () => {
              var ss, ds;
              return !(null === (ss = (0, qs.d)()) || void 0 === ss || null === (ds = ss.client) || void 0 === ds || !ds.isReplayMode())
            },
            isFreeCameraOn: () => {
              var ss, ds, xs;
              return !(null === (ss = (0, qs.d)()) || void 0 === ss || null === (ds = ss.client) || void 0 === ds || null === (xs = ds.freeCameraController) || void 0 === xs || !xs.isEnabled())
            },
            targetsBlock: () => !!(0, qs.e)().Zfs,
            selectedSlotEmpty: () => {
              var ss;
              const ds = (0, qs.e)();
              return !(null !== (ss = ds.uH.TJs(ds.I5)) && void 0 !== ss && ss.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const ss = (0, qs.e)().oR;
              return !!ss.creative && !!ss.canPickBlocks
            },
            zoomAllowed: () => !!(0, qs.e)().oR.canUseZoomKey,
            scrollHotbar: ss => {
              Es.k.EE("ScrollInventorySlot", ss)
            },
            hasFullInventory: () => (0, rs.b)((0, qs.e)()),
            hasLobbyTab: () => (0, is.d)((0, qs.e)().oR),
            contextActionInputs: () => {
              var ss, ds, xs, fs;
              const Bs = (0, qs.e)();
              return {
                holdingGun: !(null === (ss = Bs.uH.jBs(Bs.I5)) || void 0 === ss || null === (ds = ss.YH) || void 0 === ds || !ds.isGun()),
                customButtons: null !== (xs = Bs.oR.customButtons) && void 0 !== xs ? xs : null,
                touchscreenActionButton: null !== (fs = Bs.oR.touchscreenActionButton) && void 0 !== fs ? fs : null
              }
            },
            pressTouchButton: ss => {
              (0, Xs.sendColyMessage)(Bs.mk, ss)
            }
          }
        })()),
        ds = (0, fs.e)(),
        xs = null,
        Gs = null;
      return () => {
        ss(), ds(), null === xs || void 0 === xs || xs(), null === Gs || void 0 === Gs || Gs()
      }
    }
  },
  39868: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      d: () => ws,
      f: () => Ks,
      i: () => Ys,
      j: () => Vs,
      k: () => Ns,
      o: () => rs,
      p: () => Fs,
      r: () => Es,
      u: () => Xs,
      v: () => qs
    });
    const fs = Math.PI / 2 - .001,
      Bs = 2 * Math.PI,
      Gs = 1e-9;

    function Ys(ss, ds) {
      ds.heading = ss.heading, ds.pitch = ss.pitch
    }

    function Xs(ss, ds) {
      const xs = ds - ss;
      return xs - Bs * Math.floor((xs + Math.PI) / Bs)
    }

    function rs(ss, ds, xs) {
      return ss + Xs(ss, ds) * xs
    }

    function Es(ss) {
      if (!Number.isFinite(ss)) return ss;
      const ds = ss - Bs * Math.floor(ss / Bs);
      return ds < Bs ? ds : 0
    }

    function qs(ss, ds) {
      return ss + Xs(ss, ds)
    }

    function Ns(ss) {
      return ss < .5 ? 4 * ss * ss * ss : 1 - (-2 * ss + 2) ** 3 / 2
    }

    function Ks(ss) {
      return Math.max(-fs, Math.min(fs, ss))
    }

    function ws(ss, ds, xs) {
      const fs = Math.cos(ds);
      return xs[0] = fs * Math.sin(ss), xs[1] = -Math.sin(ds), xs[2] = fs * Math.cos(ss), xs
    }

    function Ls(ss, ds, xs, fs) {
      const Bs = Math.sqrt(ss * ss + xs * xs);
      return Bs < Gs && Math.abs(ds) < Gs || (Bs >= Gs && (fs.heading = Math.atan2(ss, xs)), fs.pitch = Ks(Math.atan2(-ds, Bs) + 0)), fs
    }

    function Vs(ss, ds) {
      return Ls(ss[0], ss[1], ss[2], ds)
    }

    function Fs(ss, ds, xs) {
      return Ls(ds[0] - ss[0], ds[1] - ss[1], ds[2] - ss[2], xs)
    }
  },
  39657: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs
    });
    var fs = xs(447),
      Bs = xs(16),
      Gs = xs(39662),
      Ys = xs(1956),
      Xs = xs(2330);

    function rs(ss, ds) {
      var xs, rs, Es;
      if (!Bs.c.get("isKeydownEnabled") || ss.repeat) return;
      const qs = ss.code;
      "Escape" === ss.key ? (0, Ys.j)(ss) : null !== (xs = Xs.v.OpenSettings) && void 0 !== xs && xs.includes(qs) ? (0, Ys.T)(ss, fs.u.SETTINGS) : null !== (rs = Xs.v.OpenCharacterCustomization) && void 0 !== rs && rs.includes(qs) ? (0, Gs.b)() || (0, Ys.T)(ss, fs.u.CUSTOMISATION, ds()) : null !== (Es = Xs.v.ShowDebugOverlay) && void 0 !== Es && Es.includes(qs) && Bs.c.set({
        showDebugOverlay: !Bs.c.get("showDebugOverlay")
      })
    }
  },
  39996: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => ws,
      g: () => Ks,
      h: () => qs,
      l: () => Ns
    });
    const fs = "Plugin|SeasonPass|RewardsCredited",
      Bs = 40;
    var Gs = xs(11340),
      Ys = xs(40001),
      Xs = xs(3976),
      rs = xs(19);
    let Es = null;

    function qs(ss) {
      Es = ss
    }

    function Ns() {
      const ss = Es;
      return Es = null, ss
    }

    function Ks(ss) {
      return "refetchCode" === ss || "devDownloadJson" === ss || ss.startsWith("Plugin")
    }

    function ws(ss, ds) {
      if ("refetchCode" !== ss)
        if ("Plugin|WorldBuilder|WorldLinked" !== ss)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== ss)
            if (ss !== Ys.f)
              if (ss !== fs)
                if (ss !== Gs.h) Promise.all([xs.e(130), xs.e(131), xs.e(127), xs.e(128), xs.e(273)]).then((() => xs(56406))).then((xs => {
                  let {
                    runClientGameMessage: fs
                  } = xs;
                  fs(ss, ds)
                })).catch((ds => {
                  console.error(`Game message ${ss} failed`, ds)
                }));
                else {
                  const fs = (0, Gs.b)(ds);
                  if (null === fs) return;
                  Promise.all([xs.e(222), xs.e(221)]).then((() => xs(11311))).then((ss => {
                    let {
                      openRankBenefitPopup: ds
                    } = ss;
                    ds(fs)
                  })).catch((ds => {
                    console.error(`Game message ${ss} failed`, ds)
                  }))
                }
      else {
        const fs = function(ss) {
          if (!Array.isArray(ss)) return null;
          const ds = ss.filter((ss => "string" === typeof(null === ss || void 0 === ss ? void 0 : ss.name) && "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.amount))).slice(0, Bs).map((ss => {
            let {
              name: ds,
              amount: xs
            } = ss;
            return {
              name: ds,
              amount: xs
            }
          }));
          return ds.length > 0 ? ds : null
        }(ds);
        if (null === fs) return;
        xs.e(655).then((() => xs(56404))).then((ss => {
          let {
            openSeasonPassRewardsCreditedPopup: ds
          } = ss;
          ds(fs)
        })).catch((ds => {
          console.error(`Game message ${ss} failed`, ds)
        }))
      } else(0, Xs.e)() && Promise.all([xs.e(277), xs.e(337), xs.e(250)]).then((() => xs(44646))).then((ss => {
        let {
          achievementClientState: xs
        } = ss;
        xs.applyServerMessage(ds)
      })).catch((ss => {
        console.error("Achievements message failed", ss)
      }));
      else rs.k.EE("showPetUi", ds);
      else rs.k.EE("WorldLinkedSchematic", ds);
      else rs.k.EE("refetchCode")
    }
  },
  40001: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs,
      f: () => fs,
      h: () => Xs
    });
    const fs = "Plugin|Achievements",
      Bs = 8,
      Gs = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Ys(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Xs(ss) {
      return Ys(ss) && Gs.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11340: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      f: () => Ys,
      h: () => fs
    });
    const fs = "Plugin|RankBenefits|Popup",
      Bs = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Gs = 32,
      Ys = 4e3,
      Xs = 200;

    function rs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: ds,
        titleKey: xs,
        textKey: fs,
        params: Ys,
        lapsed: rs,
        textKeyNoPurchase: Es,
        details: qs,
        noteKey: Ns,
        onlyWhereSold: Ks,
        limitLine: ws
      } = ss;
      if (Ls = ds, !Bs.includes(Ls) || "string" !== typeof xs || "string" !== typeof fs || "boolean" !== typeof rs) return null;
      var Ls;
      const Vs = {};
      if ("object" === typeof Ys && null !== Ys)
        for (const [Bs, Gs] of Object.entries(Ys)) "string" !== typeof Gs && "number" !== typeof Gs || (Vs[Bs] = Gs);
      const Fs = Array.isArray(qs) ? qs.filter((ss => "string" === typeof ss)).slice(0, Gs) : [];
      return {
        benefit: ds,
        titleKey: xs,
        textKey: fs,
        params: Vs,
        lapsed: rs,
        ..."string" === typeof Es ? {
          textKeyNoPurchase: Es
        } : {},
        ...Fs.length > 0 ? {
          details: Fs
        } : {},
        ..."string" === typeof Ns ? {
          noteKey: Ns
        } : {},
        ...!0 === Ks ? {
          onlyWhereSold: Ks
        } : {},
        ..."string" === typeof ws && "" !== ws ? {
          limitLine: ws.slice(0, Xs)
        } : {}
      }
    }
  },
  42316: (ss, ds, xs) => {
    function fs(ss, ds, xs, fs, Bs) {
      var Gs = {};
      return Object.keys(fs).forEach((function(ss) {
        Gs[ss] = fs[ss]
      })), Gs.enumerable = !!Gs.enumerable, Gs.configurable = !!Gs.configurable, ("value" in Gs || Gs.initializer) && (Gs.writable = !0), Gs = xs.slice().reverse().reduce((function(xs, fs) {
        return fs(ss, ds, xs) || xs
      }), Gs), Bs && void 0 !== Gs.initializer && (Gs.value = Gs.initializer ? Gs.initializer.call(Bs) : void 0, Gs.initializer = void 0), void 0 === Gs.initializer && (Object.defineProperty(ss, ds, Gs), Gs = null), Gs
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  42312: (ss, ds, xs) => {
    function fs(ss, ds, xs, fs) {
      xs && Object.defineProperty(ss, ds, {
        enumerable: xs.enumerable,
        configurable: xs.configurable,
        writable: xs.writable,
        value: xs.initializer ? xs.initializer.call(fs) : void 0
      })
    }
    xs.d(ds, {
      e: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);