export const id = 170;
export const ids = [170];
export const modules = {
  42724: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => DU,
      f: () => HU
    });
    var nU = eU(4048),
      FU = eU(1970),
      OU = eU(70),
      pU = eU(9768),
      KU = eU(4011),
      TU = eU(1666),
      wU = eU(2690),
      qU = eU(2648),
      uU = eU(1979),
      AU = eU(1527),
      lU = eU(42733),
      JU = eU(1406),
      WU = eU.n(JU),
      aU = eU(1812),
      zU = eU(1899),
      fU = eU(1637),
      tU = eU(1435);
    const HU = "SleepingOverlay";

    function DU() {
      const {
        t: UU
      } = (0, AU.P)(), [jU, eU] = (0, OU.useState)(!1), [JU, DU] = (0, OU.useState)(null), [LU, SU] = (0, OU.useState)(1), [cU, NU] = (0, OU.useState)(!1), [XU, oU] = (0, OU.useState)(!1), EU = (0, OU.useRef)(0), BU = (0, OU.useRef)(!1), ZU = (0, OU.useRef)(!1), rU = (0, OU.useRef)(), YU = (0, OU.useRef)(null);

      function IU() {
        const UU = null !== JU && void 0 !== JU ? JU : "Rested Speed";
        wU.gameBridge.send("wakeUp", XU ? UU : null), YU.current = null, eU(!1), DU(null), SU(1), NU(!1), oU(!1)
      }

      function GU() {
        return !cU && (IU(), !0)
      }
      return (0, FU.f)("PlayerPhysicsTypeUpdate", (UU => {
        UU !== YU.current && (YU.current = UU, UU === pU.q.SLEEPING ? (ZU.current || (EU.current = wU.gameBridge.lookup("cameraZoom", null), ZU.current = !0), BU.current = !0, wU.gameBridge.send("setCameraZoom", 3), eU(!0), SU(function() {
          for (const UU of wU.gameBridge.lookup("blocksStandingOn", null)) {
            if (lU.e.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
            if (lU.e.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
            if (lU.e.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
          }
          return 1
        }())) : (ZU.current = !1, eU(!1), DU(null), SU(1)))
      })), (0, OU.useEffect)((() => () => {
        (0, TU.z)(HU)
      }), []), (0, OU.useEffect)((() => {
        jU ? (0, TU.B)(HU) : ((0, TU.z)(HU), BU.current && (wU.gameBridge.send("setCameraZoom", EU.current), BU.current = !1))
      }), [jU]), (0, fU.r)("overlay", rU, GU, jU), (0, tU.jsx)(nU.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: jU,
        timeout: 300,
        nodeRef: rU,
        unmountOnExit: !0,
        children: (0, tU.jsx)("div", {
          ref: rU,
          onClick: UU => {
            GU() && UU.stopPropagation()
          },
          children: (0, tU.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, tU.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: KU.h.map((jU => (0, tU.jsxs)(RU, {
                restedEffect: jU,
                mw: JU,
                setChosenRestedEffect: DU,
                children: [(0, tU.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, tU.jsx)(qU.c, {
                    text: [{
                      icon: jU
                    }]
                  }), KU.d[jU].shortName]
                }), (0, tU.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: UU(KU.d[jU].description, {
                    time: KU.d[jU].effectLevelDurations[LU] / 6e4
                  })
                })]
              }, jU)))
            }), (0, tU.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, tU.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, tU.jsxs)(uU.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: UU => {
                  XU ? IU() : (NU(!0), (0, aU.ib)((() => {
                    NU(!1), oU(!0)
                  }), !0)), UU.stopPropagation()
                },
                loading: cU,
                children: [!XU && (0, tU.jsxs)(tU.Fragment, {
                  children: [(0, tU.jsx)(zU.c, {
                    name: "film"
                  }), " ", UU("classicGame:watchAdToGetRestedPerk")]
                }), XU && UU("classicGame:wakeUp")]
              }), (0, tU.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, tU.jsx)("div", {
                  className: WU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === LU
                  }),
                  children: (0, tU.jsx)(qU.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, tU.jsx)("div", {
                  className: WU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === LU
                  }),
                  children: (0, tU.jsx)(qU.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, tU.jsx)("div", {
                  className: WU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === LU
                  }),
                  children: (0, tU.jsx)(qU.c, {
                    text: [{
                      icon: "Red Strongbed"
                    }]
                  })
                })]
              })]
            })]
          })
        })
      })
    }
    const RU = (0, OU.memo)((function(UU) {
      let {
        children: jU,
        restedEffect: eU,
        mw: nU,
        setChosenRestedEffect: FU
      } = UU;
      return eU === nU ? (0, tU.jsx)(uU.o, {
        onClick: UU => {
          UU.stopPropagation()
        },
        children: jU
      }) : (0, tU.jsx)(uU.i, {
        onClick: UU => {
          FU(eU), UU.stopPropagation()
        },
        children: jU
      })
    }))
  },
  44125: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      startWasmPadGameplay: () => kj
    });
    var nU = eU(13064);
    var FU = eU(22),
      OU = eU(12962),
      pU = eU(12970),
      KU = eU(12287),
      TU = eU(12321),
      wU = eU(12298),
      qU = eU(12264);
    class uU {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(UU, jU, eU) {
        const nU = (0, qU.j)(UU, jU.lookDeadzone);
        if (Math.hypot(nU.x, nU.y) < .9 || Math.abs(nU.x) < Math.abs(nU.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = eU);
        const FU = (OU = jU.lookSensitivityX, Math.min(1, 100 / OU));
        var OU;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (eU - this.fullTiltSinceMs - 250 * FU) / (200 * FU)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const AU = (UU, jU, eU, nU, FU) => {
        let OU = 1;
        return "boost" === eU.lookCurve ? OU = UU.update(jU, eU, FU) : UU.reset(),
          function(UU, jU) {
            let {
              yawBoost: eU = 1,
              aiming: nU = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const FU = (0, qU.h)((0, qU.j)(UU, jU.lookDeadzone), jU.lookCurve),
              OU = 220 * Math.PI / 180,
              pU = nU ? jU.aimLookSensitivity / 100 : 1,
              KU = jU.lookSensitivityX / 100 * pU,
              TU = jU.lookSensitivityY / 100 * pU;
            return {
              yawRadPerSec: FU.x * OU * KU * eU * (jU.invertLookX ? -1 : 1),
              pitchRadPerSec: FU.y * OU * .7 * TU * (jU.invertLookY ? -1 : 1)
            }
          }(jU, eU, {
            yawBoost: OU,
            aiming: nU
          })
      },
      lU = (UU, jU) => jU ? {
        move: UU.rightStick,
        look: UU.leftStick
      } : {
        move: UU.leftStick,
        look: UU.rightStick
      };
    var JU = eU(1666),
      WU = eU(6778),
      aU = eU(42724),
      zU = eU(2408),
      fU = eU(1523),
      tU = eU(12335),
      HU = eU(12874),
      DU = eU(12992);
    const RU = {
        emoteWheel: OU.g,
        quickChatWheel: HU.d,
        actionWheel: DU.l
      },
      LU = Object.keys(RU),
      SU = "dead",
      cU = UU => (0, JU.w)().includes(UU),
      NU = [{
        isOpen: OU.i,
        openButton: () => (0, KU.g)("emoteWheel"),
        aim: UU => {
          FU.m.Au("emoteWheelPadAim", UU)
        },
        commit: UU => {
          FU.m.Au("requestEmoteWheelPadCommit", UU)
        },
        close: () => {
          FU.m.Au("requestEmoteWheelClose")
        }
      }, {
        isOpen: HU.d,
        openButton: () => (0, KU.g)("chat"),
        aim: UU => {
          FU.m.Au(HU.h, UU)
        },
        commit: UU => {
          FU.m.Au(HU.o, UU)
        },
        close: () => {
          FU.m.Au(HU.k)
        },
        keptOpenBy: [SU]
      }, {
        isOpen: DU.l,
        openButton: () => (0, KU.g)("actionButton"),
        aim: UU => {
          FU.m.Au(DU.c, UU)
        },
        commit: UU => {
          FU.m.Au(DU.e, UU)
        },
        close: () => {
          FU.m.Au(DU.d)
        }
      }],
      XU = () => {
        var UU;
        return null !== (UU = NU.find((UU => UU.isOpen()))) && void 0 !== UU ? UU : null
      },
      oU = UU => (0, KU.J)(UU.openButton()),
      EU = (UU, jU) => !(0, qU.N)(UU.frame.values, jU);
    var BU = eU(15),
      ZU = eU(2228),
      rU = eU(6797),
      YU = eU(12853),
      IU = eU(12327),
      GU = eU(1908),
      hU = eU(2354),
      VU = eU(12807),
      yU = eU(12984),
      iU = eU(2690),
      gU = eU(12911),
      QU = eU(12907),
      CU = eU(12868);
    class mU {
      constructor() {
        this.lostAtMs = null
      }
      update(UU, jU) {
        return UU ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= jU, jU - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class kU {
      constructor(UU, jU) {
        this.press = UU, this.release = jU, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(UU, jU, eU, nU) {
        if (UU && null === this.downAtMs) return this.downAtMs = eU, this.latched = nU, void(this.token = this.press(nU));
        null !== this.downAtMs && (this.latched ? UU && this.end() : !jU && eU - this.downAtMs >= 40 && this.end())
      }
      isLatched() {
        return null !== this.downAtMs && this.latched
      }
      unlatch() {
        this.latched = !1
      }
      cancel() {
        null !== this.downAtMs && this.end()
      }
      end() {
        const UU = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(UU)
      }
    }
    const sU = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      bU = UU => {
        let jU = null;
        const eU = new CU.c,
          nU = () => {
            jU && (((UU, jU, eU) => {
              switch (eU.kind) {
                case "reload":
                  return void jU.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void jU.specialActionUp(eU.action);
                case "customButton":
                  return void iU.gameBridge.send("pressCustomButton", {
                    id: eU.id,
                    down: !1
                  });
                case "touchButton":
                  UU.pressTouchButton(!1)
              }
            })(UU, jU.bodies, jU.action), jU = null)
          },
          OU = (eU, FU, OU, pU) => {
            nU(), jU = {
              action: FU,
              bodies: eU,
              heldBy: OU,
              atMs: pU
            }, ((UU, jU, eU) => {
              switch (eU.kind) {
                case "reload":
                  return jU.reloadGun(), void jU.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void jU.specialActionDown(eU.action);
                case "customButton":
                  return void iU.gameBridge.send("pressCustomButton", {
                    id: eU.id,
                    down: !0
                  });
                case "touchButton":
                  UU.pressTouchButton(!0)
              }
            })(UU, eU, FU)
          };
        return {
          update: (pU, wU, uU, AU) => {
            var lU;
            const JU = (0, gU.j)(UU.contextActionInputs()),
              WU = null !== (lU = JU[0]) && void 0 !== lU ? lU : sU;
            (0, QU.c)((0, gU.f)(WU) ? WU : null);
            const aU = (0, gU.e)(JU);
            (0, QU.e)(aU);
            const zU = (0, KU.g)("actionButton");
            if (aU) {
              const UU = eU.update(wU.wasPressed(zU), wU.isHeld(zU), uU, AU);
              "tap" === UU ? OU(pU, WU, [zU], uU) : "hold" === UU && (TU.b.consumeButton(zU), FU.m.Au(DU.f, JU))
            } else eU.release(), wU.wasPressed(zU) && OU(pU, WU, [zU], uU);
            jU && uU - jU.atMs >= 40 && !jU.heldBy.some((UU => (0, qU.N)(wU.frame.values, UU))) && nU()
          },
          pressPicked: (UU, jU) => {
            OU(UU, jU, [(0, KU.g)("menuConfirm"), (0, KU.g)("actionButton")], performance.now())
          },
          release: () => {
            eU.release(), nU(), (0, QU.c)(null), (0, QU.e)(!1)
          }
        }
      };
    var MU = eU(12260);
    var xU = eU(12924),
      vU = eU(460),
      PU = eU(4375),
      dU = eU(12313),
      Uj = eU(13061);
    class jj {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(UU, jU) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = jU, this.graceEndsMs = jU + 500);
        const eU = jU < this.graceEndsMs;
        return eU && (UU.sneakPressed || UU.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, jU + 300))), UU.sneakHeld ? eU && UU.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: UU.sneakHeld && !this.ignoringHeld,
          sneakPressed: UU.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: UU.sneakTogglePressed && !eU
        }
      }
    }
    var ej = eU(13045),
      nj = eU(12929),
      Fj = eU(12934),
      Oj = eU(12939);
    class pj {
      constructor(UU) {
        this.bodies = UU, this.gesture = new CU.c, this.zoomBodies = null
      }
      update(UU, jU, eU, nU, FU) {
        if (!FU) return this.release(), UU.wasPressed(jU);
        if (null !== this.zoomBodies) return UU.isHeld(jU) || this.endZoom(), !1;
        const OU = this.gesture.update(UU.wasPressed(jU), UU.isHeld(jU), eU, nU);
        return "hold" === OU && UU.isHeld(jU) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === OU
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var UU;
        null === (UU = this.zoomBodies) || void 0 === UU || UU.zoom(!1), this.zoomBodies = null
      }
    }
    var Kj = eU(12809),
      Tj = eU(12889);
    const wj = () => Kj.e[(0, wU.e)().tapHoldTime].wheelMs,
      qj = () => ((0, YU.c)(), (0, Tj.d)("controllerMenuKey")),
      uj = (UU, jU, eU) => new kU((eU => {
        const nU = UU.bodies();
        return {
          bodies: nU,
          press: jU(nU, eU)
        }
      }), (UU => {
        let {
          bodies: jU,
          press: nU
        } = UU;
        eU(jU, nU)
      })),
      Aj = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      lj = UU => {
        const jU = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let eU = Aj;
        const OU = new jj,
          pU = FU.m.subscribe("appManagerUpdated|activeInputDevice", (jU => {
            UU.deviceChanged(jU)
          }));
        let uU = null,
          AU = 0;
        const JU = () => {
          uU = null, (0, nj.d)(null)
        };
        let NU = !1;
        const XU = new mU,
          oU = UU.look,
          EU = new CU.c,
          YU = new CU.c,
          iU = bU(UU),
          gU = FU.m.subscribe(DU.j, (jU => {
            iU.pressPicked(UU.bodies(), jU)
          })),
          QU = uj(UU, ((UU, jU) => UU.primaryFireDown(!jU)), ((UU, jU) => {
            UU.primaryFireUp(jU)
          })),
          kU = uj(UU, (UU => UU.altFireDown()), ((UU, jU) => {
            UU.altFireUp(jU)
          }));
        let sU = !1,
          Tj = -1 / 0,
          lj = !1,
          Jj = !1;
        const Wj = (0, VU.c)(qU.gb),
          aj = (0, VU.c)(qU.gb),
          zj = new CU.c;
        let fj = !1;
        const tj = new pj((() => UU.bodies())),
          Hj = () => {
            Wj.reset(), aj.reset(), zj.release(), tj.release(), (0, Oj.f)(!1), oU.release(), QU.cancel(), (0, Fj.f)(!1), kU.cancel(), iU.release(), EU.release(), YU.release(), JU()
          },
          Dj = function() {
            let nU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Hj(), lj = !1, nU || (sU = !1, eU = Aj, Object.assign(jU, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), UU.stopMoving())
          };
        let Rj = !1;
        const Lj = function(nU, pU, TU) {
            let uU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, GU.k)()) return void(Rj || (Rj = !0, sU = !1, UU.stopMoving()));
            Rj = !1;
            const AU = (0, wU.e)(),
              lU = ((UU, jU) => {
                const eU = (0, qU.j)(UU, jU),
                  nU = Math.min(1, Math.hypot(eU.x, eU.y));
                return {
                  magnitude: nU,
                  speed: Math.min(1, nU / .8),
                  headingOffset: 0 === nU ? 0 : Math.atan2(eU.x, -eU.y),
                  x: eU.x,
                  y: eU.y
                }
              })(pU, AU.moveDeadzone),
              JU = (0, KU.g)("sprint");
            eU = ((UU, jU) => {
              let {
                sprintPressed: eU,
                magnitude: nU,
                autoSprint: FU,
                nowMs: OU
              } = jU;
              const pU = eU ? OU : UU.latchedAtMs,
                KU = (UU => {
                  let {
                    running: jU,
                    magnitude: eU,
                    sprintPressed: nU,
                    autoSprint: FU
                  } = UU;
                  return !(eU < .5) && (!!nU || !!(FU && eU >= .9) || jU)
                })({
                  running: UU.running,
                  magnitude: nU,
                  sprintPressed: OU - pU <= 1e3,
                  autoSprint: FU
                });
              return {
                running: KU,
                latchedAtMs: KU ? -1 / 0 : pU
              }
            })(eU, {
              sprintPressed: nU.wasPressed(JU),
              magnitude: lU.magnitude,
              autoSprint: AU.autoSprint,
              nowMs: TU
            }), jU.running = eU.running, jU.sprintHeld = nU.isHeld(JU), jU.x = lU.x, jU.y = lU.y, jU.magnitude = lU.speed, jU.headingOffset = lU.headingOffset, lU.magnitude > 0 && (!sU || TU - Tj >= 1e3) && (Tj = TU, FU.m.Au("stickMoved")), sU = lU.magnitude > 0;
            const WU = (0, KU.g)("jump");
            if (jU.jumpHeld = nU.isHeld(WU), jU.jumpPressed = nU.wasPressed(WU), jU.jumpPressed && UU.bodies().jumpDown(), uU) return void UU.move(jU, null);
            const aU = (0, KU.g)("sneak"),
              zU = OU.filter({
                sneakHeld: nU.isHeld(aU),
                sneakPressed: nU.wasPressed(aU),
                sneakTogglePressed: tj.update(nU, (0, KU.g)("sneakToggle"), TU, wj(), UU.zoomAllowed())
              }, TU);
            UU.move(jU, {
              ...zU,
              mode: AU.sneakMode
            })
          },
          Sj = (UU, jU) => {
            const eU = (0, KU.g)("chat");
            if ("off" === (0, wU.e)().quickChat) return void(UU.wasPressed(eU) && (TU.b.consumeButton(eU), FU.m.Au(xU.d)));
            const nU = EU.update(UU.wasPressed(eU), UU.isHeld(eU), jU, wj());
            "tap" === nU || "hold" === nU && null === (0, hU.c)() ? FU.m.Au(xU.d) : "hold" === nU && (TU.b.consumeButton(eU), FU.m.Au(HU.q))
          },
          cj = (jU, eU) => {
            ((UU, jU) => {
              const eU = (0, yU.d)(),
                nU = (0, KU.g)("emoteWheel");
              if ("wheel" === (0, wU.e)().emoteButton) return UU.wasPressed(nU) && (TU.b.consumeButton(nU), FU.m.Au("requestEmoteWheelPadOpen", !0)), (0, yU.d)() !== eU;
              const OU = YU.update(UU.wasPressed(nU), UU.isHeld(nU), jU, wj());
              return "tap" === OU ? FU.m.Au("requestEmoteRepeatLast") : "hold" === OU && (TU.b.consumeButton(nU), FU.m.Au("requestEmoteWheelPadOpen", !1)), (0, yU.d)() !== eU
            })(jU, eU) || Sj(jU, eU), jU.wasPressed((0, KU.g)("inventory")) && (TU.b.consumeButton((0, KU.g)("inventory")), (0, ZU.L)(qj(), "inventory", UU.hasFullInventory())), jU.wasPressed((0, KU.g)("pause")) && (TU.b.consumeButton((0, KU.g)("pause")), (0, rU.g)(qj())), jU.wasPressed((0, KU.g)("leaderboard")) && !(0, WU.e)() && (TU.b.consumeButton((0, KU.g)("leaderboard")), ((UU, jU) => {
              if ("shop" === (0, dU.d)()) return FU.m.Au(Uj.l), void(0, ZU.Q)(UU, vU.q.SHOP, !0);
              (0, ZU.T)(UU, jU, (0, PU.t)())
            })(qj(), UU.hasLobbyTab()))
          },
          Nj = (jU, eU) => {
            const nU = UU.bodies();
            ((jU, eU) => {
              const nU = (0, KU.g)("attack"),
                FU = jU.wasPressed(nU);
              FU && !QU.isLatched() && (NU = UU.targetsBlock()), QU.update(FU, jU.isHeld(nU), eU, "toggle" === (0, wU.e)().attackMode), QU.isLatched() && NU ? XU.update(UU.targetsBlock(), eU) && QU.unlatch() : XU.reset(), (0, Fj.f)(QU.isLatched())
            })(jU, eU), kU.update(jU.wasPressed((0, KU.g)("use")), jU.isHeld((0, KU.g)("use")), eU, !1), Wj.update(jU.isHeld((0, KU.g)("hotbarPrevious")), eU) && UU.scrollHotbar(-1), aj.update(jU.isHeld((0, KU.g)("hotbarNext")), eU) && UU.scrollHotbar(1), ((jU, eU, nU) => {
              const FU = (0, KU.g)("perspective"),
                OU = (0, KU.g)("pickBlock"),
                pU = UU.pickBlockAllowed();
              (0, Oj.f)(pU && !fj && UU.targetsBlock());
              const TU = () => {
                eU.pickBlock() && (fj = !0, (0, Oj.f)(!1))
              };
              if (!pU || OU !== FU) return zj.release(), jU.wasPressed(FU) && eU.swapCameraZoom(), void(pU && jU.wasPressed(OU) && TU());
              const wU = zj.update(jU.wasPressed(OU), jU.isHeld(OU), nU, wj());
              "tap" === wU ? TU() : "hold" === wU && eU.swapCameraZoom()
            })(jU, nU, eU), ((jU, eU, nU) => {
              const FU = (0, KU.g)("drop");
              if (jU.wasPressed(FU)) {
                eU.dropItem(!1);
                const UU = (0, wU.e)();
                "off" !== UU.buttonRepeat && (uU = nU, AU = Kj.e[UU.tapHoldTime].dropStackMs, (0, nj.d)(AU))
              }
              null !== uU && (!jU.isHeld(FU) || UU.selectedSlotEmpty() ? JU() : nU - uU >= AU && (JU(), eU.dropItem(!0)))
            })(jU, nU, eU), iU.update(nU, jU, eU, wj()), cj(jU, eU)
          },
          Xj = TU.b.register({
            name: "gameplay",
            isActive: () => {
              const jU = sU && "keyboardMouse" === BU.e.get("activeInputDevice") && !(0, IU.D)(),
                eU = (0, IU.i)() ? [SU] : [];
              return ((0, IU.i)() || jU) && (0, tU.i)(eU) && UU.hasPlayer()
            },
            onFrame: UU => {
              const jU = performance.now(),
                eU = (0, wU.e)(),
                FU = ((UU, jU) => jU ? {
                  ...UU,
                  isHeld: eU => eU !== jU && UU.isHeld(eU),
                  wasPressed: eU => eU !== jU && UU.wasPressed(eU),
                  wasReleased: eU => eU !== jU && UU.wasReleased(eU),
                  value: eU => eU === jU ? 0 : UU.value(eU)
                } : UU)(UU, ((UU, jU, eU) => eU && UU.gyroAiming && "button" === UU.gyroActivation && UU.gyroButton !== jU ? UU.gyroButton : null)(eU, (0, KU.g)("pause"), (0, nU.e)().isSupported())),
                pU = lU(FU, eU.swapSticks);
              return (0, IU.i)() ? (lj = !1, (0, tU.i)() ? (Jj = !1, oU.update(pU.look, eU, FU.isHeld((0, KU.g)("use"))), Lj(FU, pU.move, jU), void Nj(FU, jU)) : (Jj || (Jj = !0, OU.lostToPadScreen(), Dj()), void Sj(FU, jU))) : (lj || (Hj(), lj = !0), void Lj(FU, pU.move, jU))
            },
            onDeactivate: UU => {
              (0, IU.i)() && OU.lostToPadScreen(), Dj(UU)
            },
            onPeekFrame: jU => {
              (0, IU.i)() && (0, tU.i)(LU) && UU.hasPlayer() ? Lj(jU, lU(jU, (0, wU.e)().swapSticks).move, performance.now(), !0) : Dj()
            }
          }),
          oj = (UU => {
            const jU = [(0, tU.n)(SU, (() => UU.hasPlayer() && UU.isPlayerDead())), (0, tU.n)("sleeping", (() => cU(aU.f))), (0, tU.n)("turnstile", (() => cU(fU.g))), (0, tU.n)("videoAd", zU.g), (0, tU.n)("replay", (() => (0, WU.e)() || UU.isReplayMode())), (0, tU.n)("freeCamera", (() => UU.isFreeCameraOn())), ...Object.entries(RU).map((UU => {
              let [jU, eU] = UU;
              return (0, tU.n)(jU, eU)
            }))];
            return () => {
              for (const UU of jU) UU()
            }
          })(UU),
          Ej = (() => {
            const UU = FU.m.subscribe(MU.c, (UU => {
              !UU && (0, IU.i)() && "inGame" === BU.e.get("gameState") && FU.m.Au("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              FU.m.unsubscribe(UU)
            }
          })();
        return () => {
          Dj(), UU.uninstall(), (0, ej.f)(!1), (0, Oj.f)(!1), FU.m.unsubscribe(pU), FU.m.unsubscribe(gU), Xj(), oj(), Ej(), oU.uninstall()
        }
      };
    var Jj = eU(2719),
      Wj = eU(44134),
      aj = eU(7970),
      zj = eU(7950),
      fj = eU(44139),
      tj = eU(41950),
      Hj = eU(7981),
      Dj = eU(44201),
      Rj = eU(4307),
      Lj = eU(12860);
    const Sj = UU => {
        const jU = Hj.d.indexOf(UU);
        if (jU < 0) throw new Error(`No core action "${UU}"`);
        return jU
      },
      cj = Sj("primary-fire"),
      Nj = Sj("alt-fire"),
      Xj = Sj("mid-fire"),
      oj = Sj("jump"),
      Ej = Sj("ReloadGun"),
      Bj = Sj("SwapCameraZoom"),
      Zj = Sj("Zoom"),
      rj = Sj("TouchAction1"),
      Yj = {
        SpecialAction1: Sj("SpecialAction1"),
        SpecialAction2: Sj("SpecialAction2")
      },
      Ij = (UU, jU) => {
        (0, Rj.n)(aj.O.PadAction, UU, 0, 0, (0, Rj.m)(jU, performance.now()))
      },
      Gj = UU => {
        Ij(UU, Wj.Cd.Down)
      },
      hj = UU => {
        Ij(UU, 0)
      },
      Vj = UU => {
        Gj(UU), hj(UU)
      },
      yj = () => {
        const UU = (0, tj.i)();
        return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
      },
      ij = UU => Wj.u.playerFlags(UU.api.apiView, 0),
      gj = UU => null !== UU && Wj.u.targetBlockId(UU.api.apiView, 0) !== Wj.fd,
      Qj = () => {
        const UU = (0, nU.e)(),
          jU = new uU;
        let eU = !1;
        const FU = (UU, jU) => {
            (0, Rj.n)(aj.O.PadLook, Wj.Hd.Rate, UU, jU, 0)
          },
          OU = () => {
            eU = !1, jU.reset(), FU(0, 0)
          };
        return {
          update: (nU, OU, pU) => {
            eU || (UU.discardPending(), eU = !0);
            const KU = AU(jU, nU, OU, pU, performance.now());
            FU(KU.yawRadPerSec, KU.pitchRadPerSec);
            const TU = UU.drainLookDelta();
            0 === TU.mI && 0 === TU.nG || (0, Rj.n)(aj.O.PadLook, Wj.Hd.Gyro, TU.mI, TU.nG, 0)
          },
          release: OU,
          uninstall: OU
        }
      },
      Cj = () => {
        const UU = yj();
        return null !== UU && 0 !== (ij(UU) & Wj.Ld.PadSneakToggled)
      },
      mj = () => {
        const UU = (UU => {
          const jU = UU => function() {
            return (0, Dj.b)(), UU(...arguments)
          };
          return {
            primaryFireDown: jU((UU => (Ij(cj, Wj.Cd.Down | (UU ? Wj.Cd.Repeat : 0)), 0))),
            primaryFireUp: jU((() => {
              hj(cj)
            })),
            altFireDown: jU((() => (Gj(Nj), 0))),
            altFireUp: jU((() => {
              hj(Nj)
            })),
            jumpDown: jU((() => {
              Vj(oj)
            })),
            specialActionDown: jU((UU => {
              Gj(Yj[UU])
            })),
            specialActionUp: jU((UU => {
              hj(Yj[UU])
            })),
            reloadGun: jU((() => {
              Vj(Ej)
            })),
            dropItem: jU((UU => {
              Ij(Wj.Dd.Drop, Wj.Cd.Down | (UU ? Wj.Cd.Stack : 0))
            })),
            swapCameraZoom: jU((() => {
              Vj(Bj)
            })),
            zoom: jU((UU => {
              UU ? Gj(Zj) : hj(Zj)
            })),
            pickBlock: jU((() => (Vj(Xj), gj(UU()))))
          }
        })(yj);
        let jU = !1,
          eU = null;
        const nU = () => {
          var UU;
          null === (UU = eU) || void 0 === UU || UU(), eU = null
        };
        return {
          bodies: () => UU,
          look: Qj(),
          move: (UU, eU) => {
            var FU;
            nU();
            const {
              bits: OU,
              flips: pU
            } = (UU => {
              if (null === UU) return {
                bits: Wj.Ed.Peek,
                flips: 0
              };
              const jU = UU.sneakHeld ? Wj.Ed.SneakHeld : 0;
              return "hold" === UU.mode ? {
                bits: jU | Wj.Ed.SneakHoldMode,
                flips: UU.sneakTogglePressed ? 1 : 0
              } : {
                bits: jU,
                flips: UU.sneakPressed || UU.sneakTogglePressed ? 1 : 0
              }
            })(eU);
            null !== (FU = yj()) && void 0 !== FU && FU.padMove(UU.x, UU.y, UU.magnitude, UU.headingOffset, (UU => Wj.Ed.Active | (UU.jumpHeld ? Wj.Ed.JumpHeld : 0) | (UU.jumpPressed ? Wj.Ed.JumpPressed : 0) | (UU.running ? Wj.Ed.Running : 0) | (UU.sprintHeld ? Wj.Ed.SprintHeld : 0))(UU) | OU, pU) && (jU = !0), (0, ej.f)(Cj())
          },
          stopMoving: () => {
            var UU;
            jU && (jU = !(null !== (UU = yj()) && void 0 !== UU && UU.padMove(0, 0, 0, 0, 0, 0)), nU(), eU = (0, zj.x)((() => {
              nU(), (0, ej.f)(Cj())
            })))
          },
          uninstall: nU,
          deviceChanged: UU => {
            var eU;
            "touch" === UU ? ((0, ej.f)(!1), null !== (eU = yj()) && void 0 !== eU && eU.padMove(0, 0, 0, 0, Wj.Ed.EndToggle, 0) && (jU = !1)) : "gamepad" === UU && (0, ej.f)(Cj())
          },
          hasPlayer: () => null !== yj(),
          isPlayerDead: () => {
            var UU;
            return !1 === (null === (UU = yj()) || void 0 === UU ? void 0 : UU.localPlayerAlive())
          },
          isReplayMode: () => {
            const UU = yj();
            return null !== UU && 0 !== (ij(UU) & Wj.Ld.Replay)
          },
          isFreeCameraOn: () => {
            const UU = yj();
            return null !== UU && 0 !== (ij(UU) & Wj.Ld.FreeCam)
          },
          targetsBlock: () => gj(yj()),
          selectedSlotEmpty: () => {
            var UU;
            return !(null !== (UU = yj()) && void 0 !== UU && UU.items.held())
          },
          pickBlockAllowed: () => !!Jj.e.get("creative") && !!Jj.e.get("canPickBlocks"),
          zoomAllowed: () => !!Jj.e.get("canUseZoomKey"),
          scrollHotbar: UU => {
            Ij(Wj.Dd.Hotbar, Wj.Cd.Down | (UU > 0 ? Wj.Cd.Next : 0))
          },
          hasFullInventory: fj.l,
          hasLobbyTab: () => (0, Lj.d)({
            lobbyLeaderboardInfo: Jj.e.get("lobbyLeaderboardInfo"),
            lobbyManage: Jj.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var UU, jU, eU, nU;
            const FU = yj();
            return {
              holdingGun: !1 !== (null === FU || void 0 === FU ? void 0 : FU.localPlayerAlive()) && "Gun" === (null === FU || void 0 === FU || null === (UU = FU.items.held()) || void 0 === UU || null === (jU = UU.typeObj) || void 0 === jU ? void 0 : jU.type),
              customButtons: null !== (eU = Jj.e.get("customButtons")) && void 0 !== eU ? eU : null,
              touchscreenActionButton: null !== (nU = Jj.e.get("touchscreenActionButton")) && void 0 !== nU ? nU : null
            }
          },
          pressTouchButton: UU => {
            UU ? Gj(rj) : hj(rj)
          }
        }
      },
      kj = () => {
        const UU = lj(mj()),
          jU = (() => {
            let UU = null,
              jU = !1,
              eU = !1;
            return TU.b.register({
              name: "wheel",
              isActive: () => null !== XU(),
              peek: () => {
                const UU = XU();
                return UU && oU(UU) ? null : {
                  over: "gameplay",
                  stick: (0, wU.e)().swapSticks ? "right" : "left"
                }
              },
              onFrame: nU => {
                var FU;
                const OU = XU();
                if (!OU) return;
                if (null !== (0, tU.e)([...LU, ...null !== (FU = OU.keptOpenBy) && void 0 !== FU ? FU : []])) return void OU.close();
                const qU = OU.openButton(),
                  uU = lU(nU.frame, (0, wU.e)().swapSticks),
                  AU = oU(OU) ? uU.move : uU.look;
                UU !== OU ? (UU = OU, jU = !EU(nU, qU) || Math.hypot(AU.x, AU.y) >= pU.E, eU = !1) : eU && (eU = !1, EU(nU, qU) && (jU = !1)), OU.aim(AU);
                const JU = (0, KU.g)("menuConfirm"),
                  WU = (0, KU.g)("menuBack");
                return nU.wasPressed(WU) ? (TU.b.consumeButton(WU), void OU.close()) : nU.wasPressed(JU) || nU.wasPressed(qU) ? (TU.b.consumeButton(JU), TU.b.consumeButton(qU), void OU.commit(!1)) : void(jU && EU(nU, qU) && (jU = !1, OU.commit(!0)))
              },
              onDeactivate: () => {
                eU = null !== UU && XU() === UU, eU || (UU = null, jU = !1)
              }
            })
          })(),
          eU = null;
        return () => {
          UU(), jU(), null === eU || void 0 === eU || eU()
        }
      }
  },
  44201: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      c: () => OU,
      f: () => FU
    });
    let nU = null;

    function FU(UU) {
      nU = UU
    }

    function OU(UU) {
      nU === UU && (nU = null)
    }

    function pU() {
      var UU;
      null === (UU = nU) || void 0 === UU || UU()
    }
  },
  44141: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => SU,
      F: () => IU,
      J: () => XU,
      L: () => cU,
      P: () => LU,
      S: () => EU,
      T: () => HU,
      V: () => DU,
      W: () => aU,
      _: () => NU,
      ab: () => ZU,
      b: () => FU,
      d: () => YU,
      db: () => JU,
      g: () => rU,
      hb: () => hU,
      ib: () => fU,
      k: () => BU,
      lb: () => zU,
      n: () => lU,
      ob: () => tU,
      pb: () => RU,
      r: () => WU,
      v: () => oU,
      y: () => GU
    });
    var nU = eU(3965);
    const FU = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      CreatorPurchaseAnswer: 99,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function OU(UU, jU) {
      return !ArrayBuffer.isView(UU) || UU instanceof DataView ? Array.isArray(UU) ? UU.map((UU => jU(UU))) : UU : Array.from(UU, (UU => jU(UU)))
    }

    function pU(UU) {
      if ("string" !== typeof UU) return UU;
      for (let jU = 0; jU < UU.length; jU++) {
        const eU = UU.charCodeAt(jU);
        if (eU >= 55296 && eU <= 57343) return TU.decode(KU.encode(UU))
      }
      return UU
    }
    const KU = new TextEncoder,
      TU = new TextDecoder;

    function wU(UU) {
      return UU
    }
    let qU;

    function uU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [pU(UU.policy), pU(UU.XK)]
    }

    function AU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [OU(UU.Be, wU), OU(UU.Xp, wU)]
    }

    function lU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.DK), pU(jU.RK)];
      var jU
    }

    function JU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [jU.id, jU.accepted];
      var jU
    }

    function WU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [jU.Zn, pU(jU.rn), jU.Yn, pU(jU.Vn), jU.Cn, jU.mn, jU.Eq, pU(jU.Bq), pU(jU.Zq)];
      var jU
    }

    function aU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [OU(jU.gq, wU), jU.Qq];
      var jU
    }

    function zU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [OU(jU.tp, (UU => pU(UU))), pU(jU.Hp), jU.Dp];
      var jU
    }

    function fU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [OU(jU.wK, wU), pU(jU.qK), pU(jU.uK), jU.AK];
      var jU
    }

    function tU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.Zj), pU(jU.rj)];
      var jU
    }

    function HU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.Ew)];
      var jU
    }

    function DU(UU) {
      return pU(UU)
    }

    function RU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.Uq), pU(jU.jq), pU(jU.policy), pU(jU.XK), OU(jU.eq, (UU => pU(UU)))];
      var jU
    }

    function LU(UU) {
      return uU(UU)
    }

    function SU(UU) {
      return uU(UU)
    }

    function cU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.zq)];
      var jU
    }

    function NU(UU) {
      return UU
    }

    function XU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.Ip), pU(jU.Gp)];
      var jU
    }

    function oU(UU) {
      return pU(UU)
    }

    function EU(UU) {
      return AU(UU)
    }

    function BU(UU) {
      return AU(UU)
    }

    function ZU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.mw)];
      var jU
    }

    function rU(UU) {
      return (qU ??= (0, nU.e)().map((UU => UU.name)), qU).map((jU => {
        return "string" === typeof(eU = UU[jU]) ? pU(eU) : OU(eU, wU);
        var eU
      }))
    }

    function YU(UU) {
      return pU(UU)
    }

    function IU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.tq), pU(jU.Hq)];
      var jU
    }

    function GU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [pU(jU.mp), jU.accepted, jU.kp];
      var jU
    }

    function hU(UU) {
      return null === (jU = UU) || "object" !== typeof jU ? jU : [jU.gp, jU.Qp, jU.Cp];
      var jU
    }
  },
  42736: (UU, jU, eU) => {
    function nU(UU) {
      return UU.includes("Leaf Bed")
    }

    function FU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !nU(UU)
    }

    function OU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return nU(UU) || FU(UU) || OU(UU)
    }
    eU.d(jU, {
      c: () => pU,
      g: () => nU,
      i: () => OU,
      l: () => FU
    })
  },
  42733: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(42736),
      FU = eU(9945);
    let OU = null;

    function pU() {
      if (null !== OU) return OU;
      const UU = [],
        jU = [],
        eU = [],
        pU = [];
      for (const OU of Object.keys(FU.p))(0, nU.g)(OU) ? UU.push(OU) : (0, nU.l)(OU) && jU.push(OU), (0, nU.i)(OU) && eU.push(OU), (OU.includes(" Bed Head") || OU.includes(" Strongbed Head")) && pU.push(OU);
      return OU = {
        leafBeds: UU,
        woolBeds: jU,
        strongBeds: eU,
        beds: [...UU, ...jU, ...eU],
        bedHeads: pU
      }, OU
    }
    const KU = {
      get leafBeds() {
        return pU().leafBeds
      },
      get woolBeds() {
        return pU().woolBeds
      },
      get strongBeds() {
        return pU().strongBeds
      },
      get beds() {
        return pU().beds
      },
      get bedHeads() {
        return pU().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9768: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      f: () => FU,
      h: () => TU,
      i: () => OU,
      m: () => wU,
      q: () => nU,
      u: () => KU
    });
    let nU = function(UU) {
        return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
      }({}),
      FU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
      }({}),
      OU = function(UU) {
        return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
      }({}),
      pU = function(UU) {
        return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", UU[UU.LIGHT_BLUE = 9] = "LIGHT_BLUE", UU[UU.GREEN = 10] = "GREEN", UU[UU.GRAY = 11] = "GRAY", UU[UU.CYAN = 12] = "CYAN", UU[UU.BROWN = 13] = "BROWN", UU[UU.BLUE = 14] = "BLUE", UU[UU.BLACK = 15] = "BLACK", UU
      }({}),
      KU = function(UU) {
        return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
      }({}),
      TU = function(UU) {
        return UU[UU.KART = 0] = "KART", UU[UU.OFF_ROADER = 1] = "OFF_ROADER", UU[UU.CAR = 2] = "CAR", UU[UU.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", UU[UU.ARMORED_CAR = 4] = "ARMORED_CAR", UU[UU.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", UU[UU.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", UU[UU.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", UU
      }({});
    nU.DEFAULT, nU.BOAT, FU.SPEED, nU.GLIDER, OU.DIAMOND, nU.BALLOON, pU.BLACK, nU.SLEEPING, KU.ROTATION_4, nU.RIDING_MOB, nU.CAR, TU.MOONSTONE_MINING_DRILL, nU.HOVERCRAFT;
    let wU = function(UU) {
      return UU[UU.NORMAL = 0] = "NORMAL", UU[UU.GLIDING = 1] = "GLIDING", UU[UU.FLOATING = 2] = "FLOATING", UU
    }({})
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);