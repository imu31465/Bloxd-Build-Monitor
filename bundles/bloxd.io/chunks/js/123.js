export const id = 123;
export const ids = [123];
export const modules = {
  40728: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      f: () => nX
    });
    var fX = CX(2868);
    let aX = null;

    function nX(XX) {
      return null !== aX && XX === aX
    }

    function AX() {
      this.rY = !1, this.stopPropagation = !1, this.RD = !1, this.disabled = !1
    }
    class oX {
      constructor(XX, RX) {
        this.version = "0.7.0";
        var CX = Object.assign({}, new AX, RX || {});
        this.element = XX || document, this.rY = !!CX.rY, this.stopPropagation = !!CX.stopPropagation, this.RD = !!CX.RD, this.disabled = !!CX.disabled, this.filterEvents = (XX, RX) => !0, this.ignoreEvent = XX => !1, this.down = new fX.EventEmitter, this.up = new fX.EventEmitter, this.state = {}, this.nD = {
          dx: 0,
          dy: 0,
          jRX: 0,
          SRX: 0,
          zRX: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? LX(this) : document.addEventListener("DOMContentLoaded", (XX => {
          LX(this)
        }), {
          once: !0
        })
      }
      bind(XX) {
        for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
        CX.forEach((RX => {
          var CX = this._keyBindmap[RX] || [];
          CX.includes(XX) || (CX.push(XX), this._keyBindmap[RX] = CX)
        })), this.state[XX] = !!this.state[XX], this.pressCount[XX] = this.pressCount[XX] || 0, this.releaseCount[XX] = this.releaseCount[XX] || 0
      }
      unbind(XX) {
        for (var RX in this._keyBindmap) {
          var CX = this._keyBindmap[RX],
            fX = CX.indexOf(XX);
          fX > -1 && CX.splice(fX, 1)
        }
      }
      getBindings() {
        var XX = {};
        for (var RX in this._keyBindmap) {
          this._keyBindmap[RX].forEach((CX => {
            XX[CX] = XX[CX] || [], XX[CX].push(RX)
          }))
        }
        return XX
      }
      Id() {
        iX(this.nD), iX(this.pressCount), iX(this.releaseCount)
      }
    }

    function iX(XX) {
      for (var RX in XX) XX[RX] = 0
    }

    function LX(XX) {
      window.addEventListener("keydown", eX.bind(null, XX, !0), !1), window.addEventListener("keyup", eX.bind(null, XX, !1), !1);
      var RX = {
        passive: !0
      };
      XX.element.addEventListener("touchstart", PX.bind(void 0, XX), {
        passive: !1
      }), XX.element.addEventListener("touchend", NX.bind(void 0, XX), RX), XX.element.addEventListener("mousedown", bX.bind(null, XX, !0), RX), window.document.addEventListener("mouseup", bX.bind(null, XX, !1), RX), XX.element.addEventListener("touchmove", QX.bind(null, XX), RX), XX.element.addEventListener("mousemove", QX.bind(null, XX), RX), window.PointerEvent, XX.element.addEventListener("wheel", TX.bind(null, XX), RX), XX.element.addEventListener("contextmenu", uX.bind(null, XX), !1), window.addEventListener("blur", zX.bind(null, XX), !1)
    }
    var cX = 0,
      dX = 0,
      hX = null;

    function PX(XX, RX) {
      RX.preventDefault(), GX(RX)
    }

    function GX(XX) {
      let RX = !1;
      for (let CX = 0; CX < XX.touches.length; ++CX)
        if (XX.touches[CX].identifier === hX) {
          RX = !0;
          break
        } if (!RX) {
        const RX = XX.changedTouches[0];
        cX = RX.clientX, dX = RX.clientY, hX = RX.identifier
      }
    }

    function NX(XX, RX) {
      for (var CX = RX.changedTouches, fX = 0; fX < CX.length; ++fX) CX[fX].identifier === hX && (hX = null)
    }

    function eX(XX, RX, CX) {
      if (!XX.ignoreEvent(CX)) try {
        WX(XX, CX), RX && CX.isTrusted && !CX.repeat && XX._keyStates[CX.code] && ZX(XX, CX.code)
      } finally {
        JX(CX.code, RX, XX, CX)
      }
    }

    function bX(XX, RX, CX) {
      if (!XX.ignoreEvent(CX)) try {
        WX(XX, CX)
      } finally {
        ! function(XX, RX, CX) {
          if ("pointerId" in CX)
            if (RX) {
              if (null !== XX._touches.currID) return;
              XX._touches.currID = CX.pointerId
            } else {
              if (XX._touches.currID !== CX.pointerId) return;
              XX._touches.currID = null
            } var fX = "button" in CX ? CX.button + 1 : 1;
          JX("Mouse" + fX, RX, XX, CX)
        }(XX, RX, CX)
      }
    }

    function QX(XX, RX) {
      var CX = RX.movementX || RX.mozMovementX || 0,
        fX = RX.movementY || RX.mozMovementY || 0;
      if (RX.touches && 0 === (CX | fX)) {
        var aX = function(XX) {
          GX(XX);
          for (let RX = 0; RX < XX.changedTouches.length; ++RX)
            if (XX.changedTouches[RX].identifier == hX) {
              const CX = XX.changedTouches[RX],
                fX = [CX.clientX - cX, CX.clientY - dX];
              return cX = CX.clientX, dX = CX.clientY, fX
            } return console.error(`Did not find touch id ${hX}`), [0, 0]
        }(RX);
        CX = aX[0], fX = aX[1]
      }
      XX.nD.dx += CX, XX.nD.dy += fX
    }

    function TX(XX, RX) {
      WX(XX, RX);
      var CX = 1;
      switch (RX.deltaMode) {
        case 0:
          CX = 1;
          break;
        case 1:
          CX = 12;
          break;
        case 2:
          CX = XX.element.clientHeight || window.innerHeight
      }
      XX.nD.jRX += (RX.deltaX || 0) * CX, XX.nD.SRX += (RX.deltaY || 0) * CX, XX.nD.zRX += (RX.deltaZ || 0) * CX
    }

    function uX(XX, RX) {
      if (!XX.RD) return RX.preventDefault(), !1
    }
    var jX = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function SX(XX, RX) {
      return !!XX[jX[RX]] || ("AltRight" === RX || "ControlLeft" === RX) && "function" === typeof XX.getModifierState && !0 === XX.getModifierState("AltGraph")
    }

    function zX(XX, RX) {
      for (var CX in XX._modifiersHeldThroughBlur = {}, jX) XX._keyStates[CX] && (XX._modifiersHeldThroughBlur[CX] = !0);
      RX && RX.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (XX) {
          return !0
        }
      }() && (clearTimeout(XX._blurRelease), XX._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var RX in XX._modifiersHeldThroughBlur = {}, XX._keyStates) XX._keyStates[RX] && !/^Mouse\d/.test(RX) && ZX(XX, RX)
      }), 0))
    }

    function WX(XX, RX) {
      var CX = XX._modifiersHeldThroughBlur;
      if (CX && RX.isTrusted && document.hasFocus())
        for (var fX in CX) delete CX[fX], XX._keyStates[fX] && fX !== RX.code && (SX(RX, fX) || ZX(XX, fX))
    }

    function ZX(XX, RX) {
      const CX = {
          code: RX,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        fX = aX;
      aX = CX;
      try {
        JX(RX, !1, XX, CX)
      } finally {
        aX = fX
      }
    }

    function JX(XX, RX, CX, fX) {
      var aX = CX._keyBindmap[XX];
      aX && (pX(CX._keyStates[XX], RX) && (CX._keyStates[XX] = RX, aX.forEach((XX => {
        (!CX.filterEvents || CX.filterEvents(fX, XX)) && function(XX, RX, CX, fX) {
          var aX = RX ? CX.pressCount : CX.releaseCount;
          aX[XX] = (aX[XX] || 0) + 1;
          var nX = CX._bindPressCount[XX] || 0;
          (nX += RX ? 1 : -1) < 0 && (nX = 0);
          CX._bindPressCount[XX] = nX;
          var AX = CX.state[XX];
          if (pX(AX, nX)) {
            CX.state[XX] = nX > 0;
            var oX = RX ? CX.down : CX.up;
            CX.disabled || oX.emit(XX, fX)
          }
        }(XX, RX, CX, fX)
      }))), "button" in fX || (CX.rY && !fX.defaultPrevented && fX.preventDefault(), CX.stopPropagation && fX.stopPropagation()))
    }

    function pX(XX, RX) {
      return XX ? !RX : RX
    }
  },
  38172: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => NX,
      f: () => eX
    });
    var fX = CX(58),
      aX = CX(1585),
      nX = CX(2188),
      AX = CX(38163),
      oX = CX(685),
      iX = CX(1189),
      LX = CX.n(iX),
      cX = CX(1373);
    const dX = [hX()];

    function hX() {
      return {
        source: null,
        direction: null,
        Dv: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function PX(XX) {
      return dX.find((RX => null !== RX.source && RX.source === XX))
    }

    function GX(XX) {
      clearTimeout(XX.timeout), XX.source = null, XX.direction = null, XX.writtenAngle = null, XX.Dv && (XX.Dv.style.rotate = "")
    }
    const NX = (0, fX.memo)((function() {
      const [, XX] = (0, fX.useReducer)((XX => XX + 1), 0);
      return (0, aX.c)("damagedByOtherPlayer", (RX => {
        let {
          ja: CX,
          direction: fX
        } = RX;
        const aX = CX || "nonDirectional",
          nX = function(XX) {
            var RX;
            const CX = null !== (RX = PX(XX)) && void 0 !== RX ? RX : dX.find((XX => null === XX.source));
            if (CX) return CX;
            const fX = {
              source: null,
              direction: null,
              Dv: null,
              timeout: void 0,
              writtenAngle: null
            };
            return dX.push(fX), fX
          }(aX);
        clearTimeout(nX.timeout), nX.source = aX, nX.direction = fX, nX.timeout = setTimeout((() => {
          GX(nX), XX()
        }), 800), XX()
      })), (0, nX.d)("kill", (RX => {
        let {
          killer: CX,
          victim: fX
        } = RX;
        const aX = CX.local && PX(fX.id);
        aX && (GX(aX), XX())
      })), (0, fX.useEffect)((() => {
        const XX = (0, AX.e)("turnDamageIndicators", eX);
        return () => {
          XX(), dX.forEach(GX)
        }
      }), []), (0, cX.jsx)("div", {
        className: "DirectionalDamage",
        children: dX.map(((XX, RX) => (0, cX.jsx)("div", {
          ref: RX => {
            XX.Dv = RX
          },
          className: LX()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, oX.E)(XX.direction),
            DamageIndicatorIdle: null === XX.source
          })
        }, RX)))
      })
    }));

    function eX(XX) {
      for (const RX of dX) {
        if (null === RX.source || (0, oX.E)(RX.direction)) continue;
        const CX = RX.direction - XX;
        CX !== RX.writtenAngle && (RX.writtenAngle = CX, RX.Dv.style.rotate = `${CX}rad`)
      }
    }
  },
  38176: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => pX,
      h: () => ZX
    });
    var fX = CX(58),
      aX = CX(23),
      nX = CX(38163),
      AX = CX(38185),
      oX = CX(37885),
      iX = CX(38044),
      LX = CX(2140),
      cX = CX(2188),
      dX = CX(1373);
    const hX = 20 * Math.PI / 180,
      PX = new Map,
      GX = 25 * Math.PI / 180,
      NX = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        Dv: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let eX = null,
      bX = null,
      QX = [];
    const TX = 2;

    function uX(XX) {
      const RX = "combat" === XX.kind || "explosion" === XX.kind,
        CX = null !== bX && null !== XX.writtenAngle && function(XX, RX, CX, fX) {
          const aX = RX.width / 3.8,
            nX = (fX ? .7 : .35) * aX + 1,
            AX = (fX ? .175 : .1) * aX + 1,
            oX = RX.width / 2 - AX,
            iX = Math.sin(XX),
            LX = Math.cos(XX),
            cX = RX.left + RX.width / 2 + iX * oX,
            dX = RX.top + RX.height / 2 - LX * oX,
            hX = Math.abs(LX) * nX + Math.abs(iX) * AX,
            PX = Math.abs(iX) * nX + Math.abs(LX) * AX;
          return CX.some((XX => cX + hX > XX.left - TX && cX - hX < XX.right + TX && dX + PX > XX.top - TX && dX - PX < XX.bottom + TX))
        }(XX.writtenAngle, bX, QX, RX);
      CX !== XX.away && XX.Dv && (XX.away = CX, XX.Dv.classList.toggle("SoundCueAway", CX))
    }
    let jX = 0;

    function SX(XX) {
      var RX;
      clearTimeout(XX.timeout), null === (RX = XX.fade) || void 0 === RX || RX.cancel(), XX.fade = null, XX.kind = null, XX.writtenAngle = null, XX.away = !1, XX.Dv && (XX.Dv.className = "SoundCue SoundCueIdle", XX.Dv.style.rotate = "")
    }

    function zX(XX, RX) {
      var CX, fX, aX;
      const nX = performance.now();
      if (Math.abs((0, AX.x)(jX, RX)) < hX || nX - (null !== (CX = PX.get(XX)) && void 0 !== CX ? CX : -1 / 0) < 250) return;
      PX.set(XX, nX), null === (fX = eX) || void 0 === fX || fX();
      const oX = function(XX, RX) {
          const CX = NX.find((CX => CX.kind === XX && Math.abs((0, AX.x)(CX.direction, RX)) < GX));
          if (CX) return CX;
          return NX.find((XX => null === XX.kind)) || NX.reduce(((XX, RX) => RX.shownAt < XX.shownAt ? RX : XX))
        }(XX, RX),
        iX = oX.Dv;
      iX && (clearTimeout(oX.timeout), null === (aX = oX.fade) || void 0 === aX || aX.cancel(), oX.kind = XX, oX.direction = RX, oX.shownAt = nX, iX.className = `SoundCue SoundCue-${XX}`, oX.away = !1, WX(oX, jX), uX(oX), oX.fade = iX.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), oX.timeout = setTimeout((() => {
        SX(oX)
      }), 1200))
    }

    function WX(XX, RX) {
      const CX = XX.direction - RX;
      CX !== XX.writtenAngle && XX.Dv && (XX.writtenAngle = CX, XX.Dv.style.rotate = `${CX}rad`, uX(XX))
    }

    function ZX(XX) {
      jX = XX;
      for (const RX of NX) null !== RX.kind && WX(RX, XX)
    }
    const JX = (0, fX.memo)((function() {
        const XX = (0, fX.useRef)(null);
        return (0, fX.useEffect)((() => {
          const RX = XX.current,
            CX = () => {
              const {
                anywhere: XX,
                boxes: CX
              } = (0, iX.e)();
              RX.classList.toggle("SoundDirectionsHidden", XX), bX = RX.getBoundingClientRect(), QX = CX;
              for (const RX of NX) uX(RX)
            };
          let fX = 0;
          const aX = () => {
            cancelAnimationFrame(fX), fX = requestAnimationFrame((() => {
              fX = requestAnimationFrame(CX)
            }))
          };
          CX(), eX = CX, window.addEventListener("resize", aX);
          const nX = (0, iX.l)(CX),
            AX = new ResizeObserver(CX);
          return AX.observe(RX), () => {
            AX.disconnect(), nX(), window.removeEventListener("resize", aX), cancelAnimationFrame(fX), eX = null, bX = null, QX = []
          }
        }), []), (0, fX.useEffect)((() => {
          const XX = (0, nX.e)("turnSoundCues", ZX),
            RX = (0, oX.b)(zX);
          return () => {
            RX(), XX(), NX.forEach(SX), PX.clear()
          }
        }), []), (0, dX.jsx)("div", {
          ref: XX,
          className: "SoundDirections",
          children: NX.map(((XX, RX) => (0, dX.jsx)("div", {
            ref: RX => {
              XX.Dv = RX
            },
            className: "SoundCue SoundCueIdle"
          }, RX)))
        })
      })),
      pX = (0, fX.memo)((function() {
        const {
          clientEscMenuOptions: XX
        } = (0, aX.n)(["clientEscMenuOptions"]);
        return XX.showSoundDirections ? (0, dX.jsxs)(dX.Fragment, {
          children: [(0, dX.jsx)(JX, {}), (0, dX.jsx)(BX, {})]
        }) : null
      })),
      BX = (0, fX.memo)((function() {
        const [XX, RX] = (0, fX.useState)((() => {
          var XX;
          return null === (XX = LX.gameBridge.latest("localPlayerAlive")) || void 0 === XX || XX
        }));
        return (0, cX.d)("localPlayerAliveSet", RX), (0, iX.i)(!XX), null
      }))
  },
  38044: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      i: () => oX,
      l: () => LX
    });
    var fX = CX(58);
    const aX = new Set,
      nX = new Set;

    function AX() {
      for (const XX of nX) XX()
    }

    function oX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, fX.useEffect)((() => XX ? function() {
        const XX = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return aX.add(XX), AX(), () => {
          aX.delete(XX) && AX()
        }
      }(RX) : void 0), [XX, RX]), (0, fX.useEffect)((() => {
        XX && AX()
      }), [XX, CX])
    }

    function iX() {
      const XX = [];
      for (const {
          element: CX
        }
        of aX) {
        var RX;
        if (null === CX) return {
          anywhere: !0,
          boxes: []
        };
        const fX = null === (RX = CX.current) || void 0 === RX ? void 0 : RX.getBoundingClientRect();
        fX && fX.width > 0 && XX.push(fX)
      }
      return {
        anywhere: !1,
        boxes: XX
      }
    }

    function LX(XX) {
      return nX.add(XX), () => {
        nX.delete(XX)
      }
    }
  },
  38018: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      h: () => nX
    });
    let fX = !1;

    function aX() {
      return fX
    }

    function nX(XX) {
      return fX !== XX && (fX = XX, !0)
    }
  },
  42655: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      startPadGameplay: () => jX
    });
    CX(42519);
    var fX = CX(42528),
      aX = CX(2554),
      nX = CX(23),
      AX = CX(40681),
      oX = CX(2443),
      iX = CX(40711),
      LX = CX(27),
      cX = CX(2458),
      dX = CX(39934),
      hX = CX(10042),
      PX = CX(42537);
    const GX = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var NX = CX(42551),
      eX = CX(10021),
      bX = CX(40719);
    const QX = XX => XX.padSneakToggled || !!nX.d.get("clientEscMenuOptions").crouchIsToggle && XX.crouchToggled,
      TX = () => {
        const XX = (() => {
          const XX = (0, hX.b)();
          let RX = GX;
          const CX = new PX.d;
          let fX = !1,
            aX = 0;
          const nX = () => {
            const CX = performance.now(),
              nX = 0 === aX ? 0 : CX - aX;
            if (aX = CX, !fX) return XX.discardPending(), null;
            const AX = (0, PX.m)(RX, nX),
              oX = XX.drainLookDelta(),
              iX = (0, dX.h)();
            return {
              pU: (AX.pU + oX.pU) * iX,
              kU: (AX.kU + oX.kU) * iX
            }
          };
          return {
            update: (XX, aX, AX, oX) => {
              XX.camera.uH !== nX && (XX.camera.uH = nX), fX = !0, RX = (0, PX.q)(CX, aX, AX, oX, performance.now())
            },
            release: () => {
              fX = !1, RX = GX, CX.reset()
            },
            uninstall: XX => {
              XX.camera.uH === nX && (XX.camera.uH = null)
            }
          }
        })();
        return {
          update: (RX, CX, fX) => {
            XX.update((0, cX.f)(), RX, CX, fX)
          },
          release: XX.release,
          uninstall: () => {
            const RX = (0, cX.f)();
            RX && XX.uninstall(RX)
          }
        }
      };
    var uX = CX(42549);
    CX(39191), CX(9902);
    CX(9924).d;
    const jX = () => {
      const XX = (0, uX.e)((() => {
          const XX = {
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
            bodies: () => (0, AX.b)(),
            look: TX(),
            move: (RX, CX) => {
              const fX = (0, cX.f)(),
                aX = fX.PJ.dCX();
              if (XX.x = RX.x, XX.y = RX.y, XX.magnitude = RX.magnitude, XX.headingOffset = RX.headingOffset, XX.jumpHeld = RX.jumpHeld, RX.jumpPressed && (XX.jumpPressedSinceTick = !0), XX.running = RX.running, XX.sprintHeld = RX.sprintHeld, CX) {
                const RX = (0, NX.e)({
                  ...CX,
                  descending: fX.PJ.bRX(fX.kF).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!fX.UW.canCrouch,
                  toggled: QX(aX)
                });
                XX.crouchHeld = RX.crouchHeld, aX.padSneakToggled = RX.toggled, aX.crouchToggled = !1, (0, eX.g)(RX.toggled)
              }
              aX.gamepad = XX
            },
            stopMoving: () => {
              var RX;
              Object.assign(XX, {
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
              const CX = null === (RX = (0, cX.f)()) || void 0 === RX ? void 0 : RX.PJ.dCX();
              (null === CX || void 0 === CX ? void 0 : CX.gamepad) === XX && (CX.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: XX => {
              const RX = (0, cX.f)(),
                CX = null === RX || void 0 === RX ? void 0 : RX.PJ.dCX();
              "touch" === XX ? ((0, eX.g)(!1), null !== CX && void 0 !== CX && CX.padSneakToggled && (CX.padSneakToggled = !1, CX.isTouchscreen && !CX.gamepad && RX.PJ.mRX(RX.kF).setCrouching(!!RX.UW.canCrouch && CX.touchCrouch))) : "gamepad" === XX && CX && (0, eX.g)(QX(CX))
            },
            hasPlayer: () => {
              var XX;
              return !(null === (XX = (0, cX.f)()) || void 0 === XX || !XX.kF)
            },
            isPlayerDead: () => {
              var XX;
              const RX = (0, cX.f)();
              return !1 === (null === (XX = RX.PJ.aCX(RX.kF)) || void 0 === XX ? void 0 : XX.isAlive)
            },
            isReplayMode: () => {
              var XX, RX;
              return !(null === (XX = (0, cX.c)()) || void 0 === XX || null === (RX = XX.client) || void 0 === RX || !RX.isReplayMode())
            },
            isFreeCameraOn: () => {
              var XX, RX, CX;
              return !(null === (XX = (0, cX.c)()) || void 0 === XX || null === (RX = XX.client) || void 0 === RX || null === (CX = RX.freeCameraController) || void 0 === CX || !CX.isEnabled())
            },
            targetsBlock: () => !!(0, cX.f)().qXX,
            selectedSlotEmpty: () => {
              var XX;
              const RX = (0, cX.f)();
              return !(null !== (XX = RX.PJ.KRX(RX.kF)) && void 0 !== XX && XX.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const XX = (0, cX.f)().UW;
              return !!XX.creative && !!XX.canPickBlocks
            },
            zoomAllowed: () => !!(0, cX.f)().UW.canUseZoomKey,
            scrollHotbar: XX => {
              LX.j.ed("ScrollInventorySlot", XX)
            },
            hasFullInventory: () => (0, iX.b)((0, cX.f)()),
            hasLobbyTab: () => (0, bX.b)((0, cX.f)().UW),
            contextActionInputs: () => {
              var XX, RX, CX, fX;
              const aX = (0, cX.f)();
              return {
                holdingGun: !(null === (XX = aX.PJ.nCX(aX.kF)) || void 0 === XX || null === (RX = XX.iJ) || void 0 === RX || !RX.isGun()),
                customButtons: null !== (CX = aX.UW.customButtons) && void 0 !== CX ? CX : null,
                touchscreenActionButton: null !== (fX = aX.UW.touchscreenActionButton) && void 0 !== fX ? fX : null
              }
            },
            pressTouchButton: XX => {
              (0, oX.sendColyMessage)(aX.sj, XX)
            }
          }
        })()),
        RX = (0, fX.d)(),
        CX = null,
        nX = null;
      return () => {
        XX(), RX(), null === CX || void 0 === CX || CX(), null === nX || void 0 === nX || nX()
      }
    }
  },
  38185: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => cX,
      e: () => fX,
      g: () => hX,
      h: () => dX,
      k: () => AX,
      l: () => GX,
      o: () => iX,
      r: () => NX,
      t: () => LX,
      x: () => oX
    });
    const fX = Math.PI / 2 - .001,
      aX = 2 * Math.PI,
      nX = 1e-9;

    function AX(XX, RX) {
      RX.heading = XX.heading, RX.pitch = XX.pitch
    }

    function oX(XX, RX) {
      const CX = RX - XX;
      return CX - aX * Math.floor((CX + Math.PI) / aX)
    }

    function iX(XX, RX, CX) {
      return XX + oX(XX, RX) * CX
    }

    function LX(XX) {
      if (!Number.isFinite(XX)) return XX;
      const RX = XX - aX * Math.floor(XX / aX);
      return RX < aX ? RX : 0
    }

    function cX(XX, RX) {
      return XX + oX(XX, RX)
    }

    function dX(XX) {
      return Math.max(-fX, Math.min(fX, XX))
    }

    function hX(XX, RX, CX) {
      const fX = Math.cos(RX);
      return CX[0] = fX * Math.sin(XX), CX[1] = -Math.sin(RX), CX[2] = fX * Math.cos(XX), CX
    }

    function PX(XX, RX, CX, fX) {
      const aX = Math.sqrt(XX * XX + CX * CX);
      return aX < nX && Math.abs(RX) < nX || (aX >= nX && (fX.heading = Math.atan2(XX, CX)), fX.pitch = dX(Math.atan2(-RX, aX) + 0)), fX
    }

    function GX(XX, RX) {
      return PX(XX[0], XX[1], XX[2], RX)
    }

    function NX(XX, RX, CX) {
      return PX(RX[0] - XX[0], RX[1] - XX[1], RX[2] - XX[2], CX)
    }
  },
  38012: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX
    });
    var fX = CX(381),
      aX = CX(23),
      nX = CX(38018),
      AX = CX(1803),
      oX = CX(2206);

    function iX(XX, RX) {
      var CX, iX, LX;
      if (!aX.d.get("isKeydownEnabled") || XX.repeat) return;
      const cX = XX.code;
      "Escape" === XX.key ? (0, AX.j)(XX) : null !== (CX = oX.A.OpenSettings) && void 0 !== CX && CX.includes(cX) ? (0, AX.y)(XX, fX.p.SETTINGS) : null !== (iX = oX.A.OpenCharacterCustomization) && void 0 !== iX && iX.includes(cX) ? (0, nX.d)() || (0, AX.y)(XX, fX.p.CUSTOMISATION, RX()) : null !== (LX = oX.A.ShowDebugOverlay) && void 0 !== LX && LX.includes(cX) && aX.d.set({
        showDebugOverlay: !aX.d.get("showDebugOverlay")
      })
    }
  },
  37989: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => hX,
      f: () => cX,
      h: () => PX,
      j: () => dX
    });
    var fX = CX(395),
      aX = CX(720),
      nX = CX(729),
      AX = CX(34);
    const oX = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      iX = "playSessionGameNameWithVariation",
      LX = "wasMatchmakePlayer";

    function cX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m;
      (0, nX.h)(XX, oX)
    }

    function dX() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m).setItem(LX, !0)
    }

    function hX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m;
      return (0, nX.c)(XX, oX)
    }

    function PX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AX.m;
      const CX = (0, nX.c)(RX, oX),
        cX = function(XX) {
          const RX = XX.getItem(iX);
          return "string" !== typeof RX ? null : RX
        }(RX),
        dX = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m).getItem(LX)
        }(RX);
      let hX;
      return hX = null !== CX && null !== cX && (0, nX.f)(RX, oX) && function(XX, RX, CX) {
          const aX = (0, fX.jc)(XX),
            nX = (0, fX.jc)(RX),
            AX = (0, fX.hc)(XX),
            oX = (0, fX.hc)(RX);
          return !(aX !== nX || !CX) || aX === nX && AX === oX
        }(cX, XX, dX) ? CX : (0, aX.f)(), (0, nX.j)(RX, oX, hX), RX.setItem(iX, XX),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m).removeItem(LX)
        }(RX), hX
    }
  },
  37981: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => jX,
      f: () => SX
    });
    var fX = CX(1157),
      aX = CX(219),
      nX = CX(393),
      AX = CX(691),
      oX = CX(395),
      iX = CX(1166),
      LX = CX(710),
      cX = CX(748),
      dX = CX(5224),
      hX = CX(104),
      PX = CX(148),
      GX = CX(1926),
      NX = CX(123),
      eX = CX(37989),
      bX = CX(34),
      QX = CX(723),
      TX = CX(700),
      uX = CX(37991);

    function jX() {
      var XX, RX;
      return [...null !== (XX = navigator.languages) && void 0 !== XX ? XX : [null !== (RX = navigator.language) && void 0 !== RX ? RX : "none"], "EN-gb"]
    }

    function SX(XX, RX, CX, SX, zX) {
      const WX = (0, fX.j)(RX) ? (0, fX.o)(RX) : null,
        ZX = XX.isLoggedIn() && void 0 !== (0, aX.d)(nX.l, PX.siteUsed) ? (0, TX.g)() : null,
        JX = {
          cookies: (0, GX.getAllCookiesForGameNameWithVariation)(RX),
          isMobile: (0, hX.isMobile)(),
          isUsingCustomGameTexturePack: null !== WX && zX(WX),
          generalCookies: {
            joinDiscord: !!bX.k.getItem("DiscordPressed"),
            newGo: dX.d,
            ...XX.getMetricsCookies(),
            trafficCode: SX,
            compliance: hX.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, hX.getBrowserName)(),
            version: (0, hX.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, hX.getPlatformType)(),
            deviceType: (0, NX.c)()
          },
          isLoggedIn: XX.isLoggedIn(),
          lobbyName: CX,
          languages: jX(),
          version: AX.c,
          siteUsed: PX.siteUsed,
          subsiteUsed: PX.subsiteUsed,
          playSessionId: (0, eX.h)(RX),
          visitSessionId: (0, QX.getVisitSessionId)(),
          clientReason: LX.x.reason,
          budgetBasis: (0, uX.f)(),
          ...null !== cX.k && {
            diagClaim: cX.k.claimId
          },
          ...null !== ZX && {
            webGpuLoss: ZX
          }
        };
      return null !== WX && (0, oX.ad)(WX) ? (JX.lobbyName = (0, fX.h)(WX, (0, fX.k)(RX), CX), {
        roomName: `classic_${iX.d}`,
        joinOptions: JX
      }) : {
        roomName: RX,
        joinOptions: JX
      }
    }
  },
  5681: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      c: () => hX,
      f: () => iX,
      j: () => GX,
      n: () => LX,
      o: () => PX
    });
    var fX = CX(5686),
      aX = CX(5691);
    const nX = !1,
      AX = fX.k.map((XX => {
        const RX = [];
        for (let nX = 1; nX <= XX.reach; nX++) RX.push(aX.k[(0, fX.g)(XX.source, nX)].id);
        const CX = "water" === XX.family;
        return Object.freeze({
          name: XX.kind,
          family: XX.family,
          reach: XX.reach,
          stepTicks: CX ? 5 : 10,
          slopeDistance: CX ? 4 : 2,
          sourceId: aX.k[XX.source].id,
          fallingId: aX.k[(0, fX.d)(XX.source)].id,
          flowingIds: Object.freeze(RX),
          makesSources: CX,
          stillId: aX.k[XX.still].id
        })
      })),
      oX = new Map;
    for (const NX of AX) oX.set(NX.sourceId, Object.freeze({
      kind: NX,
      state: "source",
      distance: 0
    })), oX.set(NX.fallingId, Object.freeze({
      kind: NX,
      state: "falling",
      distance: 0
    })), NX.flowingIds.forEach(((XX, RX) => {
      oX.set(XX, Object.freeze({
        kind: NX,
        state: "flowing",
        distance: RX + 1
      }))
    }));

    function iX(XX) {
      return AX.find((RX => RX.name === XX))
    }

    function LX(XX) {
      return null === XX ? void 0 : oX.get(XX)
    }
    const cX = new Uint8Array(65536);
    for (const [NX, eX] of oX) cX[NX] = "source" === eX.state ? 1 : 2;
    const dX = new Map;
    for (const NX of AX) dX.set(NX.stillId, NX.family);

    function hX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = LX(XX)) || void 0 === CX ? void 0 : CX.kind.family) && void 0 !== RX ? RX : PX(XX)
    }

    function PX(XX) {
      var RX;
      return null === XX ? null : null !== (RX = dX.get(XX)) && void 0 !== RX ? RX : null
    }
    aX.k.Obsidian.id, aX.k["Messy Stone"].id;

    function GX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let XX = 0;
        for (const RX of AX) XX = Math.max(XX, RX.stillId, RX.sourceId, RX.fallingId, ...RX.flowingIds);
        return XX
      }() + 1;
      const RX = new Uint8Array(XX);
      for (const CX of AX) {
        const fX = ("water" === CX.family ? 1 : 2) << 4;
        for (const aX of [CX.stillId, CX.sourceId, CX.fallingId, ...CX.flowingIds]) aX < XX && (RX[aX] = fX)
      }
      return RX
    }
  },
  40589: (XX, RX, CX) => {
    function fX(XX, RX, CX, fX, aX) {
      var nX = {};
      return Object.keys(fX).forEach((function(XX) {
        nX[XX] = fX[XX]
      })), nX.enumerable = !!nX.enumerable, nX.configurable = !!nX.configurable, ("value" in nX || nX.initializer) && (nX.writable = !0), nX = CX.slice().reverse().reduce((function(CX, fX) {
        return fX(XX, RX, CX) || CX
      }), nX), aX && void 0 !== nX.initializer && (nX.value = nX.initializer ? nX.initializer.call(aX) : void 0, nX.initializer = void 0), void 0 === nX.initializer && (Object.defineProperty(XX, RX, nX), nX = null), nX
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  40586: (XX, RX, CX) => {
    function fX(XX, RX, CX, fX) {
      CX && Object.defineProperty(XX, RX, {
        enumerable: CX.enumerable,
        configurable: CX.configurable,
        writable: CX.writable,
        value: CX.initializer ? CX.initializer.call(fX) : void 0
      })
    }
    CX.d(RX, {
      b: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);