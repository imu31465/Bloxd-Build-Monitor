export const id = 155;
export const ids = [155];
export const modules = {
  40926: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ax,
      i: () => ux
    });
    var Kx = Hx(3760),
      rx = Hx(1766),
      vx = Hx(76),
      Bx = Hx(8841),
      ox = Hx(3726),
      fx = Hx(1513),
      cx = Hx(2437),
      Tx = Hx(2395),
      px = Hx(1772),
      hx = Hx(1391),
      Px = Hx(40932),
      Zx = Hx(1311),
      jx = Hx.n(Zx),
      Yx = Hx(1632),
      Sx = Hx(1700),
      dx = Hx(1497),
      Gx = Hx(1482);
    const ux = "SleepingOverlay";

    function ax() {
      const {
        t: xx
      } = (0, hx.J)(), [Ex, Hx] = (0, vx.useState)(!1), [Zx, ax] = (0, vx.useState)(null), [tx, Ax] = (0, vx.useState)(1), [bx, Qx] = (0, vx.useState)(!1), [nx, wx] = (0, vx.useState)(!1), Dx = (0, vx.useRef)(0), Fx = (0, vx.useRef)(!1), Xx = (0, vx.useRef)(!1), qx = (0, vx.useRef)(), gx = (0, vx.useRef)(null);

      function Vx() {
        const xx = null !== Zx && void 0 !== Zx ? Zx : "Rested Speed";
        cx.gameBridge.send("wakeUp", nx ? xx : null), gx.current = null, Hx(!1), ax(null), Ax(1), Qx(!1), wx(!1)
      }

      function Ix() {
        return !bx && (Vx(), !0)
      }
      return (0, rx.g)("PlayerPhysicsTypeUpdate", (xx => {
        xx !== gx.current && (gx.current = xx, xx === Bx.r.SLEEPING ? (Xx.current || (Dx.current = cx.gameBridge.lookup("cameraZoom", null), Xx.current = !0), Fx.current = !0, cx.gameBridge.send("setCameraZoom", 3), Hx(!0), Ax(function() {
          for (const xx of cx.gameBridge.lookup("blocksStandingOn", null)) {
            if (Px.b.leafBeds.includes(xx)) return console.log(`Found leaf bed: ${xx}`), 1;
            if (Px.b.woolBeds.includes(xx)) return console.log(`Found woold bed: ${xx}`), 2;
            if (Px.b.strongBeds.includes(xx)) return console.log(`Found strong bed ${xx}`), 3
          }
          return 1
        }())) : (Xx.current = !1, Hx(!1), ax(null), Ax(1)))
      })), (0, vx.useEffect)((() => () => {
        (0, fx.o)(ux)
      }), []), (0, vx.useEffect)((() => {
        Ex ? (0, fx.p)(ux) : ((0, fx.o)(ux), Fx.current && (cx.gameBridge.send("setCameraZoom", Dx.current), Fx.current = !1))
      }), [Ex]), (0, dx.t)("overlay", qx, Ix, Ex), (0, Gx.jsx)(Kx.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Ex,
        timeout: 300,
        nodeRef: qx,
        unmountOnExit: !0,
        children: (0, Gx.jsx)("div", {
          ref: qx,
          onClick: xx => {
            Ix() && xx.stopPropagation()
          },
          children: (0, Gx.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Gx.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: ox.i.map((Ex => (0, Gx.jsxs)(Rx, {
                restedEffect: Ex,
                Fo: Zx,
                setChosenRestedEffect: ax,
                children: [(0, Gx.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Gx.jsx)(Tx.c, {
                    text: [{
                      icon: Ex
                    }]
                  }), ox.g[Ex].shortName]
                }), (0, Gx.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: xx(ox.g[Ex].description, {
                    time: ox.g[Ex].effectLevelDurations[tx] / 6e4
                  })
                })]
              }, Ex)))
            }), (0, Gx.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Gx.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Gx.jsxs)(px.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: xx => {
                  nx ? Vx() : (Qx(!0), (0, Yx.eb)((() => {
                    Qx(!1), wx(!0)
                  }), !0)), xx.stopPropagation()
                },
                loading: bx,
                children: [!nx && (0, Gx.jsxs)(Gx.Fragment, {
                  children: [(0, Gx.jsx)(Sx.c, {
                    name: "film"
                  }), " ", xx("classicGame:watchAdToGetRestedPerk")]
                }), nx && xx("classicGame:wakeUp")]
              }), (0, Gx.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Gx.jsx)("div", {
                  className: jx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === tx
                  }),
                  children: (0, Gx.jsx)(Tx.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Gx.jsx)("div", {
                  className: jx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === tx
                  }),
                  children: (0, Gx.jsx)(Tx.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Gx.jsx)("div", {
                  className: jx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === tx
                  }),
                  children: (0, Gx.jsx)(Tx.c, {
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
    const Rx = (0, vx.memo)((function(xx) {
      let {
        children: Ex,
        restedEffect: Hx,
        Fo: Kx,
        setChosenRestedEffect: rx
      } = xx;
      return Hx === Kx ? (0, Gx.jsx)(px.m, {
        onClick: xx => {
          xx.stopPropagation()
        },
        children: Ex
      }) : (0, Gx.jsx)(px.i, {
        onClick: xx => {
          rx(Hx), xx.stopPropagation()
        },
        children: Ex
      })
    }))
  },
  42058: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      startWasmPadGameplay: () => LE
    });
    var Kx = Hx(11579);
    var rx = Hx(30),
      vx = Hx(11469),
      Bx = Hx(11483),
      ox = Hx(10850),
      fx = Hx(10876),
      cx = Hx(10859),
      Tx = Hx(10825);
    class px {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(xx, Ex, Hx) {
        const Kx = (0, Tx.k)(xx, Ex.lookDeadzone);
        if (Math.hypot(Kx.x, Kx.y) < .9 || Math.abs(Kx.x) < Math.abs(Kx.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Hx);
        const rx = (vx = Ex.lookSensitivityX, Math.min(1, 100 / vx));
        var vx;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Hx - this.fullTiltSinceMs - 250 * rx) / (200 * rx)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const hx = (xx, Ex, Hx, Kx, rx) => {
        let vx = 1;
        return "boost" === Hx.lookCurve ? vx = xx.update(Ex, Hx, rx) : xx.reset(),
          function(xx, Ex) {
            let {
              yawBoost: Hx = 1,
              aiming: Kx = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const rx = (0, Tx.i)((0, Tx.k)(xx, Ex.lookDeadzone), Ex.lookCurve),
              vx = 220 * Math.PI / 180,
              Bx = Kx ? Ex.aimLookSensitivity / 100 : 1,
              ox = Ex.lookSensitivityX / 100 * Bx,
              fx = Ex.lookSensitivityY / 100 * Bx;
            return {
              yawRadPerSec: rx.x * vx * ox * Hx * (Ex.invertLookX ? -1 : 1),
              pitchRadPerSec: rx.y * vx * .7 * fx * (Ex.invertLookY ? -1 : 1)
            }
          }(Ex, Hx, {
            yawBoost: vx,
            aiming: Kx
          })
      },
      Px = (xx, Ex) => Ex ? {
        move: xx.rightStick,
        look: xx.leftStick
      } : {
        move: xx.leftStick,
        look: xx.rightStick
      };
    var Zx = Hx(1513),
      jx = Hx(6100),
      Yx = Hx(40926),
      Sx = Hx(2162),
      dx = Hx(1388),
      Gx = Hx(10887),
      ux = Hx(11370),
      ax = Hx(11499);
    const Rx = {
        emoteWheel: vx.d,
        quickChatWheel: ux.b,
        actionWheel: ax.m
      },
      tx = Object.keys(Rx),
      Ax = "dead",
      bx = xx => (0, Zx.n)().includes(xx),
      Qx = [{
        isOpen: vx.f,
        openButton: () => (0, ox.j)("emoteWheel"),
        aim: xx => {
          rx.l.ap("emoteWheelPadAim", xx)
        },
        commit: xx => {
          rx.l.ap("requestEmoteWheelPadCommit", xx)
        },
        close: () => {
          rx.l.ap("requestEmoteWheelClose")
        }
      }, {
        isOpen: ux.b,
        openButton: () => (0, ox.j)("chat"),
        aim: xx => {
          rx.l.ap(ux.d, xx)
        },
        commit: xx => {
          rx.l.ap(ux.i, xx)
        },
        close: () => {
          rx.l.ap(ux.g)
        },
        keptOpenBy: [Ax]
      }, {
        isOpen: ax.m,
        openButton: () => (0, ox.j)("actionButton"),
        aim: xx => {
          rx.l.ap(ax.b, xx)
        },
        commit: xx => {
          rx.l.ap(ax.f, xx)
        },
        close: () => {
          rx.l.ap(ax.d)
        }
      }],
      nx = () => {
        var xx;
        return null !== (xx = Qx.find((xx => xx.isOpen()))) && void 0 !== xx ? xx : null
      },
      wx = xx => (0, ox.H)(xx.openButton()),
      Dx = (xx, Ex) => !(0, Tx.E)(xx.frame.values, Ex);
    var Fx = Hx(25),
      Xx = Hx(452),
      qx = Hx(1987),
      gx = Hx(6111),
      Vx = Hx(11360),
      Ix = Hx(10879),
      lx = Hx(1722),
      yx = Hx(2111),
      Ux = Hx(11310),
      kx = Hx(11493),
      Mx = Hx(2437),
      Jx = Hx(11415),
      ex = Hx(11406),
      mx = Hx(11363);
    class Lx {
      constructor() {
        this.lostAtMs = null
      }
      update(xx, Ex) {
        return xx ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Ex, Ex - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Ox {
      constructor(xx, Ex) {
        this.press = xx, this.release = Ex, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(xx, Ex, Hx, Kx) {
        if (xx && null === this.downAtMs) return this.downAtMs = Hx, this.latched = Kx, void(this.token = this.press(Kx));
        null !== this.downAtMs && (this.latched ? xx && this.end() : !Ex && Hx - this.downAtMs >= 40 && this.end())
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
        const xx = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(xx)
      }
    }
    const Wx = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      ix = xx => {
        let Ex = null;
        const Hx = new mx.d,
          Kx = () => {
            Ex && (((xx, Ex, Hx) => {
              switch (Hx.kind) {
                case "reload":
                  return void Ex.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Ex.specialActionUp(Hx.action);
                case "customButton":
                  return void Mx.gameBridge.send("pressCustomButton", {
                    id: Hx.id,
                    down: !1
                  });
                case "touchButton":
                  xx.pressTouchButton(!1)
              }
            })(xx, Ex.bodies, Ex.action), Ex = null)
          },
          vx = (Hx, rx, vx, Bx) => {
            Kx(), Ex = {
              action: rx,
              bodies: Hx,
              heldBy: vx,
              atMs: Bx
            }, ((xx, Ex, Hx) => {
              switch (Hx.kind) {
                case "reload":
                  return Ex.reloadGun(), void Ex.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Ex.specialActionDown(Hx.action);
                case "customButton":
                  return void Mx.gameBridge.send("pressCustomButton", {
                    id: Hx.id,
                    down: !0
                  });
                case "touchButton":
                  xx.pressTouchButton(!0)
              }
            })(xx, Hx, rx)
          };
        return {
          update: (Bx, cx, px, hx) => {
            var Px;
            const Zx = (0, Jx.h)(xx.contextActionInputs()),
              jx = null !== (Px = Zx[0]) && void 0 !== Px ? Px : Wx;
            (0, ex.d)((0, Jx.d)(jx) ? jx : null);
            const Yx = (0, Jx.c)(Zx);
            (0, ex.g)(Yx);
            const Sx = (0, ox.j)("actionButton");
            if (Yx) {
              const xx = Hx.update(cx.wasPressed(Sx), cx.isHeld(Sx), px, hx);
              "tap" === xx ? vx(Bx, jx, [Sx], px) : "hold" === xx && (fx.e.consumeButton(Sx), rx.l.ap(ax.h, Zx))
            } else Hx.release(), cx.wasPressed(Sx) && vx(Bx, jx, [Sx], px);
            Ex && px - Ex.atMs >= 40 && !Ex.heldBy.some((xx => (0, Tx.E)(cx.frame.values, xx))) && Kx()
          },
          pressPicked: (xx, Ex) => {
            vx(xx, Ex, [(0, ox.j)("menuConfirm"), (0, ox.j)("actionButton")], performance.now())
          },
          release: () => {
            Hx.release(), Kx(), (0, ex.d)(null), (0, ex.g)(!1)
          }
        }
      };
    var zx = Hx(10817);
    var Nx = Hx(11428),
      Cx = Hx(4058),
      sx = Hx(10873),
      xE = Hx(11573);
    class EE {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(xx, Ex) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Ex, this.graceEndsMs = Ex + 500);
        const Hx = Ex < this.graceEndsMs;
        return Hx && (xx.sneakPressed || xx.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Ex + 300))), xx.sneakHeld ? Hx && xx.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: xx.sneakHeld && !this.ignoringHeld,
          sneakPressed: xx.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: xx.sneakTogglePressed && !Hx
        }
      }
    }
    var HE = Hx(11560),
      KE = Hx(11434),
      rE = Hx(11437),
      vE = Hx(11446);
    class BE {
      constructor(xx) {
        this.bodies = xx, this.gesture = new mx.d, this.zoomBodies = null
      }
      update(xx, Ex, Hx, Kx, rx) {
        if (!rx) return this.release(), xx.wasPressed(Ex);
        if (null !== this.zoomBodies) return xx.isHeld(Ex) || this.endZoom(), !1;
        const vx = this.gesture.update(xx.wasPressed(Ex), xx.isHeld(Ex), Hx, Kx);
        return "hold" === vx && xx.isHeld(Ex) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === vx
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var xx;
        null === (xx = this.zoomBodies) || void 0 === xx || xx.zoom(!1), this.zoomBodies = null
      }
    }
    var oE = Hx(11319),
      fE = Hx(11380);
    const cE = () => oE.b[(0, cx.g)().tapHoldTime].wheelMs,
      TE = () => ((0, Vx.b)(), (0, fE.b)("controllerMenuKey")),
      pE = (xx, Ex, Hx) => new Ox((Hx => {
        const Kx = xx.bodies();
        return {
          bodies: Kx,
          press: Ex(Kx, Hx)
        }
      }), (xx => {
        let {
          bodies: Ex,
          press: Kx
        } = xx;
        Hx(Ex, Kx)
      })),
      hE = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      PE = xx => {
        const Ex = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Hx = hE;
        const vx = new EE,
          Bx = rx.l.subscribe("appManagerUpdated|activeInputDevice", (Ex => {
            xx.deviceChanged(Ex)
          }));
        let px = null,
          hx = 0;
        const Zx = () => {
          px = null, (0, KE.f)(null)
        };
        let Qx = !1;
        const nx = new Lx,
          wx = xx.look,
          Dx = new mx.d,
          Vx = new mx.d,
          Mx = ix(xx),
          Jx = rx.l.subscribe(ax.j, (Ex => {
            Mx.pressPicked(xx.bodies(), Ex)
          })),
          ex = pE(xx, ((xx, Ex) => xx.primaryFireDown(!Ex)), ((xx, Ex) => {
            xx.primaryFireUp(Ex)
          })),
          Ox = pE(xx, (xx => xx.altFireDown()), ((xx, Ex) => {
            xx.altFireUp(Ex)
          }));
        let Wx = !1,
          fE = -1 / 0,
          PE = !1,
          ZE = !1;
        const jE = (0, Ux.e)(Tx.Z),
          YE = (0, Ux.e)(Tx.Z),
          SE = new mx.d;
        let dE = !1;
        const GE = new BE((() => xx.bodies())),
          uE = () => {
            jE.reset(), YE.reset(), SE.release(), GE.release(), (0, vE.f)(!1), wx.release(), ex.cancel(), (0, rE.d)(!1), Ox.cancel(), Mx.release(), Dx.release(), Vx.release(), Zx()
          },
          aE = function() {
            let Kx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            uE(), PE = !1, Kx || (Wx = !1, Hx = hE, Object.assign(Ex, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), xx.stopMoving())
          };
        let RE = !1;
        const tE = function(Kx, Bx, fx) {
            let px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, lx.i)()) return void(RE || (RE = !0, Wx = !1, xx.stopMoving()));
            RE = !1;
            const hx = (0, cx.g)(),
              Px = ((xx, Ex) => {
                const Hx = (0, Tx.k)(xx, Ex),
                  Kx = Math.min(1, Math.hypot(Hx.x, Hx.y));
                return {
                  magnitude: Kx,
                  speed: Math.min(1, Kx / .8),
                  headingOffset: 0 === Kx ? 0 : Math.atan2(Hx.x, -Hx.y),
                  x: Hx.x,
                  y: Hx.y
                }
              })(Bx, hx.moveDeadzone),
              Zx = (0, ox.j)("sprint");
            Hx = ((xx, Ex) => {
              let {
                sprintPressed: Hx,
                magnitude: Kx,
                autoSprint: rx,
                nowMs: vx
              } = Ex;
              const Bx = Hx ? vx : xx.latchedAtMs,
                ox = (xx => {
                  let {
                    running: Ex,
                    magnitude: Hx,
                    sprintPressed: Kx,
                    autoSprint: rx
                  } = xx;
                  return !(Hx < .5) && (!!Kx || !!(rx && Hx >= .9) || Ex)
                })({
                  running: xx.running,
                  magnitude: Kx,
                  sprintPressed: vx - Bx <= 1e3,
                  autoSprint: rx
                });
              return {
                running: ox,
                latchedAtMs: ox ? -1 / 0 : Bx
              }
            })(Hx, {
              sprintPressed: Kx.wasPressed(Zx),
              magnitude: Px.magnitude,
              autoSprint: hx.autoSprint,
              nowMs: fx
            }), Ex.running = Hx.running, Ex.sprintHeld = Kx.isHeld(Zx), Ex.x = Px.x, Ex.y = Px.y, Ex.magnitude = Px.speed, Ex.headingOffset = Px.headingOffset, Px.magnitude > 0 && (!Wx || fx - fE >= 1e3) && (fE = fx, rx.l.ap("stickMoved")), Wx = Px.magnitude > 0;
            const jx = (0, ox.j)("jump");
            if (Ex.jumpHeld = Kx.isHeld(jx), Ex.jumpPressed = Kx.wasPressed(jx), Ex.jumpPressed && xx.bodies().jumpDown(), px) return void xx.move(Ex, null);
            const Yx = (0, ox.j)("sneak"),
              Sx = vx.filter({
                sneakHeld: Kx.isHeld(Yx),
                sneakPressed: Kx.wasPressed(Yx),
                sneakTogglePressed: GE.update(Kx, (0, ox.j)("sneakToggle"), fx, cE(), xx.zoomAllowed())
              }, fx);
            xx.move(Ex, {
              ...Sx,
              mode: hx.sneakMode
            })
          },
          AE = (xx, Ex) => {
            const Hx = (0, ox.j)("chat");
            if ("off" === (0, cx.g)().quickChat) return void(xx.wasPressed(Hx) && (fx.e.consumeButton(Hx), rx.l.ap(Nx.d)));
            const Kx = Dx.update(xx.wasPressed(Hx), xx.isHeld(Hx), Ex, cE());
            "tap" === Kx || "hold" === Kx && null === (0, yx.d)() ? rx.l.ap(Nx.d) : "hold" === Kx && (fx.e.consumeButton(Hx), rx.l.ap(ux.k))
          },
          bE = (Ex, Hx) => {
            ((xx, Ex) => {
              const Hx = (0, kx.d)(),
                Kx = (0, ox.j)("emoteWheel");
              if ("wheel" === (0, cx.g)().emoteButton) return xx.wasPressed(Kx) && (fx.e.consumeButton(Kx), rx.l.ap("requestEmoteWheelPadOpen", !0)), (0, kx.d)() !== Hx;
              const vx = Vx.update(xx.wasPressed(Kx), xx.isHeld(Kx), Ex, cE());
              return "tap" === vx ? rx.l.ap("requestEmoteRepeatLast") : "hold" === vx && (fx.e.consumeButton(Kx), rx.l.ap("requestEmoteWheelPadOpen", !1)), (0, kx.d)() !== Hx
            })(Ex, Hx) || AE(Ex, Hx), Ex.wasPressed((0, ox.j)("inventory")) && (fx.e.consumeButton((0, ox.j)("inventory")), (0, qx.O)(TE(), "inventory", xx.hasFullInventory())), Ex.wasPressed((0, ox.j)("pause")) && (fx.e.consumeButton((0, ox.j)("pause")), (0, gx.d)() === Xx.l.SOCIAL ? (0, qx.M)(TE(), Xx.l.SOCIAL) : (0, qx.m)(TE())), Ex.wasPressed((0, ox.j)("leaderboard")) && !(0, jx.c)() && (fx.e.consumeButton((0, ox.j)("leaderboard")), ((xx, Ex) => {
              if ("shop" === (0, sx.b)()) return rx.l.ap(xE.m), void(0, qx.M)(xx, Xx.l.SHOP, !0);
              (0, qx.Q)(xx, Ex, (0, Cx.w)())
            })(TE(), xx.hasLobbyTab()))
          },
          QE = (Ex, Hx) => {
            const Kx = xx.bodies();
            ((Ex, Hx) => {
              const Kx = (0, ox.j)("attack"),
                rx = Ex.wasPressed(Kx);
              rx && !ex.isLatched() && (Qx = xx.targetsBlock()), ex.update(rx, Ex.isHeld(Kx), Hx, "toggle" === (0, cx.g)().attackMode), ex.isLatched() && Qx ? nx.update(xx.targetsBlock(), Hx) && ex.unlatch() : nx.reset(), (0, rE.d)(ex.isLatched())
            })(Ex, Hx), Ox.update(Ex.wasPressed((0, ox.j)("use")), Ex.isHeld((0, ox.j)("use")), Hx, !1), jE.update(Ex.isHeld((0, ox.j)("hotbarPrevious")), Hx) && xx.scrollHotbar(-1), YE.update(Ex.isHeld((0, ox.j)("hotbarNext")), Hx) && xx.scrollHotbar(1), ((Ex, Hx, Kx) => {
              const rx = (0, ox.j)("perspective"),
                vx = (0, ox.j)("pickBlock"),
                Bx = xx.pickBlockAllowed();
              (0, vE.f)(Bx && !dE && xx.targetsBlock());
              const fx = () => {
                Hx.pickBlock() && (dE = !0, (0, vE.f)(!1))
              };
              if (!Bx || vx !== rx) return SE.release(), Ex.wasPressed(rx) && Hx.swapCameraZoom(), void(Bx && Ex.wasPressed(vx) && fx());
              const cx = SE.update(Ex.wasPressed(vx), Ex.isHeld(vx), Kx, cE());
              "tap" === cx ? fx() : "hold" === cx && Hx.swapCameraZoom()
            })(Ex, Kx, Hx), ((Ex, Hx, Kx) => {
              const rx = (0, ox.j)("drop");
              if (Ex.wasPressed(rx)) {
                Hx.dropItem(!1);
                const xx = (0, cx.g)();
                "off" !== xx.buttonRepeat && (px = Kx, hx = oE.b[xx.tapHoldTime].dropStackMs, (0, KE.f)(hx))
              }
              null !== px && (!Ex.isHeld(rx) || xx.selectedSlotEmpty() ? Zx() : Kx - px >= hx && (Zx(), Hx.dropItem(!0)))
            })(Ex, Kx, Hx), Mx.update(Kx, Ex, Hx, cE()), bE(Ex, Hx)
          },
          nE = fx.e.register({
            name: "gameplay",
            isActive: () => {
              const Ex = Wx && "keyboardMouse" === Fx.d.get("activeInputDevice") && !(0, Ix.C)(),
                Hx = (0, Ix.l)() ? [Ax] : [];
              return ((0, Ix.l)() || Ex) && (0, Gx.h)(Hx) && xx.hasPlayer()
            },
            onFrame: xx => {
              const Ex = performance.now(),
                Hx = (0, cx.g)(),
                rx = ((xx, Ex) => Ex ? {
                  ...xx,
                  isHeld: Hx => Hx !== Ex && xx.isHeld(Hx),
                  wasPressed: Hx => Hx !== Ex && xx.wasPressed(Hx),
                  wasReleased: Hx => Hx !== Ex && xx.wasReleased(Hx),
                  value: Hx => Hx === Ex ? 0 : xx.value(Hx)
                } : xx)(xx, ((xx, Ex, Hx) => Hx && xx.gyroAiming && "button" === xx.gyroActivation && xx.gyroButton !== Ex ? xx.gyroButton : null)(Hx, (0, ox.j)("pause"), (0, Kx.c)().isSupported())),
                Bx = Px(rx, Hx.swapSticks);
              return (0, Ix.l)() ? (PE = !1, (0, Gx.h)() ? (ZE = !1, wx.update(Bx.look, Hx, rx.isHeld((0, ox.j)("use"))), tE(rx, Bx.move, Ex), void QE(rx, Ex)) : (ZE || (ZE = !0, vx.lostToPadScreen(), aE()), void AE(rx, Ex))) : (PE || (uE(), PE = !0), void tE(rx, Bx.move, Ex))
            },
            onDeactivate: xx => {
              (0, Ix.l)() && vx.lostToPadScreen(), aE(xx)
            },
            onPeekFrame: Ex => {
              (0, Ix.l)() && (0, Gx.h)(tx) && xx.hasPlayer() ? tE(Ex, Px(Ex, (0, cx.g)().swapSticks).move, performance.now(), !0) : aE()
            }
          }),
          wE = (xx => {
            const Ex = [(0, Gx.n)(Ax, (() => xx.hasPlayer() && xx.isPlayerDead())), (0, Gx.n)("sleeping", (() => bx(Yx.i))), (0, Gx.n)("turnstile", (() => bx(dx.j))), (0, Gx.n)("videoAd", Sx.f), (0, Gx.n)("replay", (() => (0, jx.c)() || xx.isReplayMode())), (0, Gx.n)("freeCamera", (() => xx.isFreeCameraOn())), ...Object.entries(Rx).map((xx => {
              let [Ex, Hx] = xx;
              return (0, Gx.n)(Ex, Hx)
            }))];
            return () => {
              for (const xx of Ex) xx()
            }
          })(xx),
          DE = (() => {
            const xx = rx.l.subscribe(zx.e, (xx => {
              !xx && (0, Ix.l)() && "inGame" === Fx.d.get("gameState") && rx.l.ap("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              rx.l.unsubscribe(xx)
            }
          })();
        return () => {
          aE(), xx.uninstall(), (0, HE.e)(!1), (0, vE.f)(!1), rx.l.unsubscribe(Bx), rx.l.unsubscribe(Jx), nE(), wE(), DE(), wx.uninstall()
        }
      };
    var ZE = Hx(2460),
      jE = Hx(42067),
      YE = Hx(7158),
      SE = Hx(7143),
      dE = Hx(42071),
      GE = Hx(40091),
      uE = Hx(7162),
      aE = Hx(42144),
      RE = Hx(4003),
      tE = Hx(42146);
    const AE = xx => {
        const Ex = uE.e.indexOf(xx);
        if (Ex < 0) throw new Error(`No core action "${xx}"`);
        return Ex
      },
      bE = AE("primary-fire"),
      QE = AE("alt-fire"),
      nE = AE("mid-fire"),
      wE = AE("jump"),
      DE = AE("ReloadGun"),
      FE = AE("SwapCameraZoom"),
      XE = AE("Zoom"),
      qE = AE("TouchAction1"),
      gE = {
        SpecialAction1: AE("SpecialAction1"),
        SpecialAction2: AE("SpecialAction2")
      },
      VE = (xx, Ex) => {
        (0, RE.q)(YE.L.PadAction, xx, 0, 0, (0, RE.o)(Ex, performance.now()))
      },
      IE = xx => {
        VE(xx, jE.kd.Down)
      },
      lE = xx => {
        VE(xx, 0)
      },
      yE = xx => {
        IE(xx), lE(xx)
      },
      UE = () => {
        const xx = (0, GE.i)();
        return null !== xx && void 0 !== xx && xx.isCoreRunning ? xx : null
      },
      kE = xx => jE.y.playerFlags(xx.api.apiView, 0),
      ME = xx => null !== xx && jE.y.targetBlockId(xx.api.apiView, 0) !== jE.Xc,
      JE = () => {
        const xx = (0, Kx.c)(),
          Ex = new px;
        let Hx = !1;
        const rx = (xx, Ex) => {
            (0, RE.q)(YE.L.PadLook, jE.sd.Rate, xx, Ex, 0)
          },
          vx = () => {
            Hx = !1, Ex.reset(), rx(0, 0)
          };
        return {
          update: (Kx, vx, Bx) => {
            Hx || (xx.discardPending(), Hx = !0);
            const ox = hx(Ex, Kx, vx, Bx, performance.now());
            rx(ox.yawRadPerSec, ox.pitchRadPerSec);
            const fx = xx.drainLookDelta();
            0 === fx.Sy && 0 === fx.Fy || (0, RE.q)(YE.L.PadLook, jE.sd.Gyro, fx.Sy, fx.Fy, 0)
          },
          release: vx,
          uninstall: vx
        }
      },
      eE = () => {
        const xx = UE();
        return null !== xx && 0 !== (kE(xx) & jE.xd.PadSneakToggled)
      },
      mE = () => {
        const xx = (xx => {
          const Ex = xx => function() {
            return (0, aE.d)(), xx(...arguments)
          };
          return {
            primaryFireDown: Ex((xx => (VE(bE, jE.kd.Down | (xx ? jE.kd.Repeat : 0)), 0))),
            primaryFireUp: Ex((() => {
              lE(bE)
            })),
            altFireDown: Ex((() => (IE(QE), 0))),
            altFireUp: Ex((() => {
              lE(QE)
            })),
            jumpDown: Ex((() => {
              yE(wE)
            })),
            specialActionDown: Ex((xx => {
              IE(gE[xx])
            })),
            specialActionUp: Ex((xx => {
              lE(gE[xx])
            })),
            reloadGun: Ex((() => {
              yE(DE)
            })),
            dropItem: Ex((xx => {
              VE(jE.od.Drop, jE.kd.Down | (xx ? jE.kd.Stack : 0))
            })),
            swapCameraZoom: Ex((() => {
              yE(FE)
            })),
            zoom: Ex((xx => {
              xx ? IE(XE) : lE(XE)
            })),
            pickBlock: Ex((() => (yE(nE), ME(xx()))))
          }
        })(UE);
        let Ex = !1,
          Hx = null;
        const Kx = () => {
          var xx;
          null === (xx = Hx) || void 0 === xx || xx(), Hx = null
        };
        return {
          bodies: () => xx,
          look: JE(),
          move: (xx, Hx) => {
            var rx;
            Kx();
            const {
              bits: vx,
              flips: Bx
            } = (xx => {
              if (null === xx) return {
                bits: jE.rd.Peek,
                flips: 0
              };
              const Ex = xx.sneakHeld ? jE.rd.SneakHeld : 0;
              return "hold" === xx.mode ? {
                bits: Ex | jE.rd.SneakHoldMode,
                flips: xx.sneakTogglePressed ? 1 : 0
              } : {
                bits: Ex,
                flips: xx.sneakPressed || xx.sneakTogglePressed ? 1 : 0
              }
            })(Hx);
            null !== (rx = UE()) && void 0 !== rx && rx.padMove(xx.x, xx.y, xx.magnitude, xx.headingOffset, (xx => jE.rd.Active | (xx.jumpHeld ? jE.rd.JumpHeld : 0) | (xx.jumpPressed ? jE.rd.JumpPressed : 0) | (xx.running ? jE.rd.Running : 0) | (xx.sprintHeld ? jE.rd.SprintHeld : 0))(xx) | vx, Bx) && (Ex = !0), (0, HE.e)(eE())
          },
          stopMoving: () => {
            var xx;
            Ex && (Ex = !(null !== (xx = UE()) && void 0 !== xx && xx.padMove(0, 0, 0, 0, 0, 0)), Kx(), Hx = (0, SE.z)((() => {
              Kx(), (0, HE.e)(eE())
            })))
          },
          uninstall: Kx,
          deviceChanged: xx => {
            var Hx;
            "touch" === xx ? ((0, HE.e)(!1), null !== (Hx = UE()) && void 0 !== Hx && Hx.padMove(0, 0, 0, 0, jE.rd.EndToggle, 0) && (Ex = !1)) : "gamepad" === xx && (0, HE.e)(eE())
          },
          hasPlayer: () => null !== UE(),
          isPlayerDead: () => {
            var xx;
            return !1 === (null === (xx = UE()) || void 0 === xx ? void 0 : xx.localPlayerAlive())
          },
          isReplayMode: () => {
            const xx = UE();
            return null !== xx && 0 !== (kE(xx) & jE.xd.Replay)
          },
          isFreeCameraOn: () => {
            const xx = UE();
            return null !== xx && 0 !== (kE(xx) & jE.xd.FreeCam)
          },
          targetsBlock: () => ME(UE()),
          selectedSlotEmpty: () => {
            var xx;
            return !(null !== (xx = UE()) && void 0 !== xx && xx.items.held())
          },
          pickBlockAllowed: () => !!ZE.d.get("creative") && !!ZE.d.get("canPickBlocks"),
          zoomAllowed: () => !!ZE.d.get("canUseZoomKey"),
          scrollHotbar: xx => {
            VE(jE.od.Hotbar, jE.kd.Down | (xx > 0 ? jE.kd.Next : 0))
          },
          hasFullInventory: dE.k,
          hasLobbyTab: () => (0, tE.e)({
            lobbyLeaderboardInfo: ZE.d.get("lobbyLeaderboardInfo"),
            lobbyManage: ZE.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var xx, Ex, Hx, Kx;
            const rx = UE();
            return {
              holdingGun: !1 !== (null === rx || void 0 === rx ? void 0 : rx.localPlayerAlive()) && "Gun" === (null === rx || void 0 === rx || null === (xx = rx.items.held()) || void 0 === xx || null === (Ex = xx.typeObj) || void 0 === Ex ? void 0 : Ex.type),
              customButtons: null !== (Hx = ZE.d.get("customButtons")) && void 0 !== Hx ? Hx : null,
              touchscreenActionButton: null !== (Kx = ZE.d.get("touchscreenActionButton")) && void 0 !== Kx ? Kx : null
            }
          },
          pressTouchButton: xx => {
            xx ? IE(qE) : lE(qE)
          }
        }
      },
      LE = () => {
        const xx = PE(mE()),
          Ex = (() => {
            let xx = null,
              Ex = !1,
              Hx = !1;
            return fx.e.register({
              name: "wheel",
              isActive: () => null !== nx(),
              peek: () => {
                const xx = nx();
                return xx && wx(xx) ? null : {
                  over: "gameplay",
                  stick: (0, cx.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: Kx => {
                var rx;
                const vx = nx();
                if (!vx) return;
                if (null !== (0, Gx.d)([...tx, ...null !== (rx = vx.keptOpenBy) && void 0 !== rx ? rx : []])) return void vx.close();
                const Tx = vx.openButton(),
                  px = Px(Kx.frame, (0, cx.g)().swapSticks),
                  hx = wx(vx) ? px.move : px.look;
                xx !== vx ? (xx = vx, Ex = !Dx(Kx, Tx) || Math.hypot(hx.x, hx.y) >= Bx.F, Hx = !1) : Hx && (Hx = !1, Dx(Kx, Tx) && (Ex = !1)), vx.aim(hx);
                const Zx = (0, ox.j)("menuConfirm"),
                  jx = (0, ox.j)("menuBack");
                return Kx.wasPressed(jx) ? (fx.e.consumeButton(jx), void vx.close()) : Kx.wasPressed(Zx) || Kx.wasPressed(Tx) ? (fx.e.consumeButton(Zx), fx.e.consumeButton(Tx), void vx.commit(!1)) : void(Ex && Dx(Kx, Tx) && (Ex = !1, vx.commit(!0)))
              },
              onDeactivate: () => {
                Hx = null !== xx && nx() === xx, Hx || (xx = null, Ex = !1)
              }
            })
          })(),
          Hx = null;
        return () => {
          xx(), Ex(), null === Hx || void 0 === Hx || Hx()
        }
      }
  },
  42092: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx,
      g: () => fx,
      k: () => ox
    });
    var Kx = Hx(1460),
      rx = Hx(42067);
    const vx = new TextDecoder,
      Bx = new TextEncoder;

    function ox(xx, Ex) {
      const Hx = xx.queries.entityName(Ex);
      if (Hx === rx.Ec) return;
      const Bx = xx.memoryData(xx.scratch(), 4 + Hx, 4, "entity_name's answer");
      if (!Bx) return;
      const ox = Bx.getUint32(0, !0),
        fx = vx.decode(new Uint8Array(Bx.buffer, Bx.byteOffset + 4, Hx));
      return (0, Kx.d)(fx, !1, ox === rx.Hd ? null : ox)
    }

    function fx(xx, Ex, Hx) {
      const Kx = Bx.encode(Hx);
      if (Kx.length > rx.zb) return !1;
      const vx = xx.memoryView(Uint8Array, xx.scratch(), Kx.length, "has_effect's name");
      return !!vx && (vx.set(Kx), 1 === xx.queries.hasEffect(Ex, Kx.length))
    }

    function cx(xx, Ex, Hx, Kx) {
      const Bx = xx.queries.blockData(Ex, Hx, Kx);
      if (Bx === rx.Ec) return;
      const ox = xx.memoryView(Uint8Array, xx.scratch(), Bx, "block_data's answer");
      return ox ? JSON.parse(vx.decode(ox)) : void 0
    }
  },
  42144: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      f: () => vx,
      g: () => rx
    });
    let Kx = null;

    function rx(xx) {
      Kx = xx
    }

    function vx(xx) {
      Kx === xx && (Kx = null)
    }

    function Bx() {
      var xx;
      null === (xx = Kx) || void 0 === xx || xx()
    }
  },
  42079: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      $: () => Zx,
      B: () => Vx,
      D: () => nx,
      F: () => bx,
      G: () => tx,
      J: () => Dx,
      N: () => ux,
      P: () => ax,
      T: () => Yx,
      V: () => Qx,
      Z: () => Xx,
      cb: () => Ix,
      d: () => rx,
      eb: () => dx,
      h: () => gx,
      hb: () => Sx,
      k: () => qx,
      kb: () => Gx,
      lb: () => Rx,
      m: () => Fx,
      o: () => Px,
      s: () => jx,
      w: () => wx,
      z: () => Ax
    });
    var Kx = Hx(3688);
    const rx = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function vx(xx, Ex) {
      return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => Ex(xx))) : xx : Array.from(xx, (xx => Ex(xx)))
    }

    function Bx(xx) {
      if ("string" !== typeof xx) return xx;
      for (let Ex = 0; Ex < xx.length; Ex++) {
        const Hx = xx.charCodeAt(Ex);
        if (Hx >= 55296 && Hx <= 57343) return fx.decode(ox.encode(xx))
      }
      return xx
    }
    const ox = new TextEncoder,
      fx = new TextDecoder;

    function cx(xx) {
      return xx
    }
    let Tx;

    function px(xx) {
      return null === xx || "object" !== typeof xx ? xx : [Bx(xx.policy), Bx(xx.DB)]
    }

    function hx(xx) {
      return null === xx || "object" !== typeof xx ? xx : [vx(xx.pH, cx), vx(xx.hT, cx)]
    }

    function Px(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.TT), Bx(Ex.pT)];
      var Ex
    }

    function Zx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.id, Ex.Eo];
      var Ex
    }

    function jx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.KE, Bx(Ex.rE), Ex.vE, Bx(Ex.cE), Ex.PE, Ex.ZE, Ex.Jo, Bx(Ex.eo), Bx(Ex.mo)];
      var Ex
    }

    function Yx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.oT, cx), Ex.fT];
      var Ex
    }

    function Sx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.WB, (xx => Bx(xx))), Bx(Ex.iB), Ex.zB];
      var Ex
    }

    function dx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.zT, cx), Bx(Ex.NT), Bx(Ex.CT), Ex.sT];
      var Ex
    }

    function Gx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nH), Bx(Ex.wH)];
      var Ex
    }

    function ux(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.JB)];
      var Ex
    }

    function ax(xx) {
      return Bx(xx)
    }

    function Rx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nB), Bx(Ex.wB), Bx(Ex.policy), Bx(Ex.DB), vx(Ex.FB, (xx => Bx(xx)))];
      var Ex
    }

    function tx(xx) {
      return px(xx)
    }

    function Ax(xx) {
      return px(xx)
    }

    function bx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ao)];
      var Ex
    }

    function Qx(xx) {
      return xx
    }

    function nx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ko), Bx(Ex.Mo)];
      var Ex
    }

    function wx(xx) {
      return Bx(xx)
    }

    function Dx(xx) {
      return hx(xx)
    }

    function Fx(xx) {
      return hx(xx)
    }

    function Xx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.Fo)];
      var Ex
    }

    function qx(xx) {
      return (Tx ??= (0, Kx.h)().map((xx => xx.name)), Tx).map((Ex => {
        return "string" === typeof(Hx = xx[Ex]) ? Bx(Hx) : vx(Hx, cx);
        var Hx
      }))
    }

    function gx(xx) {
      return Bx(xx)
    }

    function Vx(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.LB), Bx(Ex.OB)];
      var Ex
    }

    function Ix(xx) {
      return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.PT, Ex.ZT, Ex.jT];
      var Ex
    }
  },
  40937: (xx, Ex, Hx) => {
    function Kx(xx) {
      return xx.includes("Leaf Bed")
    }

    function rx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Kx(xx)
    }

    function vx(xx) {
      return xx.includes(" Strongbed")
    }

    function Bx(xx) {
      return Kx(xx) || rx(xx) || vx(xx)
    }
    Hx.d(Ex, {
      d: () => Bx,
      h: () => Kx,
      k: () => vx,
      n: () => rx
    })
  },
  40932: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox
    });
    var Kx = Hx(40937),
      rx = Hx(12047);
    let vx = null;

    function Bx() {
      if (null !== vx) return vx;
      const xx = [],
        Ex = [],
        Hx = [],
        Bx = [];
      for (const vx of Object.keys(rx.o))(0, Kx.h)(vx) ? xx.push(vx) : (0, Kx.n)(vx) && Ex.push(vx), (0, Kx.k)(vx) && Hx.push(vx), (vx.includes(" Bed Head") || vx.includes(" Strongbed Head")) && Bx.push(vx);
      return vx = {
        leafBeds: xx,
        woolBeds: Ex,
        strongBeds: Hx,
        beds: [...xx, ...Ex, ...Hx],
        bedHeads: Bx
      }, vx
    }
    const ox = {
      get leafBeds() {
        return Bx().leafBeds
      },
      get woolBeds() {
        return Bx().woolBeds
      },
      get strongBeds() {
        return Bx().strongBeds
      },
      get beds() {
        return Bx().beds
      },
      get bedHeads() {
        return Bx().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42141: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      e: () => ox
    });
    var Kx = Hx(468),
      rx = Hx(12135);
    const vx = new Set(rx.r),
      Bx = new Map;

    function ox(xx, Ex) {
      let Hx = Bx.get(Ex);
      void 0 === Hx && (Hx = new Map, Bx.set(Ex, Hx));
      let rx = Hx.get(xx);
      return void 0 === rx && (rx = `${xx}${(0,Kx.u)(Ex)}`, Hx.set(xx, rx)), rx
    }
  },
  8841: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      h: () => rx,
      j: () => fx,
      n: () => vx,
      p: () => cx,
      r: () => Kx,
      v: () => ox
    });
    let Kx = function(xx) {
        return xx[xx.DEFAULT = 0] = "DEFAULT", xx[xx.BOAT = 1] = "BOAT", xx[xx.GLIDER = 2] = "GLIDER", xx[xx.BALLOON = 3] = "BALLOON", xx[xx.SLEEPING = 4] = "SLEEPING", xx[xx.RIDING_MOB = 5] = "RIDING_MOB", xx[xx.CAR = 6] = "CAR", xx[xx.HOVERCRAFT = 7] = "HOVERCRAFT", xx
      }({}),
      rx = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.OBSIDIAN = 1] = "OBSIDIAN", xx[xx.SPEED = 2] = "SPEED", xx
      }({}),
      vx = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.IRON = 1] = "IRON", xx[xx.GOLD = 2] = "GOLD", xx[xx.DIAMOND = 3] = "DIAMOND", xx
      }({}),
      Bx = function(xx) {
        return xx[xx.YELLOW = 0] = "YELLOW", xx[xx.WHITE = 1] = "WHITE", xx[xx.RED = 2] = "RED", xx[xx.PURPLE = 3] = "PURPLE", xx[xx.PINK = 4] = "PINK", xx[xx.ORANGE = 5] = "ORANGE", xx[xx.MAGENTA = 6] = "MAGENTA", xx[xx.LIME = 7] = "LIME", xx[xx.LIGHT_GRAY = 8] = "LIGHT_GRAY", xx[xx.LIGHT_BLUE = 9] = "LIGHT_BLUE", xx[xx.GREEN = 10] = "GREEN", xx[xx.GRAY = 11] = "GRAY", xx[xx.CYAN = 12] = "CYAN", xx[xx.BROWN = 13] = "BROWN", xx[xx.BLUE = 14] = "BLUE", xx[xx.BLACK = 15] = "BLACK", xx
      }({}),
      ox = function(xx) {
        return xx[xx.ROTATION_1 = 0] = "ROTATION_1", xx[xx.ROTATION_2 = 1] = "ROTATION_2", xx[xx.ROTATION_3 = 2] = "ROTATION_3", xx[xx.ROTATION_4 = 3] = "ROTATION_4", xx
      }({}),
      fx = function(xx) {
        return xx[xx.KART = 0] = "KART", xx[xx.OFF_ROADER = 1] = "OFF_ROADER", xx[xx.CAR = 2] = "CAR", xx[xx.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", xx[xx.ARMORED_CAR = 4] = "ARMORED_CAR", xx[xx.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", xx[xx.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", xx[xx.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", xx
      }({});
    Kx.DEFAULT, Kx.BOAT, rx.SPEED, Kx.GLIDER, vx.DIAMOND, Kx.BALLOON, Bx.BLACK, Kx.SLEEPING, ox.ROTATION_4, Kx.RIDING_MOB, Kx.CAR, fx.MOONSTONE_MINING_DRILL, Kx.HOVERCRAFT;
    let cx = function(xx) {
      return xx[xx.NORMAL = 0] = "NORMAL", xx[xx.GLIDING = 1] = "GLIDING", xx[xx.FLOATING = 2] = "FLOATING", xx
    }({})
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);