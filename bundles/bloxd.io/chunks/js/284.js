export const id = 284;
export const ids = [284];
export const modules = {
  39906: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Us,
      e: () => Zs
    });
    var Ps = qs(3518),
      as = qs(1777),
      Ys = qs(60),
      bs = qs(8162),
      gs = qs(3375),
      vs = qs(1567),
      Fs = qs(2375),
      zs = qs(2334),
      Xs = qs(1785),
      ds = qs(1467),
      os = qs(39914),
      Bs = qs(1345),
      Os = qs.n(Bs),
      is = qs(1644),
      Ds = qs(1713),
      ts = qs(1534),
      Gs = qs(1552);
    const Zs = "SleepingOverlay";

    function Us() {
      const {
        t: ss
      } = (0, ds.H)(), [Ms, qs] = (0, Ys.useState)(!1), [Bs, Us] = (0, Ys.useState)(null), [Ws, Es] = (0, Ys.useState)(1), [cs, Ss] = (0, Ys.useState)(!1), [ps, Hs] = (0, Ys.useState)(!1), Ks = (0, Ys.useRef)(0), ns = (0, Ys.useRef)(!1), Is = (0, Ys.useRef)(!1), ks = (0, Ys.useRef)(), xs = (0, Ys.useRef)(null);

      function Ls() {
        const ss = null !== Bs && void 0 !== Bs ? Bs : "Rested Speed";
        Fs.gameBridge.send("wakeUp", ps ? ss : null), xs.current = null, qs(!1), Us(null), Es(1), Ss(!1), Hs(!1)
      }

      function Ts() {
        return !cs && (Ls(), !0)
      }
      return (0, as.f)("PlayerPhysicsTypeUpdate", (ss => {
        ss !== xs.current && (xs.current = ss, ss === bs.q.SLEEPING ? (Is.current || (Ks.current = Fs.gameBridge.lookup("cameraZoom", null), Is.current = !0), ns.current = !0, Fs.gameBridge.send("setCameraZoom", 3), qs(!0), Es(function() {
          for (const ss of Fs.gameBridge.lookup("blocksStandingOn", null)) {
            if (os.e.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
            if (os.e.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
            if (os.e.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
          }
          return 1
        }())) : (Is.current = !1, qs(!1), Us(null), Es(1)))
      })), (0, Ys.useEffect)((() => () => {
        (0, vs.u)(Zs)
      }), []), (0, Ys.useEffect)((() => {
        Ms ? (0, vs.x)(Zs) : ((0, vs.u)(Zs), ns.current && (Fs.gameBridge.send("setCameraZoom", Ks.current), ns.current = !1))
      }), [Ms]), (0, ts.r)("overlay", ks, Ts, Ms), (0, Gs.jsx)(Ps.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Ms,
        timeout: 300,
        nodeRef: ks,
        unmountOnExit: !0,
        children: (0, Gs.jsx)("div", {
          ref: ks,
          onClick: ss => {
            Ts() && ss.stopPropagation()
          },
          children: (0, Gs.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Gs.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: gs.h.map((Ms => (0, Gs.jsxs)(Qs, {
                restedEffect: Ms,
                Vg: Bs,
                setChosenRestedEffect: Us,
                children: [(0, Gs.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Gs.jsx)(zs.c, {
                    text: [{
                      icon: Ms
                    }]
                  }), gs.f[Ms].shortName]
                }), (0, Gs.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ss(gs.f[Ms].description, {
                    time: gs.f[Ms].effectLevelDurations[Ws] / 6e4
                  })
                })]
              }, Ms)))
            }), (0, Gs.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Gs.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Gs.jsxs)(Xs.c, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ss => {
                  ps ? Ls() : (Ss(!0), (0, is.bb)((() => {
                    Ss(!1), Hs(!0)
                  }), !0)), ss.stopPropagation()
                },
                loading: cs,
                children: [!ps && (0, Gs.jsxs)(Gs.Fragment, {
                  children: [(0, Gs.jsx)(Ds.c, {
                    name: "film"
                  }), " ", ss("classicGame:watchAdToGetRestedPerk")]
                }), ps && ss("classicGame:wakeUp")]
              }), (0, Gs.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Gs.jsx)("div", {
                  className: Os()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Ws
                  }),
                  children: (0, Gs.jsx)(zs.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Gs.jsx)("div", {
                  className: Os()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Ws
                  }),
                  children: (0, Gs.jsx)(zs.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Gs.jsx)("div", {
                  className: Os()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Ws
                  }),
                  children: (0, Gs.jsx)(zs.c, {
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
    const Qs = (0, Ys.memo)((function(ss) {
      let {
        children: Ms,
        restedEffect: qs,
        Vg: Ps,
        setChosenRestedEffect: as
      } = ss;
      return qs === Ps ? (0, Gs.jsx)(Xs.j, {
        onClick: ss => {
          ss.stopPropagation()
        },
        children: Ms
      }) : (0, Gs.jsx)(Xs.d, {
        onClick: ss => {
          as(qs), ss.stopPropagation()
        },
        children: Ms
      })
    }))
  },
  44109: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => sM
    });
    var Ps = qs(25),
      as = qs(28),
      Ys = qs(5506),
      bs = qs(436),
      gs = qs(1985),
      vs = qs(10066),
      Fs = qs(5533),
      zs = qs(10642),
      Xs = qs(10100),
      ds = qs(10079),
      os = qs(10105),
      Bs = qs(1740),
      Os = qs(2054),
      is = qs(10114),
      Ds = qs(10594),
      ts = qs(10761),
      Gs = qs(10655),
      Zs = qs(10768),
      Us = qs(2375),
      Qs = qs(10050),
      Ws = qs(10685),
      Es = qs(10678),
      cs = qs(10650);
    class Ss {
      constructor() {
        this.lostAtMs = null
      }
      update(ss, Ms) {
        return ss ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Ms, Ms - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class ps {
      constructor(ss, Ms) {
        this.press = ss, this.release = Ms, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ss, Ms, qs, Ps) {
        if (ss && null === this.downAtMs) return this.downAtMs = qs, this.latched = Ps, void(this.token = this.press(Ps));
        null !== this.downAtMs && (this.latched ? ss && this.end() : !Ms && qs - this.downAtMs >= 40 && this.end())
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
    const Hs = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Ks = ss => {
        let Ms = null;
        const qs = new cs.c,
          Ps = () => {
            Ms && (((ss, Ms, qs) => {
              switch (qs.kind) {
                case "reload":
                  return void Ms.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Ms.specialActionUp(qs.action);
                case "customButton":
                  return void Us.gameBridge.send("pressCustomButton", {
                    id: qs.id,
                    down: !1
                  });
                case "touchButton":
                  ss.pressTouchButton(!1)
              }
            })(ss, Ms.bodies, Ms.action), Ms = null)
          },
          Ys = (qs, as, Ys, bs) => {
            Ps(), Ms = {
              action: as,
              bodies: qs,
              heldBy: Ys,
              atMs: bs
            }, ((ss, Ms, qs) => {
              switch (qs.kind) {
                case "reload":
                  return Ms.reloadGun(), void Ms.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Ms.specialActionDown(qs.action);
                case "customButton":
                  return void Us.gameBridge.send("pressCustomButton", {
                    id: qs.id,
                    down: !0
                  });
                case "touchButton":
                  ss.pressTouchButton(!0)
              }
            })(ss, qs, as)
          };
        return {
          update: (bs, gs, Fs, zs) => {
            var ds;
            const os = (0, Ws.i)(ss.contextActionInputs()),
              Bs = null !== (ds = os[0]) && void 0 !== ds ? ds : Hs;
            (0, Es.e)((0, Ws.c)(Bs) ? Bs : null);
            const Os = (0, Ws.b)(os);
            (0, Es.f)(Os);
            const is = (0, vs.j)("actionButton");
            if (Os) {
              const ss = qs.update(gs.wasPressed(is), gs.isHeld(is), Fs, zs);
              "tap" === ss ? Ys(bs, Bs, [is], Fs) : "hold" === ss && (Xs.d.consumeButton(is), as.l.ez(Zs.l, os))
            } else qs.release(), gs.wasPressed(is) && Ys(bs, Bs, [is], Fs);
            Ms && Fs - Ms.atMs >= 40 && !Ms.heldBy.some((ss => (0, Qs.P)(gs.frame.values, ss))) && Ps()
          },
          pressPicked: (ss, Ms) => {
            Ys(ss, Ms, [(0, vs.j)("menuConfirm"), (0, vs.j)("actionButton")], performance.now())
          },
          release: () => {
            qs.release(), Ps(), (0, Es.e)(null), (0, Es.f)(!1)
          }
        }
      };
    var ns = qs(10045);
    var Is = qs(44101),
      ks = qs(10697),
      xs = qs(3841),
      Ls = qs(10096),
      Ts = qs(10806);
    var ls = qs(44092),
      As = qs(10808),
      fs = qs(44111),
      Rs = qs(10790),
      ys = qs(10703),
      Cs = qs(10712),
      es = qs(10718);
    class hs {
      constructor(ss) {
        this.bodies = ss, this.gesture = new cs.c, this.zoomBodies = null
      }
      update(ss, Ms, qs, Ps, as) {
        if (!as) return this.release(), ss.wasPressed(Ms);
        if (null !== this.zoomBodies) return ss.isHeld(Ms) || this.endZoom(), !1;
        const Ys = this.gesture.update(ss.wasPressed(Ms), ss.isHeld(Ms), qs, Ps);
        return "hold" === Ys && ss.isHeld(Ms) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Ys
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ss;
        null === (ss = this.zoomBodies) || void 0 === ss || ss.zoom(!1), this.zoomBodies = null
      }
    }
    var Ns = qs(10597),
      us = qs(10664);
    const Vs = () => Ns.d[(0, ds.k)().tapHoldTime].wheelMs,
      ws = () => ((0, zs.b)(), (0, us.b)("controllerMenuKey")),
      rs = (ss, Ms, qs) => new ps((qs => {
        const Ps = ss.bodies();
        return {
          bodies: Ps,
          press: Ms(Ps, qs)
        }
      }), (ss => {
        let {
          bodies: Ms,
          press: Ps
        } = ss;
        qs(Ms, Ps)
      })),
      ms = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      sM = ss => {
        const Ms = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let qs = ms;
        const zs = new fs.e,
          Us = as.l.subscribe("appManagerUpdated|activeInputDevice", (Ms => {
            ss.deviceChanged(Ms)
          }));
        let Ws = null,
          Es = 0;
        const ps = () => {
          Ws = null, (0, ys.h)(null)
        };
        let Hs = !1;
        const us = new Ss,
          sM = ss.look,
          MM = new cs.c,
          qM = new cs.c,
          PM = Ks(ss),
          aM = as.l.subscribe(Zs.o, (Ms => {
            PM.pressPicked(ss.bodies(), Ms)
          })),
          YM = rs(ss, ((ss, Ms) => ss.primaryFireDown(!Ms)), ((ss, Ms) => {
            ss.primaryFireUp(Ms)
          })),
          bM = rs(ss, (ss => ss.altFireDown()), ((ss, Ms) => {
            ss.altFireUp(Ms)
          }));
        let gM = !1,
          vM = -1 / 0,
          FM = !1,
          zM = !1;
        const XM = (0, Ds.e)(Qs.eb),
          dM = (0, Ds.e)(Qs.eb),
          oM = new cs.c;
        let BM = !1;
        const OM = new hs((() => ss.bodies())),
          JM = () => {
            XM.reset(), dM.reset(), oM.release(), OM.release(), (0, es.h)(!1), sM.release(), YM.cancel(), (0, Cs.g)(!1), bM.cancel(), PM.release(), MM.release(), qM.release(), ps()
          },
          iM = function() {
            let Ps = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            JM(), FM = !1, Ps || (gM = !1, qs = ms, Object.assign(Ms, {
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
        let DM = !1;
        const tM = function(Ps, Ys, bs) {
            let gs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Bs.k)()) return void(DM || (DM = !0, gM = !1, ss.stopMoving()));
            DM = !1;
            const Fs = (0, ds.k)(),
              Xs = (0, ls.g)(Ys, Fs.moveDeadzone),
              os = (0, vs.j)("sprint");
            qs = (0, ls.v)(qs, {
              sprintPressed: Ps.wasPressed(os),
              magnitude: Xs.magnitude,
              autoSprint: Fs.autoSprint,
              nowMs: bs
            }), Ms.running = qs.running, Ms.sprintHeld = Ps.isHeld(os), Ms.x = Xs.x, Ms.y = Xs.y, Ms.magnitude = Xs.speed, Ms.headingOffset = Xs.headingOffset, Xs.magnitude > 0 && (!gM || bs - vM >= 1e3) && (vM = bs, as.l.ez("stickMoved")), gM = Xs.magnitude > 0;
            const Os = (0, vs.j)("jump");
            if (Ms.jumpHeld = Ps.isHeld(Os), Ms.jumpPressed = Ps.wasPressed(Os), Ms.jumpPressed && ss.bodies().jumpDown(), gs) return void ss.move(Ms, null);
            const is = (0, vs.j)("sneak"),
              Ds = zs.filter({
                sneakHeld: Ps.isHeld(is),
                sneakPressed: Ps.wasPressed(is),
                sneakTogglePressed: OM.update(Ps, (0, vs.j)("sneakToggle"), bs, Vs(), ss.zoomAllowed())
              }, bs);
            ss.move(Ms, {
              ...Ds,
              mode: Fs.sneakMode
            })
          },
          GM = (ss, Ms) => {
            const qs = (0, vs.j)("chat");
            if ("off" === (0, ds.k)().quickChat) return void(ss.wasPressed(qs) && (Xs.d.consumeButton(qs), as.l.ez(ks.e)));
            const Ps = MM.update(ss.wasPressed(qs), ss.isHeld(qs), Ms, Vs());
            "tap" === Ps || "hold" === Ps && null === (0, Os.d)() ? as.l.ez(ks.e) : "hold" === Ps && (Xs.d.consumeButton(qs), as.l.ez(Gs.n))
          },
          ZM = (Ms, qs) => {
            ((ss, Ms) => {
              const qs = (0, ts.c)(),
                Ps = (0, vs.j)("emoteWheel");
              if ("wheel" === (0, ds.k)().emoteButton) return ss.wasPressed(Ps) && (Xs.d.consumeButton(Ps), as.l.ez("requestEmoteWheelPadOpen", !0)), (0, ts.c)() !== qs;
              const Ys = qM.update(ss.wasPressed(Ps), ss.isHeld(Ps), Ms, Vs());
              return "tap" === Ys ? as.l.ez("requestEmoteRepeatLast") : "hold" === Ys && (Xs.d.consumeButton(Ps), as.l.ez("requestEmoteWheelPadOpen", !1)), (0, ts.c)() !== qs
            })(Ms, qs) || GM(Ms, qs), Ms.wasPressed((0, vs.j)("inventory")) && (Xs.d.consumeButton((0, vs.j)("inventory")), (0, gs.T)(ws(), "inventory", ss.hasFullInventory())), Ms.wasPressed((0, vs.j)("pause")) && (Xs.d.consumeButton((0, vs.j)("pause")), (0, Fs.c)() === bs.q.SOCIAL ? (0, gs.P)(ws(), bs.q.SOCIAL) : (0, gs.j)(ws())), Ms.wasPressed((0, vs.j)("leaderboard")) && !(0, Ys.e)() && (Xs.d.consumeButton((0, vs.j)("leaderboard")), ((ss, Ms) => {
              if ("shop" === (0, Ls.c)()) return as.l.ez(Ts.e), void(0, gs.P)(ss, bs.q.SHOP, !0);
              (0, gs.W)(ss, Ms, (0, xs.u)())
            })(ws(), ss.hasLobbyTab()))
          },
          UM = (Ms, qs) => {
            const Ps = ss.bodies();
            ((Ms, qs) => {
              const Ps = (0, vs.j)("attack"),
                as = Ms.wasPressed(Ps);
              as && !YM.isLatched() && (Hs = ss.targetsBlock()), YM.update(as, Ms.isHeld(Ps), qs, "toggle" === (0, ds.k)().attackMode), YM.isLatched() && Hs ? us.update(ss.targetsBlock(), qs) && YM.unlatch() : us.reset(), (0, Cs.g)(YM.isLatched())
            })(Ms, qs), bM.update(Ms.wasPressed((0, vs.j)("use")), Ms.isHeld((0, vs.j)("use")), qs, !1), XM.update(Ms.isHeld((0, vs.j)("hotbarPrevious")), qs) && ss.scrollHotbar(-1), dM.update(Ms.isHeld((0, vs.j)("hotbarNext")), qs) && ss.scrollHotbar(1), ((Ms, qs, Ps) => {
              const as = (0, vs.j)("perspective"),
                Ys = (0, vs.j)("pickBlock"),
                bs = ss.pickBlockAllowed();
              (0, es.h)(bs && !BM && ss.targetsBlock());
              const gs = () => {
                qs.pickBlock() && (BM = !0, (0, es.h)(!1))
              };
              if (!bs || Ys !== as) return oM.release(), Ms.wasPressed(as) && qs.swapCameraZoom(), void(bs && Ms.wasPressed(Ys) && gs());
              const Fs = oM.update(Ms.wasPressed(Ys), Ms.isHeld(Ys), Ps, Vs());
              "tap" === Fs ? gs() : "hold" === Fs && qs.swapCameraZoom()
            })(Ms, Ps, qs), ((Ms, qs, Ps) => {
              const as = (0, vs.j)("drop");
              if (Ms.wasPressed(as)) {
                qs.dropItem(!1);
                const ss = (0, ds.k)();
                "off" !== ss.buttonRepeat && (Ws = Ps, Es = Ns.d[ss.tapHoldTime].dropStackMs, (0, ys.h)(Es))
              }
              null !== Ws && (!Ms.isHeld(as) || ss.selectedSlotEmpty() ? ps() : Ps - Ws >= Es && (ps(), qs.dropItem(!0)))
            })(Ms, Ps, qs), PM.update(Ps, Ms, qs, Vs()), ZM(Ms, qs)
          },
          QM = Xs.d.register({
            name: "gameplay",
            isActive: () => {
              const Ms = gM && "keyboardMouse" === Ps.d.get("activeInputDevice") && !(0, os.G)(),
                qs = (0, os.i)() ? [Is.e] : [];
              return ((0, os.i)() || Ms) && (0, is.g)(qs) && ss.hasPlayer()
            },
            onFrame: ss => {
              const Ms = performance.now(),
                qs = (0, ds.k)(),
                Ps = (0, ls.z)(ss, (0, ls.o)(qs, (0, vs.j)("pause"), (0, As.e)().isSupported())),
                as = (0, ls.k)(Ps, qs.swapSticks);
              return (0, os.i)() ? (FM = !1, (0, is.g)() ? (zM = !1, sM.update(as.look, qs, Ps.isHeld((0, vs.j)("use"))), tM(Ps, as.move, Ms), void UM(Ps, Ms)) : (zM || (zM = !0, zs.lostToPadScreen(), iM()), void GM(Ps, Ms))) : (FM || (JM(), FM = !0), void tM(Ps, as.move, Ms))
            },
            onDeactivate: ss => {
              (0, os.i)() && zs.lostToPadScreen(), iM(ss)
            },
            onPeekFrame: Ms => {
              (0, os.i)() && (0, is.g)(Is.k) && ss.hasPlayer() ? tM(Ms, (0, ls.k)(Ms, (0, ds.k)().swapSticks).move, performance.now(), !0) : iM()
            }
          }),
          WM = (0, Is.i)(ss),
          EM = (() => {
            const ss = as.l.subscribe(ns.e, (ss => {
              !ss && (0, os.i)() && "inGame" === Ps.d.get("gameState") && as.l.ez("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              as.l.unsubscribe(ss)
            }
          })();
        return () => {
          iM(), ss.uninstall(), (0, Rs.e)(!1), (0, es.h)(!1), as.l.unsubscribe(Us), as.l.unsubscribe(aM), QM(), WM(), EM(), sM.uninstall()
        }
      }
  },
  44101: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      i: () => is,
      k: () => os
    });
    var Ps = qs(1567),
      as = qs(5506),
      Ys = qs(10747),
      bs = qs(39906),
      gs = qs(2087),
      vs = qs(1462),
      Fs = qs(10114),
      zs = qs(10655),
      Xs = qs(10768);
    const ds = {
        emoteWheel: Ys.f,
        quickChatWheel: zs.b,
        actionWheel: Xs.s
      },
      os = Object.keys(ds),
      Bs = "dead",
      Os = ss => (0, Ps.q)().includes(ss),
      is = ss => {
        const Ms = [(0, Fs.j)(Bs, (() => ss.hasPlayer() && ss.isPlayerDead())), (0, Fs.j)("sleeping", (() => Os(bs.e))), (0, Fs.j)("turnstile", (() => Os(vs.g))), (0, Fs.j)("videoAd", gs.i), (0, Fs.j)("replay", (() => (0, as.e)() || ss.isReplayMode())), (0, Fs.j)("freeCamera", (() => ss.isFreeCameraOn())), ...Object.entries(ds).map((ss => {
          let [Ms, qs] = ss;
          return (0, Fs.j)(Ms, qs)
        }))];
        return () => {
          for (const ss of Ms) ss()
        }
      }
  },
  44092: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      g: () => vs,
      k: () => gs,
      o: () => zs,
      s: () => bs,
      t: () => Ys,
      v: () => Fs,
      z: () => Xs
    });
    var Ps = qs(10050);
    class as {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ss, Ms, qs) {
        const as = (0, Ps.m)(ss, Ms.lookDeadzone);
        if (Math.hypot(as.x, as.y) < .9 || Math.abs(as.x) < Math.abs(as.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = qs);
        const Ys = (bs = Ms.lookSensitivityX, Math.min(1, 100 / bs));
        var bs;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (qs - this.fullTiltSinceMs - 250 * Ys) / (200 * Ys)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Ys = (ss, Ms, qs, as, Ys) => {
        let bs = 1;
        return "boost" === qs.lookCurve ? bs = ss.update(Ms, qs, Ys) : ss.reset(),
          function(ss, Ms) {
            let {
              yawBoost: qs = 1,
              aiming: as = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Ys = (0, Ps.l)((0, Ps.m)(ss, Ms.lookDeadzone), Ms.lookCurve),
              bs = 220 * Math.PI / 180,
              gs = as ? Ms.aimLookSensitivity / 100 : 1,
              vs = Ms.lookSensitivityX / 100 * gs,
              Fs = Ms.lookSensitivityY / 100 * gs;
            return {
              yawRadPerSec: Ys.x * bs * vs * qs * (Ms.invertLookX ? -1 : 1),
              pitchRadPerSec: Ys.y * bs * .7 * Fs * (Ms.invertLookY ? -1 : 1)
            }
          }(Ms, qs, {
            yawBoost: bs,
            aiming: as
          })
      },
      bs = (ss, Ms) => {
        const qs = Math.max(0, Math.min(250, Ms)) / 1e3;
        return {
          Sy: ss.yawRadPerSec * qs,
          Iy: ss.pitchRadPerSec * qs
        }
      },
      gs = (ss, Ms) => Ms ? {
        move: ss.rightStick,
        look: ss.leftStick
      } : {
        move: ss.leftStick,
        look: ss.rightStick
      },
      vs = (ss, Ms) => {
        const qs = (0, Ps.m)(ss, Ms),
          as = Math.min(1, Math.hypot(qs.x, qs.y));
        return {
          magnitude: as,
          speed: Math.min(1, as / .8),
          headingOffset: 0 === as ? 0 : Math.atan2(qs.x, -qs.y),
          x: qs.x,
          y: qs.y
        }
      },
      Fs = (ss, Ms) => {
        let {
          sprintPressed: qs,
          magnitude: Ps,
          autoSprint: as,
          nowMs: Ys
        } = Ms;
        const bs = qs ? Ys : ss.latchedAtMs,
          gs = (ss => {
            let {
              running: Ms,
              magnitude: qs,
              sprintPressed: Ps,
              autoSprint: as
            } = ss;
            return !(qs < .5) && (!!Ps || !!(as && qs >= .9) || Ms)
          })({
            running: ss.running,
            magnitude: Ps,
            sprintPressed: Ys - bs <= 1e3,
            autoSprint: as
          });
        return {
          running: gs,
          latchedAtMs: gs ? -1 / 0 : bs
        }
      },
      zs = (ss, Ms, qs) => qs && ss.gyroAiming && "button" === ss.gyroActivation && ss.gyroButton !== Ms ? ss.gyroButton : null,
      Xs = (ss, Ms) => Ms ? {
        ...ss,
        isHeld: qs => qs !== Ms && ss.isHeld(qs),
        wasPressed: qs => qs !== Ms && ss.wasPressed(qs),
        wasReleased: qs => qs !== Ms && ss.wasReleased(qs),
        value: qs => qs === Ms ? 0 : ss.value(qs)
      } : ss
  },
  44111: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      h: () => Ps
    });
    const Ps = ss => {
      let {
        mode: Ms,
        sneakHeld: qs,
        sneakPressed: Ps,
        sneakTogglePressed: as,
        descending: Ys,
        canCrouch: bs,
        toggled: gs
      } = ss;
      return bs ? Ys ? {
        crouchHeld: qs,
        toggled: !1
      } : "hold" === Ms ? {
        crouchHeld: qs,
        toggled: as ? !gs : gs
      } : {
        crouchHeld: !1,
        toggled: Ps || as ? !gs : gs
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class as {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ss, Ms) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Ms, this.graceEndsMs = Ms + 500);
        const qs = Ms < this.graceEndsMs;
        return qs && (ss.sneakPressed || ss.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Ms + 300))), ss.sneakHeld ? qs && ss.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ss.sneakHeld && !this.ignoringHeld,
          sneakPressed: ss.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ss.sneakTogglePressed && !qs
        }
      }
    }
  },
  44079: (ss, Ms, qs) => {
    qs(10808)
  },
  44084: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Gs
    });
    var Ps = qs(28),
      as = qs(10747),
      Ys = qs(10752),
      bs = qs(10066),
      gs = qs(10100),
      vs = qs(10079),
      Fs = qs(44092),
      zs = qs(44101),
      Xs = qs(10114),
      ds = qs(10050),
      os = qs(10655),
      Bs = qs(10768);
    const Os = [{
        isOpen: as.j,
        openButton: () => (0, bs.j)("emoteWheel"),
        aim: ss => {
          Ps.l.ez("emoteWheelPadAim", ss)
        },
        commit: ss => {
          Ps.l.ez("requestEmoteWheelPadCommit", ss)
        },
        close: () => {
          Ps.l.ez("requestEmoteWheelClose")
        }
      }, {
        isOpen: os.b,
        openButton: () => (0, bs.j)("chat"),
        aim: ss => {
          Ps.l.ez(os.e, ss)
        },
        commit: ss => {
          Ps.l.ez(os.k, ss)
        },
        close: () => {
          Ps.l.ez(os.i)
        },
        keptOpenBy: [zs.e]
      }, {
        isOpen: Bs.s,
        openButton: () => (0, bs.j)("actionButton"),
        aim: ss => {
          Ps.l.ez(Bs.c, ss)
        },
        commit: ss => {
          Ps.l.ez(Bs.j, ss)
        },
        close: () => {
          Ps.l.ez(Bs.f)
        }
      }],
      is = () => {
        var ss;
        return null !== (ss = Os.find((ss => ss.isOpen()))) && void 0 !== ss ? ss : null
      },
      Ds = ss => (0, bs.N)(ss.openButton()),
      ts = (ss, Ms) => !(0, ds.P)(ss.frame.values, Ms),
      Gs = () => {
        let ss = null,
          Ms = !1,
          qs = !1;
        return gs.d.register({
          name: "wheel",
          isActive: () => null !== is(),
          peek: () => {
            const ss = is();
            return ss && Ds(ss) ? null : {
              over: "gameplay",
              stick: (0, vs.k)().swapSticks ? "right" : "left"
            }
          },
          onFrame: Ps => {
            var as;
            const ds = is();
            if (!ds) return;
            if (null !== (0, Xs.d)([...zs.k, ...null !== (as = ds.keptOpenBy) && void 0 !== as ? as : []])) return void ds.close();
            const os = ds.openButton(),
              Bs = (0, Fs.k)(Ps.frame, (0, vs.k)().swapSticks),
              Os = Ds(ds) ? Bs.move : Bs.look;
            ss !== ds ? (ss = ds, Ms = !ts(Ps, os) || Math.hypot(Os.x, Os.y) >= Ys.A, qs = !1) : qs && (qs = !1, ts(Ps, os) && (Ms = !1)), ds.aim(Os);
            const Gs = (0, bs.j)("menuConfirm"),
              Zs = (0, bs.j)("menuBack");
            return Ps.wasPressed(Zs) ? (gs.d.consumeButton(Zs), void ds.close()) : Ps.wasPressed(Gs) || Ps.wasPressed(os) ? (gs.d.consumeButton(Gs), gs.d.consumeButton(os), void ds.commit(!1)) : void(Ms && ts(Ps, os) && (Ms = !1, ds.commit(!0)))
          },
          onDeactivate: () => {
            qs = null !== ss && is() === ss, qs || (ss = null, Ms = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);