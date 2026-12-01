export const id = 264;
export const ids = [264];
export const modules = {
  39270: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Px,
      d: () => ax
    });
    var rx = Ox(3386),
      Kx = Ox(1770),
      hx = Ox(64),
      cx = Ox(7781),
      Jx = Ox(3238),
      tx = Ox(1499),
      Sx = Ox(2318),
      Dx = Ox(2290),
      ox = Ox(1778),
      ix = Ox(1360),
      Xx = Ox(39273),
      Ix = Ox(1271),
      jx = Ox.n(Ix),
      Nx = Ox(1595),
      Ax = Ox(1641),
      fx = Ox(1468),
      Tx = Ox(1484);
    const ax = "SleepingOverlay";

    function Px() {
      const {
        t: xx
      } = (0, ix.D)(), [Hx, Ox] = (0, hx.useState)(!1), [Ix, Px] = (0, hx.useState)(null), [Wx, Yx] = (0, hx.useState)(1), [Fx, ux] = (0, hx.useState)(!1), [dx, Gx] = (0, hx.useState)(!1), bx = (0, hx.useRef)(0), Mx = (0, hx.useRef)(!1), Qx = (0, hx.useRef)(!1), mx = (0, hx.useRef)(), sx = (0, hx.useRef)(null);

      function nx() {
        const xx = null !== Ix && void 0 !== Ix ? Ix : "Rested Speed";
        Sx.gameBridge.send("wakeUp", dx ? xx : null), sx.current = null, Ox(!1), Px(null), Yx(1), ux(!1), Gx(!1)
      }

      function lx() {
        return !Fx && (nx(), !0)
      }
      return (0, Kx.e)("PlayerPhysicsTypeUpdate", (xx => {
        xx !== sx.current && (sx.current = xx, xx === cx.s.SLEEPING ? (Qx.current || (bx.current = Sx.gameBridge.lookup("cameraZoom", null), Qx.current = !0), Mx.current = !0, Sx.gameBridge.send("setCameraZoom", 3), Ox(!0), Yx(function() {
          for (const xx of Sx.gameBridge.lookup("blocksStandingOn", null)) {
            if (Xx.e.leafBeds.includes(xx)) return console.log(`Found leaf bed: ${xx}`), 1;
            if (Xx.e.woolBeds.includes(xx)) return console.log(`Found woold bed: ${xx}`), 2;
            if (Xx.e.strongBeds.includes(xx)) return console.log(`Found strong bed ${xx}`), 3
          }
          return 1
        }())) : (Qx.current = !1, Ox(!1), Px(null), Yx(1)))
      })), (0, hx.useEffect)((() => () => {
        (0, tx.u)(ax)
      }), []), (0, hx.useEffect)((() => {
        Hx ? (0, tx.v)(ax) : ((0, tx.u)(ax), Mx.current && (Sx.gameBridge.send("setCameraZoom", bx.current), Mx.current = !1))
      }), [Hx]), (0, fx.m)("overlay", mx, lx, Hx), (0, Tx.jsx)(rx.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Hx,
        timeout: 300,
        nodeRef: mx,
        unmountOnExit: !0,
        children: (0, Tx.jsx)("div", {
          ref: mx,
          onClick: xx => {
            lx() && xx.stopPropagation()
          },
          children: (0, Tx.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Tx.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Jx.k.map((Hx => (0, Tx.jsxs)(zx, {
                restedEffect: Hx,
                gJ: Ix,
                setChosenRestedEffect: Px,
                children: [(0, Tx.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Tx.jsx)(Dx.e, {
                    text: [{
                      icon: Hx
                    }]
                  }), Jx.g[Hx].shortName]
                }), (0, Tx.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: xx(Jx.g[Hx].description, {
                    time: Jx.g[Hx].effectLevelDurations[Wx] / 6e4
                  })
                })]
              }, Hx)))
            }), (0, Tx.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Tx.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Tx.jsxs)(ox.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: xx => {
                  dx ? nx() : (ux(!0), (0, Nx.X)((() => {
                    ux(!1), Gx(!0)
                  }), !0)), xx.stopPropagation()
                },
                loading: Fx,
                children: [!dx && (0, Tx.jsxs)(Tx.Fragment, {
                  children: [(0, Tx.jsx)(Ax.e, {
                    name: "film"
                  }), " ", xx("classicGame:watchAdToGetRestedPerk")]
                }), dx && xx("classicGame:wakeUp")]
              }), (0, Tx.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Tx.jsx)("div", {
                  className: jx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Wx
                  }),
                  children: (0, Tx.jsx)(Dx.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Tx.jsx)("div", {
                  className: jx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Wx
                  }),
                  children: (0, Tx.jsx)(Dx.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Tx.jsx)("div", {
                  className: jx()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Wx
                  }),
                  children: (0, Tx.jsx)(Dx.e, {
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
    const zx = (0, hx.memo)((function(xx) {
      let {
        children: Hx,
        restedEffect: Ox,
        gJ: rx,
        setChosenRestedEffect: Kx
      } = xx;
      return Ox === rx ? (0, Tx.jsx)(ox.l, {
        onClick: xx => {
          xx.stopPropagation()
        },
        children: Hx
      }) : (0, Tx.jsx)(ox.h, {
        onClick: xx => {
          Kx(Ox), xx.stopPropagation()
        },
        children: Hx
      })
    }))
  },
  43311: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => yx
    });
    var rx = Ox(17),
      Kx = Ox(21),
      hx = Ox(5268),
      cx = Ox(390),
      Jx = Ox(1975),
      tx = Ox(9633),
      Sx = Ox(5300),
      Dx = Ox(10170),
      ox = Ox(9663),
      ix = Ox(9647),
      Xx = Ox(9670),
      Ix = Ox(1703),
      jx = Ox(2031),
      Nx = Ox(9672),
      Ax = Ox(10118),
      fx = Ox(10286),
      Tx = Ox(10180),
      ax = Ox(10291),
      Px = Ox(2318),
      zx = Ox(9623),
      Wx = Ox(10211),
      Yx = Ox(10206),
      Fx = Ox(10177);
    class ux {
      constructor() {
        this.lostAtMs = null
      }
      update(xx, Hx) {
        return xx ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Hx, Hx - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class dx {
      constructor(xx, Hx) {
        this.press = xx, this.release = Hx, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(xx, Hx, Ox, rx) {
        if (xx && null === this.downAtMs) return this.downAtMs = Ox, this.latched = rx, void(this.token = this.press(rx));
        null !== this.downAtMs && (this.latched ? xx && this.end() : !Hx && Ox - this.downAtMs >= 40 && this.end())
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
    const Gx = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      bx = xx => {
        let Hx = null;
        const Ox = new Fx.c,
          rx = () => {
            Hx && (((xx, Hx, Ox) => {
              switch (Ox.kind) {
                case "reload":
                  return void Hx.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Hx.specialActionUp(Ox.action);
                case "customButton":
                  return void Px.gameBridge.send("pressCustomButton", {
                    id: Ox.id,
                    down: !1
                  });
                case "touchButton":
                  xx.pressTouchButton(!1)
              }
            })(xx, Hx.bodies, Hx.action), Hx = null)
          },
          hx = (Ox, Kx, hx, cx) => {
            rx(), Hx = {
              action: Kx,
              bodies: Ox,
              heldBy: hx,
              atMs: cx
            }, ((xx, Hx, Ox) => {
              switch (Ox.kind) {
                case "reload":
                  return Hx.reloadGun(), void Hx.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Hx.specialActionDown(Ox.action);
                case "customButton":
                  return void Px.gameBridge.send("pressCustomButton", {
                    id: Ox.id,
                    down: !0
                  });
                case "touchButton":
                  xx.pressTouchButton(!0)
              }
            })(xx, Ox, Kx)
          };
        return {
          update: (cx, Jx, Sx, Dx) => {
            var ix;
            const Xx = (0, Wx.m)(xx.contextActionInputs()),
              Ix = null !== (ix = Xx[0]) && void 0 !== ix ? ix : Gx;
            (0, Yx.c)((0, Wx.i)(Ix) ? Ix : null);
            const jx = (0, Wx.e)(Xx);
            (0, Yx.g)(jx);
            const Nx = (0, tx.j)("actionButton");
            if (jx) {
              const xx = Ox.update(Jx.wasPressed(Nx), Jx.isHeld(Nx), Sx, Dx);
              "tap" === xx ? hx(cx, Ix, [Nx], Sx) : "hold" === xx && (ox.b.consumeButton(Nx), Kx.j.ao(ax.i, Xx))
            } else Ox.release(), Jx.wasPressed(Nx) && hx(cx, Ix, [Nx], Sx);
            Hx && Sx - Hx.atMs >= 40 && !Hx.heldBy.some((xx => (0, zx.J)(Jx.frame.values, xx))) && rx()
          },
          pressPicked: (xx, Hx) => {
            hx(xx, Hx, [(0, tx.j)("menuConfirm"), (0, tx.j)("actionButton")], performance.now())
          },
          release: () => {
            Ox.release(), rx(), (0, Yx.c)(null), (0, Yx.g)(!1)
          }
        }
      };
    var Mx = Ox(9617);
    var Qx = Ox(43303),
      mx = Ox(10219),
      sx = Ox(3663),
      nx = Ox(9661),
      lx = Ox(10333);
    var ex = Ox(43301),
      px = Ox(10338),
      Ex = Ox(43320),
      Rx = Ox(10312),
      Ux = Ox(10222),
      qx = Ox(10224),
      Lx = Ox(10231);
    class Vx {
      constructor(xx) {
        this.bodies = xx, this.gesture = new Fx.c, this.zoomBodies = null
      }
      update(xx, Hx, Ox, rx, Kx) {
        if (!Kx) return this.release(), xx.wasPressed(Hx);
        if (null !== this.zoomBodies) return xx.isHeld(Hx) || this.endZoom(), !1;
        const hx = this.gesture.update(xx.wasPressed(Hx), xx.isHeld(Hx), Ox, rx);
        return "hold" === hx && xx.isHeld(Hx) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === hx
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var xx;
        null === (xx = this.zoomBodies) || void 0 === xx || xx.zoom(!1), this.zoomBodies = null
      }
    }
    var wx = Ox(10125),
      Bx = Ox(10191);
    const Zx = () => wx.d[(0, ix.h)().tapHoldTime].wheelMs,
      gx = () => ((0, Dx.e)(), (0, Bx.c)("controllerMenuKey")),
      Cx = (xx, Hx, Ox) => new dx((Ox => {
        const rx = xx.bodies();
        return {
          bodies: rx,
          press: Hx(rx, Ox)
        }
      }), (xx => {
        let {
          bodies: Hx,
          press: rx
        } = xx;
        Ox(Hx, rx)
      })),
      kx = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      yx = xx => {
        const Hx = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Ox = kx;
        const Dx = new Ex.b,
          Px = Kx.j.subscribe("appManagerUpdated|activeInputDevice", (Hx => {
            xx.deviceChanged(Hx)
          }));
        let Wx = null,
          Yx = 0;
        const dx = () => {
          Wx = null, (0, Ux.g)(null)
        };
        let Gx = !1;
        const Bx = new ux,
          yx = xx.look,
          vx = new Fx.c,
          xH = new Fx.c,
          HH = bx(xx),
          OH = Kx.j.subscribe(ax.l, (Hx => {
            HH.pressPicked(xx.bodies(), Hx)
          })),
          rH = Cx(xx, ((xx, Hx) => xx.primaryFireDown(!Hx)), ((xx, Hx) => {
            xx.primaryFireUp(Hx)
          })),
          KH = Cx(xx, (xx => xx.altFireDown()), ((xx, Hx) => {
            xx.altFireUp(Hx)
          }));
        let hH = !1,
          cH = -1 / 0,
          JH = !1,
          tH = !1;
        const SH = (0, Ax.d)(zx.db),
          DH = (0, Ax.d)(zx.db),
          oH = new Fx.c;
        let iH = !1;
        const XH = new Vx((() => xx.bodies())),
          IH = () => {
            SH.reset(), DH.reset(), oH.release(), XH.release(), (0, Lx.d)(!1), yx.release(), rH.cancel(), (0, qx.e)(!1), KH.cancel(), HH.release(), vx.release(), xH.release(), dx()
          },
          jH = function() {
            let rx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            IH(), JH = !1, rx || (hH = !1, Ox = kx, Object.assign(Hx, {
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
        let NH = !1;
        const AH = function(rx, hx, cx) {
            let Jx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Ix.i)()) return void(NH || (NH = !0, hH = !1, xx.stopMoving()));
            NH = !1;
            const Sx = (0, ix.h)(),
              ox = (0, ex.e)(hx, Sx.moveDeadzone),
              Xx = (0, tx.j)("sprint");
            Ox = (0, ex.o)(Ox, {
              sprintPressed: rx.wasPressed(Xx),
              magnitude: ox.magnitude,
              autoSprint: Sx.autoSprint,
              nowMs: cx
            }), Hx.running = Ox.running, Hx.sprintHeld = rx.isHeld(Xx), Hx.x = ox.x, Hx.y = ox.y, Hx.magnitude = ox.speed, Hx.headingOffset = ox.headingOffset, ox.magnitude > 0 && (!hH || cx - cH >= 1e3) && (cH = cx, Kx.j.ao("stickMoved")), hH = ox.magnitude > 0;
            const jx = (0, tx.j)("jump");
            if (Hx.jumpHeld = rx.isHeld(jx), Hx.jumpPressed = rx.wasPressed(jx), Hx.jumpPressed && xx.bodies().jumpDown(), Jx) return void xx.move(Hx, null);
            const Nx = (0, tx.j)("sneak"),
              Ax = Dx.filter({
                sneakHeld: rx.isHeld(Nx),
                sneakPressed: rx.wasPressed(Nx),
                sneakTogglePressed: XH.update(rx, (0, tx.j)("sneakToggle"), cx, Zx(), xx.zoomAllowed())
              }, cx);
            xx.move(Hx, {
              ...Ax,
              mode: Sx.sneakMode
            })
          },
          fH = (xx, Hx) => {
            const Ox = (0, tx.j)("chat");
            if ("off" === (0, ix.h)().quickChat) return void(xx.wasPressed(Ox) && (ox.b.consumeButton(Ox), Kx.j.ao(mx.e)));
            const rx = vx.update(xx.wasPressed(Ox), xx.isHeld(Ox), Hx, Zx());
            "tap" === rx || "hold" === rx && null === (0, jx.d)() ? Kx.j.ao(mx.e) : "hold" === rx && (ox.b.consumeButton(Ox), Kx.j.ao(Tx.q))
          },
          TH = (Hx, Ox) => {
            ((xx, Hx) => {
              const Ox = (0, fx.d)(),
                rx = (0, tx.j)("emoteWheel");
              if ("wheel" === (0, ix.h)().emoteButton) return xx.wasPressed(rx) && (ox.b.consumeButton(rx), Kx.j.ao("requestEmoteWheelPadOpen", !0)), (0, fx.d)() !== Ox;
              const hx = xH.update(xx.wasPressed(rx), xx.isHeld(rx), Hx, Zx());
              return "tap" === hx ? Kx.j.ao("requestEmoteRepeatLast") : "hold" === hx && (ox.b.consumeButton(rx), Kx.j.ao("requestEmoteWheelPadOpen", !1)), (0, fx.d)() !== Ox
            })(Hx, Ox) || fH(Hx, Ox), Hx.wasPressed((0, tx.j)("inventory")) && (ox.b.consumeButton((0, tx.j)("inventory")), (0, Jx.K)(gx(), "inventory", xx.hasFullInventory())), Hx.wasPressed((0, tx.j)("pause")) && (ox.b.consumeButton((0, tx.j)("pause")), (0, Sx.b)() === cx.m.SOCIAL ? (0, Jx.G)(gx(), cx.m.SOCIAL) : (0, Jx.e)(gx())), Hx.wasPressed((0, tx.j)("leaderboard")) && !(0, hx.e)() && (ox.b.consumeButton((0, tx.j)("leaderboard")), ((xx, Hx) => {
              if ("shop" === (0, nx.c)()) return Kx.j.ao(lx.i), void(0, Jx.G)(xx, cx.m.SHOP, !0);
              (0, Jx.M)(xx, Hx, (0, sx.p)())
            })(gx(), xx.hasLobbyTab()))
          },
          aH = (Hx, Ox) => {
            const rx = xx.bodies();
            ((Hx, Ox) => {
              const rx = (0, tx.j)("attack"),
                Kx = Hx.wasPressed(rx);
              Kx && !rH.isLatched() && (Gx = xx.targetsBlock()), rH.update(Kx, Hx.isHeld(rx), Ox, "toggle" === (0, ix.h)().attackMode), rH.isLatched() && Gx ? Bx.update(xx.targetsBlock(), Ox) && rH.unlatch() : Bx.reset(), (0, qx.e)(rH.isLatched())
            })(Hx, Ox), KH.update(Hx.wasPressed((0, tx.j)("use")), Hx.isHeld((0, tx.j)("use")), Ox, !1), SH.update(Hx.isHeld((0, tx.j)("hotbarPrevious")), Ox) && xx.scrollHotbar(-1), DH.update(Hx.isHeld((0, tx.j)("hotbarNext")), Ox) && xx.scrollHotbar(1), ((Hx, Ox, rx) => {
              const Kx = (0, tx.j)("perspective"),
                hx = (0, tx.j)("pickBlock"),
                cx = xx.pickBlockAllowed();
              (0, Lx.d)(cx && !iH && xx.targetsBlock());
              const Jx = () => {
                Ox.pickBlock() && (iH = !0, (0, Lx.d)(!1))
              };
              if (!cx || hx !== Kx) return oH.release(), Hx.wasPressed(Kx) && Ox.swapCameraZoom(), void(cx && Hx.wasPressed(hx) && Jx());
              const Sx = oH.update(Hx.wasPressed(hx), Hx.isHeld(hx), rx, Zx());
              "tap" === Sx ? Jx() : "hold" === Sx && Ox.swapCameraZoom()
            })(Hx, rx, Ox), ((Hx, Ox, rx) => {
              const Kx = (0, tx.j)("drop");
              if (Hx.wasPressed(Kx)) {
                Ox.dropItem(!1);
                const xx = (0, ix.h)();
                "off" !== xx.buttonRepeat && (Wx = rx, Yx = wx.d[xx.tapHoldTime].dropStackMs, (0, Ux.g)(Yx))
              }
              null !== Wx && (!Hx.isHeld(Kx) || xx.selectedSlotEmpty() ? dx() : rx - Wx >= Yx && (dx(), Ox.dropItem(!0)))
            })(Hx, rx, Ox), HH.update(rx, Hx, Ox, Zx()), TH(Hx, Ox)
          },
          PH = ox.b.register({
            name: "gameplay",
            isActive: () => {
              const Hx = hH && "keyboardMouse" === rx.b.get("activeInputDevice") && !(0, Xx.C)(),
                Ox = (0, Xx.k)() ? [Qx.d] : [];
              return ((0, Xx.k)() || Hx) && (0, Nx.f)(Ox) && xx.hasPlayer()
            },
            onFrame: xx => {
              const Hx = performance.now(),
                Ox = (0, ix.h)(),
                rx = (0, ex.q)(xx, (0, ex.h)(Ox, (0, tx.j)("pause"), (0, px.b)().isSupported())),
                Kx = (0, ex.g)(rx, Ox.swapSticks);
              return (0, Xx.k)() ? (JH = !1, (0, Nx.f)() ? (tH = !1, yx.update(Kx.look, Ox, rx.isHeld((0, tx.j)("use"))), AH(rx, Kx.move, Hx), void aH(rx, Hx)) : (tH || (tH = !0, Dx.lostToPadScreen(), jH()), void fH(rx, Hx))) : (JH || (IH(), JH = !0), void AH(rx, Kx.move, Hx))
            },
            onDeactivate: xx => {
              (0, Xx.k)() && Dx.lostToPadScreen(), jH(xx)
            },
            onPeekFrame: Hx => {
              (0, Xx.k)() && (0, Nx.f)(Qx.f) && xx.hasPlayer() ? AH(Hx, (0, ex.g)(Hx, (0, ix.h)().swapSticks).move, performance.now(), !0) : jH()
            }
          }),
          zH = (0, Qx.e)(xx),
          WH = (() => {
            const xx = Kx.j.subscribe(Mx.b, (xx => {
              !xx && (0, Xx.k)() && "inGame" === rx.b.get("gameState") && Kx.j.ao("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Kx.j.unsubscribe(xx)
            }
          })();
        return () => {
          jH(), xx.uninstall(), (0, Rx.h)(!1), (0, Lx.d)(!1), Kx.j.unsubscribe(Px), Kx.j.unsubscribe(OH), PH(), zH(), WH(), yx.uninstall()
        }
      }
  },
  43303: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ix,
      e: () => Nx,
      f: () => Xx
    });
    var rx = Ox(1499),
      Kx = Ox(5268),
      hx = Ox(10265),
      cx = Ox(39270),
      Jx = Ox(2058),
      tx = Ox(1358),
      Sx = Ox(9672),
      Dx = Ox(10180),
      ox = Ox(10291);
    const ix = {
        emoteWheel: hx.f,
        quickChatWheel: Dx.e,
        actionWheel: ox.o
      },
      Xx = Object.keys(ix),
      Ix = "dead",
      jx = xx => (0, rx.r)().includes(xx),
      Nx = xx => {
        const Hx = [(0, Sx.j)(Ix, (() => xx.hasPlayer() && xx.isPlayerDead())), (0, Sx.j)("sleeping", (() => jx(cx.d))), (0, Sx.j)("turnstile", (() => jx(tx.k))), (0, Sx.j)("videoAd", Jx.e), (0, Sx.j)("replay", (() => (0, Kx.e)() || xx.isReplayMode())), (0, Sx.j)("freeCamera", (() => xx.isFreeCameraOn())), ...Object.entries(ix).map((xx => {
          let [Hx, Ox] = xx;
          return (0, Sx.j)(Hx, Ox)
        }))];
        return () => {
          for (const xx of Hx) xx()
        }
      }
  },
  43301: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      e: () => tx,
      g: () => Jx,
      h: () => Dx,
      j: () => cx,
      k: () => hx,
      o: () => Sx,
      q: () => ox
    });
    var rx = Ox(9623);
    class Kx {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(xx, Hx, Ox) {
        const Kx = (0, rx.m)(xx, Hx.lookDeadzone);
        if (Math.hypot(Kx.x, Kx.y) < .9 || Math.abs(Kx.x) < Math.abs(Kx.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Ox);
        const hx = (cx = Hx.lookSensitivityX, Math.min(1, 100 / cx));
        var cx;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Ox - this.fullTiltSinceMs - 250 * hx) / (200 * hx)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const hx = (xx, Hx, Ox, Kx, hx) => {
        let cx = 1;
        return "boost" === Ox.lookCurve ? cx = xx.update(Hx, Ox, hx) : xx.reset(),
          function(xx, Hx) {
            let {
              yawBoost: Ox = 1,
              aiming: Kx = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const hx = (0, rx.j)((0, rx.m)(xx, Hx.lookDeadzone), Hx.lookCurve),
              cx = 220 * Math.PI / 180,
              Jx = Kx ? Hx.aimLookSensitivity / 100 : 1,
              tx = Hx.lookSensitivityX / 100 * Jx,
              Sx = Hx.lookSensitivityY / 100 * Jx;
            return {
              yawRadPerSec: hx.x * cx * tx * Ox * (Hx.invertLookX ? -1 : 1),
              pitchRadPerSec: hx.y * cx * .7 * Sx * (Hx.invertLookY ? -1 : 1)
            }
          }(Hx, Ox, {
            yawBoost: cx,
            aiming: Kx
          })
      },
      cx = (xx, Hx) => {
        const Ox = Math.max(0, Math.min(250, Hx)) / 1e3;
        return {
          vU: xx.yawRadPerSec * Ox,
          hq: xx.pitchRadPerSec * Ox
        }
      },
      Jx = (xx, Hx) => Hx ? {
        move: xx.rightStick,
        look: xx.leftStick
      } : {
        move: xx.leftStick,
        look: xx.rightStick
      },
      tx = (xx, Hx) => {
        const Ox = (0, rx.m)(xx, Hx),
          Kx = Math.min(1, Math.hypot(Ox.x, Ox.y));
        return {
          magnitude: Kx,
          speed: Math.min(1, Kx / .8),
          headingOffset: 0 === Kx ? 0 : Math.atan2(Ox.x, -Ox.y),
          x: Ox.x,
          y: Ox.y
        }
      },
      Sx = (xx, Hx) => {
        let {
          sprintPressed: Ox,
          magnitude: rx,
          autoSprint: Kx,
          nowMs: hx
        } = Hx;
        const cx = Ox ? hx : xx.latchedAtMs,
          Jx = (xx => {
            let {
              running: Hx,
              magnitude: Ox,
              sprintPressed: rx,
              autoSprint: Kx
            } = xx;
            return !(Ox < .5) && (!!rx || !!(Kx && Ox >= .9) || Hx)
          })({
            running: xx.running,
            magnitude: rx,
            sprintPressed: hx - cx <= 1e3,
            autoSprint: Kx
          });
        return {
          running: Jx,
          latchedAtMs: Jx ? -1 / 0 : cx
        }
      },
      Dx = (xx, Hx, Ox) => Ox && xx.gyroAiming && "button" === xx.gyroActivation && xx.gyroButton !== Hx ? xx.gyroButton : null,
      ox = (xx, Hx) => Hx ? {
        ...xx,
        isHeld: Ox => Ox !== Hx && xx.isHeld(Ox),
        wasPressed: Ox => Ox !== Hx && xx.wasPressed(Ox),
        wasReleased: Ox => Ox !== Hx && xx.wasReleased(Ox),
        value: Ox => Ox === Hx ? 0 : xx.value(Ox)
      } : xx
  },
  43320: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      f: () => rx
    });
    const rx = xx => {
      let {
        mode: Hx,
        sneakHeld: Ox,
        sneakPressed: rx,
        sneakTogglePressed: Kx,
        descending: hx,
        canCrouch: cx,
        toggled: Jx
      } = xx;
      return cx ? hx ? {
        crouchHeld: Ox,
        toggled: !1
      } : "hold" === Hx ? {
        crouchHeld: Ox,
        toggled: Kx ? !Jx : Jx
      } : {
        crouchHeld: !1,
        toggled: rx || Kx ? !Jx : Jx
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class Kx {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(xx, Hx) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Hx, this.graceEndsMs = Hx + 500);
        const Ox = Hx < this.graceEndsMs;
        return Ox && (xx.sneakPressed || xx.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Hx + 300))), xx.sneakHeld ? Ox && xx.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: xx.sneakHeld && !this.ignoringHeld,
          sneakPressed: xx.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: xx.sneakTogglePressed && !Ox
        }
      }
    }
  },
  43290: (xx, Hx, Ox) => {
    Ox(10338)
  },
  43298: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Tx
    });
    var rx = Ox(21),
      Kx = Ox(10265),
      hx = Ox(10281),
      cx = Ox(9633),
      Jx = Ox(9663),
      tx = Ox(9647),
      Sx = Ox(43301),
      Dx = Ox(43303),
      ox = Ox(9672),
      ix = Ox(9623),
      Xx = Ox(10180),
      Ix = Ox(10291);
    const jx = [{
        isOpen: Kx.i,
        openButton: () => (0, cx.j)("emoteWheel"),
        aim: xx => {
          rx.j.ao("emoteWheelPadAim", xx)
        },
        commit: xx => {
          rx.j.ao("requestEmoteWheelPadCommit", xx)
        },
        close: () => {
          rx.j.ao("requestEmoteWheelClose")
        }
      }, {
        isOpen: Xx.e,
        openButton: () => (0, cx.j)("chat"),
        aim: xx => {
          rx.j.ao(Xx.h, xx)
        },
        commit: xx => {
          rx.j.ao(Xx.o, xx)
        },
        close: () => {
          rx.j.ao(Xx.k)
        },
        keptOpenBy: [Dx.d]
      }, {
        isOpen: Ix.o,
        openButton: () => (0, cx.j)("actionButton"),
        aim: xx => {
          rx.j.ao(Ix.b, xx)
        },
        commit: xx => {
          rx.j.ao(Ix.f, xx)
        },
        close: () => {
          rx.j.ao(Ix.e)
        }
      }],
      Nx = () => {
        var xx;
        return null !== (xx = jx.find((xx => xx.isOpen()))) && void 0 !== xx ? xx : null
      },
      Ax = xx => (0, cx.H)(xx.openButton()),
      fx = (xx, Hx) => !(0, ix.J)(xx.frame.values, Hx),
      Tx = () => {
        let xx = null,
          Hx = !1,
          Ox = !1;
        return Jx.b.register({
          name: "wheel",
          isActive: () => null !== Nx(),
          peek: () => {
            const xx = Nx();
            return xx && Ax(xx) ? null : {
              over: "gameplay",
              stick: (0, tx.h)().swapSticks ? "right" : "left"
            }
          },
          onFrame: rx => {
            var Kx;
            const ix = Nx();
            if (!ix) return;
            if (null !== (0, ox.c)([...Dx.f, ...null !== (Kx = ix.keptOpenBy) && void 0 !== Kx ? Kx : []])) return void ix.close();
            const Xx = ix.openButton(),
              Ix = (0, Sx.g)(rx.frame, (0, tx.h)().swapSticks),
              jx = Ax(ix) ? Ix.move : Ix.look;
            xx !== ix ? (xx = ix, Hx = !fx(rx, Xx) || Math.hypot(jx.x, jx.y) >= hx.E, Ox = !1) : Ox && (Ox = !1, fx(rx, Xx) && (Hx = !1)), ix.aim(jx);
            const Tx = (0, cx.j)("menuConfirm"),
              ax = (0, cx.j)("menuBack");
            return rx.wasPressed(ax) ? (Jx.b.consumeButton(ax), void ix.close()) : rx.wasPressed(Tx) || rx.wasPressed(Xx) ? (Jx.b.consumeButton(Tx), Jx.b.consumeButton(Xx), void ix.commit(!1)) : void(Hx && fx(rx, Xx) && (Hx = !1, ix.commit(!0)))
          },
          onDeactivate: () => {
            Ox = null !== xx && Nx() === xx, Ox || (xx = null, Hx = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);