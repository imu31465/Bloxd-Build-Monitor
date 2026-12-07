export const id = 314;
export const ids = [314];
export const modules = {
  42836: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      f: () => Ux
    });
    var Zx = gx(3436);
    let Px = null;

    function Ux(xx) {
      return null !== Px && xx === Px
    }

    function bx() {
      this.A_ = !1, this.stopPropagation = !1, this.pxx = !1, this.disabled = !1
    }
    class Fx {
      constructor(xx, px) {
        this.version = "0.7.0";
        var gx = Object.assign({}, new bx, px || {});
        this.element = xx || document, this.A_ = !!gx.A_, this.stopPropagation = !!gx.stopPropagation, this.pxx = !!gx.pxx, this.disabled = !!gx.disabled, this.filterEvents = (xx, px) => !0, this.ignoreEvent = xx => !1, this.down = new Zx.EventEmitter, this.up = new Zx.EventEmitter, this.state = {}, this.gxx = {
          dx: 0,
          dy: 0,
          UPx: 0,
          bPx: 0,
          FPx: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? zx(this) : document.addEventListener("DOMContentLoaded", (xx => {
          zx(this)
        }), {
          once: !0
        })
      }
      bind(xx) {
        for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
        gx.forEach((px => {
          var gx = this._keyBindmap[px] || [];
          gx.includes(xx) || (gx.push(xx), this._keyBindmap[px] = gx)
        })), this.state[xx] = !!this.state[xx], this.pressCount[xx] = this.pressCount[xx] || 0, this.releaseCount[xx] = this.releaseCount[xx] || 0
      }
      unbind(xx) {
        for (var px in this._keyBindmap) {
          var gx = this._keyBindmap[px],
            Zx = gx.indexOf(xx);
          Zx > -1 && gx.splice(Zx, 1)
        }
      }
      getBindings() {
        var xx = {};
        for (var px in this._keyBindmap) {
          this._keyBindmap[px].forEach((gx => {
            xx[gx] = xx[gx] || [], xx[gx].push(px)
          }))
        }
        return xx
      }
      Hs() {
        fx(this.gxx), fx(this.pressCount), fx(this.releaseCount)
      }
    }

    function fx(xx) {
      for (var px in xx) xx[px] = 0
    }

    function zx(xx) {
      window.addEventListener("keydown", Ix.bind(null, xx, !0), !1), window.addEventListener("keyup", Ix.bind(null, xx, !1), !1);
      var px = {
        passive: !0
      };
      xx.element.addEventListener("touchstart", wx.bind(void 0, xx), {
        passive: !1
      }), xx.element.addEventListener("touchend", lx.bind(void 0, xx), px), xx.element.addEventListener("mousedown", cx.bind(null, xx, !0), px), window.document.addEventListener("mouseup", cx.bind(null, xx, !1), px), xx.element.addEventListener("touchmove", vx.bind(null, xx), px), xx.element.addEventListener("mousemove", vx.bind(null, xx), px), window.PointerEvent, xx.element.addEventListener("wheel", dx.bind(null, xx), px), xx.element.addEventListener("contextmenu", Yx.bind(null, xx), !1), window.addEventListener("blur", nx.bind(null, xx), !1)
    }
    var kx = 0,
      sx = 0,
      ax = null;

    function wx(xx, px) {
      px.preventDefault(), Nx(px)
    }

    function Nx(xx) {
      let px = !1;
      for (let gx = 0; gx < xx.touches.length; ++gx)
        if (xx.touches[gx].identifier === ax) {
          px = !0;
          break
        } if (!px) {
        const px = xx.changedTouches[0];
        kx = px.clientX, sx = px.clientY, ax = px.identifier
      }
    }

    function lx(xx, px) {
      for (var gx = px.changedTouches, Zx = 0; Zx < gx.length; ++Zx) gx[Zx].identifier === ax && (ax = null)
    }

    function Ix(xx, px, gx) {
      if (!xx.ignoreEvent(gx)) try {
        ox(xx, gx), px && gx.isTrusted && !gx.repeat && xx._keyStates[gx.code] && Cx(xx, gx.code)
      } finally {
        Hx(gx.code, px, xx, gx)
      }
    }

    function cx(xx, px, gx) {
      if (!xx.ignoreEvent(gx)) try {
        ox(xx, gx), Tx(xx, gx, gx.button, px)
      } finally {
        ! function(xx, px, gx) {
          if ("pointerId" in gx)
            if (px) {
              if (null !== xx._touches.currID) return;
              xx._touches.currID = gx.pointerId
            } else {
              if (xx._touches.currID !== gx.pointerId) return;
              xx._touches.currID = null
            } var Zx = "button" in gx ? gx.button + 1 : 1;
          Hx("Mouse" + Zx, px, xx, gx)
        }(xx, px, gx)
      }
    }

    function vx(xx, px) {
      var gx = px.movementX || px.mozMovementX || 0,
        Zx = px.movementY || px.mozMovementY || 0;
      if (px.touches && 0 === (gx | Zx)) {
        var Px = function(xx) {
          Nx(xx);
          for (let px = 0; px < xx.changedTouches.length; ++px)
            if (xx.changedTouches[px].identifier == ax) {
              const gx = xx.changedTouches[px],
                Zx = [gx.clientX - kx, gx.clientY - sx];
              return kx = gx.clientX, sx = gx.clientY, Zx
            } return console.error(`Did not find touch id ${ax}`), [0, 0]
        }(px);
        gx = Px[0], Zx = Px[1]
      }
      xx.gxx.dx += gx, xx.gxx.dy += Zx
    }

    function dx(xx, px) {
      ox(xx, px), Tx(xx, px, -1, !1);
      var gx = 1;
      switch (px.deltaMode) {
        case 0:
          gx = 1;
          break;
        case 1:
          gx = 12;
          break;
        case 2:
          gx = xx.element.clientHeight || window.innerHeight
      }
      xx.gxx.UPx += (px.deltaX || 0) * gx, xx.gxx.bPx += (px.deltaY || 0) * gx, xx.gxx.FPx += (px.deltaZ || 0) * gx
    }

    function Yx(xx, px) {
      if (!xx.pxx) return px.preventDefault(), !1
    }
    var qx = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function hx(xx, px) {
      return !!xx[qx[px]] || ("AltRight" === px || "ControlLeft" === px) && "function" === typeof xx.getModifierState && !0 === xx.getModifierState("AltGraph")
    }

    function nx(xx, px) {
      for (var gx in xx._modifiersHeldThroughBlur = {}, qx) xx._keyStates[gx] && (xx._modifiersHeldThroughBlur[gx] = !0);
      px && px.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (xx) {
          return !0
        }
      }() && (clearTimeout(xx._blurRelease), xx._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var px in xx._modifiersHeldThroughBlur = {}, xx._keyStates) xx._keyStates[px] && !/^Mouse\d/.test(px) && Cx(xx, px)
      }), 0))
    }

    function ox(xx, px) {
      var gx = xx._modifiersHeldThroughBlur;
      if (gx && px.isTrusted && document.hasFocus())
        for (var Zx in gx) delete gx[Zx], xx._keyStates[Zx] && Zx !== px.code && (hx(px, Zx) || Cx(xx, Zx))
    }

    function Lx(xx) {
      return 1 === xx ? 4 : 2 === xx ? 2 : 1 << xx
    }

    function Tx(xx, px, gx, Zx) {
      var Px = px.isTrusted && "number" === typeof px.buttons,
        Ux = xx._maskedPresses || (xx._maskedPresses = {});
      if (Zx && (Ux["Mouse" + (gx + 1)] = Px && 0 !== (px.buttons & Lx(gx))), Px && (-1 === gx && 0 !== px.buttons && (xx._wheelButtonsReported = !0), -1 !== gx || xx._wheelButtonsReported))
        for (var bx = 0; bx < 5; bx++) {
          var Fx = "Mouse" + (bx + 1);
          bx === gx || !Ux[Fx] || !xx._keyStates[Fx] || px.buttons & Lx(bx) || (Ux[Fx] = !1, Cx(xx, Fx))
        }
    }

    function Cx(xx, px) {
      const gx = {
          code: px,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        Zx = Px;
      Px = gx;
      try {
        Hx(px, !1, xx, gx)
      } finally {
        Px = Zx
      }
    }

    function Hx(xx, px, gx, Zx) {
      var Px = gx._keyBindmap[xx];
      Px && (Bx(gx._keyStates[xx], px) && (gx._keyStates[xx] = px, Px.forEach((xx => {
        (!gx.filterEvents || gx.filterEvents(Zx, xx)) && function(xx, px, gx, Zx) {
          var Px = px ? gx.pressCount : gx.releaseCount;
          Px[xx] = (Px[xx] || 0) + 1;
          var Ux = gx._bindPressCount[xx] || 0;
          (Ux += px ? 1 : -1) < 0 && (Ux = 0);
          gx._bindPressCount[xx] = Ux;
          var bx = gx.state[xx];
          if (Bx(bx, Ux)) {
            gx.state[xx] = Ux > 0;
            var Fx = px ? gx.down : gx.up;
            gx.disabled || Fx.emit(xx, Zx)
          }
        }(xx, px, gx, Zx)
      }))), "button" in Zx || (gx.A_ && !Zx.defaultPrevented && Zx.preventDefault(), gx.stopPropagation && Zx.stopPropagation()))
    }

    function Bx(xx, px) {
      return xx ? !px : px
    }
  },
  42723: (xx, px, gx) => {
    function Zx(xx, px, gx, Zx, Px) {
      var Ux = {};
      return Object.keys(Zx).forEach((function(xx) {
        Ux[xx] = Zx[xx]
      })), Ux.enumerable = !!Ux.enumerable, Ux.configurable = !!Ux.configurable, ("value" in Ux || Ux.initializer) && (Ux.writable = !0), Ux = gx.slice().reverse().reduce((function(gx, Zx) {
        return Zx(xx, px, gx) || gx
      }), Ux), Px && void 0 !== Ux.initializer && (Ux.value = Ux.initializer ? Ux.initializer.call(Px) : void 0, Ux.initializer = void 0), void 0 === Ux.initializer && (Object.defineProperty(xx, px, Ux), Ux = null), Ux
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  42719: (xx, px, gx) => {
    function Zx(xx, px, gx, Zx) {
      gx && Object.defineProperty(xx, px, {
        enumerable: gx.enumerable,
        configurable: gx.configurable,
        writable: gx.writable,
        value: gx.initializer ? gx.initializer.call(Zx) : void 0
      })
    }
    gx.d(px, {
      b: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);