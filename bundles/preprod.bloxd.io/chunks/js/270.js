export const id = 270;
export const ids = [270];
export const modules = {
  39263: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => hF,
      d: () => DF
    });
    var HF = pF(3273),
      oF = pF(1659),
      vF = pF(51),
      WF = pF(7759),
      tF = pF(3123),
      KF = pF(1433),
      zF = pF(2223),
      CF = pF(2200),
      qF = pF(1665),
      gF = pF(1314),
      iF = pF(39268),
      lF = pF(1233),
      sF = pF.n(lF),
      ZF = pF(1508),
      yF = pF(1550),
      JF = pF(1416),
      RF = pF(1429);
    const DF = "SleepingOverlay";

    function hF() {
      const {
        t: FF
      } = (0, gF.C)(), [jF, pF] = (0, vF.useState)(!1), [lF, hF] = (0, vF.useState)(null), [OF, YF] = (0, vF.useState)(1), [XF, QF] = (0, vF.useState)(!1), [mF, IF] = (0, vF.useState)(!1), MF = (0, vF.useRef)(0), TF = (0, vF.useRef)(!1), LF = (0, vF.useRef)(!1), xF = (0, vF.useRef)(), fF = (0, vF.useRef)(null);

      function aF() {
        const FF = null !== lF && void 0 !== lF ? lF : "Rested Speed";
        zF.gameBridge.send("wakeUp", mF ? FF : null), fF.current = null, pF(!1), hF(null), YF(1), QF(!1), IF(!1)
      }

      function VF() {
        return !XF && (aF(), !0)
      }
      return (0, oF.h)("PlayerPhysicsTypeUpdate", (FF => {
        FF !== fF.current && (fF.current = FF, FF === WF.o.SLEEPING ? (LF.current || (MF.current = zF.gameBridge.lookup("cameraZoom", null), LF.current = !0), TF.current = !0, zF.gameBridge.send("setCameraZoom", 3), pF(!0), YF(function() {
          for (const FF of zF.gameBridge.lookup("blocksStandingOn", null)) {
            if (iF.c.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
            if (iF.c.woolBeds.includes(FF)) return console.log(`Found woold bed: ${FF}`), 2;
            if (iF.c.strongBeds.includes(FF)) return console.log(`Found strong bed ${FF}`), 3
          }
          return 1
        }())) : (LF.current = !1, pF(!1), hF(null), YF(1)))
      })), (0, vF.useEffect)((() => () => {
        (0, KF.l)(DF)
      }), []), (0, vF.useEffect)((() => {
        jF ? (0, KF.m)(DF) : ((0, KF.l)(DF), TF.current && (zF.gameBridge.send("setCameraZoom", MF.current), TF.current = !1))
      }), [jF]), (0, JF.r)("overlay", xF, VF, jF), (0, RF.jsx)(HF.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: jF,
        timeout: 300,
        nodeRef: xF,
        unmountOnExit: !0,
        children: (0, RF.jsx)("div", {
          ref: xF,
          onClick: FF => {
            VF() && FF.stopPropagation()
          },
          children: (0, RF.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, RF.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: tF.h.map((jF => (0, RF.jsxs)(bF, {
                restedEffect: jF,
                iW: lF,
                setChosenRestedEffect: hF,
                children: [(0, RF.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, RF.jsx)(CF.d, {
                    text: [{
                      icon: jF
                    }]
                  }), tF.f[jF].shortName]
                }), (0, RF.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: FF(tF.f[jF].description, {
                    time: tF.f[jF].effectLevelDurations[OF] / 6e4
                  })
                })]
              }, jF)))
            }), (0, RF.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, RF.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, RF.jsxs)(qF.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: FF => {
                  mF ? aF() : (QF(!0), (0, ZF.Y)((() => {
                    QF(!1), IF(!0)
                  }), !0)), FF.stopPropagation()
                },
                loading: XF,
                children: [!mF && (0, RF.jsxs)(RF.Fragment, {
                  children: [(0, RF.jsx)(yF.e, {
                    name: "film"
                  }), " ", FF("classicGame:watchAdToGetRestedPerk")]
                }), mF && FF("classicGame:wakeUp")]
              }), (0, RF.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, RF.jsx)("div", {
                  className: sF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === OF
                  }),
                  children: (0, RF.jsx)(CF.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, RF.jsx)("div", {
                  className: sF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === OF
                  }),
                  children: (0, RF.jsx)(CF.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, RF.jsx)("div", {
                  className: sF()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === OF
                  }),
                  children: (0, RF.jsx)(CF.d, {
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
    const bF = (0, vF.memo)((function(FF) {
      let {
        children: jF,
        restedEffect: pF,
        iW: HF,
        setChosenRestedEffect: oF
      } = FF;
      return pF === HF ? (0, RF.jsx)(qF.l, {
        onClick: FF => {
          FF.stopPropagation()
        },
        children: jF
      }) : (0, RF.jsx)(qF.g, {
        onClick: FF => {
          oF(pF), FF.stopPropagation()
        },
        children: jF
      })
    }))
  },
  43335: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => PF
    });
    var HF = pF(20),
      oF = pF(23),
      vF = pF(5291),
      WF = pF(344),
      tF = pF(1866),
      KF = pF(9737),
      zF = pF(5315),
      CF = pF(10234),
      qF = pF(9767),
      gF = pF(9748),
      iF = pF(9773),
      lF = pF(1603),
      sF = pF(1928),
      ZF = pF(9780),
      yF = pF(10194),
      JF = pF(10349),
      RF = pF(10239),
      DF = pF(10354),
      hF = pF(2223),
      bF = pF(9725),
      OF = pF(10276),
      YF = pF(10272),
      XF = pF(10237);
    class QF {
      constructor() {
        this.lostAtMs = null
      }
      update(FF, jF) {
        return FF ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= jF, jF - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class mF {
      constructor(FF, jF) {
        this.press = FF, this.release = jF, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(FF, jF, pF, HF) {
        if (FF && null === this.downAtMs) return this.downAtMs = pF, this.latched = HF, void(this.token = this.press(HF));
        null !== this.downAtMs && (this.latched ? FF && this.end() : !jF && pF - this.downAtMs >= 40 && this.end())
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
    const IF = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      MF = FF => {
        let jF = null;
        const pF = new XF.d,
          HF = () => {
            jF && (((FF, jF, pF) => {
              switch (pF.kind) {
                case "reload":
                  return void jF.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void jF.specialActionUp(pF.action);
                case "customButton":
                  return void hF.gameBridge.send("pressCustomButton", {
                    id: pF.id,
                    down: !1
                  });
                case "touchButton":
                  FF.pressTouchButton(!1)
              }
            })(FF, jF.bodies, jF.action), jF = null)
          },
          vF = (pF, oF, vF, WF) => {
            HF(), jF = {
              action: oF,
              bodies: pF,
              heldBy: vF,
              atMs: WF
            }, ((FF, jF, pF) => {
              switch (pF.kind) {
                case "reload":
                  return jF.reloadGun(), void jF.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void jF.specialActionDown(pF.action);
                case "customButton":
                  return void hF.gameBridge.send("pressCustomButton", {
                    id: pF.id,
                    down: !0
                  });
                case "touchButton":
                  FF.pressTouchButton(!0)
              }
            })(FF, pF, oF)
          };
        return {
          update: (WF, tF, zF, CF) => {
            var gF;
            const iF = (0, OF.o)(FF.contextActionInputs()),
              lF = null !== (gF = iF[0]) && void 0 !== gF ? gF : IF;
            (0, YF.b)((0, OF.g)(lF) ? lF : null);
            const sF = (0, OF.c)(iF);
            (0, YF.c)(sF);
            const ZF = (0, KF.j)("actionButton");
            if (sF) {
              const FF = pF.update(tF.wasPressed(ZF), tF.isHeld(ZF), zF, CF);
              "tap" === FF ? vF(WF, lF, [ZF], zF) : "hold" === FF && (qF.d.consumeButton(ZF), oF.l.Hq(DF.k, iF))
            } else pF.release(), tF.wasPressed(ZF) && vF(WF, lF, [ZF], zF);
            jF && zF - jF.atMs >= 40 && !jF.heldBy.some((FF => (0, bF.K)(tF.frame.values, FF))) && HF()
          },
          pressPicked: (FF, jF) => {
            vF(FF, jF, [(0, KF.j)("menuConfirm"), (0, KF.j)("actionButton")], performance.now())
          },
          release: () => {
            pF.release(), HF(), (0, YF.b)(null), (0, YF.c)(!1)
          }
        }
      };
    var TF = pF(9722);
    var LF = pF(43330),
      xF = pF(10289),
      fF = pF(3581),
      aF = pF(9759),
      VF = pF(10383);
    var EF = pF(43325),
      dF = pF(10387),
      nF = pF(43339),
      BF = pF(10367),
      AF = pF(10291),
      UF = pF(10297),
      eF = pF(10299);
    class GF {
      constructor(FF) {
        this.bodies = FF, this.gesture = new XF.d, this.zoomBodies = null
      }
      update(FF, jF, pF, HF, oF) {
        if (!oF) return this.release(), FF.wasPressed(jF);
        if (null !== this.zoomBodies) return FF.isHeld(jF) || this.endZoom(), !1;
        const vF = this.gesture.update(FF.wasPressed(jF), FF.isHeld(jF), pF, HF);
        return "hold" === vF && FF.isHeld(jF) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === vF
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var FF;
        null === (FF = this.zoomBodies) || void 0 === FF || FF.zoom(!1), this.zoomBodies = null
      }
    }
    var SF = pF(10197),
      wF = pF(10256);
    const cF = () => SF.d[(0, gF.h)().tapHoldTime].wheelMs,
      uF = () => ((0, CF.e)(), (0, wF.e)("controllerMenuKey")),
      rF = (FF, jF, pF) => new mF((pF => {
        const HF = FF.bodies();
        return {
          bodies: HF,
          press: jF(HF, pF)
        }
      }), (FF => {
        let {
          bodies: jF,
          press: HF
        } = FF;
        pF(jF, HF)
      })),
      kF = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      PF = FF => {
        const jF = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let pF = kF;
        const CF = new nF.d,
          hF = oF.l.subscribe("appManagerUpdated|activeInputDevice", (jF => {
            FF.deviceChanged(jF)
          }));
        let OF = null,
          YF = 0;
        const mF = () => {
          OF = null, (0, AF.g)(null)
        };
        let IF = !1;
        const wF = new QF,
          PF = FF.look,
          NF = new XF.d,
          Fj = new XF.d,
          jj = MF(FF),
          pj = oF.l.subscribe(DF.o, (jF => {
            jj.pressPicked(FF.bodies(), jF)
          })),
          Hj = rF(FF, ((FF, jF) => FF.primaryFireDown(!jF)), ((FF, jF) => {
            FF.primaryFireUp(jF)
          })),
          oj = rF(FF, (FF => FF.altFireDown()), ((FF, jF) => {
            FF.altFireUp(jF)
          }));
        let vj = !1,
          Wj = -1 / 0,
          tj = !1,
          Kj = !1;
        const zj = (0, yF.d)(bF.$),
          Cj = (0, yF.d)(bF.$),
          qj = new XF.d;
        let gj = !1;
        const ij = new GF((() => FF.bodies())),
          lj = () => {
            zj.reset(), Cj.reset(), qj.release(), ij.release(), (0, eF.d)(!1), PF.release(), Hj.cancel(), (0, UF.h)(!1), oj.cancel(), jj.release(), NF.release(), Fj.release(), mF()
          },
          sj = function() {
            let HF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            lj(), tj = !1, HF || (vj = !1, pF = kF, Object.assign(jF, {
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
        let Zj = !1;
        const yj = function(HF, vF, WF) {
            let tF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, lF.k)()) return void(Zj || (Zj = !0, vj = !1, FF.stopMoving()));
            Zj = !1;
            const zF = (0, gF.h)(),
              qF = (0, EF.i)(vF, zF.moveDeadzone),
              iF = (0, KF.j)("sprint");
            pF = (0, EF.v)(pF, {
              sprintPressed: HF.wasPressed(iF),
              magnitude: qF.magnitude,
              autoSprint: zF.autoSprint,
              nowMs: WF
            }), jF.running = pF.running, jF.sprintHeld = HF.isHeld(iF), jF.x = qF.x, jF.y = qF.y, jF.magnitude = qF.speed, jF.headingOffset = qF.headingOffset, qF.magnitude > 0 && (!vj || WF - Wj >= 1e3) && (Wj = WF, oF.l.Hq("stickMoved")), vj = qF.magnitude > 0;
            const sF = (0, KF.j)("jump");
            if (jF.jumpHeld = HF.isHeld(sF), jF.jumpPressed = HF.wasPressed(sF), jF.jumpPressed && FF.bodies().jumpDown(), tF) return void FF.move(jF, null);
            const ZF = (0, KF.j)("sneak"),
              yF = CF.filter({
                sneakHeld: HF.isHeld(ZF),
                sneakPressed: HF.wasPressed(ZF),
                sneakTogglePressed: ij.update(HF, (0, KF.j)("sneakToggle"), WF, cF(), FF.zoomAllowed())
              }, WF);
            FF.move(jF, {
              ...yF,
              mode: zF.sneakMode
            })
          },
          Jj = (FF, jF) => {
            const pF = (0, KF.j)("chat");
            if ("off" === (0, gF.h)().quickChat) return void(FF.wasPressed(pF) && (qF.d.consumeButton(pF), oF.l.Hq(xF.c)));
            const HF = NF.update(FF.wasPressed(pF), FF.isHeld(pF), jF, cF());
            "tap" === HF || "hold" === HF && null === (0, sF.c)() ? oF.l.Hq(xF.c) : "hold" === HF && (qF.d.consumeButton(pF), oF.l.Hq(RF.l))
          },
          Rj = (jF, pF) => {
            ((FF, jF) => {
              const pF = (0, JF.b)(),
                HF = (0, KF.j)("emoteWheel");
              if ("wheel" === (0, gF.h)().emoteButton) return FF.wasPressed(HF) && (qF.d.consumeButton(HF), oF.l.Hq("requestEmoteWheelPadOpen", !0)), (0, JF.b)() !== pF;
              const vF = Fj.update(FF.wasPressed(HF), FF.isHeld(HF), jF, cF());
              return "tap" === vF ? oF.l.Hq("requestEmoteRepeatLast") : "hold" === vF && (qF.d.consumeButton(HF), oF.l.Hq("requestEmoteWheelPadOpen", !1)), (0, JF.b)() !== pF
            })(jF, pF) || Jj(jF, pF), jF.wasPressed((0, KF.j)("inventory")) && (qF.d.consumeButton((0, KF.j)("inventory")), (0, tF.F)(uF(), "inventory", FF.hasFullInventory())), jF.wasPressed((0, KF.j)("pause")) && (qF.d.consumeButton((0, KF.j)("pause")), (0, zF.d)() === WF.q.SOCIAL ? (0, tF.B)(uF(), WF.q.SOCIAL) : (0, tF.e)(uF())), jF.wasPressed((0, KF.j)("leaderboard")) && !(0, vF.e)() && (qF.d.consumeButton((0, KF.j)("leaderboard")), ((FF, jF) => {
              if ("shop" === (0, aF.d)()) return oF.l.Hq(VF.m), void(0, tF.B)(FF, WF.q.SHOP, !0);
              (0, tF.J)(FF, jF, (0, fF.r)())
            })(uF(), FF.hasLobbyTab()))
          },
          Dj = (jF, pF) => {
            const HF = FF.bodies();
            ((jF, pF) => {
              const HF = (0, KF.j)("attack"),
                oF = jF.wasPressed(HF);
              oF && !Hj.isLatched() && (IF = FF.targetsBlock()), Hj.update(oF, jF.isHeld(HF), pF, "toggle" === (0, gF.h)().attackMode), Hj.isLatched() && IF ? wF.update(FF.targetsBlock(), pF) && Hj.unlatch() : wF.reset(), (0, UF.h)(Hj.isLatched())
            })(jF, pF), oj.update(jF.wasPressed((0, KF.j)("use")), jF.isHeld((0, KF.j)("use")), pF, !1), zj.update(jF.isHeld((0, KF.j)("hotbarPrevious")), pF) && FF.scrollHotbar(-1), Cj.update(jF.isHeld((0, KF.j)("hotbarNext")), pF) && FF.scrollHotbar(1), ((jF, pF, HF) => {
              const oF = (0, KF.j)("perspective"),
                vF = (0, KF.j)("pickBlock"),
                WF = FF.pickBlockAllowed();
              (0, eF.d)(WF && !gj && FF.targetsBlock());
              const tF = () => {
                pF.pickBlock() && (gj = !0, (0, eF.d)(!1))
              };
              if (!WF || vF !== oF) return qj.release(), jF.wasPressed(oF) && pF.swapCameraZoom(), void(WF && jF.wasPressed(vF) && tF());
              const zF = qj.update(jF.wasPressed(vF), jF.isHeld(vF), HF, cF());
              "tap" === zF ? tF() : "hold" === zF && pF.swapCameraZoom()
            })(jF, HF, pF), ((jF, pF, HF) => {
              const oF = (0, KF.j)("drop");
              if (jF.wasPressed(oF)) {
                pF.dropItem(!1);
                const FF = (0, gF.h)();
                "off" !== FF.buttonRepeat && (OF = HF, YF = SF.d[FF.tapHoldTime].dropStackMs, (0, AF.g)(YF))
              }
              null !== OF && (!jF.isHeld(oF) || FF.selectedSlotEmpty() ? mF() : HF - OF >= YF && (mF(), pF.dropItem(!0)))
            })(jF, HF, pF), jj.update(HF, jF, pF, cF()), Rj(jF, pF)
          },
          hj = qF.d.register({
            name: "gameplay",
            isActive: () => {
              const jF = vj && "keyboardMouse" === HF.e.get("activeInputDevice") && !(0, iF.E)(),
                pF = (0, iF.i)() ? [LF.c] : [];
              return ((0, iF.i)() || jF) && (0, ZF.e)(pF) && FF.hasPlayer()
            },
            onFrame: FF => {
              const jF = performance.now(),
                pF = (0, gF.h)(),
                HF = (0, EF.z)(FF, (0, EF.n)(pF, (0, KF.j)("pause"), (0, dF.b)().isSupported())),
                oF = (0, EF.j)(HF, pF.swapSticks);
              return (0, iF.i)() ? (tj = !1, (0, ZF.e)() ? (Kj = !1, PF.update(oF.look, pF, HF.isHeld((0, KF.j)("use"))), yj(HF, oF.move, jF), void Dj(HF, jF)) : (Kj || (Kj = !0, CF.lostToPadScreen(), sj()), void Jj(HF, jF))) : (tj || (lj(), tj = !0), void yj(HF, oF.move, jF))
            },
            onDeactivate: FF => {
              (0, iF.i)() && CF.lostToPadScreen(), sj(FF)
            },
            onPeekFrame: jF => {
              (0, iF.i)() && (0, ZF.e)(LF.j) && FF.hasPlayer() ? yj(jF, (0, EF.j)(jF, (0, gF.h)().swapSticks).move, performance.now(), !0) : sj()
            }
          }),
          bj = (0, LF.g)(FF),
          Oj = (() => {
            const FF = oF.l.subscribe(TF.b, (FF => {
              !FF && (0, iF.i)() && "inGame" === HF.e.get("gameState") && oF.l.Hq("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              oF.l.unsubscribe(FF)
            }
          })();
        return () => {
          sj(), FF.uninstall(), (0, BF.g)(!1), (0, eF.d)(!1), oF.l.unsubscribe(hF), oF.l.unsubscribe(pj), hj(), bj(), Oj(), PF.uninstall()
        }
      }
  },
  43330: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => lF,
      g: () => ZF,
      j: () => iF
    });
    var HF = pF(1433),
      oF = pF(5291),
      vF = pF(10334),
      WF = pF(39263),
      tF = pF(1987),
      KF = pF(1310),
      zF = pF(9780),
      CF = pF(10239),
      qF = pF(10354);
    const gF = {
        emoteWheel: vF.g,
        quickChatWheel: CF.c,
        actionWheel: qF.r
      },
      iF = Object.keys(gF),
      lF = "dead",
      sF = FF => (0, HF.k)().includes(FF),
      ZF = FF => {
        const jF = [(0, zF.l)(lF, (() => FF.hasPlayer() && FF.isPlayerDead())), (0, zF.l)("sleeping", (() => sF(WF.d))), (0, zF.l)("turnstile", (() => sF(KF.h))), (0, zF.l)("videoAd", tF.g), (0, zF.l)("replay", (() => (0, oF.e)() || FF.isReplayMode())), (0, zF.l)("freeCamera", (() => FF.isFreeCameraOn())), ...Object.entries(gF).map((FF => {
          let [jF, pF] = FF;
          return (0, zF.l)(jF, pF)
        }))];
        return () => {
          for (const FF of jF) FF()
        }
      }
  },
  43325: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => KF,
      j: () => tF,
      n: () => CF,
      q: () => WF,
      r: () => vF,
      v: () => zF,
      z: () => qF
    });
    var HF = pF(9725);
    class oF {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(FF, jF, pF) {
        const oF = (0, HF.i)(FF, jF.lookDeadzone);
        if (Math.hypot(oF.x, oF.y) < .9 || Math.abs(oF.x) < Math.abs(oF.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = pF);
        const vF = (WF = jF.lookSensitivityX, Math.min(1, 100 / WF));
        var WF;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (pF - this.fullTiltSinceMs - 250 * vF) / (200 * vF)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const vF = (FF, jF, pF, oF, vF) => {
        let WF = 1;
        return "boost" === pF.lookCurve ? WF = FF.update(jF, pF, vF) : FF.reset(),
          function(FF, jF) {
            let {
              yawBoost: pF = 1,
              aiming: oF = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const vF = (0, HF.h)((0, HF.i)(FF, jF.lookDeadzone), jF.lookCurve),
              WF = 220 * Math.PI / 180,
              tF = oF ? jF.aimLookSensitivity / 100 : 1,
              KF = jF.lookSensitivityX / 100 * tF,
              zF = jF.lookSensitivityY / 100 * tF;
            return {
              yawRadPerSec: vF.x * WF * KF * pF * (jF.invertLookX ? -1 : 1),
              pitchRadPerSec: vF.y * WF * .7 * zF * (jF.invertLookY ? -1 : 1)
            }
          }(jF, pF, {
            yawBoost: WF,
            aiming: oF
          })
      },
      WF = (FF, jF) => {
        const pF = Math.max(0, Math.min(250, jF)) / 1e3;
        return {
          lV: FF.yawRadPerSec * pF,
          sV: FF.pitchRadPerSec * pF
        }
      },
      tF = (FF, jF) => jF ? {
        move: FF.rightStick,
        look: FF.leftStick
      } : {
        move: FF.leftStick,
        look: FF.rightStick
      },
      KF = (FF, jF) => {
        const pF = (0, HF.i)(FF, jF),
          oF = Math.min(1, Math.hypot(pF.x, pF.y));
        return {
          magnitude: oF,
          speed: Math.min(1, oF / .8),
          headingOffset: 0 === oF ? 0 : Math.atan2(pF.x, -pF.y),
          x: pF.x,
          y: pF.y
        }
      },
      zF = (FF, jF) => {
        let {
          sprintPressed: pF,
          magnitude: HF,
          autoSprint: oF,
          nowMs: vF
        } = jF;
        const WF = pF ? vF : FF.latchedAtMs,
          tF = (FF => {
            let {
              running: jF,
              magnitude: pF,
              sprintPressed: HF,
              autoSprint: oF
            } = FF;
            return !(pF < .5) && (!!HF || !!(oF && pF >= .9) || jF)
          })({
            running: FF.running,
            magnitude: HF,
            sprintPressed: vF - WF <= 1e3,
            autoSprint: oF
          });
        return {
          running: tF,
          latchedAtMs: tF ? -1 / 0 : WF
        }
      },
      CF = (FF, jF, pF) => pF && FF.gyroAiming && "button" === FF.gyroActivation && FF.gyroButton !== jF ? FF.gyroButton : null,
      qF = (FF, jF) => jF ? {
        ...FF,
        isHeld: pF => pF !== jF && FF.isHeld(pF),
        wasPressed: pF => pF !== jF && FF.wasPressed(pF),
        wasReleased: pF => pF !== jF && FF.wasReleased(pF),
        value: pF => pF === jF ? 0 : FF.value(pF)
      } : FF
  },
  43339: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      f: () => HF
    });
    const HF = FF => {
      let {
        mode: jF,
        sneakHeld: pF,
        sneakPressed: HF,
        sneakTogglePressed: oF,
        descending: vF,
        canCrouch: WF,
        toggled: tF
      } = FF;
      return WF ? vF ? {
        crouchHeld: pF,
        toggled: !1
      } : "hold" === jF ? {
        crouchHeld: pF,
        toggled: oF ? !tF : tF
      } : {
        crouchHeld: !1,
        toggled: HF || oF ? !tF : tF
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class oF {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(FF, jF) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = jF, this.graceEndsMs = jF + 500);
        const pF = jF < this.graceEndsMs;
        return pF && (FF.sneakPressed || FF.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, jF + 300))), FF.sneakHeld ? pF && FF.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: FF.sneakHeld && !this.ignoringHeld,
          sneakPressed: FF.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: FF.sneakTogglePressed && !pF
        }
      }
    }
  },
  43315: (FF, jF, pF) => {
    pF(10387)
  },
  43319: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => RF
    });
    var HF = pF(23),
      oF = pF(10334),
      vF = pF(10346),
      WF = pF(9737),
      tF = pF(9767),
      KF = pF(9748),
      zF = pF(43325),
      CF = pF(43330),
      qF = pF(9780),
      gF = pF(9725),
      iF = pF(10239),
      lF = pF(10354);
    const sF = [{
        isOpen: oF.k,
        openButton: () => (0, WF.j)("emoteWheel"),
        aim: FF => {
          HF.l.Hq("emoteWheelPadAim", FF)
        },
        commit: FF => {
          HF.l.Hq("requestEmoteWheelPadCommit", FF)
        },
        close: () => {
          HF.l.Hq("requestEmoteWheelClose")
        }
      }, {
        isOpen: iF.c,
        openButton: () => (0, WF.j)("chat"),
        aim: FF => {
          HF.l.Hq(iF.e, FF)
        },
        commit: FF => {
          HF.l.Hq(iF.j, FF)
        },
        close: () => {
          HF.l.Hq(iF.g)
        },
        keptOpenBy: [CF.c]
      }, {
        isOpen: lF.r,
        openButton: () => (0, WF.j)("actionButton"),
        aim: FF => {
          HF.l.Hq(lF.e, FF)
        },
        commit: FF => {
          HF.l.Hq(lF.j, FF)
        },
        close: () => {
          HF.l.Hq(lF.i)
        }
      }],
      ZF = () => {
        var FF;
        return null !== (FF = sF.find((FF => FF.isOpen()))) && void 0 !== FF ? FF : null
      },
      yF = FF => (0, WF.N)(FF.openButton()),
      JF = (FF, jF) => !(0, gF.K)(FF.frame.values, jF),
      RF = () => {
        let FF = null,
          jF = !1,
          pF = !1;
        return tF.d.register({
          name: "wheel",
          isActive: () => null !== ZF(),
          peek: () => {
            const FF = ZF();
            return FF && yF(FF) ? null : {
              over: "gameplay",
              stick: (0, KF.h)().swapSticks ? "right" : "left"
            }
          },
          onFrame: HF => {
            var oF;
            const gF = ZF();
            if (!gF) return;
            if (null !== (0, qF.c)([...CF.j, ...null !== (oF = gF.keptOpenBy) && void 0 !== oF ? oF : []])) return void gF.close();
            const iF = gF.openButton(),
              lF = (0, zF.j)(HF.frame, (0, KF.h)().swapSticks),
              sF = yF(gF) ? lF.move : lF.look;
            FF !== gF ? (FF = gF, jF = !JF(HF, iF) || Math.hypot(sF.x, sF.y) >= vF.D, pF = !1) : pF && (pF = !1, JF(HF, iF) && (jF = !1)), gF.aim(sF);
            const RF = (0, WF.j)("menuConfirm"),
              DF = (0, WF.j)("menuBack");
            return HF.wasPressed(DF) ? (tF.d.consumeButton(DF), void gF.close()) : HF.wasPressed(RF) || HF.wasPressed(iF) ? (tF.d.consumeButton(RF), tF.d.consumeButton(iF), void gF.commit(!1)) : void(jF && JF(HF, iF) && (jF = !1, gF.commit(!0)))
          },
          onDeactivate: () => {
            pF = null !== FF && ZF() === FF, pF || (FF = null, jF = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);