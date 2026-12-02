export const id = 221;
export const ids = [221];
export const modules = {
  42083: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => kU,
      e: () => DU
    });
    var qU = yU(3203);
    let RU = null;

    function DU(UU) {
      return null !== RU && UU === RU
    }

    function VU() {
      this.QUU = !1, this.stopPropagation = !1, this.AUU = !1, this.disabled = !1
    }
    class kU {
      constructor(UU, oU) {
        this.version = "0.7.0";
        var yU = Object.assign({}, new VU, oU || {});
        this.element = UU || document, this.QUU = !!yU.QUU, this.stopPropagation = !!yU.stopPropagation, this.AUU = !!yU.AUU, this.disabled = !!yU.disabled, this.filterEvents = (UU, oU) => !0, this.ignoreEvent = UU => !1, this.down = new qU.EventEmitter, this.up = new qU.EventEmitter, this.state = {}, this.HUU = {
          dx: 0,
          dy: 0,
          JRU: 0,
          GRU: 0,
          YRU: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? ZU(this) : document.addEventListener("DOMContentLoaded", (UU => {
          ZU(this)
        }), {
          once: !0
        })
      }
      bind(UU) {
        for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
        yU.forEach((oU => {
          var yU = this._keyBindmap[oU] || [];
          yU.includes(UU) || (yU.push(UU), this._keyBindmap[oU] = yU)
        })), this.state[UU] = !!this.state[UU], this.pressCount[UU] = this.pressCount[UU] || 0, this.releaseCount[UU] = this.releaseCount[UU] || 0
      }
      unbind(UU) {
        for (var oU in this._keyBindmap) {
          var yU = this._keyBindmap[oU],
            qU = yU.indexOf(UU);
          qU > -1 && yU.splice(qU, 1)
        }
      }
      getBindings() {
        var UU = {};
        for (var oU in this._keyBindmap) {
          this._keyBindmap[oU].forEach((yU => {
            UU[yU] = UU[yU] || [], UU[yU].push(oU)
          }))
        }
        return UU
      }
      NT() {
        MU(this.HUU), MU(this.pressCount), MU(this.releaseCount)
      }
    }

    function MU(UU) {
      for (var oU in UU) UU[oU] = 0
    }

    function ZU(UU) {
      window.addEventListener("keydown", CU.bind(null, UU, !0), !1), window.addEventListener("keyup", CU.bind(null, UU, !1), !1);
      var oU = {
        passive: !0
      };
      UU.element.addEventListener("touchstart", PU.bind(void 0, UU), {
        passive: !1
      }), UU.element.addEventListener("touchend", mU.bind(void 0, UU), oU), UU.element.addEventListener("mousedown", wU.bind(null, UU, !0), oU), window.document.addEventListener("mouseup", wU.bind(null, UU, !1), oU), UU.element.addEventListener("touchmove", KU.bind(null, UU), oU), UU.element.addEventListener("mousemove", KU.bind(null, UU), oU), window.PointerEvent, UU.element.addEventListener("wheel", FU.bind(null, UU), oU), UU.element.addEventListener("contextmenu", eU.bind(null, UU), !1), window.addEventListener("blur", rU.bind(null, UU), !1)
    }
    var nU = 0,
      TU = 0,
      hU = null;

    function PU(UU, oU) {
      oU.preventDefault(), pU(oU)
    }

    function pU(UU) {
      let oU = !1;
      for (let yU = 0; yU < UU.touches.length; ++yU)
        if (UU.touches[yU].identifier === hU) {
          oU = !0;
          break
        } if (!oU) {
        const oU = UU.changedTouches[0];
        nU = oU.clientX, TU = oU.clientY, hU = oU.identifier
      }
    }

    function mU(UU, oU) {
      for (var yU = oU.changedTouches, qU = 0; qU < yU.length; ++qU) yU[qU].identifier === hU && (hU = null)
    }

    function CU(UU, oU, yU) {
      if (!UU.ignoreEvent(yU)) try {
        aU(UU, yU), oU && yU.isTrusted && !yU.repeat && UU._keyStates[yU.code] && OU(UU, yU.code)
      } finally {
        JU(yU.code, oU, UU, yU)
      }
    }

    function wU(UU, oU, yU) {
      if (!UU.ignoreEvent(yU)) try {
        aU(UU, yU)
      } finally {
        ! function(UU, oU, yU) {
          if ("pointerId" in yU)
            if (oU) {
              if (null !== UU._touches.currID) return;
              UU._touches.currID = yU.pointerId
            } else {
              if (UU._touches.currID !== yU.pointerId) return;
              UU._touches.currID = null
            } var qU = "button" in yU ? yU.button + 1 : 1;
          JU("Mouse" + qU, oU, UU, yU)
        }(UU, oU, yU)
      }
    }

    function KU(UU, oU) {
      var yU = oU.movementX || oU.mozMovementX || 0,
        qU = oU.movementY || oU.mozMovementY || 0;
      if (oU.touches && 0 === (yU | qU)) {
        var RU = function(UU) {
          pU(UU);
          for (let oU = 0; oU < UU.changedTouches.length; ++oU)
            if (UU.changedTouches[oU].identifier == hU) {
              const yU = UU.changedTouches[oU],
                qU = [yU.clientX - nU, yU.clientY - TU];
              return nU = yU.clientX, TU = yU.clientY, qU
            } return console.error(`Did not find touch id ${hU}`), [0, 0]
        }(oU);
        yU = RU[0], qU = RU[1]
      }
      UU.HUU.dx += yU, UU.HUU.dy += qU
    }

    function FU(UU, oU) {
      aU(UU, oU);
      var yU = 1;
      switch (oU.deltaMode) {
        case 0:
          yU = 1;
          break;
        case 1:
          yU = 12;
          break;
        case 2:
          yU = UU.element.clientHeight || window.innerHeight
      }
      UU.HUU.JRU += (oU.deltaX || 0) * yU, UU.HUU.GRU += (oU.deltaY || 0) * yU, UU.HUU.YRU += (oU.deltaZ || 0) * yU
    }

    function eU(UU, oU) {
      if (!UU.AUU) return oU.preventDefault(), !1
    }
    var lU = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function sU(UU, oU) {
      return !!UU[lU[oU]] || ("AltRight" === oU || "ControlLeft" === oU) && "function" === typeof UU.getModifierState && !0 === UU.getModifierState("AltGraph")
    }

    function rU(UU, oU) {
      for (var yU in UU._modifiersHeldThroughBlur = {}, lU) UU._keyStates[yU] && (UU._modifiersHeldThroughBlur[yU] = !0);
      oU && oU.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (UU) {
          return !0
        }
      }() && (clearTimeout(UU._blurRelease), UU._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var oU in UU._modifiersHeldThroughBlur = {}, UU._keyStates) UU._keyStates[oU] && !/^Mouse\d/.test(oU) && OU(UU, oU)
      }), 0))
    }

    function aU(UU, oU) {
      var yU = UU._modifiersHeldThroughBlur;
      if (yU && oU.isTrusted && document.hasFocus())
        for (var qU in yU) delete yU[qU], UU._keyStates[qU] && qU !== oU.code && (sU(oU, qU) || OU(UU, qU))
    }

    function OU(UU, oU) {
      const yU = {
          code: oU,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        qU = RU;
      RU = yU;
      try {
        JU(oU, !1, UU, yU)
      } finally {
        RU = qU
      }
    }

    function JU(UU, oU, yU, qU) {
      var RU = yU._keyBindmap[UU];
      RU && (GU(yU._keyStates[UU], oU) && (yU._keyStates[UU] = oU, RU.forEach((UU => {
        (!yU.filterEvents || yU.filterEvents(qU, UU)) && function(UU, oU, yU, qU) {
          var RU = oU ? yU.pressCount : yU.releaseCount;
          RU[UU] = (RU[UU] || 0) + 1;
          var DU = yU._bindPressCount[UU] || 0;
          (DU += oU ? 1 : -1) < 0 && (DU = 0);
          yU._bindPressCount[UU] = DU;
          var VU = yU.state[UU];
          if (GU(VU, DU)) {
            yU.state[UU] = DU > 0;
            var kU = oU ? yU.down : yU.up;
            yU.disabled || kU.emit(UU, qU)
          }
        }(UU, oU, yU, qU)
      }))), "button" in qU || (yU.QUU && !qU.defaultPrevented && qU.preventDefault(), yU.stopPropagation && qU.stopPropagation()))
    }

    function GU(UU, oU) {
      return UU ? !oU : oU
    }
  },
  39593: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => mU,
      i: () => CU
    });
    var qU = yU(68),
      RU = yU(1793),
      DU = yU(2385),
      VU = yU(39586),
      kU = yU(734),
      MU = yU(1350),
      ZU = yU.n(MU),
      nU = yU(1548);
    const TU = [hU()];

    function hU() {
      return {
        source: null,
        direction: null,
        E1: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function PU(UU) {
      return TU.find((oU => null !== oU.source && oU.source === UU))
    }

    function pU(UU) {
      clearTimeout(UU.timeout), UU.source = null, UU.direction = null, UU.writtenAngle = null, UU.E1 && (UU.E1.style.rotate = "")
    }
    const mU = (0, qU.memo)((function() {
      const [, UU] = (0, qU.useReducer)((UU => UU + 1), 0);
      return (0, RU.i)("damagedByOtherPlayer", (oU => {
        let {
          sD: yU,
          direction: qU
        } = oU;
        const RU = yU || "nonDirectional",
          DU = function(UU) {
            var oU;
            const yU = null !== (oU = PU(UU)) && void 0 !== oU ? oU : TU.find((UU => null === UU.source));
            if (yU) return yU;
            const qU = {
              source: null,
              direction: null,
              E1: null,
              timeout: void 0,
              writtenAngle: null
            };
            return TU.push(qU), qU
          }(RU);
        clearTimeout(DU.timeout), DU.source = RU, DU.direction = qU, DU.timeout = setTimeout((() => {
          pU(DU), UU()
        }), 800), UU()
      })), (0, DU.c)("kill", (oU => {
        let {
          killer: yU,
          victim: qU
        } = oU;
        const RU = yU.local && PU(qU.id);
        RU && (pU(RU), UU())
      })), (0, qU.useEffect)((() => {
        const UU = (0, VU.g)("turnDamageIndicators", CU);
        return () => {
          UU(), TU.forEach(pU)
        }
      }), []), (0, nU.jsx)("div", {
        className: "DirectionalDamage",
        children: TU.map(((UU, oU) => (0, nU.jsx)("div", {
          ref: oU => {
            UU.E1 = oU
          },
          className: ZU()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, kU.P)(UU.direction),
            DamageIndicatorIdle: null === UU.source
          })
        }, oU)))
      })
    }));

    function CU(UU) {
      for (const oU of TU) {
        if (null === oU.source || (0, kU.P)(oU.direction)) continue;
        const yU = oU.direction - UU;
        yU !== oU.writtenAngle && (oU.writtenAngle = yU, oU.E1.style.rotate = `${yU}rad`)
      }
    }
  },
  39597: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => GU,
      e: () => OU
    });
    var qU = yU(68),
      RU = yU(21),
      DU = yU(39586),
      VU = yU(39600),
      kU = yU(39304),
      MU = yU(39432),
      ZU = yU(2335),
      nU = yU(2385),
      TU = yU(1548);
    const hU = 20 * Math.PI / 180,
      PU = new Map,
      pU = 25 * Math.PI / 180,
      mU = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        E1: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let CU = null,
      wU = null,
      KU = [];
    const FU = 2;

    function eU(UU) {
      const oU = "combat" === UU.kind || "explosion" === UU.kind,
        yU = null !== wU && null !== UU.writtenAngle && function(UU, oU, yU, qU) {
          const RU = oU.width / 3.8,
            DU = (qU ? .7 : .35) * RU + 1,
            VU = (qU ? .175 : .1) * RU + 1,
            kU = oU.width / 2 - VU,
            MU = Math.sin(UU),
            ZU = Math.cos(UU),
            nU = oU.left + oU.width / 2 + MU * kU,
            TU = oU.top + oU.height / 2 - ZU * kU,
            hU = Math.abs(ZU) * DU + Math.abs(MU) * VU,
            PU = Math.abs(MU) * DU + Math.abs(ZU) * VU;
          return yU.some((UU => nU + hU > UU.left - FU && nU - hU < UU.right + FU && TU + PU > UU.top - FU && TU - PU < UU.bottom + FU))
        }(UU.writtenAngle, wU, KU, oU);
      yU !== UU.away && UU.E1 && (UU.away = yU, UU.E1.classList.toggle("SoundCueAway", yU))
    }
    let lU = 0;

    function sU(UU) {
      var oU;
      clearTimeout(UU.timeout), null === (oU = UU.fade) || void 0 === oU || oU.cancel(), UU.fade = null, UU.kind = null, UU.writtenAngle = null, UU.away = !1, UU.E1 && (UU.E1.className = "SoundCue SoundCueIdle", UU.E1.style.rotate = "")
    }

    function rU(UU, oU) {
      var yU, qU, RU;
      const DU = performance.now();
      if (Math.abs((0, VU.x)(lU, oU)) < hU || DU - (null !== (yU = PU.get(UU)) && void 0 !== yU ? yU : -1 / 0) < 250) return;
      PU.set(UU, DU), null === (qU = CU) || void 0 === qU || qU();
      const kU = function(UU, oU) {
          const yU = mU.find((yU => yU.kind === UU && Math.abs((0, VU.x)(yU.direction, oU)) < pU));
          if (yU) return yU;
          return mU.find((UU => null === UU.kind)) || mU.reduce(((UU, oU) => oU.shownAt < UU.shownAt ? oU : UU))
        }(UU, oU),
        MU = kU.E1;
      MU && (clearTimeout(kU.timeout), null === (RU = kU.fade) || void 0 === RU || RU.cancel(), kU.kind = UU, kU.direction = oU, kU.shownAt = DU, MU.className = `SoundCue SoundCue-${UU}`, kU.away = !1, aU(kU, lU), eU(kU), kU.fade = MU.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), kU.timeout = setTimeout((() => {
        sU(kU)
      }), 1200))
    }

    function aU(UU, oU) {
      const yU = UU.direction - oU;
      yU !== UU.writtenAngle && UU.E1 && (UU.writtenAngle = yU, UU.E1.style.rotate = `${yU}rad`, eU(UU))
    }

    function OU(UU) {
      lU = UU;
      for (const oU of mU) null !== oU.kind && aU(oU, UU)
    }
    const JU = (0, qU.memo)((function() {
        const UU = (0, qU.useRef)(null);
        return (0, qU.useEffect)((() => {
          const oU = UU.current,
            yU = () => {
              const {
                anywhere: UU,
                boxes: yU
              } = (0, MU.d)();
              oU.classList.toggle("SoundDirectionsHidden", UU), wU = oU.getBoundingClientRect(), KU = yU;
              for (const oU of mU) eU(oU)
            };
          let qU = 0;
          const RU = () => {
            cancelAnimationFrame(qU), qU = requestAnimationFrame((() => {
              qU = requestAnimationFrame(yU)
            }))
          };
          yU(), CU = yU, window.addEventListener("resize", RU);
          const DU = (0, MU.h)(yU),
            VU = new ResizeObserver(yU);
          return VU.observe(oU), () => {
            VU.disconnect(), DU(), window.removeEventListener("resize", RU), cancelAnimationFrame(qU), CU = null, wU = null, KU = []
          }
        }), []), (0, qU.useEffect)((() => {
          const UU = (0, DU.g)("turnSoundCues", OU),
            oU = (0, kU.d)(rU);
          return () => {
            oU(), UU(), mU.forEach(sU), PU.clear()
          }
        }), []), (0, TU.jsx)("div", {
          ref: UU,
          className: "SoundDirections",
          children: mU.map(((UU, oU) => (0, TU.jsx)("div", {
            ref: oU => {
              UU.E1 = oU
            },
            className: "SoundCue SoundCueIdle"
          }, oU)))
        })
      })),
      GU = (0, qU.memo)((function() {
        const {
          clientEscMenuOptions: UU
        } = (0, RU.q)(["clientEscMenuOptions"]);
        return UU.showSoundDirections ? (0, TU.jsxs)(TU.Fragment, {
          children: [(0, TU.jsx)(JU, {}), (0, TU.jsx)(YU, {})]
        }) : null
      })),
      YU = (0, qU.memo)((function() {
        const [UU, oU] = (0, qU.useState)((() => {
          var UU;
          return null === (UU = ZU.gameBridge.latest("localPlayerAlive")) || void 0 === UU || UU
        }));
        return (0, nU.c)("localPlayerAliveSet", oU), (0, MU.e)(!UU), null
      }))
  },
  39432: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => MU,
      e: () => kU,
      h: () => ZU
    });
    var qU = yU(68);
    const RU = new Set,
      DU = new Set;

    function VU() {
      for (const UU of DU) UU()
    }

    function kU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, qU.useEffect)((() => UU ? function() {
        const UU = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return RU.add(UU), VU(), () => {
          RU.delete(UU) && VU()
        }
      }(oU) : void 0), [UU, oU]), (0, qU.useEffect)((() => {
        UU && VU()
      }), [UU, yU])
    }

    function MU() {
      const UU = [];
      for (const {
          element: yU
        }
        of RU) {
        var oU;
        if (null === yU) return {
          anywhere: !0,
          boxes: []
        };
        const qU = null === (oU = yU.current) || void 0 === oU ? void 0 : oU.getBoundingClientRect();
        qU && qU.width > 0 && UU.push(qU)
      }
      return {
        anywhere: !1,
        boxes: UU
      }
    }

    function ZU(UU) {
      return DU.add(UU), () => {
        DU.delete(UU)
      }
    }
  },
  39415: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => RU,
      d: () => DU
    });
    let qU = !1;

    function RU() {
      return qU
    }

    function DU(UU) {
      return qU !== UU && (qU = UU, !0)
    }
  },
  44035: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      startPadGameplay: () => lU
    });
    yU(43916);
    var qU = yU(43925),
      RU = yU(2895),
      DU = yU(21),
      VU = yU(42055),
      kU = yU(2772),
      MU = yU(42078),
      ZU = yU(28),
      nU = yU(2794),
      TU = yU(41369),
      hU = yU(10598),
      PU = yU(43931);
    const pU = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var mU = yU(43950),
      CU = yU(10579),
      wU = yU(42080);
    const KU = UU => UU.padSneakToggled || !!DU.e.get("clientEscMenuOptions").crouchIsToggle && UU.crouchToggled,
      FU = () => {
        const UU = (() => {
          const UU = (0, hU.e)();
          let oU = pU;
          const yU = new PU.d;
          let qU = !1,
            RU = 0;
          const DU = () => {
            const yU = performance.now(),
              DU = 0 === RU ? 0 : yU - RU;
            if (RU = yU, !qU) return UU.discardPending(), null;
            const VU = (0, PU.l)(oU, DU),
              kU = UU.drainLookDelta(),
              MU = (0, TU.i)();
            return {
              zB: (VU.zB + kU.zB) * MU,
              kS: (VU.kS + kU.kS) * MU
            }
          };
          return {
            update: (UU, RU, VU, kU) => {
              UU.camera.hoU !== DU && (UU.camera.hoU = DU), qU = !0, oU = (0, PU.p)(yU, RU, VU, kU, performance.now())
            },
            release: () => {
              qU = !1, oU = pU, yU.reset()
            },
            uninstall: UU => {
              UU.camera.hoU === DU && (UU.camera.hoU = null)
            }
          }
        })();
        return {
          update: (oU, yU, qU) => {
            UU.update((0, nU.g)(), oU, yU, qU)
          },
          release: UU.release,
          uninstall: () => {
            const oU = (0, nU.g)();
            oU && UU.uninstall(oU)
          }
        }
      };
    var eU = yU(43943);
    yU(40590), yU(10487);
    yU(10500).e;
    const lU = () => {
      const UU = (0, eU.b)((() => {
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
            bodies: () => (0, VU.c)(),
            look: FU(),
            move: (oU, yU) => {
              const qU = (0, nU.g)(),
                RU = qU.YG.FDU();
              if (UU.x = oU.x, UU.y = oU.y, UU.magnitude = oU.magnitude, UU.headingOffset = oU.headingOffset, UU.jumpHeld = oU.jumpHeld, oU.jumpPressed && (UU.jumpPressedSinceTick = !0), UU.running = oU.running, UU.sprintHeld = oU.sprintHeld, yU) {
                const oU = (0, mU.g)({
                  ...yU,
                  descending: qU.YG.sRU(qU.zW).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!qU.MJ.canCrouch,
                  toggled: KU(RU)
                });
                UU.crouchHeld = oU.crouchHeld, RU.padSneakToggled = oU.toggled, RU.crouchToggled = !1, (0, CU.g)(oU.toggled)
              }
              RU.gamepad = UU
            },
            stopMoving: () => {
              var oU;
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
              const yU = null === (oU = (0, nU.g)()) || void 0 === oU ? void 0 : oU.YG.FDU();
              (null === yU || void 0 === yU ? void 0 : yU.gamepad) === UU && (yU.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: UU => {
              const oU = (0, nU.g)(),
                yU = null === oU || void 0 === oU ? void 0 : oU.YG.FDU();
              "touch" === UU ? ((0, CU.g)(!1), null !== yU && void 0 !== yU && yU.padSneakToggled && (yU.padSneakToggled = !1, yU.isTouchscreen && !yU.gamepad && oU.YG.BRU(oU.zW).setCrouching(!!oU.MJ.canCrouch && yU.touchCrouch))) : "gamepad" === UU && yU && (0, CU.g)(KU(yU))
            },
            hasPlayer: () => {
              var UU;
              return !(null === (UU = (0, nU.g)()) || void 0 === UU || !UU.zW)
            },
            isPlayerDead: () => {
              var UU;
              const oU = (0, nU.g)();
              return !1 === (null === (UU = oU.YG.TDU(oU.zW)) || void 0 === UU ? void 0 : UU.isAlive)
            },
            isReplayMode: () => {
              var UU, oU;
              return !(null === (UU = (0, nU.d)()) || void 0 === UU || null === (oU = UU.client) || void 0 === oU || !oU.isReplayMode())
            },
            isFreeCameraOn: () => {
              var UU, oU, yU;
              return !(null === (UU = (0, nU.d)()) || void 0 === UU || null === (oU = UU.client) || void 0 === oU || null === (yU = oU.freeCameraController) || void 0 === yU || !yU.isEnabled())
            },
            targetsBlock: () => !!(0, nU.g)().dqU,
            selectedSlotEmpty: () => {
              var UU;
              const oU = (0, nU.g)();
              return !(null !== (UU = oU.YG.SRU(oU.zW)) && void 0 !== UU && UU.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const UU = (0, nU.g)().MJ;
              return !!UU.creative && !!UU.canPickBlocks
            },
            zoomAllowed: () => !!(0, nU.g)().MJ.canUseZoomKey,
            scrollHotbar: UU => {
              ZU.m.MT("ScrollInventorySlot", UU)
            },
            hasFullInventory: () => (0, MU.b)((0, nU.g)()),
            hasLobbyTab: () => (0, wU.e)((0, nU.g)().MJ),
            contextActionInputs: () => {
              var UU, oU, yU, qU;
              const RU = (0, nU.g)();
              return {
                holdingGun: !(null === (UU = RU.YG.hDU(RU.zW)) || void 0 === UU || null === (oU = UU.sG) || void 0 === oU || !oU.isGun()),
                customButtons: null !== (yU = RU.MJ.customButtons) && void 0 !== yU ? yU : null,
                touchscreenActionButton: null !== (qU = RU.MJ.touchscreenActionButton) && void 0 !== qU ? qU : null
              }
            },
            pressTouchButton: UU => {
              (0, kU.sendColyMessage)(RU.Fj, UU)
            }
          }
        })()),
        oU = (0, qU.c)(),
        yU = null,
        DU = null;
      return () => {
        UU(), oU(), null === yU || void 0 === yU || yU(), null === DU || void 0 === DU || DU()
      }
    }
  },
  39600: (UU, oU, yU) => {
    yU.d(oU, {
      B: () => nU,
      c: () => qU,
      f: () => PU,
      g: () => hU,
      k: () => VU,
      n: () => mU,
      p: () => TU,
      r: () => MU,
      v: () => CU,
      w: () => ZU,
      x: () => kU
    });
    const qU = Math.PI / 2 - .001,
      RU = 2 * Math.PI,
      DU = 1e-9;

    function VU(UU, oU) {
      oU.heading = UU.heading, oU.pitch = UU.pitch
    }

    function kU(UU, oU) {
      const yU = oU - UU;
      return yU - RU * Math.floor((yU + Math.PI) / RU)
    }

    function MU(UU, oU, yU) {
      return UU + kU(UU, oU) * yU
    }

    function ZU(UU) {
      if (!Number.isFinite(UU)) return UU;
      const oU = UU - RU * Math.floor(UU / RU);
      return oU < RU ? oU : 0
    }

    function nU(UU, oU) {
      return UU + kU(UU, oU)
    }

    function TU(UU) {
      return UU < .5 ? 4 * UU * UU * UU : 1 - (-2 * UU + 2) ** 3 / 2
    }

    function hU(UU) {
      return Math.max(-qU, Math.min(qU, UU))
    }

    function PU(UU, oU, yU) {
      const qU = Math.cos(oU);
      return yU[0] = qU * Math.sin(UU), yU[1] = -Math.sin(oU), yU[2] = qU * Math.cos(UU), yU
    }

    function pU(UU, oU, yU, qU) {
      const RU = Math.sqrt(UU * UU + yU * yU);
      return RU < DU && Math.abs(oU) < DU || (RU >= DU && (qU.heading = Math.atan2(UU, yU)), qU.pitch = hU(Math.atan2(-oU, RU) + 0)), qU
    }

    function mU(UU, oU) {
      return pU(UU[0], UU[1], UU[2], oU)
    }

    function CU(UU, oU, yU) {
      return pU(oU[0] - UU[0], oU[1] - UU[1], oU[2] - UU[2], yU)
    }
  },
  39407: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => MU
    });
    var qU = yU(390),
      RU = yU(21),
      DU = yU(39415),
      VU = yU(1980),
      kU = yU(2399);

    function MU(UU, oU) {
      var yU, MU, ZU;
      if (!RU.e.get("isKeydownEnabled") || UU.repeat) return;
      const nU = UU.code;
      "Escape" === UU.key ? (0, VU.g)(UU) : null !== (yU = kU.s.OpenSettings) && void 0 !== yU && yU.includes(nU) ? (0, VU.F)(UU, qU.p.SETTINGS) : null !== (MU = kU.s.OpenCharacterCustomization) && void 0 !== MU && MU.includes(nU) ? (0, DU.c)() || (0, VU.F)(UU, qU.p.CUSTOMISATION, oU()) : null !== (ZU = kU.s.ShowDebugOverlay) && void 0 !== ZU && ZU.includes(nU) && RU.e.set({
        showDebugOverlay: !RU.e.get("showDebugOverlay")
      })
    }
  },
  39702: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => PU,
      e: () => hU,
      f: () => nU,
      j: () => TU
    });
    const qU = "Plugin|SeasonPass|RewardsCredited",
      RU = 40;
    var DU = yU(11112),
      VU = yU(39711),
      kU = yU(3924),
      MU = yU(28);
    let ZU = null;

    function nU(UU) {
      ZU = UU
    }

    function TU() {
      const UU = ZU;
      return ZU = null, UU
    }

    function hU(UU) {
      return "refetchCode" === UU || "devDownloadJson" === UU || UU.startsWith("Plugin")
    }

    function PU(UU, oU) {
      if ("refetchCode" !== UU)
        if ("Plugin|WorldBuilder|WorldLinked" !== UU)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
            if (UU !== VU.h)
              if (UU !== qU)
                if (UU !== DU.g) Promise.all([yU.e(128), yU.e(129), yU.e(125), yU.e(126), yU.e(272)]).then((() => yU(55942))).then((yU => {
                  let {
                    runClientGameMessage: qU
                  } = yU;
                  qU(UU, oU)
                })).catch((oU => {
                  console.error(`Game message ${UU} failed`, oU)
                }));
                else {
                  const qU = (0, DU.b)(oU);
                  if (null === qU) return;
                  Promise.all([yU.e(220), yU.e(219)]).then((() => yU(11082))).then((UU => {
                    let {
                      openRankBenefitPopup: oU
                    } = UU;
                    oU(qU)
                  })).catch((oU => {
                    console.error(`Game message ${UU} failed`, oU)
                  }))
                }
      else {
        const qU = function(UU) {
          if (!Array.isArray(UU)) return null;
          const oU = UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.amount))).slice(0, RU).map((UU => {
            let {
              name: oU,
              amount: yU
            } = UU;
            return {
              name: oU,
              amount: yU
            }
          }));
          return oU.length > 0 ? oU : null
        }(oU);
        if (null === qU) return;
        yU.e(652).then((() => yU(55936))).then((UU => {
          let {
            openSeasonPassRewardsCreditedPopup: oU
          } = UU;
          oU(qU)
        })).catch((oU => {
          console.error(`Game message ${UU} failed`, oU)
        }))
      } else(0, kU.b)() && Promise.all([yU.e(276), yU.e(334), yU.e(247)]).then((() => yU(44273))).then((UU => {
        let {
          achievementClientState: yU
        } = UU;
        yU.applyServerMessage(oU)
      })).catch((UU => {
        console.error("Achievements message failed", UU)
      }));
      else MU.m.MT("showPetUi", oU);
      else MU.m.MT("WorldLinkedSchematic", oU);
      else MU.m.MT("refetchCode")
    }
  },
  39711: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => RU,
      h: () => qU,
      j: () => kU
    });
    const qU = "Plugin|Achievements",
      RU = 8,
      DU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function VU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function kU(UU) {
      return VU(UU) && DU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11112: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => MU,
      e: () => VU,
      g: () => qU
    });
    const qU = "Plugin|RankBenefits|Popup",
      RU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      DU = 32,
      VU = 4e3,
      kU = 200;

    function MU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        benefit: oU,
        titleKey: yU,
        textKey: qU,
        params: VU,
        lapsed: MU,
        textKeyNoPurchase: ZU,
        details: nU,
        noteKey: TU,
        onlyWhereSold: hU,
        limitLine: PU
      } = UU;
      if (pU = oU, !RU.includes(pU) || "string" !== typeof yU || "string" !== typeof qU || "boolean" !== typeof MU) return null;
      var pU;
      const mU = {};
      if ("object" === typeof VU && null !== VU)
        for (const [RU, DU] of Object.entries(VU)) "string" !== typeof DU && "number" !== typeof DU || (mU[RU] = DU);
      const CU = Array.isArray(nU) ? nU.filter((UU => "string" === typeof UU)).slice(0, DU) : [];
      return {
        benefit: oU,
        titleKey: yU,
        textKey: qU,
        params: mU,
        lapsed: MU,
        ..."string" === typeof ZU ? {
          textKeyNoPurchase: ZU
        } : {},
        ...CU.length > 0 ? {
          details: CU
        } : {},
        ..."string" === typeof TU ? {
          noteKey: TU
        } : {},
        ...!0 === hU ? {
          onlyWhereSold: hU
        } : {},
        ..."string" === typeof PU && "" !== PU ? {
          limitLine: PU.slice(0, kU)
        } : {}
      }
    }
  },
  41985: (UU, oU, yU) => {
    function qU(UU, oU, yU, qU, RU) {
      var DU = {};
      return Object.keys(qU).forEach((function(UU) {
        DU[UU] = qU[UU]
      })), DU.enumerable = !!DU.enumerable, DU.configurable = !!DU.configurable, ("value" in DU || DU.initializer) && (DU.writable = !0), DU = yU.slice().reverse().reduce((function(yU, qU) {
        return qU(UU, oU, yU) || yU
      }), DU), RU && void 0 !== DU.initializer && (DU.value = DU.initializer ? DU.initializer.call(RU) : void 0, DU.initializer = void 0), void 0 === DU.initializer && (Object.defineProperty(UU, oU, DU), DU = null), DU
    }
    yU.d(oU, {
      b: () => qU
    })
  },
  41977: (UU, oU, yU) => {
    function qU(UU, oU, yU, qU) {
      yU && Object.defineProperty(UU, oU, {
        enumerable: yU.enumerable,
        configurable: yU.configurable,
        writable: yU.writable,
        value: yU.initializer ? yU.initializer.call(qU) : void 0
      })
    }
    yU.d(oU, {
      d: () => qU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);