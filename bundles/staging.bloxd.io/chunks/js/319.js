export const id = 319;
export const ids = [319];
export const modules = {
  43157: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      g: () => cs
    });
    var us = Gs(3436);
    let ns = null;

    function cs(ss) {
      return null !== ns && ss === ns
    }

    function Es() {
      this.Iss = !1, this.stopPropagation = !1, this.ess = !1, this.disabled = !1
    }
    class Ks {
      constructor(ss, ws) {
        this.version = "0.7.0";
        var Gs = Object.assign({}, new Es, ws || {});
        this.element = ss || document, this.Iss = !!Gs.Iss, this.stopPropagation = !!Gs.stopPropagation, this.ess = !!Gs.ess, this.disabled = !!Gs.disabled, this.filterEvents = (ss, ws) => !0, this.ignoreEvent = ss => !1, this.down = new us.EventEmitter, this.up = new us.EventEmitter, this.state = {}, this.Bss = {
          dx: 0,
          dy: 0,
          Yns: 0,
          Nns: 0,
          Xns: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? os(this) : document.addEventListener("DOMContentLoaded", (ss => {
          os(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
        Gs.forEach((ws => {
          var Gs = this._keyBindmap[ws] || [];
          Gs.includes(ss) || (Gs.push(ss), this._keyBindmap[ws] = Gs)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var ws in this._keyBindmap) {
          var Gs = this._keyBindmap[ws],
            us = Gs.indexOf(ss);
          us > -1 && Gs.splice(us, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var ws in this._keyBindmap) {
          this._keyBindmap[ws].forEach((Gs => {
            ss[Gs] = ss[Gs] || [], ss[Gs].push(ws)
          }))
        }
        return ss
      }
      vo() {
        bs(this.Bss), bs(this.pressCount), bs(this.releaseCount)
      }
    }

    function bs(ss) {
      for (var ws in ss) ss[ws] = 0
    }

    function os(ss) {
      window.addEventListener("keydown", Qs.bind(null, ss, !0), !1), window.addEventListener("keyup", Qs.bind(null, ss, !1), !1);
      var ws = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", xs.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", ks.bind(void 0, ss), ws), ss.element.addEventListener("mousedown", Ms.bind(null, ss, !0), ws), window.document.addEventListener("mouseup", Ms.bind(null, ss, !1), ws), ss.element.addEventListener("touchmove", ls.bind(null, ss), ws), ss.element.addEventListener("mousemove", ls.bind(null, ss), ws), window.PointerEvent, ss.element.addEventListener("wheel", Cs.bind(null, ss), ws), ss.element.addEventListener("contextmenu", ms.bind(null, ss), !1), window.addEventListener("blur", Ds.bind(null, ss), !1)
    }
    var Zs = 0,
      Us = 0,
      Ps = null;

    function xs(ss, ws) {
      ws.preventDefault(), qs(ws)
    }

    function qs(ss) {
      let ws = !1;
      for (let Gs = 0; Gs < ss.touches.length; ++Gs)
        if (ss.touches[Gs].identifier === Ps) {
          ws = !0;
          break
        } if (!ws) {
        const ws = ss.changedTouches[0];
        Zs = ws.clientX, Us = ws.clientY, Ps = ws.identifier
      }
    }

    function ks(ss, ws) {
      for (var Gs = ws.changedTouches, us = 0; us < Gs.length; ++us) Gs[us].identifier === Ps && (Ps = null)
    }

    function Qs(ss, ws, Gs) {
      if (!ss.ignoreEvent(Gs)) try {
        ys(ss, Gs), ws && Gs.isTrusted && !Gs.repeat && ss._keyStates[Gs.code] && Os(ss, Gs.code)
      } finally {
        Is(Gs.code, ws, ss, Gs)
      }
    }

    function Ms(ss, ws, Gs) {
      if (!ss.ignoreEvent(Gs)) try {
        ys(ss, Gs), zs(ss, Gs, Gs.button, ws)
      } finally {
        ! function(ss, ws, Gs) {
          if ("pointerId" in Gs)
            if (ws) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = Gs.pointerId
            } else {
              if (ss._touches.currID !== Gs.pointerId) return;
              ss._touches.currID = null
            } var us = "button" in Gs ? Gs.button + 1 : 1;
          Is("Mouse" + us, ws, ss, Gs)
        }(ss, ws, Gs)
      }
    }

    function ls(ss, ws) {
      var Gs = ws.movementX || ws.mozMovementX || 0,
        us = ws.movementY || ws.mozMovementY || 0;
      if (ws.touches && 0 === (Gs | us)) {
        var ns = function(ss) {
          qs(ss);
          for (let ws = 0; ws < ss.changedTouches.length; ++ws)
            if (ss.changedTouches[ws].identifier == Ps) {
              const Gs = ss.changedTouches[ws],
                us = [Gs.clientX - Zs, Gs.clientY - Us];
              return Zs = Gs.clientX, Us = Gs.clientY, us
            } return console.error(`Did not find touch id ${Ps}`), [0, 0]
        }(ws);
        Gs = ns[0], us = ns[1]
      }
      ss.Bss.dx += Gs, ss.Bss.dy += us
    }

    function Cs(ss, ws) {
      ys(ss, ws), zs(ss, ws, -1, !1);
      var Gs = 1;
      switch (ws.deltaMode) {
        case 0:
          Gs = 1;
          break;
        case 1:
          Gs = 12;
          break;
        case 2:
          Gs = ss.element.clientHeight || window.innerHeight
      }
      ss.Bss.Yns += (ws.deltaX || 0) * Gs, ss.Bss.Nns += (ws.deltaY || 0) * Gs, ss.Bss.Xns += (ws.deltaZ || 0) * Gs
    }

    function ms(ss, ws) {
      if (!ss.ess) return ws.preventDefault(), !1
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

    function rs(ss, ws) {
      return !!ss[gs[ws]] || ("AltRight" === ws || "ControlLeft" === ws) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function Ds(ss, ws) {
      for (var Gs in ss._modifiersHeldThroughBlur = {}, gs) ss._keyStates[Gs] && (ss._modifiersHeldThroughBlur[Gs] = !0);
      ws && ws.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var ws in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[ws] && !/^Mouse\d/.test(ws) && Os(ss, ws)
      }), 160))
    }

    function ys(ss, ws) {
      var Gs = ss._modifiersHeldThroughBlur;
      if (Gs && ws.isTrusted && document.hasFocus())
        for (var us in Gs) delete Gs[us], ss._keyStates[us] && us !== ws.code && (rs(ws, us) || Os(ss, us))
    }

    function Fs(ss) {
      return 1 === ss ? 4 : 2 === ss ? 2 : 1 << ss
    }

    function zs(ss, ws, Gs, us) {
      var ns = ws.isTrusted && "number" === typeof ws.buttons,
        cs = ss._maskedPresses || (ss._maskedPresses = {});
      if (us && (cs["Mouse" + (Gs + 1)] = ns && 0 !== (ws.buttons & Fs(Gs))), ns && (-1 === Gs && 0 !== ws.buttons && (ss._wheelButtonsReported = !0), -1 !== Gs || ss._wheelButtonsReported))
        for (var Es = 0; Es < 5; Es++) {
          var Ks = "Mouse" + (Es + 1);
          Es === Gs || !cs[Ks] || !ss._keyStates[Ks] || ws.buttons & Fs(Es) || (cs[Ks] = !1, Os(ss, Ks))
        }
    }

    function Os(ss, ws) {
      const Gs = {
          code: ws,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        us = ns;
      ns = Gs;
      try {
        Is(ws, !1, ss, Gs)
      } finally {
        ns = us
      }
    }

    function Is(ss, ws, Gs, us) {
      var ns = Gs._keyBindmap[ss];
      ns && (es(Gs._keyStates[ss], ws) && (Gs._keyStates[ss] = ws, ns.forEach((ss => {
        (!Gs.filterEvents || Gs.filterEvents(us, ss)) && function(ss, ws, Gs, us) {
          var ns = ws ? Gs.pressCount : Gs.releaseCount;
          ns[ss] = (ns[ss] || 0) + 1;
          var cs = Gs._bindPressCount[ss] || 0;
          (cs += ws ? 1 : -1) < 0 && (cs = 0);
          Gs._bindPressCount[ss] = cs;
          var Es = Gs.state[ss];
          if (es(Es, cs)) {
            Gs.state[ss] = cs > 0;
            var Ks = ws ? Gs.down : Gs.up;
            Gs.disabled || Ks.emit(ss, us)
          }
        }(ss, ws, Gs, us)
      }))), "button" in us || (Gs.Iss && !us.defaultPrevented && us.preventDefault(), Gs.stopPropagation && us.stopPropagation()))
    }

    function es(ss, ws) {
      return ss ? !ws : ws
    }
  },
  43056: (ss, ws, Gs) => {
    function us(ss, ws, Gs, us, ns) {
      var cs = {};
      return Object.keys(us).forEach((function(ss) {
        cs[ss] = us[ss]
      })), cs.enumerable = !!cs.enumerable, cs.configurable = !!cs.configurable, ("value" in cs || cs.initializer) && (cs.writable = !0), cs = Gs.slice().reverse().reduce((function(Gs, us) {
        return us(ss, ws, Gs) || Gs
      }), cs), ns && void 0 !== cs.initializer && (cs.value = cs.initializer ? cs.initializer.call(ns) : void 0, cs.initializer = void 0), void 0 === cs.initializer && (Object.defineProperty(ss, ws, cs), cs = null), cs
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  43049: (ss, ws, Gs) => {
    function us(ss, ws, Gs, us) {
      Gs && Object.defineProperty(ss, ws, {
        enumerable: Gs.enumerable,
        configurable: Gs.configurable,
        writable: Gs.writable,
        value: Gs.initializer ? Gs.initializer.call(us) : void 0
      })
    }
    Gs.d(ws, {
      e: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);