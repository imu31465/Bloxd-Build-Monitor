export const id = 315;
export const ids = [315];
export const modules = {
  43166: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      f: () => sP
    });
    var AP = RP(3435);
    let fP = null;

    function sP(PP) {
      return null !== fP && PP === fP
    }

    function SP() {
      this.IPP = !1, this.stopPropagation = !1, this.gPP = !1, this.disabled = !1
    }
    class GP {
      constructor(PP, JP) {
        this.version = "0.7.0";
        var RP = Object.assign({}, new SP, JP || {});
        this.element = PP || document, this.IPP = !!RP.IPP, this.stopPropagation = !!RP.stopPropagation, this.gPP = !!RP.gPP, this.disabled = !!RP.disabled, this.filterEvents = (PP, JP) => !0, this.ignoreEvent = PP => !1, this.down = new AP.EventEmitter, this.up = new AP.EventEmitter, this.state = {}, this.jPP = {
          dx: 0,
          dy: 0,
          qfP: 0,
          efP: 0,
          dfP: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? wP(this) : document.addEventListener("DOMContentLoaded", (PP => {
          wP(this)
        }), {
          once: !0
        })
      }
      bind(PP) {
        for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
        RP.forEach((JP => {
          var RP = this._keyBindmap[JP] || [];
          RP.includes(PP) || (RP.push(PP), this._keyBindmap[JP] = RP)
        })), this.state[PP] = !!this.state[PP], this.pressCount[PP] = this.pressCount[PP] || 0, this.releaseCount[PP] = this.releaseCount[PP] || 0
      }
      unbind(PP) {
        for (var JP in this._keyBindmap) {
          var RP = this._keyBindmap[JP],
            AP = RP.indexOf(PP);
          AP > -1 && RP.splice(AP, 1)
        }
      }
      getBindings() {
        var PP = {};
        for (var JP in this._keyBindmap) {
          this._keyBindmap[JP].forEach((RP => {
            PP[RP] = PP[RP] || [], PP[RP].push(JP)
          }))
        }
        return PP
      }
      cg() {
        lP(this.jPP), lP(this.pressCount), lP(this.releaseCount)
      }
    }

    function lP(PP) {
      for (var JP in PP) PP[JP] = 0
    }

    function wP(PP) {
      window.addEventListener("keydown", pP.bind(null, PP, !0), !1), window.addEventListener("keyup", pP.bind(null, PP, !1), !1);
      var JP = {
        passive: !0
      };
      PP.element.addEventListener("touchstart", vP.bind(void 0, PP), {
        passive: !1
      }), PP.element.addEventListener("touchend", zP.bind(void 0, PP), JP), PP.element.addEventListener("mousedown", xP.bind(null, PP, !0), JP), window.document.addEventListener("mouseup", xP.bind(null, PP, !1), JP), PP.element.addEventListener("touchmove", LP.bind(null, PP), JP), PP.element.addEventListener("mousemove", LP.bind(null, PP), JP), window.PointerEvent, PP.element.addEventListener("wheel", HP.bind(null, PP), JP), PP.element.addEventListener("contextmenu", ZP.bind(null, PP), !1), window.addEventListener("blur", TP.bind(null, PP), !1)
    }
    var IP = 0,
      gP = 0,
      jP = null;

    function vP(PP, JP) {
      JP.preventDefault(), yP(JP)
    }

    function yP(PP) {
      let JP = !1;
      for (let RP = 0; RP < PP.touches.length; ++RP)
        if (PP.touches[RP].identifier === jP) {
          JP = !0;
          break
        } if (!JP) {
        const JP = PP.changedTouches[0];
        IP = JP.clientX, gP = JP.clientY, jP = JP.identifier
      }
    }

    function zP(PP, JP) {
      for (var RP = JP.changedTouches, AP = 0; AP < RP.length; ++AP) RP[AP].identifier === jP && (jP = null)
    }

    function pP(PP, JP, RP) {
      if (!PP.ignoreEvent(RP)) try {
        hP(PP, RP), JP && RP.isTrusted && !RP.repeat && PP._keyStates[RP.code] && iP(PP, RP.code)
      } finally {
        WP(RP.code, JP, PP, RP)
      }
    }

    function xP(PP, JP, RP) {
      if (!PP.ignoreEvent(RP)) try {
        hP(PP, RP), YP(PP, RP, RP.button, JP)
      } finally {
        ! function(PP, JP, RP) {
          if ("pointerId" in RP)
            if (JP) {
              if (null !== PP._touches.currID) return;
              PP._touches.currID = RP.pointerId
            } else {
              if (PP._touches.currID !== RP.pointerId) return;
              PP._touches.currID = null
            } var AP = "button" in RP ? RP.button + 1 : 1;
          WP("Mouse" + AP, JP, PP, RP)
        }(PP, JP, RP)
      }
    }

    function LP(PP, JP) {
      var RP = JP.movementX || JP.mozMovementX || 0,
        AP = JP.movementY || JP.mozMovementY || 0;
      if (JP.touches && 0 === (RP | AP)) {
        var fP = function(PP) {
          yP(PP);
          for (let JP = 0; JP < PP.changedTouches.length; ++JP)
            if (PP.changedTouches[JP].identifier == jP) {
              const RP = PP.changedTouches[JP],
                AP = [RP.clientX - IP, RP.clientY - gP];
              return IP = RP.clientX, gP = RP.clientY, AP
            } return console.error(`Did not find touch id ${jP}`), [0, 0]
        }(JP);
        RP = fP[0], AP = fP[1]
      }
      PP.jPP.dx += RP, PP.jPP.dy += AP
    }

    function HP(PP, JP) {
      hP(PP, JP), YP(PP, JP, -1, !1);
      var RP = 1;
      switch (JP.deltaMode) {
        case 0:
          RP = 1;
          break;
        case 1:
          RP = 12;
          break;
        case 2:
          RP = PP.element.clientHeight || window.innerHeight
      }
      PP.jPP.qfP += (JP.deltaX || 0) * RP, PP.jPP.efP += (JP.deltaY || 0) * RP, PP.jPP.dfP += (JP.deltaZ || 0) * RP
    }

    function ZP(PP, JP) {
      if (!PP.gPP) return JP.preventDefault(), !1
    }
    var nP = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function DP(PP, JP) {
      return !!PP[nP[JP]] || ("AltRight" === JP || "ControlLeft" === JP) && "function" === typeof PP.getModifierState && !0 === PP.getModifierState("AltGraph")
    }

    function TP(PP, JP) {
      for (var RP in PP._modifiersHeldThroughBlur = {}, nP) PP._keyStates[RP] && (PP._modifiersHeldThroughBlur[RP] = !0);
      JP && JP.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (PP) {
          return !0
        }
      }() && (clearTimeout(PP._blurRelease), PP._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var JP in PP._modifiersHeldThroughBlur = {}, PP._keyStates) PP._keyStates[JP] && !/^Mouse\d/.test(JP) && iP(PP, JP)
      }), 160))
    }

    function hP(PP, JP) {
      var RP = PP._modifiersHeldThroughBlur;
      if (RP && JP.isTrusted && document.hasFocus())
        for (var AP in RP) delete RP[AP], PP._keyStates[AP] && AP !== JP.code && (DP(JP, AP) || iP(PP, AP))
    }

    function aP(PP) {
      return 1 === PP ? 4 : 2 === PP ? 2 : 1 << PP
    }

    function YP(PP, JP, RP, AP) {
      var fP = JP.isTrusted && "number" === typeof JP.buttons,
        sP = PP._maskedPresses || (PP._maskedPresses = {});
      if (AP && (sP["Mouse" + (RP + 1)] = fP && 0 !== (JP.buttons & aP(RP))), fP && (-1 === RP && 0 !== JP.buttons && (PP._wheelButtonsReported = !0), -1 !== RP || PP._wheelButtonsReported))
        for (var SP = 0; SP < 5; SP++) {
          var GP = "Mouse" + (SP + 1);
          SP === RP || !sP[GP] || !PP._keyStates[GP] || JP.buttons & aP(SP) || (sP[GP] = !1, iP(PP, GP))
        }
    }

    function iP(PP, JP) {
      const RP = {
          code: JP,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        AP = fP;
      fP = RP;
      try {
        WP(JP, !1, PP, RP)
      } finally {
        fP = AP
      }
    }

    function WP(PP, JP, RP, AP) {
      var fP = RP._keyBindmap[PP];
      fP && (mP(RP._keyStates[PP], JP) && (RP._keyStates[PP] = JP, fP.forEach((PP => {
        (!RP.filterEvents || RP.filterEvents(AP, PP)) && function(PP, JP, RP, AP) {
          var fP = JP ? RP.pressCount : RP.releaseCount;
          fP[PP] = (fP[PP] || 0) + 1;
          var sP = RP._bindPressCount[PP] || 0;
          (sP += JP ? 1 : -1) < 0 && (sP = 0);
          RP._bindPressCount[PP] = sP;
          var SP = RP.state[PP];
          if (mP(SP, sP)) {
            RP.state[PP] = sP > 0;
            var GP = JP ? RP.down : RP.up;
            RP.disabled || GP.emit(PP, AP)
          }
        }(PP, JP, RP, AP)
      }))), "button" in AP || (RP.IPP && !AP.defaultPrevented && AP.preventDefault(), RP.stopPropagation && AP.stopPropagation()))
    }

    function mP(PP, JP) {
      return PP ? !JP : JP
    }
  },
  43054: (PP, JP, RP) => {
    function AP(PP, JP, RP, AP, fP) {
      var sP = {};
      return Object.keys(AP).forEach((function(PP) {
        sP[PP] = AP[PP]
      })), sP.enumerable = !!sP.enumerable, sP.configurable = !!sP.configurable, ("value" in sP || sP.initializer) && (sP.writable = !0), sP = RP.slice().reverse().reduce((function(RP, AP) {
        return AP(PP, JP, RP) || RP
      }), sP), fP && void 0 !== sP.initializer && (sP.value = sP.initializer ? sP.initializer.call(fP) : void 0, sP.initializer = void 0), void 0 === sP.initializer && (Object.defineProperty(PP, JP, sP), sP = null), sP
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  43052: (PP, JP, RP) => {
    function AP(PP, JP, RP, AP) {
      RP && Object.defineProperty(PP, JP, {
        enumerable: RP.enumerable,
        configurable: RP.configurable,
        writable: RP.writable,
        value: RP.initializer ? RP.initializer.call(AP) : void 0
      })
    }
    RP.d(JP, {
      c: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);