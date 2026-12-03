export const id = 285;
export const ids = [285];
export const modules = {
  40070: (II, RI, sI) => {
    sI.d(RI, {
      b: () => xI,
      c: () => bI
    });
    var WI = sI(3552),
      QI = sI(1825),
      TI = sI(73),
      eI = sI(8205),
      gI = sI(3439),
      MI = sI(1587),
      OI = sI(2452),
      lI = sI(2405),
      AI = sI(1829),
      cI = sI(1468),
      zI = sI(40075),
      JI = sI(1368),
      qI = sI.n(JI),
      XI = sI(1672),
      wI = sI(1747),
      EI = sI(1557),
      kI = sI(1575);
    const bI = "SleepingOverlay";

    function xI() {
      const {
        t: II
      } = (0, cI.H)(), [RI, sI] = (0, TI.useState)(!1), [JI, xI] = (0, TI.useState)(null), [HI, pI] = (0, TI.useState)(1), [vI, KI] = (0, TI.useState)(!1), [rI, dI] = (0, TI.useState)(!1), jI = (0, TI.useRef)(0), nI = (0, TI.useRef)(!1), ZI = (0, TI.useRef)(!1), LI = (0, TI.useRef)(), CI = (0, TI.useRef)(null);

      function FI() {
        const II = null !== JI && void 0 !== JI ? JI : "Rested Speed";
        OI.gameBridge.send("wakeUp", rI ? II : null), CI.current = null, sI(!1), xI(null), pI(1), KI(!1), dI(!1)
      }

      function iI() {
        return !vI && (FI(), !0)
      }
      return (0, QI.g)("PlayerPhysicsTypeUpdate", (II => {
        II !== CI.current && (CI.current = II, II === eI.q.SLEEPING ? (ZI.current || (jI.current = OI.gameBridge.lookup("cameraZoom", null), ZI.current = !0), nI.current = !0, OI.gameBridge.send("setCameraZoom", 3), sI(!0), pI(function() {
          for (const II of OI.gameBridge.lookup("blocksStandingOn", null)) {
            if (zI.d.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
            if (zI.d.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
            if (zI.d.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
          }
          return 1
        }())) : (ZI.current = !1, sI(!1), xI(null), pI(1)))
      })), (0, TI.useEffect)((() => () => {
        (0, MI.r)(bI)
      }), []), (0, TI.useEffect)((() => {
        RI ? (0, MI.u)(bI) : ((0, MI.r)(bI), nI.current && (OI.gameBridge.send("setCameraZoom", jI.current), nI.current = !1))
      }), [RI]), (0, EI.s)("overlay", LI, iI, RI), (0, kI.jsx)(WI.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: RI,
        timeout: 300,
        nodeRef: LI,
        unmountOnExit: !0,
        children: (0, kI.jsx)("div", {
          ref: LI,
          onClick: II => {
            iI() && II.stopPropagation()
          },
          children: (0, kI.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, kI.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: gI.h.map((RI => (0, kI.jsxs)(SI, {
                restedEffect: RI,
                RA: JI,
                setChosenRestedEffect: xI,
                children: [(0, kI.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, kI.jsx)(lI.c, {
                    text: [{
                      icon: RI
                    }]
                  }), gI.g[RI].shortName]
                }), (0, kI.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: II(gI.g[RI].description, {
                    time: gI.g[RI].effectLevelDurations[HI] / 6e4
                  })
                })]
              }, RI)))
            }), (0, kI.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, kI.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, kI.jsxs)(AI.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: II => {
                  rI ? FI() : (KI(!0), (0, XI.Z)((() => {
                    KI(!1), dI(!0)
                  }), !0)), II.stopPropagation()
                },
                loading: vI,
                children: [!rI && (0, kI.jsxs)(kI.Fragment, {
                  children: [(0, kI.jsx)(wI.b, {
                    name: "film"
                  }), " ", II("classicGame:watchAdToGetRestedPerk")]
                }), rI && II("classicGame:wakeUp")]
              }), (0, kI.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, kI.jsx)("div", {
                  className: qI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === HI
                  }),
                  children: (0, kI.jsx)(lI.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, kI.jsx)("div", {
                  className: qI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === HI
                  }),
                  children: (0, kI.jsx)(lI.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, kI.jsx)("div", {
                  className: qI()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === HI
                  }),
                  children: (0, kI.jsx)(lI.c, {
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
    const SI = (0, TI.memo)((function(II) {
      let {
        children: RI,
        restedEffect: sI,
        RA: WI,
        setChosenRestedEffect: QI
      } = II;
      return sI === WI ? (0, kI.jsx)(AI.s, {
        onClick: II => {
          II.stopPropagation()
        },
        children: RI
      }) : (0, kI.jsx)(AI.k, {
        onClick: II => {
          QI(sI), II.stopPropagation()
        },
        children: RI
      })
    }))
  },
  44192: (II, RI, sI) => {
    sI.d(RI, {
      e: () => yI
    });
    var WI = sI(30),
      QI = sI(35),
      TI = sI(5626),
      eI = sI(406),
      gI = sI(2068),
      MI = sI(10186),
      OI = sI(5664),
      lI = sI(10695),
      AI = sI(10215),
      cI = sI(10198),
      zI = sI(10217),
      JI = sI(1766),
      qI = sI(2131),
      XI = sI(10224),
      wI = sI(10656),
      EI = sI(10824),
      kI = sI(10707),
      bI = sI(10826),
      xI = sI(2452),
      SI = sI(10173),
      HI = sI(10744),
      pI = sI(10735),
      vI = sI(10698);
    class KI {
      constructor() {
        this.lostAtMs = null
      }
      update(II, RI) {
        return II ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= RI, RI - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class rI {
      constructor(II, RI) {
        this.press = II, this.release = RI, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(II, RI, sI, WI) {
        if (II && null === this.downAtMs) return this.downAtMs = sI, this.latched = WI, void(this.token = this.press(WI));
        null !== this.downAtMs && (this.latched ? II && this.end() : !RI && sI - this.downAtMs >= 40 && this.end())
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
    const dI = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      jI = II => {
        let RI = null;
        const sI = new vI.d,
          WI = () => {
            RI && (((II, RI, sI) => {
              switch (sI.kind) {
                case "reload":
                  return void RI.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void RI.specialActionUp(sI.action);
                case "customButton":
                  return void xI.gameBridge.send("pressCustomButton", {
                    id: sI.id,
                    down: !1
                  });
                case "touchButton":
                  II.pressTouchButton(!1)
              }
            })(II, RI.bodies, RI.action), RI = null)
          },
          TI = (sI, QI, TI, eI) => {
            WI(), RI = {
              action: QI,
              bodies: sI,
              heldBy: TI,
              atMs: eI
            }, ((II, RI, sI) => {
              switch (sI.kind) {
                case "reload":
                  return RI.reloadGun(), void RI.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void RI.specialActionDown(sI.action);
                case "customButton":
                  return void xI.gameBridge.send("pressCustomButton", {
                    id: sI.id,
                    down: !0
                  });
                case "touchButton":
                  II.pressTouchButton(!0)
              }
            })(II, sI, QI)
          };
        return {
          update: (eI, gI, OI, lI) => {
            var cI;
            const zI = (0, HI.o)(II.contextActionInputs()),
              JI = null !== (cI = zI[0]) && void 0 !== cI ? cI : dI;
            (0, pI.d)((0, HI.g)(JI) ? JI : null);
            const qI = (0, HI.c)(zI);
            (0, pI.g)(qI);
            const XI = (0, MI.h)("actionButton");
            if (qI) {
              const II = sI.update(gI.wasPressed(XI), gI.isHeld(XI), OI, lI);
              "tap" === II ? TI(eI, JI, [XI], OI) : "hold" === II && (AI.e.consumeButton(XI), QI.m.QA(bI.k, zI))
            } else sI.release(), gI.wasPressed(XI) && TI(eI, JI, [XI], OI);
            RI && OI - RI.atMs >= 40 && !RI.heldBy.some((II => (0, SI.J)(gI.frame.values, II))) && WI()
          },
          pressPicked: (II, RI) => {
            TI(II, RI, [(0, MI.h)("menuConfirm"), (0, MI.h)("actionButton")], performance.now())
          },
          release: () => {
            sI.release(), WI(), (0, pI.d)(null), (0, pI.g)(!1)
          }
        }
      };
    var nI = sI(10165);
    var ZI = sI(44189),
      LI = sI(10761),
      CI = sI(3878),
      FI = sI(10213),
      iI = sI(10848);
    var mI = sI(44187),
      VI = sI(10856),
      DI = sI(44194),
      BI = sI(10838),
      tI = sI(10770),
      fI = sI(10774),
      YI = sI(10780);
    class UI {
      constructor(II) {
        this.bodies = II, this.gesture = new vI.d, this.zoomBodies = null
      }
      update(II, RI, sI, WI, QI) {
        if (!QI) return this.release(), II.wasPressed(RI);
        if (null !== this.zoomBodies) return II.isHeld(RI) || this.endZoom(), !1;
        const TI = this.gesture.update(II.wasPressed(RI), II.isHeld(RI), sI, WI);
        return "hold" === TI && II.isHeld(RI) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === TI
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var II;
        null === (II = this.zoomBodies) || void 0 === II || II.zoom(!1), this.zoomBodies = null
      }
    }
    var GI = sI(10659),
      uI = sI(10721);
    const NI = () => GI.e[(0, cI.g)().tapHoldTime].wheelMs,
      aI = () => ((0, lI.e)(), (0, uI.c)("controllerMenuKey")),
      oI = (II, RI, sI) => new rI((sI => {
        const WI = II.bodies();
        return {
          bodies: WI,
          press: RI(WI, sI)
        }
      }), (II => {
        let {
          bodies: RI,
          press: WI
        } = II;
        sI(RI, WI)
      })),
      PI = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      yI = II => {
        const RI = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let sI = PI;
        const lI = new DI.c,
          xI = QI.m.subscribe("appManagerUpdated|activeInputDevice", (RI => {
            II.deviceChanged(RI)
          }));
        let HI = null,
          pI = 0;
        const rI = () => {
          HI = null, (0, tI.g)(null)
        };
        let dI = !1;
        const uI = new KI,
          yI = II.look,
          hI = new vI.d,
          IR = new vI.d,
          RR = jI(II),
          sR = QI.m.subscribe(bI.m, (RI => {
            RR.pressPicked(II.bodies(), RI)
          })),
          WR = oI(II, ((II, RI) => II.primaryFireDown(!RI)), ((II, RI) => {
            II.primaryFireUp(RI)
          })),
          QR = oI(II, (II => II.altFireDown()), ((II, RI) => {
            II.altFireUp(RI)
          }));
        let TR = !1,
          eR = -1 / 0,
          gR = !1,
          MR = !1;
        const OR = (0, wI.b)(SI.ab),
          lR = (0, wI.b)(SI.ab),
          AR = new vI.d;
        let cR = !1;
        const zR = new UI((() => II.bodies())),
          JR = () => {
            OR.reset(), lR.reset(), AR.release(), zR.release(), (0, YI.d)(!1), yI.release(), WR.cancel(), (0, fI.f)(!1), QR.cancel(), RR.release(), hI.release(), IR.release(), rI()
          },
          qR = function() {
            let WI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            JR(), gR = !1, WI || (TR = !1, sI = PI, Object.assign(RI, {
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
        let XR = !1;
        const wR = function(WI, TI, eI) {
            let gI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, JI.g)()) return void(XR || (XR = !0, TR = !1, II.stopMoving()));
            XR = !1;
            const OI = (0, cI.g)(),
              AI = (0, mI.d)(TI, OI.moveDeadzone),
              zI = (0, MI.h)("sprint");
            sI = (0, mI.q)(sI, {
              sprintPressed: WI.wasPressed(zI),
              magnitude: AI.magnitude,
              autoSprint: OI.autoSprint,
              nowMs: eI
            }), RI.running = sI.running, RI.sprintHeld = WI.isHeld(zI), RI.x = AI.x, RI.y = AI.y, RI.magnitude = AI.speed, RI.headingOffset = AI.headingOffset, AI.magnitude > 0 && (!TR || eI - eR >= 1e3) && (eR = eI, QI.m.QA("stickMoved")), TR = AI.magnitude > 0;
            const qI = (0, MI.h)("jump");
            if (RI.jumpHeld = WI.isHeld(qI), RI.jumpPressed = WI.wasPressed(qI), RI.jumpPressed && II.bodies().jumpDown(), gI) return void II.move(RI, null);
            const XI = (0, MI.h)("sneak"),
              wI = lI.filter({
                sneakHeld: WI.isHeld(XI),
                sneakPressed: WI.wasPressed(XI),
                sneakTogglePressed: zR.update(WI, (0, MI.h)("sneakToggle"), eI, NI(), II.zoomAllowed())
              }, eI);
            II.move(RI, {
              ...wI,
              mode: OI.sneakMode
            })
          },
          ER = (II, RI) => {
            const sI = (0, MI.h)("chat");
            if ("off" === (0, cI.g)().quickChat) return void(II.wasPressed(sI) && (AI.e.consumeButton(sI), QI.m.QA(LI.e)));
            const WI = hI.update(II.wasPressed(sI), II.isHeld(sI), RI, NI());
            "tap" === WI || "hold" === WI && null === (0, qI.c)() ? QI.m.QA(LI.e) : "hold" === WI && (AI.e.consumeButton(sI), QI.m.QA(kI.l))
          },
          kR = (RI, sI) => {
            ((II, RI) => {
              const sI = (0, EI.d)(),
                WI = (0, MI.h)("emoteWheel");
              if ("wheel" === (0, cI.g)().emoteButton) return II.wasPressed(WI) && (AI.e.consumeButton(WI), QI.m.QA("requestEmoteWheelPadOpen", !0)), (0, EI.d)() !== sI;
              const TI = IR.update(II.wasPressed(WI), II.isHeld(WI), RI, NI());
              return "tap" === TI ? QI.m.QA("requestEmoteRepeatLast") : "hold" === TI && (AI.e.consumeButton(WI), QI.m.QA("requestEmoteWheelPadOpen", !1)), (0, EI.d)() !== sI
            })(RI, sI) || ER(RI, sI), RI.wasPressed((0, MI.h)("inventory")) && (AI.e.consumeButton((0, MI.h)("inventory")), (0, gI.E)(aI(), "inventory", II.hasFullInventory())), RI.wasPressed((0, MI.h)("pause")) && (AI.e.consumeButton((0, MI.h)("pause")), (0, OI.e)() === eI.p.SOCIAL ? (0, gI.D)(aI(), eI.p.SOCIAL) : (0, gI.d)(aI())), RI.wasPressed((0, MI.h)("leaderboard")) && !(0, TI.e)() && (AI.e.consumeButton((0, MI.h)("leaderboard")), ((II, RI) => {
              if ("shop" === (0, FI.b)()) return QI.m.QA(iI.g), void(0, gI.D)(II, eI.p.SHOP, !0);
              (0, gI.G)(II, RI, (0, CI.s)())
            })(aI(), II.hasLobbyTab()))
          },
          bR = (RI, sI) => {
            const WI = II.bodies();
            ((RI, sI) => {
              const WI = (0, MI.h)("attack"),
                QI = RI.wasPressed(WI);
              QI && !WR.isLatched() && (dI = II.targetsBlock()), WR.update(QI, RI.isHeld(WI), sI, "toggle" === (0, cI.g)().attackMode), WR.isLatched() && dI ? uI.update(II.targetsBlock(), sI) && WR.unlatch() : uI.reset(), (0, fI.f)(WR.isLatched())
            })(RI, sI), QR.update(RI.wasPressed((0, MI.h)("use")), RI.isHeld((0, MI.h)("use")), sI, !1), OR.update(RI.isHeld((0, MI.h)("hotbarPrevious")), sI) && II.scrollHotbar(-1), lR.update(RI.isHeld((0, MI.h)("hotbarNext")), sI) && II.scrollHotbar(1), ((RI, sI, WI) => {
              const QI = (0, MI.h)("perspective"),
                TI = (0, MI.h)("pickBlock"),
                eI = II.pickBlockAllowed();
              (0, YI.d)(eI && !cR && II.targetsBlock());
              const gI = () => {
                sI.pickBlock() && (cR = !0, (0, YI.d)(!1))
              };
              if (!eI || TI !== QI) return AR.release(), RI.wasPressed(QI) && sI.swapCameraZoom(), void(eI && RI.wasPressed(TI) && gI());
              const OI = AR.update(RI.wasPressed(TI), RI.isHeld(TI), WI, NI());
              "tap" === OI ? gI() : "hold" === OI && sI.swapCameraZoom()
            })(RI, WI, sI), ((RI, sI, WI) => {
              const QI = (0, MI.h)("drop");
              if (RI.wasPressed(QI)) {
                sI.dropItem(!1);
                const II = (0, cI.g)();
                "off" !== II.buttonRepeat && (HI = WI, pI = GI.e[II.tapHoldTime].dropStackMs, (0, tI.g)(pI))
              }
              null !== HI && (!RI.isHeld(QI) || II.selectedSlotEmpty() ? rI() : WI - HI >= pI && (rI(), sI.dropItem(!0)))
            })(RI, WI, sI), RR.update(WI, RI, sI, NI()), kR(RI, sI)
          },
          xR = AI.e.register({
            name: "gameplay",
            isActive: () => {
              const RI = TR && "keyboardMouse" === WI.b.get("activeInputDevice") && !(0, zI.G)(),
                sI = (0, zI.k)() ? [ZI.b] : [];
              return ((0, zI.k)() || RI) && (0, XI.c)(sI) && II.hasPlayer()
            },
            onFrame: II => {
              const RI = performance.now(),
                sI = (0, cI.g)(),
                WI = (0, mI.r)(II, (0, mI.g)(sI, (0, MI.h)("pause"), (0, VI.d)().isSupported())),
                QI = (0, mI.f)(WI, sI.swapSticks);
              return (0, zI.k)() ? (gR = !1, (0, XI.c)() ? (MR = !1, yI.update(QI.look, sI, WI.isHeld((0, MI.h)("use"))), wR(WI, QI.move, RI), void bR(WI, RI)) : (MR || (MR = !0, lI.lostToPadScreen(), qR()), void ER(WI, RI))) : (gR || (JR(), gR = !0), void wR(WI, QI.move, RI))
            },
            onDeactivate: II => {
              (0, zI.k)() && lI.lostToPadScreen(), qR(II)
            },
            onPeekFrame: RI => {
              (0, zI.k)() && (0, XI.c)(ZI.g) && II.hasPlayer() ? wR(RI, (0, mI.f)(RI, (0, cI.g)().swapSticks).move, performance.now(), !0) : qR()
            }
          }),
          SR = (0, ZI.d)(II),
          HR = (() => {
            const II = QI.m.subscribe(nI.e, (II => {
              !II && (0, zI.k)() && "inGame" === WI.b.get("gameState") && QI.m.QA("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              QI.m.unsubscribe(II)
            }
          })();
        return () => {
          qR(), II.uninstall(), (0, BI.e)(!1), (0, YI.d)(!1), QI.m.unsubscribe(xI), QI.m.unsubscribe(sR), xR(), SR(), HR(), yI.uninstall()
        }
      }
  },
  44189: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JI,
      d: () => XI,
      g: () => zI
    });
    var WI = sI(1587),
      QI = sI(5626),
      TI = sI(10811),
      eI = sI(40070),
      gI = sI(2173),
      MI = sI(1463),
      OI = sI(10224),
      lI = sI(10707),
      AI = sI(10826);
    const cI = {
        emoteWheel: TI.g,
        quickChatWheel: lI.e,
        actionWheel: AI.p
      },
      zI = Object.keys(cI),
      JI = "dead",
      qI = II => (0, WI.o)().includes(II),
      XI = II => {
        const RI = [(0, OI.h)(JI, (() => II.hasPlayer() && II.isPlayerDead())), (0, OI.h)("sleeping", (() => qI(eI.c))), (0, OI.h)("turnstile", (() => qI(MI.g))), (0, OI.h)("videoAd", gI.f), (0, OI.h)("replay", (() => (0, QI.e)() || II.isReplayMode())), (0, OI.h)("freeCamera", (() => II.isFreeCameraOn())), ...Object.entries(cI).map((II => {
          let [RI, sI] = II;
          return (0, OI.h)(RI, sI)
        }))];
        return () => {
          for (const II of RI) II()
        }
      }
  },
  44187: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      d: () => MI,
      f: () => gI,
      g: () => lI,
      k: () => eI,
      n: () => TI,
      q: () => OI,
      r: () => AI
    });
    var WI = sI(10173);
    class QI {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(II, RI, sI) {
        const QI = (0, WI.o)(II, RI.lookDeadzone);
        if (Math.hypot(QI.x, QI.y) < .9 || Math.abs(QI.x) < Math.abs(QI.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = sI);
        const TI = (eI = RI.lookSensitivityX, Math.min(1, 100 / eI));
        var eI;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (sI - this.fullTiltSinceMs - 250 * TI) / (200 * TI)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const TI = (II, RI, sI, QI, TI) => {
        let eI = 1;
        return "boost" === sI.lookCurve ? eI = II.update(RI, sI, TI) : II.reset(),
          function(II, RI) {
            let {
              yawBoost: sI = 1,
              aiming: QI = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const TI = (0, WI.k)((0, WI.o)(II, RI.lookDeadzone), RI.lookCurve),
              eI = 220 * Math.PI / 180,
              gI = QI ? RI.aimLookSensitivity / 100 : 1,
              MI = RI.lookSensitivityX / 100 * gI,
              OI = RI.lookSensitivityY / 100 * gI;
            return {
              yawRadPerSec: TI.x * eI * MI * sI * (RI.invertLookX ? -1 : 1),
              pitchRadPerSec: TI.y * eI * .7 * OI * (RI.invertLookY ? -1 : 1)
            }
          }(RI, sI, {
            yawBoost: eI,
            aiming: QI
          })
      },
      eI = (II, RI) => {
        const sI = Math.max(0, Math.min(250, RI)) / 1e3;
        return {
          jB: II.yawRadPerSec * sI,
          YB: II.pitchRadPerSec * sI
        }
      },
      gI = (II, RI) => RI ? {
        move: II.rightStick,
        look: II.leftStick
      } : {
        move: II.leftStick,
        look: II.rightStick
      },
      MI = (II, RI) => {
        const sI = (0, WI.o)(II, RI),
          QI = Math.min(1, Math.hypot(sI.x, sI.y));
        return {
          magnitude: QI,
          speed: Math.min(1, QI / .8),
          headingOffset: 0 === QI ? 0 : Math.atan2(sI.x, -sI.y),
          x: sI.x,
          y: sI.y
        }
      },
      OI = (II, RI) => {
        let {
          sprintPressed: sI,
          magnitude: WI,
          autoSprint: QI,
          nowMs: TI
        } = RI;
        const eI = sI ? TI : II.latchedAtMs,
          gI = (II => {
            let {
              running: RI,
              magnitude: sI,
              sprintPressed: WI,
              autoSprint: QI
            } = II;
            return !(sI < .5) && (!!WI || !!(QI && sI >= .9) || RI)
          })({
            running: II.running,
            magnitude: WI,
            sprintPressed: TI - eI <= 1e3,
            autoSprint: QI
          });
        return {
          running: gI,
          latchedAtMs: gI ? -1 / 0 : eI
        }
      },
      lI = (II, RI, sI) => sI && II.gyroAiming && "button" === II.gyroActivation && II.gyroButton !== RI ? II.gyroButton : null,
      AI = (II, RI) => RI ? {
        ...II,
        isHeld: sI => sI !== RI && II.isHeld(sI),
        wasPressed: sI => sI !== RI && II.wasPressed(sI),
        wasReleased: sI => sI !== RI && II.wasReleased(sI),
        value: sI => sI === RI ? 0 : II.value(sI)
      } : II
  },
  44194: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      g: () => WI
    });
    const WI = II => {
      let {
        mode: RI,
        sneakHeld: sI,
        sneakPressed: WI,
        sneakTogglePressed: QI,
        descending: TI,
        canCrouch: eI,
        toggled: gI
      } = II;
      return eI ? TI ? {
        crouchHeld: sI,
        toggled: !1
      } : "hold" === RI ? {
        crouchHeld: sI,
        toggled: QI ? !gI : gI
      } : {
        crouchHeld: !1,
        toggled: WI || QI ? !gI : gI
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class QI {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(II, RI) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = RI, this.graceEndsMs = RI + 500);
        const sI = RI < this.graceEndsMs;
        return sI && (II.sneakPressed || II.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, RI + 300))), II.sneakHeld ? sI && II.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: II.sneakHeld && !this.ignoringHeld,
          sneakPressed: II.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: II.sneakTogglePressed && !sI
        }
      }
    }
  },
  44177: (II, RI, sI) => {
    sI(10856)
  },
  44181: (II, RI, sI) => {
    sI.d(RI, {
      b: () => kI
    });
    var WI = sI(35),
      QI = sI(10811),
      TI = sI(10821),
      eI = sI(10186),
      gI = sI(10215),
      MI = sI(10198),
      OI = sI(44187),
      lI = sI(44189),
      AI = sI(10224),
      cI = sI(10173),
      zI = sI(10707),
      JI = sI(10826);
    const qI = [{
        isOpen: QI.j,
        openButton: () => (0, eI.h)("emoteWheel"),
        aim: II => {
          WI.m.QA("emoteWheelPadAim", II)
        },
        commit: II => {
          WI.m.QA("requestEmoteWheelPadCommit", II)
        },
        close: () => {
          WI.m.QA("requestEmoteWheelClose")
        }
      }, {
        isOpen: zI.e,
        openButton: () => (0, eI.h)("chat"),
        aim: II => {
          WI.m.QA(zI.f, II)
        },
        commit: II => {
          WI.m.QA(zI.k, II)
        },
        close: () => {
          WI.m.QA(zI.i)
        },
        keptOpenBy: [lI.b]
      }, {
        isOpen: JI.p,
        openButton: () => (0, eI.h)("actionButton"),
        aim: II => {
          WI.m.QA(JI.d, II)
        },
        commit: II => {
          WI.m.QA(JI.i, II)
        },
        close: () => {
          WI.m.QA(JI.f)
        }
      }],
      XI = () => {
        var II;
        return null !== (II = qI.find((II => II.isOpen()))) && void 0 !== II ? II : null
      },
      wI = II => (0, eI.O)(II.openButton()),
      EI = (II, RI) => !(0, cI.J)(II.frame.values, RI),
      kI = () => {
        let II = null,
          RI = !1,
          sI = !1;
        return gI.e.register({
          name: "wheel",
          isActive: () => null !== XI(),
          peek: () => {
            const II = XI();
            return II && wI(II) ? null : {
              over: "gameplay",
              stick: (0, MI.g)().swapSticks ? "right" : "left"
            }
          },
          onFrame: WI => {
            var QI;
            const cI = XI();
            if (!cI) return;
            if (null !== (0, AI.b)([...lI.g, ...null !== (QI = cI.keptOpenBy) && void 0 !== QI ? QI : []])) return void cI.close();
            const zI = cI.openButton(),
              JI = (0, OI.f)(WI.frame, (0, MI.g)().swapSticks),
              qI = wI(cI) ? JI.move : JI.look;
            II !== cI ? (II = cI, RI = !EI(WI, zI) || Math.hypot(qI.x, qI.y) >= TI.x, sI = !1) : sI && (sI = !1, EI(WI, zI) && (RI = !1)), cI.aim(qI);
            const kI = (0, eI.h)("menuConfirm"),
              bI = (0, eI.h)("menuBack");
            return WI.wasPressed(bI) ? (gI.e.consumeButton(bI), void cI.close()) : WI.wasPressed(kI) || WI.wasPressed(zI) ? (gI.e.consumeButton(kI), gI.e.consumeButton(zI), void cI.commit(!1)) : void(RI && EI(WI, zI) && (RI = !1, cI.commit(!0)))
          },
          onDeactivate: () => {
            sI = null !== II && XI() === II, sI || (II = null, RI = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);