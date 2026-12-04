export const id = 285;
export const ids = [285];
export const modules = {
  40102: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => gs,
      g: () => us
    });
    var fs = xs(3545),
      Bs = xs(1765),
      Gs = xs(66),
      Ys = xs(8215),
      Xs = xs(3413),
      rs = xs(1530),
      Es = xs(2367),
      qs = xs(2307),
      Ns = xs(1774),
      Ks = xs(1418),
      ws = xs(40106),
      Ls = xs(1311),
      Vs = xs.n(Ls),
      Fs = xs(1607),
      is = xs(1676),
      Os = xs(1501),
      ps = xs(1518);
    const us = "SleepingOverlay";

    function gs() {
      const {
        t: ss
      } = (0, Ks.I)(), [ds, xs] = (0, Gs.useState)(!1), [Ls, gs] = (0, Gs.useState)(null), [Rs, Ss] = (0, Gs.useState)(1), [bs, Ws] = (0, Gs.useState)(!1), [cs, Hs] = (0, Gs.useState)(!1), vs = (0, Gs.useRef)(0), Us = (0, Gs.useRef)(!1), Ts = (0, Gs.useRef)(!1), ys = (0, Gs.useRef)(), Zs = (0, Gs.useRef)(null);

      function Cs() {
        const ss = null !== Ls && void 0 !== Ls ? Ls : "Rested Speed";
        Es.gameBridge.send("wakeUp", cs ? ss : null), Zs.current = null, xs(!1), gs(null), Ss(1), Ws(!1), Hs(!1)
      }

      function As() {
        return !bs && (Cs(), !0)
      }
      return (0, Bs.e)("PlayerPhysicsTypeUpdate", (ss => {
        ss !== Zs.current && (Zs.current = ss, ss === Ys.p.SLEEPING ? (Ts.current || (vs.current = Es.gameBridge.lookup("cameraZoom", null), Ts.current = !0), Us.current = !0, Es.gameBridge.send("setCameraZoom", 3), xs(!0), Ss(function() {
          for (const ss of Es.gameBridge.lookup("blocksStandingOn", null)) {
            if (ws.b.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
            if (ws.b.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
            if (ws.b.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
          }
          return 1
        }())) : (Ts.current = !1, xs(!1), gs(null), Ss(1)))
      })), (0, Gs.useEffect)((() => () => {
        (0, rs.q)(us)
      }), []), (0, Gs.useEffect)((() => {
        ds ? (0, rs.r)(us) : ((0, rs.q)(us), Us.current && (Es.gameBridge.send("setCameraZoom", vs.current), Us.current = !1))
      }), [ds]), (0, Os.s)("overlay", ys, As, ds), (0, ps.jsx)(fs.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: ds,
        timeout: 300,
        nodeRef: ys,
        unmountOnExit: !0,
        children: (0, ps.jsx)("div", {
          ref: ys,
          onClick: ss => {
            As() && ss.stopPropagation()
          },
          children: (0, ps.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, ps.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Xs.j.map((ds => (0, ps.jsxs)(es, {
                restedEffect: ds,
                bX: Ls,
                setChosenRestedEffect: gs,
                children: [(0, ps.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, ps.jsx)(qs.e, {
                    text: [{
                      icon: ds
                    }]
                  }), Xs.g[ds].shortName]
                }), (0, ps.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ss(Xs.g[ds].description, {
                    time: Xs.g[ds].effectLevelDurations[Rs] / 6e4
                  })
                })]
              }, ds)))
            }), (0, ps.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, ps.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, ps.jsxs)(Ns.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ss => {
                  cs ? Cs() : (Ws(!0), (0, Fs.gb)((() => {
                    Ws(!1), Hs(!0)
                  }), !0)), ss.stopPropagation()
                },
                loading: bs,
                children: [!cs && (0, ps.jsxs)(ps.Fragment, {
                  children: [(0, ps.jsx)(is.e, {
                    name: "film"
                  }), " ", ss("classicGame:watchAdToGetRestedPerk")]
                }), cs && ss("classicGame:wakeUp")]
              }), (0, ps.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, ps.jsx)("div", {
                  className: Vs()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Rs
                  }),
                  children: (0, ps.jsx)(qs.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, ps.jsx)("div", {
                  className: Vs()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Rs
                  }),
                  children: (0, ps.jsx)(qs.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, ps.jsx)("div", {
                  className: Vs()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Rs
                  }),
                  children: (0, ps.jsx)(qs.e, {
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
    const es = (0, Gs.memo)((function(ss) {
      let {
        children: ds,
        restedEffect: xs,
        bX: fs,
        setChosenRestedEffect: Bs
      } = ss;
      return xs === fs ? (0, ps.jsx)(Ns.l, {
        onClick: ss => {
          ss.stopPropagation()
        },
        children: ds
      }) : (0, ps.jsx)(Ns.g, {
        onClick: ss => {
          Bs(xs), ss.stopPropagation()
        },
        children: ds
      })
    }))
  },
  44327: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => sj
    });
    var fs = xs(16),
      Bs = xs(19),
      Gs = xs(5516),
      Ys = xs(447),
      Xs = xs(1956),
      rs = xs(10209),
      Es = xs(5544),
      qs = xs(10766),
      Ns = xs(10243),
      Ks = xs(10216),
      ws = xs(10250),
      Ls = xs(1704),
      Vs = xs(2034),
      Fs = xs(10254),
      is = xs(10716),
      Os = xs(10865),
      ps = xs(10782),
      us = xs(10872),
      gs = xs(2367),
      es = xs(10197),
      Rs = xs(10797),
      Ss = xs(10795),
      bs = xs(10775);
    class Ws {
      constructor() {
        this.lostAtMs = null
      }
      update(ss, ds) {
        return ss ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= ds, ds - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class cs {
      constructor(ss, ds) {
        this.press = ss, this.release = ds, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ss, ds, xs, fs) {
        if (ss && null === this.downAtMs) return this.downAtMs = xs, this.latched = fs, void(this.token = this.press(fs));
        null !== this.downAtMs && (this.latched ? ss && this.end() : !ds && xs - this.downAtMs >= 40 && this.end())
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
      vs = ss => {
        let ds = null;
        const xs = new bs.c,
          fs = () => {
            ds && (((ss, ds, xs) => {
              switch (xs.kind) {
                case "reload":
                  return void ds.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void ds.specialActionUp(xs.action);
                case "customButton":
                  return void gs.gameBridge.send("pressCustomButton", {
                    id: xs.id,
                    down: !1
                  });
                case "touchButton":
                  ss.pressTouchButton(!1)
              }
            })(ss, ds.bodies, ds.action), ds = null)
          },
          Gs = (xs, Bs, Gs, Ys) => {
            fs(), ds = {
              action: Bs,
              bodies: xs,
              heldBy: Gs,
              atMs: Ys
            }, ((ss, ds, xs) => {
              switch (xs.kind) {
                case "reload":
                  return ds.reloadGun(), void ds.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void ds.specialActionDown(xs.action);
                case "customButton":
                  return void gs.gameBridge.send("pressCustomButton", {
                    id: xs.id,
                    down: !0
                  });
                case "touchButton":
                  ss.pressTouchButton(!0)
              }
            })(ss, xs, Bs)
          };
        return {
          update: (Ys, Xs, Es, qs) => {
            var Ks;
            const ws = (0, Rs.o)(ss.contextActionInputs()),
              Ls = null !== (Ks = ws[0]) && void 0 !== Ks ? Ks : Hs;
            (0, Ss.b)((0, Rs.i)(Ls) ? Ls : null);
            const Vs = (0, Rs.e)(ws);
            (0, Ss.e)(Vs);
            const Fs = (0, rs.h)("actionButton");
            if (Vs) {
              const ss = xs.update(Xs.wasPressed(Fs), Xs.isHeld(Fs), Es, qs);
              "tap" === ss ? Gs(Ys, Ls, [Fs], Es) : "hold" === ss && (Ns.d.consumeButton(Fs), Bs.k.EE(us.m, ws))
            } else xs.release(), Xs.wasPressed(Fs) && Gs(Ys, Ls, [Fs], Es);
            ds && Es - ds.atMs >= 40 && !ds.heldBy.some((ss => (0, es.J)(Xs.frame.values, ss))) && fs()
          },
          pressPicked: (ss, ds) => {
            Gs(ss, ds, [(0, rs.h)("menuConfirm"), (0, rs.h)("actionButton")], performance.now())
          },
          release: () => {
            xs.release(), fs(), (0, Ss.b)(null), (0, Ss.e)(!1)
          }
        }
      };
    var Us = xs(10192);
    var Ts = xs(44323),
      ys = xs(10805),
      Zs = xs(3872),
      Cs = xs(10237),
      As = xs(10897);
    var zs = xs(44319),
      as = xs(10906),
      ls = xs(44334),
      os = xs(10880),
      ms = xs(10807),
      Is = xs(10815),
      Qs = xs(10823);
    class ks {
      constructor(ss) {
        this.bodies = ss, this.gesture = new bs.c, this.zoomBodies = null
      }
      update(ss, ds, xs, fs, Bs) {
        if (!Bs) return this.release(), ss.wasPressed(ds);
        if (null !== this.zoomBodies) return ss.isHeld(ds) || this.endZoom(), !1;
        const Gs = this.gesture.update(ss.wasPressed(ds), ss.isHeld(ds), xs, fs);
        return "hold" === Gs && ss.isHeld(ds) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Gs
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ss;
        null === (ss = this.zoomBodies) || void 0 === ss || ss.zoom(!1), this.zoomBodies = null
      }
    }
    var Ps = xs(10722),
      ns = xs(10790);
    const Ms = () => Ps.c[(0, Ks.l)().tapHoldTime].wheelMs,
      ts = () => ((0, qs.d)(), (0, ns.e)("controllerMenuKey")),
      hs = (ss, ds, xs) => new cs((xs => {
        const fs = ss.bodies();
        return {
          bodies: fs,
          press: ds(fs, xs)
        }
      }), (ss => {
        let {
          bodies: ds,
          press: fs
        } = ss;
        xs(ds, fs)
      })),
      Ds = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      sj = ss => {
        const ds = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let xs = Ds;
        const qs = new ls.e,
          gs = Bs.k.subscribe("appManagerUpdated|activeInputDevice", (ds => {
            ss.deviceChanged(ds)
          }));
        let Rs = null,
          Ss = 0;
        const cs = () => {
          Rs = null, (0, ms.g)(null)
        };
        let Hs = !1;
        const ns = new Ws,
          sj = ss.look,
          jj = new bs.c,
          dj = new bs.c,
          xj = vs(ss),
          fj = Bs.k.subscribe(us.q, (ds => {
            xj.pressPicked(ss.bodies(), ds)
          })),
          Jj = hs(ss, ((ss, ds) => ss.primaryFireDown(!ds)), ((ss, ds) => {
            ss.primaryFireUp(ds)
          })),
          Bj = hs(ss, (ss => ss.altFireDown()), ((ss, ds) => {
            ss.altFireUp(ds)
          }));
        let Gj = !1,
          Yj = -1 / 0,
          Xj = !1,
          rj = !1;
        const Ej = (0, is.d)(es._),
          qj = (0, is.d)(es._),
          Nj = new bs.c;
        let Kj = !1;
        const wj = new ks((() => ss.bodies())),
          Lj = () => {
            Ej.reset(), qj.reset(), Nj.release(), wj.release(), (0, Qs.h)(!1), sj.release(), Jj.cancel(), (0, Is.h)(!1), Bj.cancel(), xj.release(), jj.release(), dj.release(), cs()
          },
          Vj = function() {
            let fs = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Lj(), Xj = !1, fs || (Gj = !1, xs = Ds, Object.assign(ds, {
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
        let Fj = !1;
        const ij = function(fs, Gs, Ys) {
            let Xs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Ls.i)()) return void(Fj || (Fj = !0, Gj = !1, ss.stopMoving()));
            Fj = !1;
            const Es = (0, Ks.l)(),
              Ns = (0, zs.e)(Gs, Es.moveDeadzone),
              ws = (0, rs.h)("sprint");
            xs = (0, zs.p)(xs, {
              sprintPressed: fs.wasPressed(ws),
              magnitude: Ns.magnitude,
              autoSprint: Es.autoSprint,
              nowMs: Ys
            }), ds.running = xs.running, ds.sprintHeld = fs.isHeld(ws), ds.x = Ns.x, ds.y = Ns.y, ds.magnitude = Ns.speed, ds.headingOffset = Ns.headingOffset, Ns.magnitude > 0 && (!Gj || Ys - Yj >= 1e3) && (Yj = Ys, Bs.k.EE("stickMoved")), Gj = Ns.magnitude > 0;
            const Vs = (0, rs.h)("jump");
            if (ds.jumpHeld = fs.isHeld(Vs), ds.jumpPressed = fs.wasPressed(Vs), ds.jumpPressed && ss.bodies().jumpDown(), Xs) return void ss.move(ds, null);
            const Fs = (0, rs.h)("sneak"),
              is = qs.filter({
                sneakHeld: fs.isHeld(Fs),
                sneakPressed: fs.wasPressed(Fs),
                sneakTogglePressed: wj.update(fs, (0, rs.h)("sneakToggle"), Ys, Ms(), ss.zoomAllowed())
              }, Ys);
            ss.move(ds, {
              ...is,
              mode: Es.sneakMode
            })
          },
          Oj = (ss, ds) => {
            const xs = (0, rs.h)("chat");
            if ("off" === (0, Ks.l)().quickChat) return void(ss.wasPressed(xs) && (Ns.d.consumeButton(xs), Bs.k.EE(ys.e)));
            const fs = jj.update(ss.wasPressed(xs), ss.isHeld(xs), ds, Ms());
            "tap" === fs || "hold" === fs && null === (0, Vs.e)() ? Bs.k.EE(ys.e) : "hold" === fs && (Ns.d.consumeButton(xs), Bs.k.EE(ps.l))
          },
          pj = (ds, xs) => {
            ((ss, ds) => {
              const xs = (0, Os.b)(),
                fs = (0, rs.h)("emoteWheel");
              if ("wheel" === (0, Ks.l)().emoteButton) return ss.wasPressed(fs) && (Ns.d.consumeButton(fs), Bs.k.EE("requestEmoteWheelPadOpen", !0)), (0, Os.b)() !== xs;
              const Gs = dj.update(ss.wasPressed(fs), ss.isHeld(fs), ds, Ms());
              return "tap" === Gs ? Bs.k.EE("requestEmoteRepeatLast") : "hold" === Gs && (Ns.d.consumeButton(fs), Bs.k.EE("requestEmoteWheelPadOpen", !1)), (0, Os.b)() !== xs
            })(ds, xs) || Oj(ds, xs), ds.wasPressed((0, rs.h)("inventory")) && (Ns.d.consumeButton((0, rs.h)("inventory")), (0, Xs.U)(ts(), "inventory", ss.hasFullInventory())), ds.wasPressed((0, rs.h)("pause")) && (Ns.d.consumeButton((0, rs.h)("pause")), (0, Es.b)() === Ys.u.SOCIAL ? (0, Xs.T)(ts(), Ys.u.SOCIAL) : (0, Xs.j)(ts())), ds.wasPressed((0, rs.h)("leaderboard")) && !(0, Gs.f)() && (Ns.d.consumeButton((0, rs.h)("leaderboard")), ((ss, ds) => {
              if ("shop" === (0, Cs.d)()) return Bs.k.EE(As.k), void(0, Xs.T)(ss, Ys.u.SHOP, !0);
              (0, Xs.W)(ss, ds, (0, Zs.t)())
            })(ts(), ss.hasLobbyTab()))
          },
          uj = (ds, xs) => {
            const fs = ss.bodies();
            ((ds, xs) => {
              const fs = (0, rs.h)("attack"),
                Bs = ds.wasPressed(fs);
              Bs && !Jj.isLatched() && (Hs = ss.targetsBlock()), Jj.update(Bs, ds.isHeld(fs), xs, "toggle" === (0, Ks.l)().attackMode), Jj.isLatched() && Hs ? ns.update(ss.targetsBlock(), xs) && Jj.unlatch() : ns.reset(), (0, Is.h)(Jj.isLatched())
            })(ds, xs), Bj.update(ds.wasPressed((0, rs.h)("use")), ds.isHeld((0, rs.h)("use")), xs, !1), Ej.update(ds.isHeld((0, rs.h)("hotbarPrevious")), xs) && ss.scrollHotbar(-1), qj.update(ds.isHeld((0, rs.h)("hotbarNext")), xs) && ss.scrollHotbar(1), ((ds, xs, fs) => {
              const Bs = (0, rs.h)("perspective"),
                Gs = (0, rs.h)("pickBlock"),
                Ys = ss.pickBlockAllowed();
              (0, Qs.h)(Ys && !Kj && ss.targetsBlock());
              const Xs = () => {
                xs.pickBlock() && (Kj = !0, (0, Qs.h)(!1))
              };
              if (!Ys || Gs !== Bs) return Nj.release(), ds.wasPressed(Bs) && xs.swapCameraZoom(), void(Ys && ds.wasPressed(Gs) && Xs());
              const Es = Nj.update(ds.wasPressed(Gs), ds.isHeld(Gs), fs, Ms());
              "tap" === Es ? Xs() : "hold" === Es && xs.swapCameraZoom()
            })(ds, fs, xs), ((ds, xs, fs) => {
              const Bs = (0, rs.h)("drop");
              if (ds.wasPressed(Bs)) {
                xs.dropItem(!1);
                const ss = (0, Ks.l)();
                "off" !== ss.buttonRepeat && (Rs = fs, Ss = Ps.c[ss.tapHoldTime].dropStackMs, (0, ms.g)(Ss))
              }
              null !== Rs && (!ds.isHeld(Bs) || ss.selectedSlotEmpty() ? cs() : fs - Rs >= Ss && (cs(), xs.dropItem(!0)))
            })(ds, fs, xs), xj.update(fs, ds, xs, Ms()), pj(ds, xs)
          },
          gj = Ns.d.register({
            name: "gameplay",
            isActive: () => {
              const ds = Gj && "keyboardMouse" === fs.c.get("activeInputDevice") && !(0, ws.F)(),
                xs = (0, ws.m)() ? [Ts.b] : [];
              return ((0, ws.m)() || ds) && (0, Fs.c)(xs) && ss.hasPlayer()
            },
            onFrame: ss => {
              const ds = performance.now(),
                xs = (0, Ks.l)(),
                fs = (0, zs.q)(ss, (0, zs.j)(xs, (0, rs.h)("pause"), (0, as.c)().isSupported())),
                Bs = (0, zs.i)(fs, xs.swapSticks);
              return (0, ws.m)() ? (Xj = !1, (0, Fs.c)() ? (rj = !1, sj.update(Bs.look, xs, fs.isHeld((0, rs.h)("use"))), ij(fs, Bs.move, ds), void uj(fs, ds)) : (rj || (rj = !0, qs.lostToPadScreen(), Vj()), void Oj(fs, ds))) : (Xj || (Lj(), Xj = !0), void ij(fs, Bs.move, ds))
            },
            onDeactivate: ss => {
              (0, ws.m)() && qs.lostToPadScreen(), Vj(ss)
            },
            onPeekFrame: ds => {
              (0, ws.m)() && (0, Fs.c)(Ts.g) && ss.hasPlayer() ? ij(ds, (0, zs.i)(ds, (0, Ks.l)().swapSticks).move, performance.now(), !0) : Vj()
            }
          }),
          ej = (0, Ts.e)(ss),
          Rj = (() => {
            const ss = Bs.k.subscribe(Us.e, (ss => {
              !ss && (0, ws.m)() && "inGame" === fs.c.get("gameState") && Bs.k.EE("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Bs.k.unsubscribe(ss)
            }
          })();
        return () => {
          Vj(), ss.uninstall(), (0, os.e)(!1), (0, Qs.h)(!1), Bs.k.unsubscribe(gs), Bs.k.unsubscribe(fj), gj(), ej(), Rj(), sj.uninstall()
        }
      }
  },
  44323: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ls,
      e: () => Fs,
      g: () => ws
    });
    var fs = xs(1530),
      Bs = xs(5516),
      Gs = xs(10854),
      Ys = xs(40102),
      Xs = xs(2078),
      rs = xs(1414),
      Es = xs(10254),
      qs = xs(10782),
      Ns = xs(10872);
    const Ks = {
        emoteWheel: Gs.g,
        quickChatWheel: qs.d,
        actionWheel: Ns.t
      },
      ws = Object.keys(Ks),
      Ls = "dead",
      Vs = ss => (0, fs.p)().includes(ss),
      Fs = ss => {
        const ds = [(0, Es.i)(Ls, (() => ss.hasPlayer() && ss.isPlayerDead())), (0, Es.i)("sleeping", (() => Vs(Ys.g))), (0, Es.i)("turnstile", (() => Vs(rs.i))), (0, Es.i)("videoAd", Xs.f), (0, Es.i)("replay", (() => (0, Bs.f)() || ss.isReplayMode())), (0, Es.i)("freeCamera", (() => ss.isFreeCameraOn())), ...Object.entries(Ks).map((ss => {
          let [ds, xs] = ss;
          return (0, Es.i)(ds, xs)
        }))];
        return () => {
          for (const ss of ds) ss()
        }
      }
  },
  44319: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => rs,
      i: () => Xs,
      j: () => qs,
      m: () => Ys,
      o: () => Gs,
      p: () => Es,
      q: () => Ns
    });
    var fs = xs(10197);
    class Bs {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ss, ds, xs) {
        const Bs = (0, fs.i)(ss, ds.lookDeadzone);
        if (Math.hypot(Bs.x, Bs.y) < .9 || Math.abs(Bs.x) < Math.abs(Bs.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = xs);
        const Gs = (Ys = ds.lookSensitivityX, Math.min(1, 100 / Ys));
        var Ys;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (xs - this.fullTiltSinceMs - 250 * Gs) / (200 * Gs)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Gs = (ss, ds, xs, Bs, Gs) => {
        let Ys = 1;
        return "boost" === xs.lookCurve ? Ys = ss.update(ds, xs, Gs) : ss.reset(),
          function(ss, ds) {
            let {
              yawBoost: xs = 1,
              aiming: Bs = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Gs = (0, fs.g)((0, fs.i)(ss, ds.lookDeadzone), ds.lookCurve),
              Ys = 220 * Math.PI / 180,
              Xs = Bs ? ds.aimLookSensitivity / 100 : 1,
              rs = ds.lookSensitivityX / 100 * Xs,
              Es = ds.lookSensitivityY / 100 * Xs;
            return {
              yawRadPerSec: Gs.x * Ys * rs * xs * (ds.invertLookX ? -1 : 1),
              pitchRadPerSec: Gs.y * Ys * .7 * Es * (ds.invertLookY ? -1 : 1)
            }
          }(ds, xs, {
            yawBoost: Ys,
            aiming: Bs
          })
      },
      Ys = (ss, ds) => {
        const xs = Math.max(0, Math.min(250, ds)) / 1e3;
        return {
          bD: ss.yawRadPerSec * xs,
          zD: ss.pitchRadPerSec * xs
        }
      },
      Xs = (ss, ds) => ds ? {
        move: ss.rightStick,
        look: ss.leftStick
      } : {
        move: ss.leftStick,
        look: ss.rightStick
      },
      rs = (ss, ds) => {
        const xs = (0, fs.i)(ss, ds),
          Bs = Math.min(1, Math.hypot(xs.x, xs.y));
        return {
          magnitude: Bs,
          speed: Math.min(1, Bs / .8),
          headingOffset: 0 === Bs ? 0 : Math.atan2(xs.x, -xs.y),
          x: xs.x,
          y: xs.y
        }
      },
      Es = (ss, ds) => {
        let {
          sprintPressed: xs,
          magnitude: fs,
          autoSprint: Bs,
          nowMs: Gs
        } = ds;
        const Ys = xs ? Gs : ss.latchedAtMs,
          Xs = (ss => {
            let {
              running: ds,
              magnitude: xs,
              sprintPressed: fs,
              autoSprint: Bs
            } = ss;
            return !(xs < .5) && (!!fs || !!(Bs && xs >= .9) || ds)
          })({
            running: ss.running,
            magnitude: fs,
            sprintPressed: Gs - Ys <= 1e3,
            autoSprint: Bs
          });
        return {
          running: Xs,
          latchedAtMs: Xs ? -1 / 0 : Ys
        }
      },
      qs = (ss, ds, xs) => xs && ss.gyroAiming && "button" === ss.gyroActivation && ss.gyroButton !== ds ? ss.gyroButton : null,
      Ns = (ss, ds) => ds ? {
        ...ss,
        isHeld: xs => xs !== ds && ss.isHeld(xs),
        wasPressed: xs => xs !== ds && ss.wasPressed(xs),
        wasReleased: xs => xs !== ds && ss.wasReleased(xs),
        value: xs => xs === ds ? 0 : ss.value(xs)
      } : ss
  },
  44334: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs,
      i: () => fs
    });
    const fs = ss => {
      let {
        mode: ds,
        sneakHeld: xs,
        sneakPressed: fs,
        sneakTogglePressed: Bs,
        descending: Gs,
        canCrouch: Ys,
        toggled: Xs
      } = ss;
      return Ys ? Gs ? {
        crouchHeld: xs,
        toggled: !1
      } : "hold" === ds ? {
        crouchHeld: xs,
        toggled: Bs ? !Xs : Xs
      } : {
        crouchHeld: !1,
        toggled: fs || Bs ? !Xs : Xs
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class Bs {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ss, ds) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = ds, this.graceEndsMs = ds + 500);
        const xs = ds < this.graceEndsMs;
        return xs && (ss.sneakPressed || ss.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, ds + 300))), ss.sneakHeld ? xs && ss.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ss.sneakHeld && !this.ignoringHeld,
          sneakPressed: ss.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ss.sneakTogglePressed && !xs
        }
      }
    }
  },
  44309: (ss, ds, xs) => {
    xs(10906)
  },
  44311: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => ps
    });
    var fs = xs(19),
      Bs = xs(10854),
      Gs = xs(10862),
      Ys = xs(10209),
      Xs = xs(10243),
      rs = xs(10216),
      Es = xs(44319),
      qs = xs(44323),
      Ns = xs(10254),
      Ks = xs(10197),
      ws = xs(10782),
      Ls = xs(10872);
    const Vs = [{
        isOpen: Bs.i,
        openButton: () => (0, Ys.h)("emoteWheel"),
        aim: ss => {
          fs.k.EE("emoteWheelPadAim", ss)
        },
        commit: ss => {
          fs.k.EE("requestEmoteWheelPadCommit", ss)
        },
        close: () => {
          fs.k.EE("requestEmoteWheelClose")
        }
      }, {
        isOpen: ws.d,
        openButton: () => (0, Ys.h)("chat"),
        aim: ss => {
          fs.k.EE(ws.e, ss)
        },
        commit: ss => {
          fs.k.EE(ws.k, ss)
        },
        close: () => {
          fs.k.EE(ws.g)
        },
        keptOpenBy: [qs.b]
      }, {
        isOpen: Ls.t,
        openButton: () => (0, Ys.h)("actionButton"),
        aim: ss => {
          fs.k.EE(Ls.c, ss)
        },
        commit: ss => {
          fs.k.EE(Ls.k, ss)
        },
        close: () => {
          fs.k.EE(Ls.g)
        }
      }],
      Fs = () => {
        var ss;
        return null !== (ss = Vs.find((ss => ss.isOpen()))) && void 0 !== ss ? ss : null
      },
      is = ss => (0, Ys.M)(ss.openButton()),
      Os = (ss, ds) => !(0, Ks.J)(ss.frame.values, ds),
      ps = () => {
        let ss = null,
          ds = !1,
          xs = !1;
        return Xs.d.register({
          name: "wheel",
          isActive: () => null !== Fs(),
          peek: () => {
            const ss = Fs();
            return ss && is(ss) ? null : {
              over: "gameplay",
              stick: (0, rs.l)().swapSticks ? "right" : "left"
            }
          },
          onFrame: fs => {
            var Bs;
            const Ks = Fs();
            if (!Ks) return;
            if (null !== (0, Ns.b)([...qs.g, ...null !== (Bs = Ks.keptOpenBy) && void 0 !== Bs ? Bs : []])) return void Ks.close();
            const ws = Ks.openButton(),
              Ls = (0, Es.i)(fs.frame, (0, rs.l)().swapSticks),
              Vs = is(Ks) ? Ls.move : Ls.look;
            ss !== Ks ? (ss = Ks, ds = !Os(fs, ws) || Math.hypot(Vs.x, Vs.y) >= Gs.w, xs = !1) : xs && (xs = !1, Os(fs, ws) && (ds = !1)), Ks.aim(Vs);
            const ps = (0, Ys.h)("menuConfirm"),
              us = (0, Ys.h)("menuBack");
            return fs.wasPressed(us) ? (Xs.d.consumeButton(us), void Ks.close()) : fs.wasPressed(ps) || fs.wasPressed(ws) ? (Xs.d.consumeButton(ps), Xs.d.consumeButton(ws), void Ks.commit(!1)) : void(ds && Os(fs, ws) && (ds = !1, Ks.commit(!0)))
          },
          onDeactivate: () => {
            xs = null !== ss && Fs() === ss, xs || (ss = null, ds = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);