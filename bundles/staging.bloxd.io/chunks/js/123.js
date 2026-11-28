export const id = 123;
export const ids = [123];
export const modules = {
  40699: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      g: () => nJ
    });
    var eJ = cJ(2869);
    let sJ = null;

    function nJ(JJ) {
      return null !== sJ && JJ === sJ
    }

    function WJ() {
      this.YB = !1, this.stopPropagation = !1, this.uB = !1, this.disabled = !1
    }
    class PJ {
      constructor(JJ, ZJ) {
        this.version = "0.7.0";
        var cJ = Object.assign({}, new WJ, ZJ || {});
        this.element = JJ || document, this.YB = !!cJ.YB, this.stopPropagation = !!cJ.stopPropagation, this.uB = !!cJ.uB, this.disabled = !!cJ.disabled, this.filterEvents = (JJ, ZJ) => !0, this.ignoreEvent = JJ => !1, this.down = new eJ.EventEmitter, this.up = new eJ.EventEmitter, this.state = {}, this.lB = {
          dx: 0,
          dy: 0,
          lZJ: 0,
          NZJ: 0,
          yZJ: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? FJ(this) : document.addEventListener("DOMContentLoaded", (JJ => {
          FJ(this)
        }), {
          once: !0
        })
      }
      bind(JJ) {
        for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
        cJ.forEach((ZJ => {
          var cJ = this._keyBindmap[ZJ] || [];
          cJ.includes(JJ) || (cJ.push(JJ), this._keyBindmap[ZJ] = cJ)
        })), this.state[JJ] = !!this.state[JJ], this.pressCount[JJ] = this.pressCount[JJ] || 0, this.releaseCount[JJ] = this.releaseCount[JJ] || 0
      }
      unbind(JJ) {
        for (var ZJ in this._keyBindmap) {
          var cJ = this._keyBindmap[ZJ],
            eJ = cJ.indexOf(JJ);
          eJ > -1 && cJ.splice(eJ, 1)
        }
      }
      getBindings() {
        var JJ = {};
        for (var ZJ in this._keyBindmap) {
          this._keyBindmap[ZJ].forEach((cJ => {
            JJ[cJ] = JJ[cJ] || [], JJ[cJ].push(ZJ)
          }))
        }
        return JJ
      }
      rh() {
        xJ(this.lB), xJ(this.pressCount), xJ(this.releaseCount)
      }
    }

    function xJ(JJ) {
      for (var ZJ in JJ) JJ[ZJ] = 0
    }

    function FJ(JJ) {
      window.addEventListener("keydown", gJ.bind(null, JJ, !0), !1), window.addEventListener("keyup", gJ.bind(null, JJ, !1), !1);
      var ZJ = {
        passive: !0
      };
      JJ.element.addEventListener("touchstart", RJ.bind(void 0, JJ), {
        passive: !1
      }), JJ.element.addEventListener("touchend", tJ.bind(void 0, JJ), ZJ), JJ.element.addEventListener("mousedown", pJ.bind(null, JJ, !0), ZJ), window.document.addEventListener("mouseup", pJ.bind(null, JJ, !1), ZJ), JJ.element.addEventListener("touchmove", qJ.bind(null, JJ), ZJ), JJ.element.addEventListener("mousemove", qJ.bind(null, JJ), ZJ), window.PointerEvent, JJ.element.addEventListener("wheel", jJ.bind(null, JJ), ZJ), JJ.element.addEventListener("contextmenu", IJ.bind(null, JJ), !1), window.addEventListener("blur", AJ.bind(null, JJ), !1)
    }
    var iJ = 0,
      hJ = 0,
      SJ = null;

    function RJ(JJ, ZJ) {
      ZJ.preventDefault(), CJ(ZJ)
    }

    function CJ(JJ) {
      let ZJ = !1;
      for (let cJ = 0; cJ < JJ.touches.length; ++cJ)
        if (JJ.touches[cJ].identifier === SJ) {
          ZJ = !0;
          break
        } if (!ZJ) {
        const ZJ = JJ.changedTouches[0];
        iJ = ZJ.clientX, hJ = ZJ.clientY, SJ = ZJ.identifier
      }
    }

    function tJ(JJ, ZJ) {
      for (var cJ = ZJ.changedTouches, eJ = 0; eJ < cJ.length; ++eJ) cJ[eJ].identifier === SJ && (SJ = null)
    }

    function gJ(JJ, ZJ, cJ) {
      if (!JJ.ignoreEvent(cJ)) try {
        bJ(JJ, cJ), ZJ && cJ.isTrusted && !cJ.repeat && JJ._keyStates[cJ.code] && EJ(JJ, cJ.code)
      } finally {
        HJ(cJ.code, ZJ, JJ, cJ)
      }
    }

    function pJ(JJ, ZJ, cJ) {
      if (!JJ.ignoreEvent(cJ)) try {
        bJ(JJ, cJ)
      } finally {
        ! function(JJ, ZJ, cJ) {
          if ("pointerId" in cJ)
            if (ZJ) {
              if (null !== JJ._touches.currID) return;
              JJ._touches.currID = cJ.pointerId
            } else {
              if (JJ._touches.currID !== cJ.pointerId) return;
              JJ._touches.currID = null
            } var eJ = "button" in cJ ? cJ.button + 1 : 1;
          HJ("Mouse" + eJ, ZJ, JJ, cJ)
        }(JJ, ZJ, cJ)
      }
    }

    function qJ(JJ, ZJ) {
      var cJ = ZJ.movementX || ZJ.mozMovementX || 0,
        eJ = ZJ.movementY || ZJ.mozMovementY || 0;
      if (ZJ.touches && 0 === (cJ | eJ)) {
        var sJ = function(JJ) {
          CJ(JJ);
          for (let ZJ = 0; ZJ < JJ.changedTouches.length; ++ZJ)
            if (JJ.changedTouches[ZJ].identifier == SJ) {
              const cJ = JJ.changedTouches[ZJ],
                eJ = [cJ.clientX - iJ, cJ.clientY - hJ];
              return iJ = cJ.clientX, hJ = cJ.clientY, eJ
            } return console.error(`Did not find touch id ${SJ}`), [0, 0]
        }(ZJ);
        cJ = sJ[0], eJ = sJ[1]
      }
      JJ.lB.dx += cJ, JJ.lB.dy += eJ
    }

    function jJ(JJ, ZJ) {
      bJ(JJ, ZJ);
      var cJ = 1;
      switch (ZJ.deltaMode) {
        case 0:
          cJ = 1;
          break;
        case 1:
          cJ = 12;
          break;
        case 2:
          cJ = JJ.element.clientHeight || window.innerHeight
      }
      JJ.lB.lZJ += (ZJ.deltaX || 0) * cJ, JJ.lB.NZJ += (ZJ.deltaY || 0) * cJ, JJ.lB.yZJ += (ZJ.deltaZ || 0) * cJ
    }

    function IJ(JJ, ZJ) {
      if (!JJ.uB) return ZJ.preventDefault(), !1
    }
    var wJ = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function LJ(JJ, ZJ) {
      return !!JJ[wJ[ZJ]] || ("AltRight" === ZJ || "ControlLeft" === ZJ) && "function" === typeof JJ.getModifierState && !0 === JJ.getModifierState("AltGraph")
    }

    function AJ(JJ, ZJ) {
      for (var cJ in JJ._modifiersHeldThroughBlur = {}, wJ) JJ._keyStates[cJ] && (JJ._modifiersHeldThroughBlur[cJ] = !0);
      ZJ && ZJ.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (JJ) {
          return !0
        }
      }() && (clearTimeout(JJ._blurRelease), JJ._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var ZJ in JJ._modifiersHeldThroughBlur = {}, JJ._keyStates) JJ._keyStates[ZJ] && !/^Mouse\d/.test(ZJ) && EJ(JJ, ZJ)
      }), 0))
    }

    function bJ(JJ, ZJ) {
      var cJ = JJ._modifiersHeldThroughBlur;
      if (cJ && ZJ.isTrusted && document.hasFocus())
        for (var eJ in cJ) delete cJ[eJ], JJ._keyStates[eJ] && eJ !== ZJ.code && (LJ(ZJ, eJ) || EJ(JJ, eJ))
    }

    function EJ(JJ, ZJ) {
      const cJ = {
          code: ZJ,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        eJ = sJ;
      sJ = cJ;
      try {
        HJ(ZJ, !1, JJ, cJ)
      } finally {
        sJ = eJ
      }
    }

    function HJ(JJ, ZJ, cJ, eJ) {
      var sJ = cJ._keyBindmap[JJ];
      sJ && (aJ(cJ._keyStates[JJ], ZJ) && (cJ._keyStates[JJ] = ZJ, sJ.forEach((JJ => {
        (!cJ.filterEvents || cJ.filterEvents(eJ, JJ)) && function(JJ, ZJ, cJ, eJ) {
          var sJ = ZJ ? cJ.pressCount : cJ.releaseCount;
          sJ[JJ] = (sJ[JJ] || 0) + 1;
          var nJ = cJ._bindPressCount[JJ] || 0;
          (nJ += ZJ ? 1 : -1) < 0 && (nJ = 0);
          cJ._bindPressCount[JJ] = nJ;
          var WJ = cJ.state[JJ];
          if (aJ(WJ, nJ)) {
            cJ.state[JJ] = nJ > 0;
            var PJ = ZJ ? cJ.down : cJ.up;
            cJ.disabled || PJ.emit(JJ, eJ)
          }
        }(JJ, ZJ, cJ, eJ)
      }))), "button" in eJ || (cJ.YB && !eJ.defaultPrevented && eJ.preventDefault(), cJ.stopPropagation && eJ.stopPropagation()))
    }

    function aJ(JJ, ZJ) {
      return JJ ? !ZJ : ZJ
    }
  },
  38213: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => tJ,
      e: () => gJ
    });
    var eJ = cJ(45),
      sJ = cJ(1532),
      nJ = cJ(2132),
      WJ = cJ(38207),
      PJ = cJ(640),
      xJ = cJ(1116),
      FJ = cJ.n(xJ),
      iJ = cJ(1317);
    const hJ = [SJ()];

    function SJ() {
      return {
        source: null,
        direction: null,
        qN: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function RJ(JJ) {
      return hJ.find((ZJ => null !== ZJ.source && ZJ.source === JJ))
    }

    function CJ(JJ) {
      clearTimeout(JJ.timeout), JJ.source = null, JJ.direction = null, JJ.writtenAngle = null, JJ.qN && (JJ.qN.style.rotate = "")
    }
    const tJ = (0, eJ.memo)((function() {
      const [, JJ] = (0, eJ.useReducer)((JJ => JJ + 1), 0);
      return (0, sJ.f)("damagedByOtherPlayer", (ZJ => {
        let {
          vs: cJ,
          direction: eJ
        } = ZJ;
        const sJ = cJ || "nonDirectional",
          nJ = function(JJ) {
            var ZJ;
            const cJ = null !== (ZJ = RJ(JJ)) && void 0 !== ZJ ? ZJ : hJ.find((JJ => null === JJ.source));
            if (cJ) return cJ;
            const eJ = {
              source: null,
              direction: null,
              qN: null,
              timeout: void 0,
              writtenAngle: null
            };
            return hJ.push(eJ), eJ
          }(sJ);
        clearTimeout(nJ.timeout), nJ.source = sJ, nJ.direction = eJ, nJ.timeout = setTimeout((() => {
          CJ(nJ), JJ()
        }), 800), JJ()
      })), (0, nJ.c)("kill", (ZJ => {
        let {
          killer: cJ,
          victim: eJ
        } = ZJ;
        const sJ = cJ.local && RJ(eJ.id);
        sJ && (CJ(sJ), JJ())
      })), (0, eJ.useEffect)((() => {
        const JJ = (0, WJ.g)("turnDamageIndicators", gJ);
        return () => {
          JJ(), hJ.forEach(CJ)
        }
      }), []), (0, iJ.jsx)("div", {
        className: "DirectionalDamage",
        children: hJ.map(((JJ, ZJ) => (0, iJ.jsx)("div", {
          ref: ZJ => {
            JJ.qN = ZJ
          },
          className: FJ()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, PJ.G)(JJ.direction),
            DamageIndicatorIdle: null === JJ.source
          })
        }, ZJ)))
      })
    }));

    function gJ(JJ) {
      for (const ZJ of hJ) {
        if (null === ZJ.source || (0, PJ.G)(ZJ.direction)) continue;
        const cJ = ZJ.direction - JJ;
        cJ !== ZJ.writtenAngle && (ZJ.writtenAngle = cJ, ZJ.qN.style.rotate = `${cJ}rad`)
      }
    }
  },
  38219: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => aJ,
      d: () => EJ
    });
    var eJ = cJ(45),
      sJ = cJ(16),
      nJ = cJ(38207),
      WJ = cJ(38226),
      PJ = cJ(37940),
      xJ = cJ(38082),
      FJ = cJ(2085),
      iJ = cJ(2132),
      hJ = cJ(1317);
    const SJ = 20 * Math.PI / 180,
      RJ = new Map,
      CJ = 25 * Math.PI / 180,
      tJ = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        qN: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let gJ = null,
      pJ = null,
      qJ = [];
    const jJ = 2;

    function IJ(JJ) {
      const ZJ = "combat" === JJ.kind || "explosion" === JJ.kind,
        cJ = null !== pJ && null !== JJ.writtenAngle && function(JJ, ZJ, cJ, eJ) {
          const sJ = ZJ.width / 3.8,
            nJ = (eJ ? .7 : .35) * sJ + 1,
            WJ = (eJ ? .175 : .1) * sJ + 1,
            PJ = ZJ.width / 2 - WJ,
            xJ = Math.sin(JJ),
            FJ = Math.cos(JJ),
            iJ = ZJ.left + ZJ.width / 2 + xJ * PJ,
            hJ = ZJ.top + ZJ.height / 2 - FJ * PJ,
            SJ = Math.abs(FJ) * nJ + Math.abs(xJ) * WJ,
            RJ = Math.abs(xJ) * nJ + Math.abs(FJ) * WJ;
          return cJ.some((JJ => iJ + SJ > JJ.left - jJ && iJ - SJ < JJ.right + jJ && hJ + RJ > JJ.top - jJ && hJ - RJ < JJ.bottom + jJ))
        }(JJ.writtenAngle, pJ, qJ, ZJ);
      cJ !== JJ.away && JJ.qN && (JJ.away = cJ, JJ.qN.classList.toggle("SoundCueAway", cJ))
    }
    let wJ = 0;

    function LJ(JJ) {
      var ZJ;
      clearTimeout(JJ.timeout), null === (ZJ = JJ.fade) || void 0 === ZJ || ZJ.cancel(), JJ.fade = null, JJ.kind = null, JJ.writtenAngle = null, JJ.away = !1, JJ.qN && (JJ.qN.className = "SoundCue SoundCueIdle", JJ.qN.style.rotate = "")
    }

    function AJ(JJ, ZJ) {
      var cJ, eJ, sJ;
      const nJ = performance.now();
      if (Math.abs((0, WJ.w)(wJ, ZJ)) < SJ || nJ - (null !== (cJ = RJ.get(JJ)) && void 0 !== cJ ? cJ : -1 / 0) < 250) return;
      RJ.set(JJ, nJ), null === (eJ = gJ) || void 0 === eJ || eJ();
      const PJ = function(JJ, ZJ) {
          const cJ = tJ.find((cJ => cJ.kind === JJ && Math.abs((0, WJ.w)(cJ.direction, ZJ)) < CJ));
          if (cJ) return cJ;
          return tJ.find((JJ => null === JJ.kind)) || tJ.reduce(((JJ, ZJ) => ZJ.shownAt < JJ.shownAt ? ZJ : JJ))
        }(JJ, ZJ),
        xJ = PJ.qN;
      xJ && (clearTimeout(PJ.timeout), null === (sJ = PJ.fade) || void 0 === sJ || sJ.cancel(), PJ.kind = JJ, PJ.direction = ZJ, PJ.shownAt = nJ, xJ.className = `SoundCue SoundCue-${JJ}`, PJ.away = !1, bJ(PJ, wJ), IJ(PJ), PJ.fade = xJ.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), PJ.timeout = setTimeout((() => {
        LJ(PJ)
      }), 1200))
    }

    function bJ(JJ, ZJ) {
      const cJ = JJ.direction - ZJ;
      cJ !== JJ.writtenAngle && JJ.qN && (JJ.writtenAngle = cJ, JJ.qN.style.rotate = `${cJ}rad`, IJ(JJ))
    }

    function EJ(JJ) {
      wJ = JJ;
      for (const ZJ of tJ) null !== ZJ.kind && bJ(ZJ, JJ)
    }
    const HJ = (0, eJ.memo)((function() {
        const JJ = (0, eJ.useRef)(null);
        return (0, eJ.useEffect)((() => {
          const ZJ = JJ.current,
            cJ = () => {
              const {
                anywhere: JJ,
                boxes: cJ
              } = (0, xJ.d)();
              ZJ.classList.toggle("SoundDirectionsHidden", JJ), pJ = ZJ.getBoundingClientRect(), qJ = cJ;
              for (const ZJ of tJ) IJ(ZJ)
            };
          let eJ = 0;
          const sJ = () => {
            cancelAnimationFrame(eJ), eJ = requestAnimationFrame((() => {
              eJ = requestAnimationFrame(cJ)
            }))
          };
          cJ(), gJ = cJ, window.addEventListener("resize", sJ);
          const nJ = (0, xJ.f)(cJ),
            WJ = new ResizeObserver(cJ);
          return WJ.observe(ZJ), () => {
            WJ.disconnect(), nJ(), window.removeEventListener("resize", sJ), cancelAnimationFrame(eJ), gJ = null, pJ = null, qJ = []
          }
        }), []), (0, eJ.useEffect)((() => {
          const JJ = (0, nJ.g)("turnSoundCues", EJ),
            ZJ = (0, PJ.d)(AJ);
          return () => {
            ZJ(), JJ(), tJ.forEach(LJ), RJ.clear()
          }
        }), []), (0, hJ.jsx)("div", {
          ref: JJ,
          className: "SoundDirections",
          children: tJ.map(((JJ, ZJ) => (0, hJ.jsx)("div", {
            ref: ZJ => {
              JJ.qN = ZJ
            },
            className: "SoundCue SoundCueIdle"
          }, ZJ)))
        })
      })),
      aJ = (0, eJ.memo)((function() {
        const {
          clientEscMenuOptions: JJ
        } = (0, sJ.n)(["clientEscMenuOptions"]);
        return JJ.showSoundDirections ? (0, hJ.jsxs)(hJ.Fragment, {
          children: [(0, hJ.jsx)(HJ, {}), (0, hJ.jsx)(vJ, {})]
        }) : null
      })),
      vJ = (0, eJ.memo)((function() {
        const [JJ, ZJ] = (0, eJ.useState)((() => {
          var JJ;
          return null === (JJ = FJ.gameBridge.latest("localPlayerAlive")) || void 0 === JJ || JJ
        }));
        return (0, iJ.c)("localPlayerAliveSet", ZJ), (0, xJ.e)(!JJ), null
      }))
  },
  38082: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => xJ,
      e: () => PJ,
      f: () => FJ
    });
    var eJ = cJ(45);
    const sJ = new Set,
      nJ = new Set;

    function WJ() {
      for (const JJ of nJ) JJ()
    }

    function PJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, eJ.useEffect)((() => JJ ? function() {
        const JJ = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sJ.add(JJ), WJ(), () => {
          sJ.delete(JJ) && WJ()
        }
      }(ZJ) : void 0), [JJ, ZJ]), (0, eJ.useEffect)((() => {
        JJ && WJ()
      }), [JJ, cJ])
    }

    function xJ() {
      const JJ = [];
      for (const {
          element: cJ
        }
        of sJ) {
        var ZJ;
        if (null === cJ) return {
          anywhere: !0,
          boxes: []
        };
        const eJ = null === (ZJ = cJ.current) || void 0 === ZJ ? void 0 : ZJ.getBoundingClientRect();
        eJ && eJ.width > 0 && JJ.push(eJ)
      }
      return {
        anywhere: !1,
        boxes: JJ
      }
    }

    function FJ(JJ) {
      return nJ.add(JJ), () => {
        nJ.delete(JJ)
      }
    }
  },
  38062: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      g: () => nJ
    });
    let eJ = !1;

    function sJ() {
      return eJ
    }

    function nJ(JJ) {
      return eJ !== JJ && (eJ = JJ, !0)
    }
  },
  42643: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      startPadGameplay: () => wJ
    });
    cJ(42523);
    var eJ = cJ(42527),
      sJ = cJ(2498),
      nJ = cJ(16),
      WJ = cJ(40651),
      PJ = cJ(2376),
      xJ = cJ(40686),
      FJ = cJ(18),
      iJ = cJ(2396),
      hJ = cJ(39924),
      SJ = cJ(10153),
      RJ = cJ(42536);
    const CJ = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var tJ = cJ(42552),
      gJ = cJ(10130),
      pJ = cJ(40690);
    const qJ = JJ => JJ.padSneakToggled || !!nJ.d.get("clientEscMenuOptions").crouchIsToggle && JJ.crouchToggled,
      jJ = () => {
        const JJ = (() => {
          const JJ = (0, SJ.e)();
          let ZJ = CJ;
          const cJ = new RJ.b;
          let eJ = !1,
            sJ = 0;
          const nJ = () => {
            const cJ = performance.now(),
              nJ = 0 === sJ ? 0 : cJ - sJ;
            if (sJ = cJ, !eJ) return JJ.discardPending(), null;
            const WJ = (0, RJ.l)(ZJ, nJ),
              PJ = JJ.drainLookDelta(),
              xJ = (0, hJ.i)();
            return {
              YG: (WJ.YG + PJ.YG) * xJ,
              lG: (WJ.lG + PJ.lG) * xJ
            }
          };
          return {
            update: (JJ, sJ, WJ, PJ) => {
              JJ.camera.pT !== nJ && (JJ.camera.pT = nJ), eJ = !0, ZJ = (0, RJ.m)(cJ, sJ, WJ, PJ, performance.now())
            },
            release: () => {
              eJ = !1, ZJ = CJ, cJ.reset()
            },
            uninstall: JJ => {
              JJ.camera.pT === nJ && (JJ.camera.pT = null)
            }
          }
        })();
        return {
          update: (ZJ, cJ, eJ) => {
            JJ.update((0, iJ.e)(), ZJ, cJ, eJ)
          },
          release: JJ.release,
          uninstall: () => {
            const ZJ = (0, iJ.e)();
            ZJ && JJ.uninstall(ZJ)
          }
        }
      };
    var IJ = cJ(42543);
    cJ(39189), cJ(10036);
    cJ(10054).c;
    const wJ = () => {
      const JJ = (0, IJ.b)((() => {
          const JJ = {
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
            bodies: () => (0, WJ.e)(),
            look: jJ(),
            move: (ZJ, cJ) => {
              const eJ = (0, iJ.e)(),
                sJ = eJ.aE.QcJ();
              if (JJ.x = ZJ.x, JJ.y = ZJ.y, JJ.magnitude = ZJ.magnitude, JJ.headingOffset = ZJ.headingOffset, JJ.jumpHeld = ZJ.jumpHeld, ZJ.jumpPressed && (JJ.jumpPressedSinceTick = !0), JJ.running = ZJ.running, JJ.sprintHeld = ZJ.sprintHeld, cJ) {
                const ZJ = (0, tJ.e)({
                  ...cJ,
                  descending: eJ.aE.YZJ(eJ.Yk).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!eJ.Iw.canCrouch,
                  toggled: qJ(sJ)
                });
                JJ.crouchHeld = ZJ.crouchHeld, sJ.padSneakToggled = ZJ.toggled, sJ.crouchToggled = !1, (0, gJ.d)(ZJ.toggled)
              }
              sJ.gamepad = JJ
            },
            stopMoving: () => {
              var ZJ;
              Object.assign(JJ, {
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
              const cJ = null === (ZJ = (0, iJ.e)()) || void 0 === ZJ ? void 0 : ZJ.aE.QcJ();
              (null === cJ || void 0 === cJ ? void 0 : cJ.gamepad) === JJ && (cJ.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: JJ => {
              const ZJ = (0, iJ.e)(),
                cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.aE.QcJ();
              "touch" === JJ ? ((0, gJ.d)(!1), null !== cJ && void 0 !== cJ && cJ.padSneakToggled && (cJ.padSneakToggled = !1, cJ.isTouchscreen && !cJ.gamepad && ZJ.aE.ecJ(ZJ.Yk).setCrouching(!!ZJ.Iw.canCrouch && cJ.touchCrouch))) : "gamepad" === JJ && cJ && (0, gJ.d)(qJ(cJ))
            },
            hasPlayer: () => {
              var JJ;
              return !(null === (JJ = (0, iJ.e)()) || void 0 === JJ || !JJ.Yk)
            },
            isPlayerDead: () => {
              var JJ;
              const ZJ = (0, iJ.e)();
              return !1 === (null === (JJ = ZJ.aE.AcJ(ZJ.Yk)) || void 0 === JJ ? void 0 : JJ.isAlive)
            },
            isReplayMode: () => {
              var JJ, ZJ;
              return !(null === (JJ = (0, iJ.c)()) || void 0 === JJ || null === (ZJ = JJ.client) || void 0 === ZJ || !ZJ.isReplayMode())
            },
            isFreeCameraOn: () => {
              var JJ, ZJ, cJ;
              return !(null === (JJ = (0, iJ.c)()) || void 0 === JJ || null === (ZJ = JJ.client) || void 0 === ZJ || null === (cJ = ZJ.freeCameraController) || void 0 === cJ || !cJ.isEnabled())
            },
            targetsBlock: () => !!(0, iJ.e)().PZJ,
            selectedSlotEmpty: () => {
              var JJ;
              const ZJ = (0, iJ.e)();
              return !(null !== (JJ = ZJ.aE.ncJ(ZJ.Yk)) && void 0 !== JJ && JJ.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const JJ = (0, iJ.e)().Iw;
              return !!JJ.creative && !!JJ.canPickBlocks
            },
            zoomAllowed: () => !!(0, iJ.e)().Iw.canUseZoomKey,
            scrollHotbar: JJ => {
              FJ.j.ph("ScrollInventorySlot", JJ)
            },
            hasFullInventory: () => (0, xJ.c)((0, iJ.e)()),
            hasLobbyTab: () => (0, pJ.c)((0, iJ.e)().Iw),
            contextActionInputs: () => {
              var JJ, ZJ, cJ, eJ;
              const sJ = (0, iJ.e)();
              return {
                holdingGun: !(null === (JJ = sJ.aE.bcJ(sJ.Yk)) || void 0 === JJ || null === (ZJ = JJ.WE) || void 0 === ZJ || !ZJ.isGun()),
                customButtons: null !== (cJ = sJ.Iw.customButtons) && void 0 !== cJ ? cJ : null,
                touchscreenActionButton: null !== (eJ = sJ.Iw.touchscreenActionButton) && void 0 !== eJ ? eJ : null
              }
            },
            pressTouchButton: JJ => {
              (0, PJ.sendColyMessage)(sJ.gk, JJ)
            }
          }
        })()),
        ZJ = (0, eJ.c)(),
        cJ = null,
        nJ = null;
      return () => {
        JJ(), ZJ(), null === cJ || void 0 === cJ || cJ(), null === nJ || void 0 === nJ || nJ()
      }
    }
  },
  38226: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      g: () => SJ,
      h: () => hJ,
      l: () => WJ,
      n: () => CJ,
      p: () => xJ,
      r: () => tJ,
      v: () => FJ,
      w: () => PJ,
      z: () => iJ
    });
    const eJ = Math.PI / 2 - .001,
      sJ = 2 * Math.PI,
      nJ = 1e-9;

    function WJ(JJ, ZJ) {
      ZJ.heading = JJ.heading, ZJ.pitch = JJ.pitch
    }

    function PJ(JJ, ZJ) {
      const cJ = ZJ - JJ;
      return cJ - sJ * Math.floor((cJ + Math.PI) / sJ)
    }

    function xJ(JJ, ZJ, cJ) {
      return JJ + PJ(JJ, ZJ) * cJ
    }

    function FJ(JJ) {
      if (!Number.isFinite(JJ)) return JJ;
      const ZJ = JJ - sJ * Math.floor(JJ / sJ);
      return ZJ < sJ ? ZJ : 0
    }

    function iJ(JJ, ZJ) {
      return JJ + PJ(JJ, ZJ)
    }

    function hJ(JJ) {
      return Math.max(-eJ, Math.min(eJ, JJ))
    }

    function SJ(JJ, ZJ, cJ) {
      const eJ = Math.cos(ZJ);
      return cJ[0] = eJ * Math.sin(JJ), cJ[1] = -Math.sin(ZJ), cJ[2] = eJ * Math.cos(JJ), cJ
    }

    function RJ(JJ, ZJ, cJ, eJ) {
      const sJ = Math.sqrt(JJ * JJ + cJ * cJ);
      return sJ < nJ && Math.abs(ZJ) < nJ || (sJ >= nJ && (eJ.heading = Math.atan2(JJ, cJ)), eJ.pitch = hJ(Math.atan2(-ZJ, sJ) + 0)), eJ
    }

    function CJ(JJ, ZJ) {
      return RJ(JJ[0], JJ[1], JJ[2], ZJ)
    }

    function tJ(JJ, ZJ, cJ) {
      return RJ(ZJ[0] - JJ[0], ZJ[1] - JJ[1], ZJ[2] - JJ[2], cJ)
    }
  },
  38053: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ
    });
    var eJ = cJ(365),
      sJ = cJ(16),
      nJ = cJ(38062),
      WJ = cJ(1748),
      PJ = cJ(2149);

    function xJ(JJ, ZJ) {
      var cJ, xJ, FJ;
      if (!sJ.d.get("isKeydownEnabled") || JJ.repeat) return;
      const iJ = JJ.code;
      "Escape" === JJ.key ? (0, WJ.i)(JJ) : null !== (cJ = PJ.u.OpenSettings) && void 0 !== cJ && cJ.includes(iJ) ? (0, WJ.p)(JJ, eJ.o.SETTINGS) : null !== (xJ = PJ.u.OpenCharacterCustomization) && void 0 !== xJ && xJ.includes(iJ) ? (0, nJ.c)() || (0, WJ.p)(JJ, eJ.o.CUSTOMISATION, ZJ()) : null !== (FJ = PJ.u.ShowDebugOverlay) && void 0 !== FJ && FJ.includes(iJ) && sJ.d.set({
        showDebugOverlay: !sJ.d.get("showDebugOverlay")
      })
    }
  },
  38026: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      i: () => iJ,
      l: () => RJ,
      p: () => hJ
    });
    var eJ = cJ(378),
      sJ = cJ(685),
      nJ = cJ(693),
      WJ = cJ(31);
    const PJ = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      xJ = "playSessionGameNameWithVariation",
      FJ = "wasMatchmakePlayer";

    function iJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m;
      (0, nJ.f)(JJ, PJ)
    }

    function hJ() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m).setItem(FJ, !0)
    }

    function SJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m;
      return (0, nJ.c)(JJ, PJ)
    }

    function RJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WJ.m;
      const cJ = (0, nJ.c)(ZJ, PJ),
        iJ = function(JJ) {
          const ZJ = JJ.getItem(xJ);
          return "string" !== typeof ZJ ? null : ZJ
        }(ZJ),
        hJ = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m).getItem(FJ)
        }(ZJ);
      let SJ;
      return SJ = null !== cJ && null !== iJ && (0, nJ.d)(ZJ, PJ) && function(JJ, ZJ, cJ) {
          const sJ = (0, eJ.cc)(JJ),
            nJ = (0, eJ.cc)(ZJ),
            WJ = (0, eJ._b)(JJ),
            PJ = (0, eJ._b)(ZJ);
          return !(sJ !== nJ || !cJ) || sJ === nJ && WJ === PJ
        }(iJ, JJ, hJ) ? cJ : (0, sJ.f)(), (0, nJ.h)(ZJ, PJ, SJ), ZJ.setItem(xJ, JJ),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m).removeItem(FJ)
        }(ZJ), SJ
    }
  },
  38021: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => wJ,
      e: () => LJ
    });
    var eJ = cJ(1084),
      sJ = cJ(202),
      nJ = cJ(375),
      WJ = cJ(646),
      PJ = cJ(378),
      xJ = cJ(1088),
      FJ = cJ(676),
      iJ = cJ(704),
      hJ = cJ(5324),
      SJ = cJ(80),
      RJ = cJ(119),
      CJ = cJ(1880),
      tJ = cJ(98),
      gJ = cJ(38026),
      pJ = cJ(31),
      qJ = cJ(689),
      jJ = cJ(653),
      IJ = cJ(38035);

    function wJ() {
      var JJ, ZJ;
      return [...null !== (JJ = navigator.languages) && void 0 !== JJ ? JJ : [null !== (ZJ = navigator.language) && void 0 !== ZJ ? ZJ : "none"], "EN-gb"]
    }

    function LJ(JJ, ZJ, cJ, LJ, AJ) {
      const bJ = (0, eJ.k)(ZJ) ? (0, eJ.q)(ZJ) : null,
        EJ = JJ.isLoggedIn() && void 0 !== (0, sJ.b)(nJ.p, RJ.siteUsed) ? (0, jJ.f)() : null,
        HJ = {
          cookies: (0, CJ.getAllCookiesForGameNameWithVariation)(ZJ),
          isMobile: (0, SJ.isMobile)(),
          isUsingCustomGameTexturePack: null !== bJ && AJ(bJ),
          generalCookies: {
            joinDiscord: !!pJ.k.getItem("DiscordPressed"),
            newGo: hJ.d,
            ...JJ.getMetricsCookies(),
            trafficCode: LJ,
            compliance: SJ.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, SJ.getBrowserName)(),
            version: (0, SJ.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, SJ.getPlatformType)(),
            deviceType: (0, tJ.d)()
          },
          isLoggedIn: JJ.isLoggedIn(),
          lobbyName: cJ,
          languages: wJ(),
          version: WJ.d,
          siteUsed: RJ.siteUsed,
          subsiteUsed: RJ.subsiteUsed,
          playSessionId: (0, gJ.l)(ZJ),
          visitSessionId: (0, qJ.getVisitSessionId)(),
          clientReason: FJ.u.reason,
          budgetBasis: (0, IJ.i)(),
          ...null !== iJ.p && {
            diagClaim: iJ.p.claimId
          },
          ...null !== EJ && {
            webGpuLoss: EJ
          }
        };
      return null !== bJ && (0, PJ.Sc)(bJ) ? (HJ.lobbyName = (0, eJ.i)(bJ, (0, eJ.n)(ZJ), cJ), {
        roomName: `classic_${xJ.g}`,
        joinOptions: HJ
      }) : {
        roomName: ZJ,
        joinOptions: HJ
      }
    }
  },
  5831: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => SJ,
      l: () => xJ,
      n: () => CJ,
      o: () => FJ,
      p: () => RJ
    });
    var eJ = cJ(5833),
      sJ = cJ(5835);
    const nJ = !1,
      WJ = eJ.i.map((JJ => {
        const ZJ = [];
        for (let nJ = 1; nJ <= JJ.reach; nJ++) ZJ.push(sJ.k[(0, eJ.h)(JJ.source, nJ)].id);
        const cJ = "water" === JJ.family;
        return Object.freeze({
          name: JJ.kind,
          family: JJ.family,
          reach: JJ.reach,
          stepTicks: cJ ? 5 : 10,
          slopeDistance: cJ ? 4 : 2,
          sourceId: sJ.k[JJ.source].id,
          fallingId: sJ.k[(0, eJ.d)(JJ.source)].id,
          flowingIds: Object.freeze(ZJ),
          makesSources: cJ,
          stillId: sJ.k[JJ.still].id
        })
      })),
      PJ = new Map;
    for (const tJ of WJ) PJ.set(tJ.sourceId, Object.freeze({
      kind: tJ,
      state: "source",
      distance: 0
    })), PJ.set(tJ.fallingId, Object.freeze({
      kind: tJ,
      state: "falling",
      distance: 0
    })), tJ.flowingIds.forEach(((JJ, ZJ) => {
      PJ.set(JJ, Object.freeze({
        kind: tJ,
        state: "flowing",
        distance: ZJ + 1
      }))
    }));

    function xJ(JJ) {
      return WJ.find((ZJ => ZJ.name === JJ))
    }

    function FJ(JJ) {
      return null === JJ ? void 0 : PJ.get(JJ)
    }
    const iJ = new Uint8Array(65536);
    for (const [tJ, gJ] of PJ) iJ[tJ] = "source" === gJ.state ? 1 : 2;
    const hJ = new Map;
    for (const tJ of WJ) hJ.set(tJ.stillId, tJ.family);

    function SJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = FJ(JJ)) || void 0 === cJ ? void 0 : cJ.kind.family) && void 0 !== ZJ ? ZJ : RJ(JJ)
    }

    function RJ(JJ) {
      var ZJ;
      return null === JJ ? null : null !== (ZJ = hJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }
    sJ.k.Obsidian.id, sJ.k["Messy Stone"].id;

    function CJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let JJ = 0;
        for (const ZJ of WJ) JJ = Math.max(JJ, ZJ.stillId, ZJ.sourceId, ZJ.fallingId, ...ZJ.flowingIds);
        return JJ
      }() + 1;
      const ZJ = new Uint8Array(JJ);
      for (const cJ of WJ) {
        const eJ = ("water" === cJ.family ? 1 : 2) << 4;
        for (const sJ of [cJ.stillId, cJ.sourceId, cJ.fallingId, ...cJ.flowingIds]) sJ < JJ && (ZJ[sJ] = eJ)
      }
      return ZJ
    }
  },
  40561: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ, eJ, sJ) {
      var nJ = {};
      return Object.keys(eJ).forEach((function(JJ) {
        nJ[JJ] = eJ[JJ]
      })), nJ.enumerable = !!nJ.enumerable, nJ.configurable = !!nJ.configurable, ("value" in nJ || nJ.initializer) && (nJ.writable = !0), nJ = cJ.slice().reverse().reduce((function(cJ, eJ) {
        return eJ(JJ, ZJ, cJ) || cJ
      }), nJ), sJ && void 0 !== nJ.initializer && (nJ.value = nJ.initializer ? nJ.initializer.call(sJ) : void 0, nJ.initializer = void 0), void 0 === nJ.initializer && (Object.defineProperty(JJ, ZJ, nJ), nJ = null), nJ
    }
    cJ.d(ZJ, {
      b: () => eJ
    })
  },
  40552: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ, eJ) {
      cJ && Object.defineProperty(JJ, ZJ, {
        enumerable: cJ.enumerable,
        configurable: cJ.configurable,
        writable: cJ.writable,
        value: cJ.initializer ? cJ.initializer.call(eJ) : void 0
      })
    }
    cJ.d(ZJ, {
      b: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);