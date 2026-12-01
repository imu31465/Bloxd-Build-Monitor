export const id = 283;
export const ids = [283];
export const modules = {
  42065: (xx, Hx, Ox) => {
    xx.exports = Kx;
    var rx = Ox(422);

    function Kx(xx, Hx) {
      if (!(this instanceof Kx)) return new Kx(xx, Hx);
      var Ox = rx.create();
      rx.add(Ox, xx, Hx), this.base = rx.min(rx.create(), xx, Ox), this.vec = rx.clone(Hx), this.max = rx.max(rx.create(), xx, Ox), this.mag = rx.length(this.vec)
    }
    var hx = Kx.prototype;
    hx.width = function() {
      return this.vec[0]
    }, hx.height = function() {
      return this.vec[1]
    }, hx.depth = function() {
      return this.vec[2]
    }, hx.x0 = function() {
      return this.base[0]
    }, hx.y0 = function() {
      return this.base[1]
    }, hx.z0 = function() {
      return this.base[2]
    }, hx.x1 = function() {
      return this.max[0]
    }, hx.y1 = function() {
      return this.max[1]
    }, hx.z1 = function() {
      return this.max[2]
    }, hx.translate = function(xx) {
      return rx.add(this.max, this.max, xx), rx.add(this.base, this.base, xx), this
    }, hx.setPosition = function(xx) {
      return rx.add(this.max, xx, this.vec), rx.copy(this.base, xx), this
    }, hx.expand = function(xx) {
      var Hx = rx.create(),
        Ox = rx.create();
      return rx.max(Hx, xx.max, this.max), rx.min(Ox, xx.base, this.base), rx.subtract(Hx, Hx, Ox), new Kx(Ox, Hx)
    }, hx.intersects = function(xx) {
      return !(xx.base[0] > this.max[0]) && (!(xx.base[1] > this.max[1]) && (!(xx.base[2] > this.max[2]) && (!(xx.max[0] < this.base[0]) && (!(xx.max[1] < this.base[1]) && !(xx.max[2] < this.base[2])))))
    }, hx.touches = function(xx) {
      var Hx = this.union(xx);
      return null !== Hx && (0 == Hx.width() || 0 == Hx.height() || 0 == Hx.depth())
    }, hx.union = function(xx) {
      if (!this.intersects(xx)) return null;
      var Hx = Math.max(xx.base[0], this.base[0]),
        Ox = Math.max(xx.base[1], this.base[1]),
        rx = Math.max(xx.base[2], this.base[2]);
      return new Kx([Hx, Ox, rx], [Math.min(xx.max[0], this.max[0]) - Hx, Math.min(xx.max[1], this.max[1]) - Ox, Math.min(xx.max[2], this.max[2]) - rx])
    }
  },
  42060: xx => {
    xx.exports = function(xx, Hx, Ox, rx, Kx, hx) {
      var cx = +Hx[0],
        Jx = +Hx[1],
        tx = +Hx[2],
        Sx = +Ox[0],
        Dx = +Ox[1],
        ox = +Ox[2],
        ix = Math.sqrt(Sx * Sx + Dx * Dx + ox * ox);
      if (0 === ix) throw new Error("Can't raycast along a zero vector");
      return function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
        for (var Dx = 0, ox = Math.floor, ix = 0 | ox(Hx), Xx = 0 | ox(Ox), Ix = 0 | ox(rx), jx = Kx > 0 ? 1 : -1, Nx = hx > 0 ? 1 : -1, Ax = cx > 0 ? 1 : -1, fx = Math.abs(1 / Kx), Tx = Math.abs(1 / hx), ax = Math.abs(1 / cx), Px = fx < 1 / 0 ? fx * (jx > 0 ? ix + 1 - Hx : Hx - ix) : 1 / 0, zx = Tx < 1 / 0 ? Tx * (Nx > 0 ? Xx + 1 - Ox : Ox - Xx) : 1 / 0, Wx = ax < 1 / 0 ? ax * (Ax > 0 ? Ix + 1 - rx : rx - Ix) : 1 / 0, Yx = -1; Dx <= Jx;) {
          var Fx = xx(ix, Xx, Ix);
          if (Fx) return tx && (tx[0] = Hx + Dx * Kx, tx[1] = Ox + Dx * hx, tx[2] = rx + Dx * cx), Sx && (Sx[0] = Sx[1] = Sx[2] = 0, 0 === Yx && (Sx[0] = -jx), 1 === Yx && (Sx[1] = -Nx), 2 === Yx && (Sx[2] = -Ax)), Fx;
          Px < zx ? Px < Wx ? (ix += jx, Dx = Px, Px += fx, Yx = 0) : (Ix += Ax, Dx = Wx, Wx += ax, Yx = 2) : zx < Wx ? (Xx += Nx, Dx = zx, zx += Tx, Yx = 1) : (Ix += Ax, Dx = Wx, Wx += ax, Yx = 2)
        }
        return tx && (tx[0] = Hx + Dx * Kx, tx[1] = Ox + Dx * hx, tx[2] = rx + Dx * cx), Sx && (Sx[0] = Sx[1] = Sx[2] = 0), 0
      }(xx, cx, Jx, tx, Sx /= ix, Dx /= ix, ox /= ix, rx = "undefined" === typeof rx ? 64 : +rx, Kx, hx)
    }
  },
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
  42048: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.yB = !1, this.xZ = !1, this.KA = 30, this.zB = 0, this.HZ = 100, this.fA = !1, this.fullscreen = !1, this.iW = function(xx) {}, this.iZ = function(xx, Hx, Ox) {}, this.ri = function() {}, this.cW = function() {}, this.uZ = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(xx) {}, this._data = new Kx(Hx),
          function(xx) {
            if ("loading" === document.readyState) {
              var Hx = () => {
                document.removeEventListener("readystatechange", Hx), xx()
              };
              document.addEventListener("readystatechange", Hx)
            } else setTimeout(xx, 0)
          }((() => {
            ! function(xx) {
              var Hx = xx._data,
                Ox = Hx.nowObject.now();
              Hx.lastTickStarted = Ox, Hx.lastFrameStarted = Ox, Hx.lastRenderStarted = Ox, Hx.frameCB = () => function(xx) {
                var Hx = xx._data;
                requestAnimationFrame(Hx.frameCB), Jx(xx);
                var Ox = Hx.nowObject.now(),
                  rx = Ox - Hx.lastFrameStarted;
                if (Hx.lastFrameStarted = Ox, xx.zB > 0) {
                  Hx.renderAccum += rx;
                  var Kx = 1e3 / xx.zB;
                  if (Hx.renderAccum < Kx) return;
                  Hx.renderAccum -= Kx, Hx.renderAccum > Kx && (Hx.renderAccum = Kx)
                }
                var hx = Ox - Hx.lastRenderStarted;
                Hx.lastRenderStarted = Ox;
                var cx = 1e3 / xx.KA,
                  tx = (Ox - Hx.lastTickStarted) / cx;
                tx < 0 && (tx = 0);
                xx.iZ(hx, tx, cx), setTimeout(Jx, 0, xx, !0)
              }(xx), Hx.intervalCB = () => Jx(xx), requestAnimationFrame(Hx.frameCB), Hx.pollTime > 0 && (Hx.intervalID = setInterval(Hx.intervalCB, Math.max(Hx.pollTime, 1e3 / xx.KA / 2)))
            }(this),
            function(xx, Hx) {
              if (!Hx) return;
              var Ox = !1,
                rx = !1,
                Kx = xx => {
                  if (!!xx !== (Ox = Hx === document.pointerLockElement))
                    if (xx) {
                      var rx = Hx.requestPointerLock();
                      rx && rx.catch && rx.catch((xx => {}))
                    } else document.exitPointerLock()
                },
                hx = xx => {
                  !!xx !== (rx = Hx === document.fullscreenElement) && (xx ? Hx.requestFullscreen ? Hx.requestFullscreen() : Hx.webkitRequestFullscreen && Hx.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (rx => {
                Ox = Hx === document.pointerLockElement, xx.uZ(Ox)
              })), document.addEventListener("fullscreenchange", (Ox => {
                rx = Hx === document.fullscreenElement, xx.onFullscreenChanged(rx)
              })), document.addEventListener("pointerlockerror", (rx => {
                Ox = Hx === document.pointerLockElement, xx.onPointerLockError(rx)
              })), Object.defineProperty(xx, "fA", {
                get: () => Ox,
                set: Kx
              }), Object.defineProperty(xx, "fullscreen", {
                get: () => rx,
                set: hx
              }), Hx.addEventListener("click", (Hx => {
                xx.yB && Kx(!0), xx.xZ && hx(!0)
              }));
              var cx = () => xx.cW();
              if (window.ResizeObserver) {
                new ResizeObserver(cx).observe(Hx)
              } else window.addEventListener("resize", cx)
            }(this, xx), this.ri()
          }))
      }
    }

    function Kx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = xx, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var hx = 3,
      cx = 20;

    function Jx(xx) {
      for (var Hx = xx._data, Ox = 1e3 / xx.KA, rx = Hx.nowObject.now() + cx, Kx = 0; Hx.nowObject.now() >= Hx.lastTickStarted + Ox && Hx.nowObject.now() < rx && ++Kx <= hx;) xx.iW(Ox), Hx.lastTickStarted += Ox;
      var Jx = 5 * (Ox + 5),
        tx = Hx.nowObject.now();
      if (tx - Hx.lastTickStarted > Jx)
        for (; tx >= Hx.lastTickStarted + Ox;) Hx.lastTickStarted += Ox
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
  },
  41062: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(41066);
    const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(Hx) : null;
    class hx {
      static DeepCopy(xx, Hx, Ox, hx) {
        let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Jx = function(xx) {
          const Hx = [];
          do {
            const Ox = Object.getOwnPropertyNames(xx);
            for (const xx of Ox) - 1 === Hx.indexOf(xx) && Hx.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return Hx
        }(xx);
        for (const Sx of Jx) {
          if ("_" === Sx[0] && (!hx || -1 === hx.indexOf(Sx))) continue;
          if (Sx.endsWith("Observable")) continue;
          if (Ox && -1 !== Ox.indexOf(Sx)) continue;
          const Jx = xx[Sx],
            Dx = typeof Jx;
          if ("function" !== Dx) try {
            if ("object" === Dx)
              if (Jx instanceof Uint8Array) Hx[Sx] = Uint8Array.from(Jx);
              else if (Jx instanceof Array) {
              if (Hx[Sx] = [], Jx.length > 0)
                if ("object" == typeof Jx[0])
                  for (let xx = 0; xx < Jx.length; xx++) {
                    const Ox = Kx(Jx[xx], Hx, cx); - 1 === Hx[Sx].indexOf(Ox) && Hx[Sx].push(Ox)
                  } else Hx[Sx] = Jx.slice(0)
            } else Hx[Sx] = Kx(Jx, Hx, cx);
            else Hx[Sx] = Jx
          } catch (tx) {
            rx.d.Warn(tx.message)
          }
        }
      }
    }
  },
  41099: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      d: () => hx,
      g: () => cx,
      j: () => Jx
    });
    var rx = Ox(39555);
    class Kx {
      constructor(xx, Hx, Ox) {
        this.gradient = xx, this.color1 = Hx, this.color2 = Ox
      }
      getColorToRef(xx) {
        this.color2 ? rx.g.LerpToRef(this.color1, this.color2, Math.random(), xx) : xx.xR(this.color1)
      }
    }
    class hx {
      constructor(xx, Hx) {
        this.gradient = xx, this.color = Hx
      }
    }
    class cx {
      constructor(xx, Hx, Ox) {
        this.gradient = xx, this.factor1 = Hx, this.factor2 = Ox
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Jx {
      static GetCurrentGradient(xx, Hx, Ox) {
        if (Hx[0].gradient > xx) return void Ox(Hx[0], Hx[0], 1);
        for (let Kx = 0; Kx < Hx.length - 1; Kx++) {
          const rx = Hx[Kx],
            hx = Hx[Kx + 1];
          if (xx >= rx.gradient && xx <= hx.gradient) {
            return void Ox(rx, hx, (xx - rx.gradient) / (hx.gradient - rx.gradient))
          }
        }
        const rx = Hx.length - 1;
        Ox(Hx[rx], Hx[rx], 1)
      }
    }
  },
  41066: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static _CheckLimit(xx, Hx) {
        let Ox = rx._LogLimitOutputs[xx];
        return Ox ? Ox.current++ : (Ox = {
          limit: Hx,
          current: 1
        }, rx._LogLimitOutputs[xx] = Ox), Ox.current <= Ox.limit
      }
      static _GenerateLimitMessage(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ox = rx._LogLimitOutputs[xx];
        if (!Ox || !rx.MessageLimitReached) return;
        const Kx = this._Levels[Hx];
        Ox.current === Ox.limit && rx[Kx.name](rx.MessageLimitReached.replace(/%LIMIT%/g, "" + Ox.limit).replace(/%TYPE%/g, Kx.name ?? ""))
      }
      static _AddLogEntry(xx) {
        rx._LogCache = xx + rx._LogCache, rx.OnNewCacheEntry && rx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const Hx = xx => xx < 10 ? "0" + xx : "" + xx,
          Ox = new Date;
        return "[" + Hx(Ox.getHours()) + ":" + Hx(Ox.getMinutes()) + ":" + Hx(Ox.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, Hx) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = Array.isArray(Hx) ? Hx[0] : Hx;
        if (void 0 !== Ox && !rx._CheckLimit(Kx, Ox)) return;
        const hx = rx._FormatMessage(Kx),
          cx = this._Levels[xx],
          Jx = Array.isArray(Hx) ? Hx.slice(1) : [];
        cx.logFunc && cx.logFunc("BJS - " + hx, ...Jx);
        const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
        rx._AddLogEntry(tx), rx._GenerateLimitMessage(Kx, xx)
      }
      static get LogCache() {
        return rx._LogCache
      }
      static ClearLogCache() {
        rx._LogCache = "", rx._LogLimitOutputs = {}, rx.errorsCount = 0
      }
      static set LogLevels(xx) {
        rx.Log = rx._LogDisabled, rx.Warn = rx._LogDisabled, rx.Error = rx._LogDisabled;
        const Hx = [rx.MessageLogLevel, rx.WarningLogLevel, rx.ErrorLogLevel];
        for (const Ox of Hx)
          if ((xx & Ox) === Ox) {
            const xx = this._Levels[Ox];
            rx[xx.name] = rx._LogEnabled.bind(rx, Ox)
          }
      }
    }
    rx.NoneLogLevel = 0, rx.MessageLogLevel = 1, rx.WarningLogLevel = 2, rx.ErrorLogLevel = 4, rx.AllLogLevel = 7, rx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", rx._LogCache = "", rx._LogLimitOutputs = {}, rx._Levels = [{}, {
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
    }], rx.errorsCount = 0, rx.Log = rx._LogEnabled.bind(rx, rx.MessageLogLevel), rx.Warn = rx._LogEnabled.bind(rx, rx.WarningLogLevel), rx.Error = rx._LogEnabled.bind(rx, rx.ErrorLogLevel)
  },
  41106: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(39428),
      Kx = Ox(39472),
      hx = Ox(41062);
    class cx {
      constructor() {
        this.direction1 = new rx.n(0, 1, 0), this.direction2 = new rx.n(0, 1, 0), this.minEmitBox = new rx.n(-.5, -.5, -.5), this.maxEmitBox = new rx.n(.5, .5, .5)
      }
      startDirectionFunction(xx, Hx, Ox, hx) {
        const cx = (0, Kx.RandomRange)(this.direction1.x, this.direction2.x),
          Jx = (0, Kx.RandomRange)(this.direction1.y, this.direction2.y),
          tx = (0, Kx.RandomRange)(this.direction1.z, this.direction2.z);
        if (hx) return Hx.x = cx, Hx.y = Jx, void(Hx.z = tx);
        rx.n.TransformNormalFromFloatsToRef(cx, Jx, tx, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, hx) {
        const cx = (0, Kx.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Jx = (0, Kx.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          tx = (0, Kx.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (hx) return Hx.x = cx, Hx.y = Jx, void(Hx.z = tx);
        rx.n.TransformCoordinatesFromFloatsToRef(cx, Jx, tx, xx, Hx)
      }
      clone() {
        const xx = new cx;
        return hx.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2), xx.setVector3("minEmitBox", this.minEmitBox), xx.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3), xx.addUniform("minEmitBox", 3), xx.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx.minEmitBox = this.minEmitBox.Jhx(), xx.maxEmitBox = this.maxEmitBox.Jhx(), xx
      }
      parse(xx) {
        rx.n.FromArrayToRef(xx.direction1, 0, this.direction1), rx.n.FromArrayToRef(xx.direction2, 0, this.direction2), rx.n.FromArrayToRef(xx.minEmitBox, 0, this.minEmitBox), rx.n.FromArrayToRef(xx.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41055: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      h: () => cx
    });
    var rx = Ox(39428),
      Kx = Ox(39472),
      hx = Ox(41062);
    class cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = xx, this.height = Hx, this.radiusRange = Ox, this.directionRandomizer = Kx, this._tempVector = rx.n.Zero()
      }
      startDirectionFunction(xx, Hx, Ox, hx, cx) {
        Ox.position.subtractToRef(xx.getTranslation(), this._tempVector), this._tempVector.normalize(), rx.n.TransformNormalToRef(this._tempVector, cx, this._tempVector);
        const Jx = (0, Kx.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let tx = Math.atan2(this._tempVector.x, this._tempVector.z);
        tx += (0, Kx.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Jx, this._tempVector.x = Math.sin(tx), this._tempVector.z = Math.cos(tx), this._tempVector.normalize(), hx ? Hx.xR(this._tempVector) : rx.n.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, hx) {
        const cx = (0, Kx.RandomRange)(-this.height / 2, this.height / 2),
          Jx = (0, Kx.RandomRange)(0, 2 * Math.PI),
          tx = (0, Kx.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Sx = Math.sqrt(tx) * this.radius,
          Dx = Sx * Math.cos(Jx),
          ox = Sx * Math.sin(Jx);
        hx ? Hx.BHx(Dx, cx, ox) : rx.n.TransformCoordinatesFromFloatsToRef(Dx, cx, ox, xx, Hx)
      }
      clone() {
        const xx = new cx(this.radius, this.directionRandomizer);
        return hx.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.height = this.height, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.height = xx.height, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Jx extends cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rx.n(0, 1, 0),
          hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new rx.n(0, 1, 0);
        super(xx, Hx, Ox), this.direction1 = Kx, this.direction2 = hx
      }
      startDirectionFunction(xx, Hx, Ox, hx) {
        const cx = (0, Kx.RandomRange)(this.direction1.x, this.direction2.x),
          Jx = (0, Kx.RandomRange)(this.direction1.y, this.direction2.y),
          tx = (0, Kx.RandomRange)(this.direction1.z, this.direction2.z);
        hx ? Hx.BHx(cx, Jx, tx) : rx.n.TransformNormalFromFloatsToRef(cx, Jx, tx, xx, Hx)
      }
      clone() {
        const xx = new Jx(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return hx.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
      }
      parse(xx) {
        super.parse(xx), rx.n.FromArrayToRef(xx.direction1, 0, this.direction1), rx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
  },
  41176: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox
    });
    const rx = .5 * (Math.sqrt(3) - 1),
      Kx = (3 - Math.sqrt(3)) / 6,
      hx = 1 / 3,
      cx = 1 / 6,
      Jx = (Math.sqrt(5) - 1) / 4,
      tx = (5 - Math.sqrt(5)) / 20,
      Sx = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      Dx = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const ox = class {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const Hx = "function" == typeof xx ? xx : function(xx) {
          let Hx = 0,
            Ox = 0,
            rx = 0,
            Kx = 1;
          const hx = function() {
            let xx = 4022871197;
            return function(Hx) {
              Hx = Hx.toString();
              for (let Ox = 0; Ox < Hx.length; Ox++) {
                xx += Hx.charCodeAt(Ox);
                let rx = .02519603282416938 * xx;
                xx = rx >>> 0, rx -= xx, rx *= xx, xx = rx >>> 0, rx -= xx, xx += 4294967296 * rx
              }
              return 2.3283064365386963e-10 * (xx >>> 0)
            }
          }();
          Hx = hx(" "), Ox = hx(" "), rx = hx(" "), Hx -= hx(xx), Hx < 0 && (Hx += 1);
          Ox -= hx(xx), Ox < 0 && (Ox += 1);
          rx -= hx(xx), rx < 0 && (rx += 1);
          return function() {
            const xx = 2091639 * Hx + 2.3283064365386963e-10 * Kx;
            return Hx = Ox, Ox = rx, rx = xx - (Kx = 0 | xx)
          }
        }(xx);
        this.p = function(xx) {
          const Hx = new Uint8Array(256);
          for (let Ox = 0; Ox < 256; Ox++) Hx[Ox] = Ox;
          for (let Ox = 0; Ox < 255; Ox++) {
            const rx = Ox + ~~(xx() * (256 - Ox)),
              Kx = Hx[Ox];
            Hx[Ox] = Hx[rx], Hx[rx] = Kx
          }
          return Hx
        }(Hx), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let Ox = 0; Ox < 512; Ox++) this.perm[Ox] = this.p[255 & Ox], this.permMod12[Ox] = this.perm[Ox] % 12
      }
      noise2D(xx, Hx) {
        const Ox = this.permMod12,
          hx = this.perm;
        let cx = 0,
          Jx = 0,
          tx = 0;
        const Dx = (xx + Hx) * rx,
          ox = Math.floor(xx + Dx),
          ix = Math.floor(Hx + Dx),
          Xx = (ox + ix) * Kx,
          Ix = xx - (ox - Xx),
          jx = Hx - (ix - Xx);
        let Nx, Ax;
        Ix > jx ? (Nx = 1, Ax = 0) : (Nx = 0, Ax = 1);
        const fx = Ix - Nx + Kx,
          Tx = jx - Ax + Kx,
          ax = Ix - 1 + 2 * Kx,
          Px = jx - 1 + 2 * Kx,
          zx = 255 & ox,
          Wx = 255 & ix;
        let Yx = .5 - Ix * Ix - jx * jx;
        if (Yx >= 0) {
          const xx = 3 * Ox[zx + hx[Wx]];
          Yx *= Yx, cx = Yx * Yx * (Sx[xx] * Ix + Sx[xx + 1] * jx)
        }
        let Fx = .5 - fx * fx - Tx * Tx;
        if (Fx >= 0) {
          const xx = 3 * Ox[zx + Nx + hx[Wx + Ax]];
          Fx *= Fx, Jx = Fx * Fx * (Sx[xx] * fx + Sx[xx + 1] * Tx)
        }
        let ux = .5 - ax * ax - Px * Px;
        if (ux >= 0) {
          const xx = 3 * Ox[zx + 1 + hx[Wx + 1]];
          ux *= ux, tx = ux * ux * (Sx[xx] * ax + Sx[xx + 1] * Px)
        }
        return 70 * (cx + Jx + tx)
      }
      noise3D(xx, Hx, Ox) {
        const rx = this.permMod12,
          Kx = this.perm;
        let Jx, tx, Dx, ox;
        const ix = (xx + Hx + Ox) * hx,
          Xx = Math.floor(xx + ix),
          Ix = Math.floor(Hx + ix),
          jx = Math.floor(Ox + ix),
          Nx = (Xx + Ix + jx) * cx,
          Ax = xx - (Xx - Nx),
          fx = Hx - (Ix - Nx),
          Tx = Ox - (jx - Nx);
        let ax, Px, zx, Wx, Yx, Fx;
        Ax >= fx ? fx >= Tx ? (ax = 1, Px = 0, zx = 0, Wx = 1, Yx = 1, Fx = 0) : Ax >= Tx ? (ax = 1, Px = 0, zx = 0, Wx = 1, Yx = 0, Fx = 1) : (ax = 0, Px = 0, zx = 1, Wx = 1, Yx = 0, Fx = 1) : fx < Tx ? (ax = 0, Px = 0, zx = 1, Wx = 0, Yx = 1, Fx = 1) : Ax < Tx ? (ax = 0, Px = 1, zx = 0, Wx = 0, Yx = 1, Fx = 1) : (ax = 0, Px = 1, zx = 0, Wx = 1, Yx = 1, Fx = 0);
        const ux = Ax - ax + cx,
          dx = fx - Px + cx,
          Gx = Tx - zx + cx,
          bx = Ax - Wx + 2 * cx,
          Mx = fx - Yx + 2 * cx,
          Qx = Tx - Fx + 2 * cx,
          mx = Ax - 1 + .5,
          sx = fx - 1 + .5,
          nx = Tx - 1 + .5,
          lx = 255 & Xx,
          ex = 255 & Ix,
          px = 255 & jx;
        let Ex = .6 - Ax * Ax - fx * fx - Tx * Tx;
        if (Ex < 0) Jx = 0;
        else {
          const xx = 3 * rx[lx + Kx[ex + Kx[px]]];
          Ex *= Ex, Jx = Ex * Ex * (Sx[xx] * Ax + Sx[xx + 1] * fx + Sx[xx + 2] * Tx)
        }
        let Rx = .6 - ux * ux - dx * dx - Gx * Gx;
        if (Rx < 0) tx = 0;
        else {
          const xx = 3 * rx[lx + ax + Kx[ex + Px + Kx[px + zx]]];
          Rx *= Rx, tx = Rx * Rx * (Sx[xx] * ux + Sx[xx + 1] * dx + Sx[xx + 2] * Gx)
        }
        let Ux = .6 - bx * bx - Mx * Mx - Qx * Qx;
        if (Ux < 0) Dx = 0;
        else {
          const xx = 3 * rx[lx + Wx + Kx[ex + Yx + Kx[px + Fx]]];
          Ux *= Ux, Dx = Ux * Ux * (Sx[xx] * bx + Sx[xx + 1] * Mx + Sx[xx + 2] * Qx)
        }
        let qx = .6 - mx * mx - sx * sx - nx * nx;
        if (qx < 0) ox = 0;
        else {
          const xx = 3 * rx[lx + 1 + Kx[ex + 1 + Kx[px + 1]]];
          qx *= qx, ox = qx * qx * (Sx[xx] * mx + Sx[xx + 1] * sx + Sx[xx + 2] * nx)
        }
        return 32 * (Jx + tx + Dx + ox)
      }
      noise4D(xx, Hx, Ox, rx) {
        const Kx = this.perm;
        let hx, cx, Sx, ox, ix;
        const Xx = (xx + Hx + Ox + rx) * Jx,
          Ix = Math.floor(xx + Xx),
          jx = Math.floor(Hx + Xx),
          Nx = Math.floor(Ox + Xx),
          Ax = Math.floor(rx + Xx),
          fx = (Ix + jx + Nx + Ax) * tx,
          Tx = xx - (Ix - fx),
          ax = Hx - (jx - fx),
          Px = Ox - (Nx - fx),
          zx = rx - (Ax - fx);
        let Wx = 0,
          Yx = 0,
          Fx = 0,
          ux = 0;
        Tx > ax ? Wx++ : Yx++, Tx > Px ? Wx++ : Fx++, Tx > zx ? Wx++ : ux++, ax > Px ? Yx++ : Fx++, ax > zx ? Yx++ : ux++, Px > zx ? Fx++ : ux++;
        const dx = Wx >= 3 ? 1 : 0,
          Gx = Yx >= 3 ? 1 : 0,
          bx = Fx >= 3 ? 1 : 0,
          Mx = ux >= 3 ? 1 : 0,
          Qx = Wx >= 2 ? 1 : 0,
          mx = Yx >= 2 ? 1 : 0,
          sx = Fx >= 2 ? 1 : 0,
          nx = ux >= 2 ? 1 : 0,
          lx = Wx >= 1 ? 1 : 0,
          ex = Yx >= 1 ? 1 : 0,
          px = Fx >= 1 ? 1 : 0,
          Ex = ux >= 1 ? 1 : 0,
          Rx = Tx - dx + tx,
          Ux = ax - Gx + tx,
          qx = Px - bx + tx,
          Lx = zx - Mx + tx,
          Vx = Tx - Qx + 2 * tx,
          wx = ax - mx + 2 * tx,
          Bx = Px - sx + 2 * tx,
          Zx = zx - nx + 2 * tx,
          gx = Tx - lx + 3 * tx,
          Cx = ax - ex + 3 * tx,
          kx = Px - px + 3 * tx,
          yx = zx - Ex + 3 * tx,
          vx = Tx - 1 + 4 * tx,
          xH = ax - 1 + 4 * tx,
          HH = Px - 1 + 4 * tx,
          OH = zx - 1 + 4 * tx,
          rH = 255 & Ix,
          KH = 255 & jx,
          hH = 255 & Nx,
          cH = 255 & Ax;
        let JH = .6 - Tx * Tx - ax * ax - Px * Px - zx * zx;
        if (JH < 0) hx = 0;
        else {
          const xx = Kx[rH + Kx[KH + Kx[hH + Kx[cH]]]] % 32 * 4;
          JH *= JH, hx = JH * JH * (Dx[xx] * Tx + Dx[xx + 1] * ax + Dx[xx + 2] * Px + Dx[xx + 3] * zx)
        }
        let tH = .6 - Rx * Rx - Ux * Ux - qx * qx - Lx * Lx;
        if (tH < 0) cx = 0;
        else {
          const xx = Kx[rH + dx + Kx[KH + Gx + Kx[hH + bx + Kx[cH + Mx]]]] % 32 * 4;
          tH *= tH, cx = tH * tH * (Dx[xx] * Rx + Dx[xx + 1] * Ux + Dx[xx + 2] * qx + Dx[xx + 3] * Lx)
        }
        let SH = .6 - Vx * Vx - wx * wx - Bx * Bx - Zx * Zx;
        if (SH < 0) Sx = 0;
        else {
          const xx = Kx[rH + Qx + Kx[KH + mx + Kx[hH + sx + Kx[cH + nx]]]] % 32 * 4;
          SH *= SH, Sx = SH * SH * (Dx[xx] * Vx + Dx[xx + 1] * wx + Dx[xx + 2] * Bx + Dx[xx + 3] * Zx)
        }
        let DH = .6 - gx * gx - Cx * Cx - kx * kx - yx * yx;
        if (DH < 0) ox = 0;
        else {
          const xx = Kx[rH + lx + Kx[KH + ex + Kx[hH + px + Kx[cH + Ex]]]] % 32 * 4;
          DH *= DH, ox = DH * DH * (Dx[xx] * gx + Dx[xx + 1] * Cx + Dx[xx + 2] * kx + Dx[xx + 3] * yx)
        }
        let oH = .6 - vx * vx - xH * xH - HH * HH - OH * OH;
        if (oH < 0) ix = 0;
        else {
          const xx = Kx[rH + 1 + Kx[KH + 1 + Kx[hH + 1 + Kx[cH + 1]]]] % 32 * 4;
          oH *= oH, ix = oH * oH * (Dx[xx] * vx + Dx[xx + 1] * xH + Dx[xx + 2] * HH + Dx[xx + 3] * OH)
        }
        return 27 * (hx + cx + Sx + ox + ix)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);