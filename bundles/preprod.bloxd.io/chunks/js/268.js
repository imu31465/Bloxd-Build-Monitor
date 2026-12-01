export const id = 268;
export const ids = [268];
export const modules = {
  41510: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => vF
    });
    var HF = pF(2939);
    let oF = null;

    function vF(FF) {
      return null !== oF && FF === oF
    }

    function WF() {
      this.O4 = !1, this.stopPropagation = !1, this.A4 = !1, this.disabled = !1
    }
    class tF {
      constructor(FF, jF) {
        this.version = "0.7.0";
        var pF = Object.assign({}, new WF, jF || {});
        this.element = FF || document, this.O4 = !!pF.O4, this.stopPropagation = !!pF.stopPropagation, this.A4 = !!pF.A4, this.disabled = !!pF.disabled, this.filterEvents = (FF, jF) => !0, this.ignoreEvent = FF => !1, this.down = new HF.EventEmitter, this.up = new HF.EventEmitter, this.state = {}, this.Z2 = {
          dx: 0,
          dy: 0,
          KHF: 0,
          zHF: 0,
          qHF: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? zF(this) : document.addEventListener("DOMContentLoaded", (FF => {
          zF(this)
        }), {
          once: !0
        })
      }
      bind(FF) {
        for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
        pF.forEach((jF => {
          var pF = this._keyBindmap[jF] || [];
          pF.includes(FF) || (pF.push(FF), this._keyBindmap[jF] = pF)
        })), this.state[FF] = !!this.state[FF], this.pressCount[FF] = this.pressCount[FF] || 0, this.releaseCount[FF] = this.releaseCount[FF] || 0
      }
      unbind(FF) {
        for (var jF in this._keyBindmap) {
          var pF = this._keyBindmap[jF],
            HF = pF.indexOf(FF);
          HF > -1 && pF.splice(HF, 1)
        }
      }
      getBindings() {
        var FF = {};
        for (var jF in this._keyBindmap) {
          this._keyBindmap[jF].forEach((pF => {
            FF[pF] = FF[pF] || [], FF[pF].push(jF)
          }))
        }
        return FF
      }
      Mq() {
        KF(this.Z2), KF(this.pressCount), KF(this.releaseCount)
      }
    }

    function KF(FF) {
      for (var jF in FF) FF[jF] = 0
    }

    function zF(FF) {
      window.addEventListener("keydown", ZF.bind(null, FF, !0), !1), window.addEventListener("keyup", ZF.bind(null, FF, !1), !1);
      var jF = {
        passive: !0
      };
      FF.element.addEventListener("touchstart", iF.bind(void 0, FF), {
        passive: !1
      }), FF.element.addEventListener("touchend", sF.bind(void 0, FF), jF), FF.element.addEventListener("mousedown", yF.bind(null, FF, !0), jF), window.document.addEventListener("mouseup", yF.bind(null, FF, !1), jF), FF.element.addEventListener("touchmove", JF.bind(null, FF), jF), FF.element.addEventListener("mousemove", JF.bind(null, FF), jF), window.PointerEvent, FF.element.addEventListener("wheel", RF.bind(null, FF), jF), FF.element.addEventListener("contextmenu", DF.bind(null, FF), !1), window.addEventListener("blur", OF.bind(null, FF), !1)
    }
    var CF = 0,
      qF = 0,
      gF = null;

    function iF(FF, jF) {
      jF.preventDefault(), lF(jF)
    }

    function lF(FF) {
      let jF = !1;
      for (let pF = 0; pF < FF.touches.length; ++pF)
        if (FF.touches[pF].identifier === gF) {
          jF = !0;
          break
        } if (!jF) {
        const jF = FF.changedTouches[0];
        CF = jF.clientX, qF = jF.clientY, gF = jF.identifier
      }
    }

    function sF(FF, jF) {
      for (var pF = jF.changedTouches, HF = 0; HF < pF.length; ++HF) pF[HF].identifier === gF && (gF = null)
    }

    function ZF(FF, jF, pF) {
      if (!FF.ignoreEvent(pF)) try {
        YF(FF, pF), jF && pF.isTrusted && !pF.repeat && FF._keyStates[pF.code] && XF(FF, pF.code)
      } finally {
        QF(pF.code, jF, FF, pF)
      }
    }

    function yF(FF, jF, pF) {
      if (!FF.ignoreEvent(pF)) try {
        YF(FF, pF)
      } finally {
        ! function(FF, jF, pF) {
          if ("pointerId" in pF)
            if (jF) {
              if (null !== FF._touches.currID) return;
              FF._touches.currID = pF.pointerId
            } else {
              if (FF._touches.currID !== pF.pointerId) return;
              FF._touches.currID = null
            } var HF = "button" in pF ? pF.button + 1 : 1;
          QF("Mouse" + HF, jF, FF, pF)
        }(FF, jF, pF)
      }
    }

    function JF(FF, jF) {
      var pF = jF.movementX || jF.mozMovementX || 0,
        HF = jF.movementY || jF.mozMovementY || 0;
      if (jF.touches && 0 === (pF | HF)) {
        var oF = function(FF) {
          lF(FF);
          for (let jF = 0; jF < FF.changedTouches.length; ++jF)
            if (FF.changedTouches[jF].identifier == gF) {
              const pF = FF.changedTouches[jF],
                HF = [pF.clientX - CF, pF.clientY - qF];
              return CF = pF.clientX, qF = pF.clientY, HF
            } return console.error(`Did not find touch id ${gF}`), [0, 0]
        }(jF);
        pF = oF[0], HF = oF[1]
      }
      FF.Z2.dx += pF, FF.Z2.dy += HF
    }

    function RF(FF, jF) {
      YF(FF, jF);
      var pF = 1;
      switch (jF.deltaMode) {
        case 0:
          pF = 1;
          break;
        case 1:
          pF = 12;
          break;
        case 2:
          pF = FF.element.clientHeight || window.innerHeight
      }
      FF.Z2.KHF += (jF.deltaX || 0) * pF, FF.Z2.zHF += (jF.deltaY || 0) * pF, FF.Z2.qHF += (jF.deltaZ || 0) * pF
    }

    function DF(FF, jF) {
      if (!FF.A4) return jF.preventDefault(), !1
    }
    var hF = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function bF(FF, jF) {
      return !!FF[hF[jF]] || ("AltRight" === jF || "ControlLeft" === jF) && "function" === typeof FF.getModifierState && !0 === FF.getModifierState("AltGraph")
    }

    function OF(FF, jF) {
      for (var pF in FF._modifiersHeldThroughBlur = {}, hF) FF._keyStates[pF] && (FF._modifiersHeldThroughBlur[pF] = !0);
      jF && jF.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (FF) {
          return !0
        }
      }() && (clearTimeout(FF._blurRelease), FF._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var jF in FF._modifiersHeldThroughBlur = {}, FF._keyStates) FF._keyStates[jF] && !/^Mouse\d/.test(jF) && XF(FF, jF)
      }), 0))
    }

    function YF(FF, jF) {
      var pF = FF._modifiersHeldThroughBlur;
      if (pF && jF.isTrusted && document.hasFocus())
        for (var HF in pF) delete pF[HF], FF._keyStates[HF] && HF !== jF.code && (bF(jF, HF) || XF(FF, HF))
    }

    function XF(FF, jF) {
      const pF = {
          code: jF,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        HF = oF;
      oF = pF;
      try {
        QF(jF, !1, FF, pF)
      } finally {
        oF = HF
      }
    }

    function QF(FF, jF, pF, HF) {
      var oF = pF._keyBindmap[FF];
      oF && (mF(pF._keyStates[FF], jF) && (pF._keyStates[FF] = jF, oF.forEach((FF => {
        (!pF.filterEvents || pF.filterEvents(HF, FF)) && function(FF, jF, pF, HF) {
          var oF = jF ? pF.pressCount : pF.releaseCount;
          oF[FF] = (oF[FF] || 0) + 1;
          var vF = pF._bindPressCount[FF] || 0;
          (vF += jF ? 1 : -1) < 0 && (vF = 0);
          pF._bindPressCount[FF] = vF;
          var WF = pF.state[FF];
          if (mF(WF, vF)) {
            pF.state[FF] = vF > 0;
            var tF = jF ? pF.down : pF.up;
            pF.disabled || tF.emit(FF, HF)
          }
        }(FF, jF, pF, HF)
      }))), "button" in HF || (pF.O4 && !HF.defaultPrevented && HF.preventDefault(), pF.stopPropagation && HF.stopPropagation()))
    }

    function mF(FF, jF) {
      return FF ? !jF : jF
    }
  },
  39033: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => sF,
      g: () => ZF
    });
    var HF = pF(51),
      oF = pF(1659),
      vF = pF(2259),
      WF = pF(39031),
      tF = pF(654),
      KF = pF(1233),
      zF = pF.n(KF),
      CF = pF(1429);
    const qF = [gF()];

    function gF() {
      return {
        source: null,
        direction: null,
        qS: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function iF(FF) {
      return qF.find((jF => null !== jF.source && jF.source === FF))
    }

    function lF(FF) {
      clearTimeout(FF.timeout), FF.source = null, FF.direction = null, FF.writtenAngle = null, FF.qS && (FF.qS.style.rotate = "")
    }
    const sF = (0, HF.memo)((function() {
      const [, FF] = (0, HF.useReducer)((FF => FF + 1), 0);
      return (0, oF.h)("damagedByOtherPlayer", (jF => {
        let {
          Hj: pF,
          direction: HF
        } = jF;
        const oF = pF || "nonDirectional",
          vF = function(FF) {
            var jF;
            const pF = null !== (jF = iF(FF)) && void 0 !== jF ? jF : qF.find((FF => null === FF.source));
            if (pF) return pF;
            const HF = {
              source: null,
              direction: null,
              qS: null,
              timeout: void 0,
              writtenAngle: null
            };
            return qF.push(HF), HF
          }(oF);
        clearTimeout(vF.timeout), vF.source = oF, vF.direction = HF, vF.timeout = setTimeout((() => {
          lF(vF), FF()
        }), 800), FF()
      })), (0, vF.c)("kill", (jF => {
        let {
          killer: pF,
          victim: HF
        } = jF;
        const oF = pF.local && iF(HF.id);
        oF && (lF(oF), FF())
      })), (0, HF.useEffect)((() => {
        const FF = (0, WF.e)("turnDamageIndicators", ZF);
        return () => {
          FF(), qF.forEach(lF)
        }
      }), []), (0, CF.jsx)("div", {
        className: "DirectionalDamage",
        children: qF.map(((FF, jF) => (0, CF.jsx)("div", {
          ref: jF => {
            FF.qS = jF
          },
          className: zF()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, tF.P)(FF.direction),
            DamageIndicatorIdle: null === FF.source
          })
        }, jF)))
      })
    }));

    function ZF(FF) {
      for (const jF of qF) {
        if (null === jF.source || (0, tF.P)(jF.direction)) continue;
        const pF = jF.direction - FF;
        pF !== jF.writtenAngle && (jF.writtenAngle = pF, jF.qS.style.rotate = `${pF}rad`)
      }
    }
  },
  39037: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => mF,
      d: () => XF
    });
    var HF = pF(51),
      oF = pF(20),
      vF = pF(39031),
      WF = pF(39044),
      tF = pF(38781),
      KF = pF(38898),
      zF = pF(2223),
      CF = pF(2259),
      qF = pF(1429);
    const gF = 20 * Math.PI / 180,
      iF = new Map,
      lF = 25 * Math.PI / 180,
      sF = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        qS: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let ZF = null,
      yF = null,
      JF = [];
    const RF = 2;

    function DF(FF) {
      const jF = "combat" === FF.kind || "explosion" === FF.kind,
        pF = null !== yF && null !== FF.writtenAngle && function(FF, jF, pF, HF) {
          const oF = jF.width / 3.8,
            vF = (HF ? .7 : .35) * oF + 1,
            WF = (HF ? .175 : .1) * oF + 1,
            tF = jF.width / 2 - WF,
            KF = Math.sin(FF),
            zF = Math.cos(FF),
            CF = jF.left + jF.width / 2 + KF * tF,
            qF = jF.top + jF.height / 2 - zF * tF,
            gF = Math.abs(zF) * vF + Math.abs(KF) * WF,
            iF = Math.abs(KF) * vF + Math.abs(zF) * WF;
          return pF.some((FF => CF + gF > FF.left - RF && CF - gF < FF.right + RF && qF + iF > FF.top - RF && qF - iF < FF.bottom + RF))
        }(FF.writtenAngle, yF, JF, jF);
      pF !== FF.away && FF.qS && (FF.away = pF, FF.qS.classList.toggle("SoundCueAway", pF))
    }
    let hF = 0;

    function bF(FF) {
      var jF;
      clearTimeout(FF.timeout), null === (jF = FF.fade) || void 0 === jF || jF.cancel(), FF.fade = null, FF.kind = null, FF.writtenAngle = null, FF.away = !1, FF.qS && (FF.qS.className = "SoundCue SoundCueIdle", FF.qS.style.rotate = "")
    }

    function OF(FF, jF) {
      var pF, HF, oF;
      const vF = performance.now();
      if (Math.abs((0, WF.y)(hF, jF)) < gF || vF - (null !== (pF = iF.get(FF)) && void 0 !== pF ? pF : -1 / 0) < 250) return;
      iF.set(FF, vF), null === (HF = ZF) || void 0 === HF || HF();
      const tF = function(FF, jF) {
          const pF = sF.find((pF => pF.kind === FF && Math.abs((0, WF.y)(pF.direction, jF)) < lF));
          if (pF) return pF;
          return sF.find((FF => null === FF.kind)) || sF.reduce(((FF, jF) => jF.shownAt < FF.shownAt ? jF : FF))
        }(FF, jF),
        KF = tF.qS;
      KF && (clearTimeout(tF.timeout), null === (oF = tF.fade) || void 0 === oF || oF.cancel(), tF.kind = FF, tF.direction = jF, tF.shownAt = vF, KF.className = `SoundCue SoundCue-${FF}`, tF.away = !1, YF(tF, hF), DF(tF), tF.fade = KF.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), tF.timeout = setTimeout((() => {
        bF(tF)
      }), 1200))
    }

    function YF(FF, jF) {
      const pF = FF.direction - jF;
      pF !== FF.writtenAngle && FF.qS && (FF.writtenAngle = pF, FF.qS.style.rotate = `${pF}rad`, DF(FF))
    }

    function XF(FF) {
      hF = FF;
      for (const jF of sF) null !== jF.kind && YF(jF, FF)
    }
    const QF = (0, HF.memo)((function() {
        const FF = (0, HF.useRef)(null);
        return (0, HF.useEffect)((() => {
          const jF = FF.current,
            pF = () => {
              const {
                anywhere: FF,
                boxes: pF
              } = (0, KF.c)();
              jF.classList.toggle("SoundDirectionsHidden", FF), yF = jF.getBoundingClientRect(), JF = pF;
              for (const jF of sF) DF(jF)
            };
          let HF = 0;
          const oF = () => {
            cancelAnimationFrame(HF), HF = requestAnimationFrame((() => {
              HF = requestAnimationFrame(pF)
            }))
          };
          pF(), ZF = pF, window.addEventListener("resize", oF);
          const vF = (0, KF.h)(pF),
            WF = new ResizeObserver(pF);
          return WF.observe(jF), () => {
            WF.disconnect(), vF(), window.removeEventListener("resize", oF), cancelAnimationFrame(HF), ZF = null, yF = null, JF = []
          }
        }), []), (0, HF.useEffect)((() => {
          const FF = (0, vF.e)("turnSoundCues", XF),
            jF = (0, tF.d)(OF);
          return () => {
            jF(), FF(), sF.forEach(bF), iF.clear()
          }
        }), []), (0, qF.jsx)("div", {
          ref: FF,
          className: "SoundDirections",
          children: sF.map(((FF, jF) => (0, qF.jsx)("div", {
            ref: jF => {
              FF.qS = jF
            },
            className: "SoundCue SoundCueIdle"
          }, jF)))
        })
      })),
      mF = (0, HF.memo)((function() {
        const {
          clientEscMenuOptions: FF
        } = (0, oF.p)(["clientEscMenuOptions"]);
        return FF.showSoundDirections ? (0, qF.jsxs)(qF.Fragment, {
          children: [(0, qF.jsx)(QF, {}), (0, qF.jsx)(IF, {})]
        }) : null
      })),
      IF = (0, HF.memo)((function() {
        const [FF, jF] = (0, HF.useState)((() => {
          var FF;
          return null === (FF = zF.gameBridge.latest("localPlayerAlive")) || void 0 === FF || FF
        }));
        return (0, CF.c)("localPlayerAliveSet", jF), (0, KF.e)(!FF), null
      }))
  },
  38898: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      e: () => tF,
      h: () => zF
    });
    var HF = pF(51);
    const oF = new Set,
      vF = new Set;

    function WF() {
      for (const FF of vF) FF()
    }

    function tF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, HF.useEffect)((() => FF ? function() {
        const FF = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return oF.add(FF), WF(), () => {
          oF.delete(FF) && WF()
        }
      }(jF) : void 0), [FF, jF]), (0, HF.useEffect)((() => {
        FF && WF()
      }), [FF, pF])
    }

    function KF() {
      const FF = [];
      for (const {
          element: pF
        }
        of oF) {
        var jF;
        if (null === pF) return {
          anywhere: !0,
          boxes: []
        };
        const HF = null === (jF = pF.current) || void 0 === jF ? void 0 : jF.getBoundingClientRect();
        HF && HF.width > 0 && FF.push(HF)
      }
      return {
        anywhere: !1,
        boxes: FF
      }
    }

    function zF(FF) {
      return vF.add(FF), () => {
        vF.delete(FF)
      }
    }
  },
  38874: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      e: () => vF
    });
    let HF = !1;

    function oF() {
      return HF
    }

    function vF(FF) {
      return HF !== FF && (HF = FF, !0)
    }
  },
  43431: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      startPadGameplay: () => hF
    });
    pF(43315);
    var HF = pF(43319),
      oF = pF(2614),
      vF = pF(20),
      WF = pF(41467),
      tF = pF(2500),
      KF = pF(41500),
      zF = pF(23),
      CF = pF(2511),
      qF = pF(40747),
      gF = pF(10387),
      iF = pF(43325);
    const lF = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var sF = pF(43339),
      ZF = pF(10367),
      yF = pF(41506);
    const JF = FF => FF.padSneakToggled || !!vF.e.get("clientEscMenuOptions").crouchIsToggle && FF.crouchToggled,
      RF = () => {
        const FF = (() => {
          const FF = (0, gF.b)();
          let jF = lF;
          const pF = new iF.e;
          let HF = !1,
            oF = 0;
          const vF = () => {
            const pF = performance.now(),
              vF = 0 === oF ? 0 : pF - oF;
            if (oF = pF, !HF) return FF.discardPending(), null;
            const WF = (0, iF.q)(jF, vF),
              tF = FF.drainLookDelta(),
              KF = (0, qF.k)();
            return {
              lV: (WF.lV + tF.lV) * KF,
              sV: (WF.sV + tF.sV) * KF
            }
          };
          return {
            update: (FF, oF, WF, tF) => {
              FF.camera.P_ !== vF && (FF.camera.P_ = vF), HF = !0, jF = (0, iF.r)(pF, oF, WF, tF, performance.now())
            },
            release: () => {
              HF = !1, jF = lF, pF.reset()
            },
            uninstall: FF => {
              FF.camera.P_ === vF && (FF.camera.P_ = null)
            }
          }
        })();
        return {
          update: (jF, pF, HF) => {
            FF.update((0, CF.g)(), jF, pF, HF)
          },
          release: FF.release,
          uninstall: () => {
            const jF = (0, CF.g)();
            jF && FF.uninstall(jF)
          }
        }
      };
    var DF = pF(43335);
    pF(39993), pF(10272);
    pF(10289).c;
    const hF = () => {
      const FF = (0, DF.e)((() => {
          const FF = {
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
            bodies: () => (0, WF.d)(),
            look: RF(),
            move: (jF, pF) => {
              const HF = (0, CF.g)(),
                oF = HF.HO.NHF();
              if (FF.x = jF.x, FF.y = jF.y, FF.magnitude = jF.magnitude, FF.headingOffset = jF.headingOffset, FF.jumpHeld = jF.jumpHeld, jF.jumpPressed && (FF.jumpPressedSinceTick = !0), FF.running = jF.running, FF.sprintHeld = jF.sprintHeld, pF) {
                const jF = (0, sF.f)({
                  ...pF,
                  descending: HF.HO.oHF(HF.XE).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!HF.eJ.canCrouch,
                  toggled: JF(oF)
                });
                FF.crouchHeld = jF.crouchHeld, oF.padSneakToggled = jF.toggled, oF.crouchToggled = !1, (0, ZF.g)(jF.toggled)
              }
              oF.gamepad = FF
            },
            stopMoving: () => {
              var jF;
              Object.assign(FF, {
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
              const pF = null === (jF = (0, CF.g)()) || void 0 === jF ? void 0 : jF.HO.NHF();
              (null === pF || void 0 === pF ? void 0 : pF.gamepad) === FF && (pF.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: FF => {
              const jF = (0, CF.g)(),
                pF = null === jF || void 0 === jF ? void 0 : jF.HO.NHF();
              "touch" === FF ? ((0, ZF.g)(!1), null !== pF && void 0 !== pF && pF.padSneakToggled && (pF.padSneakToggled = !1, pF.isTouchscreen && !pF.gamepad && jF.HO.YHF(jF.XE).setCrouching(!!jF.eJ.canCrouch && pF.touchCrouch))) : "gamepad" === FF && pF && (0, ZF.g)(JF(pF))
            },
            hasPlayer: () => {
              var FF;
              return !(null === (FF = (0, CF.g)()) || void 0 === FF || !FF.XE)
            },
            isPlayerDead: () => {
              var FF;
              const jF = (0, CF.g)();
              return !1 === (null === (FF = jF.HO.SHF(jF.XE)) || void 0 === FF ? void 0 : FF.isAlive)
            },
            isReplayMode: () => {
              var FF, jF;
              return !(null === (FF = (0, CF.c)()) || void 0 === FF || null === (jF = FF.client) || void 0 === jF || !jF.isReplayMode())
            },
            isFreeCameraOn: () => {
              var FF, jF, pF;
              return !(null === (FF = (0, CF.c)()) || void 0 === FF || null === (jF = FF.client) || void 0 === jF || null === (pF = jF.freeCameraController) || void 0 === pF || !pF.isEnabled())
            },
            targetsBlock: () => !!(0, CF.g)().QpF,
            selectedSlotEmpty: () => {
              var FF;
              const jF = (0, CF.g)();
              return !(null !== (FF = jF.HO.QHF(jF.XE)) && void 0 !== FF && FF.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const FF = (0, CF.g)().eJ;
              return !!FF.creative && !!FF.canPickBlocks
            },
            zoomAllowed: () => !!(0, CF.g)().eJ.canUseZoomKey,
            scrollHotbar: FF => {
              zF.l.Hq("ScrollInventorySlot", FF)
            },
            hasFullInventory: () => (0, KF.b)((0, CF.g)()),
            hasLobbyTab: () => (0, yF.d)((0, CF.g)().eJ),
            contextActionInputs: () => {
              var FF, jF, pF, HF;
              const oF = (0, CF.g)();
              return {
                holdingGun: !(null === (FF = oF.HO.wHF(oF.XE)) || void 0 === FF || null === (jF = FF.nD) || void 0 === jF || !jF.isGun()),
                customButtons: null !== (pF = oF.eJ.customButtons) && void 0 !== pF ? pF : null,
                touchscreenActionButton: null !== (HF = oF.eJ.touchscreenActionButton) && void 0 !== HF ? HF : null
              }
            },
            pressTouchButton: FF => {
              (0, tF.sendColyMessage)(oF.uj, FF)
            }
          }
        })()),
        jF = (0, HF.d)(),
        pF = null,
        vF = null;
      return () => {
        FF(), jF(), null === pF || void 0 === pF || pF(), null === vF || void 0 === vF || vF()
      }
    }
  },
  39044: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      d: () => iF,
      h: () => gF,
      k: () => WF,
      l: () => sF,
      p: () => qF,
      r: () => KF,
      u: () => ZF,
      w: () => zF,
      y: () => tF,
      z: () => CF
    });
    const HF = Math.PI / 2 - .001,
      oF = 2 * Math.PI,
      vF = 1e-9;

    function WF(FF, jF) {
      jF.heading = FF.heading, jF.pitch = FF.pitch
    }

    function tF(FF, jF) {
      const pF = jF - FF;
      return pF - oF * Math.floor((pF + Math.PI) / oF)
    }

    function KF(FF, jF, pF) {
      return FF + tF(FF, jF) * pF
    }

    function zF(FF) {
      if (!Number.isFinite(FF)) return FF;
      const jF = FF - oF * Math.floor(FF / oF);
      return jF < oF ? jF : 0
    }

    function CF(FF, jF) {
      return FF + tF(FF, jF)
    }

    function qF(FF) {
      return FF < .5 ? 4 * FF * FF * FF : 1 - (-2 * FF + 2) ** 3 / 2
    }

    function gF(FF) {
      return Math.max(-HF, Math.min(HF, FF))
    }

    function iF(FF, jF, pF) {
      const HF = Math.cos(jF);
      return pF[0] = HF * Math.sin(FF), pF[1] = -Math.sin(jF), pF[2] = HF * Math.cos(FF), pF
    }

    function lF(FF, jF, pF, HF) {
      const oF = Math.sqrt(FF * FF + pF * pF);
      return oF < vF && Math.abs(jF) < vF || (oF >= vF && (HF.heading = Math.atan2(FF, pF)), HF.pitch = gF(Math.atan2(-jF, oF) + 0)), HF
    }

    function sF(FF, jF) {
      return lF(FF[0], FF[1], FF[2], jF)
    }

    function ZF(FF, jF, pF) {
      return lF(jF[0] - FF[0], jF[1] - FF[1], jF[2] - FF[2], pF)
    }
  },
  38870: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF
    });
    var HF = pF(344),
      oF = pF(20),
      vF = pF(38874),
      WF = pF(1866),
      tF = pF(2273);

    function KF(FF, jF) {
      var pF, KF, zF;
      if (!oF.e.get("isKeydownEnabled") || FF.repeat) return;
      const CF = FF.code;
      "Escape" === FF.key ? (0, WF.e)(FF) : null !== (pF = tF.v.OpenSettings) && void 0 !== pF && pF.includes(CF) ? (0, WF.B)(FF, HF.q.SETTINGS) : null !== (KF = tF.v.OpenCharacterCustomization) && void 0 !== KF && KF.includes(CF) ? (0, vF.c)() || (0, WF.B)(FF, HF.q.CUSTOMISATION, jF()) : null !== (zF = tF.v.ShowDebugOverlay) && void 0 !== zF && zF.includes(CF) && oF.e.set({
        showDebugOverlay: !oF.e.get("showDebugOverlay")
      })
    }
  },
  39141: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => lF,
      f: () => iF,
      i: () => qF,
      m: () => gF
    });
    const HF = "Plugin|SeasonPass|RewardsCredited",
      oF = 40;
    const vF = "Plugin|RankBenefits|Popup",
      WF = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      tF = 32;

    function KF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const {
        benefit: jF,
        titleKey: pF,
        textKey: HF,
        params: oF,
        lapsed: vF,
        textKeyNoPurchase: KF,
        details: zF,
        noteKey: CF,
        onlyWhereSold: qF
      } = FF;
      if (gF = jF, !WF.includes(gF) || "string" !== typeof pF || "string" !== typeof HF || "boolean" !== typeof vF) return null;
      var gF;
      const iF = {};
      if ("object" === typeof oF && null !== oF)
        for (const [WF, tF] of Object.entries(oF)) "string" !== typeof tF && "number" !== typeof tF || (iF[WF] = tF);
      const lF = Array.isArray(zF) ? zF.filter((FF => "string" === typeof FF)).slice(0, tF) : [];
      return {
        benefit: jF,
        titleKey: pF,
        textKey: HF,
        params: iF,
        lapsed: vF,
        ..."string" === typeof KF ? {
          textKeyNoPurchase: KF
        } : {},
        ...lF.length > 0 ? {
          details: lF
        } : {},
        ..."string" === typeof CF ? {
          noteKey: CF
        } : {},
        ...!0 === qF ? {
          onlyWhereSold: qF
        } : {}
      }
    }
    var zF = pF(23);
    let CF = null;

    function qF(FF) {
      CF = FF
    }

    function gF() {
      const FF = CF;
      return CF = null, FF
    }

    function iF(FF) {
      return "refetchCode" === FF || "devDownloadJson" === FF || FF.startsWith("Plugin")
    }

    function lF(FF, jF) {
      if ("refetchCode" !== FF)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== FF)
          if (FF !== HF)
            if (FF !== vF) Promise.all([pF.e(126), pF.e(127), pF.e(123), pF.e(124), pF.e(263)]).then((() => pF(54899))).then((pF => {
              let {
                runClientGameMessage: HF
              } = pF;
              HF(FF, jF)
            })).catch((jF => {
              console.error(`Game message ${FF} failed`, jF)
            }));
            else {
              const HF = KF(jF);
              if (null === HF) return;
              Promise.all([pF.e(147), pF.e(636)]).then((() => pF(54890))).then((FF => {
                let {
                  openRankBenefitPopup: jF
                } = FF;
                jF(HF)
              })).catch((jF => {
                console.error(`Game message ${FF} failed`, jF)
              }))
            }
      else {
        const HF = function(FF) {
          if (!Array.isArray(FF)) return null;
          const jF = FF.filter((FF => "string" === typeof(null === FF || void 0 === FF ? void 0 : FF.name) && "number" === typeof(null === FF || void 0 === FF ? void 0 : FF.amount))).slice(0, oF).map((FF => {
            let {
              name: jF,
              amount: pF
            } = FF;
            return {
              name: jF,
              amount: pF
            }
          }));
          return jF.length > 0 ? jF : null
        }(jF);
        if (null === HF) return;
        pF.e(635).then((() => pF(54883))).then((FF => {
          let {
            openSeasonPassRewardsCreditedPopup: jF
          } = FF;
          jF(HF)
        })).catch((jF => {
          console.error(`Game message ${FF} failed`, jF)
        }))
      } else zF.l.Hq("showPetUi", jF);
      else zF.l.Hq("refetchCode")
    }
  },
  41391: (FF, jF, pF) => {
    function HF(FF, jF, pF, HF, oF) {
      var vF = {};
      return Object.keys(HF).forEach((function(FF) {
        vF[FF] = HF[FF]
      })), vF.enumerable = !!vF.enumerable, vF.configurable = !!vF.configurable, ("value" in vF || vF.initializer) && (vF.writable = !0), vF = pF.slice().reverse().reduce((function(pF, HF) {
        return HF(FF, jF, pF) || pF
      }), vF), oF && void 0 !== vF.initializer && (vF.value = vF.initializer ? vF.initializer.call(oF) : void 0, vF.initializer = void 0), void 0 === vF.initializer && (Object.defineProperty(FF, jF, vF), vF = null), vF
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41385: (FF, jF, pF) => {
    function HF(FF, jF, pF, HF) {
      pF && Object.defineProperty(FF, jF, {
        enumerable: pF.enumerable,
        configurable: pF.configurable,
        writable: pF.writable,
        value: pF.initializer ? pF.initializer.call(HF) : void 0
      })
    }
    pF.d(jF, {
      b: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);