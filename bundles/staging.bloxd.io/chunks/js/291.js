export const id = 291;
export const ids = [291];
export const modules = {
  40455: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => sb,
      d: () => Nb
    });
    var Yb = Qb(3572),
      Vb = Qb(1804),
      Hb = Qb(73),
      Sb = Qb(8465),
      rb = Qb(3533),
      fb = Qb(1577),
      mb = Qb(2415),
      Ab = Qb(2367),
      Fb = Qb(1811),
      wb = Qb(1477),
      Xb = Qb(40458),
      Gb = Qb(1385),
      Tb = Qb.n(Gb),
      kb = Qb(1664),
      ib = Qb(1729),
      ab = Qb(1551),
      lb = Qb(1569);
    const Nb = "SleepingOverlay";

    function sb() {
      const {
        t: bb
      } = (0, wb.F)(), [Lb, Qb] = (0, Hb.useState)(!1), [Gb, sb] = (0, Hb.useState)(null), [zb, Pb] = (0, Hb.useState)(1), [gb, Jb] = (0, Hb.useState)(!1), [eb, Kb] = (0, Hb.useState)(!1), pb = (0, Hb.useRef)(0), Mb = (0, Hb.useRef)(!1), ob = (0, Hb.useRef)(!1), jb = (0, Hb.useRef)(), Ib = (0, Hb.useRef)(null);

      function Eb() {
        const bb = null !== Gb && void 0 !== Gb ? Gb : "Rested Speed";
        mb.gameBridge.send("wakeUp", eb ? bb : null), Ib.current = null, Qb(!1), sb(null), Pb(1), Jb(!1), Kb(!1)
      }

      function Ob() {
        return !gb && (Eb(), !0)
      }
      return (0, Vb.d)("PlayerPhysicsTypeUpdate", (bb => {
        bb !== Ib.current && (Ib.current = bb, bb === Sb.p.SLEEPING ? (ob.current || (pb.current = mb.gameBridge.lookup("cameraZoom", null), ob.current = !0), Mb.current = !0, mb.gameBridge.send("setCameraZoom", 3), Qb(!0), Pb(function() {
          for (const bb of mb.gameBridge.lookup("blocksStandingOn", null)) {
            if (Xb.c.leafBeds.includes(bb)) return console.log(`Found leaf bed: ${bb}`), 1;
            if (Xb.c.woolBeds.includes(bb)) return console.log(`Found woold bed: ${bb}`), 2;
            if (Xb.c.strongBeds.includes(bb)) return console.log(`Found strong bed ${bb}`), 3
          }
          return 1
        }())) : (ob.current = !1, Qb(!1), sb(null), Pb(1)))
      })), (0, Hb.useEffect)((() => () => {
        (0, fb.y)(Nb)
      }), []), (0, Hb.useEffect)((() => {
        Lb ? (0, fb.A)(Nb) : ((0, fb.y)(Nb), Mb.current && (mb.gameBridge.send("setCameraZoom", pb.current), Mb.current = !1))
      }), [Lb]), (0, ab.o)("overlay", jb, Ob, Lb), (0, lb.jsx)(Yb.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Lb,
        timeout: 300,
        nodeRef: jb,
        unmountOnExit: !0,
        children: (0, lb.jsx)("div", {
          ref: jb,
          onClick: bb => {
            Ob() && bb.stopPropagation()
          },
          children: (0, lb.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, lb.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: rb.i.map((Lb => (0, lb.jsxs)(xb, {
                restedEffect: Lb,
                aS: Gb,
                setChosenRestedEffect: sb,
                children: [(0, lb.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, lb.jsx)(Ab.d, {
                    text: [{
                      icon: Lb
                    }]
                  }), rb.e[Lb].shortName]
                }), (0, lb.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: bb(rb.e[Lb].description, {
                    time: rb.e[Lb].effectLevelDurations[zb] / 6e4
                  })
                })]
              }, Lb)))
            }), (0, lb.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, lb.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, lb.jsxs)(Fb.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: bb => {
                  eb ? Eb() : (Jb(!0), (0, kb.ab)((() => {
                    Jb(!1), Kb(!0)
                  }), !0)), bb.stopPropagation()
                },
                loading: gb,
                children: [!eb && (0, lb.jsxs)(lb.Fragment, {
                  children: [(0, lb.jsx)(ib.b, {
                    name: "film"
                  }), " ", bb("classicGame:watchAdToGetRestedPerk")]
                }), eb && bb("classicGame:wakeUp")]
              }), (0, lb.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, lb.jsx)("div", {
                  className: Tb()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === zb
                  }),
                  children: (0, lb.jsx)(Ab.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, lb.jsx)("div", {
                  className: Tb()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === zb
                  }),
                  children: (0, lb.jsx)(Ab.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, lb.jsx)("div", {
                  className: Tb()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === zb
                  }),
                  children: (0, lb.jsx)(Ab.d, {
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
    const xb = (0, Hb.memo)((function(bb) {
      let {
        children: Lb,
        restedEffect: Qb,
        aS: Yb,
        setChosenRestedEffect: Vb
      } = bb;
      return Qb === Yb ? (0, lb.jsx)(Fb.m, {
        onClick: bb => {
          bb.stopPropagation()
        },
        children: Lb
      }) : (0, lb.jsx)(Fb.f, {
        onClick: bb => {
          Vb(Qb), bb.stopPropagation()
        },
        children: Lb
      })
    }))
  },
  44754: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Rb
    });
    var Yb = Qb(23),
      Vb = Qb(30),
      Hb = Qb(5713),
      Sb = Qb(430),
      rb = Qb(2025),
      fb = Qb(10394),
      mb = Qb(5719),
      Ab = Qb(10899),
      Fb = Qb(10423),
      wb = Qb(10404),
      Xb = Qb(10427),
      Gb = Qb(1744),
      Tb = Qb(2109),
      kb = Qb(10431),
      ib = Qb(10859),
      ab = Qb(10999),
      lb = Qb(10907),
      Nb = Qb(11005),
      sb = Qb(2415),
      xb = Qb(10385),
      zb = Qb(10929),
      Pb = Qb(10927),
      gb = Qb(10901);
    class Jb {
      constructor() {
        this.lostAtMs = null
      }
      update(bb, Lb) {
        return bb ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Lb, Lb - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class eb {
      constructor(bb, Lb) {
        this.press = bb, this.release = Lb, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(bb, Lb, Qb, Yb) {
        if (bb && null === this.downAtMs) return this.downAtMs = Qb, this.latched = Yb, void(this.token = this.press(Yb));
        null !== this.downAtMs && (this.latched ? bb && this.end() : !Lb && Qb - this.downAtMs >= 40 && this.end())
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
        const bb = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(bb)
      }
    }
    const Kb = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      pb = bb => {
        let Lb = null;
        const Qb = new gb.d,
          Yb = () => {
            Lb && (((bb, Lb, Qb) => {
              switch (Qb.kind) {
                case "reload":
                  return void Lb.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Lb.specialActionUp(Qb.action);
                case "customButton":
                  return void sb.gameBridge.send("pressCustomButton", {
                    id: Qb.id,
                    down: !1
                  });
                case "touchButton":
                  bb.pressTouchButton(!1)
              }
            })(bb, Lb.bodies, Lb.action), Lb = null)
          },
          Hb = (Qb, Vb, Hb, Sb) => {
            Yb(), Lb = {
              action: Vb,
              bodies: Qb,
              heldBy: Hb,
              atMs: Sb
            }, ((bb, Lb, Qb) => {
              switch (Qb.kind) {
                case "reload":
                  return Lb.reloadGun(), void Lb.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Lb.specialActionDown(Qb.action);
                case "customButton":
                  return void sb.gameBridge.send("pressCustomButton", {
                    id: Qb.id,
                    down: !0
                  });
                case "touchButton":
                  bb.pressTouchButton(!0)
              }
            })(bb, Qb, Vb)
          };
        return {
          update: (Sb, rb, mb, Ab) => {
            var wb;
            const Xb = (0, zb.l)(bb.contextActionInputs()),
              Gb = null !== (wb = Xb[0]) && void 0 !== wb ? wb : Kb;
            (0, Pb.b)((0, zb.i)(Gb) ? Gb : null);
            const Tb = (0, zb.e)(Xb);
            (0, Pb.f)(Tb);
            const kb = (0, fb.h)("actionButton");
            if (Tb) {
              const bb = Qb.update(rb.wasPressed(kb), rb.isHeld(kb), mb, Ab);
              "tap" === bb ? Hb(Sb, Gb, [kb], mb) : "hold" === bb && (Fb.c.consumeButton(kb), Vb.i.YF(Nb.i, Xb))
            } else Qb.release(), rb.wasPressed(kb) && Hb(Sb, Gb, [kb], mb);
            Lb && mb - Lb.atMs >= 40 && !Lb.heldBy.some((bb => (0, xb.F)(rb.frame.values, bb))) && Yb()
          },
          pressPicked: (bb, Lb) => {
            Hb(bb, Lb, [(0, fb.h)("menuConfirm"), (0, fb.h)("actionButton")], performance.now())
          },
          release: () => {
            Qb.release(), Yb(), (0, Pb.b)(null), (0, Pb.f)(!1)
          }
        }
      };
    var Mb = Qb(10383);
    var ob = Qb(44751),
      jb = Qb(10935),
      Ib = Qb(3852),
      Eb = Qb(10420),
      Ob = Qb(11029);
    var Bb = Qb(44742),
      hb = Qb(11034),
      tb = Qb(44763),
      Cb = Qb(11014),
      qb = Qb(10938),
      ub = Qb(10941),
      cb = Qb(10948);
    class yb {
      constructor(bb) {
        this.bodies = bb, this.gesture = new gb.d, this.zoomBodies = null
      }
      update(bb, Lb, Qb, Yb, Vb) {
        if (!Vb) return this.release(), bb.wasPressed(Lb);
        if (null !== this.zoomBodies) return bb.isHeld(Lb) || this.endZoom(), !1;
        const Hb = this.gesture.update(bb.wasPressed(Lb), bb.isHeld(Lb), Qb, Yb);
        return "hold" === Hb && bb.isHeld(Lb) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Hb
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var bb;
        null === (bb = this.zoomBodies) || void 0 === bb || bb.zoom(!1), this.zoomBodies = null
      }
    }
    var Wb = Qb(10861),
      Db = Qb(10911);
    const Ub = () => Wb.e[(0, wb.f)().tapHoldTime].wheelMs,
      Zb = () => ((0, Ab.e)(), (0, Db.c)("controllerMenuKey")),
      nb = (bb, Lb, Qb) => new eb((Qb => {
        const Yb = bb.bodies();
        return {
          bodies: Yb,
          press: Lb(Yb, Qb)
        }
      }), (bb => {
        let {
          bodies: Lb,
          press: Yb
        } = bb;
        Qb(Lb, Yb)
      })),
      vb = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Rb = bb => {
        const Lb = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Qb = vb;
        const Ab = new tb.b,
          sb = Vb.i.subscribe("appManagerUpdated|activeInputDevice", (Lb => {
            bb.deviceChanged(Lb)
          }));
        let zb = null,
          Pb = 0;
        const eb = () => {
          zb = null, (0, qb.e)(null)
        };
        let Kb = !1;
        const Db = new Jb,
          Rb = bb.look,
          db = new gb.d,
          bL = new gb.d,
          LL = pb(bb),
          QL = Vb.i.subscribe(Nb.j, (Lb => {
            LL.pressPicked(bb.bodies(), Lb)
          })),
          YL = nb(bb, ((bb, Lb) => bb.primaryFireDown(!Lb)), ((bb, Lb) => {
            bb.primaryFireUp(Lb)
          })),
          VL = nb(bb, (bb => bb.altFireDown()), ((bb, Lb) => {
            bb.altFireUp(Lb)
          }));
        let HL = !1,
          SL = -1 / 0,
          rL = !1,
          fL = !1;
        const mL = (0, ib.e)(xb.V),
          AL = (0, ib.e)(xb.V),
          FL = new gb.d;
        let wL = !1;
        const XL = new yb((() => bb.bodies())),
          GL = () => {
            mL.reset(), AL.reset(), FL.release(), XL.release(), (0, cb.i)(!1), Rb.release(), YL.cancel(), (0, ub.h)(!1), VL.cancel(), LL.release(), db.release(), bL.release(), eb()
          },
          TL = function() {
            let Yb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            GL(), rL = !1, Yb || (HL = !1, Qb = vb, Object.assign(Lb, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), bb.stopMoving())
          };
        let kL = !1;
        const iL = function(Yb, Hb, Sb) {
            let rb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Gb.i)()) return void(kL || (kL = !0, HL = !1, bb.stopMoving()));
            kL = !1;
            const mb = (0, wb.f)(),
              Fb = (0, Bb.g)(Hb, mb.moveDeadzone),
              Xb = (0, fb.h)("sprint");
            Qb = (0, Bb.r)(Qb, {
              sprintPressed: Yb.wasPressed(Xb),
              magnitude: Fb.magnitude,
              autoSprint: mb.autoSprint,
              nowMs: Sb
            }), Lb.running = Qb.running, Lb.sprintHeld = Yb.isHeld(Xb), Lb.x = Fb.x, Lb.y = Fb.y, Lb.magnitude = Fb.speed, Lb.headingOffset = Fb.headingOffset, Fb.magnitude > 0 && (!HL || Sb - SL >= 1e3) && (SL = Sb, Vb.i.YF("stickMoved")), HL = Fb.magnitude > 0;
            const Tb = (0, fb.h)("jump");
            if (Lb.jumpHeld = Yb.isHeld(Tb), Lb.jumpPressed = Yb.wasPressed(Tb), Lb.jumpPressed && bb.bodies().jumpDown(), rb) return void bb.move(Lb, null);
            const kb = (0, fb.h)("sneak"),
              ib = Ab.filter({
                sneakHeld: Yb.isHeld(kb),
                sneakPressed: Yb.wasPressed(kb),
                sneakTogglePressed: XL.update(Yb, (0, fb.h)("sneakToggle"), Sb, Ub(), bb.zoomAllowed())
              }, Sb);
            bb.move(Lb, {
              ...ib,
              mode: mb.sneakMode
            })
          },
          aL = (bb, Lb) => {
            const Qb = (0, fb.h)("chat");
            if ("off" === (0, wb.f)().quickChat) return void(bb.wasPressed(Qb) && (Fb.c.consumeButton(Qb), Vb.i.YF(jb.c)));
            const Yb = db.update(bb.wasPressed(Qb), bb.isHeld(Qb), Lb, Ub());
            "tap" === Yb || "hold" === Yb && null === (0, Tb.d)() ? Vb.i.YF(jb.c) : "hold" === Yb && (Fb.c.consumeButton(Qb), Vb.i.YF(lb.l))
          },
          lL = (Lb, Qb) => {
            ((bb, Lb) => {
              const Qb = (0, ab.e)(),
                Yb = (0, fb.h)("emoteWheel");
              if ("wheel" === (0, wb.f)().emoteButton) return bb.wasPressed(Yb) && (Fb.c.consumeButton(Yb), Vb.i.YF("requestEmoteWheelPadOpen", !0)), (0, ab.e)() !== Qb;
              const Hb = bL.update(bb.wasPressed(Yb), bb.isHeld(Yb), Lb, Ub());
              return "tap" === Hb ? Vb.i.YF("requestEmoteRepeatLast") : "hold" === Hb && (Fb.c.consumeButton(Yb), Vb.i.YF("requestEmoteWheelPadOpen", !1)), (0, ab.e)() !== Qb
            })(Lb, Qb) || aL(Lb, Qb), Lb.wasPressed((0, fb.h)("inventory")) && (Fb.c.consumeButton((0, fb.h)("inventory")), (0, rb.F)(Zb(), "inventory", bb.hasFullInventory())), Lb.wasPressed((0, fb.h)("pause")) && (Fb.c.consumeButton((0, fb.h)("pause")), (0, mb.b)() === Sb.p.SOCIAL ? (0, rb.D)(Zb(), Sb.p.SOCIAL) : (0, rb.g)(Zb())), Lb.wasPressed((0, fb.h)("leaderboard")) && !(0, Hb.c)() && (Fb.c.consumeButton((0, fb.h)("leaderboard")), ((bb, Lb) => {
              if ("shop" === (0, Eb.b)()) return Vb.i.YF(Ob.k), void(0, rb.D)(bb, Sb.p.SHOP, !0);
              (0, rb.J)(bb, Lb, (0, Ib.s)())
            })(Zb(), bb.hasLobbyTab()))
          },
          NL = (Lb, Qb) => {
            const Yb = bb.bodies();
            ((Lb, Qb) => {
              const Yb = (0, fb.h)("attack"),
                Vb = Lb.wasPressed(Yb);
              Vb && !YL.isLatched() && (Kb = bb.targetsBlock()), YL.update(Vb, Lb.isHeld(Yb), Qb, "toggle" === (0, wb.f)().attackMode), YL.isLatched() && Kb ? Db.update(bb.targetsBlock(), Qb) && YL.unlatch() : Db.reset(), (0, ub.h)(YL.isLatched())
            })(Lb, Qb), VL.update(Lb.wasPressed((0, fb.h)("use")), Lb.isHeld((0, fb.h)("use")), Qb, !1), mL.update(Lb.isHeld((0, fb.h)("hotbarPrevious")), Qb) && bb.scrollHotbar(-1), AL.update(Lb.isHeld((0, fb.h)("hotbarNext")), Qb) && bb.scrollHotbar(1), ((Lb, Qb, Yb) => {
              const Vb = (0, fb.h)("perspective"),
                Hb = (0, fb.h)("pickBlock"),
                Sb = bb.pickBlockAllowed();
              (0, cb.i)(Sb && !wL && bb.targetsBlock());
              const rb = () => {
                Qb.pickBlock() && (wL = !0, (0, cb.i)(!1))
              };
              if (!Sb || Hb !== Vb) return FL.release(), Lb.wasPressed(Vb) && Qb.swapCameraZoom(), void(Sb && Lb.wasPressed(Hb) && rb());
              const mb = FL.update(Lb.wasPressed(Hb), Lb.isHeld(Hb), Yb, Ub());
              "tap" === mb ? rb() : "hold" === mb && Qb.swapCameraZoom()
            })(Lb, Yb, Qb), ((Lb, Qb, Yb) => {
              const Vb = (0, fb.h)("drop");
              if (Lb.wasPressed(Vb)) {
                Qb.dropItem(!1);
                const bb = (0, wb.f)();
                "off" !== bb.buttonRepeat && (zb = Yb, Pb = Wb.e[bb.tapHoldTime].dropStackMs, (0, qb.e)(Pb))
              }
              null !== zb && (!Lb.isHeld(Vb) || bb.selectedSlotEmpty() ? eb() : Yb - zb >= Pb && (eb(), Qb.dropItem(!0)))
            })(Lb, Yb, Qb), LL.update(Yb, Lb, Qb, Ub()), lL(Lb, Qb)
          },
          sL = Fb.c.register({
            name: "gameplay",
            isActive: () => {
              const Lb = HL && "keyboardMouse" === Yb.c.get("activeInputDevice") && !(0, Xb.H)(),
                Qb = (0, Xb.i)() ? [ob.b] : [];
              return ((0, Xb.i)() || Lb) && (0, kb.d)(Qb) && bb.hasPlayer()
            },
            onFrame: bb => {
              const Lb = performance.now(),
                Qb = (0, wb.f)(),
                Yb = (0, Bb.v)(bb, (0, Bb.m)(Qb, (0, fb.h)("pause"), (0, hb.c)().isSupported())),
                Vb = (0, Bb.i)(Yb, Qb.swapSticks);
              return (0, Xb.i)() ? (rL = !1, (0, kb.d)() ? (fL = !1, Rb.update(Vb.look, Qb, Yb.isHeld((0, fb.h)("use"))), iL(Yb, Vb.move, Lb), void NL(Yb, Lb)) : (fL || (fL = !0, Ab.lostToPadScreen(), TL()), void aL(Yb, Lb))) : (rL || (GL(), rL = !0), void iL(Yb, Vb.move, Lb))
            },
            onDeactivate: bb => {
              (0, Xb.i)() && Ab.lostToPadScreen(), TL(bb)
            },
            onPeekFrame: Lb => {
              (0, Xb.i)() && (0, kb.d)(ob.g) && bb.hasPlayer() ? iL(Lb, (0, Bb.i)(Lb, (0, wb.f)().swapSticks).move, performance.now(), !0) : TL()
            }
          }),
          xL = (0, ob.e)(bb),
          zL = (() => {
            const bb = Vb.i.subscribe(Mb.b, (bb => {
              !bb && (0, Xb.i)() && "inGame" === Yb.c.get("gameState") && Vb.i.YF("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Vb.i.unsubscribe(bb)
            }
          })();
        return () => {
          TL(), bb.uninstall(), (0, Cb.i)(!1), (0, cb.i)(!1), Vb.i.unsubscribe(sb), Vb.i.unsubscribe(QL), sL(), xL(), zL(), Rb.uninstall()
        }
      }
  },
  44751: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Gb,
      e: () => kb,
      g: () => Xb
    });
    var Yb = Qb(1577),
      Vb = Qb(5713),
      Hb = Qb(10976),
      Sb = Qb(40455),
      rb = Qb(2159),
      fb = Qb(1469),
      mb = Qb(10431),
      Ab = Qb(10907),
      Fb = Qb(11005);
    const wb = {
        emoteWheel: Hb.g,
        quickChatWheel: Ab.d,
        actionWheel: Fb.k
      },
      Xb = Object.keys(wb),
      Gb = "dead",
      Tb = bb => (0, Yb.v)().includes(bb),
      kb = bb => {
        const Lb = [(0, mb.i)(Gb, (() => bb.hasPlayer() && bb.isPlayerDead())), (0, mb.i)("sleeping", (() => Tb(Sb.d))), (0, mb.i)("turnstile", (() => Tb(fb.h))), (0, mb.i)("videoAd", rb.g), (0, mb.i)("replay", (() => (0, Vb.c)() || bb.isReplayMode())), (0, mb.i)("freeCamera", (() => bb.isFreeCameraOn())), ...Object.entries(wb).map((bb => {
          let [Lb, Qb] = bb;
          return (0, mb.i)(Lb, Qb)
        }))];
        return () => {
          for (const bb of Lb) bb()
        }
      }
  },
  44742: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      g: () => fb,
      i: () => rb,
      m: () => Ab,
      n: () => Sb,
      p: () => Hb,
      r: () => mb,
      v: () => Fb
    });
    var Yb = Qb(10385);
    class Vb {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(bb, Lb, Qb) {
        const Vb = (0, Yb.i)(bb, Lb.lookDeadzone);
        if (Math.hypot(Vb.x, Vb.y) < .9 || Math.abs(Vb.x) < Math.abs(Vb.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Qb);
        const Hb = (Sb = Lb.lookSensitivityX, Math.min(1, 100 / Sb));
        var Sb;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Qb - this.fullTiltSinceMs - 250 * Hb) / (200 * Hb)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Hb = (bb, Lb, Qb, Vb, Hb) => {
        let Sb = 1;
        return "boost" === Qb.lookCurve ? Sb = bb.update(Lb, Qb, Hb) : bb.reset(),
          function(bb, Lb) {
            let {
              yawBoost: Qb = 1,
              aiming: Vb = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Hb = (0, Yb.h)((0, Yb.i)(bb, Lb.lookDeadzone), Lb.lookCurve),
              Sb = 220 * Math.PI / 180,
              rb = Vb ? Lb.aimLookSensitivity / 100 : 1,
              fb = Lb.lookSensitivityX / 100 * rb,
              mb = Lb.lookSensitivityY / 100 * rb;
            return {
              yawRadPerSec: Hb.x * Sb * fb * Qb * (Lb.invertLookX ? -1 : 1),
              pitchRadPerSec: Hb.y * Sb * .7 * mb * (Lb.invertLookY ? -1 : 1)
            }
          }(Lb, Qb, {
            yawBoost: Sb,
            aiming: Vb
          })
      },
      Sb = (bb, Lb) => {
        const Qb = Math.max(0, Math.min(250, Lb)) / 1e3;
        return {
          Qv: bb.yawRadPerSec * Qb,
          bR: bb.pitchRadPerSec * Qb
        }
      },
      rb = (bb, Lb) => Lb ? {
        move: bb.rightStick,
        look: bb.leftStick
      } : {
        move: bb.leftStick,
        look: bb.rightStick
      },
      fb = (bb, Lb) => {
        const Qb = (0, Yb.i)(bb, Lb),
          Vb = Math.min(1, Math.hypot(Qb.x, Qb.y));
        return {
          magnitude: Vb,
          speed: Math.min(1, Vb / .8),
          headingOffset: 0 === Vb ? 0 : Math.atan2(Qb.x, -Qb.y),
          x: Qb.x,
          y: Qb.y
        }
      },
      mb = (bb, Lb) => {
        let {
          sprintPressed: Qb,
          magnitude: Yb,
          autoSprint: Vb,
          nowMs: Hb
        } = Lb;
        const Sb = Qb ? Hb : bb.latchedAtMs,
          rb = (bb => {
            let {
              running: Lb,
              magnitude: Qb,
              sprintPressed: Yb,
              autoSprint: Vb
            } = bb;
            return !(Qb < .5) && (!!Yb || !!(Vb && Qb >= .9) || Lb)
          })({
            running: bb.running,
            magnitude: Yb,
            sprintPressed: Hb - Sb <= 1e3,
            autoSprint: Vb
          });
        return {
          running: rb,
          latchedAtMs: rb ? -1 / 0 : Sb
        }
      },
      Ab = (bb, Lb, Qb) => Qb && bb.gyroAiming && "button" === bb.gyroActivation && bb.gyroButton !== Lb ? bb.gyroButton : null,
      Fb = (bb, Lb) => Lb ? {
        ...bb,
        isHeld: Qb => Qb !== Lb && bb.isHeld(Qb),
        wasPressed: Qb => Qb !== Lb && bb.wasPressed(Qb),
        wasReleased: Qb => Qb !== Lb && bb.wasReleased(Qb),
        value: Qb => Qb === Lb ? 0 : bb.value(Qb)
      } : bb
  },
  44763: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      e: () => Yb
    });
    const Yb = bb => {
      let {
        mode: Lb,
        sneakHeld: Qb,
        sneakPressed: Yb,
        sneakTogglePressed: Vb,
        descending: Hb,
        canCrouch: Sb,
        toggled: rb
      } = bb;
      return Sb ? Hb ? {
        crouchHeld: Qb,
        toggled: !1
      } : "hold" === Lb ? {
        crouchHeld: Qb,
        toggled: Vb ? !rb : rb
      } : {
        crouchHeld: !1,
        toggled: Yb || Vb ? !rb : rb
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class Vb {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(bb, Lb) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Lb, this.graceEndsMs = Lb + 500);
        const Qb = Lb < this.graceEndsMs;
        return Qb && (bb.sneakPressed || bb.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Lb + 300))), bb.sneakHeld ? Qb && bb.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: bb.sneakHeld && !this.ignoringHeld,
          sneakPressed: bb.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: bb.sneakTogglePressed && !Qb
        }
      }
    }
  },
  44738: (bb, Lb, Qb) => {
    Qb(11034)
  },
  44740: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => lb
    });
    var Yb = Qb(30),
      Vb = Qb(10976),
      Hb = Qb(10987),
      Sb = Qb(10394),
      rb = Qb(10423),
      fb = Qb(10404),
      mb = Qb(44742),
      Ab = Qb(44751),
      Fb = Qb(10431),
      wb = Qb(10385),
      Xb = Qb(10907),
      Gb = Qb(11005);
    const Tb = [{
        isOpen: Vb.k,
        openButton: () => (0, Sb.h)("emoteWheel"),
        aim: bb => {
          Yb.i.YF("emoteWheelPadAim", bb)
        },
        commit: bb => {
          Yb.i.YF("requestEmoteWheelPadCommit", bb)
        },
        close: () => {
          Yb.i.YF("requestEmoteWheelClose")
        }
      }, {
        isOpen: Xb.d,
        openButton: () => (0, Sb.h)("chat"),
        aim: bb => {
          Yb.i.YF(Xb.e, bb)
        },
        commit: bb => {
          Yb.i.YF(Xb.i, bb)
        },
        close: () => {
          Yb.i.YF(Xb.f)
        },
        keptOpenBy: [Ab.b]
      }, {
        isOpen: Gb.k,
        openButton: () => (0, Sb.h)("actionButton"),
        aim: bb => {
          Yb.i.YF(Gb.e, bb)
        },
        commit: bb => {
          Yb.i.YF(Gb.h, bb)
        },
        close: () => {
          Yb.i.YF(Gb.f)
        }
      }],
      kb = () => {
        var bb;
        return null !== (bb = Tb.find((bb => bb.isOpen()))) && void 0 !== bb ? bb : null
      },
      ib = bb => (0, Sb.O)(bb.openButton()),
      ab = (bb, Lb) => !(0, wb.F)(bb.frame.values, Lb),
      lb = () => {
        let bb = null,
          Lb = !1,
          Qb = !1;
        return rb.c.register({
          name: "wheel",
          isActive: () => null !== kb(),
          peek: () => {
            const bb = kb();
            return bb && ib(bb) ? null : {
              over: "gameplay",
              stick: (0, fb.f)().swapSticks ? "right" : "left"
            }
          },
          onFrame: Yb => {
            var Vb;
            const wb = kb();
            if (!wb) return;
            if (null !== (0, Fb.b)([...Ab.g, ...null !== (Vb = wb.keptOpenBy) && void 0 !== Vb ? Vb : []])) return void wb.close();
            const Xb = wb.openButton(),
              Gb = (0, mb.i)(Yb.frame, (0, fb.f)().swapSticks),
              Tb = ib(wb) ? Gb.move : Gb.look;
            bb !== wb ? (bb = wb, Lb = !ab(Yb, Xb) || Math.hypot(Tb.x, Tb.y) >= Hb.A, Qb = !1) : Qb && (Qb = !1, ab(Yb, Xb) && (Lb = !1)), wb.aim(Tb);
            const lb = (0, Sb.h)("menuConfirm"),
              Nb = (0, Sb.h)("menuBack");
            return Yb.wasPressed(Nb) ? (rb.c.consumeButton(Nb), void wb.close()) : Yb.wasPressed(lb) || Yb.wasPressed(Xb) ? (rb.c.consumeButton(lb), rb.c.consumeButton(Xb), void wb.commit(!1)) : void(Lb && ab(Yb, Xb) && (Lb = !1, wb.commit(!0)))
          },
          onDeactivate: () => {
            Qb = null !== bb && kb() === bb, Qb || (bb = null, Lb = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);