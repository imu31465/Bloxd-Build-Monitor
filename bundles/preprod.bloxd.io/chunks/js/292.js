export const id = 292;
export const ids = [292];
export const modules = {
  40804: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => nP,
      f: () => ZP
    });
    var AP = RP(3626),
      fP = RP(1781),
      sP = RP(71),
      SP = RP(8524),
      GP = RP(3592),
      lP = RP(1548),
      wP = RP(2404),
      IP = RP(2359),
      gP = RP(1784),
      jP = RP(1442),
      vP = RP(40810),
      yP = RP(1337),
      zP = RP.n(yP),
      pP = RP(1630),
      xP = RP(1706),
      LP = RP(1521),
      HP = RP(1536);
    const ZP = "SleepingOverlay";

    function nP() {
      const {
        t: PP
      } = (0, jP.A)(), [JP, RP] = (0, sP.useState)(!1), [yP, nP] = (0, sP.useState)(null), [TP, hP] = (0, sP.useState)(1), [aP, YP] = (0, sP.useState)(!1), [iP, WP] = (0, sP.useState)(!1), mP = (0, sP.useRef)(0), OP = (0, sP.useRef)(!1), rP = (0, sP.useRef)(!1), XP = (0, sP.useRef)(), oP = (0, sP.useRef)(null);

      function NP() {
        const PP = null !== yP && void 0 !== yP ? yP : "Rested Speed";
        wP.gameBridge.send("wakeUp", iP ? PP : null), oP.current = null, RP(!1), nP(null), hP(1), YP(!1), WP(!1)
      }

      function cP() {
        return !aP && (NP(), !0)
      }
      return (0, fP.h)("PlayerPhysicsTypeUpdate", (PP => {
        PP !== oP.current && (oP.current = PP, PP === SP.s.SLEEPING ? (rP.current || (mP.current = wP.gameBridge.lookup("cameraZoom", null), rP.current = !0), OP.current = !0, wP.gameBridge.send("setCameraZoom", 3), RP(!0), hP(function() {
          for (const PP of wP.gameBridge.lookup("blocksStandingOn", null)) {
            if (vP.c.leafBeds.includes(PP)) return console.log(`Found leaf bed: ${PP}`), 1;
            if (vP.c.woolBeds.includes(PP)) return console.log(`Found woold bed: ${PP}`), 2;
            if (vP.c.strongBeds.includes(PP)) return console.log(`Found strong bed ${PP}`), 3
          }
          return 1
        }())) : (rP.current = !1, RP(!1), nP(null), hP(1)))
      })), (0, sP.useEffect)((() => () => {
        (0, lP.p)(ZP)
      }), []), (0, sP.useEffect)((() => {
        JP ? (0, lP.q)(ZP) : ((0, lP.p)(ZP), OP.current && (wP.gameBridge.send("setCameraZoom", mP.current), OP.current = !1))
      }), [JP]), (0, LP.t)("overlay", XP, cP, JP), (0, HP.jsx)(AP.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: JP,
        timeout: 300,
        nodeRef: XP,
        unmountOnExit: !0,
        children: (0, HP.jsx)("div", {
          ref: XP,
          onClick: PP => {
            cP() && PP.stopPropagation()
          },
          children: (0, HP.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, HP.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: GP.g.map((JP => (0, HP.jsxs)(DP, {
                restedEffect: JP,
                pI: yP,
                setChosenRestedEffect: nP,
                children: [(0, HP.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, HP.jsx)(IP.d, {
                    text: [{
                      icon: JP
                    }]
                  }), GP.f[JP].shortName]
                }), (0, HP.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: PP(GP.f[JP].description, {
                    time: GP.f[JP].effectLevelDurations[TP] / 6e4
                  })
                })]
              }, JP)))
            }), (0, HP.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, HP.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, HP.jsxs)(gP.c, {
                className: "SleepingOverlayWakeUpButton",
                onClick: PP => {
                  iP ? NP() : (YP(!0), (0, pP.Q)((() => {
                    YP(!1), WP(!0)
                  }), !0)), PP.stopPropagation()
                },
                loading: aP,
                children: [!iP && (0, HP.jsxs)(HP.Fragment, {
                  children: [(0, HP.jsx)(xP.b, {
                    name: "film"
                  }), " ", PP("classicGame:watchAdToGetRestedPerk")]
                }), iP && PP("classicGame:wakeUp")]
              }), (0, HP.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, HP.jsx)("div", {
                  className: zP()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === TP
                  }),
                  children: (0, HP.jsx)(IP.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, HP.jsx)("div", {
                  className: zP()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === TP
                  }),
                  children: (0, HP.jsx)(IP.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, HP.jsx)("div", {
                  className: zP()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === TP
                  }),
                  children: (0, HP.jsx)(IP.d, {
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
    const DP = (0, sP.memo)((function(PP) {
      let {
        children: JP,
        restedEffect: RP,
        pI: AP,
        setChosenRestedEffect: fP
      } = PP;
      return RP === AP ? (0, HP.jsx)(gP.j, {
        onClick: PP => {
          PP.stopPropagation()
        },
        children: JP
      }) : (0, HP.jsx)(gP.f, {
        onClick: PP => {
          fP(RP), PP.stopPropagation()
        },
        children: JP
      })
    }))
  },
  45110: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => EP
    });
    var AP = RP(16),
      fP = RP(23),
      sP = RP(5797),
      SP = RP(445),
      GP = RP(1993),
      lP = RP(10529),
      wP = RP(5809),
      IP = RP(11032),
      gP = RP(10562),
      jP = RP(10541),
      vP = RP(10571),
      yP = RP(1725),
      zP = RP(2080),
      pP = RP(10573),
      xP = RP(10996),
      LP = RP(11155),
      HP = RP(11046),
      ZP = RP(11164),
      nP = RP(2404),
      DP = RP(10502),
      TP = RP(11077),
      hP = RP(11071),
      aP = RP(11037);
    class YP {
      constructor() {
        this.lostAtMs = null
      }
      update(PP, JP) {
        return PP ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= JP, JP - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class iP {
      constructor(PP, JP) {
        this.press = PP, this.release = JP, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(PP, JP, RP, AP) {
        if (PP && null === this.downAtMs) return this.downAtMs = RP, this.latched = AP, void(this.token = this.press(AP));
        null !== this.downAtMs && (this.latched ? PP && this.end() : !JP && RP - this.downAtMs >= 40 && this.end())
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
        const PP = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(PP)
      }
    }
    const WP = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      mP = PP => {
        let JP = null;
        const RP = new aP.b,
          AP = () => {
            JP && (((PP, JP, RP) => {
              switch (RP.kind) {
                case "reload":
                  return void JP.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void JP.specialActionUp(RP.action);
                case "customButton":
                  return void nP.gameBridge.send("pressCustomButton", {
                    id: RP.id,
                    down: !1
                  });
                case "touchButton":
                  PP.pressTouchButton(!1)
              }
            })(PP, JP.bodies, JP.action), JP = null)
          },
          sP = (RP, fP, sP, SP) => {
            AP(), JP = {
              action: fP,
              bodies: RP,
              heldBy: sP,
              atMs: SP
            }, ((PP, JP, RP) => {
              switch (RP.kind) {
                case "reload":
                  return JP.reloadGun(), void JP.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void JP.specialActionDown(RP.action);
                case "customButton":
                  return void nP.gameBridge.send("pressCustomButton", {
                    id: RP.id,
                    down: !0
                  });
                case "touchButton":
                  PP.pressTouchButton(!0)
              }
            })(PP, RP, fP)
          };
        return {
          update: (SP, GP, wP, IP) => {
            var jP;
            const vP = (0, TP.j)(PP.contextActionInputs()),
              yP = null !== (jP = vP[0]) && void 0 !== jP ? jP : WP;
            (0, hP.b)((0, TP.e)(yP) ? yP : null);
            const zP = (0, TP.b)(vP);
            (0, hP.c)(zP);
            const pP = (0, lP.j)("actionButton");
            if (zP) {
              const PP = RP.update(GP.wasPressed(pP), GP.isHeld(pP), wP, IP);
              "tap" === PP ? sP(SP, yP, [pP], wP) : "hold" === PP && (gP.d.consumeButton(pP), fP.m.lg(ZP.i, vP))
            } else RP.release(), GP.wasPressed(pP) && sP(SP, yP, [pP], wP);
            JP && wP - JP.atMs >= 40 && !JP.heldBy.some((PP => (0, DP.F)(GP.frame.values, PP))) && AP()
          },
          pressPicked: (PP, JP) => {
            sP(PP, JP, [(0, lP.j)("menuConfirm"), (0, lP.j)("actionButton")], performance.now())
          },
          release: () => {
            RP.release(), AP(), (0, hP.b)(null), (0, hP.c)(!1)
          }
        }
      };
    var OP = RP(10498);
    var rP = RP(45106),
      XP = RP(11091),
      oP = RP(3902),
      NP = RP(10556),
      cP = RP(11198);
    var FP = RP(45103),
      kP = RP(11203),
      qP = RP(45117),
      eP = RP(11181),
      dP = RP(11093),
      KP = RP(11099),
      BP = RP(11105);
    class QP {
      constructor(PP) {
        this.bodies = PP, this.gesture = new aP.b, this.zoomBodies = null
      }
      update(PP, JP, RP, AP, fP) {
        if (!fP) return this.release(), PP.wasPressed(JP);
        if (null !== this.zoomBodies) return PP.isHeld(JP) || this.endZoom(), !1;
        const sP = this.gesture.update(PP.wasPressed(JP), PP.isHeld(JP), RP, AP);
        return "hold" === sP && PP.isHeld(JP) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === sP
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var PP;
        null === (PP = this.zoomBodies) || void 0 === PP || PP.zoom(!1), this.zoomBodies = null
      }
    }
    var CP = RP(11002),
      MP = RP(11056);
    const UP = () => CP.c[(0, jP.k)().tapHoldTime].wheelMs,
      tP = () => ((0, IP.b)(), (0, MP.c)("controllerMenuKey")),
      bP = (PP, JP, RP) => new iP((RP => {
        const AP = PP.bodies();
        return {
          bodies: AP,
          press: JP(AP, RP)
        }
      }), (PP => {
        let {
          bodies: JP,
          press: AP
        } = PP;
        RP(JP, AP)
      })),
      VP = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      EP = PP => {
        const JP = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let RP = VP;
        const IP = new qP.e,
          nP = fP.m.subscribe("appManagerUpdated|activeInputDevice", (JP => {
            PP.deviceChanged(JP)
          }));
        let TP = null,
          hP = 0;
        const iP = () => {
          TP = null, (0, dP.d)(null)
        };
        let WP = !1;
        const MP = new YP,
          EP = PP.look,
          uP = new aP.b,
          PJ = new aP.b,
          JJ = mP(PP),
          RJ = fP.m.subscribe(ZP.k, (JP => {
            JJ.pressPicked(PP.bodies(), JP)
          })),
          AJ = bP(PP, ((PP, JP) => PP.primaryFireDown(!JP)), ((PP, JP) => {
            PP.primaryFireUp(JP)
          })),
          fJ = bP(PP, (PP => PP.altFireDown()), ((PP, JP) => {
            PP.altFireUp(JP)
          }));
        let sJ = !1,
          SJ = -1 / 0,
          GJ = !1,
          lJ = !1;
        const wJ = (0, xP.c)(DP.U),
          IJ = (0, xP.c)(DP.U),
          gJ = new aP.b;
        let jJ = !1;
        const vJ = new QP((() => PP.bodies())),
          yJ = () => {
            wJ.reset(), IJ.reset(), gJ.release(), vJ.release(), (0, BP.e)(!1), EP.release(), AJ.cancel(), (0, KP.c)(!1), fJ.cancel(), JJ.release(), uP.release(), PJ.release(), iP()
          },
          zJ = function() {
            let AP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            yJ(), GJ = !1, AP || (sJ = !1, RP = VP, Object.assign(JP, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), PP.stopMoving())
          };
        let pJ = !1;
        const xJ = function(AP, sP, SP) {
            let GP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, yP.j)()) return void(pJ || (pJ = !0, sJ = !1, PP.stopMoving()));
            pJ = !1;
            const wP = (0, jP.k)(),
              gP = (0, FP.e)(sP, wP.moveDeadzone),
              vP = (0, lP.j)("sprint");
            RP = (0, FP.q)(RP, {
              sprintPressed: AP.wasPressed(vP),
              magnitude: gP.magnitude,
              autoSprint: wP.autoSprint,
              nowMs: SP
            }), JP.running = RP.running, JP.sprintHeld = AP.isHeld(vP), JP.x = gP.x, JP.y = gP.y, JP.magnitude = gP.speed, JP.headingOffset = gP.headingOffset, gP.magnitude > 0 && (!sJ || SP - SJ >= 1e3) && (SJ = SP, fP.m.lg("stickMoved")), sJ = gP.magnitude > 0;
            const zP = (0, lP.j)("jump");
            if (JP.jumpHeld = AP.isHeld(zP), JP.jumpPressed = AP.wasPressed(zP), JP.jumpPressed && PP.bodies().jumpDown(), GP) return void PP.move(JP, null);
            const pP = (0, lP.j)("sneak"),
              xP = IP.filter({
                sneakHeld: AP.isHeld(pP),
                sneakPressed: AP.wasPressed(pP),
                sneakTogglePressed: vJ.update(AP, (0, lP.j)("sneakToggle"), SP, UP(), PP.zoomAllowed())
              }, SP);
            PP.move(JP, {
              ...xP,
              mode: wP.sneakMode
            })
          },
          LJ = (PP, JP) => {
            const RP = (0, lP.j)("chat");
            if ("off" === (0, jP.k)().quickChat) return void(PP.wasPressed(RP) && (gP.d.consumeButton(RP), fP.m.lg(XP.c)));
            const AP = uP.update(PP.wasPressed(RP), PP.isHeld(RP), JP, UP());
            "tap" === AP || "hold" === AP && null === (0, zP.b)() ? fP.m.lg(XP.c) : "hold" === AP && (gP.d.consumeButton(RP), fP.m.lg(HP.q))
          },
          HJ = (JP, RP) => {
            ((PP, JP) => {
              const RP = (0, LP.d)(),
                AP = (0, lP.j)("emoteWheel");
              if ("wheel" === (0, jP.k)().emoteButton) return PP.wasPressed(AP) && (gP.d.consumeButton(AP), fP.m.lg("requestEmoteWheelPadOpen", !0)), (0, LP.d)() !== RP;
              const sP = PJ.update(PP.wasPressed(AP), PP.isHeld(AP), JP, UP());
              return "tap" === sP ? fP.m.lg("requestEmoteRepeatLast") : "hold" === sP && (gP.d.consumeButton(AP), fP.m.lg("requestEmoteWheelPadOpen", !1)), (0, LP.d)() !== RP
            })(JP, RP) || LJ(JP, RP), JP.wasPressed((0, lP.j)("inventory")) && (gP.d.consumeButton((0, lP.j)("inventory")), (0, GP.G)(tP(), "inventory", PP.hasFullInventory())), JP.wasPressed((0, lP.j)("pause")) && (gP.d.consumeButton((0, lP.j)("pause")), (0, wP.c)() === SP.r.SOCIAL ? (0, GP.E)(tP(), SP.r.SOCIAL) : (0, GP.h)(tP())), JP.wasPressed((0, lP.j)("leaderboard")) && !(0, sP.e)() && (gP.d.consumeButton((0, lP.j)("leaderboard")), ((PP, JP) => {
              if ("shop" === (0, NP.d)()) return fP.m.lg(cP.m), void(0, GP.E)(PP, SP.r.SHOP, !0);
              (0, GP.K)(PP, JP, (0, oP.x)())
            })(tP(), PP.hasLobbyTab()))
          },
          ZJ = (JP, RP) => {
            const AP = PP.bodies();
            ((JP, RP) => {
              const AP = (0, lP.j)("attack"),
                fP = JP.wasPressed(AP);
              fP && !AJ.isLatched() && (WP = PP.targetsBlock()), AJ.update(fP, JP.isHeld(AP), RP, "toggle" === (0, jP.k)().attackMode), AJ.isLatched() && WP ? MP.update(PP.targetsBlock(), RP) && AJ.unlatch() : MP.reset(), (0, KP.c)(AJ.isLatched())
            })(JP, RP), fJ.update(JP.wasPressed((0, lP.j)("use")), JP.isHeld((0, lP.j)("use")), RP, !1), wJ.update(JP.isHeld((0, lP.j)("hotbarPrevious")), RP) && PP.scrollHotbar(-1), IJ.update(JP.isHeld((0, lP.j)("hotbarNext")), RP) && PP.scrollHotbar(1), ((JP, RP, AP) => {
              const fP = (0, lP.j)("perspective"),
                sP = (0, lP.j)("pickBlock"),
                SP = PP.pickBlockAllowed();
              (0, BP.e)(SP && !jJ && PP.targetsBlock());
              const GP = () => {
                RP.pickBlock() && (jJ = !0, (0, BP.e)(!1))
              };
              if (!SP || sP !== fP) return gJ.release(), JP.wasPressed(fP) && RP.swapCameraZoom(), void(SP && JP.wasPressed(sP) && GP());
              const wP = gJ.update(JP.wasPressed(sP), JP.isHeld(sP), AP, UP());
              "tap" === wP ? GP() : "hold" === wP && RP.swapCameraZoom()
            })(JP, AP, RP), ((JP, RP, AP) => {
              const fP = (0, lP.j)("drop");
              if (JP.wasPressed(fP)) {
                RP.dropItem(!1);
                const PP = (0, jP.k)();
                "off" !== PP.buttonRepeat && (TP = AP, hP = CP.c[PP.tapHoldTime].dropStackMs, (0, dP.d)(hP))
              }
              null !== TP && (!JP.isHeld(fP) || PP.selectedSlotEmpty() ? iP() : AP - TP >= hP && (iP(), RP.dropItem(!0)))
            })(JP, AP, RP), JJ.update(AP, JP, RP, UP()), HJ(JP, RP)
          },
          nJ = gP.d.register({
            name: "gameplay",
            isActive: () => {
              const JP = sJ && "keyboardMouse" === AP.e.get("activeInputDevice") && !(0, vP.L)(),
                RP = (0, vP.j)() ? [rP.b] : [];
              return ((0, vP.j)() || JP) && (0, pP.d)(RP) && PP.hasPlayer()
            },
            onFrame: PP => {
              const JP = performance.now(),
                RP = (0, jP.k)(),
                AP = (0, FP.s)(PP, (0, FP.i)(RP, (0, lP.j)("pause"), (0, kP.d)().isSupported())),
                fP = (0, FP.g)(AP, RP.swapSticks);
              return (0, vP.j)() ? (GJ = !1, (0, pP.d)() ? (lJ = !1, EP.update(fP.look, RP, AP.isHeld((0, lP.j)("use"))), xJ(AP, fP.move, JP), void ZJ(AP, JP)) : (lJ || (lJ = !0, IP.lostToPadScreen(), zJ()), void LJ(AP, JP))) : (GJ || (yJ(), GJ = !0), void xJ(AP, fP.move, JP))
            },
            onDeactivate: PP => {
              (0, vP.j)() && IP.lostToPadScreen(), zJ(PP)
            },
            onPeekFrame: JP => {
              (0, vP.j)() && (0, pP.d)(rP.h) && PP.hasPlayer() ? xJ(JP, (0, FP.g)(JP, (0, jP.k)().swapSticks).move, performance.now(), !0) : zJ()
            }
          }),
          DJ = (0, rP.e)(PP),
          TJ = (() => {
            const PP = fP.m.subscribe(OP.e, (PP => {
              !PP && (0, vP.j)() && "inGame" === AP.e.get("gameState") && fP.m.lg("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              fP.m.unsubscribe(PP)
            }
          })();
        return () => {
          zJ(), PP.uninstall(), (0, eP.h)(!1), (0, BP.e)(!1), fP.m.unsubscribe(nP), fP.m.unsubscribe(RJ), nJ(), DJ(), TJ(), EP.uninstall()
        }
      }
  },
  45106: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => yP,
      e: () => pP,
      h: () => vP
    });
    var AP = RP(1548),
      fP = RP(5797),
      sP = RP(11134),
      SP = RP(40804),
      GP = RP(2133),
      lP = RP(1434),
      wP = RP(10573),
      IP = RP(11046),
      gP = RP(11164);
    const jP = {
        emoteWheel: sP.i,
        quickChatWheel: IP.e,
        actionWheel: gP.o
      },
      vP = Object.keys(jP),
      yP = "dead",
      zP = PP => (0, AP.o)().includes(PP),
      pP = PP => {
        const JP = [(0, wP.i)(yP, (() => PP.hasPlayer() && PP.isPlayerDead())), (0, wP.i)("sleeping", (() => zP(SP.f))), (0, wP.i)("turnstile", (() => zP(lP.j))), (0, wP.i)("videoAd", GP.h), (0, wP.i)("replay", (() => (0, fP.e)() || PP.isReplayMode())), (0, wP.i)("freeCamera", (() => PP.isFreeCameraOn())), ...Object.entries(jP).map((PP => {
          let [JP, RP] = PP;
          return (0, wP.i)(JP, RP)
        }))];
        return () => {
          for (const PP of JP) PP()
        }
      }
  },
  45103: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      e: () => lP,
      g: () => GP,
      i: () => IP,
      k: () => SP,
      m: () => sP,
      q: () => wP,
      s: () => gP
    });
    var AP = RP(10502);
    class fP {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(PP, JP, RP) {
        const fP = (0, AP.i)(PP, JP.lookDeadzone);
        if (Math.hypot(fP.x, fP.y) < .9 || Math.abs(fP.x) < Math.abs(fP.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = RP);
        const sP = (SP = JP.lookSensitivityX, Math.min(1, 100 / SP));
        var SP;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (RP - this.fullTiltSinceMs - 250 * sP) / (200 * sP)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const sP = (PP, JP, RP, fP, sP) => {
        let SP = 1;
        return "boost" === RP.lookCurve ? SP = PP.update(JP, RP, sP) : PP.reset(),
          function(PP, JP) {
            let {
              yawBoost: RP = 1,
              aiming: fP = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const sP = (0, AP.h)((0, AP.i)(PP, JP.lookDeadzone), JP.lookCurve),
              SP = 220 * Math.PI / 180,
              GP = fP ? JP.aimLookSensitivity / 100 : 1,
              lP = JP.lookSensitivityX / 100 * GP,
              wP = JP.lookSensitivityY / 100 * GP;
            return {
              yawRadPerSec: sP.x * SP * lP * RP * (JP.invertLookX ? -1 : 1),
              pitchRadPerSec: sP.y * SP * .7 * wP * (JP.invertLookY ? -1 : 1)
            }
          }(JP, RP, {
            yawBoost: SP,
            aiming: fP
          })
      },
      SP = (PP, JP) => {
        const RP = Math.max(0, Math.min(250, JP)) / 1e3;
        return {
          bK: PP.yawRadPerSec * RP,
          PB: PP.pitchRadPerSec * RP
        }
      },
      GP = (PP, JP) => JP ? {
        move: PP.rightStick,
        look: PP.leftStick
      } : {
        move: PP.leftStick,
        look: PP.rightStick
      },
      lP = (PP, JP) => {
        const RP = (0, AP.i)(PP, JP),
          fP = Math.min(1, Math.hypot(RP.x, RP.y));
        return {
          magnitude: fP,
          speed: Math.min(1, fP / .8),
          headingOffset: 0 === fP ? 0 : Math.atan2(RP.x, -RP.y),
          x: RP.x,
          y: RP.y
        }
      },
      wP = (PP, JP) => {
        let {
          sprintPressed: RP,
          magnitude: AP,
          autoSprint: fP,
          nowMs: sP
        } = JP;
        const SP = RP ? sP : PP.latchedAtMs,
          GP = (PP => {
            let {
              running: JP,
              magnitude: RP,
              sprintPressed: AP,
              autoSprint: fP
            } = PP;
            return !(RP < .5) && (!!AP || !!(fP && RP >= .9) || JP)
          })({
            running: PP.running,
            magnitude: AP,
            sprintPressed: sP - SP <= 1e3,
            autoSprint: fP
          });
        return {
          running: GP,
          latchedAtMs: GP ? -1 / 0 : SP
        }
      },
      IP = (PP, JP, RP) => RP && PP.gyroAiming && "button" === PP.gyroActivation && PP.gyroButton !== JP ? PP.gyroButton : null,
      gP = (PP, JP) => JP ? {
        ...PP,
        isHeld: RP => RP !== JP && PP.isHeld(RP),
        wasPressed: RP => RP !== JP && PP.wasPressed(RP),
        wasReleased: RP => RP !== JP && PP.wasReleased(RP),
        value: RP => RP === JP ? 0 : PP.value(RP)
      } : PP
  },
  45117: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => AP
    });
    const AP = PP => {
      let {
        mode: JP,
        sneakHeld: RP,
        sneakPressed: AP,
        sneakTogglePressed: fP,
        descending: sP,
        canCrouch: SP,
        toggled: GP
      } = PP;
      return SP ? sP ? {
        crouchHeld: RP,
        toggled: !1
      } : "hold" === JP ? {
        crouchHeld: RP,
        toggled: fP ? !GP : GP
      } : {
        crouchHeld: !1,
        toggled: AP || fP ? !GP : GP
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class fP {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(PP, JP) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = JP, this.graceEndsMs = JP + 500);
        const RP = JP < this.graceEndsMs;
        return RP && (PP.sneakPressed || PP.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, JP + 300))), PP.sneakHeld ? RP && PP.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: PP.sneakHeld && !this.ignoringHeld,
          sneakPressed: PP.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: PP.sneakTogglePressed && !RP
        }
      }
    }
  },
  45090: (PP, JP, RP) => {
    RP(11203)
  },
  45095: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => HP
    });
    var AP = RP(23),
      fP = RP(11134),
      sP = RP(11139),
      SP = RP(10529),
      GP = RP(10562),
      lP = RP(10541),
      wP = RP(45103),
      IP = RP(45106),
      gP = RP(10573),
      jP = RP(10502),
      vP = RP(11046),
      yP = RP(11164);
    const zP = [{
        isOpen: fP.k,
        openButton: () => (0, SP.j)("emoteWheel"),
        aim: PP => {
          AP.m.lg("emoteWheelPadAim", PP)
        },
        commit: PP => {
          AP.m.lg("requestEmoteWheelPadCommit", PP)
        },
        close: () => {
          AP.m.lg("requestEmoteWheelClose")
        }
      }, {
        isOpen: vP.e,
        openButton: () => (0, SP.j)("chat"),
        aim: PP => {
          AP.m.lg(vP.i, PP)
        },
        commit: PP => {
          AP.m.lg(vP.n, PP)
        },
        close: () => {
          AP.m.lg(vP.l)
        },
        keptOpenBy: [IP.b]
      }, {
        isOpen: yP.o,
        openButton: () => (0, SP.j)("actionButton"),
        aim: PP => {
          AP.m.lg(yP.c, PP)
        },
        commit: PP => {
          AP.m.lg(yP.g, PP)
        },
        close: () => {
          AP.m.lg(yP.e)
        }
      }],
      pP = () => {
        var PP;
        return null !== (PP = zP.find((PP => PP.isOpen()))) && void 0 !== PP ? PP : null
      },
      xP = PP => (0, SP.U)(PP.openButton()),
      LP = (PP, JP) => !(0, jP.F)(PP.frame.values, JP),
      HP = () => {
        let PP = null,
          JP = !1,
          RP = !1;
        return GP.d.register({
          name: "wheel",
          isActive: () => null !== pP(),
          peek: () => {
            const PP = pP();
            return PP && xP(PP) ? null : {
              over: "gameplay",
              stick: (0, lP.k)().swapSticks ? "right" : "left"
            }
          },
          onFrame: AP => {
            var fP;
            const jP = pP();
            if (!jP) return;
            if (null !== (0, gP.c)([...IP.h, ...null !== (fP = jP.keptOpenBy) && void 0 !== fP ? fP : []])) return void jP.close();
            const vP = jP.openButton(),
              yP = (0, wP.g)(AP.frame, (0, lP.k)().swapSticks),
              zP = xP(jP) ? yP.move : yP.look;
            PP !== jP ? (PP = jP, JP = !LP(AP, vP) || Math.hypot(zP.x, zP.y) >= sP.C, RP = !1) : RP && (RP = !1, LP(AP, vP) && (JP = !1)), jP.aim(zP);
            const HP = (0, SP.j)("menuConfirm"),
              ZP = (0, SP.j)("menuBack");
            return AP.wasPressed(ZP) ? (GP.d.consumeButton(ZP), void jP.close()) : AP.wasPressed(HP) || AP.wasPressed(vP) ? (GP.d.consumeButton(HP), GP.d.consumeButton(vP), void jP.commit(!1)) : void(JP && LP(AP, vP) && (JP = !1, jP.commit(!0)))
          },
          onDeactivate: () => {
            RP = null !== PP && pP() === PP, RP || (PP = null, JP = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);