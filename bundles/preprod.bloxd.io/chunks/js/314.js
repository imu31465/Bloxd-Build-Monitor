export const id = 314;
export const ids = [314];
export const modules = {
  42797: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      f: () => Hb
    });
    var Yb = Qb(3374);
    let Vb = null;

    function Hb(bb) {
      return null !== Vb && bb === Vb
    }

    function Sb() {
      this.rLb = !1, this.stopPropagation = !1, this.fLb = !1, this.disabled = !1
    }
    class rb {
      constructor(bb, Lb) {
        this.version = "0.7.0";
        var Qb = Object.assign({}, new Sb, Lb || {});
        this.element = bb || document, this.rLb = !!Qb.rLb, this.stopPropagation = !!Qb.stopPropagation, this.fLb = !!Qb.fLb, this.disabled = !!Qb.disabled, this.filterEvents = (bb, Lb) => !0, this.ignoreEvent = bb => !1, this.down = new Yb.EventEmitter, this.up = new Yb.EventEmitter, this.state = {}, this.mLb = {
          dx: 0,
          dy: 0,
          rHb: 0,
          fHb: 0,
          mHb: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? mb(this) : document.addEventListener("DOMContentLoaded", (bb => {
          mb(this)
        }), {
          once: !0
        })
      }
      bind(bb) {
        for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
        Qb.forEach((Lb => {
          var Qb = this._keyBindmap[Lb] || [];
          Qb.includes(bb) || (Qb.push(bb), this._keyBindmap[Lb] = Qb)
        })), this.state[bb] = !!this.state[bb], this.pressCount[bb] = this.pressCount[bb] || 0, this.releaseCount[bb] = this.releaseCount[bb] || 0
      }
      unbind(bb) {
        for (var Lb in this._keyBindmap) {
          var Qb = this._keyBindmap[Lb],
            Yb = Qb.indexOf(bb);
          Yb > -1 && Qb.splice(Yb, 1)
        }
      }
      getBindings() {
        var bb = {};
        for (var Lb in this._keyBindmap) {
          this._keyBindmap[Lb].forEach((Qb => {
            bb[Qb] = bb[Qb] || [], bb[Qb].push(Lb)
          }))
        }
        return bb
      }
      pF() {
        fb(this.mLb), fb(this.pressCount), fb(this.releaseCount)
      }
    }

    function fb(bb) {
      for (var Lb in bb) bb[Lb] = 0
    }

    function mb(bb) {
      window.addEventListener("keydown", kb.bind(null, bb, !0), !1), window.addEventListener("keyup", kb.bind(null, bb, !1), !1);
      var Lb = {
        passive: !0
      };
      bb.element.addEventListener("touchstart", Xb.bind(void 0, bb), {
        passive: !1
      }), bb.element.addEventListener("touchend", Tb.bind(void 0, bb), Lb), bb.element.addEventListener("mousedown", ib.bind(null, bb, !0), Lb), window.document.addEventListener("mouseup", ib.bind(null, bb, !1), Lb), bb.element.addEventListener("touchmove", ab.bind(null, bb), Lb), bb.element.addEventListener("mousemove", ab.bind(null, bb), Lb), window.PointerEvent, bb.element.addEventListener("wheel", lb.bind(null, bb), Lb), bb.element.addEventListener("contextmenu", Nb.bind(null, bb), !1), window.addEventListener("blur", zb.bind(null, bb), !1)
    }
    var Ab = 0,
      Fb = 0,
      wb = null;

    function Xb(bb, Lb) {
      Lb.preventDefault(), Gb(Lb)
    }

    function Gb(bb) {
      let Lb = !1;
      for (let Qb = 0; Qb < bb.touches.length; ++Qb)
        if (bb.touches[Qb].identifier === wb) {
          Lb = !0;
          break
        } if (!Lb) {
        const Lb = bb.changedTouches[0];
        Ab = Lb.clientX, Fb = Lb.clientY, wb = Lb.identifier
      }
    }

    function Tb(bb, Lb) {
      for (var Qb = Lb.changedTouches, Yb = 0; Yb < Qb.length; ++Yb) Qb[Yb].identifier === wb && (wb = null)
    }

    function kb(bb, Lb, Qb) {
      if (!bb.ignoreEvent(Qb)) try {
        Pb(bb, Qb), Lb && Qb.isTrusted && !Qb.repeat && bb._keyStates[Qb.code] && eb(bb, Qb.code)
      } finally {
        Kb(Qb.code, Lb, bb, Qb)
      }
    }

    function ib(bb, Lb, Qb) {
      if (!bb.ignoreEvent(Qb)) try {
        Pb(bb, Qb), Jb(bb, Qb, Qb.button, Lb)
      } finally {
        ! function(bb, Lb, Qb) {
          if ("pointerId" in Qb)
            if (Lb) {
              if (null !== bb._touches.currID) return;
              bb._touches.currID = Qb.pointerId
            } else {
              if (bb._touches.currID !== Qb.pointerId) return;
              bb._touches.currID = null
            } var Yb = "button" in Qb ? Qb.button + 1 : 1;
          Kb("Mouse" + Yb, Lb, bb, Qb)
        }(bb, Lb, Qb)
      }
    }

    function ab(bb, Lb) {
      var Qb = Lb.movementX || Lb.mozMovementX || 0,
        Yb = Lb.movementY || Lb.mozMovementY || 0;
      if (Lb.touches && 0 === (Qb | Yb)) {
        var Vb = function(bb) {
          Gb(bb);
          for (let Lb = 0; Lb < bb.changedTouches.length; ++Lb)
            if (bb.changedTouches[Lb].identifier == wb) {
              const Qb = bb.changedTouches[Lb],
                Yb = [Qb.clientX - Ab, Qb.clientY - Fb];
              return Ab = Qb.clientX, Fb = Qb.clientY, Yb
            } return console.error(`Did not find touch id ${wb}`), [0, 0]
        }(Lb);
        Qb = Vb[0], Yb = Vb[1]
      }
      bb.mLb.dx += Qb, bb.mLb.dy += Yb
    }

    function lb(bb, Lb) {
      Pb(bb, Lb), Jb(bb, Lb, -1, !1);
      var Qb = 1;
      switch (Lb.deltaMode) {
        case 0:
          Qb = 1;
          break;
        case 1:
          Qb = 12;
          break;
        case 2:
          Qb = bb.element.clientHeight || window.innerHeight
      }
      bb.mLb.rHb += (Lb.deltaX || 0) * Qb, bb.mLb.fHb += (Lb.deltaY || 0) * Qb, bb.mLb.mHb += (Lb.deltaZ || 0) * Qb
    }

    function Nb(bb, Lb) {
      if (!bb.fLb) return Lb.preventDefault(), !1
    }
    var sb = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function xb(bb, Lb) {
      return !!bb[sb[Lb]] || ("AltRight" === Lb || "ControlLeft" === Lb) && "function" === typeof bb.getModifierState && !0 === bb.getModifierState("AltGraph")
    }

    function zb(bb, Lb) {
      for (var Qb in bb._modifiersHeldThroughBlur = {}, sb) bb._keyStates[Qb] && (bb._modifiersHeldThroughBlur[Qb] = !0);
      Lb && Lb.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (bb) {
          return !0
        }
      }() && (clearTimeout(bb._blurRelease), bb._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Lb in bb._modifiersHeldThroughBlur = {}, bb._keyStates) bb._keyStates[Lb] && !/^Mouse\d/.test(Lb) && eb(bb, Lb)
      }), 0))
    }

    function Pb(bb, Lb) {
      var Qb = bb._modifiersHeldThroughBlur;
      if (Qb && Lb.isTrusted && document.hasFocus())
        for (var Yb in Qb) delete Qb[Yb], bb._keyStates[Yb] && Yb !== Lb.code && (xb(Lb, Yb) || eb(bb, Yb))
    }

    function gb(bb) {
      return 1 === bb ? 4 : 2 === bb ? 2 : 1 << bb
    }

    function Jb(bb, Lb, Qb, Yb) {
      var Vb = Lb.isTrusted && "number" === typeof Lb.buttons,
        Hb = bb._maskedPresses || (bb._maskedPresses = {});
      if (Yb && (Hb["Mouse" + (Qb + 1)] = Vb && 0 !== (Lb.buttons & gb(Qb))), Vb && (-1 === Qb && 0 !== Lb.buttons && (bb._wheelButtonsReported = !0), -1 !== Qb || bb._wheelButtonsReported))
        for (var Sb = 0; Sb < 5; Sb++) {
          var rb = "Mouse" + (Sb + 1);
          Sb === Qb || !Hb[rb] || !bb._keyStates[rb] || Lb.buttons & gb(Sb) || (Hb[rb] = !1, eb(bb, rb))
        }
    }

    function eb(bb, Lb) {
      const Qb = {
          code: Lb,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        Yb = Vb;
      Vb = Qb;
      try {
        Kb(Lb, !1, bb, Qb)
      } finally {
        Vb = Yb
      }
    }

    function Kb(bb, Lb, Qb, Yb) {
      var Vb = Qb._keyBindmap[bb];
      Vb && (pb(Qb._keyStates[bb], Lb) && (Qb._keyStates[bb] = Lb, Vb.forEach((bb => {
        (!Qb.filterEvents || Qb.filterEvents(Yb, bb)) && function(bb, Lb, Qb, Yb) {
          var Vb = Lb ? Qb.pressCount : Qb.releaseCount;
          Vb[bb] = (Vb[bb] || 0) + 1;
          var Hb = Qb._bindPressCount[bb] || 0;
          (Hb += Lb ? 1 : -1) < 0 && (Hb = 0);
          Qb._bindPressCount[bb] = Hb;
          var Sb = Qb.state[bb];
          if (pb(Sb, Hb)) {
            Qb.state[bb] = Hb > 0;
            var rb = Lb ? Qb.down : Qb.up;
            Qb.disabled || rb.emit(bb, Yb)
          }
        }(bb, Lb, Qb, Yb)
      }))), "button" in Yb || (Qb.rLb && !Yb.defaultPrevented && Yb.preventDefault(), Qb.stopPropagation && Yb.stopPropagation()))
    }

    function pb(bb, Lb) {
      return bb ? !Lb : Lb
    }
  },
  42678: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb, Yb, Vb) {
      var Hb = {};
      return Object.keys(Yb).forEach((function(bb) {
        Hb[bb] = Yb[bb]
      })), Hb.enumerable = !!Hb.enumerable, Hb.configurable = !!Hb.configurable, ("value" in Hb || Hb.initializer) && (Hb.writable = !0), Hb = Qb.slice().reverse().reduce((function(Qb, Yb) {
        return Yb(bb, Lb, Qb) || Qb
      }), Hb), Vb && void 0 !== Hb.initializer && (Hb.value = Hb.initializer ? Hb.initializer.call(Vb) : void 0, Hb.initializer = void 0), void 0 === Hb.initializer && (Object.defineProperty(bb, Lb, Hb), Hb = null), Hb
    }
    Qb.d(Lb, {
      c: () => Yb
    })
  },
  42673: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb, Yb) {
      Qb && Object.defineProperty(bb, Lb, {
        enumerable: Qb.enumerable,
        configurable: Qb.configurable,
        writable: Qb.writable,
        value: Qb.initializer ? Qb.initializer.call(Yb) : void 0
      })
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);