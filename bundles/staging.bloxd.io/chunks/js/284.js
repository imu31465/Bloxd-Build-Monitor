export const id = 284;
export const ids = [284];
export const modules = {
  39921: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => RF,
      d: () => tF
    });
    var KF = IF(3475),
      sF = IF(1710),
      AF = IF(83),
      uF = IF(8275),
      iF = IF(3343),
      bF = IF(1496),
      oF = IF(2300),
      rF = IF(2249),
      GF = IF(1714),
      kF = IF(1393),
      QF = IF(39926),
      YF = IF(1294),
      zF = IF.n(YF),
      BF = IF(1576),
      JF = IF(1625),
      SF = IF(1473),
      VF = IF(1490);
    const tF = "SleepingOverlay";

    function RF() {
      const {
        t: FF
      } = (0, kF.F)(), [cF, IF] = (0, AF.useState)(!1), [YF, RF] = (0, AF.useState)(null), [fF, MF] = (0, AF.useState)(1), [eF, DF] = (0, AF.useState)(!1), [LF, CF] = (0, AF.useState)(!1), xF = (0, AF.useRef)(0), aF = (0, AF.useRef)(!1), qF = (0, AF.useRef)(!1), PF = (0, AF.useRef)(), TF = (0, AF.useRef)(null);

      function dF() {
        const FF = null !== YF && void 0 !== YF ? YF : "Rested Speed";
        oF.gameBridge.send("wakeUp", LF ? FF : null), TF.current = null, IF(!1), RF(null), MF(1), DF(!1), CF(!1)
      }

      function XF() {
        return !eF && (dF(), !0)
      }
      return (0, sF.e)("PlayerPhysicsTypeUpdate", (FF => {
        FF !== TF.current && (TF.current = FF, FF === uF.n.SLEEPING ? (qF.current || (xF.current = oF.gameBridge.lookup("cameraZoom", null), qF.current = !0), aF.current = !0, oF.gameBridge.send("setCameraZoom", 3), IF(!0), MF(function() {
          for (const FF of oF.gameBridge.lookup("blocksStandingOn", null)) {
            if (QF.b.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
            if (QF.b.woolBeds.includes(FF)) return console.log(`Found woold bed: ${FF}`), 2;
            if (QF.b.strongBeds.includes(FF)) return console.log(`Found strong bed ${FF}`), 3
          }
          return 1
        }())) : (qF.current = !1, IF(!1), RF(null), MF(1)))
      })), (0, AF.useEffect)((() => () => {
        (0, bF.r)(tF)
      }), []), (0, AF.useEffect)((() => {
        cF ? (0, bF.s)(tF) : ((0, bF.r)(tF), aF.current && (oF.gameBridge.send("setCameraZoom", xF.current), aF.current = !1))
      }), [cF]), (0, SF.u)("overlay", PF, XF, cF), (0, VF.jsx)(KF.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: cF,
        timeout: 300,
        nodeRef: PF,
        unmountOnExit: !0,
        children: (0, VF.jsx)("div", {
          ref: PF,
          onClick: FF => {
            XF() && FF.stopPropagation()
          },
          children: (0, VF.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, VF.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: iF.i.map((cF => (0, VF.jsxs)(pF, {
                restedEffect: cF,
                Kb: YF,
                setChosenRestedEffect: RF,
                children: [(0, VF.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, VF.jsx)(rF.d, {
                    text: [{
                      icon: cF
                    }]
                  }), iF.f[cF].shortName]
                }), (0, VF.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: FF(iF.f[cF].description, {
                    time: iF.f[cF].effectLevelDurations[fF] / 6e4
                  })
                })]
              }, cF)))
            }), (0, VF.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, VF.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, VF.jsxs)(GF.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: FF => {
                  LF ? dF() : (DF(!0), (0, BF.Y)((() => {
                    DF(!1), CF(!0)
                  }), !0)), FF.stopPropagation()
                },
                loading: eF,
                children: [!LF && (0, VF.jsxs)(VF.Fragment, {
                  children: [(0, VF.jsx)(JF.b, {
                    name: "film"
                  }), " ", FF("classicGame:watchAdToGetRestedPerk")]
                }), LF && FF("classicGame:wakeUp")]
              }), (0, VF.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, VF.jsx)("div", {
                  className: zF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === fF
                  }),
                  children: (0, VF.jsx)(rF.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, VF.jsx)("div", {
                  className: zF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === fF
                  }),
                  children: (0, VF.jsx)(rF.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, VF.jsx)("div", {
                  className: zF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === fF
                  }),
                  children: (0, VF.jsx)(rF.d, {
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
    const pF = (0, AF.memo)((function(FF) {
      let {
        children: cF,
        restedEffect: IF,
        Kb: KF,
        setChosenRestedEffect: sF
      } = FF;
      return IF === KF ? (0, VF.jsx)(GF.m, {
        onClick: FF => {
          FF.stopPropagation()
        },
        children: cF
      }) : (0, VF.jsx)(GF.h, {
        onClick: FF => {
          sF(IF), FF.stopPropagation()
        },
        children: cF
      })
    }))
  },
  44022: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => WF
    });
    var KF = IF(26),
      sF = IF(34),
      AF = IF(5457),
      uF = IF(440),
      iF = IF(1905),
      bF = IF(10174),
      oF = IF(5500),
      rF = IF(10687),
      GF = IF(10214),
      kF = IF(10186),
      QF = IF(10217),
      YF = IF(1649),
      zF = IF(1964),
      BF = IF(10221),
      JF = IF(10644),
      SF = IF(10805),
      VF = IF(10699),
      tF = IF(10810),
      RF = IF(2300),
      pF = IF(10161),
      fF = IF(10728),
      MF = IF(10720),
      eF = IF(10693);
    class DF {
      constructor() {
        this.lostAtMs = null
      }
      update(FF, cF) {
        return FF ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= cF, cF - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class LF {
      constructor(FF, cF) {
        this.press = FF, this.release = cF, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(FF, cF, IF, KF) {
        if (FF && null === this.downAtMs) return this.downAtMs = IF, this.latched = KF, void(this.token = this.press(KF));
        null !== this.downAtMs && (this.latched ? FF && this.end() : !cF && IF - this.downAtMs >= 40 && this.end())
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
        const FF = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(FF)
      }
    }
    const CF = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      xF = FF => {
        let cF = null;
        const IF = new eF.d,
          KF = () => {
            cF && (((FF, cF, IF) => {
              switch (IF.kind) {
                case "reload":
                  return void cF.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void cF.specialActionUp(IF.action);
                case "customButton":
                  return void RF.gameBridge.send("pressCustomButton", {
                    id: IF.id,
                    down: !1
                  });
                case "touchButton":
                  FF.pressTouchButton(!1)
              }
            })(FF, cF.bodies, cF.action), cF = null)
          },
          AF = (IF, sF, AF, uF) => {
            KF(), cF = {
              action: sF,
              bodies: IF,
              heldBy: AF,
              atMs: uF
            }, ((FF, cF, IF) => {
              switch (IF.kind) {
                case "reload":
                  return cF.reloadGun(), void cF.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void cF.specialActionDown(IF.action);
                case "customButton":
                  return void RF.gameBridge.send("pressCustomButton", {
                    id: IF.id,
                    down: !0
                  });
                case "touchButton":
                  FF.pressTouchButton(!0)
              }
            })(FF, IF, sF)
          };
        return {
          update: (uF, iF, oF, rF) => {
            var kF;
            const QF = (0, fF.p)(FF.contextActionInputs()),
              YF = null !== (kF = QF[0]) && void 0 !== kF ? kF : CF;
            (0, MF.e)((0, fF.i)(YF) ? YF : null);
            const zF = (0, fF.e)(QF);
            (0, MF.h)(zF);
            const BF = (0, bF.g)("actionButton");
            if (zF) {
              const FF = IF.update(iF.wasPressed(BF), iF.isHeld(BF), oF, rF);
              "tap" === FF ? AF(uF, YF, [BF], oF) : "hold" === FF && (GF.b.consumeButton(BF), sF.k.YG(tF.k, QF))
            } else IF.release(), iF.wasPressed(BF) && AF(uF, YF, [BF], oF);
            cF && oF - cF.atMs >= 40 && !cF.heldBy.some((FF => (0, pF.Q)(iF.frame.values, FF))) && KF()
          },
          pressPicked: (FF, cF) => {
            AF(FF, cF, [(0, bF.g)("menuConfirm"), (0, bF.g)("actionButton")], performance.now())
          },
          release: () => {
            IF.release(), KF(), (0, MF.e)(null), (0, MF.h)(!1)
          }
        }
      };
    var aF = IF(10153);
    var qF = IF(44019),
      PF = IF(10739),
      TF = IF(3793),
      dF = IF(10206),
      XF = IF(10842);
    var yF = IF(44010),
      lF = IF(10844),
      HF = IF(44025),
      OF = IF(10826),
      UF = IF(10742),
      hF = IF(10749),
      mF = IF(10752);
    class nF {
      constructor(FF) {
        this.bodies = FF, this.gesture = new eF.d, this.zoomBodies = null
      }
      update(FF, cF, IF, KF, sF) {
        if (!sF) return this.release(), FF.wasPressed(cF);
        if (null !== this.zoomBodies) return FF.isHeld(cF) || this.endZoom(), !1;
        const AF = this.gesture.update(FF.wasPressed(cF), FF.isHeld(cF), IF, KF);
        return "hold" === AF && FF.isHeld(cF) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === AF
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var FF;
        null === (FF = this.zoomBodies) || void 0 === FF || FF.zoom(!1), this.zoomBodies = null
      }
    }
    var ZF = IF(10653),
      jF = IF(10707);
    const NF = () => ZF.d[(0, kF.i)().tapHoldTime].wheelMs,
      wF = () => ((0, rF.b)(), (0, jF.b)("controllerMenuKey")),
      EF = (FF, cF, IF) => new LF((IF => {
        const KF = FF.bodies();
        return {
          bodies: KF,
          press: cF(KF, IF)
        }
      }), (FF => {
        let {
          bodies: cF,
          press: KF
        } = FF;
        IF(cF, KF)
      })),
      gF = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      WF = FF => {
        const cF = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let IF = gF;
        const rF = new HF.c,
          RF = sF.k.subscribe("appManagerUpdated|activeInputDevice", (cF => {
            FF.deviceChanged(cF)
          }));
        let fF = null,
          MF = 0;
        const LF = () => {
          fF = null, (0, UF.g)(null)
        };
        let CF = !1;
        const jF = new DF,
          WF = FF.look,
          vF = new eF.d,
          Fc = new eF.d,
          cc = xF(FF),
          Ic = sF.k.subscribe(tF.n, (cF => {
            cc.pressPicked(FF.bodies(), cF)
          })),
          Kc = EF(FF, ((FF, cF) => FF.primaryFireDown(!cF)), ((FF, cF) => {
            FF.primaryFireUp(cF)
          })),
          sc = EF(FF, (FF => FF.altFireDown()), ((FF, cF) => {
            FF.altFireUp(cF)
          }));
        let Ac = !1,
          uc = -1 / 0,
          ic = !1,
          bc = !1;
        const oc = (0, JF.b)(pF.fb),
          rc = (0, JF.b)(pF.fb),
          Gc = new eF.d;
        let kc = !1;
        const Qc = new nF((() => FF.bodies())),
          Yc = () => {
            oc.reset(), rc.reset(), Gc.release(), Qc.release(), (0, mF.h)(!1), WF.release(), Kc.cancel(), (0, hF.f)(!1), sc.cancel(), cc.release(), vF.release(), Fc.release(), LF()
          },
          zc = function() {
            let KF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Yc(), ic = !1, KF || (Ac = !1, IF = gF, Object.assign(cF, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), FF.stopMoving())
          };
        let Bc = !1;
        const Jc = function(KF, AF, uF) {
            let iF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, YF.g)()) return void(Bc || (Bc = !0, Ac = !1, FF.stopMoving()));
            Bc = !1;
            const oF = (0, kF.i)(),
              GF = (0, yF.h)(AF, oF.moveDeadzone),
              QF = (0, bF.g)("sprint");
            IF = (0, yF.r)(IF, {
              sprintPressed: KF.wasPressed(QF),
              magnitude: GF.magnitude,
              autoSprint: oF.autoSprint,
              nowMs: uF
            }), cF.running = IF.running, cF.sprintHeld = KF.isHeld(QF), cF.x = GF.x, cF.y = GF.y, cF.magnitude = GF.speed, cF.headingOffset = GF.headingOffset, GF.magnitude > 0 && (!Ac || uF - uc >= 1e3) && (uc = uF, sF.k.YG("stickMoved")), Ac = GF.magnitude > 0;
            const zF = (0, bF.g)("jump");
            if (cF.jumpHeld = KF.isHeld(zF), cF.jumpPressed = KF.wasPressed(zF), cF.jumpPressed && FF.bodies().jumpDown(), iF) return void FF.move(cF, null);
            const BF = (0, bF.g)("sneak"),
              JF = rF.filter({
                sneakHeld: KF.isHeld(BF),
                sneakPressed: KF.wasPressed(BF),
                sneakTogglePressed: Qc.update(KF, (0, bF.g)("sneakToggle"), uF, NF(), FF.zoomAllowed())
              }, uF);
            FF.move(cF, {
              ...JF,
              mode: oF.sneakMode
            })
          },
          Sc = (FF, cF) => {
            const IF = (0, bF.g)("chat");
            if ("off" === (0, kF.i)().quickChat) return void(FF.wasPressed(IF) && (GF.b.consumeButton(IF), sF.k.YG(PF.d)));
            const KF = vF.update(FF.wasPressed(IF), FF.isHeld(IF), cF, NF());
            "tap" === KF || "hold" === KF && null === (0, zF.b)() ? sF.k.YG(PF.d) : "hold" === KF && (GF.b.consumeButton(IF), sF.k.YG(VF.o))
          },
          Vc = (cF, IF) => {
            ((FF, cF) => {
              const IF = (0, SF.c)(),
                KF = (0, bF.g)("emoteWheel");
              if ("wheel" === (0, kF.i)().emoteButton) return FF.wasPressed(KF) && (GF.b.consumeButton(KF), sF.k.YG("requestEmoteWheelPadOpen", !0)), (0, SF.c)() !== IF;
              const AF = Fc.update(FF.wasPressed(KF), FF.isHeld(KF), cF, NF());
              return "tap" === AF ? sF.k.YG("requestEmoteRepeatLast") : "hold" === AF && (GF.b.consumeButton(KF), sF.k.YG("requestEmoteWheelPadOpen", !1)), (0, SF.c)() !== IF
            })(cF, IF) || Sc(cF, IF), cF.wasPressed((0, bF.g)("inventory")) && (GF.b.consumeButton((0, bF.g)("inventory")), (0, iF.E)(wF(), "inventory", FF.hasFullInventory())), cF.wasPressed((0, bF.g)("pause")) && (GF.b.consumeButton((0, bF.g)("pause")), (0, oF.e)() === uF.q.SOCIAL ? (0, iF.D)(wF(), uF.q.SOCIAL) : (0, iF.e)(wF())), cF.wasPressed((0, bF.g)("leaderboard")) && !(0, AF.g)() && (GF.b.consumeButton((0, bF.g)("leaderboard")), ((FF, cF) => {
              if ("shop" === (0, dF.c)()) return sF.k.YG(XF.i), void(0, iF.D)(FF, uF.q.SHOP, !0);
              (0, iF.G)(FF, cF, (0, TF.x)())
            })(wF(), FF.hasLobbyTab()))
          },
          tc = (cF, IF) => {
            const KF = FF.bodies();
            ((cF, IF) => {
              const KF = (0, bF.g)("attack"),
                sF = cF.wasPressed(KF);
              sF && !Kc.isLatched() && (CF = FF.targetsBlock()), Kc.update(sF, cF.isHeld(KF), IF, "toggle" === (0, kF.i)().attackMode), Kc.isLatched() && CF ? jF.update(FF.targetsBlock(), IF) && Kc.unlatch() : jF.reset(), (0, hF.f)(Kc.isLatched())
            })(cF, IF), sc.update(cF.wasPressed((0, bF.g)("use")), cF.isHeld((0, bF.g)("use")), IF, !1), oc.update(cF.isHeld((0, bF.g)("hotbarPrevious")), IF) && FF.scrollHotbar(-1), rc.update(cF.isHeld((0, bF.g)("hotbarNext")), IF) && FF.scrollHotbar(1), ((cF, IF, KF) => {
              const sF = (0, bF.g)("perspective"),
                AF = (0, bF.g)("pickBlock"),
                uF = FF.pickBlockAllowed();
              (0, mF.h)(uF && !kc && FF.targetsBlock());
              const iF = () => {
                IF.pickBlock() && (kc = !0, (0, mF.h)(!1))
              };
              if (!uF || AF !== sF) return Gc.release(), cF.wasPressed(sF) && IF.swapCameraZoom(), void(uF && cF.wasPressed(AF) && iF());
              const oF = Gc.update(cF.wasPressed(AF), cF.isHeld(AF), KF, NF());
              "tap" === oF ? iF() : "hold" === oF && IF.swapCameraZoom()
            })(cF, KF, IF), ((cF, IF, KF) => {
              const sF = (0, bF.g)("drop");
              if (cF.wasPressed(sF)) {
                IF.dropItem(!1);
                const FF = (0, kF.i)();
                "off" !== FF.buttonRepeat && (fF = KF, MF = ZF.d[FF.tapHoldTime].dropStackMs, (0, UF.g)(MF))
              }
              null !== fF && (!cF.isHeld(sF) || FF.selectedSlotEmpty() ? LF() : KF - fF >= MF && (LF(), IF.dropItem(!0)))
            })(cF, KF, IF), cc.update(KF, cF, IF, NF()), Vc(cF, IF)
          },
          Rc = GF.b.register({
            name: "gameplay",
            isActive: () => {
              const cF = Ac && "keyboardMouse" === KF.c.get("activeInputDevice") && !(0, QF.I)(),
                IF = (0, QF.j)() ? [qF.e] : [];
              return ((0, QF.j)() || cF) && (0, BF.d)(IF) && FF.hasPlayer()
            },
            onFrame: FF => {
              const cF = performance.now(),
                IF = (0, kF.i)(),
                KF = (0, yF.v)(FF, (0, yF.j)(IF, (0, bF.g)("pause"), (0, lF.b)().isSupported())),
                sF = (0, yF.i)(KF, IF.swapSticks);
              return (0, QF.j)() ? (ic = !1, (0, BF.d)() ? (bc = !1, WF.update(sF.look, IF, KF.isHeld((0, bF.g)("use"))), Jc(KF, sF.move, cF), void tc(KF, cF)) : (bc || (bc = !0, rF.lostToPadScreen(), zc()), void Sc(KF, cF))) : (ic || (Yc(), ic = !0), void Jc(KF, sF.move, cF))
            },
            onDeactivate: FF => {
              (0, QF.j)() && rF.lostToPadScreen(), zc(FF)
            },
            onPeekFrame: cF => {
              (0, QF.j)() && (0, BF.d)(qF.i) && FF.hasPlayer() ? Jc(cF, (0, yF.i)(cF, (0, kF.i)().swapSticks).move, performance.now(), !0) : zc()
            }
          }),
          pc = (0, qF.f)(FF),
          fc = (() => {
            const FF = sF.k.subscribe(aF.d, (FF => {
              !FF && (0, QF.j)() && "inGame" === KF.c.get("gameState") && sF.k.YG("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              sF.k.unsubscribe(FF)
            }
          })();
        return () => {
          zc(), FF.uninstall(), (0, OF.f)(!1), (0, mF.h)(!1), sF.k.unsubscribe(RF), sF.k.unsubscribe(Ic), Rc(), pc(), fc(), WF.uninstall()
        }
      }
  },
  44019: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => YF,
      f: () => BF,
      i: () => QF
    });
    var KF = IF(1496),
      sF = IF(5457),
      AF = IF(10785),
      uF = IF(39921),
      iF = IF(2012),
      bF = IF(1390),
      oF = IF(10221),
      rF = IF(10699),
      GF = IF(10810);
    const kF = {
        emoteWheel: AF.f,
        quickChatWheel: rF.c,
        actionWheel: GF.o
      },
      QF = Object.keys(kF),
      YF = "dead",
      zF = FF => (0, KF.p)().includes(FF),
      BF = FF => {
        const cF = [(0, oF.j)(YF, (() => FF.hasPlayer() && FF.isPlayerDead())), (0, oF.j)("sleeping", (() => zF(uF.d))), (0, oF.j)("turnstile", (() => zF(bF.h))), (0, oF.j)("videoAd", iF.c), (0, oF.j)("replay", (() => (0, sF.g)() || FF.isReplayMode())), (0, oF.j)("freeCamera", (() => FF.isFreeCameraOn())), ...Object.entries(kF).map((FF => {
          let [cF, IF] = FF;
          return (0, oF.j)(cF, IF)
        }))];
        return () => {
          for (const FF of cF) FF()
        }
      }
  },
  44010: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      h: () => bF,
      i: () => iF,
      j: () => rF,
      n: () => uF,
      o: () => AF,
      r: () => oF,
      v: () => GF
    });
    var KF = IF(10161);
    class sF {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(FF, cF, IF) {
        const sF = (0, KF.n)(FF, cF.lookDeadzone);
        if (Math.hypot(sF.x, sF.y) < .9 || Math.abs(sF.x) < Math.abs(sF.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = IF);
        const AF = (uF = cF.lookSensitivityX, Math.min(1, 100 / uF));
        var uF;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (IF - this.fullTiltSinceMs - 250 * AF) / (200 * AF)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const AF = (FF, cF, IF, sF, AF) => {
        let uF = 1;
        return "boost" === IF.lookCurve ? uF = FF.update(cF, IF, AF) : FF.reset(),
          function(FF, cF) {
            let {
              yawBoost: IF = 1,
              aiming: sF = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const AF = (0, KF.k)((0, KF.n)(FF, cF.lookDeadzone), cF.lookCurve),
              uF = 220 * Math.PI / 180,
              iF = sF ? cF.aimLookSensitivity / 100 : 1,
              bF = cF.lookSensitivityX / 100 * iF,
              oF = cF.lookSensitivityY / 100 * iF;
            return {
              yawRadPerSec: AF.x * uF * bF * IF * (cF.invertLookX ? -1 : 1),
              pitchRadPerSec: AF.y * uF * .7 * oF * (cF.invertLookY ? -1 : 1)
            }
          }(cF, IF, {
            yawBoost: uF,
            aiming: sF
          })
      },
      uF = (FF, cF) => {
        const IF = Math.max(0, Math.min(250, cF)) / 1e3;
        return {
          Jm: FF.yawRadPerSec * IF,
          Rm: FF.pitchRadPerSec * IF
        }
      },
      iF = (FF, cF) => cF ? {
        move: FF.rightStick,
        look: FF.leftStick
      } : {
        move: FF.leftStick,
        look: FF.rightStick
      },
      bF = (FF, cF) => {
        const IF = (0, KF.n)(FF, cF),
          sF = Math.min(1, Math.hypot(IF.x, IF.y));
        return {
          magnitude: sF,
          speed: Math.min(1, sF / .8),
          headingOffset: 0 === sF ? 0 : Math.atan2(IF.x, -IF.y),
          x: IF.x,
          y: IF.y
        }
      },
      oF = (FF, cF) => {
        let {
          sprintPressed: IF,
          magnitude: KF,
          autoSprint: sF,
          nowMs: AF
        } = cF;
        const uF = IF ? AF : FF.latchedAtMs,
          iF = (FF => {
            let {
              running: cF,
              magnitude: IF,
              sprintPressed: KF,
              autoSprint: sF
            } = FF;
            return !(IF < .5) && (!!KF || !!(sF && IF >= .9) || cF)
          })({
            running: FF.running,
            magnitude: KF,
            sprintPressed: AF - uF <= 1e3,
            autoSprint: sF
          });
        return {
          running: iF,
          latchedAtMs: iF ? -1 / 0 : uF
        }
      },
      rF = (FF, cF, IF) => IF && FF.gyroAiming && "button" === FF.gyroActivation && FF.gyroButton !== cF ? FF.gyroButton : null,
      GF = (FF, cF) => cF ? {
        ...FF,
        isHeld: IF => IF !== cF && FF.isHeld(IF),
        wasPressed: IF => IF !== cF && FF.wasPressed(IF),
        wasReleased: IF => IF !== cF && FF.wasReleased(IF),
        value: IF => IF === cF ? 0 : FF.value(IF)
      } : FF
  },
  44025: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      g: () => KF
    });
    const KF = FF => {
      let {
        mode: cF,
        sneakHeld: IF,
        sneakPressed: KF,
        sneakTogglePressed: sF,
        descending: AF,
        canCrouch: uF,
        toggled: iF
      } = FF;
      return uF ? AF ? {
        crouchHeld: IF,
        toggled: !1
      } : "hold" === cF ? {
        crouchHeld: IF,
        toggled: sF ? !iF : iF
      } : {
        crouchHeld: !1,
        toggled: KF || sF ? !iF : iF
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class sF {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(FF, cF) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = cF, this.graceEndsMs = cF + 500);
        const IF = cF < this.graceEndsMs;
        return IF && (FF.sneakPressed || FF.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, cF + 300))), FF.sneakHeld ? IF && FF.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: FF.sneakHeld && !this.ignoringHeld,
          sneakPressed: FF.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: FF.sneakTogglePressed && !IF
        }
      }
    }
  },
  44002: (FF, cF, IF) => {
    IF(10844)
  },
  44006: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => VF
    });
    var KF = IF(34),
      sF = IF(10785),
      AF = IF(10800),
      uF = IF(10174),
      iF = IF(10214),
      bF = IF(10186),
      oF = IF(44010),
      rF = IF(44019),
      GF = IF(10221),
      kF = IF(10161),
      QF = IF(10699),
      YF = IF(10810);
    const zF = [{
        isOpen: sF.g,
        openButton: () => (0, uF.g)("emoteWheel"),
        aim: FF => {
          KF.k.YG("emoteWheelPadAim", FF)
        },
        commit: FF => {
          KF.k.YG("requestEmoteWheelPadCommit", FF)
        },
        close: () => {
          KF.k.YG("requestEmoteWheelClose")
        }
      }, {
        isOpen: QF.c,
        openButton: () => (0, uF.g)("chat"),
        aim: FF => {
          KF.k.YG(QF.g, FF)
        },
        commit: FF => {
          KF.k.YG(QF.m, FF)
        },
        close: () => {
          KF.k.YG(QF.k)
        },
        keptOpenBy: [rF.e]
      }, {
        isOpen: YF.o,
        openButton: () => (0, uF.g)("actionButton"),
        aim: FF => {
          KF.k.YG(YF.e, FF)
        },
        commit: FF => {
          KF.k.YG(YF.g, FF)
        },
        close: () => {
          KF.k.YG(YF.f)
        }
      }],
      BF = () => {
        var FF;
        return null !== (FF = zF.find((FF => FF.isOpen()))) && void 0 !== FF ? FF : null
      },
      JF = FF => (0, uF.N)(FF.openButton()),
      SF = (FF, cF) => !(0, kF.Q)(FF.frame.values, cF),
      VF = () => {
        let FF = null,
          cF = !1,
          IF = !1;
        return iF.b.register({
          name: "wheel",
          isActive: () => null !== BF(),
          peek: () => {
            const FF = BF();
            return FF && JF(FF) ? null : {
              over: "gameplay",
              stick: (0, bF.i)().swapSticks ? "right" : "left"
            }
          },
          onFrame: KF => {
            var sF;
            const kF = BF();
            if (!kF) return;
            if (null !== (0, GF.c)([...rF.i, ...null !== (sF = kF.keptOpenBy) && void 0 !== sF ? sF : []])) return void kF.close();
            const QF = kF.openButton(),
              YF = (0, oF.i)(KF.frame, (0, bF.i)().swapSticks),
              zF = JF(kF) ? YF.move : YF.look;
            FF !== kF ? (FF = kF, cF = !SF(KF, QF) || Math.hypot(zF.x, zF.y) >= AF.B, IF = !1) : IF && (IF = !1, SF(KF, QF) && (cF = !1)), kF.aim(zF);
            const VF = (0, uF.g)("menuConfirm"),
              tF = (0, uF.g)("menuBack");
            return KF.wasPressed(tF) ? (iF.b.consumeButton(tF), void kF.close()) : KF.wasPressed(VF) || KF.wasPressed(QF) ? (iF.b.consumeButton(VF), iF.b.consumeButton(QF), void kF.commit(!1)) : void(cF && SF(KF, QF) && (cF = !1, kF.commit(!0)))
          },
          onDeactivate: () => {
            IF = null !== FF && BF() === FF, IF || (FF = null, cF = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);