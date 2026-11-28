export const id = 257;
export const ids = [257];
export const modules = {
  38382: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => lt,
      h: () => zt
    });
    var dt = bt(2977),
      qt = bt(1539),
      Kt = bt(44),
      Wt = bt(7407),
      Dt = bt(2959),
      Qt = bt(1328),
      Ct = bt(2063),
      Jt = bt(2037),
      Vt = bt(1545),
      pt = bt(1204),
      It = bt(38391),
      Tt = bt(1116),
      nt = bt.n(Tt),
      ot = bt(1390),
      rt = bt(1434),
      it = bt(1308),
      Rt = bt(1317);
    const zt = "SleepingOverlay";

    function lt() {
      const {
        t: tt
      } = (0, pt.J)(), [jt, bt] = (0, Kt.useState)(!1), [Tt, lt] = (0, Kt.useState)(null), [Yt, Nt] = (0, Kt.useState)(1), [vt, Ot] = (0, Kt.useState)(!1), [St, Mt] = (0, Kt.useState)(!1), Ht = (0, Kt.useRef)(0), ct = (0, Kt.useRef)(!1), st = (0, Kt.useRef)(!1), mt = (0, Kt.useRef)(), et = (0, Kt.useRef)(null);

      function Ut() {
        const tt = null !== Tt && void 0 !== Tt ? Tt : "Rested Speed";
        Ct.gameBridge.send("wakeUp", St ? tt : null), et.current = null, bt(!1), lt(null), Nt(1), Ot(!1), Mt(!1)
      }

      function Gt() {
        return !vt && (Ut(), !0)
      }
      return (0, qt.g)("PlayerPhysicsTypeUpdate", (tt => {
        tt !== et.current && (et.current = tt, tt === Wt.t.SLEEPING ? (st.current || (Ht.current = Ct.gameBridge.lookup("cameraZoom", null), st.current = !0), ct.current = !0, Ct.gameBridge.send("setCameraZoom", 3), bt(!0), Nt(function() {
          for (const tt of Ct.gameBridge.lookup("blocksStandingOn", null)) {
            if (It.b.leafBeds.includes(tt)) return console.log(`Found leaf bed: ${tt}`), 1;
            if (It.b.woolBeds.includes(tt)) return console.log(`Found woold bed: ${tt}`), 2;
            if (It.b.strongBeds.includes(tt)) return console.log(`Found strong bed ${tt}`), 3
          }
          return 1
        }())) : (st.current = !1, bt(!1), lt(null), Nt(1)))
      })), (0, Kt.useEffect)((() => () => {
        (0, Qt.s)(zt)
      }), []), (0, Kt.useEffect)((() => {
        jt ? (0, Qt.v)(zt) : ((0, Qt.s)(zt), ct.current && (Ct.gameBridge.send("setCameraZoom", Ht.current), ct.current = !1))
      }), [jt]), (0, it.m)("overlay", mt, Gt, jt), (0, Rt.jsx)(dt.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: jt,
        timeout: 300,
        nodeRef: mt,
        unmountOnExit: !0,
        children: (0, Rt.jsx)("div", {
          ref: mt,
          onClick: tt => {
            Gt() && tt.stopPropagation()
          },
          children: (0, Rt.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Rt.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Dt.g.map((jt => (0, Rt.jsxs)(Bt, {
                restedEffect: jt,
                LQ: Tt,
                setChosenRestedEffect: lt,
                children: [(0, Rt.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Rt.jsx)(Jt.b, {
                    text: [{
                      icon: jt
                    }]
                  }), Dt.e[jt].shortName]
                }), (0, Rt.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: tt(Dt.e[jt].description, {
                    time: Dt.e[jt].effectLevelDurations[Yt] / 6e4
                  })
                })]
              }, jt)))
            }), (0, Rt.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Rt.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Rt.jsxs)(Vt.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: tt => {
                  St ? Ut() : (Ot(!0), (0, ot.X)((() => {
                    Ot(!1), Mt(!0)
                  }), !0)), tt.stopPropagation()
                },
                loading: vt,
                children: [!St && (0, Rt.jsxs)(Rt.Fragment, {
                  children: [(0, Rt.jsx)(rt.d, {
                    name: "film"
                  }), " ", tt("classicGame:watchAdToGetRestedPerk")]
                }), St && tt("classicGame:wakeUp")]
              }), (0, Rt.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Rt.jsx)("div", {
                  className: nt()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Yt
                  }),
                  children: (0, Rt.jsx)(Jt.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Rt.jsx)("div", {
                  className: nt()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Yt
                  }),
                  children: (0, Rt.jsx)(Jt.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Rt.jsx)("div", {
                  className: nt()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Yt
                  }),
                  children: (0, Rt.jsx)(Jt.b, {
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
    const Bt = (0, Kt.memo)((function(tt) {
      let {
        children: jt,
        restedEffect: bt,
        LQ: dt,
        setChosenRestedEffect: qt
      } = tt;
      return bt === dt ? (0, Rt.jsx)(Vt.q, {
        onClick: tt => {
          tt.stopPropagation()
        },
        children: jt
      }) : (0, Rt.jsx)(Vt.j, {
        onClick: tt => {
          qt(bt), tt.stopPropagation()
        },
        children: jt
      })
    }))
  },
  42408: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => At
    });
    var dt = bt(16),
      qt = bt(19),
      Kt = bt(4942),
      Wt = bt(331),
      Dt = bt(1745),
      Qt = bt(9310),
      Ct = bt(4969),
      Jt = bt(9850),
      Vt = bt(9342),
      pt = bt(9314),
      It = bt(9349),
      Tt = bt(1490),
      nt = bt(1817),
      ot = bt(9354),
      rt = bt(9805),
      it = bt(9970),
      Rt = bt(9861),
      zt = bt(9975),
      lt = bt(2063),
      Bt = bt(9304),
      Yt = bt(9892),
      Nt = bt(9883),
      vt = bt(9855);
    class Ot {
      constructor() {
        this.lostAtMs = null
      }
      update(tt, jt) {
        return tt ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= jt, jt - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class St {
      constructor(tt, jt) {
        this.press = tt, this.release = jt, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(tt, jt, bt, dt) {
        if (tt && null === this.downAtMs) return this.downAtMs = bt, this.latched = dt, void(this.token = this.press(dt));
        null !== this.downAtMs && (this.latched ? tt && this.end() : !jt && bt - this.downAtMs >= 40 && this.end())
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
    const Mt = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Ht = tt => {
        let jt = null;
        const bt = new vt.c,
          dt = () => {
            jt && (((tt, jt, bt) => {
              switch (bt.kind) {
                case "reload":
                  return void jt.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void jt.specialActionUp(bt.action);
                case "customButton":
                  return void lt.gameBridge.send("pressCustomButton", {
                    id: bt.id,
                    down: !1
                  });
                case "touchButton":
                  tt.pressTouchButton(!1)
              }
            })(tt, jt.bodies, jt.action), jt = null)
          },
          Kt = (bt, qt, Kt, Wt) => {
            dt(), jt = {
              action: qt,
              bodies: bt,
              heldBy: Kt,
              atMs: Wt
            }, ((tt, jt, bt) => {
              switch (bt.kind) {
                case "reload":
                  return jt.reloadGun(), void jt.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void jt.specialActionDown(bt.action);
                case "customButton":
                  return void lt.gameBridge.send("pressCustomButton", {
                    id: bt.id,
                    down: !0
                  });
                case "touchButton":
                  tt.pressTouchButton(!0)
              }
            })(tt, bt, qt)
          };
        return {
          update: (Wt, Dt, Ct, Jt) => {
            var pt;
            const It = (0, Yt.j)(tt.contextActionInputs()),
              Tt = null !== (pt = It[0]) && void 0 !== pt ? pt : Mt;
            (0, Nt.e)((0, Yt.c)(Tt) ? Tt : null);
            const nt = (0, Yt.b)(It);
            (0, Nt.f)(nt);
            const ot = (0, Qt.e)("actionButton");
            if (nt) {
              const tt = bt.update(Dt.wasPressed(ot), Dt.isHeld(ot), Ct, Jt);
              "tap" === tt ? Kt(Wt, Tt, [ot], Ct) : "hold" === tt && (Vt.d.consumeButton(ot), qt.k.kC(zt.j, It))
            } else bt.release(), Dt.wasPressed(ot) && Kt(Wt, Tt, [ot], Ct);
            jt && Ct - jt.atMs >= 40 && !jt.heldBy.some((tt => (0, Bt.z)(Dt.frame.values, tt))) && dt()
          },
          pressPicked: (tt, jt) => {
            Kt(tt, jt, [(0, Qt.e)("menuConfirm"), (0, Qt.e)("actionButton")], performance.now())
          },
          release: () => {
            bt.release(), dt(), (0, Nt.e)(null), (0, Nt.f)(!1)
          }
        }
      };
    var ct = bt(9300);
    var st = bt(42406),
      mt = bt(9910),
      et = bt(3398),
      Ut = bt(9333),
      Gt = bt(10004);
    var xt = bt(42397),
      ht = bt(10008),
      Zt = bt(42412),
      Pt = bt(9993),
      ut = bt(9917),
      gt = bt(9921),
      Xt = bt(9928);
    class Et {
      constructor(tt) {
        this.bodies = tt, this.gesture = new vt.c, this.zoomBodies = null
      }
      update(tt, jt, bt, dt, qt) {
        if (!qt) return this.release(), tt.wasPressed(jt);
        if (null !== this.zoomBodies) return tt.isHeld(jt) || this.endZoom(), !1;
        const Kt = this.gesture.update(tt.wasPressed(jt), tt.isHeld(jt), bt, dt);
        return "hold" === Kt && tt.isHeld(jt) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Kt
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var tt;
        null === (tt = this.zoomBodies) || void 0 === tt || tt.zoom(!1), this.zoomBodies = null
      }
    }
    var Ft = bt(9812),
      yt = bt(9870);
    const Lt = () => Ft.e[(0, pt.g)().tapHoldTime].wheelMs,
      kt = () => ((0, Jt.b)(), (0, yt.e)("controllerMenuKey")),
      ft = (tt, jt, bt) => new St((bt => {
        const dt = tt.bodies();
        return {
          bodies: dt,
          press: jt(dt, bt)
        }
      }), (tt => {
        let {
          bodies: jt,
          press: dt
        } = tt;
        bt(jt, dt)
      })),
      wt = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      At = tt => {
        const jt = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let bt = wt;
        const Jt = new Zt.e,
          lt = qt.k.subscribe("appManagerUpdated|activeInputDevice", (jt => {
            tt.deviceChanged(jt)
          }));
        let Yt = null,
          Nt = 0;
        const St = () => {
          Yt = null, (0, ut.f)(null)
        };
        let Mt = !1;
        const yt = new Ot,
          At = tt.look,
          tj = new vt.c,
          jj = new vt.c,
          bj = Ht(tt),
          dj = qt.k.subscribe(zt.m, (jt => {
            bj.pressPicked(tt.bodies(), jt)
          })),
          qj = ft(tt, ((tt, jt) => tt.primaryFireDown(!jt)), ((tt, jt) => {
            tt.primaryFireUp(jt)
          })),
          Kj = ft(tt, (tt => tt.altFireDown()), ((tt, jt) => {
            tt.altFireUp(jt)
          }));
        let Wj = !1,
          Dj = -1 / 0,
          aj = !1,
          Qj = !1;
        const Cj = (0, rt.b)(Bt.U),
          Jj = (0, rt.b)(Bt.U),
          Vj = new vt.c;
        let pj = !1;
        const Ij = new Et((() => tt.bodies())),
          Tj = () => {
            Cj.reset(), Jj.reset(), Vj.release(), Ij.release(), (0, Xt.g)(!1), At.release(), qj.cancel(), (0, gt.f)(!1), Kj.cancel(), bj.release(), tj.release(), jj.release(), St()
          },
          nj = function() {
            let dt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Tj(), aj = !1, dt || (Wj = !1, bt = wt, Object.assign(jt, {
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
        let oj = !1;
        const rj = function(dt, Kt, Wt) {
            let Dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Tt.h)()) return void(oj || (oj = !0, Wj = !1, tt.stopMoving()));
            oj = !1;
            const Ct = (0, pt.g)(),
              Vt = (0, xt.h)(Kt, Ct.moveDeadzone),
              It = (0, Qt.e)("sprint");
            bt = (0, xt.x)(bt, {
              sprintPressed: dt.wasPressed(It),
              magnitude: Vt.magnitude,
              autoSprint: Ct.autoSprint,
              nowMs: Wt
            }), jt.running = bt.running, jt.sprintHeld = dt.isHeld(It), jt.x = Vt.x, jt.y = Vt.y, jt.magnitude = Vt.speed, jt.headingOffset = Vt.headingOffset, Vt.magnitude > 0 && (!Wj || Wt - Dj >= 1e3) && (Dj = Wt, qt.k.kC("stickMoved")), Wj = Vt.magnitude > 0;
            const nt = (0, Qt.e)("jump");
            if (jt.jumpHeld = dt.isHeld(nt), jt.jumpPressed = dt.wasPressed(nt), jt.jumpPressed && tt.bodies().jumpDown(), Dt) return void tt.move(jt, null);
            const ot = (0, Qt.e)("sneak"),
              rt = Jt.filter({
                sneakHeld: dt.isHeld(ot),
                sneakPressed: dt.wasPressed(ot),
                sneakTogglePressed: Ij.update(dt, (0, Qt.e)("sneakToggle"), Wt, Lt(), tt.zoomAllowed())
              }, Wt);
            tt.move(jt, {
              ...rt,
              mode: Ct.sneakMode
            })
          },
          ij = (tt, jt) => {
            const bt = (0, Qt.e)("chat");
            if ("off" === (0, pt.g)().quickChat) return void(tt.wasPressed(bt) && (Vt.d.consumeButton(bt), qt.k.kC(mt.d)));
            const dt = tj.update(tt.wasPressed(bt), tt.isHeld(bt), jt, Lt());
            "tap" === dt || "hold" === dt && null === (0, nt.d)() ? qt.k.kC(mt.d) : "hold" === dt && (Vt.d.consumeButton(bt), qt.k.kC(Rt.p))
          },
          Rj = (jt, bt) => {
            ((tt, jt) => {
              const bt = (0, it.c)(),
                dt = (0, Qt.e)("emoteWheel");
              if ("wheel" === (0, pt.g)().emoteButton) return tt.wasPressed(dt) && (Vt.d.consumeButton(dt), qt.k.kC("requestEmoteWheelPadOpen", !0)), (0, it.c)() !== bt;
              const Kt = jj.update(tt.wasPressed(dt), tt.isHeld(dt), jt, Lt());
              return "tap" === Kt ? qt.k.kC("requestEmoteRepeatLast") : "hold" === Kt && (Vt.d.consumeButton(dt), qt.k.kC("requestEmoteWheelPadOpen", !1)), (0, it.c)() !== bt
            })(jt, bt) || ij(jt, bt), jt.wasPressed((0, Qt.e)("inventory")) && (Vt.d.consumeButton((0, Qt.e)("inventory")), (0, Dt.B)(kt(), "inventory", tt.hasFullInventory())), jt.wasPressed((0, Qt.e)("pause")) && (Vt.d.consumeButton((0, Qt.e)("pause")), (0, Ct.d)() === Wt.t.SOCIAL ? (0, Dt.z)(kt(), Wt.t.SOCIAL) : (0, Dt.k)(kt())), jt.wasPressed((0, Qt.e)("leaderboard")) && !(0, Kt.f)() && (Vt.d.consumeButton((0, Qt.e)("leaderboard")), ((tt, jt) => {
              if ("shop" === (0, Ut.d)()) return qt.k.kC(Gt.j), void(0, Dt.z)(tt, Wt.t.SHOP, !0);
              (0, Dt.E)(tt, jt, (0, et.q)())
            })(kt(), tt.hasLobbyTab()))
          },
          zj = (jt, bt) => {
            const dt = tt.bodies();
            ((jt, bt) => {
              const dt = (0, Qt.e)("attack"),
                qt = jt.wasPressed(dt);
              qt && !qj.isLatched() && (Mt = tt.targetsBlock()), qj.update(qt, jt.isHeld(dt), bt, "toggle" === (0, pt.g)().attackMode), qj.isLatched() && Mt ? yt.update(tt.targetsBlock(), bt) && qj.unlatch() : yt.reset(), (0, gt.f)(qj.isLatched())
            })(jt, bt), Kj.update(jt.wasPressed((0, Qt.e)("use")), jt.isHeld((0, Qt.e)("use")), bt, !1), Cj.update(jt.isHeld((0, Qt.e)("hotbarPrevious")), bt) && tt.scrollHotbar(-1), Jj.update(jt.isHeld((0, Qt.e)("hotbarNext")), bt) && tt.scrollHotbar(1), ((jt, bt, dt) => {
              const qt = (0, Qt.e)("perspective"),
                Kt = (0, Qt.e)("pickBlock"),
                Wt = tt.pickBlockAllowed();
              (0, Xt.g)(Wt && !pj && tt.targetsBlock());
              const Dt = () => {
                bt.pickBlock() && (pj = !0, (0, Xt.g)(!1))
              };
              if (!Wt || Kt !== qt) return Vj.release(), jt.wasPressed(qt) && bt.swapCameraZoom(), void(Wt && jt.wasPressed(Kt) && Dt());
              const Ct = Vj.update(jt.wasPressed(Kt), jt.isHeld(Kt), dt, Lt());
              "tap" === Ct ? Dt() : "hold" === Ct && bt.swapCameraZoom()
            })(jt, dt, bt), ((jt, bt, dt) => {
              const qt = (0, Qt.e)("drop");
              if (jt.wasPressed(qt)) {
                bt.dropItem(!1);
                const tt = (0, pt.g)();
                "off" !== tt.buttonRepeat && (Yt = dt, Nt = Ft.e[tt.tapHoldTime].dropStackMs, (0, ut.f)(Nt))
              }
              null !== Yt && (!jt.isHeld(qt) || tt.selectedSlotEmpty() ? St() : dt - Yt >= Nt && (St(), bt.dropItem(!0)))
            })(jt, dt, bt), bj.update(dt, jt, bt, Lt()), Rj(jt, bt)
          },
          lj = Vt.d.register({
            name: "gameplay",
            isActive: () => {
              const jt = Wj && "keyboardMouse" === dt.e.get("activeInputDevice") && !(0, It.B)(),
                bt = (0, It.g)() ? [st.d] : [];
              return ((0, It.g)() || jt) && (0, ot.h)(bt) && tt.hasPlayer()
            },
            onFrame: tt => {
              const jt = performance.now(),
                bt = (0, pt.g)(),
                dt = (0, xt.y)(tt, (0, xt.l)(bt, (0, Qt.e)("pause"), (0, ht.d)().isSupported())),
                qt = (0, xt.j)(dt, bt.swapSticks);
              return (0, It.g)() ? (aj = !1, (0, ot.h)() ? (Qj = !1, At.update(qt.look, bt, dt.isHeld((0, Qt.e)("use"))), rj(dt, qt.move, jt), void zj(dt, jt)) : (Qj || (Qj = !0, Jt.lostToPadScreen(), nj()), void ij(dt, jt))) : (aj || (Tj(), aj = !0), void rj(dt, qt.move, jt))
            },
            onDeactivate: tt => {
              (0, It.g)() && Jt.lostToPadScreen(), nj(tt)
            },
            onPeekFrame: jt => {
              (0, It.g)() && (0, ot.h)(st.i) && tt.hasPlayer() ? rj(jt, (0, xt.j)(jt, (0, pt.g)().swapSticks).move, performance.now(), !0) : nj()
            }
          }),
          Bj = (0, st.e)(tt),
          Yj = (() => {
            const tt = qt.k.subscribe(ct.e, (tt => {
              !tt && (0, It.g)() && "inGame" === dt.e.get("gameState") && qt.k.kC("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              qt.k.unsubscribe(tt)
            }
          })();
        return () => {
          nj(), tt.uninstall(), (0, Pt.e)(!1), (0, Xt.g)(!1), qt.k.unsubscribe(lt), qt.k.unsubscribe(dj), lj(), Bj(), Yj(), At.uninstall()
        }
      }
  },
  42406: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Tt,
      e: () => ot,
      i: () => It
    });
    var dt = bt(1328),
      qt = bt(4942),
      Kt = bt(9949),
      Wt = bt(38382),
      Dt = bt(1857),
      Qt = bt(1197),
      Ct = bt(9354),
      Jt = bt(9861),
      Vt = bt(9975);
    const pt = {
        emoteWheel: Kt.i,
        quickChatWheel: Jt.e,
        actionWheel: Vt.q
      },
      It = Object.keys(pt),
      Tt = "dead",
      nt = tt => (0, dt.r)().includes(tt),
      ot = tt => {
        const jt = [(0, Ct.m)(Tt, (() => tt.hasPlayer() && tt.isPlayerDead())), (0, Ct.m)("sleeping", (() => nt(Wt.h))), (0, Ct.m)("turnstile", (() => nt(Qt.g))), (0, Ct.m)("videoAd", Dt.d), (0, Ct.m)("replay", (() => (0, qt.f)() || tt.isReplayMode())), (0, Ct.m)("freeCamera", (() => tt.isFreeCameraOn())), ...Object.entries(pt).map((tt => {
          let [jt, bt] = tt;
          return (0, Ct.m)(jt, bt)
        }))];
        return () => {
          for (const tt of jt) tt()
        }
      }
  },
  42397: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      h: () => Qt,
      j: () => Dt,
      l: () => Jt,
      p: () => Wt,
      t: () => Kt,
      x: () => Ct,
      y: () => Vt
    });
    var dt = bt(9304);
    class qt {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(tt, jt, bt) {
        const qt = (0, dt.f)(tt, jt.lookDeadzone);
        if (Math.hypot(qt.x, qt.y) < .9 || Math.abs(qt.x) < Math.abs(qt.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = bt);
        const Kt = (Wt = jt.lookSensitivityX, Math.min(1, 100 / Wt));
        var Wt;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (bt - this.fullTiltSinceMs - 250 * Kt) / (200 * Kt)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Kt = (tt, jt, bt, qt, Kt) => {
        let Wt = 1;
        return "boost" === bt.lookCurve ? Wt = tt.update(jt, bt, Kt) : tt.reset(),
          function(tt, jt) {
            let {
              yawBoost: bt = 1,
              aiming: qt = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Kt = (0, dt.e)((0, dt.f)(tt, jt.lookDeadzone), jt.lookCurve),
              Wt = 220 * Math.PI / 180,
              Dt = qt ? jt.aimLookSensitivity / 100 : 1,
              Qt = jt.lookSensitivityX / 100 * Dt,
              Ct = jt.lookSensitivityY / 100 * Dt;
            return {
              yawRadPerSec: Kt.x * Wt * Qt * bt * (jt.invertLookX ? -1 : 1),
              pitchRadPerSec: Kt.y * Wt * .7 * Ct * (jt.invertLookY ? -1 : 1)
            }
          }(jt, bt, {
            yawBoost: Wt,
            aiming: qt
          })
      },
      Wt = (tt, jt) => {
        const bt = Math.max(0, Math.min(250, jt)) / 1e3;
        return {
          QG: tt.yawRadPerSec * bt,
          JG: tt.pitchRadPerSec * bt
        }
      },
      Dt = (tt, jt) => jt ? {
        move: tt.rightStick,
        look: tt.leftStick
      } : {
        move: tt.leftStick,
        look: tt.rightStick
      },
      Qt = (tt, jt) => {
        const bt = (0, dt.f)(tt, jt),
          qt = Math.min(1, Math.hypot(bt.x, bt.y));
        return {
          magnitude: qt,
          speed: Math.min(1, qt / .8),
          headingOffset: 0 === qt ? 0 : Math.atan2(bt.x, -bt.y),
          x: bt.x,
          y: bt.y
        }
      },
      Ct = (tt, jt) => {
        let {
          sprintPressed: bt,
          magnitude: dt,
          autoSprint: qt,
          nowMs: Kt
        } = jt;
        const Wt = bt ? Kt : tt.latchedAtMs,
          Dt = (tt => {
            let {
              running: jt,
              magnitude: bt,
              sprintPressed: dt,
              autoSprint: qt
            } = tt;
            return !(bt < .5) && (!!dt || !!(qt && bt >= .9) || jt)
          })({
            running: tt.running,
            magnitude: dt,
            sprintPressed: Kt - Wt <= 1e3,
            autoSprint: qt
          });
        return {
          running: Dt,
          latchedAtMs: Dt ? -1 / 0 : Wt
        }
      },
      Jt = (tt, jt, bt) => bt && tt.gyroAiming && "button" === tt.gyroActivation && tt.gyroButton !== jt ? tt.gyroButton : null,
      Vt = (tt, jt) => jt ? {
        ...tt,
        isHeld: bt => bt !== jt && tt.isHeld(bt),
        wasPressed: bt => bt !== jt && tt.wasPressed(bt),
        wasReleased: bt => bt !== jt && tt.wasReleased(bt),
        value: bt => bt === jt ? 0 : tt.value(bt)
      } : tt
  },
  42412: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      i: () => dt
    });
    const dt = tt => {
      let {
        mode: jt,
        sneakHeld: bt,
        sneakPressed: dt,
        sneakTogglePressed: qt,
        descending: Kt,
        canCrouch: Wt,
        toggled: Dt
      } = tt;
      return Wt ? Kt ? {
        crouchHeld: bt,
        toggled: !1
      } : "hold" === jt ? {
        crouchHeld: bt,
        toggled: qt ? !Dt : Dt
      } : {
        crouchHeld: !1,
        toggled: dt || qt ? !Dt : Dt
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class qt {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(tt, jt) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = jt, this.graceEndsMs = jt + 500);
        const bt = jt < this.graceEndsMs;
        return bt && (tt.sneakPressed || tt.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, jt + 300))), tt.sneakHeld ? bt && tt.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: tt.sneakHeld && !this.ignoringHeld,
          sneakPressed: tt.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: tt.sneakTogglePressed && !bt
        }
      }
    }
  },
  42392: (tt, jt, bt) => {
    bt(10008)
  },
  42394: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Rt
    });
    var dt = bt(19),
      qt = bt(9949),
      Kt = bt(9962),
      Wt = bt(9310),
      Dt = bt(9342),
      Qt = bt(9314),
      Ct = bt(42397),
      Jt = bt(42406),
      Vt = bt(9354),
      pt = bt(9304),
      It = bt(9861),
      Tt = bt(9975);
    const nt = [{
        isOpen: qt.l,
        openButton: () => (0, Wt.e)("emoteWheel"),
        aim: tt => {
          dt.k.kC("emoteWheelPadAim", tt)
        },
        commit: tt => {
          dt.k.kC("requestEmoteWheelPadCommit", tt)
        },
        close: () => {
          dt.k.kC("requestEmoteWheelClose")
        }
      }, {
        isOpen: It.e,
        openButton: () => (0, Wt.e)("chat"),
        aim: tt => {
          dt.k.kC(It.h, tt)
        },
        commit: tt => {
          dt.k.kC(It.n, tt)
        },
        close: () => {
          dt.k.kC(It.l)
        },
        keptOpenBy: [Jt.d]
      }, {
        isOpen: Tt.q,
        openButton: () => (0, Wt.e)("actionButton"),
        aim: tt => {
          dt.k.kC(Tt.d, tt)
        },
        commit: tt => {
          dt.k.kC(Tt.h, tt)
        },
        close: () => {
          dt.k.kC(Tt.f)
        }
      }],
      ot = () => {
        var tt;
        return null !== (tt = nt.find((tt => tt.isOpen()))) && void 0 !== tt ? tt : null
      },
      rt = tt => (0, Wt.E)(tt.openButton()),
      it = (tt, jt) => !(0, pt.z)(tt.frame.values, jt),
      Rt = () => {
        let tt = null,
          jt = !1,
          bt = !1;
        return Dt.d.register({
          name: "wheel",
          isActive: () => null !== ot(),
          peek: () => {
            const tt = ot();
            return tt && rt(tt) ? null : {
              over: "gameplay",
              stick: (0, Qt.g)().swapSticks ? "right" : "left"
            }
          },
          onFrame: dt => {
            var qt;
            const pt = ot();
            if (!pt) return;
            if (null !== (0, Vt.d)([...Jt.i, ...null !== (qt = pt.keptOpenBy) && void 0 !== qt ? qt : []])) return void pt.close();
            const It = pt.openButton(),
              Tt = (0, Ct.j)(dt.frame, (0, Qt.g)().swapSticks),
              nt = rt(pt) ? Tt.move : Tt.look;
            tt !== pt ? (tt = pt, jt = !it(dt, It) || Math.hypot(nt.x, nt.y) >= Kt.A, bt = !1) : bt && (bt = !1, it(dt, It) && (jt = !1)), pt.aim(nt);
            const Rt = (0, Wt.e)("menuConfirm"),
              zt = (0, Wt.e)("menuBack");
            return dt.wasPressed(zt) ? (Dt.d.consumeButton(zt), void pt.close()) : dt.wasPressed(Rt) || dt.wasPressed(It) ? (Dt.d.consumeButton(Rt), Dt.d.consumeButton(It), void pt.commit(!1)) : void(jt && it(dt, It) && (jt = !1, pt.commit(!0)))
          },
          onDeactivate: () => {
            bt = null !== tt && ot() === tt, bt || (tt = null, jt = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);