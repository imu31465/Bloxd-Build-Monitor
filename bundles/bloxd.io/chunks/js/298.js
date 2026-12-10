export const id = 298;
export const ids = [298];
export const modules = {
  41086: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => gN,
      f: () => YN
    });
    var tN = eN(3757),
      ON = eN(1791),
      VN = eN(77),
      uN = eN(8931),
      KN = eN(3732),
      HN = eN(1531),
      FN = eN(2428),
      fN = eN(2386),
      rN = eN(1797),
      dN = eN(1441),
      LN = eN(41094),
      BN = eN(1354),
      jN = eN.n(BN),
      TN = eN(1635),
      hN = eN(1709),
      RN = eN(1507),
      XN = eN(1521);
    const YN = "SleepingOverlay";

    function gN() {
      const {
        t: NN
      } = (0, dN.D)(), [nN, eN] = (0, VN.useState)(!1), [BN, gN] = (0, VN.useState)(null), [iN, wN] = (0, VN.useState)(1), [ZN, bN] = (0, VN.useState)(!1), [GN, sN] = (0, VN.useState)(!1), cN = (0, VN.useRef)(0), oN = (0, VN.useRef)(!1), yN = (0, VN.useRef)(!1), CN = (0, VN.useRef)(), MN = (0, VN.useRef)(null);

      function DN() {
        const NN = null !== BN && void 0 !== BN ? BN : "Rested Speed";
        FN.gameBridge.send("wakeUp", GN ? NN : null), MN.current = null, eN(!1), gN(null), wN(1), bN(!1), sN(!1)
      }

      function pN() {
        return !ZN && (DN(), !0)
      }
      return (0, ON.e)("PlayerPhysicsTypeUpdate", (NN => {
        NN !== MN.current && (MN.current = NN, NN === uN.p.SLEEPING ? (yN.current || (cN.current = FN.gameBridge.lookup("cameraZoom", null), yN.current = !0), oN.current = !0, FN.gameBridge.send("setCameraZoom", 3), eN(!0), wN(function() {
          for (const NN of FN.gameBridge.lookup("blocksStandingOn", null)) {
            if (LN.e.leafBeds.includes(NN)) return console.log(`Found leaf bed: ${NN}`), 1;
            if (LN.e.woolBeds.includes(NN)) return console.log(`Found woold bed: ${NN}`), 2;
            if (LN.e.strongBeds.includes(NN)) return console.log(`Found strong bed ${NN}`), 3
          }
          return 1
        }())) : (yN.current = !1, eN(!1), gN(null), wN(1)))
      })), (0, VN.useEffect)((() => () => {
        (0, HN.y)(YN)
      }), []), (0, VN.useEffect)((() => {
        nN ? (0, HN.z)(YN) : ((0, HN.y)(YN), oN.current && (FN.gameBridge.send("setCameraZoom", cN.current), oN.current = !1))
      }), [nN]), (0, RN.p)("overlay", CN, pN, nN), (0, XN.jsx)(tN.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: nN,
        timeout: 300,
        nodeRef: CN,
        unmountOnExit: !0,
        children: (0, XN.jsx)("div", {
          ref: CN,
          onClick: NN => {
            pN() && NN.stopPropagation()
          },
          children: (0, XN.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, XN.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: KN.i.map((nN => (0, XN.jsxs)(JN, {
                restedEffect: nN,
                Uf: BN,
                setChosenRestedEffect: gN,
                children: [(0, XN.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, XN.jsx)(fN.b, {
                    text: [{
                      icon: nN
                    }]
                  }), KN.f[nN].shortName]
                }), (0, XN.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: NN(KN.f[nN].description, {
                    time: KN.f[nN].effectLevelDurations[iN] / 6e4
                  })
                })]
              }, nN)))
            }), (0, XN.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, XN.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, XN.jsxs)(rN.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: NN => {
                  GN ? DN() : (bN(!0), (0, TN.ab)((() => {
                    bN(!1), sN(!0)
                  }), !0)), NN.stopPropagation()
                },
                loading: ZN,
                children: [!GN && (0, XN.jsxs)(XN.Fragment, {
                  children: [(0, XN.jsx)(hN.d, {
                    name: "film"
                  }), " ", NN("classicGame:watchAdToGetRestedPerk")]
                }), GN && NN("classicGame:wakeUp")]
              }), (0, XN.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, XN.jsx)("div", {
                  className: jN()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === iN
                  }),
                  children: (0, XN.jsx)(fN.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, XN.jsx)("div", {
                  className: jN()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === iN
                  }),
                  children: (0, XN.jsx)(fN.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, XN.jsx)("div", {
                  className: jN()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === iN
                  }),
                  children: (0, XN.jsx)(fN.b, {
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
    const JN = (0, VN.memo)((function(NN) {
      let {
        children: nN,
        restedEffect: eN,
        Uf: tN,
        setChosenRestedEffect: ON
      } = NN;
      return eN === tN ? (0, XN.jsx)(rN.m, {
        onClick: NN => {
          NN.stopPropagation()
        },
        children: nN
      }) : (0, XN.jsx)(rN.h, {
        onClick: NN => {
          ON(eN), NN.stopPropagation()
        },
        children: nN
      })
    }))
  },
  45318: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => qN
    });
    var tN = eN(21),
      ON = eN(27),
      VN = eN(6131),
      uN = eN(435),
      KN = eN(2004),
      HN = eN(10950),
      FN = eN(6143),
      fN = eN(11489),
      rN = eN(10981),
      dN = eN(10956),
      LN = eN(10984),
      BN = eN(1729),
      jN = eN(2094),
      TN = eN(10993),
      hN = eN(11437),
      RN = eN(11608),
      XN = eN(11502),
      YN = eN(11617),
      gN = eN(2428),
      JN = eN(10926),
      iN = eN(11536),
      wN = eN(11528),
      ZN = eN(11498);
    class bN {
      constructor() {
        this.lostAtMs = null
      }
      update(NN, nN) {
        return NN ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= nN, nN - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class GN {
      constructor(NN, nN) {
        this.press = NN, this.release = nN, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(NN, nN, eN, tN) {
        if (NN && null === this.downAtMs) return this.downAtMs = eN, this.latched = tN, void(this.token = this.press(tN));
        null !== this.downAtMs && (this.latched ? NN && this.end() : !nN && eN - this.downAtMs >= 40 && this.end())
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
        const NN = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(NN)
      }
    }
    const sN = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      cN = NN => {
        let nN = null;
        const eN = new ZN.c,
          tN = () => {
            nN && (((NN, nN, eN) => {
              switch (eN.kind) {
                case "reload":
                  return void nN.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void nN.specialActionUp(eN.action);
                case "customButton":
                  return void gN.gameBridge.send("pressCustomButton", {
                    id: eN.id,
                    down: !1
                  });
                case "touchButton":
                  NN.pressTouchButton(!1)
              }
            })(NN, nN.bodies, nN.action), nN = null)
          },
          VN = (eN, ON, VN, uN) => {
            tN(), nN = {
              action: ON,
              bodies: eN,
              heldBy: VN,
              atMs: uN
            }, ((NN, nN, eN) => {
              switch (eN.kind) {
                case "reload":
                  return nN.reloadGun(), void nN.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void nN.specialActionDown(eN.action);
                case "customButton":
                  return void gN.gameBridge.send("pressCustomButton", {
                    id: eN.id,
                    down: !0
                  });
                case "touchButton":
                  NN.pressTouchButton(!0)
              }
            })(NN, eN, ON)
          };
        return {
          update: (uN, KN, FN, fN) => {
            var dN;
            const LN = (0, iN.n)(NN.contextActionInputs()),
              BN = null !== (dN = LN[0]) && void 0 !== dN ? dN : sN;
            (0, wN.b)((0, iN.i)(BN) ? BN : null);
            const jN = (0, iN.e)(LN);
            (0, wN.f)(jN);
            const TN = (0, HN.h)("actionButton");
            if (jN) {
              const NN = eN.update(KN.wasPressed(TN), KN.isHeld(TN), FN, fN);
              "tap" === NN ? VN(uN, BN, [TN], FN) : "hold" === NN && (rN.e.consumeButton(TN), ON.k.dr(YN.i, LN))
            } else eN.release(), KN.wasPressed(TN) && VN(uN, BN, [TN], FN);
            nN && FN - nN.atMs >= 40 && !nN.heldBy.some((NN => (0, JN.J)(KN.frame.values, NN))) && tN()
          },
          pressPicked: (NN, nN) => {
            VN(NN, nN, [(0, HN.h)("menuConfirm"), (0, HN.h)("actionButton")], performance.now())
          },
          release: () => {
            eN.release(), tN(), (0, wN.b)(null), (0, wN.f)(!1)
          }
        }
      };
    var oN = eN(10918);
    var yN = eN(45314),
      CN = eN(11553),
      MN = eN(4036),
      DN = eN(10978),
      pN = eN(11670);
    var vN = eN(45307),
      IN = eN(11674),
      SN = eN(45321),
      kN = eN(11655),
      UN = eN(11558),
      QN = eN(11560),
      lN = eN(11563);
    class xN {
      constructor(NN) {
        this.bodies = NN, this.gesture = new ZN.c, this.zoomBodies = null
      }
      update(NN, nN, eN, tN, ON) {
        if (!ON) return this.release(), NN.wasPressed(nN);
        if (null !== this.zoomBodies) return NN.isHeld(nN) || this.endZoom(), !1;
        const VN = this.gesture.update(NN.wasPressed(nN), NN.isHeld(nN), eN, tN);
        return "hold" === VN && NN.isHeld(nN) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === VN
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var NN;
        null === (NN = this.zoomBodies) || void 0 === NN || NN.zoom(!1), this.zoomBodies = null
      }
    }
    var aN = eN(11442),
      PN = eN(11509);
    const EN = () => aN.b[(0, dN.i)().tapHoldTime].wheelMs,
      mN = () => ((0, fN.d)(), (0, PN.c)("controllerMenuKey")),
      WN = (NN, nN, eN) => new GN((eN => {
        const tN = NN.bodies();
        return {
          bodies: tN,
          press: nN(tN, eN)
        }
      }), (NN => {
        let {
          bodies: nN,
          press: tN
        } = NN;
        eN(nN, tN)
      })),
      zN = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      qN = NN => {
        const nN = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let eN = zN;
        const fN = new SN.b,
          gN = ON.k.subscribe("appManagerUpdated|activeInputDevice", (nN => {
            NN.deviceChanged(nN)
          }));
        let iN = null,
          wN = 0;
        const GN = () => {
          iN = null, (0, UN.e)(null)
        };
        let sN = !1;
        const PN = new bN,
          qN = NN.look,
          AN = new ZN.c,
          Nn = new ZN.c,
          nn = cN(NN),
          en = ON.k.subscribe(YN.m, (nN => {
            nn.pressPicked(NN.bodies(), nN)
          })),
          tn = WN(NN, ((NN, nN) => NN.primaryFireDown(!nN)), ((NN, nN) => {
            NN.primaryFireUp(nN)
          })),
          On = WN(NN, (NN => NN.altFireDown()), ((NN, nN) => {
            NN.altFireUp(nN)
          }));
        let Vn = !1,
          un = -1 / 0,
          Kn = !1,
          Hn = !1;
        const Fn = (0, hN.b)(JN.Z),
          fn = (0, hN.b)(JN.Z),
          rn = new ZN.c;
        let dn = !1;
        const Ln = new xN((() => NN.bodies())),
          Bn = () => {
            Fn.reset(), fn.reset(), rn.release(), Ln.release(), (0, lN.g)(!1), qN.release(), tn.cancel(), (0, QN.f)(!1), On.cancel(), nn.release(), AN.release(), Nn.release(), GN()
          },
          jn = function() {
            let tN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Bn(), Kn = !1, tN || (Vn = !1, eN = zN, Object.assign(nN, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), NN.stopMoving())
          };
        let Tn = !1;
        const hn = function(tN, VN, uN) {
            let KN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, BN.e)()) return void(Tn || (Tn = !0, Vn = !1, NN.stopMoving()));
            Tn = !1;
            const FN = (0, dN.i)(),
              rN = (0, vN.e)(VN, FN.moveDeadzone),
              LN = (0, HN.h)("sprint");
            eN = (0, vN.p)(eN, {
              sprintPressed: tN.wasPressed(LN),
              magnitude: rN.magnitude,
              autoSprint: FN.autoSprint,
              nowMs: uN
            }), nN.running = eN.running, nN.sprintHeld = tN.isHeld(LN), nN.x = rN.x, nN.y = rN.y, nN.magnitude = rN.speed, nN.headingOffset = rN.headingOffset, rN.magnitude > 0 && (!Vn || uN - un >= 1e3) && (un = uN, ON.k.dr("stickMoved")), Vn = rN.magnitude > 0;
            const jN = (0, HN.h)("jump");
            if (nN.jumpHeld = tN.isHeld(jN), nN.jumpPressed = tN.wasPressed(jN), nN.jumpPressed && NN.bodies().jumpDown(), KN) return void NN.move(nN, null);
            const TN = (0, HN.h)("sneak"),
              hN = fN.filter({
                sneakHeld: tN.isHeld(TN),
                sneakPressed: tN.wasPressed(TN),
                sneakTogglePressed: Ln.update(tN, (0, HN.h)("sneakToggle"), uN, EN(), NN.zoomAllowed())
              }, uN);
            NN.move(nN, {
              ...hN,
              mode: FN.sneakMode
            })
          },
          Rn = (NN, nN) => {
            const eN = (0, HN.h)("chat");
            if ("off" === (0, dN.i)().quickChat) return void(NN.wasPressed(eN) && (rN.e.consumeButton(eN), ON.k.dr(CN.d)));
            const tN = AN.update(NN.wasPressed(eN), NN.isHeld(eN), nN, EN());
            "tap" === tN || "hold" === tN && null === (0, jN.b)() ? ON.k.dr(CN.d) : "hold" === tN && (rN.e.consumeButton(eN), ON.k.dr(XN.r))
          },
          Xn = (nN, eN) => {
            ((NN, nN) => {
              const eN = (0, RN.e)(),
                tN = (0, HN.h)("emoteWheel");
              if ("wheel" === (0, dN.i)().emoteButton) return NN.wasPressed(tN) && (rN.e.consumeButton(tN), ON.k.dr("requestEmoteWheelPadOpen", !0)), (0, RN.e)() !== eN;
              const VN = Nn.update(NN.wasPressed(tN), NN.isHeld(tN), nN, EN());
              return "tap" === VN ? ON.k.dr("requestEmoteRepeatLast") : "hold" === VN && (rN.e.consumeButton(tN), ON.k.dr("requestEmoteWheelPadOpen", !1)), (0, RN.e)() !== eN
            })(nN, eN) || Rn(nN, eN), nN.wasPressed((0, HN.h)("inventory")) && (rN.e.consumeButton((0, HN.h)("inventory")), (0, KN.U)(mN(), "inventory", NN.hasFullInventory())), nN.wasPressed((0, HN.h)("pause")) && (rN.e.consumeButton((0, HN.h)("pause")), (0, FN.c)() === uN.o.SOCIAL ? (0, KN.S)(mN(), uN.o.SOCIAL) : (0, KN.k)(mN())), nN.wasPressed((0, HN.h)("leaderboard")) && !(0, VN.f)() && (rN.e.consumeButton((0, HN.h)("leaderboard")), ((NN, nN) => {
              if ("shop" === (0, DN.b)()) return ON.k.dr(pN.k), void(0, KN.S)(NN, uN.o.SHOP, !0);
              (0, KN.V)(NN, nN, (0, MN.p)())
            })(mN(), NN.hasLobbyTab()))
          },
          Yn = (nN, eN) => {
            const tN = NN.bodies();
            ((nN, eN) => {
              const tN = (0, HN.h)("attack"),
                ON = nN.wasPressed(tN);
              ON && !tn.isLatched() && (sN = NN.targetsBlock()), tn.update(ON, nN.isHeld(tN), eN, "toggle" === (0, dN.i)().attackMode), tn.isLatched() && sN ? PN.update(NN.targetsBlock(), eN) && tn.unlatch() : PN.reset(), (0, QN.f)(tn.isLatched())
            })(nN, eN), On.update(nN.wasPressed((0, HN.h)("use")), nN.isHeld((0, HN.h)("use")), eN, !1), Fn.update(nN.isHeld((0, HN.h)("hotbarPrevious")), eN) && NN.scrollHotbar(-1), fn.update(nN.isHeld((0, HN.h)("hotbarNext")), eN) && NN.scrollHotbar(1), ((nN, eN, tN) => {
              const ON = (0, HN.h)("perspective"),
                VN = (0, HN.h)("pickBlock"),
                uN = NN.pickBlockAllowed();
              (0, lN.g)(uN && !dn && NN.targetsBlock());
              const KN = () => {
                eN.pickBlock() && (dn = !0, (0, lN.g)(!1))
              };
              if (!uN || VN !== ON) return rn.release(), nN.wasPressed(ON) && eN.swapCameraZoom(), void(uN && nN.wasPressed(VN) && KN());
              const FN = rn.update(nN.wasPressed(VN), nN.isHeld(VN), tN, EN());
              "tap" === FN ? KN() : "hold" === FN && eN.swapCameraZoom()
            })(nN, tN, eN), ((nN, eN, tN) => {
              const ON = (0, HN.h)("drop");
              if (nN.wasPressed(ON)) {
                eN.dropItem(!1);
                const NN = (0, dN.i)();
                "off" !== NN.buttonRepeat && (iN = tN, wN = aN.b[NN.tapHoldTime].dropStackMs, (0, UN.e)(wN))
              }
              null !== iN && (!nN.isHeld(ON) || NN.selectedSlotEmpty() ? GN() : tN - iN >= wN && (GN(), eN.dropItem(!0)))
            })(nN, tN, eN), nn.update(tN, nN, eN, EN()), Xn(nN, eN)
          },
          gn = rN.e.register({
            name: "gameplay",
            isActive: () => {
              const nN = Vn && "keyboardMouse" === tN.d.get("activeInputDevice") && !(0, LN.M)(),
                eN = (0, LN.m)() ? [yN.c] : [];
              return ((0, LN.m)() || nN) && (0, TN.g)(eN) && NN.hasPlayer()
            },
            onFrame: NN => {
              const nN = performance.now(),
                eN = (0, dN.i)(),
                tN = (0, vN.q)(NN, (0, vN.j)(eN, (0, HN.h)("pause"), (0, IN.c)().isSupported())),
                ON = (0, vN.f)(tN, eN.swapSticks);
              return (0, LN.m)() ? (Kn = !1, (0, TN.g)() ? (Hn = !1, qN.update(ON.look, eN, tN.isHeld((0, HN.h)("use"))), hn(tN, ON.move, nN), void Yn(tN, nN)) : (Hn || (Hn = !0, fN.lostToPadScreen(), jn()), void Rn(tN, nN))) : (Kn || (Bn(), Kn = !0), void hn(tN, ON.move, nN))
            },
            onDeactivate: NN => {
              (0, LN.m)() && fN.lostToPadScreen(), jn(NN)
            },
            onPeekFrame: nN => {
              (0, LN.m)() && (0, TN.g)(yN.f) && NN.hasPlayer() ? hn(nN, (0, vN.f)(nN, (0, dN.i)().swapSticks).move, performance.now(), !0) : jn()
            }
          }),
          Jn = (0, yN.d)(NN),
          wn = (() => {
            const NN = ON.k.subscribe(oN.c, (NN => {
              !NN && (0, LN.m)() && "inGame" === tN.d.get("gameState") && ON.k.dr("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              ON.k.unsubscribe(NN)
            }
          })();
        return () => {
          jn(), NN.uninstall(), (0, kN.h)(!1), (0, lN.g)(!1), ON.k.unsubscribe(gN), ON.k.unsubscribe(en), gn(), Jn(), wn(), qN.uninstall()
        }
      }
  },
  45314: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => BN,
      d: () => TN,
      f: () => LN
    });
    var tN = eN(1531),
      ON = eN(6131),
      VN = eN(11594),
      uN = eN(41086),
      KN = eN(2134),
      HN = eN(1434),
      FN = eN(10993),
      fN = eN(11502),
      rN = eN(11617);
    const dN = {
        emoteWheel: VN.g,
        quickChatWheel: fN.d,
        actionWheel: rN.n
      },
      LN = Object.keys(dN),
      BN = "dead",
      jN = NN => (0, tN.v)().includes(NN),
      TN = NN => {
        const nN = [(0, FN.j)(BN, (() => NN.hasPlayer() && NN.isPlayerDead())), (0, FN.j)("sleeping", (() => jN(uN.f))), (0, FN.j)("turnstile", (() => jN(HN.h))), (0, FN.j)("videoAd", KN.h), (0, FN.j)("replay", (() => (0, ON.f)() || NN.isReplayMode())), (0, FN.j)("freeCamera", (() => NN.isFreeCameraOn())), ...Object.entries(dN).map((NN => {
          let [nN, eN] = NN;
          return (0, FN.j)(nN, eN)
        }))];
        return () => {
          for (const NN of nN) NN()
        }
      }
  },
  45307: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      e: () => HN,
      f: () => KN,
      j: () => fN,
      k: () => uN,
      m: () => VN,
      p: () => FN,
      q: () => rN
    });
    var tN = eN(10926);
    class ON {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(NN, nN, eN) {
        const ON = (0, tN.j)(NN, nN.lookDeadzone);
        if (Math.hypot(ON.x, ON.y) < .9 || Math.abs(ON.x) < Math.abs(ON.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = eN);
        const VN = (uN = nN.lookSensitivityX, Math.min(1, 100 / uN));
        var uN;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (eN - this.fullTiltSinceMs - 250 * VN) / (200 * VN)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const VN = (NN, nN, eN, ON, VN) => {
        let uN = 1;
        return "boost" === eN.lookCurve ? uN = NN.update(nN, eN, VN) : NN.reset(),
          function(NN, nN) {
            let {
              yawBoost: eN = 1,
              aiming: ON = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const VN = (0, tN.i)((0, tN.j)(NN, nN.lookDeadzone), nN.lookCurve),
              uN = 220 * Math.PI / 180,
              KN = ON ? nN.aimLookSensitivity / 100 : 1,
              HN = nN.lookSensitivityX / 100 * KN,
              FN = nN.lookSensitivityY / 100 * KN;
            return {
              yawRadPerSec: VN.x * uN * HN * eN * (nN.invertLookX ? -1 : 1),
              pitchRadPerSec: VN.y * uN * .7 * FN * (nN.invertLookY ? -1 : 1)
            }
          }(nN, eN, {
            yawBoost: uN,
            aiming: ON
          })
      },
      uN = (NN, nN) => {
        const eN = Math.max(0, Math.min(250, nN)) / 1e3;
        return {
          vx: NN.yawRadPerSec * eN,
          Ix: NN.pitchRadPerSec * eN
        }
      },
      KN = (NN, nN) => nN ? {
        move: NN.rightStick,
        look: NN.leftStick
      } : {
        move: NN.leftStick,
        look: NN.rightStick
      },
      HN = (NN, nN) => {
        const eN = (0, tN.j)(NN, nN),
          ON = Math.min(1, Math.hypot(eN.x, eN.y));
        return {
          magnitude: ON,
          speed: Math.min(1, ON / .8),
          headingOffset: 0 === ON ? 0 : Math.atan2(eN.x, -eN.y),
          x: eN.x,
          y: eN.y
        }
      },
      FN = (NN, nN) => {
        let {
          sprintPressed: eN,
          magnitude: tN,
          autoSprint: ON,
          nowMs: VN
        } = nN;
        const uN = eN ? VN : NN.latchedAtMs,
          KN = (NN => {
            let {
              running: nN,
              magnitude: eN,
              sprintPressed: tN,
              autoSprint: ON
            } = NN;
            return !(eN < .5) && (!!tN || !!(ON && eN >= .9) || nN)
          })({
            running: NN.running,
            magnitude: tN,
            sprintPressed: VN - uN <= 1e3,
            autoSprint: ON
          });
        return {
          running: KN,
          latchedAtMs: KN ? -1 / 0 : uN
        }
      },
      fN = (NN, nN, eN) => eN && NN.gyroAiming && "button" === NN.gyroActivation && NN.gyroButton !== nN ? NN.gyroButton : null,
      rN = (NN, nN) => nN ? {
        ...NN,
        isHeld: eN => eN !== nN && NN.isHeld(eN),
        wasPressed: eN => eN !== nN && NN.wasPressed(eN),
        wasReleased: eN => eN !== nN && NN.wasReleased(eN),
        value: eN => eN === nN ? 0 : NN.value(eN)
      } : NN
  },
  45321: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      f: () => tN
    });
    const tN = NN => {
      let {
        mode: nN,
        sneakHeld: eN,
        sneakPressed: tN,
        sneakTogglePressed: ON,
        descending: VN,
        canCrouch: uN,
        toggled: KN
      } = NN;
      return uN ? VN ? {
        crouchHeld: eN,
        toggled: !1
      } : "hold" === nN ? {
        crouchHeld: eN,
        toggled: ON ? !KN : KN
      } : {
        crouchHeld: !1,
        toggled: tN || ON ? !KN : KN
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class ON {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(NN, nN) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = nN, this.graceEndsMs = nN + 500);
        const eN = nN < this.graceEndsMs;
        return eN && (NN.sneakPressed || NN.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, nN + 300))), NN.sneakHeld ? eN && NN.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: NN.sneakHeld && !this.ignoringHeld,
          sneakPressed: NN.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: NN.sneakTogglePressed && !eN
        }
      }
    }
  },
  45293: (NN, nN, eN) => {
    eN(11674)
  },
  45301: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => XN
    });
    var tN = eN(27),
      ON = eN(11594),
      VN = eN(11597),
      uN = eN(10950),
      KN = eN(10981),
      HN = eN(10956),
      FN = eN(45307),
      fN = eN(45314),
      rN = eN(10993),
      dN = eN(10926),
      LN = eN(11502),
      BN = eN(11617);
    const jN = [{
        isOpen: ON.j,
        openButton: () => (0, uN.h)("emoteWheel"),
        aim: NN => {
          tN.k.dr("emoteWheelPadAim", NN)
        },
        commit: NN => {
          tN.k.dr("requestEmoteWheelPadCommit", NN)
        },
        close: () => {
          tN.k.dr("requestEmoteWheelClose")
        }
      }, {
        isOpen: LN.d,
        openButton: () => (0, uN.h)("chat"),
        aim: NN => {
          tN.k.dr(LN.h, NN)
        },
        commit: NN => {
          tN.k.dr(LN.n, NN)
        },
        close: () => {
          tN.k.dr(LN.j)
        },
        keptOpenBy: [fN.c]
      }, {
        isOpen: BN.n,
        openButton: () => (0, uN.h)("actionButton"),
        aim: NN => {
          tN.k.dr(BN.b, NN)
        },
        commit: NN => {
          tN.k.dr(BN.e, NN)
        },
        close: () => {
          tN.k.dr(BN.c)
        }
      }],
      TN = () => {
        var NN;
        return null !== (NN = jN.find((NN => NN.isOpen()))) && void 0 !== NN ? NN : null
      },
      hN = NN => (0, uN.J)(NN.openButton()),
      RN = (NN, nN) => !(0, dN.J)(NN.frame.values, nN),
      XN = () => {
        let NN = null,
          nN = !1,
          eN = !1;
        return KN.e.register({
          name: "wheel",
          isActive: () => null !== TN(),
          peek: () => {
            const NN = TN();
            return NN && hN(NN) ? null : {
              over: "gameplay",
              stick: (0, HN.i)().swapSticks ? "right" : "left"
            }
          },
          onFrame: tN => {
            var ON;
            const dN = TN();
            if (!dN) return;
            if (null !== (0, rN.d)([...fN.f, ...null !== (ON = dN.keptOpenBy) && void 0 !== ON ? ON : []])) return void dN.close();
            const LN = dN.openButton(),
              BN = (0, FN.f)(tN.frame, (0, HN.i)().swapSticks),
              jN = hN(dN) ? BN.move : BN.look;
            NN !== dN ? (NN = dN, nN = !RN(tN, LN) || Math.hypot(jN.x, jN.y) >= VN.B, eN = !1) : eN && (eN = !1, RN(tN, LN) && (nN = !1)), dN.aim(jN);
            const XN = (0, uN.h)("menuConfirm"),
              YN = (0, uN.h)("menuBack");
            return tN.wasPressed(YN) ? (KN.e.consumeButton(YN), void dN.close()) : tN.wasPressed(XN) || tN.wasPressed(LN) ? (KN.e.consumeButton(XN), KN.e.consumeButton(LN), void dN.commit(!1)) : void(nN && RN(tN, LN) && (nN = !1, dN.commit(!0)))
          },
          onDeactivate: () => {
            eN = null !== NN && TN() === NN, eN || (NN = null, nN = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);