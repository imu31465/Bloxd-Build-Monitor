export const id = 298;
export const ids = [298];
export const modules = {
  41063: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Qt,
      e: () => It
    });
    var Lt = ht(3705),
      Rt = ht(1760),
      At = ht(64),
      bt = ht(8831),
      Ut = ht(3667),
      Gt = ht(1516),
      et = ht(2391),
      kt = ht(2353),
      mt = ht(1762),
      Tt = ht(1418),
      Ot = ht(41068),
      rt = ht(1330),
      ft = ht.n(rt),
      Kt = ht(1605),
      it = ht(1679),
      qt = ht(1490),
      ot = ht(1504);
    const It = "SleepingOverlay";

    function Qt() {
      const {
        t: tt
      } = (0, Tt.A)(), [pt, ht] = (0, At.useState)(!1), [rt, Qt] = (0, At.useState)(null), [Bt, Dt] = (0, At.useState)(1), [Mt, Ct] = (0, At.useState)(!1), [jt, lt] = (0, At.useState)(!1), Xt = (0, At.useRef)(0), st = (0, At.useRef)(!1), dt = (0, At.useRef)(!1), Wt = (0, At.useRef)(), ut = (0, At.useRef)(null);

      function Pt() {
        const tt = null !== rt && void 0 !== rt ? rt : "Rested Speed";
        et.gameBridge.send("wakeUp", jt ? tt : null), ut.current = null, ht(!1), Qt(null), Dt(1), Ct(!1), lt(!1)
      }

      function gt() {
        return !Mt && (Pt(), !0)
      }
      return (0, Rt.e)("PlayerPhysicsTypeUpdate", (tt => {
        tt !== ut.current && (ut.current = tt, tt === bt.o.SLEEPING ? (dt.current || (Xt.current = et.gameBridge.lookup("cameraZoom", null), dt.current = !0), st.current = !0, et.gameBridge.send("setCameraZoom", 3), ht(!0), Dt(function() {
          for (const tt of et.gameBridge.lookup("blocksStandingOn", null)) {
            if (Ot.e.leafBeds.includes(tt)) return console.log(`Found leaf bed: ${tt}`), 1;
            if (Ot.e.woolBeds.includes(tt)) return console.log(`Found woold bed: ${tt}`), 2;
            if (Ot.e.strongBeds.includes(tt)) return console.log(`Found strong bed ${tt}`), 3
          }
          return 1
        }())) : (dt.current = !1, ht(!1), Qt(null), Dt(1)))
      })), (0, At.useEffect)((() => () => {
        (0, Gt.u)(It)
      }), []), (0, At.useEffect)((() => {
        pt ? (0, Gt.x)(It) : ((0, Gt.u)(It), st.current && (et.gameBridge.send("setCameraZoom", Xt.current), st.current = !1))
      }), [pt]), (0, qt.q)("overlay", Wt, gt, pt), (0, ot.jsx)(Lt.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: pt,
        timeout: 300,
        nodeRef: Wt,
        unmountOnExit: !0,
        children: (0, ot.jsx)("div", {
          ref: Wt,
          onClick: tt => {
            gt() && tt.stopPropagation()
          },
          children: (0, ot.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, ot.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Ut.k.map((pt => (0, ot.jsxs)(Yt, {
                restedEffect: pt,
                nk: rt,
                setChosenRestedEffect: Qt,
                children: [(0, ot.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, ot.jsx)(kt.c, {
                    text: [{
                      icon: pt
                    }]
                  }), Ut.h[pt].shortName]
                }), (0, ot.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: tt(Ut.h[pt].description, {
                    time: Ut.h[pt].effectLevelDurations[Bt] / 6e4
                  })
                })]
              }, pt)))
            }), (0, ot.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, ot.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, ot.jsxs)(mt.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: tt => {
                  jt ? Pt() : (Ct(!0), (0, Kt.T)((() => {
                    Ct(!1), lt(!0)
                  }), !0)), tt.stopPropagation()
                },
                loading: Mt,
                children: [!jt && (0, ot.jsxs)(ot.Fragment, {
                  children: [(0, ot.jsx)(it.e, {
                    name: "film"
                  }), " ", tt("classicGame:watchAdToGetRestedPerk")]
                }), jt && tt("classicGame:wakeUp")]
              }), (0, ot.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, ot.jsx)("div", {
                  className: ft()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Bt
                  }),
                  children: (0, ot.jsx)(kt.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, ot.jsx)("div", {
                  className: ft()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Bt
                  }),
                  children: (0, ot.jsx)(kt.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, ot.jsx)("div", {
                  className: ft()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Bt
                  }),
                  children: (0, ot.jsx)(kt.c, {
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
    const Yt = (0, At.memo)((function(tt) {
      let {
        children: pt,
        restedEffect: ht,
        nk: Lt,
        setChosenRestedEffect: Rt
      } = tt;
      return ht === Lt ? (0, ot.jsx)(mt.m, {
        onClick: tt => {
          tt.stopPropagation()
        },
        children: pt
      }) : (0, ot.jsx)(mt.h, {
        onClick: tt => {
          Rt(ht), tt.stopPropagation()
        },
        children: pt
      })
    }))
  },
  45420: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Jt
    });
    var Lt = ht(22),
      Rt = ht(26),
      At = ht(6026),
      bt = ht(424),
      Ut = ht(1982),
      Gt = ht(10799),
      et = ht(6042),
      kt = ht(11302),
      mt = ht(10817),
      Tt = ht(10804),
      Ot = ht(10821),
      rt = ht(1702),
      ft = ht(2093),
      Kt = ht(10826),
      it = ht(11267),
      qt = ht(11424),
      ot = ht(11316),
      It = ht(11428),
      Qt = ht(2391),
      Yt = ht(10775),
      Bt = ht(11349),
      Dt = ht(11345),
      Mt = ht(11308);
    class Ct {
      constructor() {
        this.lostAtMs = null
      }
      update(tt, pt) {
        return tt ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= pt, pt - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class jt {
      constructor(tt, pt) {
        this.press = tt, this.release = pt, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(tt, pt, ht, Lt) {
        if (tt && null === this.downAtMs) return this.downAtMs = ht, this.latched = Lt, void(this.token = this.press(Lt));
        null !== this.downAtMs && (this.latched ? tt && this.end() : !pt && ht - this.downAtMs >= 40 && this.end())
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
        const tt = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(tt)
      }
    }
    const lt = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Xt = tt => {
        let pt = null;
        const ht = new Mt.e,
          Lt = () => {
            pt && (((tt, pt, ht) => {
              switch (ht.kind) {
                case "reload":
                  return void pt.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void pt.specialActionUp(ht.action);
                case "customButton":
                  return void Qt.gameBridge.send("pressCustomButton", {
                    id: ht.id,
                    down: !1
                  });
                case "touchButton":
                  tt.pressTouchButton(!1)
              }
            })(tt, pt.bodies, pt.action), pt = null)
          },
          At = (ht, Rt, At, bt) => {
            Lt(), pt = {
              action: Rt,
              bodies: ht,
              heldBy: At,
              atMs: bt
            }, ((tt, pt, ht) => {
              switch (ht.kind) {
                case "reload":
                  return pt.reloadGun(), void pt.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void pt.specialActionDown(ht.action);
                case "customButton":
                  return void Qt.gameBridge.send("pressCustomButton", {
                    id: ht.id,
                    down: !0
                  });
                case "touchButton":
                  tt.pressTouchButton(!0)
              }
            })(tt, ht, Rt)
          };
        return {
          update: (bt, Ut, et, kt) => {
            var Tt;
            const Ot = (0, Bt.h)(tt.contextActionInputs()),
              rt = null !== (Tt = Ot[0]) && void 0 !== Tt ? Tt : lt;
            (0, Dt.c)((0, Bt.e)(rt) ? rt : null);
            const ft = (0, Bt.b)(Ot);
            (0, Dt.d)(ft);
            const Kt = (0, Gt.e)("actionButton");
            if (ft) {
              const tt = ht.update(Ut.wasPressed(Kt), Ut.isHeld(Kt), et, kt);
              "tap" === tt ? At(bt, rt, [Kt], et) : "hold" === tt && (mt.d.consumeButton(Kt), Rt.m.bm(It.k, Ot))
            } else ht.release(), Ut.wasPressed(Kt) && At(bt, rt, [Kt], et);
            pt && et - pt.atMs >= 40 && !pt.heldBy.some((tt => (0, Yt.P)(Ut.frame.values, tt))) && Lt()
          },
          pressPicked: (tt, pt) => {
            At(tt, pt, [(0, Gt.e)("menuConfirm"), (0, Gt.e)("actionButton")], performance.now())
          },
          release: () => {
            ht.release(), Lt(), (0, Dt.c)(null), (0, Dt.d)(!1)
          }
        }
      };
    var st = ht(10769);
    var dt = ht(45415),
      Wt = ht(11360),
      ut = ht(3981),
      Pt = ht(10815),
      gt = ht(11479);
    var Ft = ht(45406),
      nt = ht(11483),
      vt = ht(45423),
      Zt = ht(11461),
      yt = ht(11363),
      Nt = ht(11371),
      wt = ht(11378);
    class xt {
      constructor(tt) {
        this.bodies = tt, this.gesture = new Mt.e, this.zoomBodies = null
      }
      update(tt, pt, ht, Lt, Rt) {
        if (!Rt) return this.release(), tt.wasPressed(pt);
        if (null !== this.zoomBodies) return tt.isHeld(pt) || this.endZoom(), !1;
        const At = this.gesture.update(tt.wasPressed(pt), tt.isHeld(pt), ht, Lt);
        return "hold" === At && tt.isHeld(pt) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === At
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var tt;
        null === (tt = this.zoomBodies) || void 0 === tt || tt.zoom(!1), this.zoomBodies = null
      }
    }
    var Ht = ht(11270),
      Vt = ht(11327);
    const ct = () => Ht.b[(0, Tt.i)().tapHoldTime].wheelMs,
      zt = () => ((0, kt.b)(), (0, Vt.d)("controllerMenuKey")),
      Et = (tt, pt, ht) => new jt((ht => {
        const Lt = tt.bodies();
        return {
          bodies: Lt,
          press: pt(Lt, ht)
        }
      }), (tt => {
        let {
          bodies: pt,
          press: Lt
        } = tt;
        ht(pt, Lt)
      })),
      St = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Jt = tt => {
        const pt = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let ht = St;
        const kt = new vt.d,
          Qt = Rt.m.subscribe("appManagerUpdated|activeInputDevice", (pt => {
            tt.deviceChanged(pt)
          }));
        let Bt = null,
          Dt = 0;
        const jt = () => {
          Bt = null, (0, yt.e)(null)
        };
        let lt = !1;
        const Vt = new Ct,
          Jt = tt.look,
          tp = new Mt.e,
          pp = new Mt.e,
          hp = Xt(tt),
          Lp = Rt.m.subscribe(It.o, (pt => {
            hp.pressPicked(tt.bodies(), pt)
          })),
          Rp = Et(tt, ((tt, pt) => tt.primaryFireDown(!pt)), ((tt, pt) => {
            tt.primaryFireUp(pt)
          })),
          Ap = Et(tt, (tt => tt.altFireDown()), ((tt, pt) => {
            tt.altFireUp(pt)
          }));
        let bp = !1,
          Up = -1 / 0,
          Gp = !1,
          ep = !1;
        const kp = (0, it.e)(Yt.cb),
          mp = (0, it.e)(Yt.cb),
          Tp = new Mt.e;
        let Op = !1;
        const rp = new xt((() => tt.bodies())),
          fp = () => {
            kp.reset(), mp.reset(), Tp.release(), rp.release(), (0, wt.d)(!1), Jt.release(), Rp.cancel(), (0, Nt.g)(!1), Ap.cancel(), hp.release(), tp.release(), pp.release(), jt()
          },
          Kp = function() {
            let Lt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            fp(), Gp = !1, Lt || (bp = !1, ht = St, Object.assign(pt, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), tt.stopMoving())
          };
        let ip = !1;
        const qp = function(Lt, At, bt) {
            let Ut = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, rt.f)()) return void(ip || (ip = !0, bp = !1, tt.stopMoving()));
            ip = !1;
            const et = (0, Tt.i)(),
              mt = (0, Ft.e)(At, et.moveDeadzone),
              Ot = (0, Gt.e)("sprint");
            ht = (0, Ft.r)(ht, {
              sprintPressed: Lt.wasPressed(Ot),
              magnitude: mt.magnitude,
              autoSprint: et.autoSprint,
              nowMs: bt
            }), pt.running = ht.running, pt.sprintHeld = Lt.isHeld(Ot), pt.x = mt.x, pt.y = mt.y, pt.magnitude = mt.speed, pt.headingOffset = mt.headingOffset, mt.magnitude > 0 && (!bp || bt - Up >= 1e3) && (Up = bt, Rt.m.bm("stickMoved")), bp = mt.magnitude > 0;
            const ft = (0, Gt.e)("jump");
            if (pt.jumpHeld = Lt.isHeld(ft), pt.jumpPressed = Lt.wasPressed(ft), pt.jumpPressed && tt.bodies().jumpDown(), Ut) return void tt.move(pt, null);
            const Kt = (0, Gt.e)("sneak"),
              it = kt.filter({
                sneakHeld: Lt.isHeld(Kt),
                sneakPressed: Lt.wasPressed(Kt),
                sneakTogglePressed: rp.update(Lt, (0, Gt.e)("sneakToggle"), bt, ct(), tt.zoomAllowed())
              }, bt);
            tt.move(pt, {
              ...it,
              mode: et.sneakMode
            })
          },
          op = (tt, pt) => {
            const ht = (0, Gt.e)("chat");
            if ("off" === (0, Tt.i)().quickChat) return void(tt.wasPressed(ht) && (mt.d.consumeButton(ht), Rt.m.bm(Wt.e)));
            const Lt = tp.update(tt.wasPressed(ht), tt.isHeld(ht), pt, ct());
            "tap" === Lt || "hold" === Lt && null === (0, ft.d)() ? Rt.m.bm(Wt.e) : "hold" === Lt && (mt.d.consumeButton(ht), Rt.m.bm(ot.q))
          },
          Ip = (pt, ht) => {
            ((tt, pt) => {
              const ht = (0, qt.e)(),
                Lt = (0, Gt.e)("emoteWheel");
              if ("wheel" === (0, Tt.i)().emoteButton) return tt.wasPressed(Lt) && (mt.d.consumeButton(Lt), Rt.m.bm("requestEmoteWheelPadOpen", !0)), (0, qt.e)() !== ht;
              const At = pp.update(tt.wasPressed(Lt), tt.isHeld(Lt), pt, ct());
              return "tap" === At ? Rt.m.bm("requestEmoteRepeatLast") : "hold" === At && (mt.d.consumeButton(Lt), Rt.m.bm("requestEmoteWheelPadOpen", !1)), (0, qt.e)() !== ht
            })(pt, ht) || op(pt, ht), pt.wasPressed((0, Gt.e)("inventory")) && (mt.d.consumeButton((0, Gt.e)("inventory")), (0, Ut.K)(zt(), "inventory", tt.hasFullInventory())), pt.wasPressed((0, Gt.e)("pause")) && (mt.d.consumeButton((0, Gt.e)("pause")), (0, et.c)() === bt.q.SOCIAL ? (0, Ut.I)(zt(), bt.q.SOCIAL) : (0, Ut.g)(zt())), pt.wasPressed((0, Gt.e)("leaderboard")) && !(0, At.f)() && (mt.d.consumeButton((0, Gt.e)("leaderboard")), ((tt, pt) => {
              if ("shop" === (0, Pt.d)()) return Rt.m.bm(gt.m), void(0, Ut.I)(tt, bt.q.SHOP, !0);
              (0, Ut.O)(tt, pt, (0, ut.l)())
            })(zt(), tt.hasLobbyTab()))
          },
          Qp = (pt, ht) => {
            const Lt = tt.bodies();
            ((pt, ht) => {
              const Lt = (0, Gt.e)("attack"),
                Rt = pt.wasPressed(Lt);
              Rt && !Rp.isLatched() && (lt = tt.targetsBlock()), Rp.update(Rt, pt.isHeld(Lt), ht, "toggle" === (0, Tt.i)().attackMode), Rp.isLatched() && lt ? Vt.update(tt.targetsBlock(), ht) && Rp.unlatch() : Vt.reset(), (0, Nt.g)(Rp.isLatched())
            })(pt, ht), Ap.update(pt.wasPressed((0, Gt.e)("use")), pt.isHeld((0, Gt.e)("use")), ht, !1), kp.update(pt.isHeld((0, Gt.e)("hotbarPrevious")), ht) && tt.scrollHotbar(-1), mp.update(pt.isHeld((0, Gt.e)("hotbarNext")), ht) && tt.scrollHotbar(1), ((pt, ht, Lt) => {
              const Rt = (0, Gt.e)("perspective"),
                At = (0, Gt.e)("pickBlock"),
                bt = tt.pickBlockAllowed();
              (0, wt.d)(bt && !Op && tt.targetsBlock());
              const Ut = () => {
                ht.pickBlock() && (Op = !0, (0, wt.d)(!1))
              };
              if (!bt || At !== Rt) return Tp.release(), pt.wasPressed(Rt) && ht.swapCameraZoom(), void(bt && pt.wasPressed(At) && Ut());
              const et = Tp.update(pt.wasPressed(At), pt.isHeld(At), Lt, ct());
              "tap" === et ? Ut() : "hold" === et && ht.swapCameraZoom()
            })(pt, Lt, ht), ((pt, ht, Lt) => {
              const Rt = (0, Gt.e)("drop");
              if (pt.wasPressed(Rt)) {
                ht.dropItem(!1);
                const tt = (0, Tt.i)();
                "off" !== tt.buttonRepeat && (Bt = Lt, Dt = Ht.b[tt.tapHoldTime].dropStackMs, (0, yt.e)(Dt))
              }
              null !== Bt && (!pt.isHeld(Rt) || tt.selectedSlotEmpty() ? jt() : Lt - Bt >= Dt && (jt(), ht.dropItem(!0)))
            })(pt, Lt, ht), hp.update(Lt, pt, ht, ct()), Ip(pt, ht)
          },
          Yp = mt.d.register({
            name: "gameplay",
            isActive: () => {
              const pt = bp && "keyboardMouse" === Lt.b.get("activeInputDevice") && !(0, Ot.B)(),
                ht = (0, Ot.g)() ? [dt.e] : [];
              return ((0, Ot.g)() || pt) && (0, Kt.f)(ht) && tt.hasPlayer()
            },
            onFrame: tt => {
              const pt = performance.now(),
                ht = (0, Tt.i)(),
                Lt = (0, Ft.t)(tt, (0, Ft.i)(ht, (0, Gt.e)("pause"), (0, nt.b)().isSupported())),
                Rt = (0, Ft.g)(Lt, ht.swapSticks);
              return (0, Ot.g)() ? (Gp = !1, (0, Kt.f)() ? (ep = !1, Jt.update(Rt.look, ht, Lt.isHeld((0, Gt.e)("use"))), qp(Lt, Rt.move, pt), void Qp(Lt, pt)) : (ep || (ep = !0, kt.lostToPadScreen(), Kp()), void op(Lt, pt))) : (Gp || (fp(), Gp = !0), void qp(Lt, Rt.move, pt))
            },
            onDeactivate: tt => {
              (0, Ot.g)() && kt.lostToPadScreen(), Kp(tt)
            },
            onPeekFrame: pt => {
              (0, Ot.g)() && (0, Kt.f)(dt.k) && tt.hasPlayer() ? qp(pt, (0, Ft.g)(pt, (0, Tt.i)().swapSticks).move, performance.now(), !0) : Kp()
            }
          }),
          Bp = (0, dt.h)(tt),
          Dp = (() => {
            const tt = Rt.m.subscribe(st.d, (tt => {
              !tt && (0, Ot.g)() && "inGame" === Lt.b.get("gameState") && Rt.m.bm("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Rt.m.unsubscribe(tt)
            }
          })();
        return () => {
          Kp(), tt.uninstall(), (0, Zt.d)(!1), (0, wt.d)(!1), Rt.m.unsubscribe(Qt), Rt.m.unsubscribe(Lp), Yp(), Bp(), Dp(), Jt.uninstall()
        }
      }
  },
  45415: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => rt,
      h: () => Kt,
      k: () => Ot
    });
    var Lt = ht(1516),
      Rt = ht(6026),
      At = ht(11412),
      bt = ht(41063),
      Ut = ht(2141),
      Gt = ht(1413),
      et = ht(10826),
      kt = ht(11316),
      mt = ht(11428);
    const Tt = {
        emoteWheel: At.e,
        quickChatWheel: kt.d,
        actionWheel: mt.s
      },
      Ot = Object.keys(Tt),
      rt = "dead",
      ft = tt => (0, Lt.s)().includes(tt),
      Kt = tt => {
        const pt = [(0, et.j)(rt, (() => tt.hasPlayer() && tt.isPlayerDead())), (0, et.j)("sleeping", (() => ft(bt.e))), (0, et.j)("turnstile", (() => ft(Gt.g))), (0, et.j)("videoAd", Ut.g), (0, et.j)("replay", (() => (0, Rt.f)() || tt.isReplayMode())), (0, et.j)("freeCamera", (() => tt.isFreeCameraOn())), ...Object.entries(Tt).map((tt => {
          let [pt, ht] = tt;
          return (0, et.j)(pt, ht)
        }))];
        return () => {
          for (const tt of pt) tt()
        }
      }
  },
  45406: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      e: () => Gt,
      g: () => Ut,
      i: () => kt,
      k: () => bt,
      o: () => At,
      r: () => et,
      t: () => mt
    });
    var Lt = ht(10775);
    class Rt {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(tt, pt, ht) {
        const Rt = (0, Lt.l)(tt, pt.lookDeadzone);
        if (Math.hypot(Rt.x, Rt.y) < .9 || Math.abs(Rt.x) < Math.abs(Rt.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = ht);
        const At = (bt = pt.lookSensitivityX, Math.min(1, 100 / bt));
        var bt;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (ht - this.fullTiltSinceMs - 250 * At) / (200 * At)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const At = (tt, pt, ht, Rt, At) => {
        let bt = 1;
        return "boost" === ht.lookCurve ? bt = tt.update(pt, ht, At) : tt.reset(),
          function(tt, pt) {
            let {
              yawBoost: ht = 1,
              aiming: Rt = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const At = (0, Lt.h)((0, Lt.l)(tt, pt.lookDeadzone), pt.lookCurve),
              bt = 220 * Math.PI / 180,
              Ut = Rt ? pt.aimLookSensitivity / 100 : 1,
              Gt = pt.lookSensitivityX / 100 * Ut,
              et = pt.lookSensitivityY / 100 * Ut;
            return {
              yawRadPerSec: At.x * bt * Gt * ht * (pt.invertLookX ? -1 : 1),
              pitchRadPerSec: At.y * bt * .7 * et * (pt.invertLookY ? -1 : 1)
            }
          }(pt, ht, {
            yawBoost: bt,
            aiming: Rt
          })
      },
      bt = (tt, pt) => {
        const ht = Math.max(0, Math.min(250, pt)) / 1e3;
        return {
          rV: tt.yawRadPerSec * ht,
          KV: tt.pitchRadPerSec * ht
        }
      },
      Ut = (tt, pt) => pt ? {
        move: tt.rightStick,
        look: tt.leftStick
      } : {
        move: tt.leftStick,
        look: tt.rightStick
      },
      Gt = (tt, pt) => {
        const ht = (0, Lt.l)(tt, pt),
          Rt = Math.min(1, Math.hypot(ht.x, ht.y));
        return {
          magnitude: Rt,
          speed: Math.min(1, Rt / .8),
          headingOffset: 0 === Rt ? 0 : Math.atan2(ht.x, -ht.y),
          x: ht.x,
          y: ht.y
        }
      },
      et = (tt, pt) => {
        let {
          sprintPressed: ht,
          magnitude: Lt,
          autoSprint: Rt,
          nowMs: At
        } = pt;
        const bt = ht ? At : tt.latchedAtMs,
          Ut = (tt => {
            let {
              running: pt,
              magnitude: ht,
              sprintPressed: Lt,
              autoSprint: Rt
            } = tt;
            return !(ht < .5) && (!!Lt || !!(Rt && ht >= .9) || pt)
          })({
            running: tt.running,
            magnitude: Lt,
            sprintPressed: At - bt <= 1e3,
            autoSprint: Rt
          });
        return {
          running: Ut,
          latchedAtMs: Ut ? -1 / 0 : bt
        }
      },
      kt = (tt, pt, ht) => ht && tt.gyroAiming && "button" === tt.gyroActivation && tt.gyroButton !== pt ? tt.gyroButton : null,
      mt = (tt, pt) => pt ? {
        ...tt,
        isHeld: ht => ht !== pt && tt.isHeld(ht),
        wasPressed: ht => ht !== pt && tt.wasPressed(ht),
        wasReleased: ht => ht !== pt && tt.wasReleased(ht),
        value: ht => ht === pt ? 0 : tt.value(ht)
      } : tt
  },
  45423: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => Lt
    });
    const Lt = tt => {
      let {
        mode: pt,
        sneakHeld: ht,
        sneakPressed: Lt,
        sneakTogglePressed: Rt,
        descending: At,
        canCrouch: bt,
        toggled: Ut
      } = tt;
      return bt ? At ? {
        crouchHeld: ht,
        toggled: !1
      } : "hold" === pt ? {
        crouchHeld: ht,
        toggled: Rt ? !Ut : Ut
      } : {
        crouchHeld: !1,
        toggled: Lt || Rt ? !Ut : Ut
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class Rt {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(tt, pt) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = pt, this.graceEndsMs = pt + 500);
        const ht = pt < this.graceEndsMs;
        return ht && (tt.sneakPressed || tt.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, pt + 300))), tt.sneakHeld ? ht && tt.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: tt.sneakHeld && !this.ignoringHeld,
          sneakPressed: tt.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: tt.sneakTogglePressed && !ht
        }
      }
    }
  },
  45391: (tt, pt, ht) => {
    ht(11483)
  },
  45398: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => ot
    });
    var Lt = ht(26),
      Rt = ht(11412),
      At = ht(11415),
      bt = ht(10799),
      Ut = ht(10817),
      Gt = ht(10804),
      et = ht(45406),
      kt = ht(45415),
      mt = ht(10826),
      Tt = ht(10775),
      Ot = ht(11316),
      rt = ht(11428);
    const ft = [{
        isOpen: Rt.h,
        openButton: () => (0, bt.e)("emoteWheel"),
        aim: tt => {
          Lt.m.bm("emoteWheelPadAim", tt)
        },
        commit: tt => {
          Lt.m.bm("requestEmoteWheelPadCommit", tt)
        },
        close: () => {
          Lt.m.bm("requestEmoteWheelClose")
        }
      }, {
        isOpen: Ot.d,
        openButton: () => (0, bt.e)("chat"),
        aim: tt => {
          Lt.m.bm(Ot.h, tt)
        },
        commit: tt => {
          Lt.m.bm(Ot.n, tt)
        },
        close: () => {
          Lt.m.bm(Ot.j)
        },
        keptOpenBy: [kt.e]
      }, {
        isOpen: rt.s,
        openButton: () => (0, bt.e)("actionButton"),
        aim: tt => {
          Lt.m.bm(rt.b, tt)
        },
        commit: tt => {
          Lt.m.bm(rt.g, tt)
        },
        close: () => {
          Lt.m.bm(rt.d)
        }
      }],
      Kt = () => {
        var tt;
        return null !== (tt = ft.find((tt => tt.isOpen()))) && void 0 !== tt ? tt : null
      },
      it = tt => (0, bt.G)(tt.openButton()),
      qt = (tt, pt) => !(0, Tt.P)(tt.frame.values, pt),
      ot = () => {
        let tt = null,
          pt = !1,
          ht = !1;
        return Ut.d.register({
          name: "wheel",
          isActive: () => null !== Kt(),
          peek: () => {
            const tt = Kt();
            return tt && it(tt) ? null : {
              over: "gameplay",
              stick: (0, Gt.i)().swapSticks ? "right" : "left"
            }
          },
          onFrame: Lt => {
            var Rt;
            const Tt = Kt();
            if (!Tt) return;
            if (null !== (0, mt.d)([...kt.k, ...null !== (Rt = Tt.keptOpenBy) && void 0 !== Rt ? Rt : []])) return void Tt.close();
            const Ot = Tt.openButton(),
              rt = (0, et.g)(Lt.frame, (0, Gt.i)().swapSticks),
              ft = it(Tt) ? rt.move : rt.look;
            tt !== Tt ? (tt = Tt, pt = !qt(Lt, Ot) || Math.hypot(ft.x, ft.y) >= At.A, ht = !1) : ht && (ht = !1, qt(Lt, Ot) && (pt = !1)), Tt.aim(ft);
            const ot = (0, bt.e)("menuConfirm"),
              It = (0, bt.e)("menuBack");
            return Lt.wasPressed(It) ? (Ut.d.consumeButton(It), void Tt.close()) : Lt.wasPressed(ot) || Lt.wasPressed(Ot) ? (Ut.d.consumeButton(ot), Ut.d.consumeButton(Ot), void Tt.commit(!1)) : void(pt && qt(Lt, Ot) && (pt = !1, Tt.commit(!0)))
          },
          onDeactivate: () => {
            ht = null !== tt && Kt() === tt, ht || (tt = null, pt = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);