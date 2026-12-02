export const id = 218;
export const ids = [218];
export const modules = {
  42055: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      h: () => fV
    });
    var tV = PV(3181);
    let pV = null;

    function fV(VV) {
      return null !== pV && VV === pV
    }

    function IV() {
      this.q_ = !1, this.stopPropagation = !1, this.N_ = !1, this.disabled = !1
    }
    class SV {
      constructor(VV, XV) {
        this.version = "0.7.0";
        var PV = Object.assign({}, new IV, XV || {});
        this.element = VV || document, this.q_ = !!PV.q_, this.stopPropagation = !!PV.stopPropagation, this.N_ = !!PV.N_, this.disabled = !!PV.disabled, this.filterEvents = (VV, XV) => !0, this.ignoreEvent = VV => !1, this.down = new tV.EventEmitter, this.up = new tV.EventEmitter, this.state = {}, this.M_ = {
          dx: 0,
          dy: 0,
          ktV: 0,
          LtV: 0,
          TtV: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? jV(this) : document.addEventListener("DOMContentLoaded", (VV => {
          jV(this)
        }), {
          once: !0
        })
      }
      bind(VV) {
        for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
        PV.forEach((XV => {
          var PV = this._keyBindmap[XV] || [];
          PV.includes(VV) || (PV.push(VV), this._keyBindmap[XV] = PV)
        })), this.state[VV] = !!this.state[VV], this.pressCount[VV] = this.pressCount[VV] || 0, this.releaseCount[VV] = this.releaseCount[VV] || 0
      }
      unbind(VV) {
        for (var XV in this._keyBindmap) {
          var PV = this._keyBindmap[XV],
            tV = PV.indexOf(VV);
          tV > -1 && PV.splice(tV, 1)
        }
      }
      getBindings() {
        var VV = {};
        for (var XV in this._keyBindmap) {
          this._keyBindmap[XV].forEach((PV => {
            VV[PV] = VV[PV] || [], VV[PV].push(XV)
          }))
        }
        return VV
      }
      rc() {
        gV(this.M_), gV(this.pressCount), gV(this.releaseCount)
      }
    }

    function gV(VV) {
      for (var XV in VV) VV[XV] = 0
    }

    function jV(VV) {
      window.addEventListener("keydown", wV.bind(null, VV, !0), !1), window.addEventListener("keyup", wV.bind(null, VV, !1), !1);
      var XV = {
        passive: !0
      };
      VV.element.addEventListener("touchstart", kV.bind(void 0, VV), {
        passive: !1
      }), VV.element.addEventListener("touchend", TV.bind(void 0, VV), XV), VV.element.addEventListener("mousedown", nV.bind(null, VV, !0), XV), window.document.addEventListener("mouseup", nV.bind(null, VV, !1), XV), VV.element.addEventListener("touchmove", eV.bind(null, VV), XV), VV.element.addEventListener("mousemove", eV.bind(null, VV), XV), window.PointerEvent, VV.element.addEventListener("wheel", sV.bind(null, VV), XV), VV.element.addEventListener("contextmenu", YV.bind(null, VV), !1), window.addEventListener("blur", lV.bind(null, VV), !1)
    }
    var ZV = 0,
      cV = 0,
      bV = null;

    function kV(VV, XV) {
      XV.preventDefault(), LV(XV)
    }

    function LV(VV) {
      let XV = !1;
      for (let PV = 0; PV < VV.touches.length; ++PV)
        if (VV.touches[PV].identifier === bV) {
          XV = !0;
          break
        } if (!XV) {
        const XV = VV.changedTouches[0];
        ZV = XV.clientX, cV = XV.clientY, bV = XV.identifier
      }
    }

    function TV(VV, XV) {
      for (var PV = XV.changedTouches, tV = 0; tV < PV.length; ++tV) PV[tV].identifier === bV && (bV = null)
    }

    function wV(VV, XV, PV) {
      if (!VV.ignoreEvent(PV)) try {
        EV(VV, PV), XV && PV.isTrusted && !PV.repeat && VV._keyStates[PV.code] && OV(VV, PV.code)
      } finally {
        FV(PV.code, XV, VV, PV)
      }
    }

    function nV(VV, XV, PV) {
      if (!VV.ignoreEvent(PV)) try {
        EV(VV, PV)
      } finally {
        ! function(VV, XV, PV) {
          if ("pointerId" in PV)
            if (XV) {
              if (null !== VV._touches.currID) return;
              VV._touches.currID = PV.pointerId
            } else {
              if (VV._touches.currID !== PV.pointerId) return;
              VV._touches.currID = null
            } var tV = "button" in PV ? PV.button + 1 : 1;
          FV("Mouse" + tV, XV, VV, PV)
        }(VV, XV, PV)
      }
    }

    function eV(VV, XV) {
      var PV = XV.movementX || XV.mozMovementX || 0,
        tV = XV.movementY || XV.mozMovementY || 0;
      if (XV.touches && 0 === (PV | tV)) {
        var pV = function(VV) {
          LV(VV);
          for (let XV = 0; XV < VV.changedTouches.length; ++XV)
            if (VV.changedTouches[XV].identifier == bV) {
              const PV = VV.changedTouches[XV],
                tV = [PV.clientX - ZV, PV.clientY - cV];
              return ZV = PV.clientX, cV = PV.clientY, tV
            } return console.error(`Did not find touch id ${bV}`), [0, 0]
        }(XV);
        PV = pV[0], tV = pV[1]
      }
      VV.M_.dx += PV, VV.M_.dy += tV
    }

    function sV(VV, XV) {
      EV(VV, XV);
      var PV = 1;
      switch (XV.deltaMode) {
        case 0:
          PV = 1;
          break;
        case 1:
          PV = 12;
          break;
        case 2:
          PV = VV.element.clientHeight || window.innerHeight
      }
      VV.M_.ktV += (XV.deltaX || 0) * PV, VV.M_.LtV += (XV.deltaY || 0) * PV, VV.M_.TtV += (XV.deltaZ || 0) * PV
    }

    function YV(VV, XV) {
      if (!VV.N_) return XV.preventDefault(), !1
    }
    var UV = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function CV(VV, XV) {
      return !!VV[UV[XV]] || ("AltRight" === XV || "ControlLeft" === XV) && "function" === typeof VV.getModifierState && !0 === VV.getModifierState("AltGraph")
    }

    function lV(VV, XV) {
      for (var PV in VV._modifiersHeldThroughBlur = {}, UV) VV._keyStates[PV] && (VV._modifiersHeldThroughBlur[PV] = !0);
      XV && XV.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (VV) {
          return !0
        }
      }() && (clearTimeout(VV._blurRelease), VV._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var XV in VV._modifiersHeldThroughBlur = {}, VV._keyStates) VV._keyStates[XV] && !/^Mouse\d/.test(XV) && OV(VV, XV)
      }), 0))
    }

    function EV(VV, XV) {
      var PV = VV._modifiersHeldThroughBlur;
      if (PV && XV.isTrusted && document.hasFocus())
        for (var tV in PV) delete PV[tV], VV._keyStates[tV] && tV !== XV.code && (CV(XV, tV) || OV(VV, tV))
    }

    function OV(VV, XV) {
      const PV = {
          code: XV,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        tV = pV;
      pV = PV;
      try {
        FV(XV, !1, VV, PV)
      } finally {
        pV = tV
      }
    }

    function FV(VV, XV, PV, tV) {
      var pV = PV._keyBindmap[VV];
      pV && (KV(PV._keyStates[VV], XV) && (PV._keyStates[VV] = XV, pV.forEach((VV => {
        (!PV.filterEvents || PV.filterEvents(tV, VV)) && function(VV, XV, PV, tV) {
          var pV = XV ? PV.pressCount : PV.releaseCount;
          pV[VV] = (pV[VV] || 0) + 1;
          var fV = PV._bindPressCount[VV] || 0;
          (fV += XV ? 1 : -1) < 0 && (fV = 0);
          PV._bindPressCount[VV] = fV;
          var IV = PV.state[VV];
          if (KV(IV, fV)) {
            PV.state[VV] = fV > 0;
            var SV = XV ? PV.down : PV.up;
            PV.disabled || SV.emit(VV, tV)
          }
        }(VV, XV, PV, tV)
      }))), "button" in tV || (PV.q_ && !tV.defaultPrevented && tV.preventDefault(), PV.stopPropagation && tV.stopPropagation()))
    }

    function KV(VV, XV) {
      return VV ? !XV : XV
    }
  },
  39574: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => TV,
      e: () => wV
    });
    var tV = PV(70),
      pV = PV(1728),
      fV = PV(2337),
      IV = PV(39571),
      SV = PV(674),
      gV = PV(1250),
      jV = PV.n(gV),
      ZV = PV(1452);
    const cV = [bV()];

    function bV() {
      return {
        source: null,
        direction: null,
        IH: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function kV(VV) {
      return cV.find((XV => null !== XV.source && XV.source === VV))
    }

    function LV(VV) {
      clearTimeout(VV.timeout), VV.source = null, VV.direction = null, VV.writtenAngle = null, VV.IH && (VV.IH.style.rotate = "")
    }
    const TV = (0, tV.memo)((function() {
      const [, VV] = (0, tV.useReducer)((VV => VV + 1), 0);
      return (0, pV.f)("damagedByOtherPlayer", (XV => {
        let {
          tX: PV,
          direction: tV
        } = XV;
        const pV = PV || "nonDirectional",
          fV = function(VV) {
            var XV;
            const PV = null !== (XV = kV(VV)) && void 0 !== XV ? XV : cV.find((VV => null === VV.source));
            if (PV) return PV;
            const tV = {
              source: null,
              direction: null,
              IH: null,
              timeout: void 0,
              writtenAngle: null
            };
            return cV.push(tV), tV
          }(pV);
        clearTimeout(fV.timeout), fV.source = pV, fV.direction = tV, fV.timeout = setTimeout((() => {
          LV(fV), VV()
        }), 800), VV()
      })), (0, fV.c)("kill", (XV => {
        let {
          killer: PV,
          victim: tV
        } = XV;
        const pV = PV.local && kV(tV.id);
        pV && (LV(pV), VV())
      })), (0, tV.useEffect)((() => {
        const VV = (0, IV.e)("turnDamageIndicators", wV);
        return () => {
          VV(), cV.forEach(LV)
        }
      }), []), (0, ZV.jsx)("div", {
        className: "DirectionalDamage",
        children: cV.map(((VV, XV) => (0, ZV.jsx)("div", {
          ref: XV => {
            VV.IH = XV
          },
          className: jV()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, SV.K)(VV.direction),
            DamageIndicatorIdle: null === VV.source
          })
        }, XV)))
      })
    }));

    function wV(VV) {
      for (const XV of cV) {
        if (null === XV.source || (0, SV.K)(XV.direction)) continue;
        const PV = XV.direction - VV;
        PV !== XV.writtenAngle && (XV.writtenAngle = PV, XV.IH.style.rotate = `${PV}rad`)
      }
    }
  },
  39582: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => KV,
      g: () => OV
    });
    var tV = PV(70),
      pV = PV(24),
      fV = PV(39571),
      IV = PV(39586),
      SV = PV(39261),
      gV = PV(39407),
      jV = PV(2298),
      ZV = PV(2337),
      cV = PV(1452);
    const bV = 20 * Math.PI / 180,
      kV = new Map,
      LV = 25 * Math.PI / 180,
      TV = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        IH: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let wV = null,
      nV = null,
      eV = [];
    const sV = 2;

    function YV(VV) {
      const XV = "combat" === VV.kind || "explosion" === VV.kind,
        PV = null !== nV && null !== VV.writtenAngle && function(VV, XV, PV, tV) {
          const pV = XV.width / 3.8,
            fV = (tV ? .7 : .35) * pV + 1,
            IV = (tV ? .175 : .1) * pV + 1,
            SV = XV.width / 2 - IV,
            gV = Math.sin(VV),
            jV = Math.cos(VV),
            ZV = XV.left + XV.width / 2 + gV * SV,
            cV = XV.top + XV.height / 2 - jV * SV,
            bV = Math.abs(jV) * fV + Math.abs(gV) * IV,
            kV = Math.abs(gV) * fV + Math.abs(jV) * IV;
          return PV.some((VV => ZV + bV > VV.left - sV && ZV - bV < VV.right + sV && cV + kV > VV.top - sV && cV - kV < VV.bottom + sV))
        }(VV.writtenAngle, nV, eV, XV);
      PV !== VV.away && VV.IH && (VV.away = PV, VV.IH.classList.toggle("SoundCueAway", PV))
    }
    let UV = 0;

    function CV(VV) {
      var XV;
      clearTimeout(VV.timeout), null === (XV = VV.fade) || void 0 === XV || XV.cancel(), VV.fade = null, VV.kind = null, VV.writtenAngle = null, VV.away = !1, VV.IH && (VV.IH.className = "SoundCue SoundCueIdle", VV.IH.style.rotate = "")
    }

    function lV(VV, XV) {
      var PV, tV, pV;
      const fV = performance.now();
      if (Math.abs((0, IV.C)(UV, XV)) < bV || fV - (null !== (PV = kV.get(VV)) && void 0 !== PV ? PV : -1 / 0) < 250) return;
      kV.set(VV, fV), null === (tV = wV) || void 0 === tV || tV();
      const SV = function(VV, XV) {
          const PV = TV.find((PV => PV.kind === VV && Math.abs((0, IV.C)(PV.direction, XV)) < LV));
          if (PV) return PV;
          return TV.find((VV => null === VV.kind)) || TV.reduce(((VV, XV) => XV.shownAt < VV.shownAt ? XV : VV))
        }(VV, XV),
        gV = SV.IH;
      gV && (clearTimeout(SV.timeout), null === (pV = SV.fade) || void 0 === pV || pV.cancel(), SV.kind = VV, SV.direction = XV, SV.shownAt = fV, gV.className = `SoundCue SoundCue-${VV}`, SV.away = !1, EV(SV, UV), YV(SV), SV.fade = gV.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), SV.timeout = setTimeout((() => {
        CV(SV)
      }), 1200))
    }

    function EV(VV, XV) {
      const PV = VV.direction - XV;
      PV !== VV.writtenAngle && VV.IH && (VV.writtenAngle = PV, VV.IH.style.rotate = `${PV}rad`, YV(VV))
    }

    function OV(VV) {
      UV = VV;
      for (const XV of TV) null !== XV.kind && EV(XV, VV)
    }
    const FV = (0, tV.memo)((function() {
        const VV = (0, tV.useRef)(null);
        return (0, tV.useEffect)((() => {
          const XV = VV.current,
            PV = () => {
              const {
                anywhere: VV,
                boxes: PV
              } = (0, gV.b)();
              XV.classList.toggle("SoundDirectionsHidden", VV), nV = XV.getBoundingClientRect(), eV = PV;
              for (const XV of TV) YV(XV)
            };
          let tV = 0;
          const pV = () => {
            cancelAnimationFrame(tV), tV = requestAnimationFrame((() => {
              tV = requestAnimationFrame(PV)
            }))
          };
          PV(), wV = PV, window.addEventListener("resize", pV);
          const fV = (0, gV.g)(PV),
            IV = new ResizeObserver(PV);
          return IV.observe(XV), () => {
            IV.disconnect(), fV(), window.removeEventListener("resize", pV), cancelAnimationFrame(tV), wV = null, nV = null, eV = []
          }
        }), []), (0, tV.useEffect)((() => {
          const VV = (0, fV.e)("turnSoundCues", OV),
            XV = (0, SV.b)(lV);
          return () => {
            XV(), VV(), TV.forEach(CV), kV.clear()
          }
        }), []), (0, cV.jsx)("div", {
          ref: VV,
          className: "SoundDirections",
          children: TV.map(((VV, XV) => (0, cV.jsx)("div", {
            ref: XV => {
              VV.IH = XV
            },
            className: "SoundCue SoundCueIdle"
          }, XV)))
        })
      })),
      KV = (0, tV.memo)((function() {
        const {
          clientEscMenuOptions: VV
        } = (0, pV.k)(["clientEscMenuOptions"]);
        return VV.showSoundDirections ? (0, cV.jsxs)(cV.Fragment, {
          children: [(0, cV.jsx)(FV, {}), (0, cV.jsx)(rV, {})]
        }) : null
      })),
      rV = (0, tV.memo)((function() {
        const [VV, XV] = (0, tV.useState)((() => {
          var VV;
          return null === (VV = jV.gameBridge.latest("localPlayerAlive")) || void 0 === VV || VV
        }));
        return (0, ZV.c)("localPlayerAliveSet", XV), (0, gV.d)(!VV), null
      }))
  },
  39407: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => gV,
      d: () => SV,
      g: () => jV
    });
    var tV = PV(70);
    const pV = new Set,
      fV = new Set;

    function IV() {
      for (const VV of fV) VV()
    }

    function SV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, tV.useEffect)((() => VV ? function() {
        const VV = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return pV.add(VV), IV(), () => {
          pV.delete(VV) && IV()
        }
      }(XV) : void 0), [VV, XV]), (0, tV.useEffect)((() => {
        VV && IV()
      }), [VV, PV])
    }

    function gV() {
      const VV = [];
      for (const {
          element: PV
        }
        of pV) {
        var XV;
        if (null === PV) return {
          anywhere: !0,
          boxes: []
        };
        const tV = null === (XV = PV.current) || void 0 === XV ? void 0 : XV.getBoundingClientRect();
        tV && tV.width > 0 && VV.push(tV)
      }
      return {
        anywhere: !1,
        boxes: VV
      }
    }

    function jV(VV) {
      return fV.add(VV), () => {
        fV.delete(VV)
      }
    }
  },
  39382: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      g: () => fV
    });
    let tV = !1;

    function pV() {
      return tV
    }

    function fV(VV) {
      return tV !== VV && (tV = VV, !0)
    }
  },
  43969: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      startPadGameplay: () => UV
    });
    PV(43859);
    var tV = PV(43865),
      pV = PV(2824),
      fV = PV(24),
      IV = PV(42019),
      SV = PV(2691),
      gV = PV(42047),
      jV = PV(32),
      ZV = PV(2718),
      cV = PV(41356),
      bV = PV(10599),
      kV = PV(43868);
    const LV = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var TV = PV(43887),
      wV = PV(10585),
      nV = PV(42053);
    const eV = VV => VV.padSneakToggled || !!fV.b.get("clientEscMenuOptions").crouchIsToggle && VV.crouchToggled,
      sV = () => {
        const VV = (() => {
          const VV = (0, bV.c)();
          let XV = LV;
          const PV = new kV.d;
          let tV = !1,
            pV = 0;
          const fV = () => {
            const PV = performance.now(),
              fV = 0 === pV ? 0 : PV - pV;
            if (pV = PV, !tV) return VV.discardPending(), null;
            const IV = (0, kV.m)(XV, fV),
              SV = VV.drainLookDelta(),
              gV = (0, cV.d)();
            return {
              iG: (IV.iG + SV.iG) * gV,
              vG: (IV.vG + SV.vG) * gV
            }
          };
          return {
            update: (VV, pV, IV, SV) => {
              VV.camera.Y1 !== fV && (VV.camera.Y1 = fV), tV = !0, XV = (0, kV.o)(PV, pV, IV, SV, performance.now())
            },
            release: () => {
              tV = !1, XV = LV, PV.reset()
            },
            uninstall: VV => {
              VV.camera.Y1 === fV && (VV.camera.Y1 = null)
            }
          }
        })();
        return {
          update: (XV, PV, tV) => {
            VV.update((0, ZV.f)(), XV, PV, tV)
          },
          release: VV.release,
          uninstall: () => {
            const XV = (0, ZV.f)();
            XV && VV.uninstall(XV)
          }
        }
      };
    var YV = PV(43878);
    PV(40575), PV(10466);
    PV(10485).b;
    const UV = () => {
      const VV = (0, YV.d)((() => {
          const VV = {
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
            bodies: () => (0, IV.c)(),
            look: sV(),
            move: (XV, PV) => {
              const tV = (0, ZV.f)(),
                pV = tV.QE.tpV();
              if (VV.x = XV.x, VV.y = XV.y, VV.magnitude = XV.magnitude, VV.headingOffset = XV.headingOffset, VV.jumpHeld = XV.jumpHeld, XV.jumpPressed && (VV.jumpPressedSinceTick = !0), VV.running = XV.running, VV.sprintHeld = XV.sprintHeld, PV) {
                const XV = (0, TV.e)({
                  ...PV,
                  descending: tV.QE.jtV(tV.GJ).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!tV.hU.canCrouch,
                  toggled: eV(pV)
                });
                VV.crouchHeld = XV.crouchHeld, pV.padSneakToggled = XV.toggled, pV.crouchToggled = !1, (0, wV.g)(XV.toggled)
              }
              pV.gamepad = VV
            },
            stopMoving: () => {
              var XV;
              Object.assign(VV, {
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
              const PV = null === (XV = (0, ZV.f)()) || void 0 === XV ? void 0 : XV.QE.tpV();
              (null === PV || void 0 === PV ? void 0 : PV.gamepad) === VV && (PV.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: VV => {
              const XV = (0, ZV.f)(),
                PV = null === XV || void 0 === XV ? void 0 : XV.QE.tpV();
              "touch" === VV ? ((0, wV.g)(!1), null !== PV && void 0 !== PV && PV.padSneakToggled && (PV.padSneakToggled = !1, PV.isTouchscreen && !PV.gamepad && XV.QE.rtV(XV.GJ).setCrouching(!!XV.hU.canCrouch && PV.touchCrouch))) : "gamepad" === VV && PV && (0, wV.g)(eV(PV))
            },
            hasPlayer: () => {
              var VV;
              return !(null === (VV = (0, ZV.f)()) || void 0 === VV || !VV.GJ)
            },
            isPlayerDead: () => {
              var VV;
              const XV = (0, ZV.f)();
              return !1 === (null === (VV = XV.QE.ytV(XV.GJ)) || void 0 === VV ? void 0 : VV.isAlive)
            },
            isReplayMode: () => {
              var VV, XV;
              return !(null === (VV = (0, ZV.d)()) || void 0 === VV || null === (XV = VV.client) || void 0 === XV || !XV.isReplayMode())
            },
            isFreeCameraOn: () => {
              var VV, XV, PV;
              return !(null === (VV = (0, ZV.d)()) || void 0 === VV || null === (XV = VV.client) || void 0 === XV || null === (PV = XV.freeCameraController) || void 0 === PV || !PV.isEnabled())
            },
            targetsBlock: () => !!(0, ZV.f)().zPV,
            selectedSlotEmpty: () => {
              var VV;
              const XV = (0, ZV.f)();
              return !(null !== (VV = XV.QE.dtV(XV.GJ)) && void 0 !== VV && VV.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const VV = (0, ZV.f)().hU;
              return !!VV.creative && !!VV.canPickBlocks
            },
            zoomAllowed: () => !!(0, ZV.f)().hU.canUseZoomKey,
            scrollHotbar: VV => {
              jV.j.mZ("ScrollInventorySlot", VV)
            },
            hasFullInventory: () => (0, gV.e)((0, ZV.f)()),
            hasLobbyTab: () => (0, nV.d)((0, ZV.f)().hU),
            contextActionInputs: () => {
              var VV, XV, PV, tV;
              const pV = (0, ZV.f)();
              return {
                holdingGun: !(null === (VV = pV.QE.xtV(pV.GJ)) || void 0 === VV || null === (XV = VV.OE) || void 0 === XV || !XV.isGun()),
                customButtons: null !== (PV = pV.hU.customButtons) && void 0 !== PV ? PV : null,
                touchscreenActionButton: null !== (tV = pV.hU.touchscreenActionButton) && void 0 !== tV ? tV : null
              }
            },
            pressTouchButton: VV => {
              (0, SV.sendColyMessage)(pV.Rj, VV)
            }
          }
        })()),
        XV = (0, tV.c)(),
        PV = null,
        fV = null;
      return () => {
        VV(), XV(), null === PV || void 0 === PV || PV(), null === fV || void 0 === fV || fV()
      }
    }
  },
  39586: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => jV,
      C: () => SV,
      F: () => ZV,
      b: () => tV,
      d: () => kV,
      h: () => bV,
      l: () => IV,
      n: () => TV,
      q: () => cV,
      u: () => gV,
      x: () => wV
    });
    const tV = Math.PI / 2 - .001,
      pV = 2 * Math.PI,
      fV = 1e-9;

    function IV(VV, XV) {
      XV.heading = VV.heading, XV.pitch = VV.pitch
    }

    function SV(VV, XV) {
      const PV = XV - VV;
      return PV - pV * Math.floor((PV + Math.PI) / pV)
    }

    function gV(VV, XV, PV) {
      return VV + SV(VV, XV) * PV
    }

    function jV(VV) {
      if (!Number.isFinite(VV)) return VV;
      const XV = VV - pV * Math.floor(VV / pV);
      return XV < pV ? XV : 0
    }

    function ZV(VV, XV) {
      return VV + SV(VV, XV)
    }

    function cV(VV) {
      return VV < .5 ? 4 * VV * VV * VV : 1 - (-2 * VV + 2) ** 3 / 2
    }

    function bV(VV) {
      return Math.max(-tV, Math.min(tV, VV))
    }

    function kV(VV, XV, PV) {
      const tV = Math.cos(XV);
      return PV[0] = tV * Math.sin(VV), PV[1] = -Math.sin(XV), PV[2] = tV * Math.cos(VV), PV
    }

    function LV(VV, XV, PV, tV) {
      const pV = Math.sqrt(VV * VV + PV * PV);
      return pV < fV && Math.abs(XV) < fV || (pV >= fV && (tV.heading = Math.atan2(VV, PV)), tV.pitch = bV(Math.atan2(-XV, pV) + 0)), tV
    }

    function TV(VV, XV) {
      return LV(VV[0], VV[1], VV[2], XV)
    }

    function wV(VV, XV, PV) {
      return LV(XV[0] - VV[0], XV[1] - VV[1], XV[2] - VV[2], PV)
    }
  },
  39373: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV
    });
    var tV = PV(396),
      pV = PV(24),
      fV = PV(39382),
      IV = PV(1949),
      SV = PV(2363);

    function gV(VV, XV) {
      var PV, gV, jV;
      if (!pV.b.get("isKeydownEnabled") || VV.repeat) return;
      const ZV = VV.code;
      "Escape" === VV.key ? (0, IV.e)(VV) : null !== (PV = SV.t.OpenSettings) && void 0 !== PV && PV.includes(ZV) ? (0, IV.D)(VV, tV.m.SETTINGS) : null !== (gV = SV.t.OpenCharacterCustomization) && void 0 !== gV && gV.includes(ZV) ? (0, fV.c)() || (0, IV.D)(VV, tV.m.CUSTOMISATION, XV()) : null !== (jV = SV.t.ShowDebugOverlay) && void 0 !== jV && jV.includes(ZV) && pV.b.set({
        showDebugOverlay: !pV.b.get("showDebugOverlay")
      })
    }
  },
  39705: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => cV,
      g: () => ZV,
      j: () => gV,
      n: () => jV
    });
    const tV = "Plugin|SeasonPass|RewardsCredited",
      pV = 40;
    var fV = PV(11054),
      IV = PV(32);
    let SV = null;

    function gV(VV) {
      SV = VV
    }

    function jV() {
      const VV = SV;
      return SV = null, VV
    }

    function ZV(VV) {
      return "refetchCode" === VV || "devDownloadJson" === VV || VV.startsWith("Plugin")
    }

    function cV(VV, XV) {
      if ("refetchCode" !== VV)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== VV)
          if (VV !== tV)
            if (VV !== fV.g) Promise.all([PV.e(126), PV.e(127), PV.e(123), PV.e(124), PV.e(264)]).then((() => PV(55287))).then((PV => {
              let {
                runClientGameMessage: tV
              } = PV;
              tV(VV, XV)
            })).catch((XV => {
              console.error(`Game message ${VV} failed`, XV)
            }));
            else {
              const tV = (0, fV.c)(XV);
              if (null === tV) return;
              Promise.all([PV.e(217), PV.e(216)]).then((() => PV(11029))).then((VV => {
                let {
                  openRankBenefitPopup: XV
                } = VV;
                XV(tV)
              })).catch((XV => {
                console.error(`Game message ${VV} failed`, XV)
              }))
            }
      else {
        const tV = function(VV) {
          if (!Array.isArray(VV)) return null;
          const XV = VV.filter((VV => "string" === typeof(null === VV || void 0 === VV ? void 0 : VV.name) && "number" === typeof(null === VV || void 0 === VV ? void 0 : VV.amount))).slice(0, pV).map((VV => {
            let {
              name: XV,
              amount: PV
            } = VV;
            return {
              name: XV,
              amount: PV
            }
          }));
          return XV.length > 0 ? XV : null
        }(XV);
        if (null === tV) return;
        PV.e(638).then((() => PV(55283))).then((VV => {
          let {
            openSeasonPassRewardsCreditedPopup: XV
          } = VV;
          XV(tV)
        })).catch((XV => {
          console.error(`Game message ${VV} failed`, XV)
        }))
      } else IV.j.mZ("showPetUi", XV);
      else IV.j.mZ("refetchCode")
    }
  },
  11054: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      f: () => IV,
      g: () => tV
    });
    const tV = "Plugin|RankBenefits|Popup",
      pV = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      fV = 32,
      IV = 4e3,
      SV = 200;

    function gV(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const {
        benefit: XV,
        titleKey: PV,
        textKey: tV,
        params: IV,
        lapsed: gV,
        textKeyNoPurchase: jV,
        details: ZV,
        noteKey: cV,
        onlyWhereSold: bV,
        limitLine: kV
      } = VV;
      if (LV = XV, !pV.includes(LV) || "string" !== typeof PV || "string" !== typeof tV || "boolean" !== typeof gV) return null;
      var LV;
      const TV = {};
      if ("object" === typeof IV && null !== IV)
        for (const [pV, fV] of Object.entries(IV)) "string" !== typeof fV && "number" !== typeof fV || (TV[pV] = fV);
      const wV = Array.isArray(ZV) ? ZV.filter((VV => "string" === typeof VV)).slice(0, fV) : [];
      return {
        benefit: XV,
        titleKey: PV,
        textKey: tV,
        params: TV,
        lapsed: gV,
        ..."string" === typeof jV ? {
          textKeyNoPurchase: jV
        } : {},
        ...wV.length > 0 ? {
          details: wV
        } : {},
        ..."string" === typeof cV ? {
          noteKey: cV
        } : {},
        ...!0 === bV ? {
          onlyWhereSold: bV
        } : {},
        ..."string" === typeof kV && "" !== kV ? {
          limitLine: kV.slice(0, SV)
        } : {}
      }
    }
  },
  41949: (VV, XV, PV) => {
    function tV(VV, XV, PV, tV, pV) {
      var fV = {};
      return Object.keys(tV).forEach((function(VV) {
        fV[VV] = tV[VV]
      })), fV.enumerable = !!fV.enumerable, fV.configurable = !!fV.configurable, ("value" in fV || fV.initializer) && (fV.writable = !0), fV = PV.slice().reverse().reduce((function(PV, tV) {
        return tV(VV, XV, PV) || PV
      }), fV), pV && void 0 !== fV.initializer && (fV.value = fV.initializer ? fV.initializer.call(pV) : void 0, fV.initializer = void 0), void 0 === fV.initializer && (Object.defineProperty(VV, XV, fV), fV = null), fV
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  41941: (VV, XV, PV) => {
    function tV(VV, XV, PV, tV) {
      PV && Object.defineProperty(VV, XV, {
        enumerable: PV.enumerable,
        configurable: PV.configurable,
        writable: PV.writable,
        value: PV.initializer ? PV.initializer.call(tV) : void 0
      })
    }
    PV.d(XV, {
      c: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);