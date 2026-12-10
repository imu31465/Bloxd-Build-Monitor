export const id = 298;
export const ids = [298];
export const modules = {
  40921: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => gs,
      g: () => ms
    });
    var us = Gs(3643),
      ns = Gs(1730),
      cs = Gs(67),
      Es = Gs(8698),
      Ks = Gs(3609),
      bs = Gs(1490),
      os = Gs(2309),
      Zs = Gs(2277),
      Us = Gs(1733),
      Ps = Gs(1389),
      xs = Gs(40929),
      qs = Gs(1294),
      ks = Gs.n(qs),
      Qs = Gs(1583),
      Ms = Gs(1656),
      ls = Gs(1469),
      Cs = Gs(1481);
    const ms = "SleepingOverlay";

    function gs() {
      const {
        t: ss
      } = (0, Ps.B)(), [ws, Gs] = (0, cs.useState)(!1), [qs, gs] = (0, cs.useState)(null), [Ds, ys] = (0, cs.useState)(1), [Fs, zs] = (0, cs.useState)(!1), [Os, Is] = (0, cs.useState)(!1), es = (0, cs.useRef)(0), Bs = (0, cs.useRef)(!1), Hs = (0, cs.useRef)(!1), Ts = (0, cs.useRef)(), hs = (0, cs.useRef)(null);

      function Ss() {
        const ss = null !== qs && void 0 !== qs ? qs : "Rested Speed";
        os.gameBridge.send("wakeUp", Os ? ss : null), hs.current = null, Gs(!1), gs(null), ys(1), zs(!1), Is(!1)
      }

      function ts() {
        return !Fs && (Ss(), !0)
      }
      return (0, ns.i)("PlayerPhysicsTypeUpdate", (ss => {
        ss !== hs.current && (hs.current = ss, ss === Es.r.SLEEPING ? (Hs.current || (es.current = os.gameBridge.lookup("cameraZoom", null), Hs.current = !0), Bs.current = !0, os.gameBridge.send("setCameraZoom", 3), Gs(!0), ys(function() {
          for (const ss of os.gameBridge.lookup("blocksStandingOn", null)) {
            if (xs.c.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
            if (xs.c.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
            if (xs.c.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
          }
          return 1
        }())) : (Hs.current = !1, Gs(!1), gs(null), ys(1)))
      })), (0, cs.useEffect)((() => () => {
        (0, bs.t)(ms)
      }), []), (0, cs.useEffect)((() => {
        ws ? (0, bs.x)(ms) : ((0, bs.t)(ms), Bs.current && (os.gameBridge.send("setCameraZoom", es.current), Bs.current = !1))
      }), [ws]), (0, ls.m)("overlay", Ts, ts, ws), (0, Cs.jsx)(us.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: ws,
        timeout: 300,
        nodeRef: Ts,
        unmountOnExit: !0,
        children: (0, Cs.jsx)("div", {
          ref: Ts,
          onClick: ss => {
            ts() && ss.stopPropagation()
          },
          children: (0, Cs.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Cs.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Ks.f.map((ws => (0, Cs.jsxs)(rs, {
                restedEffect: ws,
                tb: qs,
                setChosenRestedEffect: gs,
                children: [(0, Cs.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Cs.jsx)(Zs.b, {
                    text: [{
                      icon: ws
                    }]
                  }), Ks.d[ws].shortName]
                }), (0, Cs.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ss(Ks.d[ws].description, {
                    time: Ks.d[ws].effectLevelDurations[Ds] / 6e4
                  })
                })]
              }, ws)))
            }), (0, Cs.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Cs.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Cs.jsxs)(Us.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ss => {
                  Os ? Ss() : (zs(!0), (0, Qs.W)((() => {
                    zs(!1), Is(!0)
                  }), !0)), ss.stopPropagation()
                },
                loading: Fs,
                children: [!Os && (0, Cs.jsxs)(Cs.Fragment, {
                  children: [(0, Cs.jsx)(Ms.e, {
                    name: "film"
                  }), " ", ss("classicGame:watchAdToGetRestedPerk")]
                }), Os && ss("classicGame:wakeUp")]
              }), (0, Cs.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Cs.jsx)("div", {
                  className: ks()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Ds
                  }),
                  children: (0, Cs.jsx)(Zs.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Cs.jsx)("div", {
                  className: ks()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Ds
                  }),
                  children: (0, Cs.jsx)(Zs.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Cs.jsx)("div", {
                  className: ks()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Ds
                  }),
                  children: (0, Cs.jsx)(Zs.b, {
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
    const rs = (0, cs.memo)((function(ss) {
      let {
        children: ws,
        restedEffect: Gs,
        tb: us,
        setChosenRestedEffect: ns
      } = ss;
      return Gs === us ? (0, Cs.jsx)(Us.q, {
        onClick: ss => {
          ss.stopPropagation()
        },
        children: ws
      }) : (0, Cs.jsx)(Us.k, {
        onClick: ss => {
          ns(Gs), ss.stopPropagation()
        },
        children: ws
      })
    }))
  },
  45071: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => sw
    });
    var us = Gs(22),
      ns = Gs(25),
      cs = Gs(5969),
      Es = Gs(405),
      Ks = Gs(1935),
      bs = Gs(10702),
      os = Gs(5975),
      Zs = Gs(11225),
      Us = Gs(10727),
      Ps = Gs(10710),
      xs = Gs(10732),
      qs = Gs(1675),
      ks = Gs(2042),
      Qs = Gs(10739),
      Ms = Gs(11187),
      ls = Gs(11339),
      Cs = Gs(11236),
      ms = Gs(11346),
      gs = Gs(2309),
      rs = Gs(10674),
      Ds = Gs(11268),
      ys = Gs(11259),
      Fs = Gs(11227);
    class zs {
      constructor() {
        this.lostAtMs = null
      }
      update(ss, ws) {
        return ss ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= ws, ws - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Os {
      constructor(ss, ws) {
        this.press = ss, this.release = ws, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ss, ws, Gs, us) {
        if (ss && null === this.downAtMs) return this.downAtMs = Gs, this.latched = us, void(this.token = this.press(us));
        null !== this.downAtMs && (this.latched ? ss && this.end() : !ws && Gs - this.downAtMs >= 40 && this.end())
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
    const Is = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      es = ss => {
        let ws = null;
        const Gs = new Fs.b,
          us = () => {
            ws && (((ss, ws, Gs) => {
              switch (Gs.kind) {
                case "reload":
                  return void ws.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void ws.specialActionUp(Gs.action);
                case "customButton":
                  return void gs.gameBridge.send("pressCustomButton", {
                    id: Gs.id,
                    down: !1
                  });
                case "touchButton":
                  ss.pressTouchButton(!1)
              }
            })(ss, ws.bodies, ws.action), ws = null)
          },
          cs = (Gs, ns, cs, Es) => {
            us(), ws = {
              action: ns,
              bodies: Gs,
              heldBy: cs,
              atMs: Es
            }, ((ss, ws, Gs) => {
              switch (Gs.kind) {
                case "reload":
                  return ws.reloadGun(), void ws.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void ws.specialActionDown(Gs.action);
                case "customButton":
                  return void gs.gameBridge.send("pressCustomButton", {
                    id: Gs.id,
                    down: !0
                  });
                case "touchButton":
                  ss.pressTouchButton(!0)
              }
            })(ss, Gs, ns)
          };
        return {
          update: (Es, Ks, os, Zs) => {
            var Ps;
            const xs = (0, Ds.l)(ss.contextActionInputs()),
              qs = null !== (Ps = xs[0]) && void 0 !== Ps ? Ps : Is;
            (0, ys.b)((0, Ds.g)(qs) ? qs : null);
            const ks = (0, Ds.e)(xs);
            (0, ys.f)(ks);
            const Qs = (0, bs.h)("actionButton");
            if (ks) {
              const ss = Gs.update(Ks.wasPressed(Qs), Ks.isHeld(Qs), os, Zs);
              "tap" === ss ? cs(Es, qs, [Qs], os) : "hold" === ss && (Us.d.consumeButton(Qs), ns.j.bo(ms.k, xs))
            } else Gs.release(), Ks.wasPressed(Qs) && cs(Es, qs, [Qs], os);
            ws && os - ws.atMs >= 40 && !ws.heldBy.some((ss => (0, rs.L)(Ks.frame.values, ss))) && us()
          },
          pressPicked: (ss, ws) => {
            cs(ss, ws, [(0, bs.h)("menuConfirm"), (0, bs.h)("actionButton")], performance.now())
          },
          release: () => {
            Gs.release(), us(), (0, ys.b)(null), (0, ys.f)(!1)
          }
        }
      };
    var Bs = Gs(10667);
    var Hs = Gs(45065),
      Ts = Gs(11282),
      hs = Gs(3925),
      Ss = Gs(10721),
      ts = Gs(11399);
    var Rs = Gs(45059),
      Ws = Gs(11403),
      Vs = Gs(45078),
      Ls = Gs(11383),
      ps = Gs(11287),
      vs = Gs(11296),
      Ys = Gs(11305);
    class as {
      constructor(ss) {
        this.bodies = ss, this.gesture = new Fs.b, this.zoomBodies = null
      }
      update(ss, ws, Gs, us, ns) {
        if (!ns) return this.release(), ss.wasPressed(ws);
        if (null !== this.zoomBodies) return ss.isHeld(ws) || this.endZoom(), !1;
        const cs = this.gesture.update(ss.wasPressed(ws), ss.isHeld(ws), Gs, us);
        return "hold" === cs && ss.isHeld(ws) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === cs
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ss;
        null === (ss = this.zoomBodies) || void 0 === ss || ss.zoom(!1), this.zoomBodies = null
      }
    }
    var fs = Gs(11191),
      Ns = Gs(11244);
    const Xs = () => fs.e[(0, Ps.k)().tapHoldTime].wheelMs,
      As = () => ((0, Zs.e)(), (0, Ns.c)("controllerMenuKey")),
      ds = (ss, ws, Gs) => new Os((Gs => {
        const us = ss.bodies();
        return {
          bodies: us,
          press: ws(us, Gs)
        }
      }), (ss => {
        let {
          bodies: ws,
          press: us
        } = ss;
        Gs(ws, us)
      })),
      is = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      sw = ss => {
        const ws = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Gs = is;
        const Zs = new Vs.e,
          gs = ns.j.subscribe("appManagerUpdated|activeInputDevice", (ws => {
            ss.deviceChanged(ws)
          }));
        let Ds = null,
          ys = 0;
        const Os = () => {
          Ds = null, (0, ps.f)(null)
        };
        let Is = !1;
        const Ns = new zs,
          sw = ss.look,
          ww = new Fs.b,
          Gw = new Fs.b,
          uw = es(ss),
          nw = ns.j.subscribe(ms.n, (ws => {
            uw.pressPicked(ss.bodies(), ws)
          })),
          Ew = ds(ss, ((ss, ws) => ss.primaryFireDown(!ws)), ((ss, ws) => {
            ss.primaryFireUp(ws)
          })),
          Jw = ds(ss, (ss => ss.altFireDown()), ((ss, ws) => {
            ss.altFireUp(ws)
          }));
        let Kw = !1,
          jw = -1 / 0,
          bw = !1,
          ow = !1;
        const Zw = (0, Ms.b)(rs.db),
          Uw = (0, Ms.b)(rs.db),
          Pw = new Fs.b;
        let xw = !1;
        const qw = new as((() => ss.bodies())),
          kw = () => {
            Zw.reset(), Uw.reset(), Pw.release(), qw.release(), (0, Ys.d)(!1), sw.release(), Ew.cancel(), (0, vs.e)(!1), Jw.cancel(), uw.release(), ww.release(), Gw.release(), Os()
          },
          Qw = function() {
            let us = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            kw(), bw = !1, us || (Kw = !1, Gs = is, Object.assign(ws, {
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
        let Mw = !1;
        const lw = function(us, cs, Es) {
            let Ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, qs.j)()) return void(Mw || (Mw = !0, Kw = !1, ss.stopMoving()));
            Mw = !1;
            const os = (0, Ps.k)(),
              Us = (0, Rs.e)(cs, os.moveDeadzone),
              xs = (0, bs.h)("sprint");
            Gs = (0, Rs.n)(Gs, {
              sprintPressed: us.wasPressed(xs),
              magnitude: Us.magnitude,
              autoSprint: os.autoSprint,
              nowMs: Es
            }), ws.running = Gs.running, ws.sprintHeld = us.isHeld(xs), ws.x = Us.x, ws.y = Us.y, ws.magnitude = Us.speed, ws.headingOffset = Us.headingOffset, Us.magnitude > 0 && (!Kw || Es - jw >= 1e3) && (jw = Es, ns.j.bo("stickMoved")), Kw = Us.magnitude > 0;
            const ks = (0, bs.h)("jump");
            if (ws.jumpHeld = us.isHeld(ks), ws.jumpPressed = us.wasPressed(ks), ws.jumpPressed && ss.bodies().jumpDown(), Ks) return void ss.move(ws, null);
            const Qs = (0, bs.h)("sneak"),
              Ms = Zs.filter({
                sneakHeld: us.isHeld(Qs),
                sneakPressed: us.wasPressed(Qs),
                sneakTogglePressed: qw.update(us, (0, bs.h)("sneakToggle"), Es, Xs(), ss.zoomAllowed())
              }, Es);
            ss.move(ws, {
              ...Ms,
              mode: os.sneakMode
            })
          },
          Cw = (ss, ws) => {
            const Gs = (0, bs.h)("chat");
            if ("off" === (0, Ps.k)().quickChat) return void(ss.wasPressed(Gs) && (Us.d.consumeButton(Gs), ns.j.bo(Ts.b)));
            const us = ww.update(ss.wasPressed(Gs), ss.isHeld(Gs), ws, Xs());
            "tap" === us || "hold" === us && null === (0, ks.e)() ? ns.j.bo(Ts.b) : "hold" === us && (Us.d.consumeButton(Gs), ns.j.bo(Cs.l))
          },
          mw = (ws, Gs) => {
            ((ss, ws) => {
              const Gs = (0, ls.d)(),
                us = (0, bs.h)("emoteWheel");
              if ("wheel" === (0, Ps.k)().emoteButton) return ss.wasPressed(us) && (Us.d.consumeButton(us), ns.j.bo("requestEmoteWheelPadOpen", !0)), (0, ls.d)() !== Gs;
              const cs = Gw.update(ss.wasPressed(us), ss.isHeld(us), ws, Xs());
              return "tap" === cs ? ns.j.bo("requestEmoteRepeatLast") : "hold" === cs && (Us.d.consumeButton(us), ns.j.bo("requestEmoteWheelPadOpen", !1)), (0, ls.d)() !== Gs
            })(ws, Gs) || Cw(ws, Gs), ws.wasPressed((0, bs.h)("inventory")) && (Us.d.consumeButton((0, bs.h)("inventory")), (0, Ks.M)(As(), "inventory", ss.hasFullInventory())), ws.wasPressed((0, bs.h)("pause")) && (Us.d.consumeButton((0, bs.h)("pause")), (0, os.b)() === Es.u.SOCIAL ? (0, Ks.J)(As(), Es.u.SOCIAL) : (0, Ks.d)(As())), ws.wasPressed((0, bs.h)("leaderboard")) && !(0, cs.f)() && (Us.d.consumeButton((0, bs.h)("leaderboard")), ((ss, ws) => {
              if ("shop" === (0, Ss.b)()) return ns.j.bo(ts.i), void(0, Ks.J)(ss, Es.u.SHOP, !0);
              (0, Ks.O)(ss, ws, (0, hs.w)())
            })(As(), ss.hasLobbyTab()))
          },
          gw = (ws, Gs) => {
            const us = ss.bodies();
            ((ws, Gs) => {
              const us = (0, bs.h)("attack"),
                ns = ws.wasPressed(us);
              ns && !Ew.isLatched() && (Is = ss.targetsBlock()), Ew.update(ns, ws.isHeld(us), Gs, "toggle" === (0, Ps.k)().attackMode), Ew.isLatched() && Is ? Ns.update(ss.targetsBlock(), Gs) && Ew.unlatch() : Ns.reset(), (0, vs.e)(Ew.isLatched())
            })(ws, Gs), Jw.update(ws.wasPressed((0, bs.h)("use")), ws.isHeld((0, bs.h)("use")), Gs, !1), Zw.update(ws.isHeld((0, bs.h)("hotbarPrevious")), Gs) && ss.scrollHotbar(-1), Uw.update(ws.isHeld((0, bs.h)("hotbarNext")), Gs) && ss.scrollHotbar(1), ((ws, Gs, us) => {
              const ns = (0, bs.h)("perspective"),
                cs = (0, bs.h)("pickBlock"),
                Es = ss.pickBlockAllowed();
              (0, Ys.d)(Es && !xw && ss.targetsBlock());
              const Ks = () => {
                Gs.pickBlock() && (xw = !0, (0, Ys.d)(!1))
              };
              if (!Es || cs !== ns) return Pw.release(), ws.wasPressed(ns) && Gs.swapCameraZoom(), void(Es && ws.wasPressed(cs) && Ks());
              const os = Pw.update(ws.wasPressed(cs), ws.isHeld(cs), us, Xs());
              "tap" === os ? Ks() : "hold" === os && Gs.swapCameraZoom()
            })(ws, us, Gs), ((ws, Gs, us) => {
              const ns = (0, bs.h)("drop");
              if (ws.wasPressed(ns)) {
                Gs.dropItem(!1);
                const ss = (0, Ps.k)();
                "off" !== ss.buttonRepeat && (Ds = us, ys = fs.e[ss.tapHoldTime].dropStackMs, (0, ps.f)(ys))
              }
              null !== Ds && (!ws.isHeld(ns) || ss.selectedSlotEmpty() ? Os() : us - Ds >= ys && (Os(), Gs.dropItem(!0)))
            })(ws, us, Gs), uw.update(us, ws, Gs, Xs()), mw(ws, Gs)
          },
          rw = Us.d.register({
            name: "gameplay",
            isActive: () => {
              const ws = Kw && "keyboardMouse" === us.e.get("activeInputDevice") && !(0, xs.H)(),
                Gs = (0, xs.j)() ? [Hs.b] : [];
              return ((0, xs.j)() || ws) && (0, Qs.f)(Gs) && ss.hasPlayer()
            },
            onFrame: ss => {
              const ws = performance.now(),
                Gs = (0, Ps.k)(),
                us = (0, Rs.r)(ss, (0, Rs.i)(Gs, (0, bs.h)("pause"), (0, Ws.c)().isSupported())),
                ns = (0, Rs.g)(us, Gs.swapSticks);
              return (0, xs.j)() ? (bw = !1, (0, Qs.f)() ? (ow = !1, sw.update(ns.look, Gs, us.isHeld((0, bs.h)("use"))), lw(us, ns.move, ws), void gw(us, ws)) : (ow || (ow = !0, Zs.lostToPadScreen(), Qw()), void Cw(us, ws))) : (bw || (kw(), bw = !0), void lw(us, ns.move, ws))
            },
            onDeactivate: ss => {
              (0, xs.j)() && Zs.lostToPadScreen(), Qw(ss)
            },
            onPeekFrame: ws => {
              (0, xs.j)() && (0, Qs.f)(Hs.f) && ss.hasPlayer() ? lw(ws, (0, Rs.g)(ws, (0, Ps.k)().swapSticks).move, performance.now(), !0) : Qw()
            }
          }),
          Dw = (0, Hs.c)(ss),
          yw = (() => {
            const ss = ns.j.subscribe(Bs.c, (ss => {
              !ss && (0, xs.j)() && "inGame" === us.e.get("gameState") && ns.j.bo("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              ns.j.unsubscribe(ss)
            }
          })();
        return () => {
          Qw(), ss.uninstall(), (0, Ls.i)(!1), (0, Ys.d)(!1), ns.j.unsubscribe(gs), ns.j.unsubscribe(nw), rw(), Dw(), yw(), sw.uninstall()
        }
      }
  },
  45065: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => qs,
      c: () => Qs,
      f: () => xs
    });
    var us = Gs(1490),
      ns = Gs(5969),
      cs = Gs(11320),
      Es = Gs(40921),
      Ks = Gs(2071),
      bs = Gs(1383),
      os = Gs(10739),
      Zs = Gs(11236),
      Us = Gs(11346);
    const Ps = {
        emoteWheel: cs.f,
        quickChatWheel: Zs.e,
        actionWheel: Us.p
      },
      xs = Object.keys(Ps),
      qs = "dead",
      ks = ss => (0, us.p)().includes(ss),
      Qs = ss => {
        const ws = [(0, os.i)(qs, (() => ss.hasPlayer() && ss.isPlayerDead())), (0, os.i)("sleeping", (() => ks(Es.g))), (0, os.i)("turnstile", (() => ks(bs.h))), (0, os.i)("videoAd", Ks.e), (0, os.i)("replay", (() => (0, ns.f)() || ss.isReplayMode())), (0, os.i)("freeCamera", (() => ss.isFreeCameraOn())), ...Object.entries(Ps).map((ss => {
          let [ws, Gs] = ss;
          return (0, os.i)(ws, Gs)
        }))];
        return () => {
          for (const ss of ws) ss()
        }
      }
  },
  45059: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      e: () => bs,
      g: () => Ks,
      i: () => Zs,
      k: () => Es,
      m: () => cs,
      n: () => os,
      r: () => Us
    });
    var us = Gs(10674);
    class ns {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ss, ws, Gs) {
        const ns = (0, us.l)(ss, ws.lookDeadzone);
        if (Math.hypot(ns.x, ns.y) < .9 || Math.abs(ns.x) < Math.abs(ns.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Gs);
        const cs = (Es = ws.lookSensitivityX, Math.min(1, 100 / Es));
        var Es;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Gs - this.fullTiltSinceMs - 250 * cs) / (200 * cs)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const cs = (ss, ws, Gs, ns, cs) => {
        let Es = 1;
        return "boost" === Gs.lookCurve ? Es = ss.update(ws, Gs, cs) : ss.reset(),
          function(ss, ws) {
            let {
              yawBoost: Gs = 1,
              aiming: ns = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const cs = (0, us.h)((0, us.l)(ss, ws.lookDeadzone), ws.lookCurve),
              Es = 220 * Math.PI / 180,
              Ks = ns ? ws.aimLookSensitivity / 100 : 1,
              bs = ws.lookSensitivityX / 100 * Ks,
              os = ws.lookSensitivityY / 100 * Ks;
            return {
              yawRadPerSec: cs.x * Es * bs * Gs * (ws.invertLookX ? -1 : 1),
              pitchRadPerSec: cs.y * Es * .7 * os * (ws.invertLookY ? -1 : 1)
            }
          }(ws, Gs, {
            yawBoost: Es,
            aiming: ns
          })
      },
      Es = (ss, ws) => {
        const Gs = Math.max(0, Math.min(250, ws)) / 1e3;
        return {
          qL: ss.yawRadPerSec * Gs,
          lL: ss.pitchRadPerSec * Gs
        }
      },
      Ks = (ss, ws) => ws ? {
        move: ss.rightStick,
        look: ss.leftStick
      } : {
        move: ss.leftStick,
        look: ss.rightStick
      },
      bs = (ss, ws) => {
        const Gs = (0, us.l)(ss, ws),
          ns = Math.min(1, Math.hypot(Gs.x, Gs.y));
        return {
          magnitude: ns,
          speed: Math.min(1, ns / .8),
          headingOffset: 0 === ns ? 0 : Math.atan2(Gs.x, -Gs.y),
          x: Gs.x,
          y: Gs.y
        }
      },
      os = (ss, ws) => {
        let {
          sprintPressed: Gs,
          magnitude: us,
          autoSprint: ns,
          nowMs: cs
        } = ws;
        const Es = Gs ? cs : ss.latchedAtMs,
          Ks = (ss => {
            let {
              running: ws,
              magnitude: Gs,
              sprintPressed: us,
              autoSprint: ns
            } = ss;
            return !(Gs < .5) && (!!us || !!(ns && Gs >= .9) || ws)
          })({
            running: ss.running,
            magnitude: us,
            sprintPressed: cs - Es <= 1e3,
            autoSprint: ns
          });
        return {
          running: Ks,
          latchedAtMs: Ks ? -1 / 0 : Es
        }
      },
      Zs = (ss, ws, Gs) => Gs && ss.gyroAiming && "button" === ss.gyroActivation && ss.gyroButton !== ws ? ss.gyroButton : null,
      Us = (ss, ws) => ws ? {
        ...ss,
        isHeld: Gs => Gs !== ws && ss.isHeld(Gs),
        wasPressed: Gs => Gs !== ws && ss.wasPressed(Gs),
        wasReleased: Gs => Gs !== ws && ss.wasReleased(Gs),
        value: Gs => Gs === ws ? 0 : ss.value(Gs)
      } : ss
  },
  45078: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      f: () => us
    });
    const us = ss => {
      let {
        mode: ws,
        sneakHeld: Gs,
        sneakPressed: us,
        sneakTogglePressed: ns,
        descending: cs,
        canCrouch: Es,
        toggled: Ks
      } = ss;
      return Es ? cs ? {
        crouchHeld: Gs,
        toggled: !1
      } : "hold" === ws ? {
        crouchHeld: Gs,
        toggled: ns ? !Ks : Ks
      } : {
        crouchHeld: !1,
        toggled: us || ns ? !Ks : Ks
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class ns {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ss, ws) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = ws, this.graceEndsMs = ws + 500);
        const Gs = ws < this.graceEndsMs;
        return Gs && (ss.sneakPressed || ss.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, ws + 300))), ss.sneakHeld ? Gs && ss.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ss.sneakHeld && !this.ignoringHeld,
          sneakPressed: ss.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ss.sneakTogglePressed && !Gs
        }
      }
    }
  },
  45053: (ss, ws, Gs) => {
    Gs(11403)
  },
  45056: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Cs
    });
    var us = Gs(25),
      ns = Gs(11320),
      cs = Gs(11324),
      Es = Gs(10702),
      Ks = Gs(10727),
      bs = Gs(10710),
      os = Gs(45059),
      Zs = Gs(45065),
      Us = Gs(10739),
      Ps = Gs(10674),
      xs = Gs(11236),
      qs = Gs(11346);
    const ks = [{
        isOpen: ns.g,
        openButton: () => (0, Es.h)("emoteWheel"),
        aim: ss => {
          us.j.bo("emoteWheelPadAim", ss)
        },
        commit: ss => {
          us.j.bo("requestEmoteWheelPadCommit", ss)
        },
        close: () => {
          us.j.bo("requestEmoteWheelClose")
        }
      }, {
        isOpen: xs.e,
        openButton: () => (0, Es.h)("chat"),
        aim: ss => {
          us.j.bo(xs.f, ss)
        },
        commit: ss => {
          us.j.bo(xs.i, ss)
        },
        close: () => {
          us.j.bo(xs.g)
        },
        keptOpenBy: [Zs.b]
      }, {
        isOpen: qs.p,
        openButton: () => (0, Es.h)("actionButton"),
        aim: ss => {
          us.j.bo(qs.e, ss)
        },
        commit: ss => {
          us.j.bo(qs.i, ss)
        },
        close: () => {
          us.j.bo(qs.h)
        }
      }],
      Qs = () => {
        var ss;
        return null !== (ss = ks.find((ss => ss.isOpen()))) && void 0 !== ss ? ss : null
      },
      Ms = ss => (0, Es.K)(ss.openButton()),
      ls = (ss, ws) => !(0, Ps.L)(ss.frame.values, ws),
      Cs = () => {
        let ss = null,
          ws = !1,
          Gs = !1;
        return Ks.d.register({
          name: "wheel",
          isActive: () => null !== Qs(),
          peek: () => {
            const ss = Qs();
            return ss && Ms(ss) ? null : {
              over: "gameplay",
              stick: (0, bs.k)().swapSticks ? "right" : "left"
            }
          },
          onFrame: us => {
            var ns;
            const Ps = Qs();
            if (!Ps) return;
            if (null !== (0, Us.d)([...Zs.f, ...null !== (ns = Ps.keptOpenBy) && void 0 !== ns ? ns : []])) return void Ps.close();
            const xs = Ps.openButton(),
              qs = (0, os.g)(us.frame, (0, bs.k)().swapSticks),
              ks = Ms(Ps) ? qs.move : qs.look;
            ss !== Ps ? (ss = Ps, ws = !ls(us, xs) || Math.hypot(ks.x, ks.y) >= cs.G, Gs = !1) : Gs && (Gs = !1, ls(us, xs) && (ws = !1)), Ps.aim(ks);
            const Cs = (0, Es.h)("menuConfirm"),
              ms = (0, Es.h)("menuBack");
            return us.wasPressed(ms) ? (Ks.d.consumeButton(ms), void Ps.close()) : us.wasPressed(Cs) || us.wasPressed(xs) ? (Ks.d.consumeButton(Cs), Ks.d.consumeButton(xs), void Ps.commit(!1)) : void(ws && ls(us, xs) && (ws = !1, Ps.commit(!0)))
          },
          onDeactivate: () => {
            Gs = null !== ss && Qs() === ss, Gs || (ss = null, ws = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);