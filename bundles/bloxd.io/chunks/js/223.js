export const id = 223;
export const ids = [223];
export const modules = {
  42465: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => gU
    });
    var tU = FU(3281);
    let aU = null;

    function gU(UU) {
      return null !== aU && UU === aU
    }

    function pU() {
      this.uUU = !1, this.stopPropagation = !1, this.FUU = !1, this.disabled = !1
    }
    class nU {
      constructor(UU, uU) {
        this.version = "0.7.0";
        var FU = Object.assign({}, new pU, uU || {});
        this.element = UU || document, this.uUU = !!FU.uUU, this.stopPropagation = !!FU.stopPropagation, this.FUU = !!FU.FUU, this.disabled = !!FU.disabled, this.filterEvents = (UU, uU) => !0, this.ignoreEvent = UU => !1, this.down = new tU.EventEmitter, this.up = new tU.EventEmitter, this.state = {}, this.tUU = {
          dx: 0,
          dy: 0,
          UaU: 0,
          uaU: 0,
          FaU: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? dU(this) : document.addEventListener("DOMContentLoaded", (UU => {
          dU(this)
        }), {
          once: !0
        })
      }
      bind(UU) {
        for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
        FU.forEach((uU => {
          var FU = this._keyBindmap[uU] || [];
          FU.includes(UU) || (FU.push(UU), this._keyBindmap[uU] = FU)
        })), this.state[UU] = !!this.state[UU], this.pressCount[UU] = this.pressCount[UU] || 0, this.releaseCount[UU] = this.releaseCount[UU] || 0
      }
      unbind(UU) {
        for (var uU in this._keyBindmap) {
          var FU = this._keyBindmap[uU],
            tU = FU.indexOf(UU);
          tU > -1 && FU.splice(tU, 1)
        }
      }
      getBindings() {
        var UU = {};
        for (var uU in this._keyBindmap) {
          this._keyBindmap[uU].forEach((FU => {
            UU[FU] = UU[FU] || [], UU[FU].push(uU)
          }))
        }
        return UU
      }
      Bo() {
        NU(this.tUU), NU(this.pressCount), NU(this.releaseCount)
      }
    }

    function NU(UU) {
      for (var uU in UU) UU[uU] = 0
    }

    function dU(UU) {
      window.addEventListener("keydown", eU.bind(null, UU, !0), !1), window.addEventListener("keyup", eU.bind(null, UU, !1), !1);
      var uU = {
        passive: !0
      };
      UU.element.addEventListener("touchstart", KU.bind(void 0, UU), {
        passive: !1
      }), UU.element.addEventListener("touchend", LU.bind(void 0, UU), uU), UU.element.addEventListener("mousedown", bU.bind(null, UU, !0), uU), window.document.addEventListener("mouseup", bU.bind(null, UU, !1), uU), UU.element.addEventListener("touchmove", qU.bind(null, UU), uU), UU.element.addEventListener("mousemove", qU.bind(null, UU), uU), window.PointerEvent, UU.element.addEventListener("wheel", CU.bind(null, UU), uU), UU.element.addEventListener("contextmenu", vU.bind(null, UU), !1), window.addEventListener("blur", GU.bind(null, UU), !1)
    }
    var AU = 0,
      oU = 0,
      WU = null;

    function KU(UU, uU) {
      uU.preventDefault(), xU(uU)
    }

    function xU(UU) {
      let uU = !1;
      for (let FU = 0; FU < UU.touches.length; ++FU)
        if (UU.touches[FU].identifier === WU) {
          uU = !0;
          break
        } if (!uU) {
        const uU = UU.changedTouches[0];
        AU = uU.clientX, oU = uU.clientY, WU = uU.identifier
      }
    }

    function LU(UU, uU) {
      for (var FU = uU.changedTouches, tU = 0; tU < FU.length; ++tU) FU[tU].identifier === WU && (WU = null)
    }

    function eU(UU, uU, FU) {
      if (!UU.ignoreEvent(FU)) try {
        PU(UU, FU), uU && FU.isTrusted && !FU.repeat && UU._keyStates[FU.code] && hU(UU, FU.code)
      } finally {
        EU(FU.code, uU, UU, FU)
      }
    }

    function bU(UU, uU, FU) {
      if (!UU.ignoreEvent(FU)) try {
        PU(UU, FU)
      } finally {
        ! function(UU, uU, FU) {
          if ("pointerId" in FU)
            if (uU) {
              if (null !== UU._touches.currID) return;
              UU._touches.currID = FU.pointerId
            } else {
              if (UU._touches.currID !== FU.pointerId) return;
              UU._touches.currID = null
            } var tU = "button" in FU ? FU.button + 1 : 1;
          EU("Mouse" + tU, uU, UU, FU)
        }(UU, uU, FU)
      }
    }

    function qU(UU, uU) {
      var FU = uU.movementX || uU.mozMovementX || 0,
        tU = uU.movementY || uU.mozMovementY || 0;
      if (uU.touches && 0 === (FU | tU)) {
        var aU = function(UU) {
          xU(UU);
          for (let uU = 0; uU < UU.changedTouches.length; ++uU)
            if (UU.changedTouches[uU].identifier == WU) {
              const FU = UU.changedTouches[uU],
                tU = [FU.clientX - AU, FU.clientY - oU];
              return AU = FU.clientX, oU = FU.clientY, tU
            } return console.error(`Did not find touch id ${WU}`), [0, 0]
        }(uU);
        FU = aU[0], tU = aU[1]
      }
      UU.tUU.dx += FU, UU.tUU.dy += tU
    }

    function CU(UU, uU) {
      PU(UU, uU);
      var FU = 1;
      switch (uU.deltaMode) {
        case 0:
          FU = 1;
          break;
        case 1:
          FU = 12;
          break;
        case 2:
          FU = UU.element.clientHeight || window.innerHeight
      }
      UU.tUU.UaU += (uU.deltaX || 0) * FU, UU.tUU.uaU += (uU.deltaY || 0) * FU, UU.tUU.FaU += (uU.deltaZ || 0) * FU
    }

    function vU(UU, uU) {
      if (!UU.FUU) return uU.preventDefault(), !1
    }
    var iU = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function sU(UU, uU) {
      return !!UU[iU[uU]] || ("AltRight" === uU || "ControlLeft" === uU) && "function" === typeof UU.getModifierState && !0 === UU.getModifierState("AltGraph")
    }

    function GU(UU, uU) {
      for (var FU in UU._modifiersHeldThroughBlur = {}, iU) UU._keyStates[FU] && (UU._modifiersHeldThroughBlur[FU] = !0);
      uU && uU.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (UU) {
          return !0
        }
      }() && (clearTimeout(UU._blurRelease), UU._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var uU in UU._modifiersHeldThroughBlur = {}, UU._keyStates) UU._keyStates[uU] && !/^Mouse\d/.test(uU) && hU(UU, uU)
      }), 0))
    }

    function PU(UU, uU) {
      var FU = UU._modifiersHeldThroughBlur;
      if (FU && uU.isTrusted && document.hasFocus())
        for (var tU in FU) delete FU[tU], UU._keyStates[tU] && tU !== uU.code && (sU(uU, tU) || hU(UU, tU))
    }

    function hU(UU, uU) {
      const FU = {
          code: uU,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        tU = aU;
      aU = FU;
      try {
        EU(uU, !1, UU, FU)
      } finally {
        aU = tU
      }
    }

    function EU(UU, uU, FU, tU) {
      var aU = FU._keyBindmap[UU];
      aU && (yU(FU._keyStates[UU], uU) && (FU._keyStates[UU] = uU, aU.forEach((UU => {
        (!FU.filterEvents || FU.filterEvents(tU, UU)) && function(UU, uU, FU, tU) {
          var aU = uU ? FU.pressCount : FU.releaseCount;
          aU[UU] = (aU[UU] || 0) + 1;
          var gU = FU._bindPressCount[UU] || 0;
          (gU += uU ? 1 : -1) < 0 && (gU = 0);
          FU._bindPressCount[UU] = gU;
          var pU = FU.state[UU];
          if (yU(pU, gU)) {
            FU.state[UU] = gU > 0;
            var nU = uU ? FU.down : FU.up;
            FU.disabled || nU.emit(UU, tU)
          }
        }(UU, uU, FU, tU)
      }))), "button" in tU || (FU.uUU && !tU.defaultPrevented && tU.preventDefault(), FU.stopPropagation && tU.stopPropagation()))
    }

    function yU(UU, uU) {
      return UU ? !uU : uU
    }
  },
  40011: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => LU,
      d: () => eU
    });
    var tU = FU(55),
      aU = FU(1789),
      gU = FU(2453),
      pU = FU(40004),
      nU = FU(721),
      NU = FU(1331),
      dU = FU.n(NU),
      AU = FU(1548);
    const oU = [WU()];

    function WU() {
      return {
        source: null,
        direction: null,
        P_: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function KU(UU) {
      return oU.find((uU => null !== uU.source && uU.source === UU))
    }

    function xU(UU) {
      clearTimeout(UU.timeout), UU.source = null, UU.direction = null, UU.writtenAngle = null, UU.P_ && (UU.P_.style.rotate = "")
    }
    const LU = (0, tU.memo)((function() {
      const [, UU] = (0, tU.useReducer)((UU => UU + 1), 0);
      return (0, aU.d)("damagedByOtherPlayer", (uU => {
        let {
          wu: FU,
          direction: tU
        } = uU;
        const aU = FU || "nonDirectional",
          gU = function(UU) {
            var uU;
            const FU = null !== (uU = KU(UU)) && void 0 !== uU ? uU : oU.find((UU => null === UU.source));
            if (FU) return FU;
            const tU = {
              source: null,
              direction: null,
              P_: null,
              timeout: void 0,
              writtenAngle: null
            };
            return oU.push(tU), tU
          }(aU);
        clearTimeout(gU.timeout), gU.source = aU, gU.direction = tU, gU.timeout = setTimeout((() => {
          xU(gU), UU()
        }), 800), UU()
      })), (0, gU.c)("kill", (uU => {
        let {
          killer: FU,
          victim: tU
        } = uU;
        const aU = FU.local && KU(tU.id);
        aU && (xU(aU), UU())
      })), (0, tU.useEffect)((() => {
        const UU = (0, pU.d)("turnDamageIndicators", eU);
        return () => {
          UU(), oU.forEach(xU)
        }
      }), []), (0, AU.jsx)("div", {
        className: "DirectionalDamage",
        children: oU.map(((UU, uU) => (0, AU.jsx)("div", {
          ref: uU => {
            UU.P_ = uU
          },
          className: dU()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, nU.Q)(UU.direction),
            DamageIndicatorIdle: null === UU.source
          })
        }, uU)))
      })
    }));

    function eU(UU) {
      for (const uU of oU) {
        if (null === uU.source || (0, nU.Q)(uU.direction)) continue;
        const FU = uU.direction - UU;
        FU !== uU.writtenAngle && (uU.writtenAngle = FU, uU.P_.style.rotate = `${FU}rad`)
      }
    }
  },
  40018: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => yU,
      f: () => hU
    });
    var tU = FU(55),
      aU = FU(22),
      gU = FU(40004),
      pU = FU(40027),
      nU = FU(39706),
      NU = FU(39837),
      dU = FU(2400),
      AU = FU(2453),
      oU = FU(1548);
    const WU = 20 * Math.PI / 180,
      KU = new Map,
      xU = 25 * Math.PI / 180,
      LU = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        P_: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let eU = null,
      bU = null,
      qU = [];
    const CU = 2;

    function vU(UU) {
      const uU = "combat" === UU.kind || "explosion" === UU.kind,
        FU = null !== bU && null !== UU.writtenAngle && function(UU, uU, FU, tU) {
          const aU = uU.width / 3.8,
            gU = (tU ? .7 : .35) * aU + 1,
            pU = (tU ? .175 : .1) * aU + 1,
            nU = uU.width / 2 - pU,
            NU = Math.sin(UU),
            dU = Math.cos(UU),
            AU = uU.left + uU.width / 2 + NU * nU,
            oU = uU.top + uU.height / 2 - dU * nU,
            WU = Math.abs(dU) * gU + Math.abs(NU) * pU,
            KU = Math.abs(NU) * gU + Math.abs(dU) * pU;
          return FU.some((UU => AU + WU > UU.left - CU && AU - WU < UU.right + CU && oU + KU > UU.top - CU && oU - KU < UU.bottom + CU))
        }(UU.writtenAngle, bU, qU, uU);
      FU !== UU.away && UU.P_ && (UU.away = FU, UU.P_.classList.toggle("SoundCueAway", FU))
    }
    let iU = 0;

    function sU(UU) {
      var uU;
      clearTimeout(UU.timeout), null === (uU = UU.fade) || void 0 === uU || uU.cancel(), UU.fade = null, UU.kind = null, UU.writtenAngle = null, UU.away = !1, UU.P_ && (UU.P_.className = "SoundCue SoundCueIdle", UU.P_.style.rotate = "")
    }

    function GU(UU, uU) {
      var FU, tU, aU;
      const gU = performance.now();
      if (Math.abs((0, pU.u)(iU, uU)) < WU || gU - (null !== (FU = KU.get(UU)) && void 0 !== FU ? FU : -1 / 0) < 250) return;
      KU.set(UU, gU), null === (tU = eU) || void 0 === tU || tU();
      const nU = function(UU, uU) {
          const FU = LU.find((FU => FU.kind === UU && Math.abs((0, pU.u)(FU.direction, uU)) < xU));
          if (FU) return FU;
          return LU.find((UU => null === UU.kind)) || LU.reduce(((UU, uU) => uU.shownAt < UU.shownAt ? uU : UU))
        }(UU, uU),
        NU = nU.P_;
      NU && (clearTimeout(nU.timeout), null === (aU = nU.fade) || void 0 === aU || aU.cancel(), nU.kind = UU, nU.direction = uU, nU.shownAt = gU, NU.className = `SoundCue SoundCue-${UU}`, nU.away = !1, PU(nU, iU), vU(nU), nU.fade = NU.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), nU.timeout = setTimeout((() => {
        sU(nU)
      }), 1200))
    }

    function PU(UU, uU) {
      const FU = UU.direction - uU;
      FU !== UU.writtenAngle && UU.P_ && (UU.writtenAngle = FU, UU.P_.style.rotate = `${FU}rad`, vU(UU))
    }

    function hU(UU) {
      iU = UU;
      for (const uU of LU) null !== uU.kind && PU(uU, UU)
    }
    const EU = (0, tU.memo)((function() {
        const UU = (0, tU.useRef)(null);
        return (0, tU.useEffect)((() => {
          const uU = UU.current,
            FU = () => {
              const {
                anywhere: UU,
                boxes: FU
              } = (0, NU.c)();
              uU.classList.toggle("SoundDirectionsHidden", UU), bU = uU.getBoundingClientRect(), qU = FU;
              for (const uU of LU) vU(uU)
            };
          let tU = 0;
          const aU = () => {
            cancelAnimationFrame(tU), tU = requestAnimationFrame((() => {
              tU = requestAnimationFrame(FU)
            }))
          };
          FU(), eU = FU, window.addEventListener("resize", aU);
          const gU = (0, NU.e)(FU),
            pU = new ResizeObserver(FU);
          return pU.observe(uU), () => {
            pU.disconnect(), gU(), window.removeEventListener("resize", aU), cancelAnimationFrame(tU), eU = null, bU = null, qU = []
          }
        }), []), (0, tU.useEffect)((() => {
          const UU = (0, gU.d)("turnSoundCues", hU),
            uU = (0, nU.e)(GU);
          return () => {
            uU(), UU(), LU.forEach(sU), KU.clear()
          }
        }), []), (0, oU.jsx)("div", {
          ref: UU,
          className: "SoundDirections",
          children: LU.map(((UU, uU) => (0, oU.jsx)("div", {
            ref: uU => {
              UU.P_ = uU
            },
            className: "SoundCue SoundCueIdle"
          }, uU)))
        })
      })),
      yU = (0, tU.memo)((function() {
        const {
          clientEscMenuOptions: UU
        } = (0, aU.m)(["clientEscMenuOptions"]);
        return UU.showSoundDirections ? (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)(EU, {}), (0, oU.jsx)(cU, {})]
        }) : null
      })),
      cU = (0, tU.memo)((function() {
        const [UU, uU] = (0, tU.useState)((() => {
          var UU;
          return null === (UU = dU.gameBridge.latest("localPlayerAlive")) || void 0 === UU || UU
        }));
        return (0, AU.c)("localPlayerAliveSet", uU), (0, NU.d)(!UU), null
      }))
  },
  39837: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU,
      d: () => nU,
      e: () => dU
    });
    var tU = FU(55);
    const aU = new Set,
      gU = new Set;

    function pU() {
      for (const UU of gU) UU()
    }

    function nU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, tU.useEffect)((() => UU ? function() {
        const UU = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return aU.add(UU), pU(), () => {
          aU.delete(UU) && pU()
        }
      }(uU) : void 0), [UU, uU]), (0, tU.useEffect)((() => {
        UU && pU()
      }), [UU, FU])
    }

    function NU() {
      const UU = [];
      for (const {
          element: FU
        }
        of aU) {
        var uU;
        if (null === FU) return {
          anywhere: !0,
          boxes: []
        };
        const tU = null === (uU = FU.current) || void 0 === uU ? void 0 : uU.getBoundingClientRect();
        tU && tU.width > 0 && UU.push(tU)
      }
      return {
        anywhere: !1,
        boxes: UU
      }
    }

    function dU(UU) {
      return gU.add(UU), () => {
        gU.delete(UU)
      }
    }
  },
  39814: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      e: () => gU
    });
    let tU = !1;

    function aU() {
      return tU
    }

    function gU(UU) {
      return tU !== UU && (tU = UU, !0)
    }
  },
  44474: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      startPadGameplay: () => iU
    });
    FU(44341);
    var tU = FU(44344),
      aU = FU(2944),
      gU = FU(22),
      pU = FU(42422),
      nU = FU(2823),
      NU = FU(42453),
      dU = FU(25),
      AU = FU(2841),
      oU = FU(41749),
      WU = FU(10843),
      KU = FU(44350);
    const xU = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var LU = FU(44369),
      eU = FU(10828),
      bU = FU(42462);
    const qU = UU => UU.padSneakToggled || !!gU.d.get("clientEscMenuOptions").crouchIsToggle && UU.crouchToggled,
      CU = () => {
        const UU = (() => {
          const UU = (0, WU.d)();
          let uU = xU;
          const FU = new KU.b;
          let tU = !1,
            aU = 0;
          const gU = () => {
            const FU = performance.now(),
              gU = 0 === aU ? 0 : FU - aU;
            if (aU = FU, !tU) return UU.discardPending(), null;
            const pU = (0, KU.j)(uU, gU),
              nU = UU.drainLookDelta(),
              NU = (0, oU.i)();
            return {
              uH: (pU.uH + nU.uH) * NU,
              nH: (pU.nH + nU.nH) * NU
            }
          };
          return {
            update: (UU, aU, pU, nU) => {
              UU.camera.BUU !== gU && (UU.camera.BUU = gU), tU = !0, uU = (0, KU.n)(FU, aU, pU, nU, performance.now())
            },
            release: () => {
              tU = !1, uU = xU, FU.reset()
            },
            uninstall: UU => {
              UU.camera.BUU === gU && (UU.camera.BUU = null)
            }
          }
        })();
        return {
          update: (uU, FU, tU) => {
            UU.update((0, AU.i)(), uU, FU, tU)
          },
          release: UU.release,
          uninstall: () => {
            const uU = (0, AU.i)();
            uU && UU.uninstall(uU)
          }
        }
      };
    var vU = FU(44361);
    FU(41008), FU(10730);
    FU(10754).d;
    const iU = () => {
      const UU = (0, vU.d)((() => {
          const UU = {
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
            bodies: () => (0, pU.b)(),
            look: CU(),
            move: (uU, FU) => {
              const tU = (0, AU.i)(),
                aU = tU.Gy.laU();
              if (UU.x = uU.x, UU.y = uU.y, UU.magnitude = uU.magnitude, UU.headingOffset = uU.headingOffset, UU.jumpHeld = uU.jumpHeld, uU.jumpPressed && (UU.jumpPressedSinceTick = !0), UU.running = uU.running, UU.sprintHeld = uU.sprintHeld, FU) {
                const uU = (0, LU.e)({
                  ...FU,
                  descending: tU.Gy.mtU(tU.pY).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!tU.xG.canCrouch,
                  toggled: qU(aU)
                });
                UU.crouchHeld = uU.crouchHeld, aU.padSneakToggled = uU.toggled, aU.crouchToggled = !1, (0, eU.i)(uU.toggled)
              }
              aU.gamepad = UU
            },
            stopMoving: () => {
              var uU;
              Object.assign(UU, {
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
              const FU = null === (uU = (0, AU.i)()) || void 0 === uU ? void 0 : uU.Gy.laU();
              (null === FU || void 0 === FU ? void 0 : FU.gamepad) === UU && (FU.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: UU => {
              const uU = (0, AU.i)(),
                FU = null === uU || void 0 === uU ? void 0 : uU.Gy.laU();
              "touch" === UU ? ((0, eU.i)(!1), null !== FU && void 0 !== FU && FU.padSneakToggled && (FU.padSneakToggled = !1, FU.isTouchscreen && !FU.gamepad && uU.Gy.LaU(uU.pY).setCrouching(!!uU.xG.canCrouch && FU.touchCrouch))) : "gamepad" === UU && FU && (0, eU.i)(qU(FU))
            },
            hasPlayer: () => {
              var UU;
              return !(null === (UU = (0, AU.i)()) || void 0 === UU || !UU.pY)
            },
            isPlayerDead: () => {
              var UU;
              const uU = (0, AU.i)();
              return !1 === (null === (UU = uU.Gy.raU(uU.pY)) || void 0 === UU ? void 0 : UU.isAlive)
            },
            isReplayMode: () => {
              var UU, uU;
              return !(null === (UU = (0, AU.e)()) || void 0 === UU || null === (uU = UU.client) || void 0 === uU || !uU.isReplayMode())
            },
            isFreeCameraOn: () => {
              var UU, uU, FU;
              return !(null === (UU = (0, AU.e)()) || void 0 === UU || null === (uU = UU.client) || void 0 === uU || null === (FU = uU.freeCameraController) || void 0 === FU || !FU.isEnabled())
            },
            targetsBlock: () => !!(0, AU.i)().qtU,
            selectedSlotEmpty: () => {
              var UU;
              const uU = (0, AU.i)();
              return !(null !== (UU = uU.Gy.baU(uU.pY)) && void 0 !== UU && UU.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const UU = (0, AU.i)().xG;
              return !!UU.creative && !!UU.canPickBlocks
            },
            zoomAllowed: () => !!(0, AU.i)().xG.canUseZoomKey,
            scrollHotbar: UU => {
              dU.h.ao("ScrollInventorySlot", UU)
            },
            hasFullInventory: () => (0, NU.c)((0, AU.i)()),
            hasLobbyTab: () => (0, bU.d)((0, AU.i)().xG),
            contextActionInputs: () => {
              var UU, uU, FU, tU;
              const aU = (0, AU.i)();
              return {
                holdingGun: !(null === (UU = aU.Gy.IaU(aU.pY)) || void 0 === UU || null === (uU = UU.Fy) || void 0 === uU || !uU.isGun()),
                customButtons: null !== (FU = aU.xG.customButtons) && void 0 !== FU ? FU : null,
                touchscreenActionButton: null !== (tU = aU.xG.touchscreenActionButton) && void 0 !== tU ? tU : null
              }
            },
            pressTouchButton: UU => {
              (0, nU.sendColyMessage)(aU.dk, UU)
            }
          }
        })()),
        uU = (0, tU.b)(),
        FU = null,
        gU = null;
      return () => {
        UU(), uU(), null === FU || void 0 === FU || FU(), null === gU || void 0 === gU || gU()
      }
    }
  },
  40027: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      g: () => KU,
      j: () => WU,
      k: () => pU,
      l: () => LU,
      o: () => oU,
      q: () => NU,
      r: () => eU,
      t: () => dU,
      u: () => nU,
      x: () => AU
    });
    const tU = Math.PI / 2 - .001,
      aU = 2 * Math.PI,
      gU = 1e-9;

    function pU(UU, uU) {
      uU.heading = UU.heading, uU.pitch = UU.pitch
    }

    function nU(UU, uU) {
      const FU = uU - UU;
      return FU - aU * Math.floor((FU + Math.PI) / aU)
    }

    function NU(UU, uU, FU) {
      return UU + nU(UU, uU) * FU
    }

    function dU(UU) {
      if (!Number.isFinite(UU)) return UU;
      const uU = UU - aU * Math.floor(UU / aU);
      return uU < aU ? uU : 0
    }

    function AU(UU, uU) {
      return UU + nU(UU, uU)
    }

    function oU(UU) {
      return UU < .5 ? 4 * UU * UU * UU : 1 - (-2 * UU + 2) ** 3 / 2
    }

    function WU(UU) {
      return Math.max(-tU, Math.min(tU, UU))
    }

    function KU(UU, uU, FU) {
      const tU = Math.cos(uU);
      return FU[0] = tU * Math.sin(UU), FU[1] = -Math.sin(uU), FU[2] = tU * Math.cos(UU), FU
    }

    function xU(UU, uU, FU, tU) {
      const aU = Math.sqrt(UU * UU + FU * FU);
      return aU < gU && Math.abs(uU) < gU || (aU >= gU && (tU.heading = Math.atan2(UU, FU)), tU.pitch = WU(Math.atan2(-uU, aU) + 0)), tU
    }

    function LU(UU, uU) {
      return xU(UU[0], UU[1], UU[2], uU)
    }

    function eU(UU, uU, FU) {
      return xU(uU[0] - UU[0], uU[1] - UU[1], uU[2] - UU[2], FU)
    }
  },
  39807: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU
    });
    var tU = FU(371),
      aU = FU(22),
      gU = FU(39814),
      pU = FU(1999),
      nU = FU(2371);

    function NU(UU, uU) {
      var FU, NU, dU;
      if (!aU.d.get("isKeydownEnabled") || UU.repeat) return;
      const AU = UU.code;
      "Escape" === UU.key ? (0, pU.f)(UU) : null !== (FU = nU.s.OpenSettings) && void 0 !== FU && FU.includes(AU) ? (0, pU.J)(UU, tU.q.SETTINGS) : null !== (NU = nU.s.OpenCharacterCustomization) && void 0 !== NU && NU.includes(AU) ? (0, gU.b)() || (0, pU.J)(UU, tU.q.CUSTOMISATION, uU()) : null !== (dU = nU.s.ShowDebugOverlay) && void 0 !== dU && dU.includes(AU) && aU.d.set({
        showDebugOverlay: !aU.d.get("showDebugOverlay")
      })
    }
  },
  40131: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => KU,
      d: () => WU,
      f: () => AU,
      i: () => oU
    });
    const tU = "Plugin|SeasonPass|RewardsCredited",
      aU = 40;
    var gU = FU(11301),
      pU = FU(40134),
      nU = FU(4036),
      NU = FU(25);
    let dU = null;

    function AU(UU) {
      dU = UU
    }

    function oU() {
      const UU = dU;
      return dU = null, UU
    }

    function WU(UU) {
      return "refetchCode" === UU || "devDownloadJson" === UU || UU.startsWith("Plugin")
    }

    function KU(UU, uU) {
      if ("refetchCode" !== UU)
        if ("Plugin|WorldBuilder|WorldLinked" !== UU)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
            if (UU !== pU.g)
              if (UU !== tU)
                if (UU !== gU.k) Promise.all([FU.e(130), FU.e(131), FU.e(127), FU.e(128), FU.e(273)]).then((() => FU(56586))).then((FU => {
                  let {
                    runClientGameMessage: tU
                  } = FU;
                  tU(UU, uU)
                })).catch((uU => {
                  console.error(`Game message ${UU} failed`, uU)
                }));
                else {
                  const tU = (0, gU.c)(uU);
                  if (null === tU) return;
                  Promise.all([FU.e(222), FU.e(221)]).then((() => FU(11268))).then((UU => {
                    let {
                      openRankBenefitPopup: uU
                    } = UU;
                    uU(tU)
                  })).catch((uU => {
                    console.error(`Game message ${UU} failed`, uU)
                  }))
                }
      else {
        const tU = function(UU) {
          if (!Array.isArray(UU)) return null;
          const uU = UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.amount))).slice(0, aU).map((UU => {
            let {
              name: uU,
              amount: FU
            } = UU;
            return {
              name: uU,
              amount: FU
            }
          }));
          return uU.length > 0 ? uU : null
        }(uU);
        if (null === tU) return;
        FU.e(655).then((() => FU(56577))).then((UU => {
          let {
            openSeasonPassRewardsCreditedPopup: uU
          } = UU;
          uU(tU)
        })).catch((uU => {
          console.error(`Game message ${UU} failed`, uU)
        }))
      } else(0, nU.d)() && Promise.all([FU.e(277), FU.e(337), FU.e(250)]).then((() => FU(44698))).then((UU => {
        let {
          achievementClientState: FU
        } = UU;
        FU.applyServerMessage(uU)
      })).catch((UU => {
        console.error("Achievements message failed", UU)
      }));
      else NU.h.ao("showPetUi", uU);
      else NU.h.ao("WorldLinkedSchematic", uU);
      else NU.h.ao("refetchCode")
    }
  },
  40134: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      g: () => tU,
      h: () => nU
    });
    const tU = "Plugin|Achievements",
      aU = 8,
      gU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function pU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function nU(UU) {
      return pU(UU) && gU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11301: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU,
      g: () => pU,
      k: () => tU
    });
    const tU = "Plugin|RankBenefits|Popup",
      aU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      gU = 32,
      pU = 4e3,
      nU = 200;

    function NU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        benefit: uU,
        titleKey: FU,
        textKey: tU,
        params: pU,
        lapsed: NU,
        textKeyNoPurchase: dU,
        details: AU,
        noteKey: oU,
        onlyWhereSold: WU,
        limitLine: KU
      } = UU;
      if (xU = uU, !aU.includes(xU) || "string" !== typeof FU || "string" !== typeof tU || "boolean" !== typeof NU) return null;
      var xU;
      const LU = {};
      if ("object" === typeof pU && null !== pU)
        for (const [aU, gU] of Object.entries(pU)) "string" !== typeof gU && "number" !== typeof gU || (LU[aU] = gU);
      const eU = Array.isArray(AU) ? AU.filter((UU => "string" === typeof UU)).slice(0, gU) : [];
      return {
        benefit: uU,
        titleKey: FU,
        textKey: tU,
        params: LU,
        lapsed: NU,
        ..."string" === typeof dU ? {
          textKeyNoPurchase: dU
        } : {},
        ...eU.length > 0 ? {
          details: eU
        } : {},
        ..."string" === typeof oU ? {
          noteKey: oU
        } : {},
        ...!0 === WU ? {
          onlyWhereSold: WU
        } : {},
        ..."string" === typeof KU && "" !== KU ? {
          limitLine: KU.slice(0, nU)
        } : {}
      }
    }
  },
  42361: (UU, uU, FU) => {
    function tU(UU, uU, FU, tU, aU) {
      var gU = {};
      return Object.keys(tU).forEach((function(UU) {
        gU[UU] = tU[UU]
      })), gU.enumerable = !!gU.enumerable, gU.configurable = !!gU.configurable, ("value" in gU || gU.initializer) && (gU.writable = !0), gU = FU.slice().reverse().reduce((function(FU, tU) {
        return tU(UU, uU, FU) || FU
      }), gU), aU && void 0 !== gU.initializer && (gU.value = gU.initializer ? gU.initializer.call(aU) : void 0, gU.initializer = void 0), void 0 === gU.initializer && (Object.defineProperty(UU, uU, gU), gU = null), gU
    }
    FU.d(uU, {
      b: () => tU
    })
  },
  42353: (UU, uU, FU) => {
    function tU(UU, uU, FU, tU) {
      FU && Object.defineProperty(UU, uU, {
        enumerable: FU.enumerable,
        configurable: FU.configurable,
        writable: FU.writable,
        value: FU.initializer ? FU.initializer.call(tU) : void 0
      })
    }
    FU.d(uU, {
      d: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);