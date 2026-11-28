export const id = 257;
export const ids = [257];
export const modules = {
  38405: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => wJ,
      c: () => IJ
    });
    var eJ = cJ(3065),
      sJ = cJ(1532),
      nJ = cJ(45),
      WJ = cJ(7537),
      PJ = cJ(3041),
      xJ = cJ(1325),
      FJ = cJ(2085),
      iJ = cJ(2046),
      hJ = cJ(1536),
      SJ = cJ(1201),
      RJ = cJ(38407),
      CJ = cJ(1116),
      tJ = cJ.n(CJ),
      gJ = cJ(1377),
      pJ = cJ(1409),
      qJ = cJ(1308),
      jJ = cJ(1317);
    const IJ = "SleepingOverlay";

    function wJ() {
      const {
        t: JJ
      } = (0, SJ.y)(), [ZJ, cJ] = (0, nJ.useState)(!1), [CJ, wJ] = (0, nJ.useState)(null), [AJ, bJ] = (0, nJ.useState)(1), [EJ, HJ] = (0, nJ.useState)(!1), [aJ, vJ] = (0, nJ.useState)(!1), zJ = (0, nJ.useRef)(0), QJ = (0, nJ.useRef)(!1), VJ = (0, nJ.useRef)(!1), GJ = (0, nJ.useRef)(), kJ = (0, nJ.useRef)(null);

      function dJ() {
        const JJ = null !== CJ && void 0 !== CJ ? CJ : "Rested Speed";
        FJ.gameBridge.send("wakeUp", aJ ? JJ : null), kJ.current = null, cJ(!1), wJ(null), bJ(1), HJ(!1), vJ(!1)
      }

      function MJ() {
        return !EJ && (dJ(), !0)
      }
      return (0, sJ.f)("PlayerPhysicsTypeUpdate", (JJ => {
        JJ !== kJ.current && (kJ.current = JJ, JJ === WJ.o.SLEEPING ? (VJ.current || (zJ.current = FJ.gameBridge.lookup("cameraZoom", null), VJ.current = !0), QJ.current = !0, FJ.gameBridge.send("setCameraZoom", 3), cJ(!0), bJ(function() {
          for (const JJ of FJ.gameBridge.lookup("blocksStandingOn", null)) {
            if (RJ.c.leafBeds.includes(JJ)) return console.log(`Found leaf bed: ${JJ}`), 1;
            if (RJ.c.woolBeds.includes(JJ)) return console.log(`Found woold bed: ${JJ}`), 2;
            if (RJ.c.strongBeds.includes(JJ)) return console.log(`Found strong bed ${JJ}`), 3
          }
          return 1
        }())) : (VJ.current = !1, cJ(!1), wJ(null), bJ(1)))
      })), (0, nJ.useEffect)((() => () => {
        (0, xJ.t)(IJ)
      }), []), (0, nJ.useEffect)((() => {
        ZJ ? (0, xJ.v)(IJ) : ((0, xJ.t)(IJ), QJ.current && (FJ.gameBridge.send("setCameraZoom", zJ.current), QJ.current = !1))
      }), [ZJ]), (0, qJ.r)("overlay", GJ, MJ, ZJ), (0, jJ.jsx)(eJ.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: ZJ,
        timeout: 300,
        nodeRef: GJ,
        unmountOnExit: !0,
        children: (0, jJ.jsx)("div", {
          ref: GJ,
          onClick: JJ => {
            MJ() && JJ.stopPropagation()
          },
          children: (0, jJ.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, jJ.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: PJ.h.map((ZJ => (0, jJ.jsxs)(LJ, {
                restedEffect: ZJ,
                Ci: CJ,
                setChosenRestedEffect: wJ,
                children: [(0, jJ.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, jJ.jsx)(iJ.b, {
                    text: [{
                      icon: ZJ
                    }]
                  }), PJ.g[ZJ].shortName]
                }), (0, jJ.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: JJ(PJ.g[ZJ].description, {
                    time: PJ.g[ZJ].effectLevelDurations[AJ] / 6e4
                  })
                })]
              }, ZJ)))
            }), (0, jJ.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, jJ.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, jJ.jsxs)(hJ.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: JJ => {
                  aJ ? dJ() : (HJ(!0), (0, gJ.db)((() => {
                    HJ(!1), vJ(!0)
                  }), !0)), JJ.stopPropagation()
                },
                loading: EJ,
                children: [!aJ && (0, jJ.jsxs)(jJ.Fragment, {
                  children: [(0, jJ.jsx)(pJ.e, {
                    name: "film"
                  }), " ", JJ("classicGame:watchAdToGetRestedPerk")]
                }), aJ && JJ("classicGame:wakeUp")]
              }), (0, jJ.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, jJ.jsx)("div", {
                  className: tJ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === AJ
                  }),
                  children: (0, jJ.jsx)(iJ.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, jJ.jsx)("div", {
                  className: tJ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === AJ
                  }),
                  children: (0, jJ.jsx)(iJ.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, jJ.jsx)("div", {
                  className: tJ()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === AJ
                  }),
                  children: (0, jJ.jsx)(iJ.b, {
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
    const LJ = (0, nJ.memo)((function(JJ) {
      let {
        children: ZJ,
        restedEffect: cJ,
        Ci: eJ,
        setChosenRestedEffect: sJ
      } = JJ;
      return cJ === eJ ? (0, jJ.jsx)(hJ.o, {
        onClick: JJ => {
          JJ.stopPropagation()
        },
        children: ZJ
      }) : (0, jJ.jsx)(hJ.i, {
        onClick: JJ => {
          sJ(cJ), JJ.stopPropagation()
        },
        children: ZJ
      })
    }))
  },
  42543: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => TJ
    });
    var eJ = cJ(16),
      sJ = cJ(18),
      nJ = cJ(5019),
      WJ = cJ(365),
      PJ = cJ(1748),
      xJ = cJ(9482),
      FJ = cJ(5036),
      iJ = cJ(9999),
      hJ = cJ(9508),
      SJ = cJ(9489),
      RJ = cJ(9514),
      CJ = cJ(1471),
      tJ = cJ(1805),
      gJ = cJ(9519),
      pJ = cJ(9950),
      qJ = cJ(10102),
      jJ = cJ(10017),
      IJ = cJ(10109),
      wJ = cJ(2085),
      LJ = cJ(9473),
      AJ = cJ(10045),
      bJ = cJ(10036),
      EJ = cJ(10008);
    class HJ {
      constructor() {
        this.lostAtMs = null
      }
      update(JJ, ZJ) {
        return JJ ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= ZJ, ZJ - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class aJ {
      constructor(JJ, ZJ) {
        this.press = JJ, this.release = ZJ, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(JJ, ZJ, cJ, eJ) {
        if (JJ && null === this.downAtMs) return this.downAtMs = cJ, this.latched = eJ, void(this.token = this.press(eJ));
        null !== this.downAtMs && (this.latched ? JJ && this.end() : !ZJ && cJ - this.downAtMs >= 40 && this.end())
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
        const JJ = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(JJ)
      }
    }
    const vJ = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      zJ = JJ => {
        let ZJ = null;
        const cJ = new EJ.d,
          eJ = () => {
            ZJ && (((JJ, ZJ, cJ) => {
              switch (cJ.kind) {
                case "reload":
                  return void ZJ.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void ZJ.specialActionUp(cJ.action);
                case "customButton":
                  return void wJ.gameBridge.send("pressCustomButton", {
                    id: cJ.id,
                    down: !1
                  });
                case "touchButton":
                  JJ.pressTouchButton(!1)
              }
            })(JJ, ZJ.bodies, ZJ.action), ZJ = null)
          },
          nJ = (cJ, sJ, nJ, WJ) => {
            eJ(), ZJ = {
              action: sJ,
              bodies: cJ,
              heldBy: nJ,
              atMs: WJ
            }, ((JJ, ZJ, cJ) => {
              switch (cJ.kind) {
                case "reload":
                  return ZJ.reloadGun(), void ZJ.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void ZJ.specialActionDown(cJ.action);
                case "customButton":
                  return void wJ.gameBridge.send("pressCustomButton", {
                    id: cJ.id,
                    down: !0
                  });
                case "touchButton":
                  JJ.pressTouchButton(!0)
              }
            })(JJ, cJ, sJ)
          };
        return {
          update: (WJ, PJ, FJ, iJ) => {
            var SJ;
            const RJ = (0, AJ.n)(JJ.contextActionInputs()),
              CJ = null !== (SJ = RJ[0]) && void 0 !== SJ ? SJ : vJ;
            (0, bJ.c)((0, AJ.i)(CJ) ? CJ : null);
            const tJ = (0, AJ.e)(RJ);
            (0, bJ.d)(tJ);
            const gJ = (0, xJ.g)("actionButton");
            if (tJ) {
              const JJ = cJ.update(PJ.wasPressed(gJ), PJ.isHeld(gJ), FJ, iJ);
              "tap" === JJ ? nJ(WJ, CJ, [gJ], FJ) : "hold" === JJ && (hJ.b.consumeButton(gJ), sJ.j.ph(IJ.h, RJ))
            } else cJ.release(), PJ.wasPressed(gJ) && nJ(WJ, CJ, [gJ], FJ);
            ZJ && FJ - ZJ.atMs >= 40 && !ZJ.heldBy.some((JJ => (0, LJ.I)(PJ.frame.values, JJ))) && eJ()
          },
          pressPicked: (JJ, ZJ) => {
            nJ(JJ, ZJ, [(0, xJ.g)("menuConfirm"), (0, xJ.g)("actionButton")], performance.now())
          },
          release: () => {
            cJ.release(), eJ(), (0, bJ.c)(null), (0, bJ.d)(!1)
          }
        }
      };
    var QJ = cJ(9471);
    var VJ = cJ(42539),
      GJ = cJ(10054),
      kJ = cJ(3511),
      dJ = cJ(9502),
      MJ = cJ(10146);
    var YJ = cJ(42536),
      uJ = cJ(10153),
      OJ = cJ(42552),
      KJ = cJ(10130),
      lJ = cJ(10057),
      NJ = cJ(10061),
      yJ = cJ(10067);
    class DJ {
      constructor(JJ) {
        this.bodies = JJ, this.gesture = new EJ.d, this.zoomBodies = null
      }
      update(JJ, ZJ, cJ, eJ, sJ) {
        if (!sJ) return this.release(), JJ.wasPressed(ZJ);
        if (null !== this.zoomBodies) return JJ.isHeld(ZJ) || this.endZoom(), !1;
        const nJ = this.gesture.update(JJ.wasPressed(ZJ), JJ.isHeld(ZJ), cJ, eJ);
        return "hold" === nJ && JJ.isHeld(ZJ) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === nJ
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var JJ;
        null === (JJ = this.zoomBodies) || void 0 === JJ || JJ.zoom(!1), this.zoomBodies = null
      }
    }
    var BJ = cJ(9959),
      rJ = cJ(10026);
    const mJ = () => BJ.e[(0, SJ.g)().tapHoldTime].wheelMs,
      fJ = () => ((0, iJ.e)(), (0, rJ.d)("controllerMenuKey")),
      XJ = (JJ, ZJ, cJ) => new aJ((cJ => {
        const eJ = JJ.bodies();
        return {
          bodies: eJ,
          press: ZJ(eJ, cJ)
        }
      }), (JJ => {
        let {
          bodies: ZJ,
          press: eJ
        } = JJ;
        cJ(ZJ, eJ)
      })),
      UJ = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      TJ = JJ => {
        const ZJ = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let cJ = UJ;
        const iJ = new OJ.c,
          wJ = sJ.j.subscribe("appManagerUpdated|activeInputDevice", (ZJ => {
            JJ.deviceChanged(ZJ)
          }));
        let AJ = null,
          bJ = 0;
        const aJ = () => {
          AJ = null, (0, lJ.f)(null)
        };
        let vJ = !1;
        const rJ = new HJ,
          TJ = JJ.look,
          oJ = new EJ.d,
          JZ = new EJ.d,
          ZZ = zJ(JJ),
          cZ = sJ.j.subscribe(IJ.i, (ZJ => {
            ZZ.pressPicked(JJ.bodies(), ZJ)
          })),
          eZ = XJ(JJ, ((JJ, ZJ) => JJ.primaryFireDown(!ZJ)), ((JJ, ZJ) => {
            JJ.primaryFireUp(ZJ)
          })),
          sZ = XJ(JJ, (JJ => JJ.altFireDown()), ((JJ, ZJ) => {
            JJ.altFireUp(ZJ)
          }));
        let nZ = !1,
          WZ = -1 / 0,
          PZ = !1,
          xZ = !1;
        const FZ = (0, pJ.b)(LJ.W),
          iZ = (0, pJ.b)(LJ.W),
          hZ = new EJ.d;
        let SZ = !1;
        const RZ = new DJ((() => JJ.bodies())),
          CZ = () => {
            FZ.reset(), iZ.reset(), hZ.release(), RZ.release(), (0, yJ.h)(!1), TJ.release(), eZ.cancel(), (0, NJ.g)(!1), sZ.cancel(), ZZ.release(), oJ.release(), JZ.release(), aJ()
          },
          tZ = function() {
            let eJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            CZ(), PZ = !1, eJ || (nZ = !1, cJ = UJ, Object.assign(ZJ, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), JJ.stopMoving())
          };
        let gZ = !1;
        const pZ = function(eJ, nJ, WJ) {
            let PJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, CJ.g)()) return void(gZ || (gZ = !0, nZ = !1, JJ.stopMoving()));
            gZ = !1;
            const FJ = (0, SJ.g)(),
              hJ = (0, YJ.f)(nJ, FJ.moveDeadzone),
              RJ = (0, xJ.g)("sprint");
            cJ = (0, YJ.p)(cJ, {
              sprintPressed: eJ.wasPressed(RJ),
              magnitude: hJ.magnitude,
              autoSprint: FJ.autoSprint,
              nowMs: WJ
            }), ZJ.running = cJ.running, ZJ.sprintHeld = eJ.isHeld(RJ), ZJ.x = hJ.x, ZJ.y = hJ.y, ZJ.magnitude = hJ.speed, ZJ.headingOffset = hJ.headingOffset, hJ.magnitude > 0 && (!nZ || WJ - WZ >= 1e3) && (WZ = WJ, sJ.j.ph("stickMoved")), nZ = hJ.magnitude > 0;
            const tJ = (0, xJ.g)("jump");
            if (ZJ.jumpHeld = eJ.isHeld(tJ), ZJ.jumpPressed = eJ.wasPressed(tJ), ZJ.jumpPressed && JJ.bodies().jumpDown(), PJ) return void JJ.move(ZJ, null);
            const gJ = (0, xJ.g)("sneak"),
              pJ = iJ.filter({
                sneakHeld: eJ.isHeld(gJ),
                sneakPressed: eJ.wasPressed(gJ),
                sneakTogglePressed: RZ.update(eJ, (0, xJ.g)("sneakToggle"), WJ, mJ(), JJ.zoomAllowed())
              }, WJ);
            JJ.move(ZJ, {
              ...pJ,
              mode: FJ.sneakMode
            })
          },
          qZ = (JJ, ZJ) => {
            const cJ = (0, xJ.g)("chat");
            if ("off" === (0, SJ.g)().quickChat) return void(JJ.wasPressed(cJ) && (hJ.b.consumeButton(cJ), sJ.j.ph(GJ.c)));
            const eJ = oJ.update(JJ.wasPressed(cJ), JJ.isHeld(cJ), ZJ, mJ());
            "tap" === eJ || "hold" === eJ && null === (0, tJ.c)() ? sJ.j.ph(GJ.c) : "hold" === eJ && (hJ.b.consumeButton(cJ), sJ.j.ph(jJ.m))
          },
          jZ = (ZJ, cJ) => {
            ((JJ, ZJ) => {
              const cJ = (0, qJ.c)(),
                eJ = (0, xJ.g)("emoteWheel");
              if ("wheel" === (0, SJ.g)().emoteButton) return JJ.wasPressed(eJ) && (hJ.b.consumeButton(eJ), sJ.j.ph("requestEmoteWheelPadOpen", !0)), (0, qJ.c)() !== cJ;
              const nJ = JZ.update(JJ.wasPressed(eJ), JJ.isHeld(eJ), ZJ, mJ());
              return "tap" === nJ ? sJ.j.ph("requestEmoteRepeatLast") : "hold" === nJ && (hJ.b.consumeButton(eJ), sJ.j.ph("requestEmoteWheelPadOpen", !1)), (0, qJ.c)() !== cJ
            })(ZJ, cJ) || qZ(ZJ, cJ), ZJ.wasPressed((0, xJ.g)("inventory")) && (hJ.b.consumeButton((0, xJ.g)("inventory")), (0, PJ.s)(fJ(), "inventory", JJ.hasFullInventory())), ZJ.wasPressed((0, xJ.g)("pause")) && (hJ.b.consumeButton((0, xJ.g)("pause")), (0, FJ.b)() === WJ.o.SOCIAL ? (0, PJ.p)(fJ(), WJ.o.SOCIAL) : (0, PJ.i)(fJ())), ZJ.wasPressed((0, xJ.g)("leaderboard")) && !(0, nJ.d)() && (hJ.b.consumeButton((0, xJ.g)("leaderboard")), ((JJ, ZJ) => {
              if ("shop" === (0, dJ.c)()) return sJ.j.ph(MJ.h), void(0, PJ.p)(JJ, WJ.o.SHOP, !0);
              (0, PJ.t)(JJ, ZJ, (0, kJ.u)())
            })(fJ(), JJ.hasLobbyTab()))
          },
          IZ = (ZJ, cJ) => {
            const eJ = JJ.bodies();
            ((ZJ, cJ) => {
              const eJ = (0, xJ.g)("attack"),
                sJ = ZJ.wasPressed(eJ);
              sJ && !eZ.isLatched() && (vJ = JJ.targetsBlock()), eZ.update(sJ, ZJ.isHeld(eJ), cJ, "toggle" === (0, SJ.g)().attackMode), eZ.isLatched() && vJ ? rJ.update(JJ.targetsBlock(), cJ) && eZ.unlatch() : rJ.reset(), (0, NJ.g)(eZ.isLatched())
            })(ZJ, cJ), sZ.update(ZJ.wasPressed((0, xJ.g)("use")), ZJ.isHeld((0, xJ.g)("use")), cJ, !1), FZ.update(ZJ.isHeld((0, xJ.g)("hotbarPrevious")), cJ) && JJ.scrollHotbar(-1), iZ.update(ZJ.isHeld((0, xJ.g)("hotbarNext")), cJ) && JJ.scrollHotbar(1), ((ZJ, cJ, eJ) => {
              const sJ = (0, xJ.g)("perspective"),
                nJ = (0, xJ.g)("pickBlock"),
                WJ = JJ.pickBlockAllowed();
              (0, yJ.h)(WJ && !SZ && JJ.targetsBlock());
              const PJ = () => {
                cJ.pickBlock() && (SZ = !0, (0, yJ.h)(!1))
              };
              if (!WJ || nJ !== sJ) return hZ.release(), ZJ.wasPressed(sJ) && cJ.swapCameraZoom(), void(WJ && ZJ.wasPressed(nJ) && PJ());
              const FJ = hZ.update(ZJ.wasPressed(nJ), ZJ.isHeld(nJ), eJ, mJ());
              "tap" === FJ ? PJ() : "hold" === FJ && cJ.swapCameraZoom()
            })(ZJ, eJ, cJ), ((ZJ, cJ, eJ) => {
              const sJ = (0, xJ.g)("drop");
              if (ZJ.wasPressed(sJ)) {
                cJ.dropItem(!1);
                const JJ = (0, SJ.g)();
                "off" !== JJ.buttonRepeat && (AJ = eJ, bJ = BJ.e[JJ.tapHoldTime].dropStackMs, (0, lJ.f)(bJ))
              }
              null !== AJ && (!ZJ.isHeld(sJ) || JJ.selectedSlotEmpty() ? aJ() : eJ - AJ >= bJ && (aJ(), cJ.dropItem(!0)))
            })(ZJ, eJ, cJ), ZZ.update(eJ, ZJ, cJ, mJ()), jZ(ZJ, cJ)
          },
          wZ = hJ.b.register({
            name: "gameplay",
            isActive: () => {
              const ZJ = nZ && "keyboardMouse" === eJ.d.get("activeInputDevice") && !(0, RJ.C)(),
                cJ = (0, RJ.h)() ? [VJ.e] : [];
              return ((0, RJ.h)() || ZJ) && (0, gJ.e)(cJ) && JJ.hasPlayer()
            },
            onFrame: JJ => {
              const ZJ = performance.now(),
                cJ = (0, SJ.g)(),
                eJ = (0, YJ.s)(JJ, (0, YJ.k)(cJ, (0, xJ.g)("pause"), (0, uJ.e)().isSupported())),
                sJ = (0, YJ.g)(eJ, cJ.swapSticks);
              return (0, RJ.h)() ? (PZ = !1, (0, gJ.e)() ? (xZ = !1, TJ.update(sJ.look, cJ, eJ.isHeld((0, xJ.g)("use"))), pZ(eJ, sJ.move, ZJ), void IZ(eJ, ZJ)) : (xZ || (xZ = !0, iJ.lostToPadScreen(), tZ()), void qZ(eJ, ZJ))) : (PZ || (CZ(), PZ = !0), void pZ(eJ, sJ.move, ZJ))
            },
            onDeactivate: JJ => {
              (0, RJ.h)() && iJ.lostToPadScreen(), tZ(JJ)
            },
            onPeekFrame: ZJ => {
              (0, RJ.h)() && (0, gJ.e)(VJ.m) && JJ.hasPlayer() ? pZ(ZJ, (0, YJ.g)(ZJ, (0, SJ.g)().swapSticks).move, performance.now(), !0) : tZ()
            }
          }),
          LZ = (0, VJ.i)(JJ),
          AZ = (() => {
            const JJ = sJ.j.subscribe(QJ.c, (JJ => {
              !JJ && (0, RJ.h)() && "inGame" === eJ.d.get("gameState") && sJ.j.ph("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              sJ.j.unsubscribe(JJ)
            }
          })();
        return () => {
          tZ(), JJ.uninstall(), (0, KJ.d)(!1), (0, yJ.h)(!1), sJ.j.unsubscribe(wJ), sJ.j.unsubscribe(cZ), wZ(), LZ(), AZ(), TJ.uninstall()
        }
      }
  },
  42539: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => CJ,
      i: () => gJ,
      m: () => RJ
    });
    var eJ = cJ(1325),
      sJ = cJ(5019),
      nJ = cJ(10088),
      WJ = cJ(38405),
      PJ = cJ(1858),
      xJ = cJ(1199),
      FJ = cJ(9519),
      iJ = cJ(10017),
      hJ = cJ(10109);
    const SJ = {
        emoteWheel: nJ.c,
        quickChatWheel: iJ.b,
        actionWheel: hJ.m
      },
      RJ = Object.keys(SJ),
      CJ = "dead",
      tJ = JJ => (0, eJ.p)().includes(JJ),
      gJ = JJ => {
        const ZJ = [(0, FJ.i)(CJ, (() => JJ.hasPlayer() && JJ.isPlayerDead())), (0, FJ.i)("sleeping", (() => tJ(WJ.c))), (0, FJ.i)("turnstile", (() => tJ(xJ.e))), (0, FJ.i)("videoAd", PJ.h), (0, FJ.i)("replay", (() => (0, sJ.d)() || JJ.isReplayMode())), (0, FJ.i)("freeCamera", (() => JJ.isFreeCameraOn())), ...Object.entries(SJ).map((JJ => {
          let [ZJ, cJ] = JJ;
          return (0, FJ.i)(ZJ, cJ)
        }))];
        return () => {
          for (const JJ of ZJ) JJ()
        }
      }
  },
  42536: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => xJ,
      g: () => PJ,
      k: () => iJ,
      l: () => WJ,
      m: () => nJ,
      p: () => FJ,
      s: () => hJ
    });
    var eJ = cJ(9473);
    class sJ {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(JJ, ZJ, cJ) {
        const sJ = (0, eJ.k)(JJ, ZJ.lookDeadzone);
        if (Math.hypot(sJ.x, sJ.y) < .9 || Math.abs(sJ.x) < Math.abs(sJ.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = cJ);
        const nJ = (WJ = ZJ.lookSensitivityX, Math.min(1, 100 / WJ));
        var WJ;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (cJ - this.fullTiltSinceMs - 250 * nJ) / (200 * nJ)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const nJ = (JJ, ZJ, cJ, sJ, nJ) => {
        let WJ = 1;
        return "boost" === cJ.lookCurve ? WJ = JJ.update(ZJ, cJ, nJ) : JJ.reset(),
          function(JJ, ZJ) {
            let {
              yawBoost: cJ = 1,
              aiming: sJ = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const nJ = (0, eJ.h)((0, eJ.k)(JJ, ZJ.lookDeadzone), ZJ.lookCurve),
              WJ = 220 * Math.PI / 180,
              PJ = sJ ? ZJ.aimLookSensitivity / 100 : 1,
              xJ = ZJ.lookSensitivityX / 100 * PJ,
              FJ = ZJ.lookSensitivityY / 100 * PJ;
            return {
              yawRadPerSec: nJ.x * WJ * xJ * cJ * (ZJ.invertLookX ? -1 : 1),
              pitchRadPerSec: nJ.y * WJ * .7 * FJ * (ZJ.invertLookY ? -1 : 1)
            }
          }(ZJ, cJ, {
            yawBoost: WJ,
            aiming: sJ
          })
      },
      WJ = (JJ, ZJ) => {
        const cJ = Math.max(0, Math.min(250, ZJ)) / 1e3;
        return {
          YG: JJ.yawRadPerSec * cJ,
          lG: JJ.pitchRadPerSec * cJ
        }
      },
      PJ = (JJ, ZJ) => ZJ ? {
        move: JJ.rightStick,
        look: JJ.leftStick
      } : {
        move: JJ.leftStick,
        look: JJ.rightStick
      },
      xJ = (JJ, ZJ) => {
        const cJ = (0, eJ.k)(JJ, ZJ),
          sJ = Math.min(1, Math.hypot(cJ.x, cJ.y));
        return {
          magnitude: sJ,
          speed: Math.min(1, sJ / .8),
          headingOffset: 0 === sJ ? 0 : Math.atan2(cJ.x, -cJ.y),
          x: cJ.x,
          y: cJ.y
        }
      },
      FJ = (JJ, ZJ) => {
        let {
          sprintPressed: cJ,
          magnitude: eJ,
          autoSprint: sJ,
          nowMs: nJ
        } = ZJ;
        const WJ = cJ ? nJ : JJ.latchedAtMs,
          PJ = (JJ => {
            let {
              running: ZJ,
              magnitude: cJ,
              sprintPressed: eJ,
              autoSprint: sJ
            } = JJ;
            return !(cJ < .5) && (!!eJ || !!(sJ && cJ >= .9) || ZJ)
          })({
            running: JJ.running,
            magnitude: eJ,
            sprintPressed: nJ - WJ <= 1e3,
            autoSprint: sJ
          });
        return {
          running: PJ,
          latchedAtMs: PJ ? -1 / 0 : WJ
        }
      },
      iJ = (JJ, ZJ, cJ) => cJ && JJ.gyroAiming && "button" === JJ.gyroActivation && JJ.gyroButton !== ZJ ? JJ.gyroButton : null,
      hJ = (JJ, ZJ) => ZJ ? {
        ...JJ,
        isHeld: cJ => cJ !== ZJ && JJ.isHeld(cJ),
        wasPressed: cJ => cJ !== ZJ && JJ.wasPressed(cJ),
        wasReleased: cJ => cJ !== ZJ && JJ.wasReleased(cJ),
        value: cJ => cJ === ZJ ? 0 : JJ.value(cJ)
      } : JJ
  },
  42552: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      e: () => eJ
    });
    const eJ = JJ => {
      let {
        mode: ZJ,
        sneakHeld: cJ,
        sneakPressed: eJ,
        sneakTogglePressed: sJ,
        descending: nJ,
        canCrouch: WJ,
        toggled: PJ
      } = JJ;
      return WJ ? nJ ? {
        crouchHeld: cJ,
        toggled: !1
      } : "hold" === ZJ ? {
        crouchHeld: cJ,
        toggled: sJ ? !PJ : PJ
      } : {
        crouchHeld: !1,
        toggled: eJ || sJ ? !PJ : PJ
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class sJ {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(JJ, ZJ) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = ZJ, this.graceEndsMs = ZJ + 500);
        const cJ = ZJ < this.graceEndsMs;
        return cJ && (JJ.sneakPressed || JJ.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, ZJ + 300))), JJ.sneakHeld ? cJ && JJ.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: JJ.sneakHeld && !this.ignoringHeld,
          sneakPressed: JJ.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: JJ.sneakTogglePressed && !cJ
        }
      }
    }
  },
  42523: (JJ, ZJ, cJ) => {
    cJ(10153)
  },
  42527: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => jJ
    });
    var eJ = cJ(18),
      sJ = cJ(10088),
      nJ = cJ(10094),
      WJ = cJ(9482),
      PJ = cJ(9508),
      xJ = cJ(9489),
      FJ = cJ(42536),
      iJ = cJ(42539),
      hJ = cJ(9519),
      SJ = cJ(9473),
      RJ = cJ(10017),
      CJ = cJ(10109);
    const tJ = [{
        isOpen: sJ.g,
        openButton: () => (0, WJ.g)("emoteWheel"),
        aim: JJ => {
          eJ.j.ph("emoteWheelPadAim", JJ)
        },
        commit: JJ => {
          eJ.j.ph("requestEmoteWheelPadCommit", JJ)
        },
        close: () => {
          eJ.j.ph("requestEmoteWheelClose")
        }
      }, {
        isOpen: RJ.b,
        openButton: () => (0, WJ.g)("chat"),
        aim: JJ => {
          eJ.j.ph(RJ.e, JJ)
        },
        commit: JJ => {
          eJ.j.ph(RJ.k, JJ)
        },
        close: () => {
          eJ.j.ph(RJ.h)
        },
        keptOpenBy: [iJ.e]
      }, {
        isOpen: CJ.m,
        openButton: () => (0, WJ.g)("actionButton"),
        aim: JJ => {
          eJ.j.ph(CJ.b, JJ)
        },
        commit: JJ => {
          eJ.j.ph(CJ.f, JJ)
        },
        close: () => {
          eJ.j.ph(CJ.d)
        }
      }],
      gJ = () => {
        var JJ;
        return null !== (JJ = tJ.find((JJ => JJ.isOpen()))) && void 0 !== JJ ? JJ : null
      },
      pJ = JJ => (0, WJ.Q)(JJ.openButton()),
      qJ = (JJ, ZJ) => !(0, SJ.I)(JJ.frame.values, ZJ),
      jJ = () => {
        let JJ = null,
          ZJ = !1,
          cJ = !1;
        return PJ.b.register({
          name: "wheel",
          isActive: () => null !== gJ(),
          peek: () => {
            const JJ = gJ();
            return JJ && pJ(JJ) ? null : {
              over: "gameplay",
              stick: (0, xJ.g)().swapSticks ? "right" : "left"
            }
          },
          onFrame: eJ => {
            var sJ;
            const SJ = gJ();
            if (!SJ) return;
            if (null !== (0, hJ.d)([...iJ.m, ...null !== (sJ = SJ.keptOpenBy) && void 0 !== sJ ? sJ : []])) return void SJ.close();
            const RJ = SJ.openButton(),
              CJ = (0, FJ.g)(eJ.frame, (0, xJ.g)().swapSticks),
              tJ = pJ(SJ) ? CJ.move : CJ.look;
            JJ !== SJ ? (JJ = SJ, ZJ = !qJ(eJ, RJ) || Math.hypot(tJ.x, tJ.y) >= nJ.F, cJ = !1) : cJ && (cJ = !1, qJ(eJ, RJ) && (ZJ = !1)), SJ.aim(tJ);
            const jJ = (0, WJ.g)("menuConfirm"),
              IJ = (0, WJ.g)("menuBack");
            return eJ.wasPressed(IJ) ? (PJ.b.consumeButton(IJ), void SJ.close()) : eJ.wasPressed(jJ) || eJ.wasPressed(RJ) ? (PJ.b.consumeButton(jJ), PJ.b.consumeButton(RJ), void SJ.commit(!1)) : void(ZJ && qJ(eJ, RJ) && (ZJ = !1, SJ.commit(!0)))
          },
          onDeactivate: () => {
            cJ = null !== JJ && gJ() === JJ, cJ || (JJ = null, ZJ = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);