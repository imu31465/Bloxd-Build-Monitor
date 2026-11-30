export const id = 264;
export const ids = [264];
export const modules = {
  38983: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => xC,
      h: () => EC
    });
    var oC = lC(3333),
      aC = lC(1692),
      PC = lC(81),
      AC = lC(7668),
      KC = lC(3183),
      LC = lC(1438),
      vC = lC(2215),
      bC = lC(2186),
      cC = lC(1700),
      hC = lC(1312),
      kC = lC(38991),
      QC = lC(1214),
      rC = lC.n(QC),
      yC = lC(1523),
      iC = lC(1581),
      XC = lC(1413),
      RC = lC(1431);
    const EC = "SleepingOverlay";

    function xC() {
      const {
        t: CC
      } = (0, hC.E)(), [DC, lC] = (0, PC.useState)(!1), [QC, xC] = (0, PC.useState)(null), [wC, uC] = (0, PC.useState)(1), [jC, SC] = (0, PC.useState)(!1), [BC, sC] = (0, PC.useState)(!1), ZC = (0, PC.useRef)(0), UC = (0, PC.useRef)(!1), TC = (0, PC.useRef)(!1), dC = (0, PC.useRef)(), MC = (0, PC.useRef)(null);

      function IC() {
        const CC = null !== QC && void 0 !== QC ? QC : "Rested Speed";
        vC.gameBridge.send("wakeUp", BC ? CC : null), MC.current = null, lC(!1), xC(null), uC(1), SC(!1), sC(!1)
      }

      function eC() {
        return !jC && (IC(), !0)
      }
      return (0, aC.h)("PlayerPhysicsTypeUpdate", (CC => {
        CC !== MC.current && (MC.current = CC, CC === AC.k.SLEEPING ? (TC.current || (ZC.current = vC.gameBridge.lookup("cameraZoom", null), TC.current = !0), UC.current = !0, vC.gameBridge.send("setCameraZoom", 3), lC(!0), uC(function() {
          for (const CC of vC.gameBridge.lookup("blocksStandingOn", null)) {
            if (kC.c.leafBeds.includes(CC)) return console.log(`Found leaf bed: ${CC}`), 1;
            if (kC.c.woolBeds.includes(CC)) return console.log(`Found woold bed: ${CC}`), 2;
            if (kC.c.strongBeds.includes(CC)) return console.log(`Found strong bed ${CC}`), 3
          }
          return 1
        }())) : (TC.current = !1, lC(!1), xC(null), uC(1)))
      })), (0, PC.useEffect)((() => () => {
        (0, LC.t)(EC)
      }), []), (0, PC.useEffect)((() => {
        DC ? (0, LC.w)(EC) : ((0, LC.t)(EC), UC.current && (vC.gameBridge.send("setCameraZoom", ZC.current), UC.current = !1))
      }), [DC]), (0, XC.r)("overlay", dC, eC, DC), (0, RC.jsx)(oC.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: DC,
        timeout: 300,
        nodeRef: dC,
        unmountOnExit: !0,
        children: (0, RC.jsx)("div", {
          ref: dC,
          onClick: CC => {
            eC() && CC.stopPropagation()
          },
          children: (0, RC.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, RC.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: KC.i.map((DC => (0, RC.jsxs)(nC, {
                restedEffect: DC,
                WK: QC,
                setChosenRestedEffect: xC,
                children: [(0, RC.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, RC.jsx)(bC.b, {
                    text: [{
                      icon: DC
                    }]
                  }), KC.g[DC].shortName]
                }), (0, RC.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: CC(KC.g[DC].description, {
                    time: KC.g[DC].effectLevelDurations[wC] / 6e4
                  })
                })]
              }, DC)))
            }), (0, RC.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, RC.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, RC.jsxs)(cC.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: CC => {
                  BC ? IC() : (SC(!0), (0, yC.ab)((() => {
                    SC(!1), sC(!0)
                  }), !0)), CC.stopPropagation()
                },
                loading: jC,
                children: [!BC && (0, RC.jsxs)(RC.Fragment, {
                  children: [(0, RC.jsx)(iC.b, {
                    name: "film"
                  }), " ", CC("classicGame:watchAdToGetRestedPerk")]
                }), BC && CC("classicGame:wakeUp")]
              }), (0, RC.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, RC.jsx)("div", {
                  className: rC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === wC
                  }),
                  children: (0, RC.jsx)(bC.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, RC.jsx)("div", {
                  className: rC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === wC
                  }),
                  children: (0, RC.jsx)(bC.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, RC.jsx)("div", {
                  className: rC()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === wC
                  }),
                  children: (0, RC.jsx)(bC.b, {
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
    const nC = (0, PC.memo)((function(CC) {
      let {
        children: DC,
        restedEffect: lC,
        WK: oC,
        setChosenRestedEffect: aC
      } = CC;
      return lC === oC ? (0, RC.jsx)(cC.k, {
        onClick: CC => {
          CC.stopPropagation()
        },
        children: DC
      }) : (0, RC.jsx)(cC.h, {
        onClick: CC => {
          aC(lC), CC.stopPropagation()
        },
        children: DC
      })
    }))
  },
  43089: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => NC
    });
    var oC = lC(22),
      aC = lC(29),
      PC = lC(5218),
      AC = lC(368),
      KC = lC(1885),
      LC = lC(9583),
      vC = lC(5251),
      bC = lC(10099),
      cC = lC(9612),
      hC = lC(9589),
      kC = lC(9621),
      QC = lC(1642),
      rC = lC(1934),
      yC = lC(9628),
      iC = lC(10052),
      XC = lC(10196),
      RC = lC(10107),
      EC = lC(10198),
      xC = lC(2215),
      nC = lC(9572),
      wC = lC(10132),
      uC = lC(10130),
      jC = lC(10104);
    class SC {
      constructor() {
        this.lostAtMs = null
      }
      update(CC, DC) {
        return CC ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= DC, DC - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class BC {
      constructor(CC, DC) {
        this.press = CC, this.release = DC, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(CC, DC, lC, oC) {
        if (CC && null === this.downAtMs) return this.downAtMs = lC, this.latched = oC, void(this.token = this.press(oC));
        null !== this.downAtMs && (this.latched ? CC && this.end() : !DC && lC - this.downAtMs >= 40 && this.end())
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
        const CC = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(CC)
      }
    }
    const sC = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      ZC = CC => {
        let DC = null;
        const lC = new jC.b,
          oC = () => {
            DC && (((CC, DC, lC) => {
              switch (lC.kind) {
                case "reload":
                  return void DC.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void DC.specialActionUp(lC.action);
                case "customButton":
                  return void xC.gameBridge.send("pressCustomButton", {
                    id: lC.id,
                    down: !1
                  });
                case "touchButton":
                  CC.pressTouchButton(!1)
              }
            })(CC, DC.bodies, DC.action), DC = null)
          },
          PC = (lC, aC, PC, AC) => {
            oC(), DC = {
              action: aC,
              bodies: lC,
              heldBy: PC,
              atMs: AC
            }, ((CC, DC, lC) => {
              switch (lC.kind) {
                case "reload":
                  return DC.reloadGun(), void DC.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void DC.specialActionDown(lC.action);
                case "customButton":
                  return void xC.gameBridge.send("pressCustomButton", {
                    id: lC.id,
                    down: !0
                  });
                case "touchButton":
                  CC.pressTouchButton(!0)
              }
            })(CC, lC, aC)
          };
        return {
          update: (AC, KC, vC, bC) => {
            var hC;
            const kC = (0, wC.j)(CC.contextActionInputs()),
              QC = null !== (hC = kC[0]) && void 0 !== hC ? hC : sC;
            (0, uC.c)((0, wC.f)(QC) ? QC : null);
            const rC = (0, wC.e)(kC);
            (0, uC.d)(rC);
            const yC = (0, LC.i)("actionButton");
            if (rC) {
              const CC = lC.update(KC.wasPressed(yC), KC.isHeld(yC), vC, bC);
              "tap" === CC ? PC(AC, QC, [yC], vC) : "hold" === CC && (cC.c.consumeButton(yC), aC.h.zb(EC.i, kC))
            } else lC.release(), KC.wasPressed(yC) && PC(AC, QC, [yC], vC);
            DC && vC - DC.atMs >= 40 && !DC.heldBy.some((CC => (0, nC.J)(KC.frame.values, CC))) && oC()
          },
          pressPicked: (CC, DC) => {
            PC(CC, DC, [(0, LC.i)("menuConfirm"), (0, LC.i)("actionButton")], performance.now())
          },
          release: () => {
            lC.release(), oC(), (0, uC.c)(null), (0, uC.d)(!1)
          }
        }
      };
    var UC = lC(9569);
    var TC = lC(43082),
      dC = lC(10139),
      MC = lC(3597),
      IC = lC(9608),
      eC = lC(10232);
    var qC = lC(43075),
      tC = lC(10238),
      FC = lC(43097),
      JC = lC(10216),
      OC = lC(10141),
      VC = lC(10145),
      HC = lC(10154);
    class WC {
      constructor(CC) {
        this.bodies = CC, this.gesture = new jC.b, this.zoomBodies = null
      }
      update(CC, DC, lC, oC, aC) {
        if (!aC) return this.release(), CC.wasPressed(DC);
        if (null !== this.zoomBodies) return CC.isHeld(DC) || this.endZoom(), !1;
        const PC = this.gesture.update(CC.wasPressed(DC), CC.isHeld(DC), lC, oC);
        return "hold" === PC && CC.isHeld(DC) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === PC
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var CC;
        null === (CC = this.zoomBodies) || void 0 === CC || CC.zoom(!1), this.zoomBodies = null
      }
    }
    var mC = lC(10057),
      fC = lC(10118);
    const GC = () => mC.c[(0, hC.k)().tapHoldTime].wheelMs,
      gC = () => ((0, bC.e)(), (0, fC.e)("controllerMenuKey")),
      zC = (CC, DC, lC) => new BC((lC => {
        const oC = CC.bodies();
        return {
          bodies: oC,
          press: DC(oC, lC)
        }
      }), (CC => {
        let {
          bodies: DC,
          press: oC
        } = CC;
        lC(DC, oC)
      })),
      YC = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      NC = CC => {
        const DC = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let lC = YC;
        const bC = new FC.b,
          xC = aC.h.subscribe("appManagerUpdated|activeInputDevice", (DC => {
            CC.deviceChanged(DC)
          }));
        let wC = null,
          uC = 0;
        const BC = () => {
          wC = null, (0, OC.h)(null)
        };
        let sC = !1;
        const fC = new SC,
          NC = CC.look,
          pC = new jC.b,
          CD = new jC.b,
          DD = ZC(CC),
          lD = aC.h.subscribe(EC.k, (DC => {
            DD.pressPicked(CC.bodies(), DC)
          })),
          oD = zC(CC, ((CC, DC) => CC.primaryFireDown(!DC)), ((CC, DC) => {
            CC.primaryFireUp(DC)
          })),
          aD = zC(CC, (CC => CC.altFireDown()), ((CC, DC) => {
            CC.altFireUp(DC)
          }));
        let PD = !1,
          AD = -1 / 0,
          KD = !1,
          LD = !1;
        const vD = (0, iC.e)(nC.$),
          bD = (0, iC.e)(nC.$),
          cD = new jC.b;
        let hD = !1;
        const kD = new WC((() => CC.bodies())),
          QD = () => {
            vD.reset(), bD.reset(), cD.release(), kD.release(), (0, HC.d)(!1), NC.release(), oD.cancel(), (0, VC.g)(!1), aD.cancel(), DD.release(), pC.release(), CD.release(), BC()
          },
          rD = function() {
            let oC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            QD(), KD = !1, oC || (PD = !1, lC = YC, Object.assign(DC, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), CC.stopMoving())
          };
        let yD = !1;
        const iD = function(oC, PC, AC) {
            let KC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, QC.f)()) return void(yD || (yD = !0, PD = !1, CC.stopMoving()));
            yD = !1;
            const vC = (0, hC.k)(),
              cC = (0, qC.g)(PC, vC.moveDeadzone),
              kC = (0, LC.i)("sprint");
            lC = (0, qC.o)(lC, {
              sprintPressed: oC.wasPressed(kC),
              magnitude: cC.magnitude,
              autoSprint: vC.autoSprint,
              nowMs: AC
            }), DC.running = lC.running, DC.sprintHeld = oC.isHeld(kC), DC.x = cC.x, DC.y = cC.y, DC.magnitude = cC.speed, DC.headingOffset = cC.headingOffset, cC.magnitude > 0 && (!PD || AC - AD >= 1e3) && (AD = AC, aC.h.zb("stickMoved")), PD = cC.magnitude > 0;
            const rC = (0, LC.i)("jump");
            if (DC.jumpHeld = oC.isHeld(rC), DC.jumpPressed = oC.wasPressed(rC), DC.jumpPressed && CC.bodies().jumpDown(), KC) return void CC.move(DC, null);
            const yC = (0, LC.i)("sneak"),
              iC = bC.filter({
                sneakHeld: oC.isHeld(yC),
                sneakPressed: oC.wasPressed(yC),
                sneakTogglePressed: kD.update(oC, (0, LC.i)("sneakToggle"), AC, GC(), CC.zoomAllowed())
              }, AC);
            CC.move(DC, {
              ...iC,
              mode: vC.sneakMode
            })
          },
          XD = (CC, DC) => {
            const lC = (0, LC.i)("chat");
            if ("off" === (0, hC.k)().quickChat) return void(CC.wasPressed(lC) && (cC.c.consumeButton(lC), aC.h.zb(dC.c)));
            const oC = pC.update(CC.wasPressed(lC), CC.isHeld(lC), DC, GC());
            "tap" === oC || "hold" === oC && null === (0, rC.b)() ? aC.h.zb(dC.c) : "hold" === oC && (cC.c.consumeButton(lC), aC.h.zb(RC.n))
          },
          RD = (DC, lC) => {
            ((CC, DC) => {
              const lC = (0, XC.c)(),
                oC = (0, LC.i)("emoteWheel");
              if ("wheel" === (0, hC.k)().emoteButton) return CC.wasPressed(oC) && (cC.c.consumeButton(oC), aC.h.zb("requestEmoteWheelPadOpen", !0)), (0, XC.c)() !== lC;
              const PC = CD.update(CC.wasPressed(oC), CC.isHeld(oC), DC, GC());
              return "tap" === PC ? aC.h.zb("requestEmoteRepeatLast") : "hold" === PC && (cC.c.consumeButton(oC), aC.h.zb("requestEmoteWheelPadOpen", !1)), (0, XC.c)() !== lC
            })(DC, lC) || XD(DC, lC), DC.wasPressed((0, LC.i)("inventory")) && (cC.c.consumeButton((0, LC.i)("inventory")), (0, KC.H)(gC(), "inventory", CC.hasFullInventory())), DC.wasPressed((0, LC.i)("pause")) && (cC.c.consumeButton((0, LC.i)("pause")), (0, vC.e)() === AC.n.SOCIAL ? (0, KC.G)(gC(), AC.n.SOCIAL) : (0, KC.f)(gC())), DC.wasPressed((0, LC.i)("leaderboard")) && !(0, PC.g)() && (cC.c.consumeButton((0, LC.i)("leaderboard")), ((CC, DC) => {
              if ("shop" === (0, IC.e)()) return aC.h.zb(eC.m), void(0, KC.G)(CC, AC.n.SHOP, !0);
              (0, KC.L)(CC, DC, (0, MC.m)())
            })(gC(), CC.hasLobbyTab()))
          },
          ED = (DC, lC) => {
            const oC = CC.bodies();
            ((DC, lC) => {
              const oC = (0, LC.i)("attack"),
                aC = DC.wasPressed(oC);
              aC && !oD.isLatched() && (sC = CC.targetsBlock()), oD.update(aC, DC.isHeld(oC), lC, "toggle" === (0, hC.k)().attackMode), oD.isLatched() && sC ? fC.update(CC.targetsBlock(), lC) && oD.unlatch() : fC.reset(), (0, VC.g)(oD.isLatched())
            })(DC, lC), aD.update(DC.wasPressed((0, LC.i)("use")), DC.isHeld((0, LC.i)("use")), lC, !1), vD.update(DC.isHeld((0, LC.i)("hotbarPrevious")), lC) && CC.scrollHotbar(-1), bD.update(DC.isHeld((0, LC.i)("hotbarNext")), lC) && CC.scrollHotbar(1), ((DC, lC, oC) => {
              const aC = (0, LC.i)("perspective"),
                PC = (0, LC.i)("pickBlock"),
                AC = CC.pickBlockAllowed();
              (0, HC.d)(AC && !hD && CC.targetsBlock());
              const KC = () => {
                lC.pickBlock() && (hD = !0, (0, HC.d)(!1))
              };
              if (!AC || PC !== aC) return cD.release(), DC.wasPressed(aC) && lC.swapCameraZoom(), void(AC && DC.wasPressed(PC) && KC());
              const vC = cD.update(DC.wasPressed(PC), DC.isHeld(PC), oC, GC());
              "tap" === vC ? KC() : "hold" === vC && lC.swapCameraZoom()
            })(DC, oC, lC), ((DC, lC, oC) => {
              const aC = (0, LC.i)("drop");
              if (DC.wasPressed(aC)) {
                lC.dropItem(!1);
                const CC = (0, hC.k)();
                "off" !== CC.buttonRepeat && (wC = oC, uC = mC.c[CC.tapHoldTime].dropStackMs, (0, OC.h)(uC))
              }
              null !== wC && (!DC.isHeld(aC) || CC.selectedSlotEmpty() ? BC() : oC - wC >= uC && (BC(), lC.dropItem(!0)))
            })(DC, oC, lC), DD.update(oC, DC, lC, GC()), RD(DC, lC)
          },
          xD = cC.c.register({
            name: "gameplay",
            isActive: () => {
              const DC = PD && "keyboardMouse" === oC.e.get("activeInputDevice") && !(0, kC.K)(),
                lC = (0, kC.k)() ? [TC.d] : [];
              return ((0, kC.k)() || DC) && (0, yC.e)(lC) && CC.hasPlayer()
            },
            onFrame: CC => {
              const DC = performance.now(),
                lC = (0, hC.k)(),
                oC = (0, qC.p)(CC, (0, qC.i)(lC, (0, LC.i)("pause"), (0, tC.b)().isSupported())),
                aC = (0, qC.h)(oC, lC.swapSticks);
              return (0, kC.k)() ? (KD = !1, (0, yC.e)() ? (LD = !1, NC.update(aC.look, lC, oC.isHeld((0, LC.i)("use"))), iD(oC, aC.move, DC), void ED(oC, DC)) : (LD || (LD = !0, bC.lostToPadScreen(), rD()), void XD(oC, DC))) : (KD || (QD(), KD = !0), void iD(oC, aC.move, DC))
            },
            onDeactivate: CC => {
              (0, kC.k)() && bC.lostToPadScreen(), rD(CC)
            },
            onPeekFrame: DC => {
              (0, kC.k)() && (0, yC.e)(TC.g) && CC.hasPlayer() ? iD(DC, (0, qC.h)(DC, (0, hC.k)().swapSticks).move, performance.now(), !0) : rD()
            }
          }),
          nD = (0, TC.e)(CC),
          wD = (() => {
            const CC = aC.h.subscribe(UC.b, (CC => {
              !CC && (0, kC.k)() && "inGame" === oC.e.get("gameState") && aC.h.zb("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              aC.h.unsubscribe(CC)
            }
          })();
        return () => {
          rD(), CC.uninstall(), (0, JC.d)(!1), (0, HC.d)(!1), aC.h.unsubscribe(xC), aC.h.unsubscribe(lD), xD(), nD(), wD(), NC.uninstall()
        }
      }
  },
  43082: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => QC,
      e: () => yC,
      g: () => kC
    });
    var oC = lC(1438),
      aC = lC(5218),
      PC = lC(10181),
      AC = lC(38983),
      KC = lC(1980),
      LC = lC(1304),
      vC = lC(9628),
      bC = lC(10107),
      cC = lC(10198);
    const hC = {
        emoteWheel: PC.g,
        quickChatWheel: bC.d,
        actionWheel: cC.o
      },
      kC = Object.keys(hC),
      QC = "dead",
      rC = CC => (0, oC.r)().includes(CC),
      yC = CC => {
        const DC = [(0, vC.g)(QC, (() => CC.hasPlayer() && CC.isPlayerDead())), (0, vC.g)("sleeping", (() => rC(AC.h))), (0, vC.g)("turnstile", (() => rC(LC.e))), (0, vC.g)("videoAd", KC.c), (0, vC.g)("replay", (() => (0, aC.g)() || CC.isReplayMode())), (0, vC.g)("freeCamera", (() => CC.isFreeCameraOn())), ...Object.entries(hC).map((CC => {
          let [DC, lC] = CC;
          return (0, vC.g)(DC, lC)
        }))];
        return () => {
          for (const CC of DC) CC()
        }
      }
  },
  43075: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      g: () => LC,
      h: () => KC,
      i: () => bC,
      l: () => AC,
      n: () => PC,
      o: () => vC,
      p: () => cC
    });
    var oC = lC(9572);
    class aC {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(CC, DC, lC) {
        const aC = (0, oC.m)(CC, DC.lookDeadzone);
        if (Math.hypot(aC.x, aC.y) < .9 || Math.abs(aC.x) < Math.abs(aC.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = lC);
        const PC = (AC = DC.lookSensitivityX, Math.min(1, 100 / AC));
        var AC;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (lC - this.fullTiltSinceMs - 250 * PC) / (200 * PC)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const PC = (CC, DC, lC, aC, PC) => {
        let AC = 1;
        return "boost" === lC.lookCurve ? AC = CC.update(DC, lC, PC) : CC.reset(),
          function(CC, DC) {
            let {
              yawBoost: lC = 1,
              aiming: aC = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const PC = (0, oC.j)((0, oC.m)(CC, DC.lookDeadzone), DC.lookCurve),
              AC = 220 * Math.PI / 180,
              KC = aC ? DC.aimLookSensitivity / 100 : 1,
              LC = DC.lookSensitivityX / 100 * KC,
              vC = DC.lookSensitivityY / 100 * KC;
            return {
              yawRadPerSec: PC.x * AC * LC * lC * (DC.invertLookX ? -1 : 1),
              pitchRadPerSec: PC.y * AC * .7 * vC * (DC.invertLookY ? -1 : 1)
            }
          }(DC, lC, {
            yawBoost: AC,
            aiming: aC
          })
      },
      AC = (CC, DC) => {
        const lC = Math.max(0, Math.min(250, DC)) / 1e3;
        return {
          mJ: CC.yawRadPerSec * lC,
          GJ: CC.pitchRadPerSec * lC
        }
      },
      KC = (CC, DC) => DC ? {
        move: CC.rightStick,
        look: CC.leftStick
      } : {
        move: CC.leftStick,
        look: CC.rightStick
      },
      LC = (CC, DC) => {
        const lC = (0, oC.m)(CC, DC),
          aC = Math.min(1, Math.hypot(lC.x, lC.y));
        return {
          magnitude: aC,
          speed: Math.min(1, aC / .8),
          headingOffset: 0 === aC ? 0 : Math.atan2(lC.x, -lC.y),
          x: lC.x,
          y: lC.y
        }
      },
      vC = (CC, DC) => {
        let {
          sprintPressed: lC,
          magnitude: oC,
          autoSprint: aC,
          nowMs: PC
        } = DC;
        const AC = lC ? PC : CC.latchedAtMs,
          KC = (CC => {
            let {
              running: DC,
              magnitude: lC,
              sprintPressed: oC,
              autoSprint: aC
            } = CC;
            return !(lC < .5) && (!!oC || !!(aC && lC >= .9) || DC)
          })({
            running: CC.running,
            magnitude: oC,
            sprintPressed: PC - AC <= 1e3,
            autoSprint: aC
          });
        return {
          running: KC,
          latchedAtMs: KC ? -1 / 0 : AC
        }
      },
      bC = (CC, DC, lC) => lC && CC.gyroAiming && "button" === CC.gyroActivation && CC.gyroButton !== DC ? CC.gyroButton : null,
      cC = (CC, DC) => DC ? {
        ...CC,
        isHeld: lC => lC !== DC && CC.isHeld(lC),
        wasPressed: lC => lC !== DC && CC.wasPressed(lC),
        wasReleased: lC => lC !== DC && CC.wasReleased(lC),
        value: lC => lC === DC ? 0 : CC.value(lC)
      } : CC
  },
  43097: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      f: () => oC
    });
    const oC = CC => {
      let {
        mode: DC,
        sneakHeld: lC,
        sneakPressed: oC,
        sneakTogglePressed: aC,
        descending: PC,
        canCrouch: AC,
        toggled: KC
      } = CC;
      return AC ? PC ? {
        crouchHeld: lC,
        toggled: !1
      } : "hold" === DC ? {
        crouchHeld: lC,
        toggled: aC ? !KC : KC
      } : {
        crouchHeld: !1,
        toggled: oC || aC ? !KC : KC
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class aC {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(CC, DC) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = DC, this.graceEndsMs = DC + 500);
        const lC = DC < this.graceEndsMs;
        return lC && (CC.sneakPressed || CC.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, DC + 300))), CC.sneakHeld ? lC && CC.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: CC.sneakHeld && !this.ignoringHeld,
          sneakPressed: CC.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: CC.sneakTogglePressed && !lC
        }
      }
    }
  },
  43067: (CC, DC, lC) => {
    lC(10238)
  },
  43072: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => RC
    });
    var oC = lC(29),
      aC = lC(10181),
      PC = lC(10193),
      AC = lC(9583),
      KC = lC(9612),
      LC = lC(9589),
      vC = lC(43075),
      bC = lC(43082),
      cC = lC(9628),
      hC = lC(9572),
      kC = lC(10107),
      QC = lC(10198);
    const rC = [{
        isOpen: aC.j,
        openButton: () => (0, AC.i)("emoteWheel"),
        aim: CC => {
          oC.h.zb("emoteWheelPadAim", CC)
        },
        commit: CC => {
          oC.h.zb("requestEmoteWheelPadCommit", CC)
        },
        close: () => {
          oC.h.zb("requestEmoteWheelClose")
        }
      }, {
        isOpen: kC.d,
        openButton: () => (0, AC.i)("chat"),
        aim: CC => {
          oC.h.zb(kC.f, CC)
        },
        commit: CC => {
          oC.h.zb(kC.k, CC)
        },
        close: () => {
          oC.h.zb(kC.i)
        },
        keptOpenBy: [bC.d]
      }, {
        isOpen: QC.o,
        openButton: () => (0, AC.i)("actionButton"),
        aim: CC => {
          oC.h.zb(QC.c, CC)
        },
        commit: CC => {
          oC.h.zb(QC.g, CC)
        },
        close: () => {
          oC.h.zb(QC.f)
        }
      }],
      yC = () => {
        var CC;
        return null !== (CC = rC.find((CC => CC.isOpen()))) && void 0 !== CC ? CC : null
      },
      iC = CC => (0, AC.S)(CC.openButton()),
      XC = (CC, DC) => !(0, hC.J)(CC.frame.values, DC),
      RC = () => {
        let CC = null,
          DC = !1,
          lC = !1;
        return KC.c.register({
          name: "wheel",
          isActive: () => null !== yC(),
          peek: () => {
            const CC = yC();
            return CC && iC(CC) ? null : {
              over: "gameplay",
              stick: (0, LC.k)().swapSticks ? "right" : "left"
            }
          },
          onFrame: oC => {
            var aC;
            const hC = yC();
            if (!hC) return;
            if (null !== (0, cC.b)([...bC.g, ...null !== (aC = hC.keptOpenBy) && void 0 !== aC ? aC : []])) return void hC.close();
            const kC = hC.openButton(),
              QC = (0, vC.h)(oC.frame, (0, LC.k)().swapSticks),
              rC = iC(hC) ? QC.move : QC.look;
            CC !== hC ? (CC = hC, DC = !XC(oC, kC) || Math.hypot(rC.x, rC.y) >= PC.y, lC = !1) : lC && (lC = !1, XC(oC, kC) && (DC = !1)), hC.aim(rC);
            const RC = (0, AC.i)("menuConfirm"),
              EC = (0, AC.i)("menuBack");
            return oC.wasPressed(EC) ? (KC.c.consumeButton(EC), void hC.close()) : oC.wasPressed(RC) || oC.wasPressed(kC) ? (KC.c.consumeButton(RC), KC.c.consumeButton(kC), void hC.commit(!1)) : void(DC && XC(oC, kC) && (DC = !1, hC.commit(!0)))
          },
          onDeactivate: () => {
            lC = null !== CC && yC() === CC, lC || (CC = null, DC = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);