export const id = 271;
export const ids = [271];
export const modules = {
  39822: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => UV,
      f: () => YV
    });
    var tV = PV(3448),
      pV = PV(1728),
      fV = PV(70),
      IV = PV(7922),
      SV = PV(3335),
      gV = PV(1458),
      jV = PV(2298),
      ZV = PV(2271),
      cV = PV(1736),
      bV = PV(1338),
      kV = PV(39828),
      LV = PV(1250),
      TV = PV.n(LV),
      wV = PV(1551),
      nV = PV(1596),
      eV = PV(1439),
      sV = PV(1452);
    const YV = "SleepingOverlay";

    function UV() {
      const {
        t: VV
      } = (0, bV.F)(), [XV, PV] = (0, fV.useState)(!1), [LV, UV] = (0, fV.useState)(null), [lV, EV] = (0, fV.useState)(1), [OV, FV] = (0, fV.useState)(!1), [KV, rV] = (0, fV.useState)(!1), WV = (0, fV.useRef)(0), dV = (0, fV.useRef)(!1), aV = (0, fV.useRef)(!1), iV = (0, fV.useRef)(), zV = (0, fV.useRef)(null);

      function uV() {
        const VV = null !== LV && void 0 !== LV ? LV : "Rested Speed";
        jV.gameBridge.send("wakeUp", KV ? VV : null), zV.current = null, PV(!1), UV(null), EV(1), FV(!1), rV(!1)
      }

      function vV() {
        return !OV && (uV(), !0)
      }
      return (0, pV.f)("PlayerPhysicsTypeUpdate", (VV => {
        VV !== zV.current && (zV.current = VV, VV === IV.o.SLEEPING ? (aV.current || (WV.current = jV.gameBridge.lookup("cameraZoom", null), aV.current = !0), dV.current = !0, jV.gameBridge.send("setCameraZoom", 3), PV(!0), EV(function() {
          for (const VV of jV.gameBridge.lookup("blocksStandingOn", null)) {
            if (kV.e.leafBeds.includes(VV)) return console.log(`Found leaf bed: ${VV}`), 1;
            if (kV.e.woolBeds.includes(VV)) return console.log(`Found woold bed: ${VV}`), 2;
            if (kV.e.strongBeds.includes(VV)) return console.log(`Found strong bed ${VV}`), 3
          }
          return 1
        }())) : (aV.current = !1, PV(!1), UV(null), EV(1)))
      })), (0, fV.useEffect)((() => () => {
        (0, gV.p)(YV)
      }), []), (0, fV.useEffect)((() => {
        XV ? (0, gV.t)(YV) : ((0, gV.p)(YV), dV.current && (jV.gameBridge.send("setCameraZoom", WV.current), dV.current = !1))
      }), [XV]), (0, eV.l)("overlay", iV, vV, XV), (0, sV.jsx)(tV.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: XV,
        timeout: 300,
        nodeRef: iV,
        unmountOnExit: !0,
        children: (0, sV.jsx)("div", {
          ref: iV,
          onClick: VV => {
            vV() && VV.stopPropagation()
          },
          children: (0, sV.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, sV.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: SV.e.map((XV => (0, sV.jsxs)(CV, {
                restedEffect: XV,
                aZ: LV,
                setChosenRestedEffect: UV,
                children: [(0, sV.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, sV.jsx)(ZV.b, {
                    text: [{
                      icon: XV
                    }]
                  }), SV.d[XV].shortName]
                }), (0, sV.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: VV(SV.d[XV].description, {
                    time: SV.d[XV].effectLevelDurations[lV] / 6e4
                  })
                })]
              }, XV)))
            }), (0, sV.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, sV.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, sV.jsxs)(cV.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: VV => {
                  KV ? uV() : (FV(!0), (0, wV.bb)((() => {
                    FV(!1), rV(!0)
                  }), !0)), VV.stopPropagation()
                },
                loading: OV,
                children: [!KV && (0, sV.jsxs)(sV.Fragment, {
                  children: [(0, sV.jsx)(nV.e, {
                    name: "film"
                  }), " ", VV("classicGame:watchAdToGetRestedPerk")]
                }), KV && VV("classicGame:wakeUp")]
              }), (0, sV.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, sV.jsx)("div", {
                  className: TV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === lV
                  }),
                  children: (0, sV.jsx)(ZV.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, sV.jsx)("div", {
                  className: TV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === lV
                  }),
                  children: (0, sV.jsx)(ZV.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, sV.jsx)("div", {
                  className: TV()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === lV
                  }),
                  children: (0, sV.jsx)(ZV.b, {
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
    const CV = (0, fV.memo)((function(VV) {
      let {
        children: XV,
        restedEffect: PV,
        aZ: tV,
        setChosenRestedEffect: pV
      } = VV;
      return PV === tV ? (0, sV.jsx)(cV.k, {
        onClick: VV => {
          VV.stopPropagation()
        },
        children: XV
      }) : (0, sV.jsx)(cV.e, {
        onClick: VV => {
          pV(PV), VV.stopPropagation()
        },
        children: XV
      })
    }))
  },
  43878: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => HV
    });
    var tV = PV(24),
      pV = PV(32),
      fV = PV(5478),
      IV = PV(396),
      SV = PV(1949),
      gV = PV(9911),
      jV = PV(5498),
      ZV = PV(10425),
      cV = PV(9945),
      bV = PV(9924),
      kV = PV(9950),
      LV = PV(1669),
      TV = PV(1991),
      wV = PV(9957),
      nV = PV(10380),
      eV = PV(10560),
      sV = PV(10436),
      YV = PV(10568),
      UV = PV(2298),
      CV = PV(9899),
      lV = PV(10471),
      EV = PV(10466),
      OV = PV(10432);
    class FV {
      constructor() {
        this.lostAtMs = null
      }
      update(VV, XV) {
        return VV ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= XV, XV - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class KV {
      constructor(VV, XV) {
        this.press = VV, this.release = XV, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(VV, XV, PV, tV) {
        if (VV && null === this.downAtMs) return this.downAtMs = PV, this.latched = tV, void(this.token = this.press(tV));
        null !== this.downAtMs && (this.latched ? VV && this.end() : !XV && PV - this.downAtMs >= 40 && this.end())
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
        const VV = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(VV)
      }
    }
    const rV = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      WV = VV => {
        let XV = null;
        const PV = new OV.e,
          tV = () => {
            XV && (((VV, XV, PV) => {
              switch (PV.kind) {
                case "reload":
                  return void XV.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void XV.specialActionUp(PV.action);
                case "customButton":
                  return void UV.gameBridge.send("pressCustomButton", {
                    id: PV.id,
                    down: !1
                  });
                case "touchButton":
                  VV.pressTouchButton(!1)
              }
            })(VV, XV.bodies, XV.action), XV = null)
          },
          fV = (PV, pV, fV, IV) => {
            tV(), XV = {
              action: pV,
              bodies: PV,
              heldBy: fV,
              atMs: IV
            }, ((VV, XV, PV) => {
              switch (PV.kind) {
                case "reload":
                  return XV.reloadGun(), void XV.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void XV.specialActionDown(PV.action);
                case "customButton":
                  return void UV.gameBridge.send("pressCustomButton", {
                    id: PV.id,
                    down: !0
                  });
                case "touchButton":
                  VV.pressTouchButton(!0)
              }
            })(VV, PV, pV)
          };
        return {
          update: (IV, SV, jV, ZV) => {
            var bV;
            const kV = (0, lV.o)(VV.contextActionInputs()),
              LV = null !== (bV = kV[0]) && void 0 !== bV ? bV : rV;
            (0, EV.c)((0, lV.g)(LV) ? LV : null);
            const TV = (0, lV.c)(kV);
            (0, EV.d)(TV);
            const wV = (0, gV.k)("actionButton");
            if (TV) {
              const VV = PV.update(SV.wasPressed(wV), SV.isHeld(wV), jV, ZV);
              "tap" === VV ? fV(IV, LV, [wV], jV) : "hold" === VV && (cV.d.consumeButton(wV), pV.j.mZ(YV.h, kV))
            } else PV.release(), SV.wasPressed(wV) && fV(IV, LV, [wV], jV);
            XV && jV - XV.atMs >= 40 && !XV.heldBy.some((VV => (0, CV.M)(SV.frame.values, VV))) && tV()
          },
          pressPicked: (VV, XV) => {
            fV(VV, XV, [(0, gV.k)("menuConfirm"), (0, gV.k)("actionButton")], performance.now())
          },
          release: () => {
            PV.release(), tV(), (0, EV.c)(null), (0, EV.d)(!1)
          }
        }
      };
    var dV = PV(9896);
    var aV = PV(43875),
      iV = PV(10485),
      zV = PV(3750),
      uV = PV(9942),
      vV = PV(10597);
    var DV = PV(43868),
      BV = PV(10599),
      QV = PV(43887),
      oV = PV(10585),
      hV = PV(10488),
      qV = PV(10497),
      GV = PV(10503);
    class JV {
      constructor(VV) {
        this.bodies = VV, this.gesture = new OV.e, this.zoomBodies = null
      }
      update(VV, XV, PV, tV, pV) {
        if (!pV) return this.release(), VV.wasPressed(XV);
        if (null !== this.zoomBodies) return VV.isHeld(XV) || this.endZoom(), !1;
        const fV = this.gesture.update(VV.wasPressed(XV), VV.isHeld(XV), PV, tV);
        return "hold" === fV && VV.isHeld(XV) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === fV
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var VV;
        null === (VV = this.zoomBodies) || void 0 === VV || VV.zoom(!1), this.zoomBodies = null
      }
    }
    var NV = PV(10385),
      RV = PV(10451);
    const MV = () => NV.d[(0, bV.j)().tapHoldTime].wheelMs,
      AV = () => ((0, ZV.d)(), (0, RV.b)("controllerMenuKey")),
      yV = (VV, XV, PV) => new KV((PV => {
        const tV = VV.bodies();
        return {
          bodies: tV,
          press: XV(tV, PV)
        }
      }), (VV => {
        let {
          bodies: XV,
          press: tV
        } = VV;
        PV(XV, tV)
      })),
      xV = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      HV = VV => {
        const XV = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let PV = xV;
        const ZV = new QV.b,
          UV = pV.j.subscribe("appManagerUpdated|activeInputDevice", (XV => {
            VV.deviceChanged(XV)
          }));
        let lV = null,
          EV = 0;
        const KV = () => {
          lV = null, (0, hV.e)(null)
        };
        let rV = !1;
        const RV = new FV,
          HV = VV.look,
          mV = new OV.e,
          VX = new OV.e,
          XX = WV(VV),
          PX = pV.j.subscribe(YV.j, (XV => {
            XX.pressPicked(VV.bodies(), XV)
          })),
          tX = yV(VV, ((VV, XV) => VV.primaryFireDown(!XV)), ((VV, XV) => {
            VV.primaryFireUp(XV)
          })),
          pX = yV(VV, (VV => VV.altFireDown()), ((VV, XV) => {
            VV.altFireUp(XV)
          }));
        let fX = !1,
          IX = -1 / 0,
          SX = !1,
          gX = !1;
        const jX = (0, nV.e)(CV.ib),
          ZX = (0, nV.e)(CV.ib),
          cX = new OV.e;
        let bX = !1;
        const kX = new JV((() => VV.bodies())),
          LX = () => {
            jX.reset(), ZX.reset(), cX.release(), kX.release(), (0, GV.g)(!1), HV.release(), tX.cancel(), (0, qV.g)(!1), pX.cancel(), XX.release(), mV.release(), VX.release(), KV()
          },
          TX = function() {
            let tV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            LX(), SX = !1, tV || (fX = !1, PV = xV, Object.assign(XV, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), VV.stopMoving())
          };
        let wX = !1;
        const nX = function(tV, fV, IV) {
            let SV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, LV.g)()) return void(wX || (wX = !0, fX = !1, VV.stopMoving()));
            wX = !1;
            const jV = (0, bV.j)(),
              cV = (0, DV.f)(fV, jV.moveDeadzone),
              kV = (0, gV.k)("sprint");
            PV = (0, DV.p)(PV, {
              sprintPressed: tV.wasPressed(kV),
              magnitude: cV.magnitude,
              autoSprint: jV.autoSprint,
              nowMs: IV
            }), XV.running = PV.running, XV.sprintHeld = tV.isHeld(kV), XV.x = cV.x, XV.y = cV.y, XV.magnitude = cV.speed, XV.headingOffset = cV.headingOffset, cV.magnitude > 0 && (!fX || IV - IX >= 1e3) && (IX = IV, pV.j.mZ("stickMoved")), fX = cV.magnitude > 0;
            const TV = (0, gV.k)("jump");
            if (XV.jumpHeld = tV.isHeld(TV), XV.jumpPressed = tV.wasPressed(TV), XV.jumpPressed && VV.bodies().jumpDown(), SV) return void VV.move(XV, null);
            const wV = (0, gV.k)("sneak"),
              nV = ZV.filter({
                sneakHeld: tV.isHeld(wV),
                sneakPressed: tV.wasPressed(wV),
                sneakTogglePressed: kX.update(tV, (0, gV.k)("sneakToggle"), IV, MV(), VV.zoomAllowed())
              }, IV);
            VV.move(XV, {
              ...nV,
              mode: jV.sneakMode
            })
          },
          eX = (VV, XV) => {
            const PV = (0, gV.k)("chat");
            if ("off" === (0, bV.j)().quickChat) return void(VV.wasPressed(PV) && (cV.d.consumeButton(PV), pV.j.mZ(iV.b)));
            const tV = mV.update(VV.wasPressed(PV), VV.isHeld(PV), XV, MV());
            "tap" === tV || "hold" === tV && null === (0, TV.e)() ? pV.j.mZ(iV.b) : "hold" === tV && (cV.d.consumeButton(PV), pV.j.mZ(sV.m))
          },
          sX = (XV, PV) => {
            ((VV, XV) => {
              const PV = (0, eV.c)(),
                tV = (0, gV.k)("emoteWheel");
              if ("wheel" === (0, bV.j)().emoteButton) return VV.wasPressed(tV) && (cV.d.consumeButton(tV), pV.j.mZ("requestEmoteWheelPadOpen", !0)), (0, eV.c)() !== PV;
              const fV = VX.update(VV.wasPressed(tV), VV.isHeld(tV), XV, MV());
              return "tap" === fV ? pV.j.mZ("requestEmoteRepeatLast") : "hold" === fV && (cV.d.consumeButton(tV), pV.j.mZ("requestEmoteWheelPadOpen", !1)), (0, eV.c)() !== PV
            })(XV, PV) || eX(XV, PV), XV.wasPressed((0, gV.k)("inventory")) && (cV.d.consumeButton((0, gV.k)("inventory")), (0, SV.E)(AV(), "inventory", VV.hasFullInventory())), XV.wasPressed((0, gV.k)("pause")) && (cV.d.consumeButton((0, gV.k)("pause")), (0, jV.d)() === IV.m.SOCIAL ? (0, SV.D)(AV(), IV.m.SOCIAL) : (0, SV.e)(AV())), XV.wasPressed((0, gV.k)("leaderboard")) && !(0, fV.e)() && (cV.d.consumeButton((0, gV.k)("leaderboard")), ((VV, XV) => {
              if ("shop" === (0, uV.c)()) return pV.j.mZ(vV.k), void(0, SV.D)(VV, IV.m.SHOP, !0);
              (0, SV.H)(VV, XV, (0, zV.s)())
            })(AV(), VV.hasLobbyTab()))
          },
          YX = (XV, PV) => {
            const tV = VV.bodies();
            ((XV, PV) => {
              const tV = (0, gV.k)("attack"),
                pV = XV.wasPressed(tV);
              pV && !tX.isLatched() && (rV = VV.targetsBlock()), tX.update(pV, XV.isHeld(tV), PV, "toggle" === (0, bV.j)().attackMode), tX.isLatched() && rV ? RV.update(VV.targetsBlock(), PV) && tX.unlatch() : RV.reset(), (0, qV.g)(tX.isLatched())
            })(XV, PV), pX.update(XV.wasPressed((0, gV.k)("use")), XV.isHeld((0, gV.k)("use")), PV, !1), jX.update(XV.isHeld((0, gV.k)("hotbarPrevious")), PV) && VV.scrollHotbar(-1), ZX.update(XV.isHeld((0, gV.k)("hotbarNext")), PV) && VV.scrollHotbar(1), ((XV, PV, tV) => {
              const pV = (0, gV.k)("perspective"),
                fV = (0, gV.k)("pickBlock"),
                IV = VV.pickBlockAllowed();
              (0, GV.g)(IV && !bX && VV.targetsBlock());
              const SV = () => {
                PV.pickBlock() && (bX = !0, (0, GV.g)(!1))
              };
              if (!IV || fV !== pV) return cX.release(), XV.wasPressed(pV) && PV.swapCameraZoom(), void(IV && XV.wasPressed(fV) && SV());
              const jV = cX.update(XV.wasPressed(fV), XV.isHeld(fV), tV, MV());
              "tap" === jV ? SV() : "hold" === jV && PV.swapCameraZoom()
            })(XV, tV, PV), ((XV, PV, tV) => {
              const pV = (0, gV.k)("drop");
              if (XV.wasPressed(pV)) {
                PV.dropItem(!1);
                const VV = (0, bV.j)();
                "off" !== VV.buttonRepeat && (lV = tV, EV = NV.d[VV.tapHoldTime].dropStackMs, (0, hV.e)(EV))
              }
              null !== lV && (!XV.isHeld(pV) || VV.selectedSlotEmpty() ? KV() : tV - lV >= EV && (KV(), PV.dropItem(!0)))
            })(XV, tV, PV), XX.update(tV, XV, PV, MV()), sX(XV, PV)
          },
          UX = cV.d.register({
            name: "gameplay",
            isActive: () => {
              const XV = fX && "keyboardMouse" === tV.b.get("activeInputDevice") && !(0, kV.L)(),
                PV = (0, kV.l)() ? [aV.c] : [];
              return ((0, kV.l)() || XV) && (0, wV.f)(PV) && VV.hasPlayer()
            },
            onFrame: VV => {
              const XV = performance.now(),
                PV = (0, bV.j)(),
                tV = (0, DV.q)(VV, (0, DV.l)(PV, (0, gV.k)("pause"), (0, BV.c)().isSupported())),
                pV = (0, DV.h)(tV, PV.swapSticks);
              return (0, kV.l)() ? (SX = !1, (0, wV.f)() ? (gX = !1, HV.update(pV.look, PV, tV.isHeld((0, gV.k)("use"))), nX(tV, pV.move, XV), void YX(tV, XV)) : (gX || (gX = !0, ZV.lostToPadScreen(), TX()), void eX(tV, XV))) : (SX || (LX(), SX = !0), void nX(tV, pV.move, XV))
            },
            onDeactivate: VV => {
              (0, kV.l)() && ZV.lostToPadScreen(), TX(VV)
            },
            onPeekFrame: XV => {
              (0, kV.l)() && (0, wV.f)(aV.h) && VV.hasPlayer() ? nX(XV, (0, DV.h)(XV, (0, bV.j)().swapSticks).move, performance.now(), !0) : TX()
            }
          }),
          CX = (0, aV.f)(VV),
          lX = (() => {
            const VV = pV.j.subscribe(dV.c, (VV => {
              !VV && (0, kV.l)() && "inGame" === tV.b.get("gameState") && pV.j.mZ("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              pV.j.unsubscribe(VV)
            }
          })();
        return () => {
          TX(), VV.uninstall(), (0, oV.g)(!1), (0, GV.g)(!1), pV.j.unsubscribe(UV), pV.j.unsubscribe(PX), UX(), CX(), lX(), HV.uninstall()
        }
      }
  },
  43875: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => LV,
      f: () => wV,
      h: () => kV
    });
    var tV = PV(1458),
      pV = PV(5478),
      fV = PV(10536),
      IV = PV(39822),
      SV = PV(2039),
      gV = PV(1332),
      jV = PV(9957),
      ZV = PV(10436),
      cV = PV(10568);
    const bV = {
        emoteWheel: fV.g,
        quickChatWheel: ZV.d,
        actionWheel: cV.k
      },
      kV = Object.keys(bV),
      LV = "dead",
      TV = VV => (0, tV.o)().includes(VV),
      wV = VV => {
        const XV = [(0, jV.i)(LV, (() => VV.hasPlayer() && VV.isPlayerDead())), (0, jV.i)("sleeping", (() => TV(IV.f))), (0, jV.i)("turnstile", (() => TV(gV.j))), (0, jV.i)("videoAd", SV.e), (0, jV.i)("replay", (() => (0, pV.e)() || VV.isReplayMode())), (0, jV.i)("freeCamera", (() => VV.isFreeCameraOn())), ...Object.entries(bV).map((VV => {
          let [XV, PV] = VV;
          return (0, jV.i)(XV, PV)
        }))];
        return () => {
          for (const VV of XV) VV()
        }
      }
  },
  43868: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      f: () => gV,
      h: () => SV,
      l: () => ZV,
      m: () => IV,
      o: () => fV,
      p: () => jV,
      q: () => cV
    });
    var tV = PV(9899);
    class pV {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(VV, XV, PV) {
        const pV = (0, tV.m)(VV, XV.lookDeadzone);
        if (Math.hypot(pV.x, pV.y) < .9 || Math.abs(pV.x) < Math.abs(pV.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = PV);
        const fV = (IV = XV.lookSensitivityX, Math.min(1, 100 / IV));
        var IV;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (PV - this.fullTiltSinceMs - 250 * fV) / (200 * fV)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const fV = (VV, XV, PV, pV, fV) => {
        let IV = 1;
        return "boost" === PV.lookCurve ? IV = VV.update(XV, PV, fV) : VV.reset(),
          function(VV, XV) {
            let {
              yawBoost: PV = 1,
              aiming: pV = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const fV = (0, tV.j)((0, tV.m)(VV, XV.lookDeadzone), XV.lookCurve),
              IV = 220 * Math.PI / 180,
              SV = pV ? XV.aimLookSensitivity / 100 : 1,
              gV = XV.lookSensitivityX / 100 * SV,
              jV = XV.lookSensitivityY / 100 * SV;
            return {
              yawRadPerSec: fV.x * IV * gV * PV * (XV.invertLookX ? -1 : 1),
              pitchRadPerSec: fV.y * IV * .7 * jV * (XV.invertLookY ? -1 : 1)
            }
          }(XV, PV, {
            yawBoost: IV,
            aiming: pV
          })
      },
      IV = (VV, XV) => {
        const PV = Math.max(0, Math.min(250, XV)) / 1e3;
        return {
          iG: VV.yawRadPerSec * PV,
          vG: VV.pitchRadPerSec * PV
        }
      },
      SV = (VV, XV) => XV ? {
        move: VV.rightStick,
        look: VV.leftStick
      } : {
        move: VV.leftStick,
        look: VV.rightStick
      },
      gV = (VV, XV) => {
        const PV = (0, tV.m)(VV, XV),
          pV = Math.min(1, Math.hypot(PV.x, PV.y));
        return {
          magnitude: pV,
          speed: Math.min(1, pV / .8),
          headingOffset: 0 === pV ? 0 : Math.atan2(PV.x, -PV.y),
          x: PV.x,
          y: PV.y
        }
      },
      jV = (VV, XV) => {
        let {
          sprintPressed: PV,
          magnitude: tV,
          autoSprint: pV,
          nowMs: fV
        } = XV;
        const IV = PV ? fV : VV.latchedAtMs,
          SV = (VV => {
            let {
              running: XV,
              magnitude: PV,
              sprintPressed: tV,
              autoSprint: pV
            } = VV;
            return !(PV < .5) && (!!tV || !!(pV && PV >= .9) || XV)
          })({
            running: VV.running,
            magnitude: tV,
            sprintPressed: fV - IV <= 1e3,
            autoSprint: pV
          });
        return {
          running: SV,
          latchedAtMs: SV ? -1 / 0 : IV
        }
      },
      ZV = (VV, XV, PV) => PV && VV.gyroAiming && "button" === VV.gyroActivation && VV.gyroButton !== XV ? VV.gyroButton : null,
      cV = (VV, XV) => XV ? {
        ...VV,
        isHeld: PV => PV !== XV && VV.isHeld(PV),
        wasPressed: PV => PV !== XV && VV.wasPressed(PV),
        wasReleased: PV => PV !== XV && VV.wasReleased(PV),
        value: PV => PV === XV ? 0 : VV.value(PV)
      } : VV
  },
  43887: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      e: () => tV
    });
    const tV = VV => {
      let {
        mode: XV,
        sneakHeld: PV,
        sneakPressed: tV,
        sneakTogglePressed: pV,
        descending: fV,
        canCrouch: IV,
        toggled: SV
      } = VV;
      return IV ? fV ? {
        crouchHeld: PV,
        toggled: !1
      } : "hold" === XV ? {
        crouchHeld: PV,
        toggled: pV ? !SV : SV
      } : {
        crouchHeld: !1,
        toggled: tV || pV ? !SV : SV
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class pV {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(VV, XV) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = XV, this.graceEndsMs = XV + 500);
        const PV = XV < this.graceEndsMs;
        return PV && (VV.sneakPressed || VV.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, XV + 300))), VV.sneakHeld ? PV && VV.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: VV.sneakHeld && !this.ignoringHeld,
          sneakPressed: VV.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: VV.sneakTogglePressed && !PV
        }
      }
    }
  },
  43859: (VV, XV, PV) => {
    PV(10599)
  },
  43865: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => sV
    });
    var tV = PV(32),
      pV = PV(10536),
      fV = PV(10552),
      IV = PV(9911),
      SV = PV(9945),
      gV = PV(9924),
      jV = PV(43868),
      ZV = PV(43875),
      cV = PV(9957),
      bV = PV(9899),
      kV = PV(10436),
      LV = PV(10568);
    const TV = [{
        isOpen: pV.j,
        openButton: () => (0, IV.k)("emoteWheel"),
        aim: VV => {
          tV.j.mZ("emoteWheelPadAim", VV)
        },
        commit: VV => {
          tV.j.mZ("requestEmoteWheelPadCommit", VV)
        },
        close: () => {
          tV.j.mZ("requestEmoteWheelClose")
        }
      }, {
        isOpen: kV.d,
        openButton: () => (0, IV.k)("chat"),
        aim: VV => {
          tV.j.mZ(kV.f, VV)
        },
        commit: VV => {
          tV.j.mZ(kV.j, VV)
        },
        close: () => {
          tV.j.mZ(kV.i)
        },
        keptOpenBy: [ZV.c]
      }, {
        isOpen: LV.k,
        openButton: () => (0, IV.k)("actionButton"),
        aim: VV => {
          tV.j.mZ(LV.b, VV)
        },
        commit: VV => {
          tV.j.mZ(LV.g, VV)
        },
        close: () => {
          tV.j.mZ(LV.f)
        }
      }],
      wV = () => {
        var VV;
        return null !== (VV = TV.find((VV => VV.isOpen()))) && void 0 !== VV ? VV : null
      },
      nV = VV => (0, IV.Q)(VV.openButton()),
      eV = (VV, XV) => !(0, bV.M)(VV.frame.values, XV),
      sV = () => {
        let VV = null,
          XV = !1,
          PV = !1;
        return SV.d.register({
          name: "wheel",
          isActive: () => null !== wV(),
          peek: () => {
            const VV = wV();
            return VV && nV(VV) ? null : {
              over: "gameplay",
              stick: (0, gV.j)().swapSticks ? "right" : "left"
            }
          },
          onFrame: tV => {
            var pV;
            const bV = wV();
            if (!bV) return;
            if (null !== (0, cV.c)([...ZV.h, ...null !== (pV = bV.keptOpenBy) && void 0 !== pV ? pV : []])) return void bV.close();
            const kV = bV.openButton(),
              LV = (0, jV.h)(tV.frame, (0, gV.j)().swapSticks),
              TV = nV(bV) ? LV.move : LV.look;
            VV !== bV ? (VV = bV, XV = !eV(tV, kV) || Math.hypot(TV.x, TV.y) >= fV.C, PV = !1) : PV && (PV = !1, eV(tV, kV) && (XV = !1)), bV.aim(TV);
            const sV = (0, IV.k)("menuConfirm"),
              YV = (0, IV.k)("menuBack");
            return tV.wasPressed(YV) ? (SV.d.consumeButton(YV), void bV.close()) : tV.wasPressed(sV) || tV.wasPressed(kV) ? (SV.d.consumeButton(sV), SV.d.consumeButton(kV), void bV.commit(!1)) : void(XV && eV(tV, kV) && (XV = !1, bV.commit(!0)))
          },
          onDeactivate: () => {
            PV = null !== VV && wV() === VV, PV || (VV = null, XV = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);