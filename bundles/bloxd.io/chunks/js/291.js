export const id = 291;
export const ids = [291];
export const modules = {
  40487: (xx, px, gx) => {
    gx.d(px, {
      b: () => qx,
      e: () => Yx
    });
    var Zx = gx(3629),
      Px = gx(1764),
      Ux = gx(74),
      bx = gx(8539),
      Fx = gx(3598),
      fx = gx(1540),
      zx = gx(2406),
      kx = gx(2357),
      sx = gx(1770),
      ax = gx(1429),
      wx = gx(40490),
      Nx = gx(1352),
      lx = gx.n(Nx),
      Ix = gx(1620),
      cx = gx(1693),
      vx = gx(1511),
      dx = gx(1526);
    const Yx = "SleepingOverlay";

    function qx() {
      const {
        t: xx
      } = (0, ax.D)(), [px, gx] = (0, Ux.useState)(!1), [Nx, qx] = (0, Ux.useState)(null), [nx, ox] = (0, Ux.useState)(1), [Lx, Tx] = (0, Ux.useState)(!1), [Cx, Hx] = (0, Ux.useState)(!1), Bx = (0, Ux.useRef)(0), ex = (0, Ux.useRef)(!1), Xx = (0, Ux.useRef)(!1), yx = (0, Ux.useRef)(), Dx = (0, Ux.useRef)(null);

      function Jx() {
        const xx = null !== Nx && void 0 !== Nx ? Nx : "Rested Speed";
        zx.gameBridge.send("wakeUp", Cx ? xx : null), Dx.current = null, gx(!1), qx(null), ox(1), Tx(!1), Hx(!1)
      }

      function Qx() {
        return !Lx && (Jx(), !0)
      }
      return (0, Px.g)("PlayerPhysicsTypeUpdate", (xx => {
        xx !== Dx.current && (Dx.current = xx, xx === bx.s.SLEEPING ? (Xx.current || (Bx.current = zx.gameBridge.lookup("cameraZoom", null), Xx.current = !0), ex.current = !0, zx.gameBridge.send("setCameraZoom", 3), gx(!0), ox(function() {
          for (const xx of zx.gameBridge.lookup("blocksStandingOn", null)) {
            if (wx.d.leafBeds.includes(xx)) return console.log(`Found leaf bed: ${xx}`), 1;
            if (wx.d.woolBeds.includes(xx)) return console.log(`Found woold bed: ${xx}`), 2;
            if (wx.d.strongBeds.includes(xx)) return console.log(`Found strong bed ${xx}`), 3
          }
          return 1
        }())) : (Xx.current = !1, gx(!1), qx(null), ox(1)))
      })), (0, Ux.useEffect)((() => () => {
        (0, fx.q)(Yx)
      }), []), (0, Ux.useEffect)((() => {
        px ? (0, fx.u)(Yx) : ((0, fx.q)(Yx), ex.current && (zx.gameBridge.send("setCameraZoom", Bx.current), ex.current = !1))
      }), [px]), (0, vx.s)("overlay", yx, Qx, px), (0, dx.jsx)(Zx.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: px,
        timeout: 300,
        nodeRef: yx,
        unmountOnExit: !0,
        children: (0, dx.jsx)("div", {
          ref: yx,
          onClick: xx => {
            Qx() && xx.stopPropagation()
          },
          children: (0, dx.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, dx.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Fx.f.map((px => (0, dx.jsxs)(hx, {
                restedEffect: px,
                Lb: Nx,
                setChosenRestedEffect: qx,
                children: [(0, dx.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, dx.jsx)(kx.e, {
                    text: [{
                      icon: px
                    }]
                  }), Fx.e[px].shortName]
                }), (0, dx.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: xx(Fx.e[px].description, {
                    time: Fx.e[px].effectLevelDurations[nx] / 6e4
                  })
                })]
              }, px)))
            }), (0, dx.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, dx.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, dx.jsxs)(sx.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: xx => {
                  Cx ? Jx() : (Tx(!0), (0, Ix.R)((() => {
                    Tx(!1), Hx(!0)
                  }), !0)), xx.stopPropagation()
                },
                loading: Lx,
                children: [!Cx && (0, dx.jsxs)(dx.Fragment, {
                  children: [(0, dx.jsx)(cx.b, {
                    name: "film"
                  }), " ", xx("classicGame:watchAdToGetRestedPerk")]
                }), Cx && xx("classicGame:wakeUp")]
              }), (0, dx.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, dx.jsx)("div", {
                  className: lx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === nx
                  }),
                  children: (0, dx.jsx)(kx.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, dx.jsx)("div", {
                  className: lx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === nx
                  }),
                  children: (0, dx.jsx)(kx.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, dx.jsx)("div", {
                  className: lx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === nx
                  }),
                  children: (0, dx.jsx)(kx.e, {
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
    const hx = (0, Ux.memo)((function(xx) {
      let {
        children: px,
        restedEffect: gx,
        Lb: Zx,
        setChosenRestedEffect: Px
      } = xx;
      return gx === Zx ? (0, dx.jsx)(sx.p, {
        onClick: xx => {
          xx.stopPropagation()
        },
        children: px
      }) : (0, dx.jsx)(sx.j, {
        onClick: xx => {
          Px(gx), xx.stopPropagation()
        },
        children: px
      })
    }))
  },
  44662: (xx, px, gx) => {
    gx.d(px, {
      d: () => Rx
    });
    var Zx = gx(24),
      Px = gx(32),
      Ux = gx(5723),
      bx = gx(475),
      Fx = gx(1980),
      fx = gx(10494),
      zx = gx(5735),
      kx = gx(11036),
      sx = gx(10531),
      ax = gx(10506),
      wx = gx(10534),
      Nx = gx(1715),
      lx = gx(2078),
      Ix = gx(10542),
      cx = gx(10996),
      vx = gx(11151),
      dx = gx(11051),
      Yx = gx(11160),
      qx = gx(2406),
      hx = gx(10485),
      nx = gx(11091),
      ox = gx(11083),
      Lx = gx(11043);
    class Tx {
      constructor() {
        this.lostAtMs = null
      }
      update(xx, px) {
        return xx ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= px, px - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Cx {
      constructor(xx, px) {
        this.press = xx, this.release = px, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(xx, px, gx, Zx) {
        if (xx && null === this.downAtMs) return this.downAtMs = gx, this.latched = Zx, void(this.token = this.press(Zx));
        null !== this.downAtMs && (this.latched ? xx && this.end() : !px && gx - this.downAtMs >= 40 && this.end())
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
    const Hx = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Bx = xx => {
        let px = null;
        const gx = new Lx.c,
          Zx = () => {
            px && (((xx, px, gx) => {
              switch (gx.kind) {
                case "reload":
                  return void px.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void px.specialActionUp(gx.action);
                case "customButton":
                  return void qx.gameBridge.send("pressCustomButton", {
                    id: gx.id,
                    down: !1
                  });
                case "touchButton":
                  xx.pressTouchButton(!1)
              }
            })(xx, px.bodies, px.action), px = null)
          },
          Ux = (gx, Px, Ux, bx) => {
            Zx(), px = {
              action: Px,
              bodies: gx,
              heldBy: Ux,
              atMs: bx
            }, ((xx, px, gx) => {
              switch (gx.kind) {
                case "reload":
                  return px.reloadGun(), void px.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void px.specialActionDown(gx.action);
                case "customButton":
                  return void qx.gameBridge.send("pressCustomButton", {
                    id: gx.id,
                    down: !0
                  });
                case "touchButton":
                  xx.pressTouchButton(!0)
              }
            })(xx, gx, Px)
          };
        return {
          update: (bx, Fx, zx, kx) => {
            var ax;
            const wx = (0, nx.j)(xx.contextActionInputs()),
              Nx = null !== (ax = wx[0]) && void 0 !== ax ? ax : Hx;
            (0, ox.b)((0, nx.d)(Nx) ? Nx : null);
            const lx = (0, nx.b)(wx);
            (0, ox.c)(lx);
            const Ix = (0, fx.j)("actionButton");
            if (lx) {
              const xx = gx.update(Fx.wasPressed(Ix), Fx.isHeld(Ix), zx, kx);
              "tap" === xx ? Ux(bx, Nx, [Ix], zx) : "hold" === xx && (sx.d.consumeButton(Ix), Px.m.Ak(Yx.i, wx))
            } else gx.release(), Fx.wasPressed(Ix) && Ux(bx, Nx, [Ix], zx);
            px && zx - px.atMs >= 40 && !px.heldBy.some((xx => (0, hx.J)(Fx.frame.values, xx))) && Zx()
          },
          pressPicked: (xx, px) => {
            Ux(xx, px, [(0, fx.j)("menuConfirm"), (0, fx.j)("actionButton")], performance.now())
          },
          release: () => {
            gx.release(), Zx(), (0, ox.b)(null), (0, ox.c)(!1)
          }
        }
      };
    var ex = gx(10477);
    var Xx = gx(44659),
      yx = gx(11103),
      Dx = gx(3903),
      Jx = gx(10523),
      Qx = gx(11193);
    var Kx = gx(44653),
      Wx = gx(11196),
      tx = gx(44668),
      Ox = gx(11182),
      Vx = gx(11111),
      Mx = gx(11114),
      Gx = gx(11117);
    class Sx {
      constructor(xx) {
        this.bodies = xx, this.gesture = new Lx.c, this.zoomBodies = null
      }
      update(xx, px, gx, Zx, Px) {
        if (!Px) return this.release(), xx.wasPressed(px);
        if (null !== this.zoomBodies) return xx.isHeld(px) || this.endZoom(), !1;
        const Ux = this.gesture.update(xx.wasPressed(px), xx.isHeld(px), gx, Zx);
        return "hold" === Ux && xx.isHeld(px) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Ux
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var xx;
        null === (xx = this.zoomBodies) || void 0 === xx || xx.zoom(!1), this.zoomBodies = null
      }
    }
    var ux = gx(11004),
      ix = gx(11065);
    const rx = () => ux.b[(0, ax.h)().tapHoldTime].wheelMs,
      mx = () => ((0, kx.b)(), (0, ix.b)("controllerMenuKey")),
      Ex = (xx, px, gx) => new Cx((gx => {
        const Zx = xx.bodies();
        return {
          bodies: Zx,
          press: px(Zx, gx)
        }
      }), (xx => {
        let {
          bodies: px,
          press: Zx
        } = xx;
        gx(px, Zx)
      })),
      jx = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Rx = xx => {
        const px = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let gx = jx;
        const kx = new tx.d,
          qx = Px.m.subscribe("appManagerUpdated|activeInputDevice", (px => {
            xx.deviceChanged(px)
          }));
        let nx = null,
          ox = 0;
        const Cx = () => {
          nx = null, (0, Vx.d)(null)
        };
        let Hx = !1;
        const ix = new Tx,
          Rx = xx.look,
          Ax = new Lx.c,
          xp = new Lx.c,
          pp = Bx(xx),
          gp = Px.m.subscribe(Yx.m, (px => {
            pp.pressPicked(xx.bodies(), px)
          })),
          Zp = Ex(xx, ((xx, px) => xx.primaryFireDown(!px)), ((xx, px) => {
            xx.primaryFireUp(px)
          })),
          Pp = Ex(xx, (xx => xx.altFireDown()), ((xx, px) => {
            xx.altFireUp(px)
          }));
        let Up = !1,
          bp = -1 / 0,
          Fp = !1,
          fp = !1;
        const zp = (0, cx.b)(hx._),
          kp = (0, cx.b)(hx._),
          sp = new Lx.c;
        let ap = !1;
        const wp = new Sx((() => xx.bodies())),
          Np = () => {
            zp.reset(), kp.reset(), sp.release(), wp.release(), (0, Gx.g)(!1), Rx.release(), Zp.cancel(), (0, Mx.h)(!1), Pp.cancel(), pp.release(), Ax.release(), xp.release(), Cx()
          },
          lp = function() {
            let Zx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Np(), Fp = !1, Zx || (Up = !1, gx = jx, Object.assign(px, {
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
        let Ip = !1;
        const cp = function(Zx, Ux, bx) {
            let Fx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Nx.i)()) return void(Ip || (Ip = !0, Up = !1, xx.stopMoving()));
            Ip = !1;
            const zx = (0, ax.h)(),
              sx = (0, Kx.d)(Ux, zx.moveDeadzone),
              wx = (0, fx.j)("sprint");
            gx = (0, Kx.r)(gx, {
              sprintPressed: Zx.wasPressed(wx),
              magnitude: sx.magnitude,
              autoSprint: zx.autoSprint,
              nowMs: bx
            }), px.running = gx.running, px.sprintHeld = Zx.isHeld(wx), px.x = sx.x, px.y = sx.y, px.magnitude = sx.speed, px.headingOffset = sx.headingOffset, sx.magnitude > 0 && (!Up || bx - bp >= 1e3) && (bp = bx, Px.m.Ak("stickMoved")), Up = sx.magnitude > 0;
            const lx = (0, fx.j)("jump");
            if (px.jumpHeld = Zx.isHeld(lx), px.jumpPressed = Zx.wasPressed(lx), px.jumpPressed && xx.bodies().jumpDown(), Fx) return void xx.move(px, null);
            const Ix = (0, fx.j)("sneak"),
              cx = kx.filter({
                sneakHeld: Zx.isHeld(Ix),
                sneakPressed: Zx.wasPressed(Ix),
                sneakTogglePressed: wp.update(Zx, (0, fx.j)("sneakToggle"), bx, rx(), xx.zoomAllowed())
              }, bx);
            xx.move(px, {
              ...cx,
              mode: zx.sneakMode
            })
          },
          vp = (xx, px) => {
            const gx = (0, fx.j)("chat");
            if ("off" === (0, ax.h)().quickChat) return void(xx.wasPressed(gx) && (sx.d.consumeButton(gx), Px.m.Ak(yx.e)));
            const Zx = Ax.update(xx.wasPressed(gx), xx.isHeld(gx), px, rx());
            "tap" === Zx || "hold" === Zx && null === (0, lx.b)() ? Px.m.Ak(yx.e) : "hold" === Zx && (sx.d.consumeButton(gx), Px.m.Ak(dx.m))
          },
          dp = (px, gx) => {
            ((xx, px) => {
              const gx = (0, vx.c)(),
                Zx = (0, fx.j)("emoteWheel");
              if ("wheel" === (0, ax.h)().emoteButton) return xx.wasPressed(Zx) && (sx.d.consumeButton(Zx), Px.m.Ak("requestEmoteWheelPadOpen", !0)), (0, vx.c)() !== gx;
              const Ux = xp.update(xx.wasPressed(Zx), xx.isHeld(Zx), px, rx());
              return "tap" === Ux ? Px.m.Ak("requestEmoteRepeatLast") : "hold" === Ux && (sx.d.consumeButton(Zx), Px.m.Ak("requestEmoteWheelPadOpen", !1)), (0, vx.c)() !== gx
            })(px, gx) || vp(px, gx), px.wasPressed((0, fx.j)("inventory")) && (sx.d.consumeButton((0, fx.j)("inventory")), (0, Fx.P)(mx(), "inventory", xx.hasFullInventory())), px.wasPressed((0, fx.j)("pause")) && (sx.d.consumeButton((0, fx.j)("pause")), (0, zx.b)() === bx.k.SOCIAL ? (0, Fx.N)(mx(), bx.k.SOCIAL) : (0, Fx.j)(mx())), px.wasPressed((0, fx.j)("leaderboard")) && !(0, Ux.g)() && (sx.d.consumeButton((0, fx.j)("leaderboard")), ((xx, px) => {
              if ("shop" === (0, Jx.d)()) return Px.m.Ak(Qx.i), void(0, Fx.N)(xx, bx.k.SHOP, !0);
              (0, Fx.S)(xx, px, (0, Dx.w)())
            })(mx(), xx.hasLobbyTab()))
          },
          Yp = (px, gx) => {
            const Zx = xx.bodies();
            ((px, gx) => {
              const Zx = (0, fx.j)("attack"),
                Px = px.wasPressed(Zx);
              Px && !Zp.isLatched() && (Hx = xx.targetsBlock()), Zp.update(Px, px.isHeld(Zx), gx, "toggle" === (0, ax.h)().attackMode), Zp.isLatched() && Hx ? ix.update(xx.targetsBlock(), gx) && Zp.unlatch() : ix.reset(), (0, Mx.h)(Zp.isLatched())
            })(px, gx), Pp.update(px.wasPressed((0, fx.j)("use")), px.isHeld((0, fx.j)("use")), gx, !1), zp.update(px.isHeld((0, fx.j)("hotbarPrevious")), gx) && xx.scrollHotbar(-1), kp.update(px.isHeld((0, fx.j)("hotbarNext")), gx) && xx.scrollHotbar(1), ((px, gx, Zx) => {
              const Px = (0, fx.j)("perspective"),
                Ux = (0, fx.j)("pickBlock"),
                bx = xx.pickBlockAllowed();
              (0, Gx.g)(bx && !ap && xx.targetsBlock());
              const Fx = () => {
                gx.pickBlock() && (ap = !0, (0, Gx.g)(!1))
              };
              if (!bx || Ux !== Px) return sp.release(), px.wasPressed(Px) && gx.swapCameraZoom(), void(bx && px.wasPressed(Ux) && Fx());
              const zx = sp.update(px.wasPressed(Ux), px.isHeld(Ux), Zx, rx());
              "tap" === zx ? Fx() : "hold" === zx && gx.swapCameraZoom()
            })(px, Zx, gx), ((px, gx, Zx) => {
              const Px = (0, fx.j)("drop");
              if (px.wasPressed(Px)) {
                gx.dropItem(!1);
                const xx = (0, ax.h)();
                "off" !== xx.buttonRepeat && (nx = Zx, ox = ux.b[xx.tapHoldTime].dropStackMs, (0, Vx.d)(ox))
              }
              null !== nx && (!px.isHeld(Px) || xx.selectedSlotEmpty() ? Cx() : Zx - nx >= ox && (Cx(), gx.dropItem(!0)))
            })(px, Zx, gx), pp.update(Zx, px, gx, rx()), dp(px, gx)
          },
          qp = sx.d.register({
            name: "gameplay",
            isActive: () => {
              const px = Up && "keyboardMouse" === Zx.e.get("activeInputDevice") && !(0, wx.F)(),
                gx = (0, wx.k)() ? [Xx.e] : [];
              return ((0, wx.k)() || px) && (0, Ix.i)(gx) && xx.hasPlayer()
            },
            onFrame: xx => {
              const px = performance.now(),
                gx = (0, ax.h)(),
                Zx = (0, Kx.t)(xx, (0, Kx.i)(gx, (0, fx.j)("pause"), (0, Wx.e)().isSupported())),
                Px = (0, Kx.f)(Zx, gx.swapSticks);
              return (0, wx.k)() ? (Fp = !1, (0, Ix.i)() ? (fp = !1, Rx.update(Px.look, gx, Zx.isHeld((0, fx.j)("use"))), cp(Zx, Px.move, px), void Yp(Zx, px)) : (fp || (fp = !0, kx.lostToPadScreen(), lp()), void vp(Zx, px))) : (Fp || (Np(), Fp = !0), void cp(Zx, Px.move, px))
            },
            onDeactivate: xx => {
              (0, wx.k)() && kx.lostToPadScreen(), lp(xx)
            },
            onPeekFrame: px => {
              (0, wx.k)() && (0, Ix.i)(Xx.h) && xx.hasPlayer() ? cp(px, (0, Kx.f)(px, (0, ax.h)().swapSticks).move, performance.now(), !0) : lp()
            }
          }),
          hp = (0, Xx.g)(xx),
          np = (() => {
            const xx = Px.m.subscribe(ex.d, (xx => {
              !xx && (0, wx.k)() && "inGame" === Zx.e.get("gameState") && Px.m.Ak("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Px.m.unsubscribe(xx)
            }
          })();
        return () => {
          lp(), xx.uninstall(), (0, Ox.g)(!1), (0, Gx.g)(!1), Px.m.unsubscribe(qx), Px.m.unsubscribe(gp), qp(), hp(), np(), Rx.uninstall()
        }
      }
  },
  44659: (xx, px, gx) => {
    gx.d(px, {
      e: () => Nx,
      g: () => Ix,
      h: () => wx
    });
    var Zx = gx(1540),
      Px = gx(5723),
      Ux = gx(11135),
      bx = gx(40487),
      Fx = gx(2126),
      fx = gx(1425),
      zx = gx(10542),
      kx = gx(11051),
      sx = gx(11160);
    const ax = {
        emoteWheel: Ux.i,
        quickChatWheel: kx.c,
        actionWheel: sx.p
      },
      wx = Object.keys(ax),
      Nx = "dead",
      lx = xx => (0, Zx.n)().includes(xx),
      Ix = xx => {
        const px = [(0, zx.n)(Nx, (() => xx.hasPlayer() && xx.isPlayerDead())), (0, zx.n)("sleeping", (() => lx(bx.e))), (0, zx.n)("turnstile", (() => lx(fx.g))), (0, zx.n)("videoAd", Fx.h), (0, zx.n)("replay", (() => (0, Px.g)() || xx.isReplayMode())), (0, zx.n)("freeCamera", (() => xx.isFreeCameraOn())), ...Object.entries(ax).map((xx => {
          let [px, gx] = xx;
          return (0, zx.n)(px, gx)
        }))];
        return () => {
          for (const xx of px) xx()
        }
      }
  },
  44653: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      d: () => fx,
      f: () => Fx,
      i: () => kx,
      m: () => bx,
      q: () => Ux,
      r: () => zx,
      t: () => sx
    });
    var Zx = gx(10485);
    class Px {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(xx, px, gx) {
        const Px = (0, Zx.m)(xx, px.lookDeadzone);
        if (Math.hypot(Px.x, Px.y) < .9 || Math.abs(Px.x) < Math.abs(Px.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = gx);
        const Ux = (bx = px.lookSensitivityX, Math.min(1, 100 / bx));
        var bx;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (gx - this.fullTiltSinceMs - 250 * Ux) / (200 * Ux)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Ux = (xx, px, gx, Px, Ux) => {
        let bx = 1;
        return "boost" === gx.lookCurve ? bx = xx.update(px, gx, Ux) : xx.reset(),
          function(xx, px) {
            let {
              yawBoost: gx = 1,
              aiming: Px = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Ux = (0, Zx.j)((0, Zx.m)(xx, px.lookDeadzone), px.lookCurve),
              bx = 220 * Math.PI / 180,
              Fx = Px ? px.aimLookSensitivity / 100 : 1,
              fx = px.lookSensitivityX / 100 * Fx,
              zx = px.lookSensitivityY / 100 * Fx;
            return {
              yawRadPerSec: Ux.x * bx * fx * gx * (px.invertLookX ? -1 : 1),
              pitchRadPerSec: Ux.y * bx * .7 * zx * (px.invertLookY ? -1 : 1)
            }
          }(px, gx, {
            yawBoost: bx,
            aiming: Px
          })
      },
      bx = (xx, px) => {
        const gx = Math.max(0, Math.min(250, px)) / 1e3;
        return {
          dW: xx.yawRadPerSec * gx,
          DW: xx.pitchRadPerSec * gx
        }
      },
      Fx = (xx, px) => px ? {
        move: xx.rightStick,
        look: xx.leftStick
      } : {
        move: xx.leftStick,
        look: xx.rightStick
      },
      fx = (xx, px) => {
        const gx = (0, Zx.m)(xx, px),
          Px = Math.min(1, Math.hypot(gx.x, gx.y));
        return {
          magnitude: Px,
          speed: Math.min(1, Px / .8),
          headingOffset: 0 === Px ? 0 : Math.atan2(gx.x, -gx.y),
          x: gx.x,
          y: gx.y
        }
      },
      zx = (xx, px) => {
        let {
          sprintPressed: gx,
          magnitude: Zx,
          autoSprint: Px,
          nowMs: Ux
        } = px;
        const bx = gx ? Ux : xx.latchedAtMs,
          Fx = (xx => {
            let {
              running: px,
              magnitude: gx,
              sprintPressed: Zx,
              autoSprint: Px
            } = xx;
            return !(gx < .5) && (!!Zx || !!(Px && gx >= .9) || px)
          })({
            running: xx.running,
            magnitude: Zx,
            sprintPressed: Ux - bx <= 1e3,
            autoSprint: Px
          });
        return {
          running: Fx,
          latchedAtMs: Fx ? -1 / 0 : bx
        }
      },
      kx = (xx, px, gx) => gx && xx.gyroAiming && "button" === xx.gyroActivation && xx.gyroButton !== px ? xx.gyroButton : null,
      sx = (xx, px) => px ? {
        ...xx,
        isHeld: gx => gx !== px && xx.isHeld(gx),
        wasPressed: gx => gx !== px && xx.wasPressed(gx),
        wasReleased: gx => gx !== px && xx.wasReleased(gx),
        value: gx => gx === px ? 0 : xx.value(gx)
      } : xx
  },
  44668: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      h: () => Zx
    });
    const Zx = xx => {
      let {
        mode: px,
        sneakHeld: gx,
        sneakPressed: Zx,
        sneakTogglePressed: Px,
        descending: Ux,
        canCrouch: bx,
        toggled: Fx
      } = xx;
      return bx ? Ux ? {
        crouchHeld: gx,
        toggled: !1
      } : "hold" === px ? {
        crouchHeld: gx,
        toggled: Px ? !Fx : Fx
      } : {
        crouchHeld: !1,
        toggled: Zx || Px ? !Fx : Fx
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class Px {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(xx, px) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = px, this.graceEndsMs = px + 500);
        const gx = px < this.graceEndsMs;
        return gx && (xx.sneakPressed || xx.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, px + 300))), xx.sneakHeld ? gx && xx.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: xx.sneakHeld && !this.ignoringHeld,
          sneakPressed: xx.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: xx.sneakTogglePressed && !gx
        }
      }
    }
  },
  44640: (xx, px, gx) => {
    gx(11196)
  },
  44644: (xx, px, gx) => {
    gx.d(px, {
      c: () => dx
    });
    var Zx = gx(32),
      Px = gx(11135),
      Ux = gx(11144),
      bx = gx(10494),
      Fx = gx(10531),
      fx = gx(10506),
      zx = gx(44653),
      kx = gx(44659),
      sx = gx(10542),
      ax = gx(10485),
      wx = gx(11051),
      Nx = gx(11160);
    const lx = [{
        isOpen: Px.k,
        openButton: () => (0, bx.j)("emoteWheel"),
        aim: xx => {
          Zx.m.Ak("emoteWheelPadAim", xx)
        },
        commit: xx => {
          Zx.m.Ak("requestEmoteWheelPadCommit", xx)
        },
        close: () => {
          Zx.m.Ak("requestEmoteWheelClose")
        }
      }, {
        isOpen: wx.c,
        openButton: () => (0, bx.j)("chat"),
        aim: xx => {
          Zx.m.Ak(wx.f, xx)
        },
        commit: xx => {
          Zx.m.Ak(wx.l, xx)
        },
        close: () => {
          Zx.m.Ak(wx.j)
        },
        keptOpenBy: [kx.e]
      }, {
        isOpen: Nx.p,
        openButton: () => (0, bx.j)("actionButton"),
        aim: xx => {
          Zx.m.Ak(Nx.e, xx)
        },
        commit: xx => {
          Zx.m.Ak(Nx.g, xx)
        },
        close: () => {
          Zx.m.Ak(Nx.f)
        }
      }],
      Ix = () => {
        var xx;
        return null !== (xx = lx.find((xx => xx.isOpen()))) && void 0 !== xx ? xx : null
      },
      cx = xx => (0, bx.I)(xx.openButton()),
      vx = (xx, px) => !(0, ax.J)(xx.frame.values, px),
      dx = () => {
        let xx = null,
          px = !1,
          gx = !1;
        return Fx.d.register({
          name: "wheel",
          isActive: () => null !== Ix(),
          peek: () => {
            const xx = Ix();
            return xx && cx(xx) ? null : {
              over: "gameplay",
              stick: (0, fx.h)().swapSticks ? "right" : "left"
            }
          },
          onFrame: Zx => {
            var Px;
            const ax = Ix();
            if (!ax) return;
            if (null !== (0, sx.e)([...kx.h, ...null !== (Px = ax.keptOpenBy) && void 0 !== Px ? Px : []])) return void ax.close();
            const wx = ax.openButton(),
              Nx = (0, zx.f)(Zx.frame, (0, fx.h)().swapSticks),
              lx = cx(ax) ? Nx.move : Nx.look;
            xx !== ax ? (xx = ax, px = !vx(Zx, wx) || Math.hypot(lx.x, lx.y) >= Ux.B, gx = !1) : gx && (gx = !1, vx(Zx, wx) && (px = !1)), ax.aim(lx);
            const dx = (0, bx.j)("menuConfirm"),
              Yx = (0, bx.j)("menuBack");
            return Zx.wasPressed(Yx) ? (Fx.d.consumeButton(Yx), void ax.close()) : Zx.wasPressed(dx) || Zx.wasPressed(wx) ? (Fx.d.consumeButton(dx), Fx.d.consumeButton(wx), void ax.commit(!1)) : void(px && vx(Zx, wx) && (px = !1, ax.commit(!0)))
          },
          onDeactivate: () => {
            gx = null !== xx && Ix() === xx, gx || (xx = null, px = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);