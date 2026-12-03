export const id = 285;
export const ids = [285];
export const modules = {
  40232: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => iU,
      e: () => vU
    });
    var tU = FU(3563),
      aU = FU(1789),
      gU = FU(55),
      pU = FU(8141),
      nU = FU(3438),
      NU = FU(1565),
      dU = FU(2400),
      AU = FU(2363),
      oU = FU(1796),
      WU = FU(1424),
      KU = FU(40237),
      xU = FU(1331),
      LU = FU.n(xU),
      eU = FU(1640),
      bU = FU(1712),
      qU = FU(1530),
      CU = FU(1548);
    const vU = "SleepingOverlay";

    function iU() {
      const {
        t: UU
      } = (0, WU.C)(), [uU, FU] = (0, gU.useState)(!1), [xU, iU] = (0, gU.useState)(null), [GU, PU] = (0, gU.useState)(1), [hU, EU] = (0, gU.useState)(!1), [yU, cU] = (0, gU.useState)(!1), zU = (0, gU.useRef)(0), JU = (0, gU.useRef)(!1), SU = (0, gU.useRef)(!1), ZU = (0, gU.useRef)(), jU = (0, gU.useRef)(null);

      function QU() {
        const UU = null !== xU && void 0 !== xU ? xU : "Rested Speed";
        dU.gameBridge.send("wakeUp", yU ? UU : null), jU.current = null, FU(!1), iU(null), PU(1), EU(!1), cU(!1)
      }

      function rU() {
        return !hU && (QU(), !0)
      }
      return (0, aU.d)("PlayerPhysicsTypeUpdate", (UU => {
        UU !== jU.current && (jU.current = UU, UU === pU.o.SLEEPING ? (SU.current || (zU.current = dU.gameBridge.lookup("cameraZoom", null), SU.current = !0), JU.current = !0, dU.gameBridge.send("setCameraZoom", 3), FU(!0), PU(function() {
          for (const UU of dU.gameBridge.lookup("blocksStandingOn", null)) {
            if (KU.d.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
            if (KU.d.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
            if (KU.d.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
          }
          return 1
        }())) : (SU.current = !1, FU(!1), iU(null), PU(1)))
      })), (0, gU.useEffect)((() => () => {
        (0, NU.w)(vU)
      }), []), (0, gU.useEffect)((() => {
        uU ? (0, NU.y)(vU) : ((0, NU.w)(vU), JU.current && (dU.gameBridge.send("setCameraZoom", zU.current), JU.current = !1))
      }), [uU]), (0, qU.v)("overlay", ZU, rU, uU), (0, CU.jsx)(tU.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: uU,
        timeout: 300,
        nodeRef: ZU,
        unmountOnExit: !0,
        children: (0, CU.jsx)("div", {
          ref: ZU,
          onClick: UU => {
            rU() && UU.stopPropagation()
          },
          children: (0, CU.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, CU.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: nU.f.map((uU => (0, CU.jsxs)(sU, {
                restedEffect: uU,
                Uo: xU,
                setChosenRestedEffect: iU,
                children: [(0, CU.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, CU.jsx)(AU.c, {
                    text: [{
                      icon: uU
                    }]
                  }), nU.e[uU].shortName]
                }), (0, CU.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: UU(nU.e[uU].description, {
                    time: nU.e[uU].effectLevelDurations[GU] / 6e4
                  })
                })]
              }, uU)))
            }), (0, CU.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, CU.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, CU.jsxs)(oU.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: UU => {
                  yU ? QU() : (EU(!0), (0, eU.bb)((() => {
                    EU(!1), cU(!0)
                  }), !0)), UU.stopPropagation()
                },
                loading: hU,
                children: [!yU && (0, CU.jsxs)(CU.Fragment, {
                  children: [(0, CU.jsx)(bU.c, {
                    name: "film"
                  }), " ", UU("classicGame:watchAdToGetRestedPerk")]
                }), yU && UU("classicGame:wakeUp")]
              }), (0, CU.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, CU.jsx)("div", {
                  className: LU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === GU
                  }),
                  children: (0, CU.jsx)(AU.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, CU.jsx)("div", {
                  className: LU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === GU
                  }),
                  children: (0, CU.jsx)(AU.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, CU.jsx)("div", {
                  className: LU()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === GU
                  }),
                  children: (0, CU.jsx)(AU.c, {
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
    const sU = (0, gU.memo)((function(UU) {
      let {
        children: uU,
        restedEffect: FU,
        Uo: tU,
        setChosenRestedEffect: aU
      } = UU;
      return FU === tU ? (0, CU.jsx)(oU.r, {
        onClick: UU => {
          UU.stopPropagation()
        },
        children: uU
      }) : (0, CU.jsx)(oU.j, {
        onClick: UU => {
          aU(FU), UU.stopPropagation()
        },
        children: uU
      })
    }))
  },
  44361: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => VU
    });
    var tU = FU(22),
      aU = FU(25),
      gU = FU(5677),
      pU = FU(371),
      nU = FU(1999),
      NU = FU(10132),
      dU = FU(5718),
      AU = FU(10698),
      oU = FU(10167),
      WU = FU(10145),
      KU = FU(10172),
      xU = FU(1727),
      LU = FU(2078),
      eU = FU(10181),
      bU = FU(10656),
      qU = FU(10806),
      CU = FU(10706),
      vU = FU(10809),
      iU = FU(2400),
      sU = FU(10120),
      GU = FU(10736),
      PU = FU(10730),
      hU = FU(10704);
    class EU {
      constructor() {
        this.lostAtMs = null
      }
      update(UU, uU) {
        return UU ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= uU, uU - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class yU {
      constructor(UU, uU) {
        this.press = UU, this.release = uU, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(UU, uU, FU, tU) {
        if (UU && null === this.downAtMs) return this.downAtMs = FU, this.latched = tU, void(this.token = this.press(tU));
        null !== this.downAtMs && (this.latched ? UU && this.end() : !uU && FU - this.downAtMs >= 40 && this.end())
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
    const cU = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      zU = UU => {
        let uU = null;
        const FU = new hU.d,
          tU = () => {
            uU && (((UU, uU, FU) => {
              switch (FU.kind) {
                case "reload":
                  return void uU.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void uU.specialActionUp(FU.action);
                case "customButton":
                  return void iU.gameBridge.send("pressCustomButton", {
                    id: FU.id,
                    down: !1
                  });
                case "touchButton":
                  UU.pressTouchButton(!1)
              }
            })(UU, uU.bodies, uU.action), uU = null)
          },
          gU = (FU, aU, gU, pU) => {
            tU(), uU = {
              action: aU,
              bodies: FU,
              heldBy: gU,
              atMs: pU
            }, ((UU, uU, FU) => {
              switch (FU.kind) {
                case "reload":
                  return uU.reloadGun(), void uU.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void uU.specialActionDown(FU.action);
                case "customButton":
                  return void iU.gameBridge.send("pressCustomButton", {
                    id: FU.id,
                    down: !0
                  });
                case "touchButton":
                  UU.pressTouchButton(!0)
              }
            })(UU, FU, aU)
          };
        return {
          update: (pU, nU, dU, AU) => {
            var WU;
            const KU = (0, GU.k)(UU.contextActionInputs()),
              xU = null !== (WU = KU[0]) && void 0 !== WU ? WU : cU;
            (0, PU.d)((0, GU.h)(xU) ? xU : null);
            const LU = (0, GU.d)(KU);
            (0, PU.g)(LU);
            const eU = (0, NU.k)("actionButton");
            if (LU) {
              const UU = FU.update(nU.wasPressed(eU), nU.isHeld(eU), dU, AU);
              "tap" === UU ? gU(pU, xU, [eU], dU) : "hold" === UU && (oU.b.consumeButton(eU), aU.h.ao(vU.l, KU))
            } else FU.release(), nU.wasPressed(eU) && gU(pU, xU, [eU], dU);
            uU && dU - uU.atMs >= 40 && !uU.heldBy.some((UU => (0, sU.O)(nU.frame.values, UU))) && tU()
          },
          pressPicked: (UU, uU) => {
            gU(UU, uU, [(0, NU.k)("menuConfirm"), (0, NU.k)("actionButton")], performance.now())
          },
          release: () => {
            FU.release(), tU(), (0, PU.d)(null), (0, PU.g)(!1)
          }
        }
      };
    var JU = FU(10113);
    var SU = FU(44354),
      ZU = FU(10754),
      jU = FU(3919),
      QU = FU(10161),
      rU = FU(10837);
    var IU = FU(44350),
      kU = FU(10843),
      BU = FU(44369),
      MU = FU(10828),
      XU = FU(10763),
      RU = FU(10766),
      fU = FU(10773);
    class lU {
      constructor(UU) {
        this.bodies = UU, this.gesture = new hU.d, this.zoomBodies = null
      }
      update(UU, uU, FU, tU, aU) {
        if (!aU) return this.release(), UU.wasPressed(uU);
        if (null !== this.zoomBodies) return UU.isHeld(uU) || this.endZoom(), !1;
        const gU = this.gesture.update(UU.wasPressed(uU), UU.isHeld(uU), FU, tU);
        return "hold" === gU && UU.isHeld(uU) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === gU
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var UU;
        null === (UU = this.zoomBodies) || void 0 === UU || UU.zoom(!1), this.zoomBodies = null
      }
    }
    var OU = FU(10663),
      TU = FU(10712);
    const HU = () => OU.e[(0, WU.i)().tapHoldTime].wheelMs,
      mU = () => ((0, AU.e)(), (0, TU.c)("controllerMenuKey")),
      wU = (UU, uU, FU) => new yU((FU => {
        const tU = UU.bodies();
        return {
          bodies: tU,
          press: uU(tU, FU)
        }
      }), (UU => {
        let {
          bodies: uU,
          press: tU
        } = UU;
        FU(uU, tU)
      })),
      YU = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      VU = UU => {
        const uU = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let FU = YU;
        const AU = new BU.d,
          iU = aU.h.subscribe("appManagerUpdated|activeInputDevice", (uU => {
            UU.deviceChanged(uU)
          }));
        let GU = null,
          PU = 0;
        const yU = () => {
          GU = null, (0, XU.h)(null)
        };
        let cU = !1;
        const TU = new EU,
          VU = UU.look,
          DU = new hU.d,
          Uu = new hU.d,
          uu = zU(UU),
          Fu = aU.h.subscribe(vU.n, (uU => {
            uu.pressPicked(UU.bodies(), uU)
          })),
          tu = wU(UU, ((UU, uU) => UU.primaryFireDown(!uU)), ((UU, uU) => {
            UU.primaryFireUp(uU)
          })),
          au = wU(UU, (UU => UU.altFireDown()), ((UU, uU) => {
            UU.altFireUp(uU)
          }));
        let gu = !1,
          pu = -1 / 0,
          nu = !1,
          Nu = !1;
        const du = (0, bU.b)(sU.gb),
          Au = (0, bU.b)(sU.gb),
          ou = new hU.d;
        let Wu = !1;
        const Ku = new lU((() => UU.bodies())),
          xu = () => {
            du.reset(), Au.reset(), ou.release(), Ku.release(), (0, fU.e)(!1), VU.release(), tu.cancel(), (0, RU.g)(!1), au.cancel(), uu.release(), DU.release(), Uu.release(), yU()
          },
          Lu = function() {
            let tU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            xu(), nu = !1, tU || (gu = !1, FU = YU, Object.assign(uU, {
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
        let eu = !1;
        const bu = function(tU, gU, pU) {
            let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, xU.l)()) return void(eu || (eu = !0, gu = !1, UU.stopMoving()));
            eu = !1;
            const dU = (0, WU.i)(),
              oU = (0, IU.c)(gU, dU.moveDeadzone),
              KU = (0, NU.k)("sprint");
            FU = (0, IU.q)(FU, {
              sprintPressed: tU.wasPressed(KU),
              magnitude: oU.magnitude,
              autoSprint: dU.autoSprint,
              nowMs: pU
            }), uU.running = FU.running, uU.sprintHeld = tU.isHeld(KU), uU.x = oU.x, uU.y = oU.y, uU.magnitude = oU.speed, uU.headingOffset = oU.headingOffset, oU.magnitude > 0 && (!gu || pU - pu >= 1e3) && (pu = pU, aU.h.ao("stickMoved")), gu = oU.magnitude > 0;
            const LU = (0, NU.k)("jump");
            if (uU.jumpHeld = tU.isHeld(LU), uU.jumpPressed = tU.wasPressed(LU), uU.jumpPressed && UU.bodies().jumpDown(), nU) return void UU.move(uU, null);
            const eU = (0, NU.k)("sneak"),
              bU = AU.filter({
                sneakHeld: tU.isHeld(eU),
                sneakPressed: tU.wasPressed(eU),
                sneakTogglePressed: Ku.update(tU, (0, NU.k)("sneakToggle"), pU, HU(), UU.zoomAllowed())
              }, pU);
            UU.move(uU, {
              ...bU,
              mode: dU.sneakMode
            })
          },
          qu = (UU, uU) => {
            const FU = (0, NU.k)("chat");
            if ("off" === (0, WU.i)().quickChat) return void(UU.wasPressed(FU) && (oU.b.consumeButton(FU), aU.h.ao(ZU.d)));
            const tU = DU.update(UU.wasPressed(FU), UU.isHeld(FU), uU, HU());
            "tap" === tU || "hold" === tU && null === (0, LU.d)() ? aU.h.ao(ZU.d) : "hold" === tU && (oU.b.consumeButton(FU), aU.h.ao(CU.p))
          },
          Cu = (uU, FU) => {
            ((UU, uU) => {
              const FU = (0, qU.c)(),
                tU = (0, NU.k)("emoteWheel");
              if ("wheel" === (0, WU.i)().emoteButton) return UU.wasPressed(tU) && (oU.b.consumeButton(tU), aU.h.ao("requestEmoteWheelPadOpen", !0)), (0, qU.c)() !== FU;
              const gU = Uu.update(UU.wasPressed(tU), UU.isHeld(tU), uU, HU());
              return "tap" === gU ? aU.h.ao("requestEmoteRepeatLast") : "hold" === gU && (oU.b.consumeButton(tU), aU.h.ao("requestEmoteWheelPadOpen", !1)), (0, qU.c)() !== FU
            })(uU, FU) || qu(uU, FU), uU.wasPressed((0, NU.k)("inventory")) && (oU.b.consumeButton((0, NU.k)("inventory")), (0, nU.K)(mU(), "inventory", UU.hasFullInventory())), uU.wasPressed((0, NU.k)("pause")) && (oU.b.consumeButton((0, NU.k)("pause")), (0, dU.e)() === pU.q.SOCIAL ? (0, nU.J)(mU(), pU.q.SOCIAL) : (0, nU.f)(mU())), uU.wasPressed((0, NU.k)("leaderboard")) && !(0, gU.e)() && (oU.b.consumeButton((0, NU.k)("leaderboard")), ((UU, uU) => {
              if ("shop" === (0, QU.e)()) return aU.h.ao(rU.i), void(0, nU.J)(UU, pU.q.SHOP, !0);
              (0, nU.L)(UU, uU, (0, jU.t)())
            })(mU(), UU.hasLobbyTab()))
          },
          vu = (uU, FU) => {
            const tU = UU.bodies();
            ((uU, FU) => {
              const tU = (0, NU.k)("attack"),
                aU = uU.wasPressed(tU);
              aU && !tu.isLatched() && (cU = UU.targetsBlock()), tu.update(aU, uU.isHeld(tU), FU, "toggle" === (0, WU.i)().attackMode), tu.isLatched() && cU ? TU.update(UU.targetsBlock(), FU) && tu.unlatch() : TU.reset(), (0, RU.g)(tu.isLatched())
            })(uU, FU), au.update(uU.wasPressed((0, NU.k)("use")), uU.isHeld((0, NU.k)("use")), FU, !1), du.update(uU.isHeld((0, NU.k)("hotbarPrevious")), FU) && UU.scrollHotbar(-1), Au.update(uU.isHeld((0, NU.k)("hotbarNext")), FU) && UU.scrollHotbar(1), ((uU, FU, tU) => {
              const aU = (0, NU.k)("perspective"),
                gU = (0, NU.k)("pickBlock"),
                pU = UU.pickBlockAllowed();
              (0, fU.e)(pU && !Wu && UU.targetsBlock());
              const nU = () => {
                FU.pickBlock() && (Wu = !0, (0, fU.e)(!1))
              };
              if (!pU || gU !== aU) return ou.release(), uU.wasPressed(aU) && FU.swapCameraZoom(), void(pU && uU.wasPressed(gU) && nU());
              const dU = ou.update(uU.wasPressed(gU), uU.isHeld(gU), tU, HU());
              "tap" === dU ? nU() : "hold" === dU && FU.swapCameraZoom()
            })(uU, tU, FU), ((uU, FU, tU) => {
              const aU = (0, NU.k)("drop");
              if (uU.wasPressed(aU)) {
                FU.dropItem(!1);
                const UU = (0, WU.i)();
                "off" !== UU.buttonRepeat && (GU = tU, PU = OU.e[UU.tapHoldTime].dropStackMs, (0, XU.h)(PU))
              }
              null !== GU && (!uU.isHeld(aU) || UU.selectedSlotEmpty() ? yU() : tU - GU >= PU && (yU(), FU.dropItem(!0)))
            })(uU, tU, FU), uu.update(tU, uU, FU, HU()), Cu(uU, FU)
          },
          iu = oU.b.register({
            name: "gameplay",
            isActive: () => {
              const uU = gu && "keyboardMouse" === tU.d.get("activeInputDevice") && !(0, KU.G)(),
                FU = (0, KU.j)() ? [SU.d] : [];
              return ((0, KU.j)() || uU) && (0, eU.f)(FU) && UU.hasPlayer()
            },
            onFrame: UU => {
              const uU = performance.now(),
                FU = (0, WU.i)(),
                tU = (0, IU.u)(UU, (0, IU.i)(FU, (0, NU.k)("pause"), (0, kU.d)().isSupported())),
                aU = (0, IU.e)(tU, FU.swapSticks);
              return (0, KU.j)() ? (nu = !1, (0, eU.f)() ? (Nu = !1, VU.update(aU.look, FU, tU.isHeld((0, NU.k)("use"))), bu(tU, aU.move, uU), void vu(tU, uU)) : (Nu || (Nu = !0, AU.lostToPadScreen(), Lu()), void qu(tU, uU))) : (nu || (xu(), nu = !0), void bu(tU, aU.move, uU))
            },
            onDeactivate: UU => {
              (0, KU.j)() && AU.lostToPadScreen(), Lu(UU)
            },
            onPeekFrame: uU => {
              (0, KU.j)() && (0, eU.f)(SU.j) && UU.hasPlayer() ? bu(uU, (0, IU.e)(uU, (0, WU.i)().swapSticks).move, performance.now(), !0) : Lu()
            }
          }),
          su = (0, SU.h)(UU),
          Gu = (() => {
            const UU = aU.h.subscribe(JU.e, (UU => {
              !UU && (0, KU.j)() && "inGame" === tU.d.get("gameState") && aU.h.ao("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              aU.h.unsubscribe(UU)
            }
          })();
        return () => {
          Lu(), UU.uninstall(), (0, MU.i)(!1), (0, fU.e)(!1), aU.h.unsubscribe(iU), aU.h.unsubscribe(Fu), iu(), su(), Gu(), VU.uninstall()
        }
      }
  },
  44354: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU,
      h: () => eU,
      j: () => KU
    });
    var tU = FU(1565),
      aU = FU(5677),
      gU = FU(10797),
      pU = FU(40232),
      nU = FU(2129),
      NU = FU(1415),
      dU = FU(10181),
      AU = FU(10706),
      oU = FU(10809);
    const WU = {
        emoteWheel: gU.g,
        quickChatWheel: AU.e,
        actionWheel: oU.r
      },
      KU = Object.keys(WU),
      xU = "dead",
      LU = UU => (0, tU.s)().includes(UU),
      eU = UU => {
        const uU = [(0, dU.m)(xU, (() => UU.hasPlayer() && UU.isPlayerDead())), (0, dU.m)("sleeping", (() => LU(pU.e))), (0, dU.m)("turnstile", (() => LU(NU.i))), (0, dU.m)("videoAd", nU.e), (0, dU.m)("replay", (() => (0, aU.e)() || UU.isReplayMode())), (0, dU.m)("freeCamera", (() => UU.isFreeCameraOn())), ...Object.entries(WU).map((UU => {
          let [uU, FU] = UU;
          return (0, dU.m)(uU, FU)
        }))];
        return () => {
          for (const UU of uU) UU()
        }
      }
  },
  44350: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      c: () => NU,
      e: () => nU,
      i: () => AU,
      j: () => pU,
      n: () => gU,
      q: () => dU,
      u: () => oU
    });
    var tU = FU(10120);
    class aU {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(UU, uU, FU) {
        const aU = (0, tU.n)(UU, uU.lookDeadzone);
        if (Math.hypot(aU.x, aU.y) < .9 || Math.abs(aU.x) < Math.abs(aU.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = FU);
        const gU = (pU = uU.lookSensitivityX, Math.min(1, 100 / pU));
        var pU;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (FU - this.fullTiltSinceMs - 250 * gU) / (200 * gU)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const gU = (UU, uU, FU, aU, gU) => {
        let pU = 1;
        return "boost" === FU.lookCurve ? pU = UU.update(uU, FU, gU) : UU.reset(),
          function(UU, uU) {
            let {
              yawBoost: FU = 1,
              aiming: aU = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const gU = (0, tU.m)((0, tU.n)(UU, uU.lookDeadzone), uU.lookCurve),
              pU = 220 * Math.PI / 180,
              nU = aU ? uU.aimLookSensitivity / 100 : 1,
              NU = uU.lookSensitivityX / 100 * nU,
              dU = uU.lookSensitivityY / 100 * nU;
            return {
              yawRadPerSec: gU.x * pU * NU * FU * (uU.invertLookX ? -1 : 1),
              pitchRadPerSec: gU.y * pU * .7 * dU * (uU.invertLookY ? -1 : 1)
            }
          }(uU, FU, {
            yawBoost: pU,
            aiming: aU
          })
      },
      pU = (UU, uU) => {
        const FU = Math.max(0, Math.min(250, uU)) / 1e3;
        return {
          uH: UU.yawRadPerSec * FU,
          nH: UU.pitchRadPerSec * FU
        }
      },
      nU = (UU, uU) => uU ? {
        move: UU.rightStick,
        look: UU.leftStick
      } : {
        move: UU.leftStick,
        look: UU.rightStick
      },
      NU = (UU, uU) => {
        const FU = (0, tU.n)(UU, uU),
          aU = Math.min(1, Math.hypot(FU.x, FU.y));
        return {
          magnitude: aU,
          speed: Math.min(1, aU / .8),
          headingOffset: 0 === aU ? 0 : Math.atan2(FU.x, -FU.y),
          x: FU.x,
          y: FU.y
        }
      },
      dU = (UU, uU) => {
        let {
          sprintPressed: FU,
          magnitude: tU,
          autoSprint: aU,
          nowMs: gU
        } = uU;
        const pU = FU ? gU : UU.latchedAtMs,
          nU = (UU => {
            let {
              running: uU,
              magnitude: FU,
              sprintPressed: tU,
              autoSprint: aU
            } = UU;
            return !(FU < .5) && (!!tU || !!(aU && FU >= .9) || uU)
          })({
            running: UU.running,
            magnitude: tU,
            sprintPressed: gU - pU <= 1e3,
            autoSprint: aU
          });
        return {
          running: nU,
          latchedAtMs: nU ? -1 / 0 : pU
        }
      },
      AU = (UU, uU, FU) => FU && UU.gyroAiming && "button" === UU.gyroActivation && UU.gyroButton !== uU ? UU.gyroButton : null,
      oU = (UU, uU) => uU ? {
        ...UU,
        isHeld: FU => FU !== uU && UU.isHeld(FU),
        wasPressed: FU => FU !== uU && UU.wasPressed(FU),
        wasReleased: FU => FU !== uU && UU.wasReleased(FU),
        value: FU => FU === uU ? 0 : UU.value(FU)
      } : UU
  },
  44369: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      e: () => tU
    });
    const tU = UU => {
      let {
        mode: uU,
        sneakHeld: FU,
        sneakPressed: tU,
        sneakTogglePressed: aU,
        descending: gU,
        canCrouch: pU,
        toggled: nU
      } = UU;
      return pU ? gU ? {
        crouchHeld: FU,
        toggled: !1
      } : "hold" === uU ? {
        crouchHeld: FU,
        toggled: aU ? !nU : nU
      } : {
        crouchHeld: !1,
        toggled: tU || aU ? !nU : nU
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class aU {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(UU, uU) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = uU, this.graceEndsMs = uU + 500);
        const FU = uU < this.graceEndsMs;
        return FU && (UU.sneakPressed || UU.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, uU + 300))), UU.sneakHeld ? FU && UU.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: UU.sneakHeld && !this.ignoringHeld,
          sneakPressed: UU.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: UU.sneakTogglePressed && !FU
        }
      }
    }
  },
  44341: (UU, uU, FU) => {
    FU(10843)
  },
  44344: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => CU
    });
    var tU = FU(25),
      aU = FU(10797),
      gU = FU(10804),
      pU = FU(10132),
      nU = FU(10167),
      NU = FU(10145),
      dU = FU(44350),
      AU = FU(44354),
      oU = FU(10181),
      WU = FU(10120),
      KU = FU(10706),
      xU = FU(10809);
    const LU = [{
        isOpen: aU.h,
        openButton: () => (0, pU.k)("emoteWheel"),
        aim: UU => {
          tU.h.ao("emoteWheelPadAim", UU)
        },
        commit: UU => {
          tU.h.ao("requestEmoteWheelPadCommit", UU)
        },
        close: () => {
          tU.h.ao("requestEmoteWheelClose")
        }
      }, {
        isOpen: KU.e,
        openButton: () => (0, pU.k)("chat"),
        aim: UU => {
          tU.h.ao(KU.g, UU)
        },
        commit: UU => {
          tU.h.ao(KU.n, UU)
        },
        close: () => {
          tU.h.ao(KU.j)
        },
        keptOpenBy: [AU.d]
      }, {
        isOpen: xU.r,
        openButton: () => (0, pU.k)("actionButton"),
        aim: UU => {
          tU.h.ao(xU.b, UU)
        },
        commit: UU => {
          tU.h.ao(xU.h, UU)
        },
        close: () => {
          tU.h.ao(xU.d)
        }
      }],
      eU = () => {
        var UU;
        return null !== (UU = LU.find((UU => UU.isOpen()))) && void 0 !== UU ? UU : null
      },
      bU = UU => (0, pU.L)(UU.openButton()),
      qU = (UU, uU) => !(0, WU.O)(UU.frame.values, uU),
      CU = () => {
        let UU = null,
          uU = !1,
          FU = !1;
        return nU.b.register({
          name: "wheel",
          isActive: () => null !== eU(),
          peek: () => {
            const UU = eU();
            return UU && bU(UU) ? null : {
              over: "gameplay",
              stick: (0, NU.i)().swapSticks ? "right" : "left"
            }
          },
          onFrame: tU => {
            var aU;
            const WU = eU();
            if (!WU) return;
            if (null !== (0, oU.e)([...AU.j, ...null !== (aU = WU.keptOpenBy) && void 0 !== aU ? aU : []])) return void WU.close();
            const KU = WU.openButton(),
              xU = (0, dU.e)(tU.frame, (0, NU.i)().swapSticks),
              LU = bU(WU) ? xU.move : xU.look;
            UU !== WU ? (UU = WU, uU = !qU(tU, KU) || Math.hypot(LU.x, LU.y) >= gU.H, FU = !1) : FU && (FU = !1, qU(tU, KU) && (uU = !1)), WU.aim(LU);
            const CU = (0, pU.k)("menuConfirm"),
              vU = (0, pU.k)("menuBack");
            return tU.wasPressed(vU) ? (nU.b.consumeButton(vU), void WU.close()) : tU.wasPressed(CU) || tU.wasPressed(KU) ? (nU.b.consumeButton(CU), nU.b.consumeButton(KU), void WU.commit(!1)) : void(uU && qU(tU, KU) && (uU = !1, WU.commit(!0)))
          },
          onDeactivate: () => {
            FU = null !== UU && eU() === UU, FU || (UU = null, uU = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);