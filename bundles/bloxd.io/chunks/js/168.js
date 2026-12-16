export const id = 168;
export const ids = [168];
export const modules = {
  42740: (II, JI, iI) => {
    iI.d(JI, {
      d: () => ZI,
      h: () => hI
    });
    var pI = iI(4076),
      rI = iI(2002),
      mI = iI(66),
      EI = iI(9606),
      gI = iI(4037),
      wI = iI(1680),
      MI = iI(2679),
      uI = iI(2640),
      xI = iI(2008),
      kI = iI(1566),
      eI = iI(42747),
      PI = iI(1427),
      DI = iI.n(PI),
      LI = iI(1821),
      XI = iI(1908),
      HI = iI(1653),
      qI = iI(1453);
    const hI = "SleepingOverlay";

    function ZI() {
      const {
        t: II
      } = (0, kI.D)(), [JI, iI] = (0, mI.useState)(!1), [PI, ZI] = (0, mI.useState)(null), [yI, cI] = (0, mI.useState)(1), [nI, CI] = (0, mI.useState)(!1), [FI, NI] = (0, mI.useState)(!1), AI = (0, mI.useRef)(0), VI = (0, mI.useRef)(!1), bI = (0, mI.useRef)(!1), WI = (0, mI.useRef)(), GI = (0, mI.useRef)(null);

      function jI() {
        const II = null !== PI && void 0 !== PI ? PI : "Rested Speed";
        MI.gameBridge.send("wakeUp", FI ? II : null), GI.current = null, iI(!1), ZI(null), cI(1), CI(!1), NI(!1)
      }

      function oI() {
        return !nI && (jI(), !0)
      }
      return (0, rI.d)("PlayerPhysicsTypeUpdate", (II => {
        II !== GI.current && (GI.current = II, II === EI.o.SLEEPING ? (bI.current || (AI.current = MI.gameBridge.lookup("cameraZoom", null), bI.current = !0), VI.current = !0, MI.gameBridge.send("setCameraZoom", 3), iI(!0), cI(function() {
          for (const II of MI.gameBridge.lookup("blocksStandingOn", null)) {
            if (eI.b.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
            if (eI.b.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
            if (eI.b.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
          }
          return 1
        }())) : (bI.current = !1, iI(!1), ZI(null), cI(1)))
      })), (0, mI.useEffect)((() => () => {
        (0, wI.r)(hI)
      }), []), (0, mI.useEffect)((() => {
        JI ? (0, wI.u)(hI) : ((0, wI.r)(hI), VI.current && (MI.gameBridge.send("setCameraZoom", AI.current), VI.current = !1))
      }), [JI]), (0, HI.m)("overlay", WI, oI, JI), (0, qI.jsx)(pI.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: JI,
        timeout: 300,
        nodeRef: WI,
        unmountOnExit: !0,
        children: (0, qI.jsx)("div", {
          ref: WI,
          onClick: II => {
            oI() && II.stopPropagation()
          },
          children: (0, qI.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, qI.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: gI.i.map((JI => (0, qI.jsxs)(KI, {
                restedEffect: JI,
                ru: PI,
                setChosenRestedEffect: ZI,
                children: [(0, qI.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, qI.jsx)(uI.c, {
                    text: [{
                      icon: JI
                    }]
                  }), gI.g[JI].shortName]
                }), (0, qI.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: II(gI.g[JI].description, {
                    time: gI.g[JI].effectLevelDurations[yI] / 6e4
                  })
                })]
              }, JI)))
            }), (0, qI.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, qI.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, qI.jsxs)(xI.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: II => {
                  FI ? jI() : (CI(!0), (0, LI.cb)((() => {
                    CI(!1), NI(!0)
                  }), !0)), II.stopPropagation()
                },
                loading: nI,
                children: [!FI && (0, qI.jsxs)(qI.Fragment, {
                  children: [(0, qI.jsx)(XI.d, {
                    name: "film"
                  }), " ", II("classicGame:watchAdToGetRestedPerk")]
                }), FI && II("classicGame:wakeUp")]
              }), (0, qI.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, qI.jsx)("div", {
                  className: DI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === yI
                  }),
                  children: (0, qI.jsx)(uI.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, qI.jsx)("div", {
                  className: DI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === yI
                  }),
                  children: (0, qI.jsx)(uI.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, qI.jsx)("div", {
                  className: DI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === yI
                  }),
                  children: (0, qI.jsx)(uI.c, {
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
    const KI = (0, mI.memo)((function(II) {
      let {
        children: JI,
        restedEffect: iI,
        ru: pI,
        setChosenRestedEffect: rI
      } = II;
      return iI === pI ? (0, qI.jsx)(xI.p, {
        onClick: II => {
          II.stopPropagation()
        },
        children: JI
      }) : (0, qI.jsx)(xI.k, {
        onClick: II => {
          rI(iI), II.stopPropagation()
        },
        children: JI
      })
    }))
  },
  44178: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      startWasmPadGameplay: () => YJ
    });
    var pI = iI(12463);
    var rI = iI(19),
      mI = iI(12358),
      EI = iI(12363),
      gI = iI(11721),
      wI = iI(11746),
      MI = iI(11730),
      uI = iI(11696);
    class xI {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(II, JI, iI) {
        const pI = (0, uI.h)(II, JI.lookDeadzone);
        if (Math.hypot(pI.x, pI.y) < .9 || Math.abs(pI.x) < Math.abs(pI.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = iI);
        const rI = (mI = JI.lookSensitivityX, Math.min(1, 100 / mI));
        var mI;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (iI - this.fullTiltSinceMs - 250 * rI) / (200 * rI)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const kI = (II, JI, iI, pI, rI) => {
        let mI = 1;
        return "boost" === iI.lookCurve ? mI = II.update(JI, iI, rI) : II.reset(),
          function(II, JI) {
            let {
              yawBoost: iI = 1,
              aiming: pI = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const rI = (0, uI.f)((0, uI.h)(II, JI.lookDeadzone), JI.lookCurve),
              mI = 220 * Math.PI / 180,
              EI = pI ? JI.aimLookSensitivity / 100 : 1,
              gI = JI.lookSensitivityX / 100 * EI,
              wI = JI.lookSensitivityY / 100 * EI;
            return {
              yawRadPerSec: rI.x * mI * gI * iI * (JI.invertLookX ? -1 : 1),
              pitchRadPerSec: rI.y * mI * .7 * wI * (JI.invertLookY ? -1 : 1)
            }
          }(JI, iI, {
            yawBoost: mI,
            aiming: pI
          })
      },
      eI = (II, JI) => JI ? {
        move: II.rightStick,
        look: II.leftStick
      } : {
        move: II.leftStick,
        look: II.rightStick
      };
    var PI = iI(1680),
      DI = iI(6684),
      LI = iI(42740),
      XI = iI(2394),
      HI = iI(1562),
      qI = iI(11755),
      hI = iI(12262),
      ZI = iI(12385);
    const KI = {
        emoteWheel: mI.g,
        quickChatWheel: hI.e,
        actionWheel: ZI.r
      },
      yI = Object.keys(KI),
      cI = "dead",
      nI = II => (0, PI.p)().includes(II),
      CI = [{
        isOpen: mI.i,
        openButton: () => (0, gI.j)("emoteWheel"),
        aim: II => {
          rI.p.Mx("emoteWheelPadAim", II)
        },
        commit: II => {
          rI.p.Mx("requestEmoteWheelPadCommit", II)
        },
        close: () => {
          rI.p.Mx("requestEmoteWheelClose")
        }
      }, {
        isOpen: hI.e,
        openButton: () => (0, gI.j)("chat"),
        aim: II => {
          rI.p.Mx(hI.h, II)
        },
        commit: II => {
          rI.p.Mx(hI.n, II)
        },
        close: () => {
          rI.p.Mx(hI.k)
        },
        keptOpenBy: [cI]
      }, {
        isOpen: ZI.r,
        openButton: () => (0, gI.j)("actionButton"),
        aim: II => {
          rI.p.Mx(ZI.c, II)
        },
        commit: II => {
          rI.p.Mx(ZI.h, II)
        },
        close: () => {
          rI.p.Mx(ZI.g)
        }
      }],
      FI = () => {
        var II;
        return null !== (II = CI.find((II => II.isOpen()))) && void 0 !== II ? II : null
      },
      NI = II => (0, gI.K)(II.openButton()),
      AI = (II, JI) => !(0, uI.C)(II.frame.values, JI);
    var VI = iI(12),
      bI = iI(2228),
      WI = iI(6703),
      GI = iI(12247),
      jI = iI(11750),
      oI = iI(1928),
      fI = iI(2350),
      sI = iI(12199),
      tI = iI(12378),
      SI = iI(2679),
      TI = iI(12305),
      dI = iI(12296),
      aI = iI(12255);
    class OI {
      constructor() {
        this.lostAtMs = null
      }
      update(II, JI) {
        return II ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= JI, JI - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class YI {
      constructor(II, JI) {
        this.press = II, this.release = JI, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(II, JI, iI, pI) {
        if (II && null === this.downAtMs) return this.downAtMs = iI, this.latched = pI, void(this.token = this.press(pI));
        null !== this.downAtMs && (this.latched ? II && this.end() : !JI && iI - this.downAtMs >= 40 && this.end())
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
        const II = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(II)
      }
    }
    const RI = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      QI = II => {
        let JI = null;
        const iI = new aI.b,
          pI = () => {
            JI && (((II, JI, iI) => {
              switch (iI.kind) {
                case "reload":
                  return void JI.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void JI.specialActionUp(iI.action);
                case "customButton":
                  return void SI.gameBridge.send("pressCustomButton", {
                    id: iI.id,
                    down: !1
                  });
                case "touchButton":
                  II.pressTouchButton(!1)
              }
            })(II, JI.bodies, JI.action), JI = null)
          },
          mI = (iI, rI, mI, EI) => {
            pI(), JI = {
              action: rI,
              bodies: iI,
              heldBy: mI,
              atMs: EI
            }, ((II, JI, iI) => {
              switch (iI.kind) {
                case "reload":
                  return JI.reloadGun(), void JI.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void JI.specialActionDown(iI.action);
                case "customButton":
                  return void SI.gameBridge.send("pressCustomButton", {
                    id: iI.id,
                    down: !0
                  });
                case "touchButton":
                  II.pressTouchButton(!0)
              }
            })(II, iI, rI)
          };
        return {
          update: (EI, MI, xI, kI) => {
            var eI;
            const PI = (0, TI.j)(II.contextActionInputs()),
              DI = null !== (eI = PI[0]) && void 0 !== eI ? eI : RI;
            (0, dI.d)((0, TI.e)(DI) ? DI : null);
            const LI = (0, TI.c)(PI);
            (0, dI.g)(LI);
            const XI = (0, gI.j)("actionButton");
            if (LI) {
              const II = iI.update(MI.wasPressed(XI), MI.isHeld(XI), xI, kI);
              "tap" === II ? mI(EI, DI, [XI], xI) : "hold" === II && (wI.b.consumeButton(XI), rI.p.Mx(ZI.l, PI))
            } else iI.release(), MI.wasPressed(XI) && mI(EI, DI, [XI], xI);
            JI && xI - JI.atMs >= 40 && !JI.heldBy.some((II => (0, uI.C)(MI.frame.values, II))) && pI()
          },
          pressPicked: (II, JI) => {
            mI(II, JI, [(0, gI.j)("menuConfirm"), (0, gI.j)("actionButton")], performance.now())
          },
          release: () => {
            iI.release(), pI(), (0, dI.d)(null), (0, dI.g)(!1)
          }
        }
      };
    var UI = iI(11694);
    var lI = iI(12316),
      vI = iI(453),
      zI = iI(4411),
      BI = iI(11739),
      IJ = iI(12454);
    class JJ {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(II, JI) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = JI, this.graceEndsMs = JI + 500);
        const iI = JI < this.graceEndsMs;
        return iI && (II.sneakPressed || II.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, JI + 300))), II.sneakHeld ? iI && II.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: II.sneakHeld && !this.ignoringHeld,
          sneakPressed: II.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: II.sneakTogglePressed && !iI
        }
      }
    }
    var iJ = iI(12436),
      pJ = iI(12325),
      rJ = iI(12331),
      mJ = iI(12335);
    class EJ {
      constructor(II) {
        this.bodies = II, this.gesture = new aI.b, this.zoomBodies = null
      }
      update(II, JI, iI, pI, rI) {
        if (!rI) return this.release(), II.wasPressed(JI);
        if (null !== this.zoomBodies) return II.isHeld(JI) || this.endZoom(), !1;
        const mI = this.gesture.update(II.wasPressed(JI), II.isHeld(JI), iI, pI);
        return "hold" === mI && II.isHeld(JI) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === mI
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var II;
        null === (II = this.zoomBodies) || void 0 === II || II.zoom(!1), this.zoomBodies = null
      }
    }
    var gJ = iI(12208),
      wJ = iI(12275);
    const MJ = () => gJ.d[(0, MI.i)().tapHoldTime].wheelMs,
      uJ = () => ((0, GI.d)(), (0, wJ.c)("controllerMenuKey")),
      xJ = (II, JI, iI) => new YI((iI => {
        const pI = II.bodies();
        return {
          bodies: pI,
          press: JI(pI, iI)
        }
      }), (II => {
        let {
          bodies: JI,
          press: pI
        } = II;
        iI(JI, pI)
      })),
      kJ = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      eJ = II => {
        const JI = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let iI = kJ;
        const mI = new JJ,
          EI = rI.p.subscribe("appManagerUpdated|activeInputDevice", (JI => {
            II.deviceChanged(JI)
          }));
        let xI = null,
          kI = 0;
        const PI = () => {
          xI = null, (0, pJ.h)(null)
        };
        let CI = !1;
        const FI = new OI,
          NI = II.look,
          AI = new aI.b,
          GI = new aI.b,
          SI = QI(II),
          TI = rI.p.subscribe(ZI.n, (JI => {
            SI.pressPicked(II.bodies(), JI)
          })),
          dI = xJ(II, ((II, JI) => II.primaryFireDown(!JI)), ((II, JI) => {
            II.primaryFireUp(JI)
          })),
          YI = xJ(II, (II => II.altFireDown()), ((II, JI) => {
            II.altFireUp(JI)
          }));
        let RI = !1,
          wJ = -1 / 0,
          eJ = !1,
          PJ = !1;
        const DJ = (0, sI.d)(uI.T),
          LJ = (0, sI.d)(uI.T),
          XJ = new aI.b;
        let HJ = !1;
        const qJ = new EJ((() => II.bodies())),
          hJ = () => {
            DJ.reset(), LJ.reset(), XJ.release(), qJ.release(), (0, mJ.f)(!1), NI.release(), dI.cancel(), (0, rJ.f)(!1), YI.cancel(), SI.release(), AI.release(), GI.release(), PI()
          },
          ZJ = function() {
            let pI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            hJ(), eJ = !1, pI || (RI = !1, iI = kJ, Object.assign(JI, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), II.stopMoving())
          };
        let KJ = !1;
        const yJ = function(pI, EI, wI) {
            let xI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, oI.i)()) return void(KJ || (KJ = !0, RI = !1, II.stopMoving()));
            KJ = !1;
            const kI = (0, MI.i)(),
              eI = ((II, JI) => {
                const iI = (0, uI.h)(II, JI),
                  pI = Math.min(1, Math.hypot(iI.x, iI.y));
                return {
                  magnitude: pI,
                  speed: Math.min(1, pI / .8),
                  headingOffset: 0 === pI ? 0 : Math.atan2(iI.x, -iI.y),
                  x: iI.x,
                  y: iI.y
                }
              })(EI, kI.moveDeadzone),
              PI = (0, gI.j)("sprint");
            iI = ((II, JI) => {
              let {
                sprintPressed: iI,
                magnitude: pI,
                autoSprint: rI,
                nowMs: mI
              } = JI;
              const EI = iI ? mI : II.latchedAtMs,
                gI = (II => {
                  let {
                    running: JI,
                    magnitude: iI,
                    sprintPressed: pI,
                    autoSprint: rI
                  } = II;
                  return !(iI < .5) && (!!pI || !!(rI && iI >= .9) || JI)
                })({
                  running: II.running,
                  magnitude: pI,
                  sprintPressed: mI - EI <= 1e3,
                  autoSprint: rI
                });
              return {
                running: gI,
                latchedAtMs: gI ? -1 / 0 : EI
              }
            })(iI, {
              sprintPressed: pI.wasPressed(PI),
              magnitude: eI.magnitude,
              autoSprint: kI.autoSprint,
              nowMs: wI
            }), JI.running = iI.running, JI.sprintHeld = pI.isHeld(PI), JI.x = eI.x, JI.y = eI.y, JI.magnitude = eI.speed, JI.headingOffset = eI.headingOffset, eI.magnitude > 0 && (!RI || wI - wJ >= 1e3) && (wJ = wI, rI.p.Mx("stickMoved")), RI = eI.magnitude > 0;
            const DI = (0, gI.j)("jump");
            if (JI.jumpHeld = pI.isHeld(DI), JI.jumpPressed = pI.wasPressed(DI), JI.jumpPressed && II.bodies().jumpDown(), xI) return void II.move(JI, null);
            const LI = (0, gI.j)("sneak"),
              XI = mI.filter({
                sneakHeld: pI.isHeld(LI),
                sneakPressed: pI.wasPressed(LI),
                sneakTogglePressed: qJ.update(pI, (0, gI.j)("sneakToggle"), wI, MJ(), II.zoomAllowed())
              }, wI);
            II.move(JI, {
              ...XI,
              mode: kI.sneakMode
            })
          },
          cJ = (II, JI) => {
            const iI = (0, gI.j)("chat");
            if ("off" === (0, MI.i)().quickChat) return void(II.wasPressed(iI) && (wI.b.consumeButton(iI), rI.p.Mx(lI.c)));
            const pI = AI.update(II.wasPressed(iI), II.isHeld(iI), JI, MJ());
            "tap" === pI || "hold" === pI && null === (0, fI.d)() ? rI.p.Mx(lI.c) : "hold" === pI && (wI.b.consumeButton(iI), rI.p.Mx(hI.o))
          },
          nJ = (JI, iI) => {
            ((II, JI) => {
              const iI = (0, tI.b)(),
                pI = (0, gI.j)("emoteWheel");
              if ("wheel" === (0, MI.i)().emoteButton) return II.wasPressed(pI) && (wI.b.consumeButton(pI), rI.p.Mx("requestEmoteWheelPadOpen", !0)), (0, tI.b)() !== iI;
              const mI = GI.update(II.wasPressed(pI), II.isHeld(pI), JI, MJ());
              return "tap" === mI ? rI.p.Mx("requestEmoteRepeatLast") : "hold" === mI && (wI.b.consumeButton(pI), rI.p.Mx("requestEmoteWheelPadOpen", !1)), (0, tI.b)() !== iI
            })(JI, iI) || cJ(JI, iI), JI.wasPressed((0, gI.j)("inventory")) && (wI.b.consumeButton((0, gI.j)("inventory")), (0, bI.O)(uJ(), "inventory", II.hasFullInventory())), JI.wasPressed((0, gI.j)("pause")) && (wI.b.consumeButton((0, gI.j)("pause")), (0, WI.g)(uJ())), JI.wasPressed((0, gI.j)("leaderboard")) && !(0, DI.g)() && (wI.b.consumeButton((0, gI.j)("leaderboard")), ((II, JI) => {
              if ("shop" === (0, BI.d)()) return rI.p.Mx(IJ.l), void(0, bI.S)(II, vI.r.SHOP, !0);
              (0, bI.T)(II, JI, (0, zI.t)())
            })(uJ(), II.hasLobbyTab()))
          },
          CJ = (JI, iI) => {
            const pI = II.bodies();
            ((JI, iI) => {
              const pI = (0, gI.j)("attack"),
                rI = JI.wasPressed(pI);
              rI && !dI.isLatched() && (CI = II.targetsBlock()), dI.update(rI, JI.isHeld(pI), iI, "toggle" === (0, MI.i)().attackMode), dI.isLatched() && CI ? FI.update(II.targetsBlock(), iI) && dI.unlatch() : FI.reset(), (0, rJ.f)(dI.isLatched())
            })(JI, iI), YI.update(JI.wasPressed((0, gI.j)("use")), JI.isHeld((0, gI.j)("use")), iI, !1), DJ.update(JI.isHeld((0, gI.j)("hotbarPrevious")), iI) && II.scrollHotbar(-1), LJ.update(JI.isHeld((0, gI.j)("hotbarNext")), iI) && II.scrollHotbar(1), ((JI, iI, pI) => {
              const rI = (0, gI.j)("perspective"),
                mI = (0, gI.j)("pickBlock"),
                EI = II.pickBlockAllowed();
              (0, mJ.f)(EI && !HJ && II.targetsBlock());
              const wI = () => {
                iI.pickBlock() && (HJ = !0, (0, mJ.f)(!1))
              };
              if (!EI || mI !== rI) return XJ.release(), JI.wasPressed(rI) && iI.swapCameraZoom(), void(EI && JI.wasPressed(mI) && wI());
              const MI = XJ.update(JI.wasPressed(mI), JI.isHeld(mI), pI, MJ());
              "tap" === MI ? wI() : "hold" === MI && iI.swapCameraZoom()
            })(JI, pI, iI), ((JI, iI, pI) => {
              const rI = (0, gI.j)("drop");
              if (JI.wasPressed(rI)) {
                iI.dropItem(!1);
                const II = (0, MI.i)();
                "off" !== II.buttonRepeat && (xI = pI, kI = gJ.d[II.tapHoldTime].dropStackMs, (0, pJ.h)(kI))
              }
              null !== xI && (!JI.isHeld(rI) || II.selectedSlotEmpty() ? PI() : pI - xI >= kI && (PI(), iI.dropItem(!0)))
            })(JI, pI, iI), SI.update(pI, JI, iI, MJ()), nJ(JI, iI)
          },
          FJ = wI.b.register({
            name: "gameplay",
            isActive: () => {
              const JI = RI && "keyboardMouse" === VI.d.get("activeInputDevice") && !(0, jI.K)(),
                iI = (0, jI.n)() ? [cI] : [];
              return ((0, jI.n)() || JI) && (0, qI.h)(iI) && II.hasPlayer()
            },
            onFrame: II => {
              const JI = performance.now(),
                iI = (0, MI.i)(),
                rI = ((II, JI) => JI ? {
                  ...II,
                  isHeld: iI => iI !== JI && II.isHeld(iI),
                  wasPressed: iI => iI !== JI && II.wasPressed(iI),
                  wasReleased: iI => iI !== JI && II.wasReleased(iI),
                  value: iI => iI === JI ? 0 : II.value(iI)
                } : II)(II, ((II, JI, iI) => iI && II.gyroAiming && "button" === II.gyroActivation && II.gyroButton !== JI ? II.gyroButton : null)(iI, (0, gI.j)("pause"), (0, pI.e)().isSupported())),
                EI = eI(rI, iI.swapSticks);
              return (0, jI.n)() ? (eJ = !1, (0, qI.h)() ? (PJ = !1, NI.update(EI.look, iI, rI.isHeld((0, gI.j)("use"))), yJ(rI, EI.move, JI), void CJ(rI, JI)) : (PJ || (PJ = !0, mI.lostToPadScreen(), ZJ()), void cJ(rI, JI))) : (eJ || (hJ(), eJ = !0), void yJ(rI, EI.move, JI))
            },
            onDeactivate: II => {
              (0, jI.n)() && mI.lostToPadScreen(), ZJ(II)
            },
            onPeekFrame: JI => {
              (0, jI.n)() && (0, qI.h)(yI) && II.hasPlayer() ? yJ(JI, eI(JI, (0, MI.i)().swapSticks).move, performance.now(), !0) : ZJ()
            }
          }),
          NJ = (II => {
            const JI = [(0, qI.o)(cI, (() => II.hasPlayer() && II.isPlayerDead())), (0, qI.o)("sleeping", (() => nI(LI.h))), (0, qI.o)("turnstile", (() => nI(HI.h))), (0, qI.o)("videoAd", XI.d), (0, qI.o)("replay", (() => (0, DI.g)() || II.isReplayMode())), (0, qI.o)("freeCamera", (() => II.isFreeCameraOn())), ...Object.entries(KI).map((II => {
              let [JI, iI] = II;
              return (0, qI.o)(JI, iI)
            }))];
            return () => {
              for (const II of JI) II()
            }
          })(II),
          AJ = (() => {
            const II = rI.p.subscribe(UI.d, (II => {
              !II && (0, jI.n)() && "inGame" === VI.d.get("gameState") && rI.p.Mx("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              rI.p.unsubscribe(II)
            }
          })();
        return () => {
          ZJ(), II.uninstall(), (0, iJ.g)(!1), (0, mJ.f)(!1), rI.p.unsubscribe(EI), rI.p.unsubscribe(TI), FJ(), NJ(), AJ(), NI.uninstall()
        }
      };
    var PJ = iI(2706),
      DJ = iI(44180),
      LJ = iI(7864),
      XJ = iI(7844),
      HJ = iI(44186),
      qJ = iI(41948),
      hJ = iI(7873),
      ZJ = iI(44261),
      KJ = iI(4349),
      yJ = iI(12250);
    const cJ = II => {
        const JI = hJ.e.indexOf(II);
        if (JI < 0) throw new Error(`No core action "${II}"`);
        return JI
      },
      nJ = cJ("primary-fire"),
      CJ = cJ("alt-fire"),
      FJ = cJ("mid-fire"),
      NJ = cJ("jump"),
      AJ = cJ("ReloadGun"),
      VJ = cJ("SwapCameraZoom"),
      bJ = cJ("Zoom"),
      WJ = cJ("TouchAction1"),
      GJ = {
        SpecialAction1: cJ("SpecialAction1"),
        SpecialAction2: cJ("SpecialAction2")
      },
      jJ = (II, JI) => {
        (0, KJ.t)(LJ.L.PadAction, II, 0, 0, (0, KJ.r)(JI, performance.now()))
      },
      oJ = II => {
        jJ(II, DJ.ld.Down)
      },
      fJ = II => {
        jJ(II, 0)
      },
      sJ = II => {
        oJ(II), fJ(II)
      },
      tJ = () => {
        const II = (0, qJ.i)();
        return null !== II && void 0 !== II && II.isCoreRunning ? II : null
      },
      SJ = II => DJ.v.playerFlags(II.api.apiView, 0),
      TJ = II => null !== II && DJ.v.targetBlockId(II.api.apiView, 0) !== DJ.Sc,
      dJ = () => {
        const II = (0, pI.e)(),
          JI = new xI;
        let iI = !1;
        const rI = (II, JI) => {
            (0, KJ.t)(LJ.L.PadLook, DJ.vd.Rate, II, JI, 0)
          },
          mI = () => {
            iI = !1, JI.reset(), rI(0, 0)
          };
        return {
          update: (pI, mI, EI) => {
            iI || (II.discardPending(), iI = !0);
            const gI = kI(JI, pI, mI, EI, performance.now());
            rI(gI.yawRadPerSec, gI.pitchRadPerSec);
            const wI = II.drainLookDelta();
            0 === wI.DW && 0 === wI.FW || (0, KJ.t)(LJ.L.PadLook, DJ.vd.Gyro, wI.DW, wI.FW, 0)
          },
          release: mI,
          uninstall: mI
        }
      },
      aJ = () => {
        const II = tJ();
        return null !== II && 0 !== (SJ(II) & DJ.Ad.PadSneakToggled)
      },
      OJ = () => {
        const II = (II => {
          const JI = II => function() {
            return (0, ZJ.c)(), II(...arguments)
          };
          return {
            primaryFireDown: JI((II => (jJ(nJ, DJ.ld.Down | (II ? DJ.ld.Repeat : 0)), 0))),
            primaryFireUp: JI((() => {
              fJ(nJ)
            })),
            altFireDown: JI((() => (oJ(CJ), 0))),
            altFireUp: JI((() => {
              fJ(CJ)
            })),
            jumpDown: JI((() => {
              sJ(NJ)
            })),
            specialActionDown: JI((II => {
              oJ(GJ[II])
            })),
            specialActionUp: JI((II => {
              fJ(GJ[II])
            })),
            reloadGun: JI((() => {
              sJ(AJ)
            })),
            dropItem: JI((II => {
              jJ(DJ.pd.Drop, DJ.ld.Down | (II ? DJ.ld.Stack : 0))
            })),
            swapCameraZoom: JI((() => {
              sJ(VJ)
            })),
            zoom: JI((II => {
              II ? oJ(bJ) : fJ(bJ)
            })),
            pickBlock: JI((() => (sJ(FJ), TJ(II()))))
          }
        })(tJ);
        let JI = !1,
          iI = null;
        const pI = () => {
          var II;
          null === (II = iI) || void 0 === II || II(), iI = null
        };
        return {
          bodies: () => II,
          look: dJ(),
          move: (II, iI) => {
            var rI;
            pI();
            const {
              bits: mI,
              flips: EI
            } = (II => {
              if (null === II) return {
                bits: DJ.td.Peek,
                flips: 0
              };
              const JI = II.sneakHeld ? DJ.td.SneakHeld : 0;
              return "hold" === II.mode ? {
                bits: JI | DJ.td.SneakHoldMode,
                flips: II.sneakTogglePressed ? 1 : 0
              } : {
                bits: JI,
                flips: II.sneakPressed || II.sneakTogglePressed ? 1 : 0
              }
            })(iI);
            null !== (rI = tJ()) && void 0 !== rI && rI.padMove(II.x, II.y, II.magnitude, II.headingOffset, (II => DJ.td.Active | (II.jumpHeld ? DJ.td.JumpHeld : 0) | (II.jumpPressed ? DJ.td.JumpPressed : 0) | (II.running ? DJ.td.Running : 0) | (II.sprintHeld ? DJ.td.SprintHeld : 0))(II) | mI, EI) && (JI = !0), (0, iJ.g)(aJ())
          },
          stopMoving: () => {
            var II;
            JI && (JI = !(null !== (II = tJ()) && void 0 !== II && II.padMove(0, 0, 0, 0, 0, 0)), pI(), iI = (0, XJ.x)((() => {
              pI(), (0, iJ.g)(aJ())
            })))
          },
          uninstall: pI,
          deviceChanged: II => {
            var iI;
            "touch" === II ? ((0, iJ.g)(!1), null !== (iI = tJ()) && void 0 !== iI && iI.padMove(0, 0, 0, 0, DJ.td.EndToggle, 0) && (JI = !1)) : "gamepad" === II && (0, iJ.g)(aJ())
          },
          hasPlayer: () => null !== tJ(),
          isPlayerDead: () => {
            var II;
            return !1 === (null === (II = tJ()) || void 0 === II ? void 0 : II.localPlayerAlive())
          },
          isReplayMode: () => {
            const II = tJ();
            return null !== II && 0 !== (SJ(II) & DJ.Ad.Replay)
          },
          isFreeCameraOn: () => {
            const II = tJ();
            return null !== II && 0 !== (SJ(II) & DJ.Ad.FreeCam)
          },
          targetsBlock: () => TJ(tJ()),
          selectedSlotEmpty: () => {
            var II;
            return !(null !== (II = tJ()) && void 0 !== II && II.items.held())
          },
          pickBlockAllowed: () => !!PJ.d.get("creative") && !!PJ.d.get("canPickBlocks"),
          zoomAllowed: () => !!PJ.d.get("canUseZoomKey"),
          scrollHotbar: II => {
            jJ(DJ.pd.Hotbar, DJ.ld.Down | (II > 0 ? DJ.ld.Next : 0))
          },
          hasFullInventory: HJ.j,
          hasLobbyTab: () => (0, yJ.b)({
            lobbyLeaderboardInfo: PJ.d.get("lobbyLeaderboardInfo"),
            lobbyManage: PJ.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var II, JI, iI, pI;
            const rI = tJ();
            return {
              holdingGun: !1 !== (null === rI || void 0 === rI ? void 0 : rI.localPlayerAlive()) && "Gun" === (null === rI || void 0 === rI || null === (II = rI.items.held()) || void 0 === II || null === (JI = II.typeObj) || void 0 === JI ? void 0 : JI.type),
              customButtons: null !== (iI = PJ.d.get("customButtons")) && void 0 !== iI ? iI : null,
              touchscreenActionButton: null !== (pI = PJ.d.get("touchscreenActionButton")) && void 0 !== pI ? pI : null
            }
          },
          pressTouchButton: II => {
            II ? oJ(WJ) : fJ(WJ)
          }
        }
      },
      YJ = () => {
        const II = eJ(OJ()),
          JI = (() => {
            let II = null,
              JI = !1,
              iI = !1;
            return wI.b.register({
              name: "wheel",
              isActive: () => null !== FI(),
              peek: () => {
                const II = FI();
                return II && NI(II) ? null : {
                  over: "gameplay",
                  stick: (0, MI.i)().swapSticks ? "right" : "left"
                }
              },
              onFrame: pI => {
                var rI;
                const mI = FI();
                if (!mI) return;
                if (null !== (0, qI.d)([...yI, ...null !== (rI = mI.keptOpenBy) && void 0 !== rI ? rI : []])) return void mI.close();
                const uI = mI.openButton(),
                  xI = eI(pI.frame, (0, MI.i)().swapSticks),
                  kI = NI(mI) ? xI.move : xI.look;
                II !== mI ? (II = mI, JI = !AI(pI, uI) || Math.hypot(kI.x, kI.y) >= EI.C, iI = !1) : iI && (iI = !1, AI(pI, uI) && (JI = !1)), mI.aim(kI);
                const PI = (0, gI.j)("menuConfirm"),
                  DI = (0, gI.j)("menuBack");
                return pI.wasPressed(DI) ? (wI.b.consumeButton(DI), void mI.close()) : pI.wasPressed(PI) || pI.wasPressed(uI) ? (wI.b.consumeButton(PI), wI.b.consumeButton(uI), void mI.commit(!1)) : void(JI && AI(pI, uI) && (JI = !1, mI.commit(!0)))
              },
              onDeactivate: () => {
                iI = null !== II && FI() === II, iI || (II = null, JI = !1)
              }
            })
          })(),
          iI = null;
        return () => {
          II(), JI(), null === iI || void 0 === iI || iI()
        }
      }
  },
  44261: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      f: () => mI,
      i: () => rI
    });
    let pI = null;

    function rI(II) {
      pI = II
    }

    function mI(II) {
      pI === II && (pI = null)
    }

    function EI() {
      var II;
      null === (II = pI) || void 0 === II || II()
    }
  },
  44191: (II, JI, iI) => {
    iI.d(JI, {
      A: () => FI,
      E: () => nI,
      F: () => yI,
      J: () => AI,
      K: () => hI,
      N: () => ZI,
      O: () => LI,
      Q: () => CI,
      T: () => bI,
      U: () => PI,
      V: () => oI,
      Z: () => HI,
      ab: () => XI,
      c: () => rI,
      db: () => qI,
      g: () => GI,
      hb: () => KI,
      j: () => WI,
      n: () => VI,
      o: () => eI,
      p: () => DI,
      r: () => NI,
      u: () => cI,
      x: () => jI
    });
    var pI = iI(3996);
    const rI = {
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
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function mI(II, JI) {
      return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => JI(II))) : II : Array.from(II, (II => JI(II)))
    }

    function EI(II) {
      if ("string" !== typeof II) return II;
      for (let JI = 0; JI < II.length; JI++) {
        const iI = II.charCodeAt(JI);
        if (iI >= 55296 && iI <= 57343) return wI.decode(gI.encode(II))
      }
      return II
    }
    const gI = new TextEncoder,
      wI = new TextDecoder;

    function MI(II) {
      return II
    }
    let uI;

    function xI(II) {
      return null === II || "object" !== typeof II ? II : [EI(II.policy), EI(II.SE)]
    }

    function kI(II) {
      return null === II || "object" !== typeof II ? II : [mI(II.LI, MI), mI(II.mu, MI)]
    }

    function eI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.ME), EI(JI.uE)];
      var JI
    }

    function PI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [JI.id, JI.Rg];
      var JI
    }

    function DI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [JI.yp, EI(JI.cp), JI.np, EI(JI.Np), JI.Wp, JI.Gp, JI.Sg, EI(JI.Tg), EI(JI.dg)];
      var JI
    }

    function LI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [mI(JI.LE, MI), JI.XE];
      var JI
    }

    function XI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [mI(JI.EE, (II => EI(II))), EI(JI.gE), JI.wE];
      var JI
    }

    function HI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [mI(JI.WE, MI), EI(JI.GE), EI(JI.jE), JI.oE];
      var JI
    }

    function qI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.EI), EI(JI.gI)];
      var JI
    }

    function hI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.ag)];
      var JI
    }

    function ZI(II) {
      return EI(II)
    }

    function KI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.xu), EI(JI.ku), EI(JI.policy), EI(JI.SE), mI(JI.eu, (II => EI(II)))];
      var JI
    }

    function yI(II) {
      return xI(II)
    }

    function cI(II) {
      return xI(II)
    }

    function nI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.Qg)];
      var JI
    }

    function CI(II) {
      return II
    }

    function FI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.Hg), EI(JI.qg)];
      var JI
    }

    function NI(II) {
      return EI(II)
    }

    function AI(II) {
      return kI(II)
    }

    function VI(II) {
      return kI(II)
    }

    function bI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.ru)];
      var JI
    }

    function WI(II) {
      return (uI ??= (0, pI.h)().map((II => II.name)), uI).map((JI => {
        return "string" === typeof(iI = II[JI]) ? EI(iI) : mI(iI, MI);
        var iI
      }))
    }

    function GI(II) {
      return EI(II)
    }

    function jI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.KE), EI(JI.yE)];
      var JI
    }

    function oI(II) {
      return null === (JI = II) || "object" !== typeof JI ? JI : [JI.Cg, JI.Fg, JI.Ng];
      var JI
    }
  },
  42755: (II, JI, iI) => {
    function pI(II) {
      return II.includes("Leaf Bed")
    }

    function rI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !pI(II)
    }

    function mI(II) {
      return II.includes(" Strongbed")
    }

    function EI(II) {
      return pI(II) || rI(II) || mI(II)
    }
    iI.d(JI, {
      e: () => EI,
      g: () => pI,
      i: () => mI,
      k: () => rI
    })
  },
  42747: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(42755),
      rI = iI(12989);
    let mI = null;

    function EI() {
      if (null !== mI) return mI;
      const II = [],
        JI = [],
        iI = [],
        EI = [];
      for (const mI of Object.keys(rI.i))(0, pI.g)(mI) ? II.push(mI) : (0, pI.k)(mI) && JI.push(mI), (0, pI.i)(mI) && iI.push(mI), (mI.includes(" Bed Head") || mI.includes(" Strongbed Head")) && EI.push(mI);
      return mI = {
        leafBeds: II,
        woolBeds: JI,
        strongBeds: iI,
        beds: [...II, ...JI, ...iI],
        bedHeads: EI
      }, mI
    }
    const gI = {
      get leafBeds() {
        return EI().leafBeds
      },
      get woolBeds() {
        return EI().woolBeds
      },
      get strongBeds() {
        return EI().strongBeds
      },
      get beds() {
        return EI().beds
      },
      get bedHeads() {
        return EI().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9606: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      e: () => rI,
      f: () => wI,
      i: () => mI,
      k: () => MI,
      o: () => pI,
      s: () => gI
    });
    let pI = function(II) {
        return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
      }({}),
      rI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
      }({}),
      mI = function(II) {
        return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
      }({}),
      EI = function(II) {
        return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", II[II.LIGHT_BLUE = 9] = "LIGHT_BLUE", II[II.GREEN = 10] = "GREEN", II[II.GRAY = 11] = "GRAY", II[II.CYAN = 12] = "CYAN", II[II.BROWN = 13] = "BROWN", II[II.BLUE = 14] = "BLUE", II[II.BLACK = 15] = "BLACK", II
      }({}),
      gI = function(II) {
        return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
      }({}),
      wI = function(II) {
        return II[II.KART = 0] = "KART", II[II.OFF_ROADER = 1] = "OFF_ROADER", II[II.CAR = 2] = "CAR", II[II.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", II[II.ARMORED_CAR = 4] = "ARMORED_CAR", II[II.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", II[II.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", II[II.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", II
      }({});
    pI.DEFAULT, pI.BOAT, rI.SPEED, pI.GLIDER, mI.DIAMOND, pI.BALLOON, EI.BLACK, pI.SLEEPING, gI.ROTATION_4, pI.RIDING_MOB, pI.CAR, wI.MOONSTONE_MINING_DRILL, pI.HOVERCRAFT;
    let MI = function(II) {
      return II[II.NORMAL = 0] = "NORMAL", II[II.GLIDING = 1] = "GLIDING", II[II.FLOATING = 2] = "FLOATING", II
    }({})
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);