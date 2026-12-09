export const id = 315;
export const ids = [315];
export const modules = {
  43118: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => ae
    });
    var le = je(3422);
    let Me = null;

    function ae(ee) {
      return null !== Me && ee === Me
    }

    function Re() {
      this.Kee = !1, this.stopPropagation = !1, this.iee = !1, this.disabled = !1
    }
    class ne {
      constructor(ee, Qe) {
        this.version = "0.7.0";
        var je = Object.assign({}, new Re, Qe || {});
        this.element = ee || document, this.Kee = !!je.Kee, this.stopPropagation = !!je.stopPropagation, this.iee = !!je.iee, this.disabled = !!je.disabled, this.filterEvents = (ee, Qe) => !0, this.ignoreEvent = ee => !1, this.down = new le.EventEmitter, this.up = new le.EventEmitter, this.state = {}, this.Aee = {
          dx: 0,
          dy: 0,
          FMe: 0,
          gMe: 0,
          tMe: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? re(this) : document.addEventListener("DOMContentLoaded", (ee => {
          re(this)
        }), {
          once: !0
        })
      }
      bind(ee) {
        for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
        je.forEach((Qe => {
          var je = this._keyBindmap[Qe] || [];
          je.includes(ee) || (je.push(ee), this._keyBindmap[Qe] = je)
        })), this.state[ee] = !!this.state[ee], this.pressCount[ee] = this.pressCount[ee] || 0, this.releaseCount[ee] = this.releaseCount[ee] || 0
      }
      unbind(ee) {
        for (var Qe in this._keyBindmap) {
          var je = this._keyBindmap[Qe],
            le = je.indexOf(ee);
          le > -1 && je.splice(le, 1)
        }
      }
      getBindings() {
        var ee = {};
        for (var Qe in this._keyBindmap) {
          this._keyBindmap[Qe].forEach((je => {
            ee[je] = ee[je] || [], ee[je].push(Qe)
          }))
        }
        return ee
      }
      IK() {
        Ye(this.Aee), Ye(this.pressCount), Ye(this.releaseCount)
      }
    }

    function Ye(ee) {
      for (var Qe in ee) ee[Qe] = 0
    }

    function re(ee) {
      window.addEventListener("keydown", Ne.bind(null, ee, !0), !1), window.addEventListener("keyup", Ne.bind(null, ee, !1), !1);
      var Qe = {
        passive: !0
      };
      ee.element.addEventListener("touchstart", Ae.bind(void 0, ee), {
        passive: !1
      }), ee.element.addEventListener("touchend", fe.bind(void 0, ee), Qe), ee.element.addEventListener("mousedown", Pe.bind(null, ee, !0), Qe), window.document.addEventListener("mouseup", Pe.bind(null, ee, !1), Qe), ee.element.addEventListener("touchmove", me.bind(null, ee), Qe), ee.element.addEventListener("mousemove", me.bind(null, ee), Qe), window.PointerEvent, ee.element.addEventListener("wheel", pe.bind(null, ee), Qe), ee.element.addEventListener("contextmenu", ce.bind(null, ee), !1), window.addEventListener("blur", he.bind(null, ee), !1)
    }
    var oe = 0,
      Ke = 0,
      ie = null;

    function Ae(ee, Qe) {
      Qe.preventDefault(), we(Qe)
    }

    function we(ee) {
      let Qe = !1;
      for (let je = 0; je < ee.touches.length; ++je)
        if (ee.touches[je].identifier === ie) {
          Qe = !0;
          break
        } if (!Qe) {
        const Qe = ee.changedTouches[0];
        oe = Qe.clientX, Ke = Qe.clientY, ie = Qe.identifier
      }
    }

    function fe(ee, Qe) {
      for (var je = Qe.changedTouches, le = 0; le < je.length; ++le) je[le].identifier === ie && (ie = null)
    }

    function Ne(ee, Qe, je) {
      if (!ee.ignoreEvent(je)) try {
        Ge(ee, je), Qe && je.isTrusted && !je.repeat && ee._keyStates[je.code] && te(ee, je.code)
      } finally {
        Be(je.code, Qe, ee, je)
      }
    }

    function Pe(ee, Qe, je) {
      if (!ee.ignoreEvent(je)) try {
        Ge(ee, je), ge(ee, je, je.button, Qe)
      } finally {
        ! function(ee, Qe, je) {
          if ("pointerId" in je)
            if (Qe) {
              if (null !== ee._touches.currID) return;
              ee._touches.currID = je.pointerId
            } else {
              if (ee._touches.currID !== je.pointerId) return;
              ee._touches.currID = null
            } var le = "button" in je ? je.button + 1 : 1;
          Be("Mouse" + le, Qe, ee, je)
        }(ee, Qe, je)
      }
    }

    function me(ee, Qe) {
      var je = Qe.movementX || Qe.mozMovementX || 0,
        le = Qe.movementY || Qe.mozMovementY || 0;
      if (Qe.touches && 0 === (je | le)) {
        var Me = function(ee) {
          we(ee);
          for (let Qe = 0; Qe < ee.changedTouches.length; ++Qe)
            if (ee.changedTouches[Qe].identifier == ie) {
              const je = ee.changedTouches[Qe],
                le = [je.clientX - oe, je.clientY - Ke];
              return oe = je.clientX, Ke = je.clientY, le
            } return console.error(`Did not find touch id ${ie}`), [0, 0]
        }(Qe);
        je = Me[0], le = Me[1]
      }
      ee.Aee.dx += je, ee.Aee.dy += le
    }

    function pe(ee, Qe) {
      Ge(ee, Qe), ge(ee, Qe, -1, !1);
      var je = 1;
      switch (Qe.deltaMode) {
        case 0:
          je = 1;
          break;
        case 1:
          je = 12;
          break;
        case 2:
          je = ee.element.clientHeight || window.innerHeight
      }
      ee.Aee.FMe += (Qe.deltaX || 0) * je, ee.Aee.gMe += (Qe.deltaY || 0) * je, ee.Aee.tMe += (Qe.deltaZ || 0) * je
    }

    function ce(ee, Qe) {
      if (!ee.iee) return Qe.preventDefault(), !1
    }
    var ve = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function Se(ee, Qe) {
      return !!ee[ve[Qe]] || ("AltRight" === Qe || "ControlLeft" === Qe) && "function" === typeof ee.getModifierState && !0 === ee.getModifierState("AltGraph")
    }

    function he(ee, Qe) {
      for (var je in ee._modifiersHeldThroughBlur = {}, ve) ee._keyStates[je] && (ee._modifiersHeldThroughBlur[je] = !0);
      Qe && Qe.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ee) {
          return !0
        }
      }() && (clearTimeout(ee._blurRelease), ee._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Qe in ee._modifiersHeldThroughBlur = {}, ee._keyStates) ee._keyStates[Qe] && !/^Mouse\d/.test(Qe) && te(ee, Qe)
      }), 160))
    }

    function Ge(ee, Qe) {
      var je = ee._modifiersHeldThroughBlur;
      if (je && Qe.isTrusted && document.hasFocus())
        for (var le in je) delete je[le], ee._keyStates[le] && le !== Qe.code && (Se(Qe, le) || te(ee, le))
    }

    function Fe(ee) {
      return 1 === ee ? 4 : 2 === ee ? 2 : 1 << ee
    }

    function ge(ee, Qe, je, le) {
      var Me = Qe.isTrusted && "number" === typeof Qe.buttons,
        ae = ee._maskedPresses || (ee._maskedPresses = {});
      if (le && (ae["Mouse" + (je + 1)] = Me && 0 !== (Qe.buttons & Fe(je))), Me && (-1 === je && 0 !== Qe.buttons && (ee._wheelButtonsReported = !0), -1 !== je || ee._wheelButtonsReported))
        for (var Re = 0; Re < 5; Re++) {
          var ne = "Mouse" + (Re + 1);
          Re === je || !ae[ne] || !ee._keyStates[ne] || Qe.buttons & Fe(Re) || (ae[ne] = !1, te(ee, ne))
        }
    }

    function te(ee, Qe) {
      const je = {
          code: Qe,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        le = Me;
      Me = je;
      try {
        Be(Qe, !1, ee, je)
      } finally {
        Me = le
      }
    }

    function Be(ee, Qe, je, le) {
      var Me = je._keyBindmap[ee];
      Me && (ze(je._keyStates[ee], Qe) && (je._keyStates[ee] = Qe, Me.forEach((ee => {
        (!je.filterEvents || je.filterEvents(le, ee)) && function(ee, Qe, je, le) {
          var Me = Qe ? je.pressCount : je.releaseCount;
          Me[ee] = (Me[ee] || 0) + 1;
          var ae = je._bindPressCount[ee] || 0;
          (ae += Qe ? 1 : -1) < 0 && (ae = 0);
          je._bindPressCount[ee] = ae;
          var Re = je.state[ee];
          if (ze(Re, ae)) {
            je.state[ee] = ae > 0;
            var ne = Qe ? je.down : je.up;
            je.disabled || ne.emit(ee, le)
          }
        }(ee, Qe, je, le)
      }))), "button" in le || (je.Kee && !le.defaultPrevented && le.preventDefault(), je.stopPropagation && le.stopPropagation()))
    }

    function ze(ee, Qe) {
      return ee ? !Qe : Qe
    }
  },
  43007: (ee, Qe, je) => {
    function le(ee, Qe, je, le, Me) {
      var ae = {};
      return Object.keys(le).forEach((function(ee) {
        ae[ee] = le[ee]
      })), ae.enumerable = !!ae.enumerable, ae.configurable = !!ae.configurable, ("value" in ae || ae.initializer) && (ae.writable = !0), ae = je.slice().reverse().reduce((function(je, le) {
        return le(ee, Qe, je) || je
      }), ae), Me && void 0 !== ae.initializer && (ae.value = ae.initializer ? ae.initializer.call(Me) : void 0, ae.initializer = void 0), void 0 === ae.initializer && (Object.defineProperty(ee, Qe, ae), ae = null), ae
    }
    je.d(Qe, {
      c: () => le
    })
  },
  43004: (ee, Qe, je) => {
    function le(ee, Qe, je, le) {
      je && Object.defineProperty(ee, Qe, {
        enumerable: je.enumerable,
        configurable: je.configurable,
        writable: je.writable,
        value: je.initializer ? je.initializer.call(le) : void 0
      })
    }
    je.d(Qe, {
      e: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);