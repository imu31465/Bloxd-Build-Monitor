export const id = 257;
export const ids = [257];
export const modules = {
  38386: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => jX,
      d: () => uX
    });
    var fX = CX(3068),
      aX = CX(1585),
      nX = CX(58),
      AX = CX(7402),
      oX = CX(3049),
      iX = CX(1385),
      LX = CX(2140),
      cX = CX(2113),
      dX = CX(1590),
      hX = CX(1275),
      PX = CX(38391),
      GX = CX(1189),
      NX = CX.n(GX),
      eX = CX(1445),
      bX = CX(1482),
      QX = CX(1356),
      TX = CX(1373);
    const uX = "SleepingOverlay";

    function jX() {
      const {
        t: XX
      } = (0, hX.E)(), [RX, CX] = (0, nX.useState)(!1), [GX, jX] = (0, nX.useState)(null), [zX, WX] = (0, nX.useState)(1), [ZX, JX] = (0, nX.useState)(!1), [pX, BX] = (0, nX.useState)(!1), VX = (0, nX.useRef)(0), MX = (0, nX.useRef)(!1), UX = (0, nX.useRef)(!1), FX = (0, nX.useRef)(), xX = (0, nX.useRef)(null);

      function yX() {
        const XX = null !== GX && void 0 !== GX ? GX : "Rested Speed";
        LX.gameBridge.send("wakeUp", pX ? XX : null), xX.current = null, CX(!1), jX(null), WX(1), JX(!1), BX(!1)
      }

      function kX() {
        return !ZX && (yX(), !0)
      }
      return (0, aX.c)("PlayerPhysicsTypeUpdate", (XX => {
        XX !== xX.current && (xX.current = XX, XX === AX.p.SLEEPING ? (UX.current || (VX.current = LX.gameBridge.lookup("cameraZoom", null), UX.current = !0), MX.current = !0, LX.gameBridge.send("setCameraZoom", 3), CX(!0), WX(function() {
          for (const XX of LX.gameBridge.lookup("blocksStandingOn", null)) {
            if (PX.b.leafBeds.includes(XX)) return console.log(`Found leaf bed: ${XX}`), 1;
            if (PX.b.woolBeds.includes(XX)) return console.log(`Found woold bed: ${XX}`), 2;
            if (PX.b.strongBeds.includes(XX)) return console.log(`Found strong bed ${XX}`), 3
          }
          return 1
        }())) : (UX.current = !1, CX(!1), jX(null), WX(1)))
      })), (0, nX.useEffect)((() => () => {
        (0, iX.o)(uX)
      }), []), (0, nX.useEffect)((() => {
        RX ? (0, iX.q)(uX) : ((0, iX.o)(uX), MX.current && (LX.gameBridge.send("setCameraZoom", VX.current), MX.current = !1))
      }), [RX]), (0, QX.q)("overlay", FX, kX, RX), (0, TX.jsx)(fX.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: RX,
        timeout: 300,
        nodeRef: FX,
        unmountOnExit: !0,
        children: (0, TX.jsx)("div", {
          ref: FX,
          onClick: XX => {
            kX() && XX.stopPropagation()
          },
          children: (0, TX.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, TX.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: oX.h.map((RX => (0, TX.jsxs)(SX, {
                restedEffect: RX,
                Pc: GX,
                setChosenRestedEffect: jX,
                children: [(0, TX.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, TX.jsx)(cX.e, {
                    text: [{
                      icon: RX
                    }]
                  }), oX.g[RX].shortName]
                }), (0, TX.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: XX(oX.g[RX].description, {
                    time: oX.g[RX].effectLevelDurations[zX] / 6e4
                  })
                })]
              }, RX)))
            }), (0, TX.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, TX.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, TX.jsxs)(dX.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: XX => {
                  pX ? yX() : (JX(!0), (0, eX.ab)((() => {
                    JX(!1), BX(!0)
                  }), !0)), XX.stopPropagation()
                },
                loading: ZX,
                children: [!pX && (0, TX.jsxs)(TX.Fragment, {
                  children: [(0, TX.jsx)(bX.c, {
                    name: "film"
                  }), " ", XX("classicGame:watchAdToGetRestedPerk")]
                }), pX && XX("classicGame:wakeUp")]
              }), (0, TX.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, TX.jsx)("div", {
                  className: NX()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === zX
                  }),
                  children: (0, TX.jsx)(cX.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, TX.jsx)("div", {
                  className: NX()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === zX
                  }),
                  children: (0, TX.jsx)(cX.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, TX.jsx)("div", {
                  className: NX()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === zX
                  }),
                  children: (0, TX.jsx)(cX.e, {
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
    const SX = (0, nX.memo)((function(XX) {
      let {
        children: RX,
        restedEffect: CX,
        Pc: fX,
        setChosenRestedEffect: aX
      } = XX;
      return CX === fX ? (0, TX.jsx)(dX.n, {
        onClick: XX => {
          XX.stopPropagation()
        },
        children: RX
      }) : (0, TX.jsx)(dX.h, {
        onClick: XX => {
          aX(CX), XX.stopPropagation()
        },
        children: RX
      })
    }))
  },
  42549: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => tX
    });
    var fX = CX(23),
      aX = CX(27),
      nX = CX(4904),
      AX = CX(381),
      oX = CX(1803),
      iX = CX(9368),
      LX = CX(4929),
      cX = CX(9874),
      dX = CX(9398),
      hX = CX(9381),
      PX = CX(9404),
      GX = CX(1539),
      NX = CX(1862),
      eX = CX(9409),
      bX = CX(9841),
      QX = CX(10002),
      TX = CX(9889),
      uX = CX(10006),
      jX = CX(2140),
      SX = CX(9352),
      zX = CX(9907),
      WX = CX(9902),
      ZX = CX(9882);
    class JX {
      constructor() {
        this.lostAtMs = null
      }
      update(XX, RX) {
        return XX ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= RX, RX - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class pX {
      constructor(XX, RX) {
        this.press = XX, this.release = RX, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(XX, RX, CX, fX) {
        if (XX && null === this.downAtMs) return this.downAtMs = CX, this.latched = fX, void(this.token = this.press(fX));
        null !== this.downAtMs && (this.latched ? XX && this.end() : !RX && CX - this.downAtMs >= 40 && this.end())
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
        const XX = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(XX)
      }
    }
    const BX = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      VX = XX => {
        let RX = null;
        const CX = new ZX.b,
          fX = () => {
            RX && (((XX, RX, CX) => {
              switch (CX.kind) {
                case "reload":
                  return void RX.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void RX.specialActionUp(CX.action);
                case "customButton":
                  return void jX.gameBridge.send("pressCustomButton", {
                    id: CX.id,
                    down: !1
                  });
                case "touchButton":
                  XX.pressTouchButton(!1)
              }
            })(XX, RX.bodies, RX.action), RX = null)
          },
          nX = (CX, aX, nX, AX) => {
            fX(), RX = {
              action: aX,
              bodies: CX,
              heldBy: nX,
              atMs: AX
            }, ((XX, RX, CX) => {
              switch (CX.kind) {
                case "reload":
                  return RX.reloadGun(), void RX.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void RX.specialActionDown(CX.action);
                case "customButton":
                  return void jX.gameBridge.send("pressCustomButton", {
                    id: CX.id,
                    down: !0
                  });
                case "touchButton":
                  XX.pressTouchButton(!0)
              }
            })(XX, CX, aX)
          };
        return {
          update: (AX, oX, LX, cX) => {
            var hX;
            const PX = (0, zX.n)(XX.contextActionInputs()),
              GX = null !== (hX = PX[0]) && void 0 !== hX ? hX : BX;
            (0, WX.e)((0, zX.g)(GX) ? GX : null);
            const NX = (0, zX.e)(PX);
            (0, WX.h)(NX);
            const eX = (0, iX.g)("actionButton");
            if (NX) {
              const XX = CX.update(oX.wasPressed(eX), oX.isHeld(eX), LX, cX);
              "tap" === XX ? nX(AX, GX, [eX], LX) : "hold" === XX && (dX.b.consumeButton(eX), aX.j.ed(uX.k, PX))
            } else CX.release(), oX.wasPressed(eX) && nX(AX, GX, [eX], LX);
            RX && LX - RX.atMs >= 40 && !RX.heldBy.some((XX => (0, SX.K)(oX.frame.values, XX))) && fX()
          },
          pressPicked: (XX, RX) => {
            nX(XX, RX, [(0, iX.g)("menuConfirm"), (0, iX.g)("actionButton")], performance.now())
          },
          release: () => {
            CX.release(), fX(), (0, WX.e)(null), (0, WX.h)(!1)
          }
        }
      };
    var MX = CX(9348);
    var UX = CX(42542),
      FX = CX(9924),
      xX = CX(3483),
      yX = CX(9394),
      kX = CX(10039);
    var mX = CX(42537),
      vX = CX(10042),
      KX = CX(42551),
      qX = CX(10021),
      lX = CX(9932),
      YX = CX(9940),
      DX = CX(9949);
    class IX {
      constructor(XX) {
        this.bodies = XX, this.gesture = new ZX.b, this.zoomBodies = null
      }
      update(XX, RX, CX, fX, aX) {
        if (!aX) return this.release(), XX.wasPressed(RX);
        if (null !== this.zoomBodies) return XX.isHeld(RX) || this.endZoom(), !1;
        const nX = this.gesture.update(XX.wasPressed(RX), XX.isHeld(RX), CX, fX);
        return "hold" === nX && XX.isHeld(RX) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === nX
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var XX;
        null === (XX = this.zoomBodies) || void 0 === XX || XX.zoom(!1), this.zoomBodies = null
      }
    }
    var wX = CX(9845),
      HX = CX(9893);
    const sX = () => wX.b[(0, hX.i)().tapHoldTime].wheelMs,
      OX = () => ((0, cX.e)(), (0, HX.c)("controllerMenuKey")),
      gX = (XX, RX, CX) => new pX((CX => {
        const fX = XX.bodies();
        return {
          bodies: fX,
          press: RX(fX, CX)
        }
      }), (XX => {
        let {
          bodies: RX,
          press: fX
        } = XX;
        CX(RX, fX)
      })),
      EX = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      tX = XX => {
        const RX = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let CX = EX;
        const cX = new KX.c,
          jX = aX.j.subscribe("appManagerUpdated|activeInputDevice", (RX => {
            XX.deviceChanged(RX)
          }));
        let zX = null,
          WX = 0;
        const pX = () => {
          zX = null, (0, lX.g)(null)
        };
        let BX = !1;
        const HX = new JX,
          tX = XX.look,
          rX = new ZX.b,
          XR = new ZX.b,
          RR = VX(XX),
          CR = aX.j.subscribe(uX.n, (RX => {
            RR.pressPicked(XX.bodies(), RX)
          })),
          fR = gX(XX, ((XX, RX) => XX.primaryFireDown(!RX)), ((XX, RX) => {
            XX.primaryFireUp(RX)
          })),
          aR = gX(XX, (XX => XX.altFireDown()), ((XX, RX) => {
            XX.altFireUp(RX)
          }));
        let nR = !1,
          AR = -1 / 0,
          oR = !1,
          iR = !1;
        const LR = (0, bX.c)(SX.X),
          cR = (0, bX.c)(SX.X),
          dR = new ZX.b;
        let hR = !1;
        const PR = new IX((() => XX.bodies())),
          GR = () => {
            LR.reset(), cR.reset(), dR.release(), PR.release(), (0, DX.f)(!1), tX.release(), fR.cancel(), (0, YX.e)(!1), aR.cancel(), RR.release(), rX.release(), XR.release(), pX()
          },
          NR = function() {
            let fX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            GR(), oR = !1, fX || (nR = !1, CX = EX, Object.assign(RX, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), XX.stopMoving())
          };
        let eR = !1;
        const bR = function(fX, nX, AX) {
            let oX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, GX.k)()) return void(eR || (eR = !0, nR = !1, XX.stopMoving()));
            eR = !1;
            const LX = (0, hX.i)(),
              dX = (0, mX.f)(nX, LX.moveDeadzone),
              PX = (0, iX.g)("sprint");
            CX = (0, mX.t)(CX, {
              sprintPressed: fX.wasPressed(PX),
              magnitude: dX.magnitude,
              autoSprint: LX.autoSprint,
              nowMs: AX
            }), RX.running = CX.running, RX.sprintHeld = fX.isHeld(PX), RX.x = dX.x, RX.y = dX.y, RX.magnitude = dX.speed, RX.headingOffset = dX.headingOffset, dX.magnitude > 0 && (!nR || AX - AR >= 1e3) && (AR = AX, aX.j.ed("stickMoved")), nR = dX.magnitude > 0;
            const NX = (0, iX.g)("jump");
            if (RX.jumpHeld = fX.isHeld(NX), RX.jumpPressed = fX.wasPressed(NX), RX.jumpPressed && XX.bodies().jumpDown(), oX) return void XX.move(RX, null);
            const eX = (0, iX.g)("sneak"),
              bX = cX.filter({
                sneakHeld: fX.isHeld(eX),
                sneakPressed: fX.wasPressed(eX),
                sneakTogglePressed: PR.update(fX, (0, iX.g)("sneakToggle"), AX, sX(), XX.zoomAllowed())
              }, AX);
            XX.move(RX, {
              ...bX,
              mode: LX.sneakMode
            })
          },
          QR = (XX, RX) => {
            const CX = (0, iX.g)("chat");
            if ("off" === (0, hX.i)().quickChat) return void(XX.wasPressed(CX) && (dX.b.consumeButton(CX), aX.j.ed(FX.d)));
            const fX = rX.update(XX.wasPressed(CX), XX.isHeld(CX), RX, sX());
            "tap" === fX || "hold" === fX && null === (0, NX.e)() ? aX.j.ed(FX.d) : "hold" === fX && (dX.b.consumeButton(CX), aX.j.ed(TX.k))
          },
          TR = (RX, CX) => {
            ((XX, RX) => {
              const CX = (0, QX.d)(),
                fX = (0, iX.g)("emoteWheel");
              if ("wheel" === (0, hX.i)().emoteButton) return XX.wasPressed(fX) && (dX.b.consumeButton(fX), aX.j.ed("requestEmoteWheelPadOpen", !0)), (0, QX.d)() !== CX;
              const nX = XR.update(XX.wasPressed(fX), XX.isHeld(fX), RX, sX());
              return "tap" === nX ? aX.j.ed("requestEmoteRepeatLast") : "hold" === nX && (dX.b.consumeButton(fX), aX.j.ed("requestEmoteWheelPadOpen", !1)), (0, QX.d)() !== CX
            })(RX, CX) || QR(RX, CX), RX.wasPressed((0, iX.g)("inventory")) && (dX.b.consumeButton((0, iX.g)("inventory")), (0, oX.A)(OX(), "inventory", XX.hasFullInventory())), RX.wasPressed((0, iX.g)("pause")) && (dX.b.consumeButton((0, iX.g)("pause")), (0, LX.b)() === AX.p.SOCIAL ? (0, oX.y)(OX(), AX.p.SOCIAL) : (0, oX.j)(OX())), RX.wasPressed((0, iX.g)("leaderboard")) && !(0, nX.d)() && (dX.b.consumeButton((0, iX.g)("leaderboard")), ((XX, RX) => {
              if ("shop" === (0, yX.c)()) return aX.j.ed(kX.i), void(0, oX.y)(XX, AX.p.SHOP, !0);
              (0, oX.D)(XX, RX, (0, xX.l)())
            })(OX(), XX.hasLobbyTab()))
          },
          uR = (RX, CX) => {
            const fX = XX.bodies();
            ((RX, CX) => {
              const fX = (0, iX.g)("attack"),
                aX = RX.wasPressed(fX);
              aX && !fR.isLatched() && (BX = XX.targetsBlock()), fR.update(aX, RX.isHeld(fX), CX, "toggle" === (0, hX.i)().attackMode), fR.isLatched() && BX ? HX.update(XX.targetsBlock(), CX) && fR.unlatch() : HX.reset(), (0, YX.e)(fR.isLatched())
            })(RX, CX), aR.update(RX.wasPressed((0, iX.g)("use")), RX.isHeld((0, iX.g)("use")), CX, !1), LR.update(RX.isHeld((0, iX.g)("hotbarPrevious")), CX) && XX.scrollHotbar(-1), cR.update(RX.isHeld((0, iX.g)("hotbarNext")), CX) && XX.scrollHotbar(1), ((RX, CX, fX) => {
              const aX = (0, iX.g)("perspective"),
                nX = (0, iX.g)("pickBlock"),
                AX = XX.pickBlockAllowed();
              (0, DX.f)(AX && !hR && XX.targetsBlock());
              const oX = () => {
                CX.pickBlock() && (hR = !0, (0, DX.f)(!1))
              };
              if (!AX || nX !== aX) return dR.release(), RX.wasPressed(aX) && CX.swapCameraZoom(), void(AX && RX.wasPressed(nX) && oX());
              const LX = dR.update(RX.wasPressed(nX), RX.isHeld(nX), fX, sX());
              "tap" === LX ? oX() : "hold" === LX && CX.swapCameraZoom()
            })(RX, fX, CX), ((RX, CX, fX) => {
              const aX = (0, iX.g)("drop");
              if (RX.wasPressed(aX)) {
                CX.dropItem(!1);
                const XX = (0, hX.i)();
                "off" !== XX.buttonRepeat && (zX = fX, WX = wX.b[XX.tapHoldTime].dropStackMs, (0, lX.g)(WX))
              }
              null !== zX && (!RX.isHeld(aX) || XX.selectedSlotEmpty() ? pX() : fX - zX >= WX && (pX(), CX.dropItem(!0)))
            })(RX, fX, CX), RR.update(fX, RX, CX, sX()), TR(RX, CX)
          },
          jR = dX.b.register({
            name: "gameplay",
            isActive: () => {
              const RX = nR && "keyboardMouse" === fX.d.get("activeInputDevice") && !(0, PX.E)(),
                CX = (0, PX.l)() ? [UX.b] : [];
              return ((0, PX.l)() || RX) && (0, eX.g)(CX) && XX.hasPlayer()
            },
            onFrame: XX => {
              const RX = performance.now(),
                CX = (0, hX.i)(),
                fX = (0, mX.x)(XX, (0, mX.l)(CX, (0, iX.g)("pause"), (0, vX.b)().isSupported())),
                aX = (0, mX.h)(fX, CX.swapSticks);
              return (0, PX.l)() ? (oR = !1, (0, eX.g)() ? (iR = !1, tX.update(aX.look, CX, fX.isHeld((0, iX.g)("use"))), bR(fX, aX.move, RX), void uR(fX, RX)) : (iR || (iR = !0, cX.lostToPadScreen(), NR()), void QR(fX, RX))) : (oR || (GR(), oR = !0), void bR(fX, aX.move, RX))
            },
            onDeactivate: XX => {
              (0, PX.l)() && cX.lostToPadScreen(), NR(XX)
            },
            onPeekFrame: RX => {
              (0, PX.l)() && (0, eX.g)(UX.f) && XX.hasPlayer() ? bR(RX, (0, mX.h)(RX, (0, hX.i)().swapSticks).move, performance.now(), !0) : NR()
            }
          }),
          SR = (0, UX.e)(XX),
          zR = (() => {
            const XX = aX.j.subscribe(MX.e, (XX => {
              !XX && (0, PX.l)() && "inGame" === fX.d.get("gameState") && aX.j.ed("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              aX.j.unsubscribe(XX)
            }
          })();
        return () => {
          NR(), XX.uninstall(), (0, qX.g)(!1), (0, DX.f)(!1), aX.j.unsubscribe(jX), aX.j.unsubscribe(CR), jR(), SR(), zR(), tX.uninstall()
        }
      }
  },
  42542: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => GX,
      e: () => eX,
      f: () => PX
    });
    var fX = CX(1385),
      aX = CX(4904),
      nX = CX(9978),
      AX = CX(38386),
      oX = CX(1900),
      iX = CX(1270),
      LX = CX(9409),
      cX = CX(9889),
      dX = CX(10006);
    const hX = {
        emoteWheel: nX.f,
        quickChatWheel: cX.b,
        actionWheel: dX.p
      },
      PX = Object.keys(hX),
      GX = "dead",
      NX = XX => (0, fX.m)().includes(XX),
      eX = XX => {
        const RX = [(0, LX.k)(GX, (() => XX.hasPlayer() && XX.isPlayerDead())), (0, LX.k)("sleeping", (() => NX(AX.d))), (0, LX.k)("turnstile", (() => NX(iX.f))), (0, LX.k)("videoAd", oX.e), (0, LX.k)("replay", (() => (0, aX.d)() || XX.isReplayMode())), (0, LX.k)("freeCamera", (() => XX.isFreeCameraOn())), ...Object.entries(hX).map((XX => {
          let [RX, CX] = XX;
          return (0, LX.k)(RX, CX)
        }))];
        return () => {
          for (const XX of RX) XX()
        }
      }
  },
  42537: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      f: () => iX,
      h: () => oX,
      l: () => cX,
      m: () => AX,
      q: () => nX,
      t: () => LX,
      x: () => dX
    });
    var fX = CX(9352);
    class aX {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(XX, RX, CX) {
        const aX = (0, fX.j)(XX, RX.lookDeadzone);
        if (Math.hypot(aX.x, aX.y) < .9 || Math.abs(aX.x) < Math.abs(aX.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = CX);
        const nX = (AX = RX.lookSensitivityX, Math.min(1, 100 / AX));
        var AX;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (CX - this.fullTiltSinceMs - 250 * nX) / (200 * nX)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const nX = (XX, RX, CX, aX, nX) => {
        let AX = 1;
        return "boost" === CX.lookCurve ? AX = XX.update(RX, CX, nX) : XX.reset(),
          function(XX, RX) {
            let {
              yawBoost: CX = 1,
              aiming: aX = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const nX = (0, fX.g)((0, fX.j)(XX, RX.lookDeadzone), RX.lookCurve),
              AX = 220 * Math.PI / 180,
              oX = aX ? RX.aimLookSensitivity / 100 : 1,
              iX = RX.lookSensitivityX / 100 * oX,
              LX = RX.lookSensitivityY / 100 * oX;
            return {
              yawRadPerSec: nX.x * AX * iX * CX * (RX.invertLookX ? -1 : 1),
              pitchRadPerSec: nX.y * AX * .7 * LX * (RX.invertLookY ? -1 : 1)
            }
          }(RX, CX, {
            yawBoost: AX,
            aiming: aX
          })
      },
      AX = (XX, RX) => {
        const CX = Math.max(0, Math.min(250, RX)) / 1e3;
        return {
          pU: XX.yawRadPerSec * CX,
          kU: XX.pitchRadPerSec * CX
        }
      },
      oX = (XX, RX) => RX ? {
        move: XX.rightStick,
        look: XX.leftStick
      } : {
        move: XX.leftStick,
        look: XX.rightStick
      },
      iX = (XX, RX) => {
        const CX = (0, fX.j)(XX, RX),
          aX = Math.min(1, Math.hypot(CX.x, CX.y));
        return {
          magnitude: aX,
          speed: Math.min(1, aX / .8),
          headingOffset: 0 === aX ? 0 : Math.atan2(CX.x, -CX.y),
          x: CX.x,
          y: CX.y
        }
      },
      LX = (XX, RX) => {
        let {
          sprintPressed: CX,
          magnitude: fX,
          autoSprint: aX,
          nowMs: nX
        } = RX;
        const AX = CX ? nX : XX.latchedAtMs,
          oX = (XX => {
            let {
              running: RX,
              magnitude: CX,
              sprintPressed: fX,
              autoSprint: aX
            } = XX;
            return !(CX < .5) && (!!fX || !!(aX && CX >= .9) || RX)
          })({
            running: XX.running,
            magnitude: fX,
            sprintPressed: nX - AX <= 1e3,
            autoSprint: aX
          });
        return {
          running: oX,
          latchedAtMs: oX ? -1 / 0 : AX
        }
      },
      cX = (XX, RX, CX) => CX && XX.gyroAiming && "button" === XX.gyroActivation && XX.gyroButton !== RX ? XX.gyroButton : null,
      dX = (XX, RX) => RX ? {
        ...XX,
        isHeld: CX => CX !== RX && XX.isHeld(CX),
        wasPressed: CX => CX !== RX && XX.wasPressed(CX),
        wasReleased: CX => CX !== RX && XX.wasReleased(CX),
        value: CX => CX === RX ? 0 : XX.value(CX)
      } : XX
  },
  42551: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => fX
    });
    const fX = XX => {
      let {
        mode: RX,
        sneakHeld: CX,
        sneakPressed: fX,
        sneakTogglePressed: aX,
        descending: nX,
        canCrouch: AX,
        toggled: oX
      } = XX;
      return AX ? nX ? {
        crouchHeld: CX,
        toggled: !1
      } : "hold" === RX ? {
        crouchHeld: CX,
        toggled: aX ? !oX : oX
      } : {
        crouchHeld: !1,
        toggled: fX || aX ? !oX : oX
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class aX {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(XX, RX) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = RX, this.graceEndsMs = RX + 500);
        const CX = RX < this.graceEndsMs;
        return CX && (XX.sneakPressed || XX.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, RX + 300))), XX.sneakHeld ? CX && XX.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: XX.sneakHeld && !this.ignoringHeld,
          sneakPressed: XX.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: XX.sneakTogglePressed && !CX
        }
      }
    }
  },
  42519: (XX, RX, CX) => {
    CX(10042)
  },
  42528: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => TX
    });
    var fX = CX(27),
      aX = CX(9978),
      nX = CX(9994),
      AX = CX(9368),
      oX = CX(9398),
      iX = CX(9381),
      LX = CX(42537),
      cX = CX(42542),
      dX = CX(9409),
      hX = CX(9352),
      PX = CX(9889),
      GX = CX(10006);
    const NX = [{
        isOpen: aX.h,
        openButton: () => (0, AX.g)("emoteWheel"),
        aim: XX => {
          fX.j.ed("emoteWheelPadAim", XX)
        },
        commit: XX => {
          fX.j.ed("requestEmoteWheelPadCommit", XX)
        },
        close: () => {
          fX.j.ed("requestEmoteWheelClose")
        }
      }, {
        isOpen: PX.b,
        openButton: () => (0, AX.g)("chat"),
        aim: XX => {
          fX.j.ed(PX.e, XX)
        },
        commit: XX => {
          fX.j.ed(PX.j, XX)
        },
        close: () => {
          fX.j.ed(PX.g)
        },
        keptOpenBy: [cX.b]
      }, {
        isOpen: GX.p,
        openButton: () => (0, AX.g)("actionButton"),
        aim: XX => {
          fX.j.ed(GX.e, XX)
        },
        commit: XX => {
          fX.j.ed(GX.h, XX)
        },
        close: () => {
          fX.j.ed(GX.f)
        }
      }],
      eX = () => {
        var XX;
        return null !== (XX = NX.find((XX => XX.isOpen()))) && void 0 !== XX ? XX : null
      },
      bX = XX => (0, AX.K)(XX.openButton()),
      QX = (XX, RX) => !(0, hX.K)(XX.frame.values, RX),
      TX = () => {
        let XX = null,
          RX = !1,
          CX = !1;
        return oX.b.register({
          name: "wheel",
          isActive: () => null !== eX(),
          peek: () => {
            const XX = eX();
            return XX && bX(XX) ? null : {
              over: "gameplay",
              stick: (0, iX.i)().swapSticks ? "right" : "left"
            }
          },
          onFrame: fX => {
            var aX;
            const hX = eX();
            if (!hX) return;
            if (null !== (0, dX.d)([...cX.f, ...null !== (aX = hX.keptOpenBy) && void 0 !== aX ? aX : []])) return void hX.close();
            const PX = hX.openButton(),
              GX = (0, LX.h)(fX.frame, (0, iX.i)().swapSticks),
              NX = bX(hX) ? GX.move : GX.look;
            XX !== hX ? (XX = hX, RX = !QX(fX, PX) || Math.hypot(NX.x, NX.y) >= nX.u, CX = !1) : CX && (CX = !1, QX(fX, PX) && (RX = !1)), hX.aim(NX);
            const TX = (0, AX.g)("menuConfirm"),
              uX = (0, AX.g)("menuBack");
            return fX.wasPressed(uX) ? (oX.b.consumeButton(uX), void hX.close()) : fX.wasPressed(TX) || fX.wasPressed(PX) ? (oX.b.consumeButton(TX), oX.b.consumeButton(PX), void hX.commit(!1)) : void(RX && QX(fX, PX) && (RX = !1, hX.commit(!0)))
          },
          onDeactivate: () => {
            CX = null !== XX && eX() === XX, CX || (XX = null, RX = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);