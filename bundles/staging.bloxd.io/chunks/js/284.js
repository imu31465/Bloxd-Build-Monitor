export const id = 284;
export const ids = [284];
export const modules = {
  40011: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ss,
      g: () => As
    });
    var ks = ts(3544),
      os = ts(1762),
      Es = ts(49),
      Ps = ts(8381),
      Os = ts(3407),
      zs = ts(1528),
      hs = ts(2347),
      ps = ts(2295),
      xs = ts(1766),
      Ds = ts(1428),
      qs = ts(40020),
      fs = ts(1325),
      Hs = ts.n(fs),
      Ts = ts(1610),
      Ms = ts(1679),
      ws = ts(1489),
      Xs = ts(1516);
    const As = "SleepingOverlay";

    function Ss() {
      const {
        t: ss
      } = (0, Ds.F)(), [Cs, ts] = (0, Es.useState)(!1), [fs, Ss] = (0, Es.useState)(null), [ns, vs] = (0, Es.useState)(1), [ls, Vs] = (0, Es.useState)(!1), [Gs, as] = (0, Es.useState)(!1), Fs = (0, Es.useRef)(0), Bs = (0, Es.useRef)(!1), bs = (0, Es.useRef)(!1), cs = (0, Es.useRef)(), Ks = (0, Es.useRef)(null);

      function Rs() {
        const ss = null !== fs && void 0 !== fs ? fs : "Rested Speed";
        hs.gameBridge.send("wakeUp", Gs ? ss : null), Ks.current = null, ts(!1), Ss(null), vs(1), Vs(!1), as(!1)
      }

      function Ls() {
        return !ls && (Rs(), !0)
      }
      return (0, os.e)("PlayerPhysicsTypeUpdate", (ss => {
        ss !== Ks.current && (Ks.current = ss, ss === Ps.q.SLEEPING ? (bs.current || (Fs.current = hs.gameBridge.lookup("cameraZoom", null), bs.current = !0), Bs.current = !0, hs.gameBridge.send("setCameraZoom", 3), ts(!0), vs(function() {
          for (const ss of hs.gameBridge.lookup("blocksStandingOn", null)) {
            if (qs.d.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
            if (qs.d.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
            if (qs.d.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
          }
          return 1
        }())) : (bs.current = !1, ts(!1), Ss(null), vs(1)))
      })), (0, Es.useEffect)((() => () => {
        (0, zs.p)(As)
      }), []), (0, Es.useEffect)((() => {
        Cs ? (0, zs.t)(As) : ((0, zs.p)(As), Bs.current && (hs.gameBridge.send("setCameraZoom", Fs.current), Bs.current = !1))
      }), [Cs]), (0, ws.n)("overlay", cs, Ls, Cs), (0, Xs.jsx)(ks.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Cs,
        timeout: 300,
        nodeRef: cs,
        unmountOnExit: !0,
        children: (0, Xs.jsx)("div", {
          ref: cs,
          onClick: ss => {
            Ls() && ss.stopPropagation()
          },
          children: (0, Xs.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Xs.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Os.g.map((Cs => (0, Xs.jsxs)(us, {
                restedEffect: Cs,
                Xz: fs,
                setChosenRestedEffect: Ss,
                children: [(0, Xs.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Xs.jsx)(ps.c, {
                    text: [{
                      icon: Cs
                    }]
                  }), Os.c[Cs].shortName]
                }), (0, Xs.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ss(Os.c[Cs].description, {
                    time: Os.c[Cs].effectLevelDurations[ns] / 6e4
                  })
                })]
              }, Cs)))
            }), (0, Xs.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Xs.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Xs.jsxs)(xs.c, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ss => {
                  Gs ? Rs() : (Vs(!0), (0, Ts.Z)((() => {
                    Vs(!1), as(!0)
                  }), !0)), ss.stopPropagation()
                },
                loading: ls,
                children: [!Gs && (0, Xs.jsxs)(Xs.Fragment, {
                  children: [(0, Xs.jsx)(Ms.c, {
                    name: "film"
                  }), " ", ss("classicGame:watchAdToGetRestedPerk")]
                }), Gs && ss("classicGame:wakeUp")]
              }), (0, Xs.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Xs.jsx)("div", {
                  className: Hs()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === ns
                  }),
                  children: (0, Xs.jsx)(ps.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Xs.jsx)("div", {
                  className: Hs()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === ns
                  }),
                  children: (0, Xs.jsx)(ps.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Xs.jsx)("div", {
                  className: Hs()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === ns
                  }),
                  children: (0, Xs.jsx)(ps.c, {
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
    const us = (0, Es.memo)((function(ss) {
      let {
        children: Cs,
        restedEffect: ts,
        Xz: ks,
        setChosenRestedEffect: os
      } = ss;
      return ts === ks ? (0, Xs.jsx)(xs.h, {
        onClick: ss => {
          ss.stopPropagation()
        },
        children: Cs
      }) : (0, Xs.jsx)(xs.d, {
        onClick: ss => {
          os(ts), ss.stopPropagation()
        },
        children: Cs
      })
    }))
  },
  44124: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => sC
    });
    var ks = ts(12),
      os = ts(14),
      Es = ts(5568),
      Ps = ts(392),
      Os = ts(1974),
      zs = ts(10342),
      hs = ts(5602),
      ps = ts(10886),
      xs = ts(10368),
      Ds = ts(10353),
      qs = ts(10372),
      fs = ts(1705),
      Hs = ts(2028),
      Ts = ts(10378),
      Ms = ts(10836),
      ws = ts(10996),
      Xs = ts(10897),
      As = ts(11001),
      Ss = ts(2347),
      us = ts(10330),
      ns = ts(10925),
      vs = ts(10919),
      ls = ts(10893);
    class Vs {
      constructor() {
        this.lostAtMs = null
      }
      update(ss, Cs) {
        return ss ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Cs, Cs - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Gs {
      constructor(ss, Cs) {
        this.press = ss, this.release = Cs, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ss, Cs, ts, ks) {
        if (ss && null === this.downAtMs) return this.downAtMs = ts, this.latched = ks, void(this.token = this.press(ks));
        null !== this.downAtMs && (this.latched ? ss && this.end() : !Cs && ts - this.downAtMs >= 40 && this.end())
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
    const as = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Fs = ss => {
        let Cs = null;
        const ts = new ls.b,
          ks = () => {
            Cs && (((ss, Cs, ts) => {
              switch (ts.kind) {
                case "reload":
                  return void Cs.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Cs.specialActionUp(ts.action);
                case "customButton":
                  return void Ss.gameBridge.send("pressCustomButton", {
                    id: ts.id,
                    down: !1
                  });
                case "touchButton":
                  ss.pressTouchButton(!1)
              }
            })(ss, Cs.bodies, Cs.action), Cs = null)
          },
          Es = (ts, os, Es, Ps) => {
            ks(), Cs = {
              action: os,
              bodies: ts,
              heldBy: Es,
              atMs: Ps
            }, ((ss, Cs, ts) => {
              switch (ts.kind) {
                case "reload":
                  return Cs.reloadGun(), void Cs.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Cs.specialActionDown(ts.action);
                case "customButton":
                  return void Ss.gameBridge.send("pressCustomButton", {
                    id: ts.id,
                    down: !0
                  });
                case "touchButton":
                  ss.pressTouchButton(!0)
              }
            })(ss, ts, os)
          };
        return {
          update: (Ps, Os, hs, ps) => {
            var Ds;
            const qs = (0, ns.k)(ss.contextActionInputs()),
              fs = null !== (Ds = qs[0]) && void 0 !== Ds ? Ds : as;
            (0, vs.b)((0, ns.f)(fs) ? fs : null);
            const Hs = (0, ns.d)(qs);
            (0, vs.c)(Hs);
            const Ts = (0, zs.j)("actionButton");
            if (Hs) {
              const ss = ts.update(Os.wasPressed(Ts), Os.isHeld(Ts), hs, ps);
              "tap" === ss ? Es(Ps, fs, [Ts], hs) : "hold" === ss && (xs.e.consumeButton(Ts), os.j.vx(As.l, qs))
            } else ts.release(), Os.wasPressed(Ts) && Es(Ps, fs, [Ts], hs);
            Cs && hs - Cs.atMs >= 40 && !Cs.heldBy.some((ss => (0, us.C)(Os.frame.values, ss))) && ks()
          },
          pressPicked: (ss, Cs) => {
            Es(ss, Cs, [(0, zs.j)("menuConfirm"), (0, zs.j)("actionButton")], performance.now())
          },
          release: () => {
            ts.release(), ks(), (0, vs.b)(null), (0, vs.c)(!1)
          }
        }
      };
    var Bs = ts(10328);
    var bs = ts(44119),
      cs = ts(10936),
      Ks = ts(3865),
      Rs = ts(10364),
      Ls = ts(11039);
    var gs = ts(44112),
      Us = ts(11046),
      ys = ts(44130),
      Ws = ts(11018),
      is = ts(10941),
      rs = ts(10943),
      Zs = ts(10950);
    class Qs {
      constructor(ss) {
        this.bodies = ss, this.gesture = new ls.b, this.zoomBodies = null
      }
      update(ss, Cs, ts, ks, os) {
        if (!os) return this.release(), ss.wasPressed(Cs);
        if (null !== this.zoomBodies) return ss.isHeld(Cs) || this.endZoom(), !1;
        const Es = this.gesture.update(ss.wasPressed(Cs), ss.isHeld(Cs), ts, ks);
        return "hold" === Es && ss.isHeld(Cs) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Es
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ss;
        null === (ss = this.zoomBodies) || void 0 === ss || ss.zoom(!1), this.zoomBodies = null
      }
    }
    var Is = ts(10844),
      Ys = ts(10910);
    const ds = () => Is.b[(0, Ds.m)().tapHoldTime].wheelMs,
      es = () => ((0, ps.e)(), (0, Ys.c)("controllerMenuKey")),
      Ns = (ss, Cs, ts) => new Gs((ts => {
        const ks = ss.bodies();
        return {
          bodies: ks,
          press: Cs(ks, ts)
        }
      }), (ss => {
        let {
          bodies: Cs,
          press: ks
        } = ss;
        ts(Cs, ks)
      })),
      ms = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      sC = ss => {
        const Cs = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let ts = ms;
        const ps = new ys.e,
          Ss = os.j.subscribe("appManagerUpdated|activeInputDevice", (Cs => {
            ss.deviceChanged(Cs)
          }));
        let ns = null,
          vs = 0;
        const Gs = () => {
          ns = null, (0, is.g)(null)
        };
        let as = !1;
        const Ys = new Vs,
          sC = ss.look,
          CC = new ls.b,
          tC = new ls.b,
          kC = Fs(ss),
          oC = os.j.subscribe(As.m, (Cs => {
            kC.pressPicked(ss.bodies(), Cs)
          })),
          EC = Ns(ss, ((ss, Cs) => ss.primaryFireDown(!Cs)), ((ss, Cs) => {
            ss.primaryFireUp(Cs)
          })),
          PC = Ns(ss, (ss => ss.altFireDown()), ((ss, Cs) => {
            ss.altFireUp(Cs)
          }));
        let OC = !1,
          zC = -1 / 0,
          hC = !1,
          pC = !1;
        const xC = (0, Ms.b)(us.V),
          DC = (0, Ms.b)(us.V),
          qC = new ls.b;
        let fC = !1;
        const HC = new Qs((() => ss.bodies())),
          TC = () => {
            xC.reset(), DC.reset(), qC.release(), HC.release(), (0, Zs.d)(!1), sC.release(), EC.cancel(), (0, rs.h)(!1), PC.cancel(), kC.release(), CC.release(), tC.release(), Gs()
          },
          MC = function() {
            let ks = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            TC(), hC = !1, ks || (OC = !1, ts = ms, Object.assign(Cs, {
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
        let wC = !1;
        const XC = function(ks, Es, Ps) {
            let Os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, fs.k)()) return void(wC || (wC = !0, OC = !1, ss.stopMoving()));
            wC = !1;
            const hs = (0, Ds.m)(),
              xs = (0, gs.f)(Es, hs.moveDeadzone),
              qs = (0, zs.j)("sprint");
            ts = (0, gs.t)(ts, {
              sprintPressed: ks.wasPressed(qs),
              magnitude: xs.magnitude,
              autoSprint: hs.autoSprint,
              nowMs: Ps
            }), Cs.running = ts.running, Cs.sprintHeld = ks.isHeld(qs), Cs.x = xs.x, Cs.y = xs.y, Cs.magnitude = xs.speed, Cs.headingOffset = xs.headingOffset, xs.magnitude > 0 && (!OC || Ps - zC >= 1e3) && (zC = Ps, os.j.vx("stickMoved")), OC = xs.magnitude > 0;
            const Hs = (0, zs.j)("jump");
            if (Cs.jumpHeld = ks.isHeld(Hs), Cs.jumpPressed = ks.wasPressed(Hs), Cs.jumpPressed && ss.bodies().jumpDown(), Os) return void ss.move(Cs, null);
            const Ts = (0, zs.j)("sneak"),
              Ms = ps.filter({
                sneakHeld: ks.isHeld(Ts),
                sneakPressed: ks.wasPressed(Ts),
                sneakTogglePressed: HC.update(ks, (0, zs.j)("sneakToggle"), Ps, ds(), ss.zoomAllowed())
              }, Ps);
            ss.move(Cs, {
              ...Ms,
              mode: hs.sneakMode
            })
          },
          AC = (ss, Cs) => {
            const ts = (0, zs.j)("chat");
            if ("off" === (0, Ds.m)().quickChat) return void(ss.wasPressed(ts) && (xs.e.consumeButton(ts), os.j.vx(cs.d)));
            const ks = CC.update(ss.wasPressed(ts), ss.isHeld(ts), Cs, ds());
            "tap" === ks || "hold" === ks && null === (0, Hs.e)() ? os.j.vx(cs.d) : "hold" === ks && (xs.e.consumeButton(ts), os.j.vx(Xs.p))
          },
          SC = (Cs, ts) => {
            ((ss, Cs) => {
              const ts = (0, ws.c)(),
                ks = (0, zs.j)("emoteWheel");
              if ("wheel" === (0, Ds.m)().emoteButton) return ss.wasPressed(ks) && (xs.e.consumeButton(ks), os.j.vx("requestEmoteWheelPadOpen", !0)), (0, ws.c)() !== ts;
              const Es = tC.update(ss.wasPressed(ks), ss.isHeld(ks), Cs, ds());
              return "tap" === Es ? os.j.vx("requestEmoteRepeatLast") : "hold" === Es && (xs.e.consumeButton(ks), os.j.vx("requestEmoteWheelPadOpen", !1)), (0, ws.c)() !== ts
            })(Cs, ts) || AC(Cs, ts), Cs.wasPressed((0, zs.j)("inventory")) && (xs.e.consumeButton((0, zs.j)("inventory")), (0, Os.L)(es(), "inventory", ss.hasFullInventory())), Cs.wasPressed((0, zs.j)("pause")) && (xs.e.consumeButton((0, zs.j)("pause")), (0, hs.e)() === Ps.l.SOCIAL ? (0, Os.K)(es(), Ps.l.SOCIAL) : (0, Os.i)(es())), Cs.wasPressed((0, zs.j)("leaderboard")) && !(0, Es.g)() && (xs.e.consumeButton((0, zs.j)("leaderboard")), ((ss, Cs) => {
              if ("shop" === (0, Rs.b)()) return os.j.vx(Ls.m), void(0, Os.K)(ss, Ps.l.SHOP, !0);
              (0, Os.P)(ss, Cs, (0, Ks.x)())
            })(es(), ss.hasLobbyTab()))
          },
          uC = (Cs, ts) => {
            const ks = ss.bodies();
            ((Cs, ts) => {
              const ks = (0, zs.j)("attack"),
                os = Cs.wasPressed(ks);
              os && !EC.isLatched() && (as = ss.targetsBlock()), EC.update(os, Cs.isHeld(ks), ts, "toggle" === (0, Ds.m)().attackMode), EC.isLatched() && as ? Ys.update(ss.targetsBlock(), ts) && EC.unlatch() : Ys.reset(), (0, rs.h)(EC.isLatched())
            })(Cs, ts), PC.update(Cs.wasPressed((0, zs.j)("use")), Cs.isHeld((0, zs.j)("use")), ts, !1), xC.update(Cs.isHeld((0, zs.j)("hotbarPrevious")), ts) && ss.scrollHotbar(-1), DC.update(Cs.isHeld((0, zs.j)("hotbarNext")), ts) && ss.scrollHotbar(1), ((Cs, ts, ks) => {
              const os = (0, zs.j)("perspective"),
                Es = (0, zs.j)("pickBlock"),
                Ps = ss.pickBlockAllowed();
              (0, Zs.d)(Ps && !fC && ss.targetsBlock());
              const Os = () => {
                ts.pickBlock() && (fC = !0, (0, Zs.d)(!1))
              };
              if (!Ps || Es !== os) return qC.release(), Cs.wasPressed(os) && ts.swapCameraZoom(), void(Ps && Cs.wasPressed(Es) && Os());
              const hs = qC.update(Cs.wasPressed(Es), Cs.isHeld(Es), ks, ds());
              "tap" === hs ? Os() : "hold" === hs && ts.swapCameraZoom()
            })(Cs, ks, ts), ((Cs, ts, ks) => {
              const os = (0, zs.j)("drop");
              if (Cs.wasPressed(os)) {
                ts.dropItem(!1);
                const ss = (0, Ds.m)();
                "off" !== ss.buttonRepeat && (ns = ks, vs = Is.b[ss.tapHoldTime].dropStackMs, (0, is.g)(vs))
              }
              null !== ns && (!Cs.isHeld(os) || ss.selectedSlotEmpty() ? Gs() : ks - ns >= vs && (Gs(), ts.dropItem(!0)))
            })(Cs, ks, ts), kC.update(ks, Cs, ts, ds()), SC(Cs, ts)
          },
          nC = xs.e.register({
            name: "gameplay",
            isActive: () => {
              const Cs = OC && "keyboardMouse" === ks.c.get("activeInputDevice") && !(0, qs.I)(),
                ts = (0, qs.h)() ? [bs.e] : [];
              return ((0, qs.h)() || Cs) && (0, Ts.f)(ts) && ss.hasPlayer()
            },
            onFrame: ss => {
              const Cs = performance.now(),
                ts = (0, Ds.m)(),
                ks = (0, gs.u)(ss, (0, gs.j)(ts, (0, zs.j)("pause"), (0, Us.e)().isSupported())),
                os = (0, gs.g)(ks, ts.swapSticks);
              return (0, qs.h)() ? (hC = !1, (0, Ts.f)() ? (pC = !1, sC.update(os.look, ts, ks.isHeld((0, zs.j)("use"))), XC(ks, os.move, Cs), void uC(ks, Cs)) : (pC || (pC = !0, ps.lostToPadScreen(), MC()), void AC(ks, Cs))) : (hC || (TC(), hC = !0), void XC(ks, os.move, Cs))
            },
            onDeactivate: ss => {
              (0, qs.h)() && ps.lostToPadScreen(), MC(ss)
            },
            onPeekFrame: Cs => {
              (0, qs.h)() && (0, Ts.f)(bs.l) && ss.hasPlayer() ? XC(Cs, (0, gs.g)(Cs, (0, Ds.m)().swapSticks).move, performance.now(), !0) : MC()
            }
          }),
          vC = (0, bs.i)(ss),
          lC = (() => {
            const ss = os.j.subscribe(Bs.d, (ss => {
              !ss && (0, qs.h)() && "inGame" === ks.c.get("gameState") && os.j.vx("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              os.j.unsubscribe(ss)
            }
          })();
        return () => {
          MC(), ss.uninstall(), (0, Ws.g)(!1), (0, Zs.d)(!1), os.j.unsubscribe(Ss), os.j.unsubscribe(oC), nC(), vC(), lC(), sC.uninstall()
        }
      }
  },
  44119: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => fs,
      i: () => Ts,
      l: () => qs
    });
    var ks = ts(1528),
      os = ts(5568),
      Es = ts(10982),
      Ps = ts(40011),
      Os = ts(2062),
      zs = ts(1421),
      hs = ts(10378),
      ps = ts(10897),
      xs = ts(11001);
    const Ds = {
        emoteWheel: Es.h,
        quickChatWheel: ps.e,
        actionWheel: xs.o
      },
      qs = Object.keys(Ds),
      fs = "dead",
      Hs = ss => (0, ks.l)().includes(ss),
      Ts = ss => {
        const Cs = [(0, hs.i)(fs, (() => ss.hasPlayer() && ss.isPlayerDead())), (0, hs.i)("sleeping", (() => Hs(Ps.g))), (0, hs.i)("turnstile", (() => Hs(zs.k))), (0, hs.i)("videoAd", Os.e), (0, hs.i)("replay", (() => (0, os.g)() || ss.isReplayMode())), (0, hs.i)("freeCamera", (() => ss.isFreeCameraOn())), ...Object.entries(Ds).map((ss => {
          let [Cs, ts] = ss;
          return (0, hs.i)(Cs, ts)
        }))];
        return () => {
          for (const ss of Cs) ss()
        }
      }
  },
  44112: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      f: () => zs,
      g: () => Os,
      j: () => ps,
      l: () => Ps,
      p: () => Es,
      t: () => hs,
      u: () => xs
    });
    var ks = ts(10330);
    class os {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ss, Cs, ts) {
        const os = (0, ks.f)(ss, Cs.lookDeadzone);
        if (Math.hypot(os.x, os.y) < .9 || Math.abs(os.x) < Math.abs(os.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = ts);
        const Es = (Ps = Cs.lookSensitivityX, Math.min(1, 100 / Ps));
        var Ps;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (ts - this.fullTiltSinceMs - 250 * Es) / (200 * Es)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Es = (ss, Cs, ts, os, Es) => {
        let Ps = 1;
        return "boost" === ts.lookCurve ? Ps = ss.update(Cs, ts, Es) : ss.reset(),
          function(ss, Cs) {
            let {
              yawBoost: ts = 1,
              aiming: os = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Es = (0, ks.e)((0, ks.f)(ss, Cs.lookDeadzone), Cs.lookCurve),
              Ps = 220 * Math.PI / 180,
              Os = os ? Cs.aimLookSensitivity / 100 : 1,
              zs = Cs.lookSensitivityX / 100 * Os,
              hs = Cs.lookSensitivityY / 100 * Os;
            return {
              yawRadPerSec: Es.x * Ps * zs * ts * (Cs.invertLookX ? -1 : 1),
              pitchRadPerSec: Es.y * Ps * .7 * hs * (Cs.invertLookY ? -1 : 1)
            }
          }(Cs, ts, {
            yawBoost: Ps,
            aiming: os
          })
      },
      Ps = (ss, Cs) => {
        const ts = Math.max(0, Math.min(250, Cs)) / 1e3;
        return {
          gJ: ss.yawRadPerSec * ts,
          WJ: ss.pitchRadPerSec * ts
        }
      },
      Os = (ss, Cs) => Cs ? {
        move: ss.rightStick,
        look: ss.leftStick
      } : {
        move: ss.leftStick,
        look: ss.rightStick
      },
      zs = (ss, Cs) => {
        const ts = (0, ks.f)(ss, Cs),
          os = Math.min(1, Math.hypot(ts.x, ts.y));
        return {
          magnitude: os,
          speed: Math.min(1, os / .8),
          headingOffset: 0 === os ? 0 : Math.atan2(ts.x, -ts.y),
          x: ts.x,
          y: ts.y
        }
      },
      hs = (ss, Cs) => {
        let {
          sprintPressed: ts,
          magnitude: ks,
          autoSprint: os,
          nowMs: Es
        } = Cs;
        const Ps = ts ? Es : ss.latchedAtMs,
          Os = (ss => {
            let {
              running: Cs,
              magnitude: ts,
              sprintPressed: ks,
              autoSprint: os
            } = ss;
            return !(ts < .5) && (!!ks || !!(os && ts >= .9) || Cs)
          })({
            running: ss.running,
            magnitude: ks,
            sprintPressed: Es - Ps <= 1e3,
            autoSprint: os
          });
        return {
          running: Os,
          latchedAtMs: Os ? -1 / 0 : Ps
        }
      },
      ps = (ss, Cs, ts) => ts && ss.gyroAiming && "button" === ss.gyroActivation && ss.gyroButton !== Cs ? ss.gyroButton : null,
      xs = (ss, Cs) => Cs ? {
        ...ss,
        isHeld: ts => ts !== Cs && ss.isHeld(ts),
        wasPressed: ts => ts !== Cs && ss.wasPressed(ts),
        wasReleased: ts => ts !== Cs && ss.wasReleased(ts),
        value: ts => ts === Cs ? 0 : ss.value(ts)
      } : ss
  },
  44130: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      h: () => ks
    });
    const ks = ss => {
      let {
        mode: Cs,
        sneakHeld: ts,
        sneakPressed: ks,
        sneakTogglePressed: os,
        descending: Es,
        canCrouch: Ps,
        toggled: Os
      } = ss;
      return Ps ? Es ? {
        crouchHeld: ts,
        toggled: !1
      } : "hold" === Cs ? {
        crouchHeld: ts,
        toggled: os ? !Os : Os
      } : {
        crouchHeld: !1,
        toggled: ks || os ? !Os : Os
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class os {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ss, Cs) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Cs, this.graceEndsMs = Cs + 500);
        const ts = Cs < this.graceEndsMs;
        return ts && (ss.sneakPressed || ss.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Cs + 300))), ss.sneakHeld ? ts && ss.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ss.sneakHeld && !this.ignoringHeld,
          sneakPressed: ss.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ss.sneakTogglePressed && !ts
        }
      }
    }
  },
  44103: (ss, Cs, ts) => {
    ts(11046)
  },
  44109: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Xs
    });
    var ks = ts(14),
      os = ts(10982),
      Es = ts(10988),
      Ps = ts(10342),
      Os = ts(10368),
      zs = ts(10353),
      hs = ts(44112),
      ps = ts(44119),
      xs = ts(10378),
      Ds = ts(10330),
      qs = ts(10897),
      fs = ts(11001);
    const Hs = [{
        isOpen: os.k,
        openButton: () => (0, Ps.j)("emoteWheel"),
        aim: ss => {
          ks.j.vx("emoteWheelPadAim", ss)
        },
        commit: ss => {
          ks.j.vx("requestEmoteWheelPadCommit", ss)
        },
        close: () => {
          ks.j.vx("requestEmoteWheelClose")
        }
      }, {
        isOpen: qs.e,
        openButton: () => (0, Ps.j)("chat"),
        aim: ss => {
          ks.j.vx(qs.g, ss)
        },
        commit: ss => {
          ks.j.vx(qs.m, ss)
        },
        close: () => {
          ks.j.vx(qs.j)
        },
        keptOpenBy: [ps.e]
      }, {
        isOpen: fs.o,
        openButton: () => (0, Ps.j)("actionButton"),
        aim: ss => {
          ks.j.vx(fs.e, ss)
        },
        commit: ss => {
          ks.j.vx(fs.j, ss)
        },
        close: () => {
          ks.j.vx(fs.h)
        }
      }],
      Ts = () => {
        var ss;
        return null !== (ss = Hs.find((ss => ss.isOpen()))) && void 0 !== ss ? ss : null
      },
      Ms = ss => (0, Ps.R)(ss.openButton()),
      ws = (ss, Cs) => !(0, Ds.C)(ss.frame.values, Cs),
      Xs = () => {
        let ss = null,
          Cs = !1,
          ts = !1;
        return Os.e.register({
          name: "wheel",
          isActive: () => null !== Ts(),
          peek: () => {
            const ss = Ts();
            return ss && Ms(ss) ? null : {
              over: "gameplay",
              stick: (0, zs.m)().swapSticks ? "right" : "left"
            }
          },
          onFrame: ks => {
            var os;
            const Ds = Ts();
            if (!Ds) return;
            if (null !== (0, xs.b)([...ps.l, ...null !== (os = Ds.keptOpenBy) && void 0 !== os ? os : []])) return void Ds.close();
            const qs = Ds.openButton(),
              fs = (0, hs.g)(ks.frame, (0, zs.m)().swapSticks),
              Hs = Ms(Ds) ? fs.move : fs.look;
            ss !== Ds ? (ss = Ds, Cs = !ws(ks, qs) || Math.hypot(Hs.x, Hs.y) >= Es.z, ts = !1) : ts && (ts = !1, ws(ks, qs) && (Cs = !1)), Ds.aim(Hs);
            const Xs = (0, Ps.j)("menuConfirm"),
              As = (0, Ps.j)("menuBack");
            return ks.wasPressed(As) ? (Os.e.consumeButton(As), void Ds.close()) : ks.wasPressed(Xs) || ks.wasPressed(qs) ? (Os.e.consumeButton(Xs), Os.e.consumeButton(qs), void Ds.commit(!1)) : void(Cs && ws(ks, qs) && (Cs = !1, Ds.commit(!0)))
          },
          onDeactivate: () => {
            ts = null !== ss && Ts() === ss, ts || (ss = null, Cs = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);