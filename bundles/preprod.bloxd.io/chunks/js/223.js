export const id = 223;
export const ids = [223];
export const modules = {
  42321: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      f: () => TI
    });
    var WI = sI(3260);
    let QI = null;

    function TI(II) {
      return null !== QI && II === QI
    }

    function eI() {
      this.B3 = !1, this.stopPropagation = !1, this.E1 = !1, this.disabled = !1
    }
    class gI {
      constructor(II, RI) {
        this.version = "0.7.0";
        var sI = Object.assign({}, new eI, RI || {});
        this.element = II || document, this.B3 = !!sI.B3, this.stopPropagation = !!sI.stopPropagation, this.E1 = !!sI.E1, this.disabled = !!sI.disabled, this.filterEvents = (II, RI) => !0, this.ignoreEvent = II => !1, this.down = new WI.EventEmitter, this.up = new WI.EventEmitter, this.state = {}, this.Y1 = {
          dx: 0,
          dy: 0,
          hWI: 0,
          IQI: 0,
          RQI: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? OI(this) : document.addEventListener("DOMContentLoaded", (II => {
          OI(this)
        }), {
          once: !0
        })
      }
      bind(II) {
        for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
        sI.forEach((RI => {
          var sI = this._keyBindmap[RI] || [];
          sI.includes(II) || (sI.push(II), this._keyBindmap[RI] = sI)
        })), this.state[II] = !!this.state[II], this.pressCount[II] = this.pressCount[II] || 0, this.releaseCount[II] = this.releaseCount[II] || 0
      }
      unbind(II) {
        for (var RI in this._keyBindmap) {
          var sI = this._keyBindmap[RI],
            WI = sI.indexOf(II);
          WI > -1 && sI.splice(WI, 1)
        }
      }
      getBindings() {
        var II = {};
        for (var RI in this._keyBindmap) {
          this._keyBindmap[RI].forEach((sI => {
            II[sI] = II[sI] || [], II[sI].push(RI)
          }))
        }
        return II
      }
      nA() {
        MI(this.Y1), MI(this.pressCount), MI(this.releaseCount)
      }
    }

    function MI(II) {
      for (var RI in II) II[RI] = 0
    }

    function OI(II) {
      window.addEventListener("keydown", XI.bind(null, II, !0), !1), window.addEventListener("keyup", XI.bind(null, II, !1), !1);
      var RI = {
        passive: !0
      };
      II.element.addEventListener("touchstart", zI.bind(void 0, II), {
        passive: !1
      }), II.element.addEventListener("touchend", qI.bind(void 0, II), RI), II.element.addEventListener("mousedown", wI.bind(null, II, !0), RI), window.document.addEventListener("mouseup", wI.bind(null, II, !1), RI), II.element.addEventListener("touchmove", EI.bind(null, II), RI), II.element.addEventListener("mousemove", EI.bind(null, II), RI), window.PointerEvent, II.element.addEventListener("wheel", kI.bind(null, II), RI), II.element.addEventListener("contextmenu", bI.bind(null, II), !1), window.addEventListener("blur", HI.bind(null, II), !1)
    }
    var lI = 0,
      AI = 0,
      cI = null;

    function zI(II, RI) {
      RI.preventDefault(), JI(RI)
    }

    function JI(II) {
      let RI = !1;
      for (let sI = 0; sI < II.touches.length; ++sI)
        if (II.touches[sI].identifier === cI) {
          RI = !0;
          break
        } if (!RI) {
        const RI = II.changedTouches[0];
        lI = RI.clientX, AI = RI.clientY, cI = RI.identifier
      }
    }

    function qI(II, RI) {
      for (var sI = RI.changedTouches, WI = 0; WI < sI.length; ++WI) sI[WI].identifier === cI && (cI = null)
    }

    function XI(II, RI, sI) {
      if (!II.ignoreEvent(sI)) try {
        pI(II, sI), RI && sI.isTrusted && !sI.repeat && II._keyStates[sI.code] && vI(II, sI.code)
      } finally {
        KI(sI.code, RI, II, sI)
      }
    }

    function wI(II, RI, sI) {
      if (!II.ignoreEvent(sI)) try {
        pI(II, sI)
      } finally {
        ! function(II, RI, sI) {
          if ("pointerId" in sI)
            if (RI) {
              if (null !== II._touches.currID) return;
              II._touches.currID = sI.pointerId
            } else {
              if (II._touches.currID !== sI.pointerId) return;
              II._touches.currID = null
            } var WI = "button" in sI ? sI.button + 1 : 1;
          KI("Mouse" + WI, RI, II, sI)
        }(II, RI, sI)
      }
    }

    function EI(II, RI) {
      var sI = RI.movementX || RI.mozMovementX || 0,
        WI = RI.movementY || RI.mozMovementY || 0;
      if (RI.touches && 0 === (sI | WI)) {
        var QI = function(II) {
          JI(II);
          for (let RI = 0; RI < II.changedTouches.length; ++RI)
            if (II.changedTouches[RI].identifier == cI) {
              const sI = II.changedTouches[RI],
                WI = [sI.clientX - lI, sI.clientY - AI];
              return lI = sI.clientX, AI = sI.clientY, WI
            } return console.error(`Did not find touch id ${cI}`), [0, 0]
        }(RI);
        sI = QI[0], WI = QI[1]
      }
      II.Y1.dx += sI, II.Y1.dy += WI
    }

    function kI(II, RI) {
      pI(II, RI);
      var sI = 1;
      switch (RI.deltaMode) {
        case 0:
          sI = 1;
          break;
        case 1:
          sI = 12;
          break;
        case 2:
          sI = II.element.clientHeight || window.innerHeight
      }
      II.Y1.hWI += (RI.deltaX || 0) * sI, II.Y1.IQI += (RI.deltaY || 0) * sI, II.Y1.RQI += (RI.deltaZ || 0) * sI
    }

    function bI(II, RI) {
      if (!II.E1) return RI.preventDefault(), !1
    }
    var xI = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function SI(II, RI) {
      return !!II[xI[RI]] || ("AltRight" === RI || "ControlLeft" === RI) && "function" === typeof II.getModifierState && !0 === II.getModifierState("AltGraph")
    }

    function HI(II, RI) {
      for (var sI in II._modifiersHeldThroughBlur = {}, xI) II._keyStates[sI] && (II._modifiersHeldThroughBlur[sI] = !0);
      RI && RI.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (II) {
          return !0
        }
      }() && (clearTimeout(II._blurRelease), II._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var RI in II._modifiersHeldThroughBlur = {}, II._keyStates) II._keyStates[RI] && !/^Mouse\d/.test(RI) && vI(II, RI)
      }), 0))
    }

    function pI(II, RI) {
      var sI = II._modifiersHeldThroughBlur;
      if (sI && RI.isTrusted && document.hasFocus())
        for (var WI in sI) delete sI[WI], II._keyStates[WI] && WI !== RI.code && (SI(RI, WI) || vI(II, WI))
    }

    function vI(II, RI) {
      const sI = {
          code: RI,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        WI = QI;
      QI = sI;
      try {
        KI(RI, !1, II, sI)
      } finally {
        QI = WI
      }
    }

    function KI(II, RI, sI, WI) {
      var QI = sI._keyBindmap[II];
      QI && (rI(sI._keyStates[II], RI) && (sI._keyStates[II] = RI, QI.forEach((II => {
        (!sI.filterEvents || sI.filterEvents(WI, II)) && function(II, RI, sI, WI) {
          var QI = RI ? sI.pressCount : sI.releaseCount;
          QI[II] = (QI[II] || 0) + 1;
          var TI = sI._bindPressCount[II] || 0;
          (TI += RI ? 1 : -1) < 0 && (TI = 0);
          sI._bindPressCount[II] = TI;
          var eI = sI.state[II];
          if (rI(eI, TI)) {
            sI.state[II] = TI > 0;
            var gI = RI ? sI.down : sI.up;
            sI.disabled || gI.emit(II, WI)
          }
        }(II, RI, sI, WI)
      }))), "button" in WI || (sI.B3 && !WI.defaultPrevented && WI.preventDefault(), sI.stopPropagation && WI.stopPropagation()))
    }

    function rI(II, RI) {
      return II ? !RI : RI
    }
  },
  39822: (II, RI, sI) => {
    sI.d(RI, {
      b: () => qI,
      c: () => XI
    });
    var WI = sI(73),
      QI = sI(1825),
      TI = sI(2488),
      eI = sI(39818),
      gI = sI(744),
      MI = sI(1368),
      OI = sI.n(MI),
      lI = sI(1575);
    const AI = [cI()];

    function cI() {
      return {
        source: null,
        direction: null,
        E_: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function zI(II) {
      return AI.find((RI => null !== RI.source && RI.source === II))
    }

    function JI(II) {
      clearTimeout(II.timeout), II.source = null, II.direction = null, II.writtenAngle = null, II.E_ && (II.E_.style.rotate = "")
    }
    const qI = (0, WI.memo)((function() {
      const [, II] = (0, WI.useReducer)((II => II + 1), 0);
      return (0, QI.g)("damagedByOtherPlayer", (RI => {
        let {
          hR: sI,
          direction: WI
        } = RI;
        const QI = sI || "nonDirectional",
          TI = function(II) {
            var RI;
            const sI = null !== (RI = zI(II)) && void 0 !== RI ? RI : AI.find((II => null === II.source));
            if (sI) return sI;
            const WI = {
              source: null,
              direction: null,
              E_: null,
              timeout: void 0,
              writtenAngle: null
            };
            return AI.push(WI), WI
          }(QI);
        clearTimeout(TI.timeout), TI.source = QI, TI.direction = WI, TI.timeout = setTimeout((() => {
          JI(TI), II()
        }), 800), II()
      })), (0, TI.b)("kill", (RI => {
        let {
          killer: sI,
          victim: WI
        } = RI;
        const QI = sI.local && zI(WI.id);
        QI && (JI(QI), II())
      })), (0, WI.useEffect)((() => {
        const II = (0, eI.g)("turnDamageIndicators", XI);
        return () => {
          II(), AI.forEach(JI)
        }
      }), []), (0, lI.jsx)("div", {
        className: "DirectionalDamage",
        children: AI.map(((II, RI) => (0, lI.jsx)("div", {
          ref: RI => {
            II.E_ = RI
          },
          className: OI()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, gI.L)(II.direction),
            DamageIndicatorIdle: null === II.source
          })
        }, RI)))
      })
    }));

    function XI(II) {
      for (const RI of AI) {
        if (null === RI.source || (0, gI.L)(RI.direction)) continue;
        const sI = RI.direction - II;
        sI !== RI.writtenAngle && (RI.writtenAngle = sI, RI.E_.style.rotate = `${sI}rad`)
      }
    }
  },
  39828: (II, RI, sI) => {
    sI.d(RI, {
      d: () => rI,
      f: () => vI
    });
    var WI = sI(73),
      QI = sI(30),
      TI = sI(39818),
      eI = sI(39836),
      gI = sI(39494),
      MI = sI(39647),
      OI = sI(2452),
      lI = sI(2488),
      AI = sI(1575);
    const cI = 20 * Math.PI / 180,
      zI = new Map,
      JI = 25 * Math.PI / 180,
      qI = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        E_: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let XI = null,
      wI = null,
      EI = [];
    const kI = 2;

    function bI(II) {
      const RI = "combat" === II.kind || "explosion" === II.kind,
        sI = null !== wI && null !== II.writtenAngle && function(II, RI, sI, WI) {
          const QI = RI.width / 3.8,
            TI = (WI ? .7 : .35) * QI + 1,
            eI = (WI ? .175 : .1) * QI + 1,
            gI = RI.width / 2 - eI,
            MI = Math.sin(II),
            OI = Math.cos(II),
            lI = RI.left + RI.width / 2 + MI * gI,
            AI = RI.top + RI.height / 2 - OI * gI,
            cI = Math.abs(OI) * TI + Math.abs(MI) * eI,
            zI = Math.abs(MI) * TI + Math.abs(OI) * eI;
          return sI.some((II => lI + cI > II.left - kI && lI - cI < II.right + kI && AI + zI > II.top - kI && AI - zI < II.bottom + kI))
        }(II.writtenAngle, wI, EI, RI);
      sI !== II.away && II.E_ && (II.away = sI, II.E_.classList.toggle("SoundCueAway", sI))
    }
    let xI = 0;

    function SI(II) {
      var RI;
      clearTimeout(II.timeout), null === (RI = II.fade) || void 0 === RI || RI.cancel(), II.fade = null, II.kind = null, II.writtenAngle = null, II.away = !1, II.E_ && (II.E_.className = "SoundCue SoundCueIdle", II.E_.style.rotate = "")
    }

    function HI(II, RI) {
      var sI, WI, QI;
      const TI = performance.now();
      if (Math.abs((0, eI.u)(xI, RI)) < cI || TI - (null !== (sI = zI.get(II)) && void 0 !== sI ? sI : -1 / 0) < 250) return;
      zI.set(II, TI), null === (WI = XI) || void 0 === WI || WI();
      const gI = function(II, RI) {
          const sI = qI.find((sI => sI.kind === II && Math.abs((0, eI.u)(sI.direction, RI)) < JI));
          if (sI) return sI;
          return qI.find((II => null === II.kind)) || qI.reduce(((II, RI) => RI.shownAt < II.shownAt ? RI : II))
        }(II, RI),
        MI = gI.E_;
      MI && (clearTimeout(gI.timeout), null === (QI = gI.fade) || void 0 === QI || QI.cancel(), gI.kind = II, gI.direction = RI, gI.shownAt = TI, MI.className = `SoundCue SoundCue-${II}`, gI.away = !1, pI(gI, xI), bI(gI), gI.fade = MI.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), gI.timeout = setTimeout((() => {
        SI(gI)
      }), 1200))
    }

    function pI(II, RI) {
      const sI = II.direction - RI;
      sI !== II.writtenAngle && II.E_ && (II.writtenAngle = sI, II.E_.style.rotate = `${sI}rad`, bI(II))
    }

    function vI(II) {
      xI = II;
      for (const RI of qI) null !== RI.kind && pI(RI, II)
    }
    const KI = (0, WI.memo)((function() {
        const II = (0, WI.useRef)(null);
        return (0, WI.useEffect)((() => {
          const RI = II.current,
            sI = () => {
              const {
                anywhere: II,
                boxes: sI
              } = (0, MI.b)();
              RI.classList.toggle("SoundDirectionsHidden", II), wI = RI.getBoundingClientRect(), EI = sI;
              for (const RI of qI) bI(RI)
            };
          let WI = 0;
          const QI = () => {
            cancelAnimationFrame(WI), WI = requestAnimationFrame((() => {
              WI = requestAnimationFrame(sI)
            }))
          };
          sI(), XI = sI, window.addEventListener("resize", QI);
          const TI = (0, MI.i)(sI),
            eI = new ResizeObserver(sI);
          return eI.observe(RI), () => {
            eI.disconnect(), TI(), window.removeEventListener("resize", QI), cancelAnimationFrame(WI), XI = null, wI = null, EI = []
          }
        }), []), (0, WI.useEffect)((() => {
          const II = (0, TI.g)("turnSoundCues", vI),
            RI = (0, gI.e)(HI);
          return () => {
            RI(), II(), qI.forEach(SI), zI.clear()
          }
        }), []), (0, AI.jsx)("div", {
          ref: II,
          className: "SoundDirections",
          children: qI.map(((II, RI) => (0, AI.jsx)("div", {
            ref: RI => {
              II.E_ = RI
            },
            className: "SoundCue SoundCueIdle"
          }, RI)))
        })
      })),
      rI = (0, WI.memo)((function() {
        const {
          clientEscMenuOptions: II
        } = (0, QI.n)(["clientEscMenuOptions"]);
        return II.showSoundDirections ? (0, AI.jsxs)(AI.Fragment, {
          children: [(0, AI.jsx)(KI, {}), (0, AI.jsx)(dI, {})]
        }) : null
      })),
      dI = (0, WI.memo)((function() {
        const [II, RI] = (0, WI.useState)((() => {
          var II;
          return null === (II = OI.gameBridge.latest("localPlayerAlive")) || void 0 === II || II
        }));
        return (0, lI.b)("localPlayerAliveSet", RI), (0, MI.f)(!II), null
      }))
  },
  39647: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      f: () => gI,
      i: () => OI
    });
    var WI = sI(73);
    const QI = new Set,
      TI = new Set;

    function eI() {
      for (const II of TI) II()
    }

    function gI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, WI.useEffect)((() => II ? function() {
        const II = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return QI.add(II), eI(), () => {
          QI.delete(II) && eI()
        }
      }(RI) : void 0), [II, RI]), (0, WI.useEffect)((() => {
        II && eI()
      }), [II, sI])
    }

    function MI() {
      const II = [];
      for (const {
          element: sI
        }
        of QI) {
        var RI;
        if (null === sI) return {
          anywhere: !0,
          boxes: []
        };
        const WI = null === (RI = sI.current) || void 0 === RI ? void 0 : RI.getBoundingClientRect();
        WI && WI.width > 0 && II.push(WI)
      }
      return {
        anywhere: !1,
        boxes: II
      }
    }

    function OI(II) {
      return TI.add(II), () => {
        TI.delete(II)
      }
    }
  },
  39618: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => TI
    });
    let WI = !1;

    function QI() {
      return WI
    }

    function TI(II) {
      return WI !== II && (WI = II, !0)
    }
  },
  44277: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      startPadGameplay: () => xI
    });
    sI(44177);
    var WI = sI(44181),
      QI = sI(2944),
      TI = sI(30),
      eI = sI(42282),
      gI = sI(2835),
      MI = sI(42310),
      OI = sI(35),
      lI = sI(2854),
      AI = sI(41615),
      cI = sI(10856),
      zI = sI(44187);
    const JI = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var qI = sI(44194),
      XI = sI(10838),
      wI = sI(42313);
    const EI = II => II.padSneakToggled || !!TI.b.get("clientEscMenuOptions").crouchIsToggle && II.crouchToggled,
      kI = () => {
        const II = (() => {
          const II = (0, cI.d)();
          let RI = JI;
          const sI = new zI.c;
          let WI = !1,
            QI = 0;
          const TI = () => {
            const sI = performance.now(),
              TI = 0 === QI ? 0 : sI - QI;
            if (QI = sI, !WI) return II.discardPending(), null;
            const eI = (0, zI.k)(RI, TI),
              gI = II.drainLookDelta(),
              MI = (0, AI.i)();
            return {
              jB: (eI.jB + gI.jB) * MI,
              YB: (eI.YB + gI.YB) * MI
            }
          };
          return {
            update: (II, QI, eI, gI) => {
              II.camera.mII !== TI && (II.camera.mII = TI), WI = !0, RI = (0, zI.n)(sI, QI, eI, gI, performance.now())
            },
            release: () => {
              WI = !1, RI = JI, sI.reset()
            },
            uninstall: II => {
              II.camera.mII === TI && (II.camera.mII = null)
            }
          }
        })();
        return {
          update: (RI, sI, WI) => {
            II.update((0, lI.h)(), RI, sI, WI)
          },
          release: II.release,
          uninstall: () => {
            const RI = (0, lI.h)();
            RI && II.uninstall(RI)
          }
        }
      };
    var bI = sI(44192);
    sI(40862), sI(10735);
    sI(10761).e;
    const xI = () => {
      const II = (0, bI.e)((() => {
          const II = {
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
            bodies: () => (0, eI.b)(),
            look: kI(),
            move: (RI, sI) => {
              const WI = (0, lI.h)(),
                QI = WI.zK.YQI();
              if (II.x = RI.x, II.y = RI.y, II.magnitude = RI.magnitude, II.headingOffset = RI.headingOffset, II.jumpHeld = RI.jumpHeld, RI.jumpPressed && (II.jumpPressedSinceTick = !0), II.running = RI.running, II.sprintHeld = RI.sprintHeld, sI) {
                const RI = (0, qI.g)({
                  ...sI,
                  descending: WI.zK.aWI(WI.pU).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!WI.vx.canCrouch,
                  toggled: EI(QI)
                });
                II.crouchHeld = RI.crouchHeld, QI.padSneakToggled = RI.toggled, QI.crouchToggled = !1, (0, XI.e)(RI.toggled)
              }
              QI.gamepad = II
            },
            stopMoving: () => {
              var RI;
              Object.assign(II, {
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
              const sI = null === (RI = (0, lI.h)()) || void 0 === RI ? void 0 : RI.zK.YQI();
              (null === sI || void 0 === sI ? void 0 : sI.gamepad) === II && (sI.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: II => {
              const RI = (0, lI.h)(),
                sI = null === RI || void 0 === RI ? void 0 : RI.zK.YQI();
              "touch" === II ? ((0, XI.e)(!1), null !== sI && void 0 !== sI && sI.padSneakToggled && (sI.padSneakToggled = !1, sI.isTouchscreen && !sI.gamepad && RI.zK.JQI(RI.pU).setCrouching(!!RI.vx.canCrouch && sI.touchCrouch))) : "gamepad" === II && sI && (0, XI.e)(EI(sI))
            },
            hasPlayer: () => {
              var II;
              return !(null === (II = (0, lI.h)()) || void 0 === II || !II.pU)
            },
            isPlayerDead: () => {
              var II;
              const RI = (0, lI.h)();
              return !1 === (null === (II = RI.zK.iQI(RI.pU)) || void 0 === II ? void 0 : II.isAlive)
            },
            isReplayMode: () => {
              var II, RI;
              return !(null === (II = (0, lI.d)()) || void 0 === II || null === (RI = II.client) || void 0 === RI || !RI.isReplayMode())
            },
            isFreeCameraOn: () => {
              var II, RI, sI;
              return !(null === (II = (0, lI.d)()) || void 0 === II || null === (RI = II.client) || void 0 === RI || null === (sI = RI.freeCameraController) || void 0 === sI || !sI.isEnabled())
            },
            targetsBlock: () => !!(0, lI.h)().EWI,
            selectedSlotEmpty: () => {
              var II;
              const RI = (0, lI.h)();
              return !(null !== (II = RI.zK.XQI(RI.pU)) && void 0 !== II && II.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const II = (0, lI.h)().vx;
              return !!II.creative && !!II.canPickBlocks
            },
            zoomAllowed: () => !!(0, lI.h)().vx.canUseZoomKey,
            scrollHotbar: II => {
              OI.m.QA("ScrollInventorySlot", II)
            },
            hasFullInventory: () => (0, MI.b)((0, lI.h)()),
            hasLobbyTab: () => (0, wI.e)((0, lI.h)().vx),
            contextActionInputs: () => {
              var II, RI, sI, WI;
              const QI = (0, lI.h)();
              return {
                holdingGun: !(null === (II = QI.zK.mQI(QI.pU)) || void 0 === II || null === (RI = II.Av) || void 0 === RI || !RI.isGun()),
                customButtons: null !== (sI = QI.vx.customButtons) && void 0 !== sI ? sI : null,
                touchscreenActionButton: null !== (WI = QI.vx.touchscreenActionButton) && void 0 !== WI ? WI : null
              }
            },
            pressTouchButton: II => {
              (0, gI.sendColyMessage)(QI.Nj, II)
            }
          }
        })()),
        RI = (0, WI.b)(),
        sI = null,
        TI = null;
      return () => {
        II(), RI(), null === sI || void 0 === sI || sI(), null === TI || void 0 === TI || TI()
      }
    }
  },
  39836: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      f: () => zI,
      g: () => cI,
      h: () => eI,
      j: () => qI,
      n: () => AI,
      o: () => MI,
      r: () => XI,
      t: () => OI,
      u: () => gI,
      x: () => lI
    });
    const WI = Math.PI / 2 - .001,
      QI = 2 * Math.PI,
      TI = 1e-9;

    function eI(II, RI) {
      RI.heading = II.heading, RI.pitch = II.pitch
    }

    function gI(II, RI) {
      const sI = RI - II;
      return sI - QI * Math.floor((sI + Math.PI) / QI)
    }

    function MI(II, RI, sI) {
      return II + gI(II, RI) * sI
    }

    function OI(II) {
      if (!Number.isFinite(II)) return II;
      const RI = II - QI * Math.floor(II / QI);
      return RI < QI ? RI : 0
    }

    function lI(II, RI) {
      return II + gI(II, RI)
    }

    function AI(II) {
      return II < .5 ? 4 * II * II * II : 1 - (-2 * II + 2) ** 3 / 2
    }

    function cI(II) {
      return Math.max(-WI, Math.min(WI, II))
    }

    function zI(II, RI, sI) {
      const WI = Math.cos(RI);
      return sI[0] = WI * Math.sin(II), sI[1] = -Math.sin(RI), sI[2] = WI * Math.cos(II), sI
    }

    function JI(II, RI, sI, WI) {
      const QI = Math.sqrt(II * II + sI * sI);
      return QI < TI && Math.abs(RI) < TI || (QI >= TI && (WI.heading = Math.atan2(II, sI)), WI.pitch = cI(Math.atan2(-RI, QI) + 0)), WI
    }

    function qI(II, RI) {
      return JI(II[0], II[1], II[2], RI)
    }

    function XI(II, RI, sI) {
      return JI(RI[0] - II[0], RI[1] - II[1], RI[2] - II[2], sI)
    }
  },
  39613: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI
    });
    var WI = sI(406),
      QI = sI(30),
      TI = sI(39618),
      eI = sI(2068),
      gI = sI(2421);

    function MI(II, RI) {
      var sI, MI, OI;
      if (!QI.b.get("isKeydownEnabled") || II.repeat) return;
      const lI = II.code;
      "Escape" === II.key ? (0, eI.d)(II) : null !== (sI = gI.w.OpenSettings) && void 0 !== sI && sI.includes(lI) ? (0, eI.D)(II, WI.p.SETTINGS) : null !== (MI = gI.w.OpenCharacterCustomization) && void 0 !== MI && MI.includes(lI) ? (0, TI.d)() || (0, eI.D)(II, WI.p.CUSTOMISATION, RI()) : null !== (OI = gI.w.ShowDebugOverlay) && void 0 !== OI && OI.includes(lI) && QI.b.set({
        showDebugOverlay: !QI.b.get("showDebugOverlay")
      })
    }
  },
  39962: (II, RI, sI) => {
    sI.d(RI, {
      e: () => zI,
      g: () => cI,
      h: () => lI,
      k: () => AI
    });
    const WI = "Plugin|SeasonPass|RewardsCredited",
      QI = 40;
    var TI = sI(11300),
      eI = sI(39967),
      gI = sI(3999),
      MI = sI(35);
    let OI = null;

    function lI(II) {
      OI = II
    }

    function AI() {
      const II = OI;
      return OI = null, II
    }

    function cI(II) {
      return "refetchCode" === II || "devDownloadJson" === II || II.startsWith("Plugin")
    }

    function zI(II, RI) {
      if ("refetchCode" !== II)
        if ("Plugin|WorldBuilder|WorldLinked" !== II)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== II)
            if (II !== eI.f)
              if (II !== WI)
                if (II !== TI.e) Promise.all([sI.e(130), sI.e(131), sI.e(127), sI.e(128), sI.e(273)]).then((() => sI(56401))).then((sI => {
                  let {
                    runClientGameMessage: WI
                  } = sI;
                  WI(II, RI)
                })).catch((RI => {
                  console.error(`Game message ${II} failed`, RI)
                }));
                else {
                  const WI = (0, TI.b)(RI);
                  if (null === WI) return;
                  Promise.all([sI.e(222), sI.e(221)]).then((() => sI(11269))).then((II => {
                    let {
                      openRankBenefitPopup: RI
                    } = II;
                    RI(WI)
                  })).catch((RI => {
                    console.error(`Game message ${II} failed`, RI)
                  }))
                }
      else {
        const WI = function(II) {
          if (!Array.isArray(II)) return null;
          const RI = II.filter((II => "string" === typeof(null === II || void 0 === II ? void 0 : II.name) && "number" === typeof(null === II || void 0 === II ? void 0 : II.amount))).slice(0, QI).map((II => {
            let {
              name: RI,
              amount: sI
            } = II;
            return {
              name: RI,
              amount: sI
            }
          }));
          return RI.length > 0 ? RI : null
        }(RI);
        if (null === WI) return;
        sI.e(655).then((() => sI(56394))).then((II => {
          let {
            openSeasonPassRewardsCreditedPopup: RI
          } = II;
          RI(WI)
        })).catch((RI => {
          console.error(`Game message ${II} failed`, RI)
        }))
      } else(0, gI.d)() && Promise.all([sI.e(277), sI.e(337), sI.e(250)]).then((() => sI(44506))).then((II => {
        let {
          achievementClientState: sI
        } = II;
        sI.applyServerMessage(RI)
      })).catch((II => {
        console.error("Achievements message failed", II)
      }));
      else MI.m.QA("showPetUi", RI);
      else MI.m.QA("WorldLinkedSchematic", RI);
      else MI.m.QA("refetchCode")
    }
  },
  39967: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      f: () => WI,
      j: () => gI
    });
    const WI = "Plugin|Achievements",
      QI = 8,
      TI = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function eI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function gI(II) {
      return eI(II) && TI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11300: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      c: () => eI,
      e: () => WI
    });
    const WI = "Plugin|RankBenefits|Popup",
      QI = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      TI = 32,
      eI = 4e3,
      gI = 200;

    function MI(II) {
      if ("object" !== typeof II || null === II) return null;
      const {
        benefit: RI,
        titleKey: sI,
        textKey: WI,
        params: eI,
        lapsed: MI,
        textKeyNoPurchase: OI,
        details: lI,
        noteKey: AI,
        onlyWhereSold: cI,
        limitLine: zI
      } = II;
      if (JI = RI, !QI.includes(JI) || "string" !== typeof sI || "string" !== typeof WI || "boolean" !== typeof MI) return null;
      var JI;
      const qI = {};
      if ("object" === typeof eI && null !== eI)
        for (const [QI, TI] of Object.entries(eI)) "string" !== typeof TI && "number" !== typeof TI || (qI[QI] = TI);
      const XI = Array.isArray(lI) ? lI.filter((II => "string" === typeof II)).slice(0, TI) : [];
      return {
        benefit: RI,
        titleKey: sI,
        textKey: WI,
        params: qI,
        lapsed: MI,
        ..."string" === typeof OI ? {
          textKeyNoPurchase: OI
        } : {},
        ...XI.length > 0 ? {
          details: XI
        } : {},
        ..."string" === typeof AI ? {
          noteKey: AI
        } : {},
        ...!0 === cI ? {
          onlyWhereSold: cI
        } : {},
        ..."string" === typeof zI && "" !== zI ? {
          limitLine: zI.slice(0, gI)
        } : {}
      }
    }
  },
  42213: (II, RI, sI) => {
    function WI(II, RI, sI, WI, QI) {
      var TI = {};
      return Object.keys(WI).forEach((function(II) {
        TI[II] = WI[II]
      })), TI.enumerable = !!TI.enumerable, TI.configurable = !!TI.configurable, ("value" in TI || TI.initializer) && (TI.writable = !0), TI = sI.slice().reverse().reduce((function(sI, WI) {
        return WI(II, RI, sI) || sI
      }), TI), QI && void 0 !== TI.initializer && (TI.value = TI.initializer ? TI.initializer.call(QI) : void 0, TI.initializer = void 0), void 0 === TI.initializer && (Object.defineProperty(II, RI, TI), TI = null), TI
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  42209: (II, RI, sI) => {
    function WI(II, RI, sI, WI) {
      sI && Object.defineProperty(II, RI, {
        enumerable: sI.enumerable,
        configurable: sI.configurable,
        writable: sI.writable,
        value: sI.initializer ? sI.initializer.call(WI) : void 0
      })
    }
    sI.d(RI, {
      b: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);