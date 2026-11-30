export const id = 262;
export const ids = [262];
export const modules = {
  41208: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => PC
    });
    var oC = lC(3009);
    let aC = null;

    function PC(CC) {
      return null !== aC && CC === aC
    }

    function AC() {
      this.ZN = !1, this.stopPropagation = !1, this.FN = !1, this.disabled = !1
    }
    class KC {
      constructor(CC, DC) {
        this.version = "0.7.0";
        var lC = Object.assign({}, new AC, DC || {});
        this.element = CC || document, this.ZN = !!lC.ZN, this.stopPropagation = !!lC.stopPropagation, this.FN = !!lC.FN, this.disabled = !!lC.disabled, this.filterEvents = (CC, DC) => !0, this.ignoreEvent = CC => !1, this.down = new oC.EventEmitter, this.up = new oC.EventEmitter, this.state = {}, this.mN = {
          dx: 0,
          dy: 0,
          OlC: 0,
          VlC: 0,
          HlC: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? vC(this) : document.addEventListener("DOMContentLoaded", (CC => {
          vC(this)
        }), {
          once: !0
        })
      }
      bind(CC) {
        for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
        lC.forEach((DC => {
          var lC = this._keyBindmap[DC] || [];
          lC.includes(CC) || (lC.push(CC), this._keyBindmap[DC] = lC)
        })), this.state[CC] = !!this.state[CC], this.pressCount[CC] = this.pressCount[CC] || 0, this.releaseCount[CC] = this.releaseCount[CC] || 0
      }
      unbind(CC) {
        for (var DC in this._keyBindmap) {
          var lC = this._keyBindmap[DC],
            oC = lC.indexOf(CC);
          oC > -1 && lC.splice(oC, 1)
        }
      }
      getBindings() {
        var CC = {};
        for (var DC in this._keyBindmap) {
          this._keyBindmap[DC].forEach((lC => {
            CC[lC] = CC[lC] || [], CC[lC].push(DC)
          }))
        }
        return CC
      }
      jc() {
        LC(this.mN), LC(this.pressCount), LC(this.releaseCount)
      }
    }

    function LC(CC) {
      for (var DC in CC) CC[DC] = 0
    }

    function vC(CC) {
      window.addEventListener("keydown", yC.bind(null, CC, !0), !1), window.addEventListener("keyup", yC.bind(null, CC, !1), !1);
      var DC = {
        passive: !0
      };
      CC.element.addEventListener("touchstart", kC.bind(void 0, CC), {
        passive: !1
      }), CC.element.addEventListener("touchend", rC.bind(void 0, CC), DC), CC.element.addEventListener("mousedown", iC.bind(null, CC, !0), DC), window.document.addEventListener("mouseup", iC.bind(null, CC, !1), DC), CC.element.addEventListener("touchmove", XC.bind(null, CC), DC), CC.element.addEventListener("mousemove", XC.bind(null, CC), DC), window.PointerEvent, CC.element.addEventListener("wheel", RC.bind(null, CC), DC), CC.element.addEventListener("contextmenu", EC.bind(null, CC), !1), window.addEventListener("blur", wC.bind(null, CC), !1)
    }
    var bC = 0,
      cC = 0,
      hC = null;

    function kC(CC, DC) {
      DC.preventDefault(), QC(DC)
    }

    function QC(CC) {
      let DC = !1;
      for (let lC = 0; lC < CC.touches.length; ++lC)
        if (CC.touches[lC].identifier === hC) {
          DC = !0;
          break
        } if (!DC) {
        const DC = CC.changedTouches[0];
        bC = DC.clientX, cC = DC.clientY, hC = DC.identifier
      }
    }

    function rC(CC, DC) {
      for (var lC = DC.changedTouches, oC = 0; oC < lC.length; ++oC) lC[oC].identifier === hC && (hC = null)
    }

    function yC(CC, DC, lC) {
      if (!CC.ignoreEvent(lC)) try {
        uC(CC, lC), DC && lC.isTrusted && !lC.repeat && CC._keyStates[lC.code] && jC(CC, lC.code)
      } finally {
        SC(lC.code, DC, CC, lC)
      }
    }

    function iC(CC, DC, lC) {
      if (!CC.ignoreEvent(lC)) try {
        uC(CC, lC)
      } finally {
        ! function(CC, DC, lC) {
          if ("pointerId" in lC)
            if (DC) {
              if (null !== CC._touches.currID) return;
              CC._touches.currID = lC.pointerId
            } else {
              if (CC._touches.currID !== lC.pointerId) return;
              CC._touches.currID = null
            } var oC = "button" in lC ? lC.button + 1 : 1;
          SC("Mouse" + oC, DC, CC, lC)
        }(CC, DC, lC)
      }
    }

    function XC(CC, DC) {
      var lC = DC.movementX || DC.mozMovementX || 0,
        oC = DC.movementY || DC.mozMovementY || 0;
      if (DC.touches && 0 === (lC | oC)) {
        var aC = function(CC) {
          QC(CC);
          for (let DC = 0; DC < CC.changedTouches.length; ++DC)
            if (CC.changedTouches[DC].identifier == hC) {
              const lC = CC.changedTouches[DC],
                oC = [lC.clientX - bC, lC.clientY - cC];
              return bC = lC.clientX, cC = lC.clientY, oC
            } return console.error(`Did not find touch id ${hC}`), [0, 0]
        }(DC);
        lC = aC[0], oC = aC[1]
      }
      CC.mN.dx += lC, CC.mN.dy += oC
    }

    function RC(CC, DC) {
      uC(CC, DC);
      var lC = 1;
      switch (DC.deltaMode) {
        case 0:
          lC = 1;
          break;
        case 1:
          lC = 12;
          break;
        case 2:
          lC = CC.element.clientHeight || window.innerHeight
      }
      CC.mN.OlC += (DC.deltaX || 0) * lC, CC.mN.VlC += (DC.deltaY || 0) * lC, CC.mN.HlC += (DC.deltaZ || 0) * lC
    }

    function EC(CC, DC) {
      if (!CC.FN) return DC.preventDefault(), !1
    }
    var xC = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function nC(CC, DC) {
      return !!CC[xC[DC]] || ("AltRight" === DC || "ControlLeft" === DC) && "function" === typeof CC.getModifierState && !0 === CC.getModifierState("AltGraph")
    }

    function wC(CC, DC) {
      for (var lC in CC._modifiersHeldThroughBlur = {}, xC) CC._keyStates[lC] && (CC._modifiersHeldThroughBlur[lC] = !0);
      DC && DC.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (CC) {
          return !0
        }
      }() && (clearTimeout(CC._blurRelease), CC._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var DC in CC._modifiersHeldThroughBlur = {}, CC._keyStates) CC._keyStates[DC] && !/^Mouse\d/.test(DC) && jC(CC, DC)
      }), 0))
    }

    function uC(CC, DC) {
      var lC = CC._modifiersHeldThroughBlur;
      if (lC && DC.isTrusted && document.hasFocus())
        for (var oC in lC) delete lC[oC], CC._keyStates[oC] && oC !== DC.code && (nC(DC, oC) || jC(CC, oC))
    }

    function jC(CC, DC) {
      const lC = {
          code: DC,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        oC = aC;
      aC = lC;
      try {
        SC(DC, !1, CC, lC)
      } finally {
        aC = oC
      }
    }

    function SC(CC, DC, lC, oC) {
      var aC = lC._keyBindmap[CC];
      aC && (BC(lC._keyStates[CC], DC) && (lC._keyStates[CC] = DC, aC.forEach((CC => {
        (!lC.filterEvents || lC.filterEvents(oC, CC)) && function(CC, DC, lC, oC) {
          var aC = DC ? lC.pressCount : lC.releaseCount;
          aC[CC] = (aC[CC] || 0) + 1;
          var PC = lC._bindPressCount[CC] || 0;
          (PC += DC ? 1 : -1) < 0 && (PC = 0);
          lC._bindPressCount[CC] = PC;
          var AC = lC.state[CC];
          if (BC(AC, PC)) {
            lC.state[CC] = PC > 0;
            var KC = DC ? lC.down : lC.up;
            lC.disabled || KC.emit(CC, oC)
          }
        }(CC, DC, lC, oC)
      }))), "button" in oC || (lC.ZN && !oC.defaultPrevented && oC.preventDefault(), lC.stopPropagation && oC.stopPropagation()))
    }

    function BC(CC, DC) {
      return CC ? !DC : DC
    }
  },
  38794: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => rC,
      e: () => yC
    });
    var oC = lC(81),
      aC = lC(1692),
      PC = lC(2256),
      AC = lC(38785),
      KC = lC(702),
      LC = lC(1214),
      vC = lC.n(LC),
      bC = lC(1431);
    const cC = [hC()];

    function hC() {
      return {
        source: null,
        direction: null,
        hG: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function kC(CC) {
      return cC.find((DC => null !== DC.source && DC.source === CC))
    }

    function QC(CC) {
      clearTimeout(CC.timeout), CC.source = null, CC.direction = null, CC.writtenAngle = null, CC.hG && (CC.hG.style.rotate = "")
    }
    const rC = (0, oC.memo)((function() {
      const [, CC] = (0, oC.useReducer)((CC => CC + 1), 0);
      return (0, aC.h)("damagedByOtherPlayer", (DC => {
        let {
          ro: lC,
          direction: oC
        } = DC;
        const aC = lC || "nonDirectional",
          PC = function(CC) {
            var DC;
            const lC = null !== (DC = kC(CC)) && void 0 !== DC ? DC : cC.find((CC => null === CC.source));
            if (lC) return lC;
            const oC = {
              source: null,
              direction: null,
              hG: null,
              timeout: void 0,
              writtenAngle: null
            };
            return cC.push(oC), oC
          }(aC);
        clearTimeout(PC.timeout), PC.source = aC, PC.direction = oC, PC.timeout = setTimeout((() => {
          QC(PC), CC()
        }), 800), CC()
      })), (0, PC.c)("kill", (DC => {
        let {
          killer: lC,
          victim: oC
        } = DC;
        const aC = lC.local && kC(oC.id);
        aC && (QC(aC), CC())
      })), (0, oC.useEffect)((() => {
        const CC = (0, AC.d)("turnDamageIndicators", yC);
        return () => {
          CC(), cC.forEach(QC)
        }
      }), []), (0, bC.jsx)("div", {
        className: "DirectionalDamage",
        children: cC.map(((CC, DC) => (0, bC.jsx)("div", {
          ref: DC => {
            CC.hG = DC
          },
          className: vC()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, KC.O)(CC.direction),
            DamageIndicatorIdle: null === CC.source
          })
        }, DC)))
      })
    }));

    function yC(CC) {
      for (const DC of cC) {
        if (null === DC.source || (0, KC.O)(DC.direction)) continue;
        const lC = DC.direction - CC;
        lC !== DC.writtenAngle && (DC.writtenAngle = lC, DC.hG.style.rotate = `${lC}rad`)
      }
    }
  },
  38802: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => BC,
      g: () => jC
    });
    var oC = lC(81),
      aC = lC(22),
      PC = lC(38785),
      AC = lC(38804),
      KC = lC(38529),
      LC = lC(38660),
      vC = lC(2215),
      bC = lC(2256),
      cC = lC(1431);
    const hC = 20 * Math.PI / 180,
      kC = new Map,
      QC = 25 * Math.PI / 180,
      rC = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        hG: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let yC = null,
      iC = null,
      XC = [];
    const RC = 2;

    function EC(CC) {
      const DC = "combat" === CC.kind || "explosion" === CC.kind,
        lC = null !== iC && null !== CC.writtenAngle && function(CC, DC, lC, oC) {
          const aC = DC.width / 3.8,
            PC = (oC ? .7 : .35) * aC + 1,
            AC = (oC ? .175 : .1) * aC + 1,
            KC = DC.width / 2 - AC,
            LC = Math.sin(CC),
            vC = Math.cos(CC),
            bC = DC.left + DC.width / 2 + LC * KC,
            cC = DC.top + DC.height / 2 - vC * KC,
            hC = Math.abs(vC) * PC + Math.abs(LC) * AC,
            kC = Math.abs(LC) * PC + Math.abs(vC) * AC;
          return lC.some((CC => bC + hC > CC.left - RC && bC - hC < CC.right + RC && cC + kC > CC.top - RC && cC - kC < CC.bottom + RC))
        }(CC.writtenAngle, iC, XC, DC);
      lC !== CC.away && CC.hG && (CC.away = lC, CC.hG.classList.toggle("SoundCueAway", lC))
    }
    let xC = 0;

    function nC(CC) {
      var DC;
      clearTimeout(CC.timeout), null === (DC = CC.fade) || void 0 === DC || DC.cancel(), CC.fade = null, CC.kind = null, CC.writtenAngle = null, CC.away = !1, CC.hG && (CC.hG.className = "SoundCue SoundCueIdle", CC.hG.style.rotate = "")
    }

    function wC(CC, DC) {
      var lC, oC, aC;
      const PC = performance.now();
      if (Math.abs((0, AC.y)(xC, DC)) < hC || PC - (null !== (lC = kC.get(CC)) && void 0 !== lC ? lC : -1 / 0) < 250) return;
      kC.set(CC, PC), null === (oC = yC) || void 0 === oC || oC();
      const KC = function(CC, DC) {
          const lC = rC.find((lC => lC.kind === CC && Math.abs((0, AC.y)(lC.direction, DC)) < QC));
          if (lC) return lC;
          return rC.find((CC => null === CC.kind)) || rC.reduce(((CC, DC) => DC.shownAt < CC.shownAt ? DC : CC))
        }(CC, DC),
        LC = KC.hG;
      LC && (clearTimeout(KC.timeout), null === (aC = KC.fade) || void 0 === aC || aC.cancel(), KC.kind = CC, KC.direction = DC, KC.shownAt = PC, LC.className = `SoundCue SoundCue-${CC}`, KC.away = !1, uC(KC, xC), EC(KC), KC.fade = LC.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), KC.timeout = setTimeout((() => {
        nC(KC)
      }), 1200))
    }

    function uC(CC, DC) {
      const lC = CC.direction - DC;
      lC !== CC.writtenAngle && CC.hG && (CC.writtenAngle = lC, CC.hG.style.rotate = `${lC}rad`, EC(CC))
    }

    function jC(CC) {
      xC = CC;
      for (const DC of rC) null !== DC.kind && uC(DC, CC)
    }
    const SC = (0, oC.memo)((function() {
        const CC = (0, oC.useRef)(null);
        return (0, oC.useEffect)((() => {
          const DC = CC.current,
            lC = () => {
              const {
                anywhere: CC,
                boxes: lC
              } = (0, LC.d)();
              DC.classList.toggle("SoundDirectionsHidden", CC), iC = DC.getBoundingClientRect(), XC = lC;
              for (const DC of rC) EC(DC)
            };
          let oC = 0;
          const aC = () => {
            cancelAnimationFrame(oC), oC = requestAnimationFrame((() => {
              oC = requestAnimationFrame(lC)
            }))
          };
          lC(), yC = lC, window.addEventListener("resize", aC);
          const PC = (0, LC.h)(lC),
            AC = new ResizeObserver(lC);
          return AC.observe(DC), () => {
            AC.disconnect(), PC(), window.removeEventListener("resize", aC), cancelAnimationFrame(oC), yC = null, iC = null, XC = []
          }
        }), []), (0, oC.useEffect)((() => {
          const CC = (0, PC.d)("turnSoundCues", jC),
            DC = (0, KC.b)(wC);
          return () => {
            DC(), CC(), rC.forEach(nC), kC.clear()
          }
        }), []), (0, cC.jsx)("div", {
          ref: CC,
          className: "SoundDirections",
          children: rC.map(((CC, DC) => (0, cC.jsx)("div", {
            ref: DC => {
              CC.hG = DC
            },
            className: "SoundCue SoundCueIdle"
          }, DC)))
        })
      })),
      BC = (0, oC.memo)((function() {
        const {
          clientEscMenuOptions: CC
        } = (0, aC.n)(["clientEscMenuOptions"]);
        return CC.showSoundDirections ? (0, cC.jsxs)(cC.Fragment, {
          children: [(0, cC.jsx)(SC, {}), (0, cC.jsx)(sC, {})]
        }) : null
      })),
      sC = (0, oC.memo)((function() {
        const [CC, DC] = (0, oC.useState)((() => {
          var CC;
          return null === (CC = vC.gameBridge.latest("localPlayerAlive")) || void 0 === CC || CC
        }));
        return (0, bC.c)("localPlayerAliveSet", DC), (0, LC.f)(!CC), null
      }))
  },
  38660: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      f: () => KC,
      h: () => vC
    });
    var oC = lC(81);
    const aC = new Set,
      PC = new Set;

    function AC() {
      for (const CC of PC) CC()
    }

    function KC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, oC.useEffect)((() => CC ? function() {
        const CC = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return aC.add(CC), AC(), () => {
          aC.delete(CC) && AC()
        }
      }(DC) : void 0), [CC, DC]), (0, oC.useEffect)((() => {
        CC && AC()
      }), [CC, lC])
    }

    function LC() {
      const CC = [];
      for (const {
          element: lC
        }
        of aC) {
        var DC;
        if (null === lC) return {
          anywhere: !0,
          boxes: []
        };
        const oC = null === (DC = lC.current) || void 0 === DC ? void 0 : DC.getBoundingClientRect();
        oC && oC.width > 0 && CC.push(oC)
      }
      return {
        anywhere: !1,
        boxes: CC
      }
    }

    function vC(CC) {
      return PC.add(CC), () => {
        PC.delete(CC)
      }
    }
  },
  38638: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      g: () => PC
    });
    let oC = !1;

    function aC() {
      return oC
    }

    function PC(CC) {
      return oC !== CC && (oC = CC, !0)
    }
  },
  43177: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      startPadGameplay: () => xC
    });
    lC(43067);
    var oC = lC(43072),
      aC = lC(2656),
      PC = lC(22),
      AC = lC(41175),
      KC = lC(2536),
      LC = lC(41202),
      vC = lC(29),
      bC = lC(2551),
      cC = lC(40506),
      hC = lC(10238),
      kC = lC(43075);
    const QC = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var rC = lC(43097),
      yC = lC(10216),
      iC = lC(41204);
    const XC = CC => CC.padSneakToggled || !!PC.e.get("clientEscMenuOptions").crouchIsToggle && CC.crouchToggled,
      RC = () => {
        const CC = (() => {
          const CC = (0, hC.b)();
          let DC = QC;
          const lC = new kC.e;
          let oC = !1,
            aC = 0;
          const PC = () => {
            const lC = performance.now(),
              PC = 0 === aC ? 0 : lC - aC;
            if (aC = lC, !oC) return CC.discardPending(), null;
            const AC = (0, kC.l)(DC, PC),
              KC = CC.drainLookDelta(),
              LC = (0, cC.e)();
            return {
              mJ: (AC.mJ + KC.mJ) * LC,
              GJ: (AC.GJ + KC.GJ) * LC
            }
          };
          return {
            update: (CC, aC, AC, KC) => {
              CC.camera.M_ !== PC && (CC.camera.M_ = PC), oC = !0, DC = (0, kC.n)(lC, aC, AC, KC, performance.now())
            },
            release: () => {
              oC = !1, DC = QC, lC.reset()
            },
            uninstall: CC => {
              CC.camera.M_ === PC && (CC.camera.M_ = null)
            }
          }
        })();
        return {
          update: (DC, lC, oC) => {
            CC.update((0, bC.e)(), DC, lC, oC)
          },
          release: CC.release,
          uninstall: () => {
            const DC = (0, bC.e)();
            DC && CC.uninstall(DC)
          }
        }
      };
    var EC = lC(43089);
    lC(39772), lC(10130);
    lC(10139).c;
    const xC = () => {
      const CC = (0, EC.b)((() => {
          const CC = {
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
            bodies: () => (0, AC.d)(),
            look: RC(),
            move: (DC, lC) => {
              const oC = (0, bC.e)(),
                aC = oC.iZ.UoC();
              if (CC.x = DC.x, CC.y = DC.y, CC.magnitude = DC.magnitude, CC.headingOffset = DC.headingOffset, CC.jumpHeld = DC.jumpHeld, DC.jumpPressed && (CC.jumpPressedSinceTick = !0), CC.running = DC.running, CC.sprintHeld = DC.sprintHeld, lC) {
                const DC = (0, rC.f)({
                  ...lC,
                  descending: oC.iZ.qlC(oC.GV).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!oC.vx.canCrouch,
                  toggled: XC(aC)
                });
                CC.crouchHeld = DC.crouchHeld, aC.padSneakToggled = DC.toggled, aC.crouchToggled = !1, (0, yC.d)(DC.toggled)
              }
              aC.gamepad = CC
            },
            stopMoving: () => {
              var DC;
              Object.assign(CC, {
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
              const lC = null === (DC = (0, bC.e)()) || void 0 === DC ? void 0 : DC.iZ.UoC();
              (null === lC || void 0 === lC ? void 0 : lC.gamepad) === CC && (lC.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: CC => {
              const DC = (0, bC.e)(),
                lC = null === DC || void 0 === DC ? void 0 : DC.iZ.UoC();
              "touch" === CC ? ((0, yC.d)(!1), null !== lC && void 0 !== lC && lC.padSneakToggled && (lC.padSneakToggled = !1, lC.isTouchscreen && !lC.gamepad && DC.iZ.ooC(DC.GV).setCrouching(!!DC.vx.canCrouch && lC.touchCrouch))) : "gamepad" === CC && lC && (0, yC.d)(XC(lC))
            },
            hasPlayer: () => {
              var CC;
              return !(null === (CC = (0, bC.e)()) || void 0 === CC || !CC.GV)
            },
            isPlayerDead: () => {
              var CC;
              const DC = (0, bC.e)();
              return !1 === (null === (CC = DC.iZ.woC(DC.GV)) || void 0 === CC ? void 0 : CC.isAlive)
            },
            isReplayMode: () => {
              var CC, DC;
              return !(null === (CC = (0, bC.d)()) || void 0 === CC || null === (DC = CC.client) || void 0 === DC || !DC.isReplayMode())
            },
            isFreeCameraOn: () => {
              var CC, DC, lC;
              return !(null === (CC = (0, bC.d)()) || void 0 === CC || null === (DC = CC.client) || void 0 === DC || null === (lC = DC.freeCameraController) || void 0 === lC || !lC.isEnabled())
            },
            targetsBlock: () => !!(0, bC.e)().KlC,
            selectedSlotEmpty: () => {
              var CC;
              const DC = (0, bC.e)();
              return !(null !== (CC = DC.iZ.PoC(DC.GV)) && void 0 !== CC && CC.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const CC = (0, bC.e)().vx;
              return !!CC.creative && !!CC.canPickBlocks
            },
            zoomAllowed: () => !!(0, bC.e)().vx.canUseZoomKey,
            scrollHotbar: CC => {
              vC.h.zb("ScrollInventorySlot", CC)
            },
            hasFullInventory: () => (0, LC.e)((0, bC.e)()),
            hasLobbyTab: () => (0, iC.d)((0, bC.e)().vx),
            contextActionInputs: () => {
              var CC, DC, lC, oC;
              const aC = (0, bC.e)();
              return {
                holdingGun: !(null === (CC = aC.iZ.uoC(aC.GV)) || void 0 === CC || null === (DC = CC.qB) || void 0 === DC || !DC.isGun()),
                customButtons: null !== (lC = aC.vx.customButtons) && void 0 !== lC ? lC : null,
                touchscreenActionButton: null !== (oC = aC.vx.touchscreenActionButton) && void 0 !== oC ? oC : null
              }
            },
            pressTouchButton: CC => {
              (0, KC.sendColyMessage)(aC.ek, CC)
            }
          }
        })()),
        DC = (0, oC.c)(),
        lC = null,
        PC = null;
      return () => {
        CC(), DC(), null === lC || void 0 === lC || lC(), null === PC || void 0 === PC || PC()
      }
    }
  },
  38804: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => bC,
      c: () => oC,
      f: () => kC,
      i: () => hC,
      j: () => AC,
      m: () => rC,
      n: () => cC,
      o: () => LC,
      s: () => yC,
      v: () => vC,
      y: () => KC
    });
    const oC = Math.PI / 2 - .001,
      aC = 2 * Math.PI,
      PC = 1e-9;

    function AC(CC, DC) {
      DC.heading = CC.heading, DC.pitch = CC.pitch
    }

    function KC(CC, DC) {
      const lC = DC - CC;
      return lC - aC * Math.floor((lC + Math.PI) / aC)
    }

    function LC(CC, DC, lC) {
      return CC + KC(CC, DC) * lC
    }

    function vC(CC) {
      if (!Number.isFinite(CC)) return CC;
      const DC = CC - aC * Math.floor(CC / aC);
      return DC < aC ? DC : 0
    }

    function bC(CC, DC) {
      return CC + KC(CC, DC)
    }

    function cC(CC) {
      return CC < .5 ? 4 * CC * CC * CC : 1 - (-2 * CC + 2) ** 3 / 2
    }

    function hC(CC) {
      return Math.max(-oC, Math.min(oC, CC))
    }

    function kC(CC, DC, lC) {
      const oC = Math.cos(DC);
      return lC[0] = oC * Math.sin(CC), lC[1] = -Math.sin(DC), lC[2] = oC * Math.cos(CC), lC
    }

    function QC(CC, DC, lC, oC) {
      const aC = Math.sqrt(CC * CC + lC * lC);
      return aC < PC && Math.abs(DC) < PC || (aC >= PC && (oC.heading = Math.atan2(CC, lC)), oC.pitch = hC(Math.atan2(-DC, aC) + 0)), oC
    }

    function rC(CC, DC) {
      return QC(CC[0], CC[1], CC[2], DC)
    }

    function yC(CC, DC, lC) {
      return QC(DC[0] - CC[0], DC[1] - CC[1], DC[2] - CC[2], lC)
    }
  },
  38636: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC
    });
    var oC = lC(368),
      aC = lC(22),
      PC = lC(38638),
      AC = lC(1885),
      KC = lC(2282);

    function LC(CC, DC) {
      var lC, LC, vC;
      if (!aC.e.get("isKeydownEnabled") || CC.repeat) return;
      const bC = CC.code;
      "Escape" === CC.key ? (0, AC.f)(CC) : null !== (lC = KC.x.OpenSettings) && void 0 !== lC && lC.includes(bC) ? (0, AC.G)(CC, oC.n.SETTINGS) : null !== (LC = KC.x.OpenCharacterCustomization) && void 0 !== LC && LC.includes(bC) ? (0, PC.d)() || (0, AC.G)(CC, oC.n.CUSTOMISATION, DC()) : null !== (vC = KC.x.ShowDebugOverlay) && void 0 !== vC && vC.includes(bC) && aC.e.set({
        showDebugOverlay: !aC.e.get("showDebugOverlay")
      })
    }
  },
  41104: (CC, DC, lC) => {
    function oC(CC, DC, lC, oC, aC) {
      var PC = {};
      return Object.keys(oC).forEach((function(CC) {
        PC[CC] = oC[CC]
      })), PC.enumerable = !!PC.enumerable, PC.configurable = !!PC.configurable, ("value" in PC || PC.initializer) && (PC.writable = !0), PC = lC.slice().reverse().reduce((function(lC, oC) {
        return oC(CC, DC, lC) || lC
      }), PC), aC && void 0 !== PC.initializer && (PC.value = PC.initializer ? PC.initializer.call(aC) : void 0, PC.initializer = void 0), void 0 === PC.initializer && (Object.defineProperty(CC, DC, PC), PC = null), PC
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  41098: (CC, DC, lC) => {
    function oC(CC, DC, lC, oC) {
      lC && Object.defineProperty(CC, DC, {
        enumerable: lC.enumerable,
        configurable: lC.configurable,
        writable: lC.writable,
        value: lC.initializer ? lC.initializer.call(oC) : void 0
      })
    }
    lC.d(DC, {
      c: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);