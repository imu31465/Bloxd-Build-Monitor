export const id = 165;
export const ids = [165];
export const modules = {
  42390: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => fD,
      i: () => SD
    });
    var kD = FD(3897),
      sD = FD(1855),
      UD = FD(66),
      xD = FD(9259),
      dD = FD(3860),
      uD = FD(1564),
      pD = FD(2711),
      zD = FD(2677),
      jD = FD(1862),
      tD = FD(1447),
      eD = FD(42398),
      yD = FD(1319),
      hD = FD.n(yD),
      rD = FD(1710),
      GD = FD(1788),
      BD = FD(1536),
      LD = FD(1349);
    const SD = "SleepingOverlay";

    function fD() {
      const {
        t: DD
      } = (0, tD.I)(), [JD, FD] = (0, UD.useState)(!1), [yD, fD] = (0, UD.useState)(null), [qD, ID] = (0, UD.useState)(1), [cD, CD] = (0, UD.useState)(!1), [ZD, VD] = (0, UD.useState)(!1), bD = (0, UD.useRef)(0), TD = (0, UD.useRef)(!1), iD = (0, UD.useRef)(!1), mD = (0, UD.useRef)(), KD = (0, UD.useRef)(null);

      function ED() {
        const DD = null !== yD && void 0 !== yD ? yD : "Rested Speed";
        pD.gameBridge.send("wakeUp", ZD ? DD : null), KD.current = null, FD(!1), fD(null), ID(1), CD(!1), VD(!1)
      }

      function YD() {
        return !cD && (ED(), !0)
      }
      return (0, sD.f)("PlayerPhysicsTypeUpdate", (DD => {
        DD !== KD.current && (KD.current = DD, DD === xD.s.SLEEPING ? (iD.current || (bD.current = pD.gameBridge.lookup("cameraZoom", null), iD.current = !0), TD.current = !0, pD.gameBridge.send("setCameraZoom", 3), FD(!0), ID(function() {
          for (const DD of pD.gameBridge.lookup("blocksStandingOn", null)) {
            if (eD.b.leafBeds.includes(DD)) return console.log(`Found leaf bed: ${DD}`), 1;
            if (eD.b.woolBeds.includes(DD)) return console.log(`Found woold bed: ${DD}`), 2;
            if (eD.b.strongBeds.includes(DD)) return console.log(`Found strong bed ${DD}`), 3
          }
          return 1
        }())) : (iD.current = !1, FD(!1), fD(null), ID(1)))
      })), (0, UD.useEffect)((() => () => {
        (0, uD.z)(SD)
      }), []), (0, UD.useEffect)((() => {
        JD ? (0, uD.A)(SD) : ((0, uD.z)(SD), TD.current && (pD.gameBridge.send("setCameraZoom", bD.current), TD.current = !1))
      }), [JD]), (0, BD.o)("overlay", mD, YD, JD), (0, LD.jsx)(kD.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: JD,
        timeout: 300,
        nodeRef: mD,
        unmountOnExit: !0,
        children: (0, LD.jsx)("div", {
          ref: mD,
          onClick: DD => {
            YD() && DD.stopPropagation()
          },
          children: (0, LD.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, LD.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: dD.h.map((JD => (0, LD.jsxs)(nD, {
                restedEffect: JD,
                bz: yD,
                setChosenRestedEffect: fD,
                children: [(0, LD.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, LD.jsx)(zD.d, {
                    text: [{
                      icon: JD
                    }]
                  }), dD.g[JD].shortName]
                }), (0, LD.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: DD(dD.g[JD].description, {
                    time: dD.g[JD].effectLevelDurations[qD] / 6e4
                  })
                })]
              }, JD)))
            }), (0, LD.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, LD.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, LD.jsxs)(jD.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: DD => {
                  ZD ? ED() : (CD(!0), (0, rD._)((() => {
                    CD(!1), VD(!0)
                  }), !0)), DD.stopPropagation()
                },
                loading: cD,
                children: [!ZD && (0, LD.jsxs)(LD.Fragment, {
                  children: [(0, LD.jsx)(GD.e, {
                    name: "film"
                  }), " ", DD("classicGame:watchAdToGetRestedPerk")]
                }), ZD && DD("classicGame:wakeUp")]
              }), (0, LD.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, LD.jsx)("div", {
                  className: hD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === qD
                  }),
                  children: (0, LD.jsx)(zD.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, LD.jsx)("div", {
                  className: hD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === qD
                  }),
                  children: (0, LD.jsx)(zD.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, LD.jsx)("div", {
                  className: hD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === qD
                  }),
                  children: (0, LD.jsx)(zD.d, {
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
    const nD = (0, UD.memo)((function(DD) {
      let {
        children: JD,
        restedEffect: FD,
        bz: kD,
        setChosenRestedEffect: sD
      } = DD;
      return FD === kD ? (0, LD.jsx)(jD.q, {
        onClick: DD => {
          DD.stopPropagation()
        },
        children: JD
      }) : (0, LD.jsx)(jD.l, {
        onClick: DD => {
          sD(FD), DD.stopPropagation()
        },
        children: JD
      })
    }))
  },
  43820: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      startWasmPadGameplay: () => PJ
    });
    var kD = FD(12108);
    var sD = FD(22),
      UD = FD(12013),
      xD = FD(12024),
      dD = FD(11355),
      uD = FD(11385),
      pD = FD(11367),
      zD = FD(11329);
    class jD {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(DD, JD, FD) {
        const kD = (0, zD.k)(DD, JD.lookDeadzone);
        if (Math.hypot(kD.x, kD.y) < .9 || Math.abs(kD.x) < Math.abs(kD.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = FD);
        const sD = (UD = JD.lookSensitivityX, Math.min(1, 100 / UD));
        var UD;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (FD - this.fullTiltSinceMs - 250 * sD) / (200 * sD)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const tD = (DD, JD, FD, kD, sD) => {
        let UD = 1;
        return "boost" === FD.lookCurve ? UD = DD.update(JD, FD, sD) : DD.reset(),
          function(DD, JD) {
            let {
              yawBoost: FD = 1,
              aiming: kD = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const sD = (0, zD.g)((0, zD.k)(DD, JD.lookDeadzone), JD.lookCurve),
              UD = 220 * Math.PI / 180,
              xD = kD ? JD.aimLookSensitivity / 100 : 1,
              dD = JD.lookSensitivityX / 100 * xD,
              uD = JD.lookSensitivityY / 100 * xD;
            return {
              yawRadPerSec: sD.x * UD * dD * FD * (JD.invertLookX ? -1 : 1),
              pitchRadPerSec: sD.y * UD * .7 * uD * (JD.invertLookY ? -1 : 1)
            }
          }(JD, FD, {
            yawBoost: UD,
            aiming: kD
          })
      },
      eD = (DD, JD) => JD ? {
        move: DD.rightStick,
        look: DD.leftStick
      } : {
        move: DD.leftStick,
        look: DD.rightStick
      };
    var yD = FD(1564),
      hD = FD(6402),
      rD = FD(42390),
      GD = FD(2466),
      BD = FD(1442),
      LD = FD(11394),
      SD = FD(11916),
      fD = FD(12038);
    const nD = {
        emoteWheel: UD.d,
        quickChatWheel: SD.c,
        actionWheel: fD.o
      },
      qD = Object.keys(nD),
      ID = "dead",
      cD = DD => (0, yD.w)().includes(DD),
      CD = [{
        isOpen: UD.g,
        openButton: () => (0, dD.l)("emoteWheel"),
        aim: DD => {
          sD.h.zj("emoteWheelPadAim", DD)
        },
        commit: DD => {
          sD.h.zj("requestEmoteWheelPadCommit", DD)
        },
        close: () => {
          sD.h.zj("requestEmoteWheelClose")
        }
      }, {
        isOpen: SD.c,
        openButton: () => (0, dD.l)("chat"),
        aim: DD => {
          sD.h.zj(SD.e, DD)
        },
        commit: DD => {
          sD.h.zj(SD.j, DD)
        },
        close: () => {
          sD.h.zj(SD.f)
        },
        keptOpenBy: [ID]
      }, {
        isOpen: fD.o,
        openButton: () => (0, dD.l)("actionButton"),
        aim: DD => {
          sD.h.zj(fD.e, DD)
        },
        commit: DD => {
          sD.h.zj(fD.j, DD)
        },
        close: () => {
          sD.h.zj(fD.h)
        }
      }],
      ZD = () => {
        var DD;
        return null !== (DD = CD.find((DD => DD.isOpen()))) && void 0 !== DD ? DD : null
      },
      VD = DD => (0, dD.Q)(DD.openButton()),
      bD = (DD, JD) => !(0, zD.G)(DD.frame.values, JD);
    var TD = FD(18),
      iD = FD(2088),
      mD = FD(6427),
      KD = FD(11894),
      ED = FD(11391),
      YD = FD(1812),
      MD = FD(2211),
      ND = FD(11842),
      aD = FD(12036),
      RD = FD(2711),
      HD = FD(11961),
      oD = FD(11955),
      gD = FD(11908);
    class vD {
      constructor() {
        this.lostAtMs = null
      }
      update(DD, JD) {
        return DD ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= JD, JD - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class PD {
      constructor(DD, JD) {
        this.press = DD, this.release = JD, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(DD, JD, FD, kD) {
        if (DD && null === this.downAtMs) return this.downAtMs = FD, this.latched = kD, void(this.token = this.press(kD));
        null !== this.downAtMs && (this.latched ? DD && this.end() : !JD && FD - this.downAtMs >= 40 && this.end())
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
        const DD = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(DD)
      }
    }
    const lD = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      OD = DD => {
        let JD = null;
        const FD = new gD.e,
          kD = () => {
            JD && (((DD, JD, FD) => {
              switch (FD.kind) {
                case "reload":
                  return void JD.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void JD.specialActionUp(FD.action);
                case "customButton":
                  return void RD.gameBridge.send("pressCustomButton", {
                    id: FD.id,
                    down: !1
                  });
                case "touchButton":
                  DD.pressTouchButton(!1)
              }
            })(DD, JD.bodies, JD.action), JD = null)
          },
          UD = (FD, sD, UD, xD) => {
            kD(), JD = {
              action: sD,
              bodies: FD,
              heldBy: UD,
              atMs: xD
            }, ((DD, JD, FD) => {
              switch (FD.kind) {
                case "reload":
                  return JD.reloadGun(), void JD.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void JD.specialActionDown(FD.action);
                case "customButton":
                  return void RD.gameBridge.send("pressCustomButton", {
                    id: FD.id,
                    down: !0
                  });
                case "touchButton":
                  DD.pressTouchButton(!0)
              }
            })(DD, FD, sD)
          };
        return {
          update: (xD, pD, jD, tD) => {
            var eD;
            const yD = (0, HD.i)(DD.contextActionInputs()),
              hD = null !== (eD = yD[0]) && void 0 !== eD ? eD : lD;
            (0, oD.b)((0, HD.c)(hD) ? hD : null);
            const rD = (0, HD.b)(yD);
            (0, oD.d)(rD);
            const GD = (0, dD.l)("actionButton");
            if (rD) {
              const DD = FD.update(pD.wasPressed(GD), pD.isHeld(GD), jD, tD);
              "tap" === DD ? UD(xD, hD, [GD], jD) : "hold" === DD && (uD.e.consumeButton(GD), sD.h.zj(fD.l, yD))
            } else FD.release(), pD.wasPressed(GD) && UD(xD, hD, [GD], jD);
            JD && jD - JD.atMs >= 40 && !JD.heldBy.some((DD => (0, zD.G)(pD.frame.values, DD))) && kD()
          },
          pressPicked: (DD, JD) => {
            UD(DD, JD, [(0, dD.l)("menuConfirm"), (0, dD.l)("actionButton")], performance.now())
          },
          release: () => {
            FD.release(), kD(), (0, oD.b)(null), (0, oD.d)(!1)
          }
        }
      };
    var QD = FD(11323);
    var XD = FD(11969),
      wD = FD(414),
      WD = FD(4181),
      AD = FD(11377),
      DJ = FD(12101);
    class JJ {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(DD, JD) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = JD, this.graceEndsMs = JD + 500);
        const FD = JD < this.graceEndsMs;
        return FD && (DD.sneakPressed || DD.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, JD + 300))), DD.sneakHeld ? FD && DD.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: DD.sneakHeld && !this.ignoringHeld,
          sneakPressed: DD.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: DD.sneakTogglePressed && !FD
        }
      }
    }
    var FJ = FD(12087),
      kJ = FD(11971),
      sJ = FD(11980),
      UJ = FD(11984);
    class xJ {
      constructor(DD) {
        this.bodies = DD, this.gesture = new gD.e, this.zoomBodies = null
      }
      update(DD, JD, FD, kD, sD) {
        if (!sD) return this.release(), DD.wasPressed(JD);
        if (null !== this.zoomBodies) return DD.isHeld(JD) || this.endZoom(), !1;
        const UD = this.gesture.update(DD.wasPressed(JD), DD.isHeld(JD), FD, kD);
        return "hold" === UD && DD.isHeld(JD) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === UD
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var DD;
        null === (DD = this.zoomBodies) || void 0 === DD || DD.zoom(!1), this.zoomBodies = null
      }
    }
    var dJ = FD(11848),
      uJ = FD(11932);
    const pJ = () => dJ.d[(0, pD.g)().tapHoldTime].wheelMs,
      zJ = () => ((0, KD.d)(), (0, uJ.e)("controllerMenuKey")),
      jJ = (DD, JD, FD) => new PD((FD => {
        const kD = DD.bodies();
        return {
          bodies: kD,
          press: JD(kD, FD)
        }
      }), (DD => {
        let {
          bodies: JD,
          press: kD
        } = DD;
        FD(JD, kD)
      })),
      tJ = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      eJ = DD => {
        const JD = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let FD = tJ;
        const UD = new JJ,
          xD = sD.h.subscribe("appManagerUpdated|activeInputDevice", (JD => {
            DD.deviceChanged(JD)
          }));
        let jD = null,
          tD = 0;
        const yD = () => {
          jD = null, (0, kJ.g)(null)
        };
        let CD = !1;
        const ZD = new vD,
          VD = DD.look,
          bD = new gD.e,
          KD = new gD.e,
          RD = OD(DD),
          HD = sD.h.subscribe(fD.n, (JD => {
            RD.pressPicked(DD.bodies(), JD)
          })),
          oD = jJ(DD, ((DD, JD) => DD.primaryFireDown(!JD)), ((DD, JD) => {
            DD.primaryFireUp(JD)
          })),
          PD = jJ(DD, (DD => DD.altFireDown()), ((DD, JD) => {
            DD.altFireUp(JD)
          }));
        let lD = !1,
          uJ = -1 / 0,
          eJ = !1,
          yJ = !1;
        const hJ = (0, ND.c)(zD.V),
          rJ = (0, ND.c)(zD.V),
          GJ = new gD.e;
        let BJ = !1;
        const LJ = new xJ((() => DD.bodies())),
          SJ = () => {
            hJ.reset(), rJ.reset(), GJ.release(), LJ.release(), (0, UJ.f)(!1), VD.release(), oD.cancel(), (0, sJ.g)(!1), PD.cancel(), RD.release(), bD.release(), KD.release(), yD()
          },
          fJ = function() {
            let kD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            SJ(), eJ = !1, kD || (lD = !1, FD = tJ, Object.assign(JD, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), DD.stopMoving())
          };
        let nJ = !1;
        const qJ = function(kD, xD, uD) {
            let jD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, YD.i)()) return void(nJ || (nJ = !0, lD = !1, DD.stopMoving()));
            nJ = !1;
            const tD = (0, pD.g)(),
              eD = ((DD, JD) => {
                const FD = (0, zD.k)(DD, JD),
                  kD = Math.min(1, Math.hypot(FD.x, FD.y));
                return {
                  magnitude: kD,
                  speed: Math.min(1, kD / .8),
                  headingOffset: 0 === kD ? 0 : Math.atan2(FD.x, -FD.y),
                  x: FD.x,
                  y: FD.y
                }
              })(xD, tD.moveDeadzone),
              yD = (0, dD.l)("sprint");
            FD = ((DD, JD) => {
              let {
                sprintPressed: FD,
                magnitude: kD,
                autoSprint: sD,
                nowMs: UD
              } = JD;
              const xD = FD ? UD : DD.latchedAtMs,
                dD = (DD => {
                  let {
                    running: JD,
                    magnitude: FD,
                    sprintPressed: kD,
                    autoSprint: sD
                  } = DD;
                  return !(FD < .5) && (!!kD || !!(sD && FD >= .9) || JD)
                })({
                  running: DD.running,
                  magnitude: kD,
                  sprintPressed: UD - xD <= 1e3,
                  autoSprint: sD
                });
              return {
                running: dD,
                latchedAtMs: dD ? -1 / 0 : xD
              }
            })(FD, {
              sprintPressed: kD.wasPressed(yD),
              magnitude: eD.magnitude,
              autoSprint: tD.autoSprint,
              nowMs: uD
            }), JD.running = FD.running, JD.sprintHeld = kD.isHeld(yD), JD.x = eD.x, JD.y = eD.y, JD.magnitude = eD.speed, JD.headingOffset = eD.headingOffset, eD.magnitude > 0 && (!lD || uD - uJ >= 1e3) && (uJ = uD, sD.h.zj("stickMoved")), lD = eD.magnitude > 0;
            const hD = (0, dD.l)("jump");
            if (JD.jumpHeld = kD.isHeld(hD), JD.jumpPressed = kD.wasPressed(hD), JD.jumpPressed && DD.bodies().jumpDown(), jD) return void DD.move(JD, null);
            const rD = (0, dD.l)("sneak"),
              GD = UD.filter({
                sneakHeld: kD.isHeld(rD),
                sneakPressed: kD.wasPressed(rD),
                sneakTogglePressed: LJ.update(kD, (0, dD.l)("sneakToggle"), uD, pJ(), DD.zoomAllowed())
              }, uD);
            DD.move(JD, {
              ...GD,
              mode: tD.sneakMode
            })
          },
          IJ = (DD, JD) => {
            const FD = (0, dD.l)("chat");
            if ("off" === (0, pD.g)().quickChat) return void(DD.wasPressed(FD) && (uD.e.consumeButton(FD), sD.h.zj(XD.c)));
            const kD = bD.update(DD.wasPressed(FD), DD.isHeld(FD), JD, pJ());
            "tap" === kD || "hold" === kD && null === (0, MD.d)() ? sD.h.zj(XD.c) : "hold" === kD && (uD.e.consumeButton(FD), sD.h.zj(SD.m))
          },
          cJ = (JD, FD) => {
            ((DD, JD) => {
              const FD = (0, aD.c)(),
                kD = (0, dD.l)("emoteWheel");
              if ("wheel" === (0, pD.g)().emoteButton) return DD.wasPressed(kD) && (uD.e.consumeButton(kD), sD.h.zj("requestEmoteWheelPadOpen", !0)), (0, aD.c)() !== FD;
              const UD = KD.update(DD.wasPressed(kD), DD.isHeld(kD), JD, pJ());
              return "tap" === UD ? sD.h.zj("requestEmoteRepeatLast") : "hold" === UD && (uD.e.consumeButton(kD), sD.h.zj("requestEmoteWheelPadOpen", !1)), (0, aD.c)() !== FD
            })(JD, FD) || IJ(JD, FD), JD.wasPressed((0, dD.l)("inventory")) && (uD.e.consumeButton((0, dD.l)("inventory")), (0, iD.Q)(zJ(), "inventory", DD.hasFullInventory())), JD.wasPressed((0, dD.l)("pause")) && (uD.e.consumeButton((0, dD.l)("pause")), (0, mD.h)(zJ())), JD.wasPressed((0, dD.l)("leaderboard")) && !(0, hD.f)() && (uD.e.consumeButton((0, dD.l)("leaderboard")), ((DD, JD) => {
              if ("shop" === (0, AD.d)()) return sD.h.zj(DJ.k), void(0, iD.W)(DD, wD.n.SHOP, !0);
              (0, iD._)(DD, JD, (0, WD.q)())
            })(zJ(), DD.hasLobbyTab()))
          },
          CJ = (JD, FD) => {
            const kD = DD.bodies();
            ((JD, FD) => {
              const kD = (0, dD.l)("attack"),
                sD = JD.wasPressed(kD);
              sD && !oD.isLatched() && (CD = DD.targetsBlock()), oD.update(sD, JD.isHeld(kD), FD, "toggle" === (0, pD.g)().attackMode), oD.isLatched() && CD ? ZD.update(DD.targetsBlock(), FD) && oD.unlatch() : ZD.reset(), (0, sJ.g)(oD.isLatched())
            })(JD, FD), PD.update(JD.wasPressed((0, dD.l)("use")), JD.isHeld((0, dD.l)("use")), FD, !1), hJ.update(JD.isHeld((0, dD.l)("hotbarPrevious")), FD) && DD.scrollHotbar(-1), rJ.update(JD.isHeld((0, dD.l)("hotbarNext")), FD) && DD.scrollHotbar(1), ((JD, FD, kD) => {
              const sD = (0, dD.l)("perspective"),
                UD = (0, dD.l)("pickBlock"),
                xD = DD.pickBlockAllowed();
              (0, UJ.f)(xD && !BJ && DD.targetsBlock());
              const uD = () => {
                FD.pickBlock() && (BJ = !0, (0, UJ.f)(!1))
              };
              if (!xD || UD !== sD) return GJ.release(), JD.wasPressed(sD) && FD.swapCameraZoom(), void(xD && JD.wasPressed(UD) && uD());
              const pD = GJ.update(JD.wasPressed(UD), JD.isHeld(UD), kD, pJ());
              "tap" === pD ? uD() : "hold" === pD && FD.swapCameraZoom()
            })(JD, kD, FD), ((JD, FD, kD) => {
              const sD = (0, dD.l)("drop");
              if (JD.wasPressed(sD)) {
                FD.dropItem(!1);
                const DD = (0, pD.g)();
                "off" !== DD.buttonRepeat && (jD = kD, tD = dJ.d[DD.tapHoldTime].dropStackMs, (0, kJ.g)(tD))
              }
              null !== jD && (!JD.isHeld(sD) || DD.selectedSlotEmpty() ? yD() : kD - jD >= tD && (yD(), FD.dropItem(!0)))
            })(JD, kD, FD), RD.update(kD, JD, FD, pJ()), cJ(JD, FD)
          },
          ZJ = uD.e.register({
            name: "gameplay",
            isActive: () => {
              const JD = lD && "keyboardMouse" === TD.e.get("activeInputDevice") && !(0, ED.G)(),
                FD = (0, ED.i)() ? [ID] : [];
              return ((0, ED.i)() || JD) && (0, LD.f)(FD) && DD.hasPlayer()
            },
            onFrame: DD => {
              const JD = performance.now(),
                FD = (0, pD.g)(),
                sD = ((DD, JD) => JD ? {
                  ...DD,
                  isHeld: FD => FD !== JD && DD.isHeld(FD),
                  wasPressed: FD => FD !== JD && DD.wasPressed(FD),
                  wasReleased: FD => FD !== JD && DD.wasReleased(FD),
                  value: FD => FD === JD ? 0 : DD.value(FD)
                } : DD)(DD, ((DD, JD, FD) => FD && DD.gyroAiming && "button" === DD.gyroActivation && DD.gyroButton !== JD ? DD.gyroButton : null)(FD, (0, dD.l)("pause"), (0, kD.d)().isSupported())),
                xD = eD(sD, FD.swapSticks);
              return (0, ED.i)() ? (eJ = !1, (0, LD.f)() ? (yJ = !1, VD.update(xD.look, FD, sD.isHeld((0, dD.l)("use"))), qJ(sD, xD.move, JD), void CJ(sD, JD)) : (yJ || (yJ = !0, UD.lostToPadScreen(), fJ()), void IJ(sD, JD))) : (eJ || (SJ(), eJ = !0), void qJ(sD, xD.move, JD))
            },
            onDeactivate: DD => {
              (0, ED.i)() && UD.lostToPadScreen(), fJ(DD)
            },
            onPeekFrame: JD => {
              (0, ED.i)() && (0, LD.f)(qD) && DD.hasPlayer() ? qJ(JD, eD(JD, (0, pD.g)().swapSticks).move, performance.now(), !0) : fJ()
            }
          }),
          VJ = (DD => {
            const JD = [(0, LD.k)(ID, (() => DD.hasPlayer() && DD.isPlayerDead())), (0, LD.k)("sleeping", (() => cD(rD.i))), (0, LD.k)("turnstile", (() => cD(BD.k))), (0, LD.k)("videoAd", GD.h), (0, LD.k)("replay", (() => (0, hD.f)() || DD.isReplayMode())), (0, LD.k)("freeCamera", (() => DD.isFreeCameraOn())), ...Object.entries(nD).map((DD => {
              let [JD, FD] = DD;
              return (0, LD.k)(JD, FD)
            }))];
            return () => {
              for (const DD of JD) DD()
            }
          })(DD),
          bJ = (() => {
            const DD = sD.h.subscribe(QD.b, (DD => {
              !DD && (0, ED.i)() && "inGame" === TD.e.get("gameState") && sD.h.zj("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              sD.h.unsubscribe(DD)
            }
          })();
        return () => {
          fJ(), DD.uninstall(), (0, FJ.f)(!1), (0, UJ.f)(!1), sD.h.unsubscribe(xD), sD.h.unsubscribe(HD), ZJ(), VJ(), bJ(), VD.uninstall()
        }
      };
    var yJ = FD(2742),
      hJ = FD(43822),
      rJ = FD(7546),
      GJ = FD(7532),
      BJ = FD(43830),
      LJ = FD(41551),
      SJ = FD(7559),
      fJ = FD(43900),
      nJ = FD(4129),
      qJ = FD(11899);
    const IJ = DD => {
        const JD = SJ.e.indexOf(DD);
        if (JD < 0) throw new Error(`No core action "${DD}"`);
        return JD
      },
      cJ = IJ("primary-fire"),
      CJ = IJ("alt-fire"),
      ZJ = IJ("mid-fire"),
      VJ = IJ("jump"),
      bJ = IJ("ReloadGun"),
      TJ = IJ("SwapCameraZoom"),
      iJ = IJ("Zoom"),
      mJ = IJ("TouchAction1"),
      KJ = {
        SpecialAction1: IJ("SpecialAction1"),
        SpecialAction2: IJ("SpecialAction2")
      },
      EJ = (DD, JD) => {
        (0, nJ.p)(rJ.Q.PadAction, DD, 0, 0, (0, nJ.l)(JD, performance.now()))
      },
      YJ = DD => {
        EJ(DD, hJ.Kd.Down)
      },
      MJ = DD => {
        EJ(DD, 0)
      },
      NJ = DD => {
        YJ(DD), MJ(DD)
      },
      aJ = () => {
        const DD = (0, LJ.h)();
        return null !== DD && void 0 !== DD && DD.isCoreRunning ? DD : null
      },
      RJ = DD => hJ.y.playerFlags(DD.api.apiView, 0),
      HJ = DD => null !== DD && hJ.y.targetBlockId(DD.api.apiView, 0) !== hJ.sd,
      oJ = () => {
        const DD = (0, kD.d)(),
          JD = new jD;
        let FD = !1;
        const sD = (DD, JD) => {
            (0, nJ.p)(rJ.Q.PadLook, hJ.Qd.Rate, DD, JD, 0)
          },
          UD = () => {
            FD = !1, JD.reset(), sD(0, 0)
          };
        return {
          update: (kD, UD, xD) => {
            FD || (DD.discardPending(), FD = !0);
            const dD = tD(JD, kD, UD, xD, performance.now());
            sD(dD.yawRadPerSec, dD.pitchRadPerSec);
            const uD = DD.drainLookDelta();
            0 === uD.sE && 0 === uD.uE || (0, nJ.p)(rJ.Q.PadLook, hJ.Qd.Gyro, uD.sE, uD.uE, 0)
          },
          release: UD,
          uninstall: UD
        }
      },
      gJ = () => {
        const DD = aJ();
        return null !== DD && 0 !== (RJ(DD) & hJ.Sd.PadSneakToggled)
      },
      vJ = () => {
        const DD = (DD => {
          const JD = DD => function() {
            return (0, fJ.c)(), DD(...arguments)
          };
          return {
            primaryFireDown: JD((DD => (EJ(cJ, hJ.Kd.Down | (DD ? hJ.Kd.Repeat : 0)), 0))),
            primaryFireUp: JD((() => {
              MJ(cJ)
            })),
            altFireDown: JD((() => (YJ(CJ), 0))),
            altFireUp: JD((() => {
              MJ(CJ)
            })),
            jumpDown: JD((() => {
              NJ(VJ)
            })),
            specialActionDown: JD((DD => {
              YJ(KJ[DD])
            })),
            specialActionUp: JD((DD => {
              MJ(KJ[DD])
            })),
            reloadGun: JD((() => {
              NJ(bJ)
            })),
            dropItem: JD((DD => {
              EJ(hJ.Md.Drop, hJ.Kd.Down | (DD ? hJ.Kd.Stack : 0))
            })),
            swapCameraZoom: JD((() => {
              NJ(TJ)
            })),
            zoom: JD((DD => {
              DD ? YJ(iJ) : MJ(iJ)
            })),
            pickBlock: JD((() => (NJ(ZJ), HJ(DD()))))
          }
        })(aJ);
        let JD = !1,
          FD = null;
        const kD = () => {
          var DD;
          null === (DD = FD) || void 0 === DD || DD(), FD = null
        };
        return {
          bodies: () => DD,
          look: oJ(),
          move: (DD, FD) => {
            var sD;
            kD();
            const {
              bits: UD,
              flips: xD
            } = (DD => {
              if (null === DD) return {
                bits: hJ.Nd.Peek,
                flips: 0
              };
              const JD = DD.sneakHeld ? hJ.Nd.SneakHeld : 0;
              return "hold" === DD.mode ? {
                bits: JD | hJ.Nd.SneakHoldMode,
                flips: DD.sneakTogglePressed ? 1 : 0
              } : {
                bits: JD,
                flips: DD.sneakPressed || DD.sneakTogglePressed ? 1 : 0
              }
            })(FD);
            null !== (sD = aJ()) && void 0 !== sD && sD.padMove(DD.x, DD.y, DD.magnitude, DD.headingOffset, (DD => hJ.Nd.Active | (DD.jumpHeld ? hJ.Nd.JumpHeld : 0) | (DD.jumpPressed ? hJ.Nd.JumpPressed : 0) | (DD.running ? hJ.Nd.Running : 0) | (DD.sprintHeld ? hJ.Nd.SprintHeld : 0))(DD) | UD, xD) && (JD = !0), (0, FJ.f)(gJ())
          },
          stopMoving: () => {
            var DD;
            JD && (JD = !(null !== (DD = aJ()) && void 0 !== DD && DD.padMove(0, 0, 0, 0, 0, 0)), kD(), FD = (0, GJ.x)((() => {
              kD(), (0, FJ.f)(gJ())
            })))
          },
          uninstall: kD,
          deviceChanged: DD => {
            var FD;
            "touch" === DD ? ((0, FJ.f)(!1), null !== (FD = aJ()) && void 0 !== FD && FD.padMove(0, 0, 0, 0, hJ.Nd.EndToggle, 0) && (JD = !1)) : "gamepad" === DD && (0, FJ.f)(gJ())
          },
          hasPlayer: () => null !== aJ(),
          isPlayerDead: () => {
            var DD;
            return !1 === (null === (DD = aJ()) || void 0 === DD ? void 0 : DD.localPlayerAlive())
          },
          isReplayMode: () => {
            const DD = aJ();
            return null !== DD && 0 !== (RJ(DD) & hJ.Sd.Replay)
          },
          isFreeCameraOn: () => {
            const DD = aJ();
            return null !== DD && 0 !== (RJ(DD) & hJ.Sd.FreeCam)
          },
          targetsBlock: () => HJ(aJ()),
          selectedSlotEmpty: () => {
            var DD;
            return !(null !== (DD = aJ()) && void 0 !== DD && DD.items.held())
          },
          pickBlockAllowed: () => !!yJ.e.get("creative") && !!yJ.e.get("canPickBlocks"),
          zoomAllowed: () => !!yJ.e.get("canUseZoomKey"),
          scrollHotbar: DD => {
            EJ(hJ.Md.Hotbar, hJ.Kd.Down | (DD > 0 ? hJ.Kd.Next : 0))
          },
          hasFullInventory: BJ.o,
          hasLobbyTab: () => (0, qJ.e)({
            lobbyLeaderboardInfo: yJ.e.get("lobbyLeaderboardInfo"),
            lobbyManage: yJ.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var DD, JD, FD, kD;
            const sD = aJ();
            return {
              holdingGun: !1 !== (null === sD || void 0 === sD ? void 0 : sD.localPlayerAlive()) && "Gun" === (null === sD || void 0 === sD || null === (DD = sD.items.held()) || void 0 === DD || null === (JD = DD.typeObj) || void 0 === JD ? void 0 : JD.type),
              customButtons: null !== (FD = yJ.e.get("customButtons")) && void 0 !== FD ? FD : null,
              touchscreenActionButton: null !== (kD = yJ.e.get("touchscreenActionButton")) && void 0 !== kD ? kD : null
            }
          },
          pressTouchButton: DD => {
            DD ? YJ(mJ) : MJ(mJ)
          }
        }
      },
      PJ = () => {
        const DD = eJ(vJ()),
          JD = (() => {
            let DD = null,
              JD = !1,
              FD = !1;
            return uD.e.register({
              name: "wheel",
              isActive: () => null !== ZD(),
              peek: () => {
                const DD = ZD();
                return DD && VD(DD) ? null : {
                  over: "gameplay",
                  stick: (0, pD.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: kD => {
                var sD;
                const UD = ZD();
                if (!UD) return;
                if (null !== (0, LD.d)([...qD, ...null !== (sD = UD.keptOpenBy) && void 0 !== sD ? sD : []])) return void UD.close();
                const zD = UD.openButton(),
                  jD = eD(kD.frame, (0, pD.g)().swapSticks),
                  tD = VD(UD) ? jD.move : jD.look;
                DD !== UD ? (DD = UD, JD = !bD(kD, zD) || Math.hypot(tD.x, tD.y) >= xD.D, FD = !1) : FD && (FD = !1, bD(kD, zD) && (JD = !1)), UD.aim(tD);
                const yD = (0, dD.l)("menuConfirm"),
                  hD = (0, dD.l)("menuBack");
                return kD.wasPressed(hD) ? (uD.e.consumeButton(hD), void UD.close()) : kD.wasPressed(yD) || kD.wasPressed(zD) ? (uD.e.consumeButton(yD), uD.e.consumeButton(zD), void UD.commit(!1)) : void(JD && bD(kD, zD) && (JD = !1, UD.commit(!0)))
              },
              onDeactivate: () => {
                FD = null !== DD && ZD() === DD, FD || (DD = null, JD = !1)
              }
            })
          })(),
          FD = null;
        return () => {
          DD(), JD(), null === FD || void 0 === FD || FD()
        }
      }
  },
  43900: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      e: () => UD,
      g: () => sD
    });
    let kD = null;

    function sD(DD) {
      kD = DD
    }

    function UD(DD) {
      kD === DD && (kD = null)
    }

    function xD() {
      var DD;
      null === (DD = kD) || void 0 === DD || DD()
    }
  },
  43835: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => cD,
      E: () => qD,
      F: () => bD,
      J: () => SD,
      K: () => fD,
      N: () => rD,
      P: () => CD,
      R: () => iD,
      S: () => yD,
      U: () => YD,
      Y: () => BD,
      _: () => GD,
      ab: () => LD,
      cb: () => nD,
      d: () => sD,
      e: () => KD,
      f: () => mD,
      j: () => TD,
      k: () => eD,
      l: () => hD,
      n: () => VD,
      q: () => ID,
      u: () => ED,
      x: () => ZD
    });
    var kD = FD(3816);
    const sD = {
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

    function UD(DD, JD) {
      return !ArrayBuffer.isView(DD) || DD instanceof DataView ? Array.isArray(DD) ? DD.map((DD => JD(DD))) : DD : Array.from(DD, (DD => JD(DD)))
    }

    function xD(DD) {
      if ("string" !== typeof DD) return DD;
      for (let JD = 0; JD < DD.length; JD++) {
        const FD = DD.charCodeAt(JD);
        if (FD >= 55296 && FD <= 57343) return uD.decode(dD.encode(DD))
      }
      return DD
    }
    const dD = new TextEncoder,
      uD = new TextDecoder;

    function pD(DD) {
      return DD
    }
    let zD;

    function jD(DD) {
      return null === DD || "object" !== typeof DD ? DD : [xD(DD.policy), xD(DD.Vz)]
    }

    function tD(DD) {
      return null === DD || "object" !== typeof DD ? DD : [UD(DD.Ys, pD), UD(DD.mu, pD)]
    }

    function eD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.au), xD(JD.Ru)];
      var JD
    }

    function yD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.id, JD.Ix];
      var JD
    }

    function hD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.Ps, xD(JD.ls), JD.Os, xD(JD.ws), JD.FU, JD.kU, JD.Hu, xD(JD.ou), xD(JD.gu)];
      var JD
    }

    function rD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.Nz, pD), JD.az];
      var JD
    }

    function GD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.Xp, (DD => xD(DD))), xD(JD.wp), JD.Wp];
      var JD
    }

    function BD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [UD(JD.dz, pD), xD(JD.uz), xD(JD.pz), JD.zz];
      var JD
    }

    function LD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.BD), xD(JD.LD)];
      var JD
    }

    function SD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Qp)];
      var JD
    }

    function fD(DD) {
      return xD(DD)
    }

    function nD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.oz), xD(JD.gz), xD(JD.policy), xD(JD.Vz), UD(JD.vz, (DD => xD(DD)))];
      var JD
    }

    function qD(DD) {
      return jD(DD)
    }

    function ID(DD) {
      return jD(DD)
    }

    function cD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Ap)];
      var JD
    }

    function CD(DD) {
      return DD
    }

    function ZD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Yz), xD(JD.Mz)];
      var JD
    }

    function VD(DD) {
      return xD(DD)
    }

    function bD(DD) {
      return tD(DD)
    }

    function TD(DD) {
      return tD(DD)
    }

    function iD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.bz)];
      var JD
    }

    function mD(DD) {
      return (zD ??= (0, kD.g)().map((DD => DD.name)), zD).map((JD => {
        return "string" === typeof(FD = DD[JD]) ? xD(FD) : UD(FD, pD);
        var FD
      }))
    }

    function KD(DD) {
      return xD(DD)
    }

    function ED(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [xD(JD.Uz), xD(JD.xz)];
      var JD
    }

    function YD(DD) {
      return null === (JD = DD) || "object" !== typeof JD ? JD : [JD.Eu, JD.Yu, JD.Mu];
      var JD
    }
  },
  42404: (DD, JD, FD) => {
    function kD(DD) {
      return DD.includes("Leaf Bed")
    }

    function sD(DD) {
      return / Bed(?: Head)?(?:\||$)/.test(DD) && !kD(DD)
    }

    function UD(DD) {
      return DD.includes(" Strongbed")
    }

    function xD(DD) {
      return kD(DD) || sD(DD) || UD(DD)
    }
    FD.d(JD, {
      c: () => xD,
      g: () => kD,
      i: () => UD,
      j: () => sD
    })
  },
  42398: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(42404),
      sD = FD(12684);
    let UD = null;

    function xD() {
      if (null !== UD) return UD;
      const DD = [],
        JD = [],
        FD = [],
        xD = [];
      for (const UD of Object.keys(sD.k))(0, kD.g)(UD) ? DD.push(UD) : (0, kD.j)(UD) && JD.push(UD), (0, kD.i)(UD) && FD.push(UD), (UD.includes(" Bed Head") || UD.includes(" Strongbed Head")) && xD.push(UD);
      return UD = {
        leafBeds: DD,
        woolBeds: JD,
        strongBeds: FD,
        beds: [...DD, ...JD, ...FD],
        bedHeads: xD
      }, UD
    }
    const dD = {
      get leafBeds() {
        return xD().leafBeds
      },
      get woolBeds() {
        return xD().woolBeds
      },
      get strongBeds() {
        return xD().strongBeds
      },
      get beds() {
        return xD().beds
      },
      get bedHeads() {
        return xD().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9259: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      i: () => sD,
      k: () => uD,
      o: () => UD,
      r: () => pD,
      s: () => kD,
      u: () => dD
    });
    let kD = function(DD) {
        return DD[DD.DEFAULT = 0] = "DEFAULT", DD[DD.BOAT = 1] = "BOAT", DD[DD.GLIDER = 2] = "GLIDER", DD[DD.BALLOON = 3] = "BALLOON", DD[DD.SLEEPING = 4] = "SLEEPING", DD[DD.RIDING_MOB = 5] = "RIDING_MOB", DD[DD.CAR = 6] = "CAR", DD[DD.HOVERCRAFT = 7] = "HOVERCRAFT", DD
      }({}),
      sD = function(DD) {
        return DD[DD.WOOD = 0] = "WOOD", DD[DD.OBSIDIAN = 1] = "OBSIDIAN", DD[DD.SPEED = 2] = "SPEED", DD
      }({}),
      UD = function(DD) {
        return DD[DD.WOOD = 0] = "WOOD", DD[DD.IRON = 1] = "IRON", DD[DD.GOLD = 2] = "GOLD", DD[DD.DIAMOND = 3] = "DIAMOND", DD
      }({}),
      xD = function(DD) {
        return DD[DD.YELLOW = 0] = "YELLOW", DD[DD.WHITE = 1] = "WHITE", DD[DD.RED = 2] = "RED", DD[DD.PURPLE = 3] = "PURPLE", DD[DD.PINK = 4] = "PINK", DD[DD.ORANGE = 5] = "ORANGE", DD[DD.MAGENTA = 6] = "MAGENTA", DD[DD.LIME = 7] = "LIME", DD[DD.LIGHT_GRAY = 8] = "LIGHT_GRAY", DD[DD.LIGHT_BLUE = 9] = "LIGHT_BLUE", DD[DD.GREEN = 10] = "GREEN", DD[DD.GRAY = 11] = "GRAY", DD[DD.CYAN = 12] = "CYAN", DD[DD.BROWN = 13] = "BROWN", DD[DD.BLUE = 14] = "BLUE", DD[DD.BLACK = 15] = "BLACK", DD
      }({}),
      dD = function(DD) {
        return DD[DD.ROTATION_1 = 0] = "ROTATION_1", DD[DD.ROTATION_2 = 1] = "ROTATION_2", DD[DD.ROTATION_3 = 2] = "ROTATION_3", DD[DD.ROTATION_4 = 3] = "ROTATION_4", DD
      }({}),
      uD = function(DD) {
        return DD[DD.KART = 0] = "KART", DD[DD.OFF_ROADER = 1] = "OFF_ROADER", DD[DD.CAR = 2] = "CAR", DD[DD.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", DD[DD.ARMORED_CAR = 4] = "ARMORED_CAR", DD[DD.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", DD[DD.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", DD[DD.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", DD
      }({});
    kD.DEFAULT, kD.BOAT, sD.SPEED, kD.GLIDER, UD.DIAMOND, kD.BALLOON, xD.BLACK, kD.SLEEPING, dD.ROTATION_4, kD.RIDING_MOB, kD.CAR, uD.MOONSTONE_MINING_DRILL, kD.HOVERCRAFT;
    let pD = function(DD) {
      return DD[DD.NORMAL = 0] = "NORMAL", DD[DD.GLIDING = 1] = "GLIDING", DD[DD.FLOATING = 2] = "FLOATING", DD
    }({})
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);