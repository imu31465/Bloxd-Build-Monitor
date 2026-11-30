export const id = 264;
export const ids = [264];
export const modules = {
  38897: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => cs,
      h: () => Ns
    });
    var Ts = fs(3251),
      ws = fs(1600),
      Ds = fs(53),
      Ks = fs(7623),
      ls = fs(3060),
      Fs = fs(1369),
      vs = fs(2147),
      Us = fs(2118),
      Hs = fs(1602),
      as = fs(1260),
      Bs = fs(38902),
      Os = fs(1165),
      As = fs.n(Os),
      Ms = fs(1452),
      ys = fs(1500),
      es = fs(1345),
      ns = fs(1357);
    const Ns = "SleepingOverlay";

    function cs() {
      const {
        t: ss
      } = (0, as.D)(), [Qs, fs] = (0, Ds.useState)(!1), [Os, cs] = (0, Ds.useState)(null), [Cs, ks] = (0, Ds.useState)(1), [hs, Zs] = (0, Ds.useState)(!1), [Ls, ds] = (0, Ds.useState)(!1), ts = (0, Ds.useRef)(0), rs = (0, Ds.useRef)(!1), us = (0, Ds.useRef)(!1), Is = (0, Ds.useRef)(), ps = (0, Ds.useRef)(null);

      function xs() {
        const ss = null !== Os && void 0 !== Os ? Os : "Rested Speed";
        vs.gameBridge.send("wakeUp", Ls ? ss : null), ps.current = null, fs(!1), cs(null), ks(1), Zs(!1), ds(!1)
      }

      function qs() {
        return !hs && (xs(), !0)
      }
      return (0, ws.f)("PlayerPhysicsTypeUpdate", (ss => {
        ss !== ps.current && (ps.current = ss, ss === Ks.s.SLEEPING ? (us.current || (ts.current = vs.gameBridge.lookup("cameraZoom", null), us.current = !0), rs.current = !0, vs.gameBridge.send("setCameraZoom", 3), fs(!0), ks(function() {
          for (const ss of vs.gameBridge.lookup("blocksStandingOn", null)) {
            if (Bs.b.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
            if (Bs.b.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
            if (Bs.b.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
          }
          return 1
        }())) : (us.current = !1, fs(!1), cs(null), ks(1)))
      })), (0, Ds.useEffect)((() => () => {
        (0, Fs.n)(Ns)
      }), []), (0, Ds.useEffect)((() => {
        Qs ? (0, Fs.p)(Ns) : ((0, Fs.n)(Ns), rs.current && (vs.gameBridge.send("setCameraZoom", ts.current), rs.current = !1))
      }), [Qs]), (0, es.q)("overlay", Is, qs, Qs), (0, ns.jsx)(Ts.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Qs,
        timeout: 300,
        nodeRef: Is,
        unmountOnExit: !0,
        children: (0, ns.jsx)("div", {
          ref: Is,
          onClick: ss => {
            qs() && ss.stopPropagation()
          },
          children: (0, ns.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, ns.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: ls.g.map((Qs => (0, ns.jsxs)(Gs, {
                restedEffect: Qs,
                Xl: Os,
                setChosenRestedEffect: cs,
                children: [(0, ns.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, ns.jsx)(Us.e, {
                    text: [{
                      icon: Qs
                    }]
                  }), ls.e[Qs].shortName]
                }), (0, ns.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ss(ls.e[Qs].description, {
                    time: ls.e[Qs].effectLevelDurations[Cs] / 6e4
                  })
                })]
              }, Qs)))
            }), (0, ns.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, ns.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, ns.jsxs)(Hs.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ss => {
                  Ls ? xs() : (Zs(!0), (0, Ms._)((() => {
                    Zs(!1), ds(!0)
                  }), !0)), ss.stopPropagation()
                },
                loading: hs,
                children: [!Ls && (0, ns.jsxs)(ns.Fragment, {
                  children: [(0, ns.jsx)(ys.e, {
                    name: "film"
                  }), " ", ss("classicGame:watchAdToGetRestedPerk")]
                }), Ls && ss("classicGame:wakeUp")]
              }), (0, ns.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, ns.jsx)("div", {
                  className: As()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Cs
                  }),
                  children: (0, ns.jsx)(Us.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, ns.jsx)("div", {
                  className: As()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Cs
                  }),
                  children: (0, ns.jsx)(Us.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, ns.jsx)("div", {
                  className: As()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Cs
                  }),
                  children: (0, ns.jsx)(Us.e, {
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
    const Gs = (0, Ds.memo)((function(ss) {
      let {
        children: Qs,
        restedEffect: fs,
        Xl: Ts,
        setChosenRestedEffect: ws
      } = ss;
      return fs === Ts ? (0, ns.jsx)(Hs.o, {
        onClick: ss => {
          ss.stopPropagation()
        },
        children: Qs
      }) : (0, ns.jsx)(Hs.k, {
        onClick: ss => {
          ws(fs), ss.stopPropagation()
        },
        children: Qs
      })
    }))
  },
  42963: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => sQ
    });
    var Ts = fs(20),
      ws = fs(28),
      Ds = fs(5218),
      Ks = fs(340),
      ls = fs(1794),
      Fs = fs(9506),
      vs = fs(5243),
      Us = fs(10061),
      Hs = fs(9535),
      as = fs(9520),
      Bs = fs(9537),
      Os = fs(1544),
      As = fs(1848),
      Ms = fs(9542),
      ys = fs(10021),
      es = fs(10193),
      ns = fs(10077),
      Ns = fs(10195),
      cs = fs(2147),
      Gs = fs(9495),
      Cs = fs(10110),
      ks = fs(10104),
      hs = fs(10070);
    class Zs {
      constructor() {
        this.lostAtMs = null
      }
      update(ss, Qs) {
        return ss ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Qs, Qs - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Ls {
      constructor(ss, Qs) {
        this.press = ss, this.release = Qs, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ss, Qs, fs, Ts) {
        if (ss && null === this.downAtMs) return this.downAtMs = fs, this.latched = Ts, void(this.token = this.press(Ts));
        null !== this.downAtMs && (this.latched ? ss && this.end() : !Qs && fs - this.downAtMs >= 40 && this.end())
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
        const ss = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(ss)
      }
    }
    const ds = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      ts = ss => {
        let Qs = null;
        const fs = new hs.d,
          Ts = () => {
            Qs && (((ss, Qs, fs) => {
              switch (fs.kind) {
                case "reload":
                  return void Qs.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Qs.specialActionUp(fs.action);
                case "customButton":
                  return void cs.gameBridge.send("pressCustomButton", {
                    id: fs.id,
                    down: !1
                  });
                case "touchButton":
                  ss.pressTouchButton(!1)
              }
            })(ss, Qs.bodies, Qs.action), Qs = null)
          },
          Ds = (fs, ws, Ds, Ks) => {
            Ts(), Qs = {
              action: ws,
              bodies: fs,
              heldBy: Ds,
              atMs: Ks
            }, ((ss, Qs, fs) => {
              switch (fs.kind) {
                case "reload":
                  return Qs.reloadGun(), void Qs.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Qs.specialActionDown(fs.action);
                case "customButton":
                  return void cs.gameBridge.send("pressCustomButton", {
                    id: fs.id,
                    down: !0
                  });
                case "touchButton":
                  ss.pressTouchButton(!0)
              }
            })(ss, fs, ws)
          };
        return {
          update: (Ks, ls, vs, Us) => {
            var as;
            const Bs = (0, Cs.l)(ss.contextActionInputs()),
              Os = null !== (as = Bs[0]) && void 0 !== as ? as : ds;
            (0, ks.b)((0, Cs.g)(Os) ? Os : null);
            const As = (0, Cs.c)(Bs);
            (0, ks.c)(As);
            const Ms = (0, Fs.j)("actionButton");
            if (As) {
              const ss = fs.update(ls.wasPressed(Ms), ls.isHeld(Ms), vs, Us);
              "tap" === ss ? Ds(Ks, Os, [Ms], vs) : "hold" === ss && (Hs.b.consumeButton(Ms), ws.k.oU(Ns.l, Bs))
            } else fs.release(), ls.wasPressed(Ms) && Ds(Ks, Os, [Ms], vs);
            Qs && vs - Qs.atMs >= 40 && !Qs.heldBy.some((ss => (0, Gs.K)(ls.frame.values, ss))) && Ts()
          },
          pressPicked: (ss, Qs) => {
            Ds(ss, Qs, [(0, Fs.j)("menuConfirm"), (0, Fs.j)("actionButton")], performance.now())
          },
          release: () => {
            fs.release(), Ts(), (0, ks.b)(null), (0, ks.c)(!1)
          }
        }
      };
    var rs = fs(9487);
    var us = fs(42959),
      Is = fs(10123),
      ps = fs(3551),
      xs = fs(9529),
      qs = fs(10231);
    var ms = fs(42951),
      is = fs(10239),
      Vs = fs(42969),
      Es = fs(10214),
      zs = fs(10131),
      Ys = fs(10137),
      gs = fs(10143);
    class bs {
      constructor(ss) {
        this.bodies = ss, this.gesture = new hs.d, this.zoomBodies = null
      }
      update(ss, Qs, fs, Ts, ws) {
        if (!ws) return this.release(), ss.wasPressed(Qs);
        if (null !== this.zoomBodies) return ss.isHeld(Qs) || this.endZoom(), !1;
        const Ds = this.gesture.update(ss.wasPressed(Qs), ss.isHeld(Qs), fs, Ts);
        return "hold" === Ds && ss.isHeld(Qs) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Ds
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ss;
        null === (ss = this.zoomBodies) || void 0 === ss || ss.zoom(!1), this.zoomBodies = null
      }
    }
    var Ws = fs(10030),
      Xs = fs(10092);
    const Rs = () => Ws.b[(0, as.e)().tapHoldTime].wheelMs,
      Ps = () => ((0, Us.c)(), (0, Xs.e)("controllerMenuKey")),
      os = (ss, Qs, fs) => new Ls((fs => {
        const Ts = ss.bodies();
        return {
          bodies: Ts,
          press: Qs(Ts, fs)
        }
      }), (ss => {
        let {
          bodies: Qs,
          press: Ts
        } = ss;
        fs(Qs, Ts)
      })),
      Ss = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      sQ = ss => {
        const Qs = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let fs = Ss;
        const Us = new Vs.e,
          cs = ws.k.subscribe("appManagerUpdated|activeInputDevice", (Qs => {
            ss.deviceChanged(Qs)
          }));
        let Cs = null,
          ks = 0;
        const Ls = () => {
          Cs = null, (0, zs.e)(null)
        };
        let ds = !1;
        const Xs = new Zs,
          sQ = ss.look,
          QQ = new hs.d,
          fQ = new hs.d,
          TQ = ts(ss),
          wQ = ws.k.subscribe(Ns.m, (Qs => {
            TQ.pressPicked(ss.bodies(), Qs)
          })),
          DQ = os(ss, ((ss, Qs) => ss.primaryFireDown(!Qs)), ((ss, Qs) => {
            ss.primaryFireUp(Qs)
          })),
          KQ = os(ss, (ss => ss.altFireDown()), ((ss, Qs) => {
            ss.altFireUp(Qs)
          }));
        let lQ = !1,
          FQ = -1 / 0,
          vQ = !1,
          UQ = !1;
        const HQ = (0, ys.b)(Gs.cb),
          aQ = (0, ys.b)(Gs.cb),
          BQ = new hs.d;
        let OQ = !1;
        const AQ = new bs((() => ss.bodies())),
          MQ = () => {
            HQ.reset(), aQ.reset(), BQ.release(), AQ.release(), (0, gs.h)(!1), sQ.release(), DQ.cancel(), (0, Ys.i)(!1), KQ.cancel(), TQ.release(), QQ.release(), fQ.release(), Ls()
          },
          yQ = function() {
            let Ts = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            MQ(), vQ = !1, Ts || (lQ = !1, fs = Ss, Object.assign(Qs, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), ss.stopMoving())
          };
        let eQ = !1;
        const nQ = function(Ts, Ds, Ks) {
            let ls = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Os.h)()) return void(eQ || (eQ = !0, lQ = !1, ss.stopMoving()));
            eQ = !1;
            const vs = (0, as.e)(),
              Hs = (0, ms.h)(Ds, vs.moveDeadzone),
              Bs = (0, Fs.j)("sprint");
            fs = (0, ms.y)(fs, {
              sprintPressed: Ts.wasPressed(Bs),
              magnitude: Hs.magnitude,
              autoSprint: vs.autoSprint,
              nowMs: Ks
            }), Qs.running = fs.running, Qs.sprintHeld = Ts.isHeld(Bs), Qs.x = Hs.x, Qs.y = Hs.y, Qs.magnitude = Hs.speed, Qs.headingOffset = Hs.headingOffset, Hs.magnitude > 0 && (!lQ || Ks - FQ >= 1e3) && (FQ = Ks, ws.k.oU("stickMoved")), lQ = Hs.magnitude > 0;
            const As = (0, Fs.j)("jump");
            if (Qs.jumpHeld = Ts.isHeld(As), Qs.jumpPressed = Ts.wasPressed(As), Qs.jumpPressed && ss.bodies().jumpDown(), ls) return void ss.move(Qs, null);
            const Ms = (0, Fs.j)("sneak"),
              ys = Us.filter({
                sneakHeld: Ts.isHeld(Ms),
                sneakPressed: Ts.wasPressed(Ms),
                sneakTogglePressed: AQ.update(Ts, (0, Fs.j)("sneakToggle"), Ks, Rs(), ss.zoomAllowed())
              }, Ks);
            ss.move(Qs, {
              ...ys,
              mode: vs.sneakMode
            })
          },
          NQ = (ss, Qs) => {
            const fs = (0, Fs.j)("chat");
            if ("off" === (0, as.e)().quickChat) return void(ss.wasPressed(fs) && (Hs.b.consumeButton(fs), ws.k.oU(Is.c)));
            const Ts = QQ.update(ss.wasPressed(fs), ss.isHeld(fs), Qs, Rs());
            "tap" === Ts || "hold" === Ts && null === (0, As.c)() ? ws.k.oU(Is.c) : "hold" === Ts && (Hs.b.consumeButton(fs), ws.k.oU(ns.j))
          },
          cQ = (Qs, fs) => {
            ((ss, Qs) => {
              const fs = (0, es.b)(),
                Ts = (0, Fs.j)("emoteWheel");
              if ("wheel" === (0, as.e)().emoteButton) return ss.wasPressed(Ts) && (Hs.b.consumeButton(Ts), ws.k.oU("requestEmoteWheelPadOpen", !0)), (0, es.b)() !== fs;
              const Ds = fQ.update(ss.wasPressed(Ts), ss.isHeld(Ts), Qs, Rs());
              return "tap" === Ds ? ws.k.oU("requestEmoteRepeatLast") : "hold" === Ds && (Hs.b.consumeButton(Ts), ws.k.oU("requestEmoteWheelPadOpen", !1)), (0, es.b)() !== fs
            })(Qs, fs) || NQ(Qs, fs), Qs.wasPressed((0, Fs.j)("inventory")) && (Hs.b.consumeButton((0, Fs.j)("inventory")), (0, ls.B)(Ps(), "inventory", ss.hasFullInventory())), Qs.wasPressed((0, Fs.j)("pause")) && (Hs.b.consumeButton((0, Fs.j)("pause")), (0, vs.e)() === Ks.p.SOCIAL ? (0, ls.A)(Ps(), Ks.p.SOCIAL) : (0, ls.f)(Ps())), Qs.wasPressed((0, Fs.j)("leaderboard")) && !(0, Ds.g)() && (Hs.b.consumeButton((0, Fs.j)("leaderboard")), ((ss, Qs) => {
              if ("shop" === (0, xs.b)()) return ws.k.oU(qs.g), void(0, ls.A)(ss, Ks.p.SHOP, !0);
              (0, ls.E)(ss, Qs, (0, ps.q)())
            })(Ps(), ss.hasLobbyTab()))
          },
          GQ = (Qs, fs) => {
            const Ts = ss.bodies();
            ((Qs, fs) => {
              const Ts = (0, Fs.j)("attack"),
                ws = Qs.wasPressed(Ts);
              ws && !DQ.isLatched() && (ds = ss.targetsBlock()), DQ.update(ws, Qs.isHeld(Ts), fs, "toggle" === (0, as.e)().attackMode), DQ.isLatched() && ds ? Xs.update(ss.targetsBlock(), fs) && DQ.unlatch() : Xs.reset(), (0, Ys.i)(DQ.isLatched())
            })(Qs, fs), KQ.update(Qs.wasPressed((0, Fs.j)("use")), Qs.isHeld((0, Fs.j)("use")), fs, !1), HQ.update(Qs.isHeld((0, Fs.j)("hotbarPrevious")), fs) && ss.scrollHotbar(-1), aQ.update(Qs.isHeld((0, Fs.j)("hotbarNext")), fs) && ss.scrollHotbar(1), ((Qs, fs, Ts) => {
              const ws = (0, Fs.j)("perspective"),
                Ds = (0, Fs.j)("pickBlock"),
                Ks = ss.pickBlockAllowed();
              (0, gs.h)(Ks && !OQ && ss.targetsBlock());
              const ls = () => {
                fs.pickBlock() && (OQ = !0, (0, gs.h)(!1))
              };
              if (!Ks || Ds !== ws) return BQ.release(), Qs.wasPressed(ws) && fs.swapCameraZoom(), void(Ks && Qs.wasPressed(Ds) && ls());
              const vs = BQ.update(Qs.wasPressed(Ds), Qs.isHeld(Ds), Ts, Rs());
              "tap" === vs ? ls() : "hold" === vs && fs.swapCameraZoom()
            })(Qs, Ts, fs), ((Qs, fs, Ts) => {
              const ws = (0, Fs.j)("drop");
              if (Qs.wasPressed(ws)) {
                fs.dropItem(!1);
                const ss = (0, as.e)();
                "off" !== ss.buttonRepeat && (Cs = Ts, ks = Ws.b[ss.tapHoldTime].dropStackMs, (0, zs.e)(ks))
              }
              null !== Cs && (!Qs.isHeld(ws) || ss.selectedSlotEmpty() ? Ls() : Ts - Cs >= ks && (Ls(), fs.dropItem(!0)))
            })(Qs, Ts, fs), TQ.update(Ts, Qs, fs, Rs()), cQ(Qs, fs)
          },
          jQ = Hs.b.register({
            name: "gameplay",
            isActive: () => {
              const Qs = lQ && "keyboardMouse" === Ts.d.get("activeInputDevice") && !(0, Bs.B)(),
                fs = (0, Bs.j)() ? [us.c] : [];
              return ((0, Bs.j)() || Qs) && (0, Ms.g)(fs) && ss.hasPlayer()
            },
            onFrame: ss => {
              const Qs = performance.now(),
                fs = (0, as.e)(),
                Ts = (0, ms.C)(ss, (0, ms.o)(fs, (0, Fs.j)("pause"), (0, is.b)().isSupported())),
                ws = (0, ms.k)(Ts, fs.swapSticks);
              return (0, Bs.j)() ? (vQ = !1, (0, Ms.g)() ? (UQ = !1, sQ.update(ws.look, fs, Ts.isHeld((0, Fs.j)("use"))), nQ(Ts, ws.move, Qs), void GQ(Ts, Qs)) : (UQ || (UQ = !0, Us.lostToPadScreen(), yQ()), void NQ(Ts, Qs))) : (vQ || (MQ(), vQ = !0), void nQ(Ts, ws.move, Qs))
            },
            onDeactivate: ss => {
              (0, Bs.j)() && Us.lostToPadScreen(), yQ(ss)
            },
            onPeekFrame: Qs => {
              (0, Bs.j)() && (0, Ms.g)(us.g) && ss.hasPlayer() ? nQ(Qs, (0, ms.k)(Qs, (0, as.e)().swapSticks).move, performance.now(), !0) : yQ()
            }
          }),
          CQ = (0, us.e)(ss),
          kQ = (() => {
            const ss = ws.k.subscribe(rs.c, (ss => {
              !ss && (0, Bs.j)() && "inGame" === Ts.d.get("gameState") && ws.k.oU("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              ws.k.unsubscribe(ss)
            }
          })();
        return () => {
          yQ(), ss.uninstall(), (0, Es.f)(!1), (0, gs.h)(!1), ws.k.unsubscribe(cs), ws.k.unsubscribe(wQ), jQ(), CQ(), kQ(), sQ.uninstall()
        }
      }
  },
  42959: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Os,
      e: () => Ms,
      g: () => Bs
    });
    var Ts = fs(1369),
      ws = fs(5218),
      Ds = fs(10170),
      Ks = fs(38897),
      ls = fs(1896),
      Fs = fs(1252),
      vs = fs(9542),
      Us = fs(10077),
      Hs = fs(10195);
    const as = {
        emoteWheel: Ds.e,
        quickChatWheel: Us.c,
        actionWheel: Hs.o
      },
      Bs = Object.keys(as),
      Os = "dead",
      As = ss => (0, Ts.l)().includes(ss),
      Ms = ss => {
        const Qs = [(0, vs.i)(Os, (() => ss.hasPlayer() && ss.isPlayerDead())), (0, vs.i)("sleeping", (() => As(Ks.h))), (0, vs.i)("turnstile", (() => As(Fs.f))), (0, vs.i)("videoAd", ls.i), (0, vs.i)("replay", (() => (0, ws.g)() || ss.isReplayMode())), (0, vs.i)("freeCamera", (() => ss.isFreeCameraOn())), ...Object.entries(as).map((ss => {
          let [Qs, fs] = ss;
          return (0, vs.i)(Qs, fs)
        }))];
        return () => {
          for (const ss of Qs) ss()
        }
      }
  },
  42951: (ss, Qs, fs) => {
    fs.d(Qs, {
      C: () => Hs,
      e: () => ws,
      h: () => Fs,
      k: () => ls,
      o: () => Us,
      r: () => Ks,
      v: () => Ds,
      y: () => vs
    });
    var Ts = fs(9495);
    class ws {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ss, Qs, fs) {
        const ws = (0, Ts.j)(ss, Qs.lookDeadzone);
        if (Math.hypot(ws.x, ws.y) < .9 || Math.abs(ws.x) < Math.abs(ws.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = fs);
        const Ds = (Ks = Qs.lookSensitivityX, Math.min(1, 100 / Ks));
        var Ks;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (fs - this.fullTiltSinceMs - 250 * Ds) / (200 * Ds)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Ds = (ss, Qs, fs, ws, Ds) => {
        let Ks = 1;
        return "boost" === fs.lookCurve ? Ks = ss.update(Qs, fs, Ds) : ss.reset(),
          function(ss, Qs) {
            let {
              yawBoost: fs = 1,
              aiming: ws = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Ds = (0, Ts.f)((0, Ts.j)(ss, Qs.lookDeadzone), Qs.lookCurve),
              Ks = 220 * Math.PI / 180,
              ls = ws ? Qs.aimLookSensitivity / 100 : 1,
              Fs = Qs.lookSensitivityX / 100 * ls,
              vs = Qs.lookSensitivityY / 100 * ls;
            return {
              yawRadPerSec: Ds.x * Ks * Fs * fs * (Qs.invertLookX ? -1 : 1),
              pitchRadPerSec: Ds.y * Ks * .7 * vs * (Qs.invertLookY ? -1 : 1)
            }
          }(Qs, fs, {
            yawBoost: Ks,
            aiming: ws
          })
      },
      Ks = (ss, Qs) => {
        const fs = Math.max(0, Math.min(250, Qs)) / 1e3;
        return {
          Qq: ss.yawRadPerSec * fs,
          wq: ss.pitchRadPerSec * fs
        }
      },
      ls = (ss, Qs) => Qs ? {
        move: ss.rightStick,
        look: ss.leftStick
      } : {
        move: ss.leftStick,
        look: ss.rightStick
      },
      Fs = (ss, Qs) => {
        const fs = (0, Ts.j)(ss, Qs),
          ws = Math.min(1, Math.hypot(fs.x, fs.y));
        return {
          magnitude: ws,
          speed: Math.min(1, ws / .8),
          headingOffset: 0 === ws ? 0 : Math.atan2(fs.x, -fs.y),
          x: fs.x,
          y: fs.y
        }
      },
      vs = (ss, Qs) => {
        let {
          sprintPressed: fs,
          magnitude: Ts,
          autoSprint: ws,
          nowMs: Ds
        } = Qs;
        const Ks = fs ? Ds : ss.latchedAtMs,
          ls = (ss => {
            let {
              running: Qs,
              magnitude: fs,
              sprintPressed: Ts,
              autoSprint: ws
            } = ss;
            return !(fs < .5) && (!!Ts || !!(ws && fs >= .9) || Qs)
          })({
            running: ss.running,
            magnitude: Ts,
            sprintPressed: Ds - Ks <= 1e3,
            autoSprint: ws
          });
        return {
          running: ls,
          latchedAtMs: ls ? -1 / 0 : Ks
        }
      },
      Us = (ss, Qs, fs) => fs && ss.gyroAiming && "button" === ss.gyroActivation && ss.gyroButton !== Qs ? ss.gyroButton : null,
      Hs = (ss, Qs) => Qs ? {
        ...ss,
        isHeld: fs => fs !== Qs && ss.isHeld(fs),
        wasPressed: fs => fs !== Qs && ss.wasPressed(fs),
        wasReleased: fs => fs !== Qs && ss.wasReleased(fs),
        value: fs => fs === Qs ? 0 : ss.value(fs)
      } : ss
  },
  42969: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      g: () => Ts
    });
    const Ts = ss => {
      let {
        mode: Qs,
        sneakHeld: fs,
        sneakPressed: Ts,
        sneakTogglePressed: ws,
        descending: Ds,
        canCrouch: Ks,
        toggled: ls
      } = ss;
      return Ks ? Ds ? {
        crouchHeld: fs,
        toggled: !1
      } : "hold" === Qs ? {
        crouchHeld: fs,
        toggled: ws ? !ls : ls
      } : {
        crouchHeld: !1,
        toggled: Ts || ws ? !ls : ls
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class ws {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ss, Qs) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Qs, this.graceEndsMs = Qs + 500);
        const fs = Qs < this.graceEndsMs;
        return fs && (ss.sneakPressed || ss.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Qs + 300))), ss.sneakHeld ? fs && ss.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ss.sneakHeld && !this.ignoringHeld,
          sneakPressed: ss.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ss.sneakTogglePressed && !fs
        }
      }
    }
  },
  42941: (ss, Qs, fs) => {
    fs(10239)
  },
  42946: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ns
    });
    var Ts = fs(28),
      ws = fs(10170),
      Ds = fs(10186),
      Ks = fs(9506),
      ls = fs(9535),
      Fs = fs(9520),
      vs = fs(42951),
      Us = fs(42959),
      Hs = fs(9542),
      as = fs(9495),
      Bs = fs(10077),
      Os = fs(10195);
    const As = [{
        isOpen: ws.f,
        openButton: () => (0, Ks.j)("emoteWheel"),
        aim: ss => {
          Ts.k.oU("emoteWheelPadAim", ss)
        },
        commit: ss => {
          Ts.k.oU("requestEmoteWheelPadCommit", ss)
        },
        close: () => {
          Ts.k.oU("requestEmoteWheelClose")
        }
      }, {
        isOpen: Bs.c,
        openButton: () => (0, Ks.j)("chat"),
        aim: ss => {
          Ts.k.oU(Bs.e, ss)
        },
        commit: ss => {
          Ts.k.oU(Bs.i, ss)
        },
        close: () => {
          Ts.k.oU(Bs.g)
        },
        keptOpenBy: [Us.c]
      }, {
        isOpen: Os.o,
        openButton: () => (0, Ks.j)("actionButton"),
        aim: ss => {
          Ts.k.oU(Os.e, ss)
        },
        commit: ss => {
          Ts.k.oU(Os.k, ss)
        },
        close: () => {
          Ts.k.oU(Os.g)
        }
      }],
      Ms = () => {
        var ss;
        return null !== (ss = As.find((ss => ss.isOpen()))) && void 0 !== ss ? ss : null
      },
      ys = ss => (0, Ks.H)(ss.openButton()),
      es = (ss, Qs) => !(0, as.K)(ss.frame.values, Qs),
      ns = () => {
        let ss = null,
          Qs = !1,
          fs = !1;
        return ls.b.register({
          name: "wheel",
          isActive: () => null !== Ms(),
          peek: () => {
            const ss = Ms();
            return ss && ys(ss) ? null : {
              over: "gameplay",
              stick: (0, Fs.e)().swapSticks ? "right" : "left"
            }
          },
          onFrame: Ts => {
            var ws;
            const as = Ms();
            if (!as) return;
            if (null !== (0, Hs.d)([...Us.g, ...null !== (ws = as.keptOpenBy) && void 0 !== ws ? ws : []])) return void as.close();
            const Bs = as.openButton(),
              Os = (0, vs.k)(Ts.frame, (0, Fs.e)().swapSticks),
              As = ys(as) ? Os.move : Os.look;
            ss !== as ? (ss = as, Qs = !es(Ts, Bs) || Math.hypot(As.x, As.y) >= Ds.B, fs = !1) : fs && (fs = !1, es(Ts, Bs) && (Qs = !1)), as.aim(As);
            const ns = (0, Ks.j)("menuConfirm"),
              Ns = (0, Ks.j)("menuBack");
            return Ts.wasPressed(Ns) ? (ls.b.consumeButton(Ns), void as.close()) : Ts.wasPressed(ns) || Ts.wasPressed(Bs) ? (ls.b.consumeButton(ns), ls.b.consumeButton(Bs), void as.commit(!1)) : void(Qs && es(Ts, Bs) && (Qs = !1, as.commit(!0)))
          },
          onDeactivate: () => {
            fs = null !== ss && Ms() === ss, fs || (ss = null, Qs = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);