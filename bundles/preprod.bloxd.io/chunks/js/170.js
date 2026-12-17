export const id = 170;
export const ids = [170];
export const modules = {
  42363: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => ZO,
      g: () => CO
    });
    var TO = MO(3944),
      SO = MO(1926),
      HO = MO(63),
      IO = MO(9426),
      uO = MO(3913),
      kO = MO(1609),
      aO = MO(2601),
      QO = MO(2558),
      LO = MO(1940),
      gO = MO(1489),
      zO = MO(42365),
      EO = MO(1348),
      PO = MO.n(EO),
      xO = MO(1770),
      XO = MO(1844),
      pO = MO(1579),
      wO = MO(1386);
    const CO = "SleepingOverlay";

    function ZO() {
      const {
        t: OO
      } = (0, gO.E)(), [DO, MO] = (0, HO.useState)(!1), [EO, ZO] = (0, HO.useState)(null), [UO, sO] = (0, HO.useState)(1), [AO, RO] = (0, HO.useState)(!1), [jO, eO] = (0, HO.useState)(!1), yO = (0, HO.useRef)(0), iO = (0, HO.useRef)(!1), YO = (0, HO.useRef)(!1), WO = (0, HO.useRef)(), fO = (0, HO.useRef)(null);

      function NO() {
        const OO = null !== EO && void 0 !== EO ? EO : "Rested Speed";
        aO.gameBridge.send("wakeUp", jO ? OO : null), fO.current = null, MO(!1), ZO(null), sO(1), RO(!1), eO(!1)
      }

      function lO() {
        return !AO && (NO(), !0)
      }
      return (0, SO.f)("PlayerPhysicsTypeUpdate", (OO => {
        OO !== fO.current && (fO.current = OO, OO === IO.q.SLEEPING ? (YO.current || (yO.current = aO.gameBridge.lookup("cameraZoom", null), YO.current = !0), iO.current = !0, aO.gameBridge.send("setCameraZoom", 3), MO(!0), sO(function() {
          for (const OO of aO.gameBridge.lookup("blocksStandingOn", null)) {
            if (zO.c.leafBeds.includes(OO)) return console.log(`Found leaf bed: ${OO}`), 1;
            if (zO.c.woolBeds.includes(OO)) return console.log(`Found woold bed: ${OO}`), 2;
            if (zO.c.strongBeds.includes(OO)) return console.log(`Found strong bed ${OO}`), 3
          }
          return 1
        }())) : (YO.current = !1, MO(!1), ZO(null), sO(1)))
      })), (0, HO.useEffect)((() => () => {
        (0, kO.p)(CO)
      }), []), (0, HO.useEffect)((() => {
        DO ? (0, kO.s)(CO) : ((0, kO.p)(CO), iO.current && (aO.gameBridge.send("setCameraZoom", yO.current), iO.current = !1))
      }), [DO]), (0, pO.r)("overlay", WO, lO, DO), (0, wO.jsx)(TO.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: DO,
        timeout: 300,
        nodeRef: WO,
        unmountOnExit: !0,
        children: (0, wO.jsx)("div", {
          ref: WO,
          onClick: OO => {
            lO() && OO.stopPropagation()
          },
          children: (0, wO.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, wO.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: uO.h.map((DO => (0, wO.jsxs)(KO, {
                restedEffect: DO,
                ha: EO,
                setChosenRestedEffect: ZO,
                children: [(0, wO.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, wO.jsx)(QO.d, {
                    text: [{
                      icon: DO
                    }]
                  }), uO.g[DO].shortName]
                }), (0, wO.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: OO(uO.g[DO].description, {
                    time: uO.g[DO].effectLevelDurations[UO] / 6e4
                  })
                })]
              }, DO)))
            }), (0, wO.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, wO.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, wO.jsxs)(LO.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: OO => {
                  jO ? NO() : (RO(!0), (0, xO.ib)((() => {
                    RO(!1), eO(!0)
                  }), !0)), OO.stopPropagation()
                },
                loading: AO,
                children: [!jO && (0, wO.jsxs)(wO.Fragment, {
                  children: [(0, wO.jsx)(XO.b, {
                    name: "film"
                  }), " ", OO("classicGame:watchAdToGetRestedPerk")]
                }), jO && OO("classicGame:wakeUp")]
              }), (0, wO.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, wO.jsx)("div", {
                  className: PO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === UO
                  }),
                  children: (0, wO.jsx)(QO.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, wO.jsx)("div", {
                  className: PO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === UO
                  }),
                  children: (0, wO.jsx)(QO.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, wO.jsx)("div", {
                  className: PO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === UO
                  }),
                  children: (0, wO.jsx)(QO.d, {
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
    const KO = (0, HO.memo)((function(OO) {
      let {
        children: DO,
        restedEffect: MO,
        ha: TO,
        setChosenRestedEffect: SO
      } = OO;
      return MO === TO ? (0, wO.jsx)(LO.m, {
        onClick: OO => {
          OO.stopPropagation()
        },
        children: DO
      }) : (0, wO.jsx)(LO.i, {
        onClick: OO => {
          SO(MO), OO.stopPropagation()
        },
        children: DO
      })
    }))
  },
  43777: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      startWasmPadGameplay: () => FD
    });
    var TO = MO(12744);
    var SO = MO(18),
      HO = MO(12632),
      IO = MO(12642),
      uO = MO(11978),
      kO = MO(12010),
      aO = MO(11992),
      QO = MO(11950);
    class LO {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(OO, DO, MO) {
        const TO = (0, QO.k)(OO, DO.lookDeadzone);
        if (Math.hypot(TO.x, TO.y) < .9 || Math.abs(TO.x) < Math.abs(TO.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = MO);
        const SO = (HO = DO.lookSensitivityX, Math.min(1, 100 / HO));
        var HO;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (MO - this.fullTiltSinceMs - 250 * SO) / (200 * SO)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const gO = (OO, DO, MO, TO, SO) => {
        let HO = 1;
        return "boost" === MO.lookCurve ? HO = OO.update(DO, MO, SO) : OO.reset(),
          function(OO, DO) {
            let {
              yawBoost: MO = 1,
              aiming: TO = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const SO = (0, QO.g)((0, QO.k)(OO, DO.lookDeadzone), DO.lookCurve),
              HO = 220 * Math.PI / 180,
              IO = TO ? DO.aimLookSensitivity / 100 : 1,
              uO = DO.lookSensitivityX / 100 * IO,
              kO = DO.lookSensitivityY / 100 * IO;
            return {
              yawRadPerSec: SO.x * HO * uO * MO * (DO.invertLookX ? -1 : 1),
              pitchRadPerSec: SO.y * HO * .7 * kO * (DO.invertLookY ? -1 : 1)
            }
          }(DO, MO, {
            yawBoost: HO,
            aiming: TO
          })
      },
      zO = (OO, DO) => DO ? {
        move: OO.rightStick,
        look: OO.leftStick
      } : {
        move: OO.leftStick,
        look: OO.rightStick
      };
    var EO = MO(1609),
      PO = MO(6610),
      xO = MO(42363),
      XO = MO(2310),
      pO = MO(1487),
      wO = MO(12022),
      CO = MO(12536),
      ZO = MO(12667);
    const KO = {
        emoteWheel: HO.g,
        quickChatWheel: CO.c,
        actionWheel: ZO.r
      },
      UO = Object.keys(KO),
      sO = "dead",
      AO = OO => (0, EO.o)().includes(OO),
      RO = [{
        isOpen: HO.j,
        openButton: () => (0, uO.i)("emoteWheel"),
        aim: OO => {
          SO.k.kL("emoteWheelPadAim", OO)
        },
        commit: OO => {
          SO.k.kL("requestEmoteWheelPadCommit", OO)
        },
        close: () => {
          SO.k.kL("requestEmoteWheelClose")
        }
      }, {
        isOpen: CO.c,
        openButton: () => (0, uO.i)("chat"),
        aim: OO => {
          SO.k.kL(CO.g, OO)
        },
        commit: OO => {
          SO.k.kL(CO.m, OO)
        },
        close: () => {
          SO.k.kL(CO.k)
        },
        keptOpenBy: [sO]
      }, {
        isOpen: ZO.r,
        openButton: () => (0, uO.i)("actionButton"),
        aim: OO => {
          SO.k.kL(ZO.d, OO)
        },
        commit: OO => {
          SO.k.kL(ZO.i, OO)
        },
        close: () => {
          SO.k.kL(ZO.g)
        }
      }],
      jO = () => {
        var OO;
        return null !== (OO = RO.find((OO => OO.isOpen()))) && void 0 !== OO ? OO : null
      },
      eO = OO => (0, uO.N)(OO.openButton()),
      yO = (OO, DO) => !(0, QO.F)(OO.frame.values, DO);
    var iO = MO(13),
      YO = MO(2146),
      WO = MO(6623),
      fO = MO(12514),
      NO = MO(12019),
      lO = MO(1856),
      dO = MO(2240),
      qO = MO(12461),
      hO = MO(12658),
      rO = MO(2601),
      cO = MO(12573),
      JO = MO(12567),
      BO = MO(12528);
    class mO {
      constructor() {
        this.lostAtMs = null
      }
      update(OO, DO) {
        return OO ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= DO, DO - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class FO {
      constructor(OO, DO) {
        this.press = OO, this.release = DO, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(OO, DO, MO, TO) {
        if (OO && null === this.downAtMs) return this.downAtMs = MO, this.latched = TO, void(this.token = this.press(TO));
        null !== this.downAtMs && (this.latched ? OO && this.end() : !DO && MO - this.downAtMs >= 40 && this.end())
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
        const OO = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(OO)
      }
    }
    const tO = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      oO = OO => {
        let DO = null;
        const MO = new BO.d,
          TO = () => {
            DO && (((OO, DO, MO) => {
              switch (MO.kind) {
                case "reload":
                  return void DO.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void DO.specialActionUp(MO.action);
                case "customButton":
                  return void rO.gameBridge.send("pressCustomButton", {
                    id: MO.id,
                    down: !1
                  });
                case "touchButton":
                  OO.pressTouchButton(!1)
              }
            })(OO, DO.bodies, DO.action), DO = null)
          },
          HO = (MO, SO, HO, IO) => {
            TO(), DO = {
              action: SO,
              bodies: MO,
              heldBy: HO,
              atMs: IO
            }, ((OO, DO, MO) => {
              switch (MO.kind) {
                case "reload":
                  return DO.reloadGun(), void DO.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void DO.specialActionDown(MO.action);
                case "customButton":
                  return void rO.gameBridge.send("pressCustomButton", {
                    id: MO.id,
                    down: !0
                  });
                case "touchButton":
                  OO.pressTouchButton(!0)
              }
            })(OO, MO, SO)
          };
        return {
          update: (IO, aO, LO, gO) => {
            var zO;
            const EO = (0, cO.o)(OO.contextActionInputs()),
              PO = null !== (zO = EO[0]) && void 0 !== zO ? zO : tO;
            (0, JO.c)((0, cO.h)(PO) ? PO : null);
            const xO = (0, cO.d)(EO);
            (0, JO.d)(xO);
            const XO = (0, uO.i)("actionButton");
            if (xO) {
              const OO = MO.update(aO.wasPressed(XO), aO.isHeld(XO), LO, gO);
              "tap" === OO ? HO(IO, PO, [XO], LO) : "hold" === OO && (kO.c.consumeButton(XO), SO.k.kL(ZO.m, EO))
            } else MO.release(), aO.wasPressed(XO) && HO(IO, PO, [XO], LO);
            DO && LO - DO.atMs >= 40 && !DO.heldBy.some((OO => (0, QO.F)(aO.frame.values, OO))) && TO()
          },
          pressPicked: (OO, DO) => {
            HO(OO, DO, [(0, uO.i)("menuConfirm"), (0, uO.i)("actionButton")], performance.now())
          },
          release: () => {
            MO.release(), TO(), (0, JO.c)(null), (0, JO.d)(!1)
          }
        }
      };
    var vO = MO(11945);
    var VO = MO(12585),
      bO = MO(383),
      GO = MO(4260),
      nO = MO(12005),
      OD = MO(12736);
    class DD {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(OO, DO) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = DO, this.graceEndsMs = DO + 500);
        const MO = DO < this.graceEndsMs;
        return MO && (OO.sneakPressed || OO.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, DO + 300))), OO.sneakHeld ? MO && OO.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: OO.sneakHeld && !this.ignoringHeld,
          sneakPressed: OO.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: OO.sneakTogglePressed && !MO
        }
      }
    }
    var MD = MO(12719),
      TD = MO(12587),
      SD = MO(12596),
      HD = MO(12602);
    class ID {
      constructor(OO) {
        this.bodies = OO, this.gesture = new BO.d, this.zoomBodies = null
      }
      update(OO, DO, MO, TO, SO) {
        if (!SO) return this.release(), OO.wasPressed(DO);
        if (null !== this.zoomBodies) return OO.isHeld(DO) || this.endZoom(), !1;
        const HO = this.gesture.update(OO.wasPressed(DO), OO.isHeld(DO), MO, TO);
        return "hold" === HO && OO.isHeld(DO) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === HO
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var OO;
        null === (OO = this.zoomBodies) || void 0 === OO || OO.zoom(!1), this.zoomBodies = null
      }
    }
    var uD = MO(12465),
      kD = MO(12542);
    const aD = () => uD.b[(0, aO.i)().tapHoldTime].wheelMs,
      QD = () => ((0, fO.d)(), (0, kD.d)("controllerMenuKey")),
      LD = (OO, DO, MO) => new FO((MO => {
        const TO = OO.bodies();
        return {
          bodies: TO,
          press: DO(TO, MO)
        }
      }), (OO => {
        let {
          bodies: DO,
          press: TO
        } = OO;
        MO(DO, TO)
      })),
      gD = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      zD = OO => {
        const DO = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let MO = gD;
        const HO = new DD,
          IO = SO.k.subscribe("appManagerUpdated|activeInputDevice", (DO => {
            OO.deviceChanged(DO)
          }));
        let LO = null,
          gO = 0;
        const EO = () => {
          LO = null, (0, TD.e)(null)
        };
        let RO = !1;
        const jO = new mO,
          eO = OO.look,
          yO = new BO.d,
          fO = new BO.d,
          rO = oO(OO),
          cO = SO.k.subscribe(ZO.n, (DO => {
            rO.pressPicked(OO.bodies(), DO)
          })),
          JO = LD(OO, ((OO, DO) => OO.primaryFireDown(!DO)), ((OO, DO) => {
            OO.primaryFireUp(DO)
          })),
          FO = LD(OO, (OO => OO.altFireDown()), ((OO, DO) => {
            OO.altFireUp(DO)
          }));
        let tO = !1,
          kD = -1 / 0,
          zD = !1,
          ED = !1;
        const PD = (0, qO.b)(QO.S),
          xD = (0, qO.b)(QO.S),
          XD = new BO.d;
        let pD = !1;
        const wD = new ID((() => OO.bodies())),
          CD = () => {
            PD.reset(), xD.reset(), XD.release(), wD.release(), (0, HD.g)(!1), eO.release(), JO.cancel(), (0, SD.g)(!1), FO.cancel(), rO.release(), yO.release(), fO.release(), EO()
          },
          ZD = function() {
            let TO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            CD(), zD = !1, TO || (tO = !1, MO = gD, Object.assign(DO, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), OO.stopMoving())
          };
        let KD = !1;
        const UD = function(TO, IO, kO) {
            let LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, lO.k)()) return void(KD || (KD = !0, tO = !1, OO.stopMoving()));
            KD = !1;
            const gO = (0, aO.i)(),
              zO = ((OO, DO) => {
                const MO = (0, QO.k)(OO, DO),
                  TO = Math.min(1, Math.hypot(MO.x, MO.y));
                return {
                  magnitude: TO,
                  speed: Math.min(1, TO / .8),
                  headingOffset: 0 === TO ? 0 : Math.atan2(MO.x, -MO.y),
                  x: MO.x,
                  y: MO.y
                }
              })(IO, gO.moveDeadzone),
              EO = (0, uO.i)("sprint");
            MO = ((OO, DO) => {
              let {
                sprintPressed: MO,
                magnitude: TO,
                autoSprint: SO,
                nowMs: HO
              } = DO;
              const IO = MO ? HO : OO.latchedAtMs,
                uO = (OO => {
                  let {
                    running: DO,
                    magnitude: MO,
                    sprintPressed: TO,
                    autoSprint: SO
                  } = OO;
                  return !(MO < .5) && (!!TO || !!(SO && MO >= .9) || DO)
                })({
                  running: OO.running,
                  magnitude: TO,
                  sprintPressed: HO - IO <= 1e3,
                  autoSprint: SO
                });
              return {
                running: uO,
                latchedAtMs: uO ? -1 / 0 : IO
              }
            })(MO, {
              sprintPressed: TO.wasPressed(EO),
              magnitude: zO.magnitude,
              autoSprint: gO.autoSprint,
              nowMs: kO
            }), DO.running = MO.running, DO.sprintHeld = TO.isHeld(EO), DO.x = zO.x, DO.y = zO.y, DO.magnitude = zO.speed, DO.headingOffset = zO.headingOffset, zO.magnitude > 0 && (!tO || kO - kD >= 1e3) && (kD = kO, SO.k.kL("stickMoved")), tO = zO.magnitude > 0;
            const PO = (0, uO.i)("jump");
            if (DO.jumpHeld = TO.isHeld(PO), DO.jumpPressed = TO.wasPressed(PO), DO.jumpPressed && OO.bodies().jumpDown(), LO) return void OO.move(DO, null);
            const xO = (0, uO.i)("sneak"),
              XO = HO.filter({
                sneakHeld: TO.isHeld(xO),
                sneakPressed: TO.wasPressed(xO),
                sneakTogglePressed: wD.update(TO, (0, uO.i)("sneakToggle"), kO, aD(), OO.zoomAllowed())
              }, kO);
            OO.move(DO, {
              ...XO,
              mode: gO.sneakMode
            })
          },
          sD = (OO, DO) => {
            const MO = (0, uO.i)("chat");
            if ("off" === (0, aO.i)().quickChat) return void(OO.wasPressed(MO) && (kO.c.consumeButton(MO), SO.k.kL(VO.c)));
            const TO = yO.update(OO.wasPressed(MO), OO.isHeld(MO), DO, aD());
            "tap" === TO || "hold" === TO && null === (0, dO.c)() ? SO.k.kL(VO.c) : "hold" === TO && (kO.c.consumeButton(MO), SO.k.kL(CO.o))
          },
          AD = (DO, MO) => {
            ((OO, DO) => {
              const MO = (0, hO.b)(),
                TO = (0, uO.i)("emoteWheel");
              if ("wheel" === (0, aO.i)().emoteButton) return OO.wasPressed(TO) && (kO.c.consumeButton(TO), SO.k.kL("requestEmoteWheelPadOpen", !0)), (0, hO.b)() !== MO;
              const HO = fO.update(OO.wasPressed(TO), OO.isHeld(TO), DO, aD());
              return "tap" === HO ? SO.k.kL("requestEmoteRepeatLast") : "hold" === HO && (kO.c.consumeButton(TO), SO.k.kL("requestEmoteWheelPadOpen", !1)), (0, hO.b)() !== MO
            })(DO, MO) || sD(DO, MO), DO.wasPressed((0, uO.i)("inventory")) && (kO.c.consumeButton((0, uO.i)("inventory")), (0, YO.L)(QD(), "inventory", OO.hasFullInventory())), DO.wasPressed((0, uO.i)("pause")) && (kO.c.consumeButton((0, uO.i)("pause")), (0, WO.h)(QD())), DO.wasPressed((0, uO.i)("leaderboard")) && !(0, PO.h)() && (kO.c.consumeButton((0, uO.i)("leaderboard")), ((OO, DO) => {
              if ("shop" === (0, nO.e)()) return SO.k.kL(OD.l), void(0, YO.R)(OO, bO.s.SHOP, !0);
              (0, YO.V)(OO, DO, (0, GO.s)())
            })(QD(), OO.hasLobbyTab()))
          },
          RD = (DO, MO) => {
            const TO = OO.bodies();
            ((DO, MO) => {
              const TO = (0, uO.i)("attack"),
                SO = DO.wasPressed(TO);
              SO && !JO.isLatched() && (RO = OO.targetsBlock()), JO.update(SO, DO.isHeld(TO), MO, "toggle" === (0, aO.i)().attackMode), JO.isLatched() && RO ? jO.update(OO.targetsBlock(), MO) && JO.unlatch() : jO.reset(), (0, SD.g)(JO.isLatched())
            })(DO, MO), FO.update(DO.wasPressed((0, uO.i)("use")), DO.isHeld((0, uO.i)("use")), MO, !1), PD.update(DO.isHeld((0, uO.i)("hotbarPrevious")), MO) && OO.scrollHotbar(-1), xD.update(DO.isHeld((0, uO.i)("hotbarNext")), MO) && OO.scrollHotbar(1), ((DO, MO, TO) => {
              const SO = (0, uO.i)("perspective"),
                HO = (0, uO.i)("pickBlock"),
                IO = OO.pickBlockAllowed();
              (0, HD.g)(IO && !pD && OO.targetsBlock());
              const kO = () => {
                MO.pickBlock() && (pD = !0, (0, HD.g)(!1))
              };
              if (!IO || HO !== SO) return XD.release(), DO.wasPressed(SO) && MO.swapCameraZoom(), void(IO && DO.wasPressed(HO) && kO());
              const aO = XD.update(DO.wasPressed(HO), DO.isHeld(HO), TO, aD());
              "tap" === aO ? kO() : "hold" === aO && MO.swapCameraZoom()
            })(DO, TO, MO), ((DO, MO, TO) => {
              const SO = (0, uO.i)("drop");
              if (DO.wasPressed(SO)) {
                MO.dropItem(!1);
                const OO = (0, aO.i)();
                "off" !== OO.buttonRepeat && (LO = TO, gO = uD.b[OO.tapHoldTime].dropStackMs, (0, TD.e)(gO))
              }
              null !== LO && (!DO.isHeld(SO) || OO.selectedSlotEmpty() ? EO() : TO - LO >= gO && (EO(), MO.dropItem(!0)))
            })(DO, TO, MO), rO.update(TO, DO, MO, aD()), AD(DO, MO)
          },
          jD = kO.c.register({
            name: "gameplay",
            isActive: () => {
              const DO = tO && "keyboardMouse" === iO.e.get("activeInputDevice") && !(0, NO.N)(),
                MO = (0, NO.j)() ? [sO] : [];
              return ((0, NO.j)() || DO) && (0, wO.f)(MO) && OO.hasPlayer()
            },
            onFrame: OO => {
              const DO = performance.now(),
                MO = (0, aO.i)(),
                SO = ((OO, DO) => DO ? {
                  ...OO,
                  isHeld: MO => MO !== DO && OO.isHeld(MO),
                  wasPressed: MO => MO !== DO && OO.wasPressed(MO),
                  wasReleased: MO => MO !== DO && OO.wasReleased(MO),
                  value: MO => MO === DO ? 0 : OO.value(MO)
                } : OO)(OO, ((OO, DO, MO) => MO && OO.gyroAiming && "button" === OO.gyroActivation && OO.gyroButton !== DO ? OO.gyroButton : null)(MO, (0, uO.i)("pause"), (0, TO.b)().isSupported())),
                IO = zO(SO, MO.swapSticks);
              return (0, NO.j)() ? (zD = !1, (0, wO.f)() ? (ED = !1, eO.update(IO.look, MO, SO.isHeld((0, uO.i)("use"))), UD(SO, IO.move, DO), void RD(SO, DO)) : (ED || (ED = !0, HO.lostToPadScreen(), ZD()), void sD(SO, DO))) : (zD || (CD(), zD = !0), void UD(SO, IO.move, DO))
            },
            onDeactivate: OO => {
              (0, NO.j)() && HO.lostToPadScreen(), ZD(OO)
            },
            onPeekFrame: DO => {
              (0, NO.j)() && (0, wO.f)(UO) && OO.hasPlayer() ? UD(DO, zO(DO, (0, aO.i)().swapSticks).move, performance.now(), !0) : ZD()
            }
          }),
          eD = (OO => {
            const DO = [(0, wO.m)(sO, (() => OO.hasPlayer() && OO.isPlayerDead())), (0, wO.m)("sleeping", (() => AO(xO.g))), (0, wO.m)("turnstile", (() => AO(pO.j))), (0, wO.m)("videoAd", XO.f), (0, wO.m)("replay", (() => (0, PO.h)() || OO.isReplayMode())), (0, wO.m)("freeCamera", (() => OO.isFreeCameraOn())), ...Object.entries(KO).map((OO => {
              let [DO, MO] = OO;
              return (0, wO.m)(DO, MO)
            }))];
            return () => {
              for (const OO of DO) OO()
            }
          })(OO),
          yD = (() => {
            const OO = SO.k.subscribe(vO.c, (OO => {
              !OO && (0, NO.j)() && "inGame" === iO.e.get("gameState") && SO.k.kL("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              SO.k.unsubscribe(OO)
            }
          })();
        return () => {
          ZD(), OO.uninstall(), (0, MD.g)(!1), (0, HD.g)(!1), SO.k.unsubscribe(IO), SO.k.unsubscribe(cO), jD(), eD(), yD(), eO.uninstall()
        }
      };
    var ED = MO(2627),
      PD = MO(43782),
      xD = MO(7740),
      XD = MO(7725),
      pD = MO(43786),
      wD = MO(41535),
      CD = MO(7749),
      ZD = MO(43856),
      KD = MO(4209),
      UD = MO(12521);
    const sD = OO => {
        const DO = CD.e.indexOf(OO);
        if (DO < 0) throw new Error(`No core action "${OO}"`);
        return DO
      },
      AD = sD("primary-fire"),
      RD = sD("alt-fire"),
      jD = sD("mid-fire"),
      eD = sD("jump"),
      yD = sD("ReloadGun"),
      iD = sD("SwapCameraZoom"),
      YD = sD("Zoom"),
      WD = sD("TouchAction1"),
      fD = {
        SpecialAction1: sD("SpecialAction1"),
        SpecialAction2: sD("SpecialAction2")
      },
      ND = (OO, DO) => {
        (0, KD.p)(xD.L.PadAction, OO, 0, 0, (0, KD.m)(DO, performance.now()))
      },
      lD = OO => {
        ND(OO, PD.ud.Down)
      },
      dD = OO => {
        ND(OO, 0)
      },
      qD = OO => {
        lD(OO), dD(OO)
      },
      hD = () => {
        const OO = (0, wD.l)();
        return null !== OO && void 0 !== OO && OO.isCoreRunning ? OO : null
      },
      rD = OO => PD.q.playerFlags(OO.api.apiView, 0),
      cD = OO => null !== OO && PD.q.targetBlockId(OO.api.apiView, 0) !== PD.Uc,
      JD = () => {
        const OO = (0, TO.b)(),
          DO = new LO;
        let MO = !1;
        const SO = (OO, DO) => {
            (0, KD.p)(xD.L.PadLook, PD.Ad.Rate, OO, DO, 0)
          },
          HO = () => {
            MO = !1, DO.reset(), SO(0, 0)
          };
        return {
          update: (TO, HO, IO) => {
            MO || (OO.discardPending(), MO = !0);
            const uO = gO(DO, TO, HO, IO, performance.now());
            SO(uO.yawRadPerSec, uO.pitchRadPerSec);
            const kO = OO.drainLookDelta();
            0 === kO.mY && 0 === kO.FY || (0, KD.p)(xD.L.PadLook, PD.Ad.Gyro, kO.mY, kO.FY, 0)
          },
          release: HO,
          uninstall: HO
        }
      },
      BD = () => {
        const OO = hD();
        return null !== OO && 0 !== (rD(OO) & PD.Fd.PadSneakToggled)
      },
      mD = () => {
        const OO = (OO => {
          const DO = OO => function() {
            return (0, ZD.e)(), OO(...arguments)
          };
          return {
            primaryFireDown: DO((OO => (ND(AD, PD.ud.Down | (OO ? PD.ud.Repeat : 0)), 0))),
            primaryFireUp: DO((() => {
              dD(AD)
            })),
            altFireDown: DO((() => (lD(RD), 0))),
            altFireUp: DO((() => {
              dD(RD)
            })),
            jumpDown: DO((() => {
              qD(eD)
            })),
            specialActionDown: DO((OO => {
              lD(fD[OO])
            })),
            specialActionUp: DO((OO => {
              dD(fD[OO])
            })),
            reloadGun: DO((() => {
              qD(yD)
            })),
            dropItem: DO((OO => {
              ND(PD.vd.Drop, PD.ud.Down | (OO ? PD.ud.Stack : 0))
            })),
            swapCameraZoom: DO((() => {
              qD(iD)
            })),
            zoom: DO((OO => {
              OO ? lD(YD) : dD(YD)
            })),
            pickBlock: DO((() => (qD(jD), cD(OO()))))
          }
        })(hD);
        let DO = !1,
          MO = null;
        const TO = () => {
          var OO;
          null === (OO = MO) || void 0 === OO || OO(), MO = null
        };
        return {
          bodies: () => OO,
          look: JD(),
          move: (OO, MO) => {
            var SO;
            TO();
            const {
              bits: HO,
              flips: IO
            } = (OO => {
              if (null === OO) return {
                bits: PD.zd.Peek,
                flips: 0
              };
              const DO = OO.sneakHeld ? PD.zd.SneakHeld : 0;
              return "hold" === OO.mode ? {
                bits: DO | PD.zd.SneakHoldMode,
                flips: OO.sneakTogglePressed ? 1 : 0
              } : {
                bits: DO,
                flips: OO.sneakPressed || OO.sneakTogglePressed ? 1 : 0
              }
            })(MO);
            null !== (SO = hD()) && void 0 !== SO && SO.padMove(OO.x, OO.y, OO.magnitude, OO.headingOffset, (OO => PD.zd.Active | (OO.jumpHeld ? PD.zd.JumpHeld : 0) | (OO.jumpPressed ? PD.zd.JumpPressed : 0) | (OO.running ? PD.zd.Running : 0) | (OO.sprintHeld ? PD.zd.SprintHeld : 0))(OO) | HO, IO) && (DO = !0), (0, MD.g)(BD())
          },
          stopMoving: () => {
            var OO;
            DO && (DO = !(null !== (OO = hD()) && void 0 !== OO && OO.padMove(0, 0, 0, 0, 0, 0)), TO(), MO = (0, XD.r)((() => {
              TO(), (0, MD.g)(BD())
            })))
          },
          uninstall: TO,
          deviceChanged: OO => {
            var MO;
            "touch" === OO ? ((0, MD.g)(!1), null !== (MO = hD()) && void 0 !== MO && MO.padMove(0, 0, 0, 0, PD.zd.EndToggle, 0) && (DO = !1)) : "gamepad" === OO && (0, MD.g)(BD())
          },
          hasPlayer: () => null !== hD(),
          isPlayerDead: () => {
            var OO;
            return !1 === (null === (OO = hD()) || void 0 === OO ? void 0 : OO.localPlayerAlive())
          },
          isReplayMode: () => {
            const OO = hD();
            return null !== OO && 0 !== (rD(OO) & PD.Fd.Replay)
          },
          isFreeCameraOn: () => {
            const OO = hD();
            return null !== OO && 0 !== (rD(OO) & PD.Fd.FreeCam)
          },
          targetsBlock: () => cD(hD()),
          selectedSlotEmpty: () => {
            var OO;
            return !(null !== (OO = hD()) && void 0 !== OO && OO.items.held())
          },
          pickBlockAllowed: () => !!ED.c.get("creative") && !!ED.c.get("canPickBlocks"),
          zoomAllowed: () => !!ED.c.get("canUseZoomKey"),
          scrollHotbar: OO => {
            ND(PD.vd.Hotbar, PD.ud.Down | (OO > 0 ? PD.ud.Next : 0))
          },
          hasFullInventory: pD.n,
          hasLobbyTab: () => (0, UD.b)({
            lobbyLeaderboardInfo: ED.c.get("lobbyLeaderboardInfo"),
            lobbyManage: ED.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var OO, DO, MO, TO;
            const SO = hD();
            return {
              holdingGun: !1 !== (null === SO || void 0 === SO ? void 0 : SO.localPlayerAlive()) && "Gun" === (null === SO || void 0 === SO || null === (OO = SO.items.held()) || void 0 === OO || null === (DO = OO.typeObj) || void 0 === DO ? void 0 : DO.type),
              customButtons: null !== (MO = ED.c.get("customButtons")) && void 0 !== MO ? MO : null,
              touchscreenActionButton: null !== (TO = ED.c.get("touchscreenActionButton")) && void 0 !== TO ? TO : null
            }
          },
          pressTouchButton: OO => {
            OO ? lD(WD) : dD(WD)
          }
        }
      },
      FD = () => {
        const OO = zD(mD()),
          DO = (() => {
            let OO = null,
              DO = !1,
              MO = !1;
            return kO.c.register({
              name: "wheel",
              isActive: () => null !== jO(),
              peek: () => {
                const OO = jO();
                return OO && eO(OO) ? null : {
                  over: "gameplay",
                  stick: (0, aO.i)().swapSticks ? "right" : "left"
                }
              },
              onFrame: TO => {
                var SO;
                const HO = jO();
                if (!HO) return;
                if (null !== (0, wO.b)([...UO, ...null !== (SO = HO.keptOpenBy) && void 0 !== SO ? SO : []])) return void HO.close();
                const QO = HO.openButton(),
                  LO = zO(TO.frame, (0, aO.i)().swapSticks),
                  gO = eO(HO) ? LO.move : LO.look;
                OO !== HO ? (OO = HO, DO = !yO(TO, QO) || Math.hypot(gO.x, gO.y) >= IO.F, MO = !1) : MO && (MO = !1, yO(TO, QO) && (DO = !1)), HO.aim(gO);
                const EO = (0, uO.i)("menuConfirm"),
                  PO = (0, uO.i)("menuBack");
                return TO.wasPressed(PO) ? (kO.c.consumeButton(PO), void HO.close()) : TO.wasPressed(EO) || TO.wasPressed(QO) ? (kO.c.consumeButton(EO), kO.c.consumeButton(QO), void HO.commit(!1)) : void(DO && yO(TO, QO) && (DO = !1, HO.commit(!0)))
              },
              onDeactivate: () => {
                MO = null !== OO && jO() === OO, MO || (OO = null, DO = !1)
              }
            })
          })(),
          MO = null;
        return () => {
          OO(), DO(), null === MO || void 0 === MO || MO()
        }
      }
  },
  43856: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      f: () => HO,
      i: () => SO
    });
    let TO = null;

    function SO(OO) {
      TO = OO
    }

    function HO(OO) {
      TO === OO && (TO = null)
    }

    function IO() {
      var OO;
      null === (OO = TO) || void 0 === OO || OO()
    }
  },
  43789: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => NO,
      C: () => jO,
      F: () => AO,
      J: () => UO,
      K: () => yO,
      N: () => CO,
      O: () => ZO,
      R: () => xO,
      V: () => RO,
      Z: () => YO,
      _: () => EO,
      ab: () => dO,
      bb: () => pO,
      cb: () => XO,
      d: () => SO,
      eb: () => wO,
      f: () => fO,
      fb: () => KO,
      g: () => WO,
      h: () => iO,
      l: () => zO,
      n: () => PO,
      r: () => eO,
      v: () => lO,
      x: () => sO
    });
    var TO = MO(3881);
    const SO = {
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

    function HO(OO, DO) {
      return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => DO(OO))) : OO : Array.from(OO, (OO => DO(OO)))
    }

    function IO(OO) {
      if ("string" !== typeof OO) return OO;
      for (let DO = 0; DO < OO.length; DO++) {
        const MO = OO.charCodeAt(DO);
        if (MO >= 55296 && MO <= 57343) return kO.decode(uO.encode(OO))
      }
      return OO
    }
    const uO = new TextEncoder,
      kO = new TextDecoder;

    function aO(OO) {
      return OO
    }
    let QO;

    function LO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [IO(OO.policy), IO(OO.Ku)]
    }

    function gO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [HO(OO.WM, aO), HO(OO.AI, aO)]
    }

    function zO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.xu), IO(DO.Xu)];
      var DO
    }

    function EO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.id, DO.accepted];
      var DO
    }

    function PO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.sT, IO(DO.AT), DO.RT, IO(DO.yT), DO.fT, DO.NT, DO.sQ, IO(DO.AQ), IO(DO.RQ)];
      var DO
    }

    function xO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [HO(DO.lQ, aO), DO.dQ];
      var DO
    }

    function XO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [HO(DO.XI, (OO => IO(OO))), IO(DO.pI), DO.wI];
      var DO
    }

    function pO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [HO(DO.Su, aO), IO(DO.Hu), IO(DO.Iu), DO.uu];
      var DO
    }

    function wO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.lD), IO(DO.dD)];
      var DO
    }

    function CO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.sa)];
      var DO
    }

    function ZO(OO) {
      return IO(OO)
    }

    function KO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.ta), IO(DO.oa), IO(DO.policy), IO(DO.Ku), HO(DO.va, (OO => IO(OO)))];
      var DO
    }

    function UO(OO) {
      return LO(OO)
    }

    function sO(OO) {
      return LO(OO)
    }

    function AO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.QQ)];
      var DO
    }

    function RO(OO) {
      return OO
    }

    function jO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.YI), IO(DO.WI)];
      var DO
    }

    function eO(OO) {
      return IO(OO)
    }

    function yO(OO) {
      return gO(OO)
    }

    function iO(OO) {
      return gO(OO)
    }

    function YO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.ha)];
      var DO
    }

    function WO(OO) {
      return (QO ??= (0, TO.g)().map((OO => OO.name)), QO).map((DO => {
        return "string" === typeof(MO = OO[DO]) ? IO(MO) : HO(MO, aO);
        var MO
      }))
    }

    function fO(OO) {
      return IO(OO)
    }

    function NO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.gQ), IO(DO.zQ)];
      var DO
    }

    function lO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.rI), DO.accepted, DO.cI];
      var DO
    }

    function dO(OO) {
      return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.dI, DO.qI, DO.hI];
      var DO
    }
  },
  42369: (OO, DO, MO) => {
    function TO(OO) {
      return OO.includes("Leaf Bed")
    }

    function SO(OO) {
      return / Bed(?: Head)?(?:\||$)/.test(OO) && !TO(OO)
    }

    function HO(OO) {
      return OO.includes(" Strongbed")
    }

    function IO(OO) {
      return TO(OO) || SO(OO) || HO(OO)
    }
    MO.d(DO, {
      b: () => IO,
      d: () => TO,
      e: () => HO,
      i: () => SO
    })
  },
  42365: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO
    });
    var TO = MO(42369),
      SO = MO(9579);
    let HO = null;

    function IO() {
      if (null !== HO) return HO;
      const OO = [],
        DO = [],
        MO = [],
        IO = [];
      for (const HO of Object.keys(SO.m))(0, TO.d)(HO) ? OO.push(HO) : (0, TO.i)(HO) && DO.push(HO), (0, TO.e)(HO) && MO.push(HO), (HO.includes(" Bed Head") || HO.includes(" Strongbed Head")) && IO.push(HO);
      return HO = {
        leafBeds: OO,
        woolBeds: DO,
        strongBeds: MO,
        beds: [...OO, ...DO, ...MO],
        bedHeads: IO
      }, HO
    }
    const uO = {
      get leafBeds() {
        return IO().leafBeds
      },
      get woolBeds() {
        return IO().woolBeds
      },
      get strongBeds() {
        return IO().strongBeds
      },
      get beds() {
        return IO().beds
      },
      get bedHeads() {
        return IO().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9426: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      h: () => SO,
      i: () => kO,
      j: () => HO,
      m: () => aO,
      q: () => TO,
      s: () => uO
    });
    let TO = function(OO) {
        return OO[OO.DEFAULT = 0] = "DEFAULT", OO[OO.BOAT = 1] = "BOAT", OO[OO.GLIDER = 2] = "GLIDER", OO[OO.BALLOON = 3] = "BALLOON", OO[OO.SLEEPING = 4] = "SLEEPING", OO[OO.RIDING_MOB = 5] = "RIDING_MOB", OO[OO.CAR = 6] = "CAR", OO[OO.HOVERCRAFT = 7] = "HOVERCRAFT", OO
      }({}),
      SO = function(OO) {
        return OO[OO.WOOD = 0] = "WOOD", OO[OO.OBSIDIAN = 1] = "OBSIDIAN", OO[OO.SPEED = 2] = "SPEED", OO
      }({}),
      HO = function(OO) {
        return OO[OO.WOOD = 0] = "WOOD", OO[OO.IRON = 1] = "IRON", OO[OO.GOLD = 2] = "GOLD", OO[OO.DIAMOND = 3] = "DIAMOND", OO
      }({}),
      IO = function(OO) {
        return OO[OO.YELLOW = 0] = "YELLOW", OO[OO.WHITE = 1] = "WHITE", OO[OO.RED = 2] = "RED", OO[OO.PURPLE = 3] = "PURPLE", OO[OO.PINK = 4] = "PINK", OO[OO.ORANGE = 5] = "ORANGE", OO[OO.MAGENTA = 6] = "MAGENTA", OO[OO.LIME = 7] = "LIME", OO[OO.LIGHT_GRAY = 8] = "LIGHT_GRAY", OO[OO.LIGHT_BLUE = 9] = "LIGHT_BLUE", OO[OO.GREEN = 10] = "GREEN", OO[OO.GRAY = 11] = "GRAY", OO[OO.CYAN = 12] = "CYAN", OO[OO.BROWN = 13] = "BROWN", OO[OO.BLUE = 14] = "BLUE", OO[OO.BLACK = 15] = "BLACK", OO
      }({}),
      uO = function(OO) {
        return OO[OO.ROTATION_1 = 0] = "ROTATION_1", OO[OO.ROTATION_2 = 1] = "ROTATION_2", OO[OO.ROTATION_3 = 2] = "ROTATION_3", OO[OO.ROTATION_4 = 3] = "ROTATION_4", OO
      }({}),
      kO = function(OO) {
        return OO[OO.KART = 0] = "KART", OO[OO.OFF_ROADER = 1] = "OFF_ROADER", OO[OO.CAR = 2] = "CAR", OO[OO.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", OO[OO.ARMORED_CAR = 4] = "ARMORED_CAR", OO[OO.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", OO[OO.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", OO[OO.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", OO
      }({});
    TO.DEFAULT, TO.BOAT, SO.SPEED, TO.GLIDER, HO.DIAMOND, TO.BALLOON, IO.BLACK, TO.SLEEPING, uO.ROTATION_4, TO.RIDING_MOB, TO.CAR, kO.MOONSTONE_MINING_DRILL, TO.HOVERCRAFT;
    let aO = function(OO) {
      return OO[OO.NORMAL = 0] = "NORMAL", OO[OO.GLIDING = 1] = "GLIDING", OO[OO.FLOATING = 2] = "FLOATING", OO
    }({})
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);