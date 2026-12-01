export const id = 268;
export const ids = [268];
export const modules = {
  41687: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      d: () => Ee
    });
    var Be = Pe(2977);
    let fe = null;

    function Ee(ee) {
      return null !== fe && ee === fe
    }

    function Ne() {
      this.U_ = !1, this.stopPropagation = !1, this.k_ = !1, this.disabled = !1
    }
    class Qe {
      constructor(ee, Me) {
        this.version = "0.7.0";
        var Pe = Object.assign({}, new Ne, Me || {});
        this.element = ee || document, this.U_ = !!Pe.U_, this.stopPropagation = !!Pe.stopPropagation, this.k_ = !!Pe.k_, this.disabled = !!Pe.disabled, this.filterEvents = (ee, Me) => !0, this.ignoreEvent = ee => !1, this.down = new Be.EventEmitter, this.up = new Be.EventEmitter, this.state = {}, this.i_ = {
          dx: 0,
          dy: 0,
          RBe: 0,
          uBe: 0,
          ZBe: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? ge(this) : document.addEventListener("DOMContentLoaded", (ee => {
          ge(this)
        }), {
          once: !0
        })
      }
      bind(ee) {
        for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
        Pe.forEach((Me => {
          var Pe = this._keyBindmap[Me] || [];
          Pe.includes(ee) || (Pe.push(ee), this._keyBindmap[Me] = Pe)
        })), this.state[ee] = !!this.state[ee], this.pressCount[ee] = this.pressCount[ee] || 0, this.releaseCount[ee] = this.releaseCount[ee] || 0
      }
      unbind(ee) {
        for (var Me in this._keyBindmap) {
          var Pe = this._keyBindmap[Me],
            Be = Pe.indexOf(ee);
          Be > -1 && Pe.splice(Be, 1)
        }
      }
      getBindings() {
        var ee = {};
        for (var Me in this._keyBindmap) {
          this._keyBindmap[Me].forEach((Pe => {
            ee[Pe] = ee[Pe] || [], ee[Pe].push(Me)
          }))
        }
        return ee
      }
      IK() {
        Fe(this.i_), Fe(this.pressCount), Fe(this.releaseCount)
      }
    }

    function Fe(ee) {
      for (var Me in ee) ee[Me] = 0
    }

    function ge(ee) {
      window.addEventListener("keydown", Oe.bind(null, ee, !0), !1), window.addEventListener("keyup", Oe.bind(null, ee, !1), !1);
      var Me = {
        passive: !0
      };
      ee.element.addEventListener("touchstart", ie.bind(void 0, ee), {
        passive: !1
      }), ee.element.addEventListener("touchend", me.bind(void 0, ee), Me), ee.element.addEventListener("mousedown", Re.bind(null, ee, !0), Me), window.document.addEventListener("mouseup", Re.bind(null, ee, !1), Me), ee.element.addEventListener("touchmove", ue.bind(null, ee), Me), ee.element.addEventListener("mousemove", ue.bind(null, ee), Me), window.PointerEvent, ee.element.addEventListener("wheel", Ze.bind(null, ee), Me), ee.element.addEventListener("contextmenu", Se.bind(null, ee), !1), window.addEventListener("blur", De.bind(null, ee), !1)
    }
    var Ue = 0,
      Ke = 0,
      ke = null;

    function ie(ee, Me) {
      Me.preventDefault(), de(Me)
    }

    function de(ee) {
      let Me = !1;
      for (let Pe = 0; Pe < ee.touches.length; ++Pe)
        if (ee.touches[Pe].identifier === ke) {
          Me = !0;
          break
        } if (!Me) {
        const Me = ee.changedTouches[0];
        Ue = Me.clientX, Ke = Me.clientY, ke = Me.identifier
      }
    }

    function me(ee, Me) {
      for (var Pe = Me.changedTouches, Be = 0; Be < Pe.length; ++Be) Pe[Be].identifier === ke && (ke = null)
    }

    function Oe(ee, Me, Pe) {
      if (!ee.ignoreEvent(Pe)) try {
        be(ee, Pe), Me && Pe.isTrusted && !Pe.repeat && ee._keyStates[Pe.code] && ve(ee, Pe.code)
      } finally {
        ne(Pe.code, Me, ee, Pe)
      }
    }

    function Re(ee, Me, Pe) {
      if (!ee.ignoreEvent(Pe)) try {
        be(ee, Pe)
      } finally {
        ! function(ee, Me, Pe) {
          if ("pointerId" in Pe)
            if (Me) {
              if (null !== ee._touches.currID) return;
              ee._touches.currID = Pe.pointerId
            } else {
              if (ee._touches.currID !== Pe.pointerId) return;
              ee._touches.currID = null
            } var Be = "button" in Pe ? Pe.button + 1 : 1;
          ne("Mouse" + Be, Me, ee, Pe)
        }(ee, Me, Pe)
      }
    }

    function ue(ee, Me) {
      var Pe = Me.movementX || Me.mozMovementX || 0,
        Be = Me.movementY || Me.mozMovementY || 0;
      if (Me.touches && 0 === (Pe | Be)) {
        var fe = function(ee) {
          de(ee);
          for (let Me = 0; Me < ee.changedTouches.length; ++Me)
            if (ee.changedTouches[Me].identifier == ke) {
              const Pe = ee.changedTouches[Me],
                Be = [Pe.clientX - Ue, Pe.clientY - Ke];
              return Ue = Pe.clientX, Ke = Pe.clientY, Be
            } return console.error(`Did not find touch id ${ke}`), [0, 0]
        }(Me);
        Pe = fe[0], Be = fe[1]
      }
      ee.i_.dx += Pe, ee.i_.dy += Be
    }

    function Ze(ee, Me) {
      be(ee, Me);
      var Pe = 1;
      switch (Me.deltaMode) {
        case 0:
          Pe = 1;
          break;
        case 1:
          Pe = 12;
          break;
        case 2:
          Pe = ee.element.clientHeight || window.innerHeight
      }
      ee.i_.RBe += (Me.deltaX || 0) * Pe, ee.i_.uBe += (Me.deltaY || 0) * Pe, ee.i_.ZBe += (Me.deltaZ || 0) * Pe
    }

    function Se(ee, Me) {
      if (!ee.k_) return Me.preventDefault(), !1
    }
    var re = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function Ie(ee, Me) {
      return !!ee[re[Me]] || ("AltRight" === Me || "ControlLeft" === Me) && "function" === typeof ee.getModifierState && !0 === ee.getModifierState("AltGraph")
    }

    function De(ee, Me) {
      for (var Pe in ee._modifiersHeldThroughBlur = {}, re) ee._keyStates[Pe] && (ee._modifiersHeldThroughBlur[Pe] = !0);
      Me && Me.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ee) {
          return !0
        }
      }() && (clearTimeout(ee._blurRelease), ee._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Me in ee._modifiersHeldThroughBlur = {}, ee._keyStates) ee._keyStates[Me] && !/^Mouse\d/.test(Me) && ve(ee, Me)
      }), 0))
    }

    function be(ee, Me) {
      var Pe = ee._modifiersHeldThroughBlur;
      if (Pe && Me.isTrusted && document.hasFocus())
        for (var Be in Pe) delete Pe[Be], ee._keyStates[Be] && Be !== Me.code && (Ie(Me, Be) || ve(ee, Be))
    }

    function ve(ee, Me) {
      const Pe = {
          code: Me,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        Be = fe;
      fe = Pe;
      try {
        ne(Me, !1, ee, Pe)
      } finally {
        fe = Be
      }
    }

    function ne(ee, Me, Pe, Be) {
      var fe = Pe._keyBindmap[ee];
      fe && (Ae(Pe._keyStates[ee], Me) && (Pe._keyStates[ee] = Me, fe.forEach((ee => {
        (!Pe.filterEvents || Pe.filterEvents(Be, ee)) && function(ee, Me, Pe, Be) {
          var fe = Me ? Pe.pressCount : Pe.releaseCount;
          fe[ee] = (fe[ee] || 0) + 1;
          var Ee = Pe._bindPressCount[ee] || 0;
          (Ee += Me ? 1 : -1) < 0 && (Ee = 0);
          Pe._bindPressCount[ee] = Ee;
          var Ne = Pe.state[ee];
          if (Ae(Ne, Ee)) {
            Pe.state[ee] = Ee > 0;
            var Qe = Me ? Pe.down : Pe.up;
            Pe.disabled || Qe.emit(ee, Be)
          }
        }(ee, Me, Pe, Be)
      }))), "button" in Be || (Pe.U_ && !Be.defaultPrevented && Be.preventDefault(), Pe.stopPropagation && Be.stopPropagation()))
    }

    function Ae(ee, Me) {
      return ee ? !Me : Me
    }
  },
  39187: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => me,
      h: () => Oe
    });
    var Be = Pe(59),
      fe = Pe(1697),
      Ee = Pe(2306),
      Ne = Pe(39180),
      Qe = Pe(666),
      Fe = Pe(1251),
      ge = Pe.n(Fe),
      Ue = Pe(1456);
    const Ke = [ke()];

    function ke() {
      return {
        source: null,
        direction: null,
        ZH: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function ie(ee) {
      return Ke.find((Me => null !== Me.source && Me.source === ee))
    }

    function de(ee) {
      clearTimeout(ee.timeout), ee.source = null, ee.direction = null, ee.writtenAngle = null, ee.ZH && (ee.ZH.style.rotate = "")
    }
    const me = (0, Be.memo)((function() {
      const [, ee] = (0, Be.useReducer)((ee => ee + 1), 0);
      return (0, fe.h)("damagedByOtherPlayer", (Me => {
        let {
          gM: Pe,
          direction: Be
        } = Me;
        const fe = Pe || "nonDirectional",
          Ee = function(ee) {
            var Me;
            const Pe = null !== (Me = ie(ee)) && void 0 !== Me ? Me : Ke.find((ee => null === ee.source));
            if (Pe) return Pe;
            const Be = {
              source: null,
              direction: null,
              ZH: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Ke.push(Be), Be
          }(fe);
        clearTimeout(Ee.timeout), Ee.source = fe, Ee.direction = Be, Ee.timeout = setTimeout((() => {
          de(Ee), ee()
        }), 800), ee()
      })), (0, Ee.b)("kill", (Me => {
        let {
          killer: Pe,
          victim: Be
        } = Me;
        const fe = Pe.local && ie(Be.id);
        fe && (de(fe), ee())
      })), (0, Be.useEffect)((() => {
        const ee = (0, Ne.g)("turnDamageIndicators", Oe);
        return () => {
          ee(), Ke.forEach(de)
        }
      }), []), (0, Ue.jsx)("div", {
        className: "DirectionalDamage",
        children: Ke.map(((ee, Me) => (0, Ue.jsx)("div", {
          ref: Me => {
            ee.ZH = Me
          },
          className: ge()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Qe.M)(ee.direction),
            DamageIndicatorIdle: null === ee.source
          })
        }, Me)))
      })
    }));

    function Oe(ee) {
      for (const Me of Ke) {
        if (null === Me.source || (0, Qe.M)(Me.direction)) continue;
        const Pe = Me.direction - ee;
        Pe !== Me.writtenAngle && (Me.writtenAngle = Pe, Me.ZH.style.rotate = `${Pe}rad`)
      }
    }
  },
  39193: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ae,
      g: () => ve
    });
    var Be = Pe(59),
      fe = Pe(24),
      Ee = Pe(39180),
      Ne = Pe(39198),
      Qe = Pe(38910),
      Fe = Pe(39044),
      ge = Pe(2269),
      Ue = Pe(2306),
      Ke = Pe(1456);
    const ke = 20 * Math.PI / 180,
      ie = new Map,
      de = 25 * Math.PI / 180,
      me = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        ZH: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Oe = null,
      Re = null,
      ue = [];
    const Ze = 2;

    function Se(ee) {
      const Me = "combat" === ee.kind || "explosion" === ee.kind,
        Pe = null !== Re && null !== ee.writtenAngle && function(ee, Me, Pe, Be) {
          const fe = Me.width / 3.8,
            Ee = (Be ? .7 : .35) * fe + 1,
            Ne = (Be ? .175 : .1) * fe + 1,
            Qe = Me.width / 2 - Ne,
            Fe = Math.sin(ee),
            ge = Math.cos(ee),
            Ue = Me.left + Me.width / 2 + Fe * Qe,
            Ke = Me.top + Me.height / 2 - ge * Qe,
            ke = Math.abs(ge) * Ee + Math.abs(Fe) * Ne,
            ie = Math.abs(Fe) * Ee + Math.abs(ge) * Ne;
          return Pe.some((ee => Ue + ke > ee.left - Ze && Ue - ke < ee.right + Ze && Ke + ie > ee.top - Ze && Ke - ie < ee.bottom + Ze))
        }(ee.writtenAngle, Re, ue, Me);
      Pe !== ee.away && ee.ZH && (ee.away = Pe, ee.ZH.classList.toggle("SoundCueAway", Pe))
    }
    let re = 0;

    function Ie(ee) {
      var Me;
      clearTimeout(ee.timeout), null === (Me = ee.fade) || void 0 === Me || Me.cancel(), ee.fade = null, ee.kind = null, ee.writtenAngle = null, ee.away = !1, ee.ZH && (ee.ZH.className = "SoundCue SoundCueIdle", ee.ZH.style.rotate = "")
    }

    function De(ee, Me) {
      var Pe, Be, fe;
      const Ee = performance.now();
      if (Math.abs((0, Ne.D)(re, Me)) < ke || Ee - (null !== (Pe = ie.get(ee)) && void 0 !== Pe ? Pe : -1 / 0) < 250) return;
      ie.set(ee, Ee), null === (Be = Oe) || void 0 === Be || Be();
      const Qe = function(ee, Me) {
          const Pe = me.find((Pe => Pe.kind === ee && Math.abs((0, Ne.D)(Pe.direction, Me)) < de));
          if (Pe) return Pe;
          return me.find((ee => null === ee.kind)) || me.reduce(((ee, Me) => Me.shownAt < ee.shownAt ? Me : ee))
        }(ee, Me),
        Fe = Qe.ZH;
      Fe && (clearTimeout(Qe.timeout), null === (fe = Qe.fade) || void 0 === fe || fe.cancel(), Qe.kind = ee, Qe.direction = Me, Qe.shownAt = Ee, Fe.className = `SoundCue SoundCue-${ee}`, Qe.away = !1, be(Qe, re), Se(Qe), Qe.fade = Fe.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Qe.timeout = setTimeout((() => {
        Ie(Qe)
      }), 1200))
    }

    function be(ee, Me) {
      const Pe = ee.direction - Me;
      Pe !== ee.writtenAngle && ee.ZH && (ee.writtenAngle = Pe, ee.ZH.style.rotate = `${Pe}rad`, Se(ee))
    }

    function ve(ee) {
      re = ee;
      for (const Me of me) null !== Me.kind && be(Me, ee)
    }
    const ne = (0, Be.memo)((function() {
        const ee = (0, Be.useRef)(null);
        return (0, Be.useEffect)((() => {
          const Me = ee.current,
            Pe = () => {
              const {
                anywhere: ee,
                boxes: Pe
              } = (0, Fe.e)();
              Me.classList.toggle("SoundDirectionsHidden", ee), Re = Me.getBoundingClientRect(), ue = Pe;
              for (const Me of me) Se(Me)
            };
          let Be = 0;
          const fe = () => {
            cancelAnimationFrame(Be), Be = requestAnimationFrame((() => {
              Be = requestAnimationFrame(Pe)
            }))
          };
          Pe(), Oe = Pe, window.addEventListener("resize", fe);
          const Ee = (0, Fe.g)(Pe),
            Ne = new ResizeObserver(Pe);
          return Ne.observe(Me), () => {
            Ne.disconnect(), Ee(), window.removeEventListener("resize", fe), cancelAnimationFrame(Be), Oe = null, Re = null, ue = []
          }
        }), []), (0, Be.useEffect)((() => {
          const ee = (0, Ee.g)("turnSoundCues", ve),
            Me = (0, Qe.b)(De);
          return () => {
            Me(), ee(), me.forEach(Ie), ie.clear()
          }
        }), []), (0, Ke.jsx)("div", {
          ref: ee,
          className: "SoundDirections",
          children: me.map(((ee, Me) => (0, Ke.jsx)("div", {
            ref: Me => {
              ee.ZH = Me
            },
            className: "SoundCue SoundCueIdle"
          }, Me)))
        })
      })),
      Ae = (0, Be.memo)((function() {
        const {
          clientEscMenuOptions: ee
        } = (0, fe.o)(["clientEscMenuOptions"]);
        return ee.showSoundDirections ? (0, Ke.jsxs)(Ke.Fragment, {
          children: [(0, Ke.jsx)(ne, {}), (0, Ke.jsx)(ae, {})]
        }) : null
      })),
      ae = (0, Be.memo)((function() {
        const [ee, Me] = (0, Be.useState)((() => {
          var ee;
          return null === (ee = ge.gameBridge.latest("localPlayerAlive")) || void 0 === ee || ee
        }));
        return (0, Ue.b)("localPlayerAliveSet", Me), (0, Fe.f)(!ee), null
      }))
  },
  39044: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      f: () => Qe,
      g: () => ge
    });
    var Be = Pe(59);
    const fe = new Set,
      Ee = new Set;

    function Ne() {
      for (const ee of Ee) ee()
    }

    function Qe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Be.useEffect)((() => ee ? function() {
        const ee = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return fe.add(ee), Ne(), () => {
          fe.delete(ee) && Ne()
        }
      }(Me) : void 0), [ee, Me]), (0, Be.useEffect)((() => {
        ee && Ne()
      }), [ee, Pe])
    }

    function Fe() {
      const ee = [];
      for (const {
          element: Pe
        }
        of fe) {
        var Me;
        if (null === Pe) return {
          anywhere: !0,
          boxes: []
        };
        const Be = null === (Me = Pe.current) || void 0 === Me ? void 0 : Me.getBoundingClientRect();
        Be && Be.width > 0 && ee.push(Be)
      }
      return {
        anywhere: !1,
        boxes: ee
      }
    }

    function ge(ee) {
      return Ee.add(ee), () => {
        Ee.delete(ee)
      }
    }
  },
  39017: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ee
    });
    let Be = !1;

    function fe() {
      return Be
    }

    function Ee(ee) {
      return Be !== ee && (Be = ee, !0)
    }
  },
  43645: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      startPadGameplay: () => re
    });
    Pe(43551);
    var Be = Pe(43560),
      fe = Pe(2680),
      Ee = Pe(24),
      Ne = Pe(41642),
      Qe = Pe(2588),
      Fe = Pe(41674),
      ge = Pe(26),
      Ue = Pe(2595),
      Ke = Pe(40978),
      ke = Pe(10302),
      ie = Pe(43569);
    const de = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var me = Pe(43582),
      Oe = Pe(10273),
      Re = Pe(41683);
    const ue = ee => ee.padSneakToggled || !!Ee.d.get("clientEscMenuOptions").crouchIsToggle && ee.crouchToggled,
      Ze = () => {
        const ee = (() => {
          const ee = (0, ke.d)();
          let Me = de;
          const Pe = new ie.d;
          let Be = !1,
            fe = 0;
          const Ee = () => {
            const Pe = performance.now(),
              Ee = 0 === fe ? 0 : Pe - fe;
            if (fe = Pe, !Be) return ee.discardPending(), null;
            const Ne = (0, ie.m)(Me, Ee),
              Qe = ee.drainLookDelta(),
              Fe = (0, Ke.e)();
            return {
              fC: (Ne.fC + Qe.fC) * Fe,
              gC: (Ne.gC + Qe.gC) * Fe
            }
          };
          return {
            update: (ee, fe, Ne, Qe) => {
              ee.camera.U1 !== Ee && (ee.camera.U1 = Ee), Be = !0, Me = (0, ie.o)(Pe, fe, Ne, Qe, performance.now())
            },
            release: () => {
              Be = !1, Me = de, Pe.reset()
            },
            uninstall: ee => {
              ee.camera.U1 === Ee && (ee.camera.U1 = null)
            }
          }
        })();
        return {
          update: (Me, Pe, Be) => {
            ee.update((0, Ue.h)(), Me, Pe, Be)
          },
          release: ee.release,
          uninstall: () => {
            const Me = (0, Ue.h)();
            Me && ee.uninstall(Me)
          }
        }
      };
    var Se = Pe(43573);
    Pe(40172), Pe(10168);
    Pe(10187).d;
    const re = () => {
      const ee = (0, Se.c)((() => {
          const ee = {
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
            bodies: () => (0, Ne.d)(),
            look: Ze(),
            move: (Me, Pe) => {
              const Be = (0, Ue.h)(),
                fe = Be.KJ.gfe();
              if (ee.x = Me.x, ee.y = Me.y, ee.magnitude = Me.magnitude, ee.headingOffset = Me.headingOffset, ee.jumpHeld = Me.jumpHeld, Me.jumpPressed && (ee.jumpPressedSinceTick = !0), ee.running = Me.running, ee.sprintHeld = Me.sprintHeld, Pe) {
                const Me = (0, me.e)({
                  ...Pe,
                  descending: Be.KJ.iBe(Be.rW).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!Be.ZD.canCrouch,
                  toggled: ue(fe)
                });
                ee.crouchHeld = Me.crouchHeld, fe.padSneakToggled = Me.toggled, fe.crouchToggled = !1, (0, Oe.i)(Me.toggled)
              }
              fe.gamepad = ee
            },
            stopMoving: () => {
              var Me;
              Object.assign(ee, {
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
              const Pe = null === (Me = (0, Ue.h)()) || void 0 === Me ? void 0 : Me.KJ.gfe();
              (null === Pe || void 0 === Pe ? void 0 : Pe.gamepad) === ee && (Pe.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: ee => {
              const Me = (0, Ue.h)(),
                Pe = null === Me || void 0 === Me ? void 0 : Me.KJ.gfe();
              "touch" === ee ? ((0, Oe.i)(!1), null !== Pe && void 0 !== Pe && Pe.padSneakToggled && (Pe.padSneakToggled = !1, Pe.isTouchscreen && !Pe.gamepad && Me.KJ.XBe(Me.rW).setCrouching(!!Me.ZD.canCrouch && Pe.touchCrouch))) : "gamepad" === ee && Pe && (0, Oe.i)(ue(Pe))
            },
            hasPlayer: () => {
              var ee;
              return !(null === (ee = (0, Ue.h)()) || void 0 === ee || !ee.rW)
            },
            isPlayerDead: () => {
              var ee;
              const Me = (0, Ue.h)();
              return !1 === (null === (ee = Me.KJ.efe(Me.rW)) || void 0 === ee ? void 0 : ee.isAlive)
            },
            isReplayMode: () => {
              var ee, Me;
              return !(null === (ee = (0, Ue.d)()) || void 0 === ee || null === (Me = ee.client) || void 0 === Me || !Me.isReplayMode())
            },
            isFreeCameraOn: () => {
              var ee, Me, Pe;
              return !(null === (ee = (0, Ue.d)()) || void 0 === ee || null === (Me = ee.client) || void 0 === Me || null === (Pe = Me.freeCameraController) || void 0 === Pe || !Pe.isEnabled())
            },
            targetsBlock: () => !!(0, Ue.h)().yPe,
            selectedSlotEmpty: () => {
              var ee;
              const Me = (0, Ue.h)();
              return !(null !== (ee = Me.KJ.GBe(Me.rW)) && void 0 !== ee && ee.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const ee = (0, Ue.h)().ZD;
              return !!ee.creative && !!ee.canPickBlocks
            },
            zoomAllowed: () => !!(0, Ue.h)().ZD.canUseZoomKey,
            scrollHotbar: ee => {
              ge.i.cU("ScrollInventorySlot", ee)
            },
            hasFullInventory: () => (0, Fe.e)((0, Ue.h)()),
            hasLobbyTab: () => (0, Re.e)((0, Ue.h)().ZD),
            contextActionInputs: () => {
              var ee, Me, Pe, Be;
              const fe = (0, Ue.h)();
              return {
                holdingGun: !(null === (ee = fe.KJ.Mfe(fe.rW)) || void 0 === ee || null === (Me = ee.eJ) || void 0 === Me || !Me.isGun()),
                customButtons: null !== (Pe = fe.ZD.customButtons) && void 0 !== Pe ? Pe : null,
                touchscreenActionButton: null !== (Be = fe.ZD.touchscreenActionButton) && void 0 !== Be ? Be : null
              }
            },
            pressTouchButton: ee => {
              (0, Qe.sendColyMessage)(fe.zj, ee)
            }
          }
        })()),
        Me = (0, Be.e)(),
        Pe = null,
        Ee = null;
      return () => {
        ee(), Me(), null === Pe || void 0 === Pe || Pe(), null === Ee || void 0 === Ee || Ee()
      }
    }
  },
  39198: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => ge,
      D: () => Qe,
      G: () => Ue,
      d: () => Be,
      f: () => ie,
      i: () => ke,
      l: () => Ne,
      o: () => me,
      r: () => Ke,
      u: () => Fe,
      x: () => Oe
    });
    const Be = Math.PI / 2 - .001,
      fe = 2 * Math.PI,
      Ee = 1e-9;

    function Ne(ee, Me) {
      Me.heading = ee.heading, Me.pitch = ee.pitch
    }

    function Qe(ee, Me) {
      const Pe = Me - ee;
      return Pe - fe * Math.floor((Pe + Math.PI) / fe)
    }

    function Fe(ee, Me, Pe) {
      return ee + Qe(ee, Me) * Pe
    }

    function ge(ee) {
      if (!Number.isFinite(ee)) return ee;
      const Me = ee - fe * Math.floor(ee / fe);
      return Me < fe ? Me : 0
    }

    function Ue(ee, Me) {
      return ee + Qe(ee, Me)
    }

    function Ke(ee) {
      return ee < .5 ? 4 * ee * ee * ee : 1 - (-2 * ee + 2) ** 3 / 2
    }

    function ke(ee) {
      return Math.max(-Be, Math.min(Be, ee))
    }

    function ie(ee, Me, Pe) {
      const Be = Math.cos(Me);
      return Pe[0] = Be * Math.sin(ee), Pe[1] = -Math.sin(Me), Pe[2] = Be * Math.cos(ee), Pe
    }

    function de(ee, Me, Pe, Be) {
      const fe = Math.sqrt(ee * ee + Pe * Pe);
      return fe < Ee && Math.abs(Me) < Ee || (fe >= Ee && (Be.heading = Math.atan2(ee, Pe)), Be.pitch = ke(Math.atan2(-Me, fe) + 0)), Be
    }

    function me(ee, Me) {
      return de(ee[0], ee[1], ee[2], Me)
    }

    function Oe(ee, Me, Pe) {
      return de(Me[0] - ee[0], Me[1] - ee[1], Me[2] - ee[2], Pe)
    }
  },
  39010: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Fe
    });
    var Be = Pe(340),
      fe = Pe(24),
      Ee = Pe(39017),
      Ne = Pe(1901),
      Qe = Pe(2329);

    function Fe(ee, Me) {
      var Pe, Fe, ge;
      if (!fe.d.get("isKeydownEnabled") || ee.repeat) return;
      const Ue = ee.code;
      "Escape" === ee.key ? (0, Ne.j)(ee) : null !== (Pe = Qe.s.OpenSettings) && void 0 !== Pe && Pe.includes(Ue) ? (0, Ne.I)(ee, Be.r.SETTINGS) : null !== (Fe = Qe.s.OpenCharacterCustomization) && void 0 !== Fe && Fe.includes(Ue) ? (0, Ee.c)() || (0, Ne.I)(ee, Be.r.CUSTOMISATION, Me()) : null !== (ge = Qe.s.ShowDebugOverlay) && void 0 !== ge && ge.includes(Ue) && fe.d.set({
        showDebugOverlay: !fe.d.get("showDebugOverlay")
      })
    }
  },
  39303: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => de,
      e: () => ie,
      g: () => Ke,
      i: () => ke
    });
    const Be = "Plugin|SeasonPass|RewardsCredited",
      fe = 40;
    const Ee = "Plugin|RankBenefits|Popup",
      Ne = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Qe = 32;

    function Fe(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const {
        benefit: Me,
        titleKey: Pe,
        textKey: Be,
        params: fe,
        lapsed: Ee,
        textKeyNoPurchase: Fe,
        details: ge,
        noteKey: Ue,
        onlyWhereSold: Ke
      } = ee;
      if (ke = Me, !Ne.includes(ke) || "string" !== typeof Pe || "string" !== typeof Be || "boolean" !== typeof Ee) return null;
      var ke;
      const ie = {};
      if ("object" === typeof fe && null !== fe)
        for (const [Ne, Qe] of Object.entries(fe)) "string" !== typeof Qe && "number" !== typeof Qe || (ie[Ne] = Qe);
      const de = Array.isArray(ge) ? ge.filter((ee => "string" === typeof ee)).slice(0, Qe) : [];
      return {
        benefit: Me,
        titleKey: Pe,
        textKey: Be,
        params: ie,
        lapsed: Ee,
        ..."string" === typeof Fe ? {
          textKeyNoPurchase: Fe
        } : {},
        ...de.length > 0 ? {
          details: de
        } : {},
        ..."string" === typeof Ue ? {
          noteKey: Ue
        } : {},
        ...!0 === Ke ? {
          onlyWhereSold: Ke
        } : {}
      }
    }
    var ge = Pe(26);
    let Ue = null;

    function Ke(ee) {
      Ue = ee
    }

    function ke() {
      const ee = Ue;
      return Ue = null, ee
    }

    function ie(ee) {
      return "refetchCode" === ee || "devDownloadJson" === ee || ee.startsWith("Plugin")
    }

    function de(ee, Me) {
      if ("refetchCode" !== ee)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== ee)
          if (ee !== Be)
            if (ee !== Ee) Promise.all([Pe.e(126), Pe.e(127), Pe.e(123), Pe.e(124), Pe.e(263)]).then((() => Pe(55165))).then((Pe => {
              let {
                runClientGameMessage: Be
              } = Pe;
              Be(ee, Me)
            })).catch((Me => {
              console.error(`Game message ${ee} failed`, Me)
            }));
            else {
              const Be = Fe(Me);
              if (null === Be) return;
              Promise.all([Pe.e(147), Pe.e(636)]).then((() => Pe(55162))).then((ee => {
                let {
                  openRankBenefitPopup: Me
                } = ee;
                Me(Be)
              })).catch((Me => {
                console.error(`Game message ${ee} failed`, Me)
              }))
            }
      else {
        const Be = function(ee) {
          if (!Array.isArray(ee)) return null;
          const Me = ee.filter((ee => "string" === typeof(null === ee || void 0 === ee ? void 0 : ee.name) && "number" === typeof(null === ee || void 0 === ee ? void 0 : ee.amount))).slice(0, fe).map((ee => {
            let {
              name: Me,
              amount: Pe
            } = ee;
            return {
              name: Me,
              amount: Pe
            }
          }));
          return Me.length > 0 ? Me : null
        }(Me);
        if (null === Be) return;
        Pe.e(635).then((() => Pe(55157))).then((ee => {
          let {
            openSeasonPassRewardsCreditedPopup: Me
          } = ee;
          Me(Be)
        })).catch((Me => {
          console.error(`Game message ${ee} failed`, Me)
        }))
      } else ge.i.cU("showPetUi", Me);
      else ge.i.cU("refetchCode")
    }
  },
  41574: (ee, Me, Pe) => {
    function Be(ee, Me, Pe, Be, fe) {
      var Ee = {};
      return Object.keys(Be).forEach((function(ee) {
        Ee[ee] = Be[ee]
      })), Ee.enumerable = !!Ee.enumerable, Ee.configurable = !!Ee.configurable, ("value" in Ee || Ee.initializer) && (Ee.writable = !0), Ee = Pe.slice().reverse().reduce((function(Pe, Be) {
        return Be(ee, Me, Pe) || Pe
      }), Ee), fe && void 0 !== Ee.initializer && (Ee.value = Ee.initializer ? Ee.initializer.call(fe) : void 0, Ee.initializer = void 0), void 0 === Ee.initializer && (Object.defineProperty(ee, Me, Ee), Ee = null), Ee
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  41568: (ee, Me, Pe) => {
    function Be(ee, Me, Pe, Be) {
      Pe && Object.defineProperty(ee, Me, {
        enumerable: Pe.enumerable,
        configurable: Pe.configurable,
        writable: Pe.writable,
        value: Pe.initializer ? Pe.initializer.call(Be) : void 0
      })
    }
    Pe.d(Me, {
      e: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);