export const id = 262;
export const ids = [262];
export const modules = {
  41476: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      f: () => hx
    });
    var rx = Ox(3081);
    let Kx = null;

    function hx(xx) {
      return null !== Kx && xx === Kx
    }

    function cx() {
      this.X3 = !1, this.stopPropagation = !1, this.I3 = !1, this.disabled = !1
    }
    class Jx {
      constructor(xx, Hx) {
        this.version = "0.7.0";
        var Ox = Object.assign({}, new cx, Hx || {});
        this.element = xx || document, this.X3 = !!Ox.X3, this.stopPropagation = !!Ox.stopPropagation, this.I3 = !!Ox.I3, this.disabled = !!Ox.disabled, this.filterEvents = (xx, Hx) => !0, this.ignoreEvent = xx => !1, this.down = new rx.EventEmitter, this.up = new rx.EventEmitter, this.state = {}, this.B3 = {
          dx: 0,
          dy: 0,
          hrx: 0,
          crx: 0,
          Jrx: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? Sx(this) : document.addEventListener("DOMContentLoaded", (xx => {
          Sx(this)
        }), {
          once: !0
        })
      }
      bind(xx) {
        for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
        Ox.forEach((Hx => {
          var Ox = this._keyBindmap[Hx] || [];
          Ox.includes(xx) || (Ox.push(xx), this._keyBindmap[Hx] = Ox)
        })), this.state[xx] = !!this.state[xx], this.pressCount[xx] = this.pressCount[xx] || 0, this.releaseCount[xx] = this.releaseCount[xx] || 0
      }
      unbind(xx) {
        for (var Hx in this._keyBindmap) {
          var Ox = this._keyBindmap[Hx],
            rx = Ox.indexOf(xx);
          rx > -1 && Ox.splice(rx, 1)
        }
      }
      getBindings() {
        var xx = {};
        for (var Hx in this._keyBindmap) {
          this._keyBindmap[Hx].forEach((Ox => {
            xx[Ox] = xx[Ox] || [], xx[Ox].push(Hx)
          }))
        }
        return xx
      }
      xi() {
        tx(this.B3), tx(this.pressCount), tx(this.releaseCount)
      }
    }

    function tx(xx) {
      for (var Hx in xx) xx[Hx] = 0
    }

    function Sx(xx) {
      window.addEventListener("keydown", Nx.bind(null, xx, !0), !1), window.addEventListener("keyup", Nx.bind(null, xx, !1), !1);
      var Hx = {
        passive: !0
      };
      xx.element.addEventListener("touchstart", Xx.bind(void 0, xx), {
        passive: !1
      }), xx.element.addEventListener("touchend", jx.bind(void 0, xx), Hx), xx.element.addEventListener("mousedown", Ax.bind(null, xx, !0), Hx), window.document.addEventListener("mouseup", Ax.bind(null, xx, !1), Hx), xx.element.addEventListener("touchmove", fx.bind(null, xx), Hx), xx.element.addEventListener("mousemove", fx.bind(null, xx), Hx), window.PointerEvent, xx.element.addEventListener("wheel", Tx.bind(null, xx), Hx), xx.element.addEventListener("contextmenu", ax.bind(null, xx), !1), window.addEventListener("blur", Wx.bind(null, xx), !1)
    }
    var Dx = 0,
      ox = 0,
      ix = null;

    function Xx(xx, Hx) {
      Hx.preventDefault(), Ix(Hx)
    }

    function Ix(xx) {
      let Hx = !1;
      for (let Ox = 0; Ox < xx.touches.length; ++Ox)
        if (xx.touches[Ox].identifier === ix) {
          Hx = !0;
          break
        } if (!Hx) {
        const Hx = xx.changedTouches[0];
        Dx = Hx.clientX, ox = Hx.clientY, ix = Hx.identifier
      }
    }

    function jx(xx, Hx) {
      for (var Ox = Hx.changedTouches, rx = 0; rx < Ox.length; ++rx) Ox[rx].identifier === ix && (ix = null)
    }

    function Nx(xx, Hx, Ox) {
      if (!xx.ignoreEvent(Ox)) try {
        Yx(xx, Ox), Hx && Ox.isTrusted && !Ox.repeat && xx._keyStates[Ox.code] && Fx(xx, Ox.code)
      } finally {
        ux(Ox.code, Hx, xx, Ox)
      }
    }

    function Ax(xx, Hx, Ox) {
      if (!xx.ignoreEvent(Ox)) try {
        Yx(xx, Ox)
      } finally {
        ! function(xx, Hx, Ox) {
          if ("pointerId" in Ox)
            if (Hx) {
              if (null !== xx._touches.currID) return;
              xx._touches.currID = Ox.pointerId
            } else {
              if (xx._touches.currID !== Ox.pointerId) return;
              xx._touches.currID = null
            } var rx = "button" in Ox ? Ox.button + 1 : 1;
          ux("Mouse" + rx, Hx, xx, Ox)
        }(xx, Hx, Ox)
      }
    }

    function fx(xx, Hx) {
      var Ox = Hx.movementX || Hx.mozMovementX || 0,
        rx = Hx.movementY || Hx.mozMovementY || 0;
      if (Hx.touches && 0 === (Ox | rx)) {
        var Kx = function(xx) {
          Ix(xx);
          for (let Hx = 0; Hx < xx.changedTouches.length; ++Hx)
            if (xx.changedTouches[Hx].identifier == ix) {
              const Ox = xx.changedTouches[Hx],
                rx = [Ox.clientX - Dx, Ox.clientY - ox];
              return Dx = Ox.clientX, ox = Ox.clientY, rx
            } return console.error(`Did not find touch id ${ix}`), [0, 0]
        }(Hx);
        Ox = Kx[0], rx = Kx[1]
      }
      xx.B3.dx += Ox, xx.B3.dy += rx
    }

    function Tx(xx, Hx) {
      Yx(xx, Hx);
      var Ox = 1;
      switch (Hx.deltaMode) {
        case 0:
          Ox = 1;
          break;
        case 1:
          Ox = 12;
          break;
        case 2:
          Ox = xx.element.clientHeight || window.innerHeight
      }
      xx.B3.hrx += (Hx.deltaX || 0) * Ox, xx.B3.crx += (Hx.deltaY || 0) * Ox, xx.B3.Jrx += (Hx.deltaZ || 0) * Ox
    }

    function ax(xx, Hx) {
      if (!xx.I3) return Hx.preventDefault(), !1
    }
    var Px = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function zx(xx, Hx) {
      return !!xx[Px[Hx]] || ("AltRight" === Hx || "ControlLeft" === Hx) && "function" === typeof xx.getModifierState && !0 === xx.getModifierState("AltGraph")
    }

    function Wx(xx, Hx) {
      for (var Ox in xx._modifiersHeldThroughBlur = {}, Px) xx._keyStates[Ox] && (xx._modifiersHeldThroughBlur[Ox] = !0);
      Hx && Hx.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (xx) {
          return !0
        }
      }() && (clearTimeout(xx._blurRelease), xx._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Hx in xx._modifiersHeldThroughBlur = {}, xx._keyStates) xx._keyStates[Hx] && !/^Mouse\d/.test(Hx) && Fx(xx, Hx)
      }), 0))
    }

    function Yx(xx, Hx) {
      var Ox = xx._modifiersHeldThroughBlur;
      if (Ox && Hx.isTrusted && document.hasFocus())
        for (var rx in Ox) delete Ox[rx], xx._keyStates[rx] && rx !== Hx.code && (zx(Hx, rx) || Fx(xx, rx))
    }

    function Fx(xx, Hx) {
      const Ox = {
          code: Hx,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        rx = Kx;
      Kx = Ox;
      try {
        ux(Hx, !1, xx, Ox)
      } finally {
        Kx = rx
      }
    }

    function ux(xx, Hx, Ox, rx) {
      var Kx = Ox._keyBindmap[xx];
      Kx && (dx(Ox._keyStates[xx], Hx) && (Ox._keyStates[xx] = Hx, Kx.forEach((xx => {
        (!Ox.filterEvents || Ox.filterEvents(rx, xx)) && function(xx, Hx, Ox, rx) {
          var Kx = Hx ? Ox.pressCount : Ox.releaseCount;
          Kx[xx] = (Kx[xx] || 0) + 1;
          var hx = Ox._bindPressCount[xx] || 0;
          (hx += Hx ? 1 : -1) < 0 && (hx = 0);
          Ox._bindPressCount[xx] = hx;
          var cx = Ox.state[xx];
          if (dx(cx, hx)) {
            Ox.state[xx] = hx > 0;
            var Jx = Hx ? Ox.down : Ox.up;
            Ox.disabled || Jx.emit(xx, rx)
          }
        }(xx, Hx, Ox, rx)
      }))), "button" in rx || (Ox.X3 && !rx.defaultPrevented && rx.preventDefault(), Ox.stopPropagation && rx.stopPropagation()))
    }

    function dx(xx, Hx) {
      return xx ? !Hx : Hx
    }
  },
  39075: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => jx,
      g: () => Nx
    });
    var rx = Ox(64),
      Kx = Ox(1770),
      hx = Ox(2355),
      cx = Ox(39073),
      Jx = Ox(730),
      tx = Ox(1271),
      Sx = Ox.n(tx),
      Dx = Ox(1484);
    const ox = [ix()];

    function ix() {
      return {
        source: null,
        direction: null,
        wZ: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Xx(xx) {
      return ox.find((Hx => null !== Hx.source && Hx.source === xx))
    }

    function Ix(xx) {
      clearTimeout(xx.timeout), xx.source = null, xx.direction = null, xx.writtenAngle = null, xx.wZ && (xx.wZ.style.rotate = "")
    }
    const jx = (0, rx.memo)((function() {
      const [, xx] = (0, rx.useReducer)((xx => xx + 1), 0);
      return (0, Kx.e)("damagedByOtherPlayer", (Hx => {
        let {
          Pr: Ox,
          direction: rx
        } = Hx;
        const Kx = Ox || "nonDirectional",
          hx = function(xx) {
            var Hx;
            const Ox = null !== (Hx = Xx(xx)) && void 0 !== Hx ? Hx : ox.find((xx => null === xx.source));
            if (Ox) return Ox;
            const rx = {
              source: null,
              direction: null,
              wZ: null,
              timeout: void 0,
              writtenAngle: null
            };
            return ox.push(rx), rx
          }(Kx);
        clearTimeout(hx.timeout), hx.source = Kx, hx.direction = rx, hx.timeout = setTimeout((() => {
          Ix(hx), xx()
        }), 800), xx()
      })), (0, hx.d)("kill", (Hx => {
        let {
          killer: Ox,
          victim: rx
        } = Hx;
        const Kx = Ox.local && Xx(rx.id);
        Kx && (Ix(Kx), xx())
      })), (0, rx.useEffect)((() => {
        const xx = (0, cx.h)("turnDamageIndicators", Nx);
        return () => {
          xx(), ox.forEach(Ix)
        }
      }), []), (0, Dx.jsx)("div", {
        className: "DirectionalDamage",
        children: ox.map(((xx, Hx) => (0, Dx.jsx)("div", {
          ref: Hx => {
            xx.wZ = Hx
          },
          className: Sx()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Jx.O)(xx.direction),
            DamageIndicatorIdle: null === xx.source
          })
        }, Hx)))
      })
    }));

    function Nx(xx) {
      for (const Hx of ox) {
        if (null === Hx.source || (0, Jx.O)(Hx.direction)) continue;
        const Ox = Hx.direction - xx;
        Ox !== Hx.writtenAngle && (Hx.writtenAngle = Ox, Hx.wZ.style.rotate = `${Ox}rad`)
      }
    }
  },
  39082: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => dx,
      e: () => Fx
    });
    var rx = Ox(64),
      Kx = Ox(17),
      hx = Ox(39073),
      cx = Ox(39091),
      Jx = Ox(38825),
      tx = Ox(38956),
      Sx = Ox(2318),
      Dx = Ox(2355),
      ox = Ox(1484);
    const ix = 20 * Math.PI / 180,
      Xx = new Map,
      Ix = 25 * Math.PI / 180,
      jx = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        wZ: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Nx = null,
      Ax = null,
      fx = [];
    const Tx = 2;

    function ax(xx) {
      const Hx = "combat" === xx.kind || "explosion" === xx.kind,
        Ox = null !== Ax && null !== xx.writtenAngle && function(xx, Hx, Ox, rx) {
          const Kx = Hx.width / 3.8,
            hx = (rx ? .7 : .35) * Kx + 1,
            cx = (rx ? .175 : .1) * Kx + 1,
            Jx = Hx.width / 2 - cx,
            tx = Math.sin(xx),
            Sx = Math.cos(xx),
            Dx = Hx.left + Hx.width / 2 + tx * Jx,
            ox = Hx.top + Hx.height / 2 - Sx * Jx,
            ix = Math.abs(Sx) * hx + Math.abs(tx) * cx,
            Xx = Math.abs(tx) * hx + Math.abs(Sx) * cx;
          return Ox.some((xx => Dx + ix > xx.left - Tx && Dx - ix < xx.right + Tx && ox + Xx > xx.top - Tx && ox - Xx < xx.bottom + Tx))
        }(xx.writtenAngle, Ax, fx, Hx);
      Ox !== xx.away && xx.wZ && (xx.away = Ox, xx.wZ.classList.toggle("SoundCueAway", Ox))
    }
    let Px = 0;

    function zx(xx) {
      var Hx;
      clearTimeout(xx.timeout), null === (Hx = xx.fade) || void 0 === Hx || Hx.cancel(), xx.fade = null, xx.kind = null, xx.writtenAngle = null, xx.away = !1, xx.wZ && (xx.wZ.className = "SoundCue SoundCueIdle", xx.wZ.style.rotate = "")
    }

    function Wx(xx, Hx) {
      var Ox, rx, Kx;
      const hx = performance.now();
      if (Math.abs((0, cx.B)(Px, Hx)) < ix || hx - (null !== (Ox = Xx.get(xx)) && void 0 !== Ox ? Ox : -1 / 0) < 250) return;
      Xx.set(xx, hx), null === (rx = Nx) || void 0 === rx || rx();
      const Jx = function(xx, Hx) {
          const Ox = jx.find((Ox => Ox.kind === xx && Math.abs((0, cx.B)(Ox.direction, Hx)) < Ix));
          if (Ox) return Ox;
          return jx.find((xx => null === xx.kind)) || jx.reduce(((xx, Hx) => Hx.shownAt < xx.shownAt ? Hx : xx))
        }(xx, Hx),
        tx = Jx.wZ;
      tx && (clearTimeout(Jx.timeout), null === (Kx = Jx.fade) || void 0 === Kx || Kx.cancel(), Jx.kind = xx, Jx.direction = Hx, Jx.shownAt = hx, tx.className = `SoundCue SoundCue-${xx}`, Jx.away = !1, Yx(Jx, Px), ax(Jx), Jx.fade = tx.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Jx.timeout = setTimeout((() => {
        zx(Jx)
      }), 1200))
    }

    function Yx(xx, Hx) {
      const Ox = xx.direction - Hx;
      Ox !== xx.writtenAngle && xx.wZ && (xx.writtenAngle = Ox, xx.wZ.style.rotate = `${Ox}rad`, ax(xx))
    }

    function Fx(xx) {
      Px = xx;
      for (const Hx of jx) null !== Hx.kind && Yx(Hx, xx)
    }
    const ux = (0, rx.memo)((function() {
        const xx = (0, rx.useRef)(null);
        return (0, rx.useEffect)((() => {
          const Hx = xx.current,
            Ox = () => {
              const {
                anywhere: xx,
                boxes: Ox
              } = (0, tx.b)();
              Hx.classList.toggle("SoundDirectionsHidden", xx), Ax = Hx.getBoundingClientRect(), fx = Ox;
              for (const Hx of jx) ax(Hx)
            };
          let rx = 0;
          const Kx = () => {
            cancelAnimationFrame(rx), rx = requestAnimationFrame((() => {
              rx = requestAnimationFrame(Ox)
            }))
          };
          Ox(), Nx = Ox, window.addEventListener("resize", Kx);
          const hx = (0, tx.h)(Ox),
            cx = new ResizeObserver(Ox);
          return cx.observe(Hx), () => {
            cx.disconnect(), hx(), window.removeEventListener("resize", Kx), cancelAnimationFrame(rx), Nx = null, Ax = null, fx = []
          }
        }), []), (0, rx.useEffect)((() => {
          const xx = (0, hx.h)("turnSoundCues", Fx),
            Hx = (0, Jx.d)(Wx);
          return () => {
            Hx(), xx(), jx.forEach(zx), Xx.clear()
          }
        }), []), (0, ox.jsx)("div", {
          ref: xx,
          className: "SoundDirections",
          children: jx.map(((xx, Hx) => (0, ox.jsx)("div", {
            ref: Hx => {
              xx.wZ = Hx
            },
            className: "SoundCue SoundCueIdle"
          }, Hx)))
        })
      })),
      dx = (0, rx.memo)((function() {
        const {
          clientEscMenuOptions: xx
        } = (0, Kx.k)(["clientEscMenuOptions"]);
        return xx.showSoundDirections ? (0, ox.jsxs)(ox.Fragment, {
          children: [(0, ox.jsx)(ux, {}), (0, ox.jsx)(Gx, {})]
        }) : null
      })),
      Gx = (0, rx.memo)((function() {
        const [xx, Hx] = (0, rx.useState)((() => {
          var xx;
          return null === (xx = Sx.gameBridge.latest("localPlayerAlive")) || void 0 === xx || xx
        }));
        return (0, Dx.d)("localPlayerAliveSet", Hx), (0, tx.d)(!xx), null
      }))
  },
  38956: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      d: () => Jx,
      h: () => Sx
    });
    var rx = Ox(64);
    const Kx = new Set,
      hx = new Set;

    function cx() {
      for (const xx of hx) xx()
    }

    function Jx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, rx.useEffect)((() => xx ? function() {
        const xx = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Kx.add(xx), cx(), () => {
          Kx.delete(xx) && cx()
        }
      }(Hx) : void 0), [xx, Hx]), (0, rx.useEffect)((() => {
        xx && cx()
      }), [xx, Ox])
    }

    function tx() {
      const xx = [];
      for (const {
          element: Ox
        }
        of Kx) {
        var Hx;
        if (null === Ox) return {
          anywhere: !0,
          boxes: []
        };
        const rx = null === (Hx = Ox.current) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect();
        rx && rx.width > 0 && xx.push(rx)
      }
      return {
        anywhere: !1,
        boxes: xx
      }
    }

    function Sx(xx) {
      return hx.add(xx), () => {
        hx.delete(xx)
      }
    }
  },
  38934: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      h: () => hx
    });
    let rx = !1;

    function Kx() {
      return rx
    }

    function hx(xx) {
      return rx !== xx && (rx = xx, !0)
    }
  },
  43406: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      startPadGameplay: () => Px
    });
    Ox(43290);
    var rx = Ox(43298),
      Kx = Ox(2760),
      hx = Ox(17),
      cx = Ox(41437),
      Jx = Ox(2631),
      tx = Ox(41469),
      Sx = Ox(21),
      Dx = Ox(2650),
      ox = Ox(40766),
      ix = Ox(10338),
      Xx = Ox(43301);
    const Ix = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var jx = Ox(43320),
      Nx = Ox(10312),
      Ax = Ox(41473);
    const fx = xx => xx.padSneakToggled || !!hx.b.get("clientEscMenuOptions").crouchIsToggle && xx.crouchToggled,
      Tx = () => {
        const xx = (() => {
          const xx = (0, ix.b)();
          let Hx = Ix;
          const Ox = new Xx.d;
          let rx = !1,
            Kx = 0;
          const hx = () => {
            const Ox = performance.now(),
              hx = 0 === Kx ? 0 : Ox - Kx;
            if (Kx = Ox, !rx) return xx.discardPending(), null;
            const cx = (0, Xx.j)(Hx, hx),
              Jx = xx.drainLookDelta(),
              tx = (0, ox.f)();
            return {
              vU: (cx.vU + Jx.vU) * tx,
              hq: (cx.hq + Jx.hq) * tx
            }
          };
          return {
            update: (xx, Kx, cx, Jx) => {
              xx.camera.I9 !== hx && (xx.camera.I9 = hx), rx = !0, Hx = (0, Xx.k)(Ox, Kx, cx, Jx, performance.now())
            },
            release: () => {
              rx = !1, Hx = Ix, Ox.reset()
            },
            uninstall: xx => {
              xx.camera.I9 === hx && (xx.camera.I9 = null)
            }
          }
        })();
        return {
          update: (Hx, Ox, rx) => {
            xx.update((0, Dx.f)(), Hx, Ox, rx)
          },
          release: xx.release,
          uninstall: () => {
            const Hx = (0, Dx.f)();
            Hx && xx.uninstall(Hx)
          }
        }
      };
    var ax = Ox(43311);
    Ox(40042), Ox(10206);
    Ox(10219).e;
    const Px = () => {
      const xx = (0, ax.b)((() => {
          const xx = {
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
            bodies: () => (0, cx.b)(),
            look: Tx(),
            move: (Hx, Ox) => {
              const rx = (0, Dx.f)(),
                Kx = rx.kF.Crx();
              if (xx.x = Hx.x, xx.y = Hx.y, xx.magnitude = Hx.magnitude, xx.headingOffset = Hx.headingOffset, xx.jumpHeld = Hx.jumpHeld, Hx.jumpPressed && (xx.jumpPressedSinceTick = !0), xx.running = Hx.running, xx.sprintHeld = Hx.sprintHeld, Ox) {
                const Hx = (0, jx.f)({
                  ...Ox,
                  descending: rx.kF.Hrx(rx.sL).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!rx.rY.canCrouch,
                  toggled: fx(Kx)
                });
                xx.crouchHeld = Hx.crouchHeld, Kx.padSneakToggled = Hx.toggled, Kx.crouchToggled = !1, (0, Nx.h)(Hx.toggled)
              }
              Kx.gamepad = xx
            },
            stopMoving: () => {
              var Hx;
              Object.assign(xx, {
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
              const Ox = null === (Hx = (0, Dx.f)()) || void 0 === Hx ? void 0 : Hx.kF.Crx();
              (null === Ox || void 0 === Ox ? void 0 : Ox.gamepad) === xx && (Ox.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: xx => {
              const Hx = (0, Dx.f)(),
                Ox = null === Hx || void 0 === Hx ? void 0 : Hx.kF.Crx();
              "touch" === xx ? ((0, Nx.h)(!1), null !== Ox && void 0 !== Ox && Ox.padSneakToggled && (Ox.padSneakToggled = !1, Ox.isTouchscreen && !Ox.gamepad && Hx.kF.Prx(Hx.sL).setCrouching(!!Hx.rY.canCrouch && Ox.touchCrouch))) : "gamepad" === xx && Ox && (0, Nx.h)(fx(Ox))
            },
            hasPlayer: () => {
              var xx;
              return !(null === (xx = (0, Dx.f)()) || void 0 === xx || !xx.sL)
            },
            isPlayerDead: () => {
              var xx;
              const Hx = (0, Dx.f)();
              return !1 === (null === (xx = Hx.kF.qrx(Hx.sL)) || void 0 === xx ? void 0 : xx.isAlive)
            },
            isReplayMode: () => {
              var xx, Hx;
              return !(null === (xx = (0, Dx.b)()) || void 0 === xx || null === (Hx = xx.client) || void 0 === Hx || !Hx.isReplayMode())
            },
            isFreeCameraOn: () => {
              var xx, Hx, Ox;
              return !(null === (xx = (0, Dx.b)()) || void 0 === xx || null === (Hx = xx.client) || void 0 === Hx || null === (Ox = Hx.freeCameraController) || void 0 === Ox || !Ox.isEnabled())
            },
            targetsBlock: () => !!(0, Dx.f)().WOx,
            selectedSlotEmpty: () => {
              var xx;
              const Hx = (0, Dx.f)();
              return !(null !== (xx = Hx.kF.Wrx(Hx.sL)) && void 0 !== xx && xx.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const xx = (0, Dx.f)().rY;
              return !!xx.creative && !!xx.canPickBlocks
            },
            zoomAllowed: () => !!(0, Dx.f)().rY.canUseZoomKey,
            scrollHotbar: xx => {
              Sx.j.ao("ScrollInventorySlot", xx)
            },
            hasFullInventory: () => (0, tx.e)((0, Dx.f)()),
            hasLobbyTab: () => (0, Ax.e)((0, Dx.f)().rY),
            contextActionInputs: () => {
              var xx, Hx, Ox, rx;
              const Kx = (0, Dx.f)();
              return {
                holdingGun: !(null === (xx = Kx.kF.Lrx(Kx.sL)) || void 0 === xx || null === (Hx = xx.jF) || void 0 === Hx || !Hx.isGun()),
                customButtons: null !== (Ox = Kx.rY.customButtons) && void 0 !== Ox ? Ox : null,
                touchscreenActionButton: null !== (rx = Kx.rY.touchscreenActionButton) && void 0 !== rx ? rx : null
              }
            },
            pressTouchButton: xx => {
              (0, Jx.sendColyMessage)(Kx.Hj, xx)
            }
          }
        })()),
        Hx = (0, rx.d)(),
        Ox = null,
        hx = null;
      return () => {
        xx(), Hx(), null === Ox || void 0 === Ox || Ox(), null === hx || void 0 === hx || hx()
      }
    }
  },
  39091: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => Jx,
      F: () => Dx,
      b: () => rx,
      f: () => Xx,
      i: () => ix,
      k: () => cx,
      o: () => jx,
      q: () => ox,
      t: () => tx,
      x: () => Nx,
      z: () => Sx
    });
    const rx = Math.PI / 2 - .001,
      Kx = 2 * Math.PI,
      hx = 1e-9;

    function cx(xx, Hx) {
      Hx.heading = xx.heading, Hx.pitch = xx.pitch
    }

    function Jx(xx, Hx) {
      const Ox = Hx - xx;
      return Ox - Kx * Math.floor((Ox + Math.PI) / Kx)
    }

    function tx(xx, Hx, Ox) {
      return xx + Jx(xx, Hx) * Ox
    }

    function Sx(xx) {
      if (!Number.isFinite(xx)) return xx;
      const Hx = xx - Kx * Math.floor(xx / Kx);
      return Hx < Kx ? Hx : 0
    }

    function Dx(xx, Hx) {
      return xx + Jx(xx, Hx)
    }

    function ox(xx) {
      return xx < .5 ? 4 * xx * xx * xx : 1 - (-2 * xx + 2) ** 3 / 2
    }

    function ix(xx) {
      return Math.max(-rx, Math.min(rx, xx))
    }

    function Xx(xx, Hx, Ox) {
      const rx = Math.cos(Hx);
      return Ox[0] = rx * Math.sin(xx), Ox[1] = -Math.sin(Hx), Ox[2] = rx * Math.cos(xx), Ox
    }

    function Ix(xx, Hx, Ox, rx) {
      const Kx = Math.sqrt(xx * xx + Ox * Ox);
      return Kx < hx && Math.abs(Hx) < hx || (Kx >= hx && (rx.heading = Math.atan2(xx, Ox)), rx.pitch = ix(Math.atan2(-Hx, Kx) + 0)), rx
    }

    function jx(xx, Hx) {
      return Ix(xx[0], xx[1], xx[2], Hx)
    }

    function Nx(xx, Hx, Ox) {
      return Ix(Hx[0] - xx[0], Hx[1] - xx[1], Hx[2] - xx[2], Ox)
    }
  },
  38932: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx
    });
    var rx = Ox(390),
      Kx = Ox(17),
      hx = Ox(38934),
      cx = Ox(1975),
      Jx = Ox(2379);

    function tx(xx, Hx) {
      var Ox, tx, Sx;
      if (!Kx.b.get("isKeydownEnabled") || xx.repeat) return;
      const Dx = xx.code;
      "Escape" === xx.key ? (0, cx.e)(xx) : null !== (Ox = Jx.v.OpenSettings) && void 0 !== Ox && Ox.includes(Dx) ? (0, cx.G)(xx, rx.m.SETTINGS) : null !== (tx = Jx.v.OpenCharacterCustomization) && void 0 !== tx && tx.includes(Dx) ? (0, hx.d)() || (0, cx.G)(xx, rx.m.CUSTOMISATION, Hx()) : null !== (Sx = Jx.v.ShowDebugOverlay) && void 0 !== Sx && Sx.includes(Dx) && Kx.b.set({
        showDebugOverlay: !Kx.b.get("showDebugOverlay")
      })
    }
  },
  41366: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox, rx, Kx) {
      var hx = {};
      return Object.keys(rx).forEach((function(xx) {
        hx[xx] = rx[xx]
      })), hx.enumerable = !!hx.enumerable, hx.configurable = !!hx.configurable, ("value" in hx || hx.initializer) && (hx.writable = !0), hx = Ox.slice().reverse().reduce((function(Ox, rx) {
        return rx(xx, Hx, Ox) || Ox
      }), hx), Kx && void 0 !== hx.initializer && (hx.value = hx.initializer ? hx.initializer.call(Kx) : void 0, hx.initializer = void 0), void 0 === hx.initializer && (Object.defineProperty(xx, Hx, hx), hx = null), hx
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  41364: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox, rx) {
      Ox && Object.defineProperty(xx, Hx, {
        enumerable: Ox.enumerable,
        configurable: Ox.configurable,
        writable: Ox.writable,
        value: Ox.initializer ? Ox.initializer.call(rx) : void 0
      })
    }
    Ox.d(Hx, {
      c: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);