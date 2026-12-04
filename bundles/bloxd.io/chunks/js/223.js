export const id = 223;
export const ids = [223];
export const modules = {
  42127: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => AF
    });
    var KF = IF(3177);
    let sF = null;

    function AF(FF) {
      return null !== sF && FF === sF
    }

    function uF() {
      this.IFF = !1, this.stopPropagation = !1, this.KFF = !1, this.disabled = !1
    }
    class iF {
      constructor(FF, cF) {
        this.version = "0.7.0";
        var IF = Object.assign({}, new uF, cF || {});
        this.element = FF || document, this.IFF = !!IF.IFF, this.stopPropagation = !!IF.stopPropagation, this.KFF = !!IF.KFF, this.disabled = !!IF.disabled, this.filterEvents = (FF, cF) => !0, this.ignoreEvent = FF => !1, this.down = new KF.EventEmitter, this.up = new KF.EventEmitter, this.state = {}, this.sFF = {
          dx: 0,
          dy: 0,
          AsF: 0,
          usF: 0,
          isF: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? oF(this) : document.addEventListener("DOMContentLoaded", (FF => {
          oF(this)
        }), {
          once: !0
        })
      }
      bind(FF) {
        for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
        IF.forEach((cF => {
          var IF = this._keyBindmap[cF] || [];
          IF.includes(FF) || (IF.push(FF), this._keyBindmap[cF] = IF)
        })), this.state[FF] = !!this.state[FF], this.pressCount[FF] = this.pressCount[FF] || 0, this.releaseCount[FF] = this.releaseCount[FF] || 0
      }
      unbind(FF) {
        for (var cF in this._keyBindmap) {
          var IF = this._keyBindmap[cF],
            KF = IF.indexOf(FF);
          KF > -1 && IF.splice(KF, 1)
        }
      }
      getBindings() {
        var FF = {};
        for (var cF in this._keyBindmap) {
          this._keyBindmap[cF].forEach((IF => {
            FF[IF] = FF[IF] || [], FF[IF].push(cF)
          }))
        }
        return FF
      }
      mG() {
        bF(this.sFF), bF(this.pressCount), bF(this.releaseCount)
      }
    }

    function bF(FF) {
      for (var cF in FF) FF[cF] = 0
    }

    function oF(FF) {
      window.addEventListener("keydown", BF.bind(null, FF, !0), !1), window.addEventListener("keyup", BF.bind(null, FF, !1), !1);
      var cF = {
        passive: !0
      };
      FF.element.addEventListener("touchstart", QF.bind(void 0, FF), {
        passive: !1
      }), FF.element.addEventListener("touchend", zF.bind(void 0, FF), cF), FF.element.addEventListener("mousedown", JF.bind(null, FF, !0), cF), window.document.addEventListener("mouseup", JF.bind(null, FF, !1), cF), FF.element.addEventListener("touchmove", SF.bind(null, FF), cF), FF.element.addEventListener("mousemove", SF.bind(null, FF), cF), window.PointerEvent, FF.element.addEventListener("wheel", VF.bind(null, FF), cF), FF.element.addEventListener("contextmenu", tF.bind(null, FF), !1), window.addEventListener("blur", fF.bind(null, FF), !1)
    }
    var rF = 0,
      GF = 0,
      kF = null;

    function QF(FF, cF) {
      cF.preventDefault(), YF(cF)
    }

    function YF(FF) {
      let cF = !1;
      for (let IF = 0; IF < FF.touches.length; ++IF)
        if (FF.touches[IF].identifier === kF) {
          cF = !0;
          break
        } if (!cF) {
        const cF = FF.changedTouches[0];
        rF = cF.clientX, GF = cF.clientY, kF = cF.identifier
      }
    }

    function zF(FF, cF) {
      for (var IF = cF.changedTouches, KF = 0; KF < IF.length; ++KF) IF[KF].identifier === kF && (kF = null)
    }

    function BF(FF, cF, IF) {
      if (!FF.ignoreEvent(IF)) try {
        MF(FF, IF), cF && IF.isTrusted && !IF.repeat && FF._keyStates[IF.code] && eF(FF, IF.code)
      } finally {
        DF(IF.code, cF, FF, IF)
      }
    }

    function JF(FF, cF, IF) {
      if (!FF.ignoreEvent(IF)) try {
        MF(FF, IF)
      } finally {
        ! function(FF, cF, IF) {
          if ("pointerId" in IF)
            if (cF) {
              if (null !== FF._touches.currID) return;
              FF._touches.currID = IF.pointerId
            } else {
              if (FF._touches.currID !== IF.pointerId) return;
              FF._touches.currID = null
            } var KF = "button" in IF ? IF.button + 1 : 1;
          DF("Mouse" + KF, cF, FF, IF)
        }(FF, cF, IF)
      }
    }

    function SF(FF, cF) {
      var IF = cF.movementX || cF.mozMovementX || 0,
        KF = cF.movementY || cF.mozMovementY || 0;
      if (cF.touches && 0 === (IF | KF)) {
        var sF = function(FF) {
          YF(FF);
          for (let cF = 0; cF < FF.changedTouches.length; ++cF)
            if (FF.changedTouches[cF].identifier == kF) {
              const IF = FF.changedTouches[cF],
                KF = [IF.clientX - rF, IF.clientY - GF];
              return rF = IF.clientX, GF = IF.clientY, KF
            } return console.error(`Did not find touch id ${kF}`), [0, 0]
        }(cF);
        IF = sF[0], KF = sF[1]
      }
      FF.sFF.dx += IF, FF.sFF.dy += KF
    }

    function VF(FF, cF) {
      MF(FF, cF);
      var IF = 1;
      switch (cF.deltaMode) {
        case 0:
          IF = 1;
          break;
        case 1:
          IF = 12;
          break;
        case 2:
          IF = FF.element.clientHeight || window.innerHeight
      }
      FF.sFF.AsF += (cF.deltaX || 0) * IF, FF.sFF.usF += (cF.deltaY || 0) * IF, FF.sFF.isF += (cF.deltaZ || 0) * IF
    }

    function tF(FF, cF) {
      if (!FF.KFF) return cF.preventDefault(), !1
    }
    var RF = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function pF(FF, cF) {
      return !!FF[RF[cF]] || ("AltRight" === cF || "ControlLeft" === cF) && "function" === typeof FF.getModifierState && !0 === FF.getModifierState("AltGraph")
    }

    function fF(FF, cF) {
      for (var IF in FF._modifiersHeldThroughBlur = {}, RF) FF._keyStates[IF] && (FF._modifiersHeldThroughBlur[IF] = !0);
      cF && cF.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (FF) {
          return !0
        }
      }() && (clearTimeout(FF._blurRelease), FF._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var cF in FF._modifiersHeldThroughBlur = {}, FF._keyStates) FF._keyStates[cF] && !/^Mouse\d/.test(cF) && eF(FF, cF)
      }), 0))
    }

    function MF(FF, cF) {
      var IF = FF._modifiersHeldThroughBlur;
      if (IF && cF.isTrusted && document.hasFocus())
        for (var KF in IF) delete IF[KF], FF._keyStates[KF] && KF !== cF.code && (pF(cF, KF) || eF(FF, KF))
    }

    function eF(FF, cF) {
      const IF = {
          code: cF,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        KF = sF;
      sF = IF;
      try {
        DF(cF, !1, FF, IF)
      } finally {
        sF = KF
      }
    }

    function DF(FF, cF, IF, KF) {
      var sF = IF._keyBindmap[FF];
      sF && (LF(IF._keyStates[FF], cF) && (IF._keyStates[FF] = cF, sF.forEach((FF => {
        (!IF.filterEvents || IF.filterEvents(KF, FF)) && function(FF, cF, IF, KF) {
          var sF = cF ? IF.pressCount : IF.releaseCount;
          sF[FF] = (sF[FF] || 0) + 1;
          var AF = IF._bindPressCount[FF] || 0;
          (AF += cF ? 1 : -1) < 0 && (AF = 0);
          IF._bindPressCount[FF] = AF;
          var uF = IF.state[FF];
          if (LF(uF, AF)) {
            IF.state[FF] = AF > 0;
            var iF = cF ? IF.down : IF.up;
            IF.disabled || iF.emit(FF, KF)
          }
        }(FF, cF, IF, KF)
      }))), "button" in KF || (IF.IFF && !KF.defaultPrevented && KF.preventDefault(), IF.stopPropagation && KF.stopPropagation()))
    }

    function LF(FF, cF) {
      return FF ? !cF : cF
    }
  },
  39710: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => zF,
      g: () => BF
    });
    var KF = IF(83),
      sF = IF(1710),
      AF = IF(2361),
      uF = IF(39704),
      iF = IF(741),
      bF = IF(1294),
      oF = IF.n(bF),
      rF = IF(1490);
    const GF = [kF()];

    function kF() {
      return {
        source: null,
        direction: null,
        i4: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function QF(FF) {
      return GF.find((cF => null !== cF.source && cF.source === FF))
    }

    function YF(FF) {
      clearTimeout(FF.timeout), FF.source = null, FF.direction = null, FF.writtenAngle = null, FF.i4 && (FF.i4.style.rotate = "")
    }
    const zF = (0, KF.memo)((function() {
      const [, FF] = (0, KF.useReducer)((FF => FF + 1), 0);
      return (0, sF.e)("damagedByOtherPlayer", (cF => {
        let {
          ps: IF,
          direction: KF
        } = cF;
        const sF = IF || "nonDirectional",
          AF = function(FF) {
            var cF;
            const IF = null !== (cF = QF(FF)) && void 0 !== cF ? cF : GF.find((FF => null === FF.source));
            if (IF) return IF;
            const KF = {
              source: null,
              direction: null,
              i4: null,
              timeout: void 0,
              writtenAngle: null
            };
            return GF.push(KF), KF
          }(sF);
        clearTimeout(AF.timeout), AF.source = sF, AF.direction = KF, AF.timeout = setTimeout((() => {
          YF(AF), FF()
        }), 800), FF()
      })), (0, AF.c)("kill", (cF => {
        let {
          killer: IF,
          victim: KF
        } = cF;
        const sF = IF.local && QF(KF.id);
        sF && (YF(sF), FF())
      })), (0, KF.useEffect)((() => {
        const FF = (0, uF.e)("turnDamageIndicators", BF);
        return () => {
          FF(), GF.forEach(YF)
        }
      }), []), (0, rF.jsx)("div", {
        className: "DirectionalDamage",
        children: GF.map(((FF, cF) => (0, rF.jsx)("div", {
          ref: cF => {
            FF.i4 = cF
          },
          className: oF()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, iF.y)(FF.direction),
            DamageIndicatorIdle: null === FF.source
          })
        }, cF)))
      })
    }));

    function BF(FF) {
      for (const cF of GF) {
        if (null === cF.source || (0, iF.y)(cF.direction)) continue;
        const IF = cF.direction - FF;
        IF !== cF.writtenAngle && (cF.writtenAngle = IF, cF.i4.style.rotate = `${IF}rad`)
      }
    }
  },
  39717: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => LF,
      h: () => eF
    });
    var KF = IF(83),
      sF = IF(26),
      AF = IF(39704),
      uF = IF(39724),
      iF = IF(39391),
      bF = IF(39531),
      oF = IF(2300),
      rF = IF(2361),
      GF = IF(1490);
    const kF = 20 * Math.PI / 180,
      QF = new Map,
      YF = 25 * Math.PI / 180,
      zF = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        i4: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let BF = null,
      JF = null,
      SF = [];
    const VF = 2;

    function tF(FF) {
      const cF = "combat" === FF.kind || "explosion" === FF.kind,
        IF = null !== JF && null !== FF.writtenAngle && function(FF, cF, IF, KF) {
          const sF = cF.width / 3.8,
            AF = (KF ? .7 : .35) * sF + 1,
            uF = (KF ? .175 : .1) * sF + 1,
            iF = cF.width / 2 - uF,
            bF = Math.sin(FF),
            oF = Math.cos(FF),
            rF = cF.left + cF.width / 2 + bF * iF,
            GF = cF.top + cF.height / 2 - oF * iF,
            kF = Math.abs(oF) * AF + Math.abs(bF) * uF,
            QF = Math.abs(bF) * AF + Math.abs(oF) * uF;
          return IF.some((FF => rF + kF > FF.left - VF && rF - kF < FF.right + VF && GF + QF > FF.top - VF && GF - QF < FF.bottom + VF))
        }(FF.writtenAngle, JF, SF, cF);
      IF !== FF.away && FF.i4 && (FF.away = IF, FF.i4.classList.toggle("SoundCueAway", IF))
    }
    let RF = 0;

    function pF(FF) {
      var cF;
      clearTimeout(FF.timeout), null === (cF = FF.fade) || void 0 === cF || cF.cancel(), FF.fade = null, FF.kind = null, FF.writtenAngle = null, FF.away = !1, FF.i4 && (FF.i4.className = "SoundCue SoundCueIdle", FF.i4.style.rotate = "")
    }

    function fF(FF, cF) {
      var IF, KF, sF;
      const AF = performance.now();
      if (Math.abs((0, uF.u)(RF, cF)) < kF || AF - (null !== (IF = QF.get(FF)) && void 0 !== IF ? IF : -1 / 0) < 250) return;
      QF.set(FF, AF), null === (KF = BF) || void 0 === KF || KF();
      const iF = function(FF, cF) {
          const IF = zF.find((IF => IF.kind === FF && Math.abs((0, uF.u)(IF.direction, cF)) < YF));
          if (IF) return IF;
          return zF.find((FF => null === FF.kind)) || zF.reduce(((FF, cF) => cF.shownAt < FF.shownAt ? cF : FF))
        }(FF, cF),
        bF = iF.i4;
      bF && (clearTimeout(iF.timeout), null === (sF = iF.fade) || void 0 === sF || sF.cancel(), iF.kind = FF, iF.direction = cF, iF.shownAt = AF, bF.className = `SoundCue SoundCue-${FF}`, iF.away = !1, MF(iF, RF), tF(iF), iF.fade = bF.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), iF.timeout = setTimeout((() => {
        pF(iF)
      }), 1200))
    }

    function MF(FF, cF) {
      const IF = FF.direction - cF;
      IF !== FF.writtenAngle && FF.i4 && (FF.writtenAngle = IF, FF.i4.style.rotate = `${IF}rad`, tF(FF))
    }

    function eF(FF) {
      RF = FF;
      for (const cF of zF) null !== cF.kind && MF(cF, FF)
    }
    const DF = (0, KF.memo)((function() {
        const FF = (0, KF.useRef)(null);
        return (0, KF.useEffect)((() => {
          const cF = FF.current,
            IF = () => {
              const {
                anywhere: FF,
                boxes: IF
              } = (0, bF.b)();
              cF.classList.toggle("SoundDirectionsHidden", FF), JF = cF.getBoundingClientRect(), SF = IF;
              for (const cF of zF) tF(cF)
            };
          let KF = 0;
          const sF = () => {
            cancelAnimationFrame(KF), KF = requestAnimationFrame((() => {
              KF = requestAnimationFrame(IF)
            }))
          };
          IF(), BF = IF, window.addEventListener("resize", sF);
          const AF = (0, bF.h)(IF),
            uF = new ResizeObserver(IF);
          return uF.observe(cF), () => {
            uF.disconnect(), AF(), window.removeEventListener("resize", sF), cancelAnimationFrame(KF), BF = null, JF = null, SF = []
          }
        }), []), (0, KF.useEffect)((() => {
          const FF = (0, AF.e)("turnSoundCues", eF),
            cF = (0, iF.b)(fF);
          return () => {
            cF(), FF(), zF.forEach(pF), QF.clear()
          }
        }), []), (0, GF.jsx)("div", {
          ref: FF,
          className: "SoundDirections",
          children: zF.map(((FF, cF) => (0, GF.jsx)("div", {
            ref: cF => {
              FF.i4 = cF
            },
            className: "SoundCue SoundCueIdle"
          }, cF)))
        })
      })),
      LF = (0, KF.memo)((function() {
        const {
          clientEscMenuOptions: FF
        } = (0, sF.n)(["clientEscMenuOptions"]);
        return FF.showSoundDirections ? (0, GF.jsxs)(GF.Fragment, {
          children: [(0, GF.jsx)(DF, {}), (0, GF.jsx)(CF, {})]
        }) : null
      })),
      CF = (0, KF.memo)((function() {
        const [FF, cF] = (0, KF.useState)((() => {
          var FF;
          return null === (FF = oF.gameBridge.latest("localPlayerAlive")) || void 0 === FF || FF
        }));
        return (0, rF.c)("localPlayerAliveSet", cF), (0, bF.f)(!FF), null
      }))
  },
  39531: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF,
      f: () => iF,
      h: () => oF
    });
    var KF = IF(83);
    const sF = new Set,
      AF = new Set;

    function uF() {
      for (const FF of AF) FF()
    }

    function iF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, KF.useEffect)((() => FF ? function() {
        const FF = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sF.add(FF), uF(), () => {
          sF.delete(FF) && uF()
        }
      }(cF) : void 0), [FF, cF]), (0, KF.useEffect)((() => {
        FF && uF()
      }), [FF, IF])
    }

    function bF() {
      const FF = [];
      for (const {
          element: IF
        }
        of sF) {
        var cF;
        if (null === IF) return {
          anywhere: !0,
          boxes: []
        };
        const KF = null === (cF = IF.current) || void 0 === cF ? void 0 : cF.getBoundingClientRect();
        KF && KF.width > 0 && FF.push(KF)
      }
      return {
        anywhere: !1,
        boxes: FF
      }
    }

    function oF(FF) {
      return AF.add(FF), () => {
        AF.delete(FF)
      }
    }
  },
  39515: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => AF
    });
    let KF = !1;

    function sF() {
      return KF
    }

    function AF(FF) {
      return KF !== FF && (KF = FF, !0)
    }
  },
  44105: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      startPadGameplay: () => RF
    });
    IF(44002);
    var KF = IF(44006),
      sF = IF(2811),
      AF = IF(26),
      uF = IF(42082),
      iF = IF(2694),
      bF = IF(42110),
      oF = IF(34),
      rF = IF(2707),
      GF = IF(41432),
      kF = IF(10844),
      QF = IF(44010);
    const YF = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var zF = IF(44025),
      BF = IF(10826),
      JF = IF(42118);
    const SF = FF => FF.padSneakToggled || !!AF.c.get("clientEscMenuOptions").crouchIsToggle && FF.crouchToggled,
      VF = () => {
        const FF = (() => {
          const FF = (0, kF.b)();
          let cF = YF;
          const IF = new QF.e;
          let KF = !1,
            sF = 0;
          const AF = () => {
            const IF = performance.now(),
              AF = 0 === sF ? 0 : IF - sF;
            if (sF = IF, !KF) return FF.discardPending(), null;
            const uF = (0, QF.n)(cF, AF),
              iF = FF.drainLookDelta(),
              bF = (0, GF.j)();
            return {
              Jm: (uF.Jm + iF.Jm) * bF,
              Rm: (uF.Rm + iF.Rm) * bF
            }
          };
          return {
            update: (FF, sF, uF, iF) => {
              FF.camera.mFF !== AF && (FF.camera.mFF = AF), KF = !0, cF = (0, QF.o)(IF, sF, uF, iF, performance.now())
            },
            release: () => {
              KF = !1, cF = YF, IF.reset()
            },
            uninstall: FF => {
              FF.camera.mFF === AF && (FF.camera.mFF = null)
            }
          }
        })();
        return {
          update: (cF, IF, KF) => {
            FF.update((0, rF.h)(), cF, IF, KF)
          },
          release: FF.release,
          uninstall: () => {
            const cF = (0, rF.h)();
            cF && FF.uninstall(cF)
          }
        }
      };
    var tF = IF(44022);
    IF(40680), IF(10720);
    IF(10739).d;
    const RF = () => {
      const FF = (0, tF.e)((() => {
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
            bodies: () => (0, uF.d)(),
            look: VF(),
            move: (cF, IF) => {
              const KF = (0, rF.h)(),
                sF = KF.dD.EsF();
              if (FF.x = cF.x, FF.y = cF.y, FF.magnitude = cF.magnitude, FF.headingOffset = cF.headingOffset, FF.jumpHeld = cF.jumpHeld, cF.jumpPressed && (FF.jumpPressedSinceTick = !0), FF.running = cF.running, FF.sprintHeld = cF.sprintHeld, IF) {
                const cF = (0, zF.g)({
                  ...IF,
                  descending: KF.dD.csF(KF.lN).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!KF.mV.canCrouch,
                  toggled: SF(sF)
                });
                FF.crouchHeld = cF.crouchHeld, sF.padSneakToggled = cF.toggled, sF.crouchToggled = !1, (0, BF.f)(cF.toggled)
              }
              sF.gamepad = FF
            },
            stopMoving: () => {
              var cF;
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
              const IF = null === (cF = (0, rF.h)()) || void 0 === cF ? void 0 : cF.dD.EsF();
              (null === IF || void 0 === IF ? void 0 : IF.gamepad) === FF && (IF.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: FF => {
              const cF = (0, rF.h)(),
                IF = null === cF || void 0 === cF ? void 0 : cF.dD.EsF();
              "touch" === FF ? ((0, BF.f)(!1), null !== IF && void 0 !== IF && IF.padSneakToggled && (IF.padSneakToggled = !1, IF.isTouchscreen && !IF.gamepad && cF.dD.tsF(cF.lN).setCrouching(!!cF.mV.canCrouch && IF.touchCrouch))) : "gamepad" === FF && IF && (0, BF.f)(SF(IF))
            },
            hasPlayer: () => {
              var FF;
              return !(null === (FF = (0, rF.h)()) || void 0 === FF || !FF.lN)
            },
            isPlayerDead: () => {
              var FF;
              const cF = (0, rF.h)();
              return !1 === (null === (FF = cF.dD.hsF(cF.lN)) || void 0 === FF ? void 0 : FF.isAlive)
            },
            isReplayMode: () => {
              var FF, cF;
              return !(null === (FF = (0, rF.d)()) || void 0 === FF || null === (cF = FF.client) || void 0 === cF || !cF.isReplayMode())
            },
            isFreeCameraOn: () => {
              var FF, cF, IF;
              return !(null === (FF = (0, rF.d)()) || void 0 === FF || null === (cF = FF.client) || void 0 === cF || null === (IF = cF.freeCameraController) || void 0 === IF || !IF.isEnabled())
            },
            targetsBlock: () => !!(0, rF.h)().fKF,
            selectedSlotEmpty: () => {
              var FF;
              const cF = (0, rF.h)();
              return !(null !== (FF = cF.dD.psF(cF.lN)) && void 0 !== FF && FF.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const FF = (0, rF.h)().mV;
              return !!FF.creative && !!FF.canPickBlocks
            },
            zoomAllowed: () => !!(0, rF.h)().mV.canUseZoomKey,
            scrollHotbar: FF => {
              oF.k.YG("ScrollInventorySlot", FF)
            },
            hasFullInventory: () => (0, bF.b)((0, rF.h)()),
            hasLobbyTab: () => (0, JF.b)((0, rF.h)().mV),
            contextActionInputs: () => {
              var FF, cF, IF, KF;
              const sF = (0, rF.h)();
              return {
                holdingGun: !(null === (FF = sF.dD.msF(sF.lN)) || void 0 === FF || null === (cF = FF.pD) || void 0 === cF || !cF.isGun()),
                customButtons: null !== (IF = sF.mV.customButtons) && void 0 !== IF ? IF : null,
                touchscreenActionButton: null !== (KF = sF.mV.touchscreenActionButton) && void 0 !== KF ? KF : null
              }
            },
            pressTouchButton: FF => {
              (0, iF.sendColyMessage)(sF.ek, FF)
            }
          }
        })()),
        cF = (0, KF.c)(),
        IF = null,
        AF = null;
      return () => {
        FF(), cF(), null === IF || void 0 === IF || IF(), null === AF || void 0 === AF || AF()
      }
    }
  },
  39724: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF,
      d: () => QF,
      f: () => kF,
      i: () => uF,
      m: () => zF,
      p: () => GF,
      q: () => bF,
      r: () => BF,
      s: () => oF,
      u: () => iF,
      x: () => rF
    });
    const KF = Math.PI / 2 - .001,
      sF = 2 * Math.PI,
      AF = 1e-9;

    function uF(FF, cF) {
      cF.heading = FF.heading, cF.pitch = FF.pitch
    }

    function iF(FF, cF) {
      const IF = cF - FF;
      return IF - sF * Math.floor((IF + Math.PI) / sF)
    }

    function bF(FF, cF, IF) {
      return FF + iF(FF, cF) * IF
    }

    function oF(FF) {
      if (!Number.isFinite(FF)) return FF;
      const cF = FF - sF * Math.floor(FF / sF);
      return cF < sF ? cF : 0
    }

    function rF(FF, cF) {
      return FF + iF(FF, cF)
    }

    function GF(FF) {
      return FF < .5 ? 4 * FF * FF * FF : 1 - (-2 * FF + 2) ** 3 / 2
    }

    function kF(FF) {
      return Math.max(-KF, Math.min(KF, FF))
    }

    function QF(FF, cF, IF) {
      const KF = Math.cos(cF);
      return IF[0] = KF * Math.sin(FF), IF[1] = -Math.sin(cF), IF[2] = KF * Math.cos(FF), IF
    }

    function YF(FF, cF, IF, KF) {
      const sF = Math.sqrt(FF * FF + IF * IF);
      return sF < AF && Math.abs(cF) < AF || (sF >= AF && (KF.heading = Math.atan2(FF, IF)), KF.pitch = kF(Math.atan2(-cF, sF) + 0)), KF
    }

    function zF(FF, cF) {
      return YF(FF[0], FF[1], FF[2], cF)
    }

    function BF(FF, cF, IF) {
      return YF(cF[0] - FF[0], cF[1] - FF[1], cF[2] - FF[2], IF)
    }
  },
  39506: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF
    });
    var KF = IF(440),
      sF = IF(26),
      AF = IF(39515),
      uF = IF(1905),
      iF = IF(2266);

    function bF(FF, cF) {
      var IF, bF, oF;
      if (!sF.c.get("isKeydownEnabled") || FF.repeat) return;
      const rF = FF.code;
      "Escape" === FF.key ? (0, uF.e)(FF) : null !== (IF = iF.u.OpenSettings) && void 0 !== IF && IF.includes(rF) ? (0, uF.D)(FF, KF.q.SETTINGS) : null !== (bF = iF.u.OpenCharacterCustomization) && void 0 !== bF && bF.includes(rF) ? (0, AF.e)() || (0, uF.D)(FF, KF.q.CUSTOMISATION, cF()) : null !== (oF = iF.u.ShowDebugOverlay) && void 0 !== oF && oF.includes(rF) && sF.c.set({
        showDebugOverlay: !sF.c.get("showDebugOverlay")
      })
    }
  },
  39833: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => QF,
      g: () => kF,
      k: () => rF,
      m: () => GF
    });
    const KF = "Plugin|SeasonPass|RewardsCredited",
      sF = 40;
    var AF = IF(11273),
      uF = IF(39840),
      iF = IF(3895),
      bF = IF(34);
    let oF = null;

    function rF(FF) {
      oF = FF
    }

    function GF() {
      const FF = oF;
      return oF = null, FF
    }

    function kF(FF) {
      return "refetchCode" === FF || "devDownloadJson" === FF || FF.startsWith("Plugin")
    }

    function QF(FF, cF) {
      if ("refetchCode" !== FF)
        if ("Plugin|WorldBuilder|WorldLinked" !== FF)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== FF)
            if (FF !== uF.c)
              if (FF !== KF)
                if (FF !== AF.j) Promise.all([IF.e(130), IF.e(131), IF.e(127), IF.e(128), IF.e(273)]).then((() => IF(56330))).then((IF => {
                  let {
                    runClientGameMessage: KF
                  } = IF;
                  KF(FF, cF)
                })).catch((cF => {
                  console.error(`Game message ${FF} failed`, cF)
                }));
                else {
                  const KF = (0, AF.e)(cF);
                  if (null === KF) return;
                  Promise.all([IF.e(222), IF.e(221)]).then((() => IF(11247))).then((FF => {
                    let {
                      openRankBenefitPopup: cF
                    } = FF;
                    cF(KF)
                  })).catch((cF => {
                    console.error(`Game message ${FF} failed`, cF)
                  }))
                }
      else {
        const KF = function(FF) {
          if (!Array.isArray(FF)) return null;
          const cF = FF.filter((FF => "string" === typeof(null === FF || void 0 === FF ? void 0 : FF.name) && "number" === typeof(null === FF || void 0 === FF ? void 0 : FF.amount))).slice(0, sF).map((FF => {
            let {
              name: cF,
              amount: IF
            } = FF;
            return {
              name: cF,
              amount: IF
            }
          }));
          return cF.length > 0 ? cF : null
        }(cF);
        if (null === KF) return;
        IF.e(654).then((() => IF(56321))).then((FF => {
          let {
            openSeasonPassRewardsCreditedPopup: cF
          } = FF;
          cF(KF)
        })).catch((cF => {
          console.error(`Game message ${FF} failed`, cF)
        }))
      } else(0, iF.b)() && Promise.all([IF.e(277), IF.e(336), IF.e(250)]).then((() => IF(44299))).then((FF => {
        let {
          achievementClientState: IF
        } = FF;
        IF.applyServerMessage(cF)
      })).catch((FF => {
        console.error("Achievements message failed", FF)
      }));
      else bF.k.YG("showPetUi", cF);
      else bF.k.YG("WorldLinkedSchematic", cF);
      else bF.k.YG("refetchCode")
    }
  },
  39840: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      c: () => KF,
      f: () => iF
    });
    const KF = "Plugin|Achievements",
      sF = 8,
      AF = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function uF(FF) {
      return "object" === typeof FF && null !== FF && !Array.isArray(FF)
    }

    function iF(FF) {
      return uF(FF) && AF.includes(FF.achKind) ? FF : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11273: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => bF,
      i: () => uF,
      j: () => KF
    });
    const KF = "Plugin|RankBenefits|Popup",
      sF = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      AF = 32,
      uF = 4e3,
      iF = 200;

    function bF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const {
        benefit: cF,
        titleKey: IF,
        textKey: KF,
        params: uF,
        lapsed: bF,
        textKeyNoPurchase: oF,
        details: rF,
        noteKey: GF,
        onlyWhereSold: kF,
        limitLine: QF
      } = FF;
      if (YF = cF, !sF.includes(YF) || "string" !== typeof IF || "string" !== typeof KF || "boolean" !== typeof bF) return null;
      var YF;
      const zF = {};
      if ("object" === typeof uF && null !== uF)
        for (const [sF, AF] of Object.entries(uF)) "string" !== typeof AF && "number" !== typeof AF || (zF[sF] = AF);
      const BF = Array.isArray(rF) ? rF.filter((FF => "string" === typeof FF)).slice(0, AF) : [];
      return {
        benefit: cF,
        titleKey: IF,
        textKey: KF,
        params: zF,
        lapsed: bF,
        ..."string" === typeof oF ? {
          textKeyNoPurchase: oF
        } : {},
        ...BF.length > 0 ? {
          details: BF
        } : {},
        ..."string" === typeof GF ? {
          noteKey: GF
        } : {},
        ...!0 === kF ? {
          onlyWhereSold: kF
        } : {},
        ..."string" === typeof QF && "" !== QF ? {
          limitLine: QF.slice(0, iF)
        } : {}
      }
    }
  },
  42006: (FF, cF, IF) => {
    function KF(FF, cF, IF, KF, sF) {
      var AF = {};
      return Object.keys(KF).forEach((function(FF) {
        AF[FF] = KF[FF]
      })), AF.enumerable = !!AF.enumerable, AF.configurable = !!AF.configurable, ("value" in AF || AF.initializer) && (AF.writable = !0), AF = IF.slice().reverse().reduce((function(IF, KF) {
        return KF(FF, cF, IF) || IF
      }), AF), sF && void 0 !== AF.initializer && (AF.value = AF.initializer ? AF.initializer.call(sF) : void 0, AF.initializer = void 0), void 0 === AF.initializer && (Object.defineProperty(FF, cF, AF), AF = null), AF
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  42004: (FF, cF, IF) => {
    function KF(FF, cF, IF, KF) {
      IF && Object.defineProperty(FF, cF, {
        enumerable: IF.enumerable,
        configurable: IF.configurable,
        writable: IF.writable,
        value: IF.initializer ? IF.initializer.call(KF) : void 0
      })
    }
    IF.d(cF, {
      b: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);