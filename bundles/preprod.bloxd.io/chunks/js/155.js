export const id = 155;
export const ids = [155];
export const modules = {
  40718: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => uT,
      e: () => MT
    });
    var dT = NT(3815),
      yT = NT(1826),
      rT = NT(78),
      xT = NT(8822),
      YT = NT(3782),
      GT = NT(1538),
      oT = NT(2496),
      VT = NT(2445),
      hT = NT(1828),
      mT = NT(1414),
      WT = NT(40726),
      BT = NT(1318),
      FT = NT.n(BT),
      RT = NT(1693),
      ST = NT(1763),
      AT = NT(1520),
      DT = NT(1513);
    const MT = "SleepingOverlay";

    function uT() {
      const {
        t: TT
      } = (0, mT.G)(), [wT, NT] = (0, rT.useState)(!1), [BT, uT] = (0, rT.useState)(null), [kT, XT] = (0, rT.useState)(1), [UT, lT] = (0, rT.useState)(!1), [bT, gT] = (0, rT.useState)(!1), eT = (0, rT.useRef)(0), LT = (0, rT.useRef)(!1), ET = (0, rT.useRef)(!1), iT = (0, rT.useRef)(), cT = (0, rT.useRef)(null);

      function KT() {
        const TT = null !== BT && void 0 !== BT ? BT : "Rested Speed";
        oT.gameBridge.send("wakeUp", bT ? TT : null), cT.current = null, NT(!1), uT(null), XT(1), lT(!1), gT(!1)
      }

      function jT() {
        return !UT && (KT(), !0)
      }
      return (0, yT.i)("PlayerPhysicsTypeUpdate", (TT => {
        TT !== cT.current && (cT.current = TT, TT === xT.q.SLEEPING ? (ET.current || (eT.current = oT.gameBridge.lookup("cameraZoom", null), ET.current = !0), LT.current = !0, oT.gameBridge.send("setCameraZoom", 3), NT(!0), XT(function() {
          for (const TT of oT.gameBridge.lookup("blocksStandingOn", null)) {
            if (WT.e.leafBeds.includes(TT)) return console.log(`Found leaf bed: ${TT}`), 1;
            if (WT.e.woolBeds.includes(TT)) return console.log(`Found woold bed: ${TT}`), 2;
            if (WT.e.strongBeds.includes(TT)) return console.log(`Found strong bed ${TT}`), 3
          }
          return 1
        }())) : (ET.current = !1, NT(!1), uT(null), XT(1)))
      })), (0, rT.useEffect)((() => () => {
        (0, GT.l)(MT)
      }), []), (0, rT.useEffect)((() => {
        wT ? (0, GT.n)(MT) : ((0, GT.l)(MT), LT.current && (oT.gameBridge.send("setCameraZoom", eT.current), LT.current = !1))
      }), [wT]), (0, AT.m)("overlay", iT, jT, wT), (0, DT.jsx)(dT.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: wT,
        timeout: 300,
        nodeRef: iT,
        unmountOnExit: !0,
        children: (0, DT.jsx)("div", {
          ref: iT,
          onClick: TT => {
            jT() && TT.stopPropagation()
          },
          children: (0, DT.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, DT.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: YT.f.map((wT => (0, DT.jsxs)(fT, {
                restedEffect: wT,
                PY: BT,
                setChosenRestedEffect: uT,
                children: [(0, DT.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, DT.jsx)(VT.d, {
                    text: [{
                      icon: wT
                    }]
                  }), YT.e[wT].shortName]
                }), (0, DT.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: TT(YT.e[wT].description, {
                    time: YT.e[wT].effectLevelDurations[kT] / 6e4
                  })
                })]
              }, wT)))
            }), (0, DT.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, DT.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, DT.jsxs)(hT.f, {
                className: "SleepingOverlayWakeUpButton",
                onClick: TT => {
                  bT ? KT() : (lT(!0), (0, RT.mb)((() => {
                    lT(!1), gT(!0)
                  }), !0)), TT.stopPropagation()
                },
                loading: UT,
                children: [!bT && (0, DT.jsxs)(DT.Fragment, {
                  children: [(0, DT.jsx)(ST.d, {
                    name: "film"
                  }), " ", TT("classicGame:watchAdToGetRestedPerk")]
                }), bT && TT("classicGame:wakeUp")]
              }), (0, DT.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, DT.jsx)("div", {
                  className: FT()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === kT
                  }),
                  children: (0, DT.jsx)(VT.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, DT.jsx)("div", {
                  className: FT()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === kT
                  }),
                  children: (0, DT.jsx)(VT.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, DT.jsx)("div", {
                  className: FT()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === kT
                  }),
                  children: (0, DT.jsx)(VT.d, {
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
    const fT = (0, rT.memo)((function(TT) {
      let {
        children: wT,
        restedEffect: NT,
        PY: dT,
        setChosenRestedEffect: yT
      } = TT;
      return NT === dT ? (0, DT.jsx)(hT.m, {
        onClick: TT => {
          TT.stopPropagation()
        },
        children: wT
      }) : (0, DT.jsx)(hT.j, {
        onClick: TT => {
          yT(NT), TT.stopPropagation()
        },
        children: wT
      })
    }))
  },
  41828: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      startWasmPadGameplay: () => Ow
    });
    var dT = NT(11575);
    var yT = NT(32),
      rT = NT(11477),
      xT = NT(11486),
      YT = NT(10866),
      GT = NT(10906),
      oT = NT(10882),
      VT = NT(10837);
    class hT {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(TT, wT, NT) {
        const dT = (0, VT.h)(TT, wT.lookDeadzone);
        if (Math.hypot(dT.x, dT.y) < .9 || Math.abs(dT.x) < Math.abs(dT.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = NT);
        const yT = (rT = wT.lookSensitivityX, Math.min(1, 100 / rT));
        var rT;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (NT - this.fullTiltSinceMs - 250 * yT) / (200 * yT)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const mT = (TT, wT, NT, dT, yT) => {
        let rT = 1;
        return "boost" === NT.lookCurve ? rT = TT.update(wT, NT, yT) : TT.reset(),
          function(TT, wT) {
            let {
              yawBoost: NT = 1,
              aiming: dT = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const yT = (0, VT.e)((0, VT.h)(TT, wT.lookDeadzone), wT.lookCurve),
              rT = 220 * Math.PI / 180,
              xT = dT ? wT.aimLookSensitivity / 100 : 1,
              YT = wT.lookSensitivityX / 100 * xT,
              GT = wT.lookSensitivityY / 100 * xT;
            return {
              yawRadPerSec: yT.x * rT * YT * NT * (wT.invertLookX ? -1 : 1),
              pitchRadPerSec: yT.y * rT * .7 * GT * (wT.invertLookY ? -1 : 1)
            }
          }(wT, NT, {
            yawBoost: rT,
            aiming: dT
          })
      },
      WT = (TT, wT) => wT ? {
        move: TT.rightStick,
        look: TT.leftStick
      } : {
        move: TT.leftStick,
        look: TT.rightStick
      };
    var BT = NT(1538),
      FT = NT(6150),
      RT = NT(40718),
      ST = NT(2211),
      AT = NT(1407),
      DT = NT(10922),
      MT = NT(11375),
      uT = NT(11502);
    const fT = {
        emoteWheel: rT.e,
        quickChatWheel: MT.b,
        actionWheel: uT.m
      },
      kT = Object.keys(fT),
      XT = "dead",
      UT = TT => (0, BT.j)().includes(TT),
      lT = [{
        isOpen: rT.i,
        openButton: () => (0, YT.m)("emoteWheel"),
        aim: TT => {
          yT.h.Xh("emoteWheelPadAim", TT)
        },
        commit: TT => {
          yT.h.Xh("requestEmoteWheelPadCommit", TT)
        },
        close: () => {
          yT.h.Xh("requestEmoteWheelClose")
        }
      }, {
        isOpen: MT.b,
        openButton: () => (0, YT.m)("chat"),
        aim: TT => {
          yT.h.Xh(MT.d, TT)
        },
        commit: TT => {
          yT.h.Xh(MT.i, TT)
        },
        close: () => {
          yT.h.Xh(MT.h)
        },
        keptOpenBy: [XT]
      }, {
        isOpen: uT.m,
        openButton: () => (0, YT.m)("actionButton"),
        aim: TT => {
          yT.h.Xh(uT.e, TT)
        },
        commit: TT => {
          yT.h.Xh(uT.i, TT)
        },
        close: () => {
          yT.h.Xh(uT.f)
        }
      }],
      bT = () => {
        var TT;
        return null !== (TT = lT.find((TT => TT.isOpen()))) && void 0 !== TT ? TT : null
      },
      gT = TT => (0, YT.Y)(TT.openButton()),
      eT = (TT, wT) => !(0, VT.N)(TT.frame.values, wT);
    var LT = NT(26),
      ET = NT(425),
      iT = NT(2026),
      cT = NT(6165),
      KT = NT(11358),
      jT = NT(10913),
      PT = NT(1777),
      qT = NT(2147),
      zT = NT(11326),
      sT = NT(11498),
      aT = NT(2496),
      pT = NT(11418),
      nT = NT(11416),
      vT = NT(11366);
    class JT {
      constructor() {
        this.lostAtMs = null
      }
      update(TT, wT) {
        return TT ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= wT, wT - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class OT {
      constructor(TT, wT) {
        this.press = TT, this.release = wT, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(TT, wT, NT, dT) {
        if (TT && null === this.downAtMs) return this.downAtMs = NT, this.latched = dT, void(this.token = this.press(dT));
        null !== this.downAtMs && (this.latched ? TT && this.end() : !wT && NT - this.downAtMs >= 40 && this.end())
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
        const TT = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(TT)
      }
    }
    const CT = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      ZT = TT => {
        let wT = null;
        const NT = new vT.b,
          dT = () => {
            wT && (((TT, wT, NT) => {
              switch (NT.kind) {
                case "reload":
                  return void wT.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void wT.specialActionUp(NT.action);
                case "customButton":
                  return void aT.gameBridge.send("pressCustomButton", {
                    id: NT.id,
                    down: !1
                  });
                case "touchButton":
                  TT.pressTouchButton(!1)
              }
            })(TT, wT.bodies, wT.action), wT = null)
          },
          rT = (NT, yT, rT, xT) => {
            dT(), wT = {
              action: yT,
              bodies: NT,
              heldBy: rT,
              atMs: xT
            }, ((TT, wT, NT) => {
              switch (NT.kind) {
                case "reload":
                  return wT.reloadGun(), void wT.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void wT.specialActionDown(NT.action);
                case "customButton":
                  return void aT.gameBridge.send("pressCustomButton", {
                    id: NT.id,
                    down: !0
                  });
                case "touchButton":
                  TT.pressTouchButton(!0)
              }
            })(TT, NT, yT)
          };
        return {
          update: (xT, oT, hT, mT) => {
            var WT;
            const BT = (0, pT.l)(TT.contextActionInputs()),
              FT = null !== (WT = BT[0]) && void 0 !== WT ? WT : CT;
            (0, nT.e)((0, pT.d)(FT) ? FT : null);
            const RT = (0, pT.c)(BT);
            (0, nT.g)(RT);
            const ST = (0, YT.m)("actionButton");
            if (RT) {
              const TT = NT.update(oT.wasPressed(ST), oT.isHeld(ST), hT, mT);
              "tap" === TT ? rT(xT, FT, [ST], hT) : "hold" === TT && (GT.d.consumeButton(ST), yT.h.Xh(uT.j, BT))
            } else NT.release(), oT.wasPressed(ST) && rT(xT, FT, [ST], hT);
            wT && hT - wT.atMs >= 40 && !wT.heldBy.some((TT => (0, VT.N)(oT.frame.values, TT))) && dT()
          },
          pressPicked: (TT, wT) => {
            rT(TT, wT, [(0, YT.m)("menuConfirm"), (0, YT.m)("actionButton")], performance.now())
          },
          release: () => {
            NT.release(), dT(), (0, nT.e)(null), (0, nT.g)(!1)
          }
        }
      };
    var IT = NT(10830);
    var tT = NT(11426),
      QT = NT(4103),
      HT = NT(10902),
      Tw = NT(11570);
    class ww {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(TT, wT) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = wT, this.graceEndsMs = wT + 500);
        const NT = wT < this.graceEndsMs;
        return NT && (TT.sneakPressed || TT.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, wT + 300))), TT.sneakHeld ? NT && TT.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: TT.sneakHeld && !this.ignoringHeld,
          sneakPressed: TT.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: TT.sneakTogglePressed && !NT
        }
      }
    }
    var Nw = NT(11548),
      dw = NT(11435),
      yw = NT(11444),
      rw = NT(11452);
    class xw {
      constructor(TT) {
        this.bodies = TT, this.gesture = new vT.b, this.zoomBodies = null
      }
      update(TT, wT, NT, dT, yT) {
        if (!yT) return this.release(), TT.wasPressed(wT);
        if (null !== this.zoomBodies) return TT.isHeld(wT) || this.endZoom(), !1;
        const rT = this.gesture.update(TT.wasPressed(wT), TT.isHeld(wT), NT, dT);
        return "hold" === rT && TT.isHeld(wT) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === rT
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var TT;
        null === (TT = this.zoomBodies) || void 0 === TT || TT.zoom(!1), this.zoomBodies = null
      }
    }
    var Yw = NT(11328),
      Gw = NT(11393);
    const ow = () => Yw.e[(0, oT.g)().tapHoldTime].wheelMs,
      Vw = () => ((0, KT.b)(), (0, Gw.c)("controllerMenuKey")),
      hw = (TT, wT, NT) => new OT((NT => {
        const dT = TT.bodies();
        return {
          bodies: dT,
          press: wT(dT, NT)
        }
      }), (TT => {
        let {
          bodies: wT,
          press: dT
        } = TT;
        NT(wT, dT)
      })),
      mw = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Ww = TT => {
        const wT = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let NT = mw;
        const rT = new ww,
          xT = yT.h.subscribe("appManagerUpdated|activeInputDevice", (wT => {
            TT.deviceChanged(wT)
          }));
        let hT = null,
          mT = 0;
        const BT = () => {
          hT = null, (0, dw.f)(null)
        };
        let lT = !1;
        const bT = new JT,
          gT = TT.look,
          eT = new vT.b,
          KT = new vT.b,
          aT = ZT(TT),
          pT = yT.h.subscribe(uT.l, (wT => {
            aT.pressPicked(TT.bodies(), wT)
          })),
          nT = hw(TT, ((TT, wT) => TT.primaryFireDown(!wT)), ((TT, wT) => {
            TT.primaryFireUp(wT)
          })),
          OT = hw(TT, (TT => TT.altFireDown()), ((TT, wT) => {
            TT.altFireUp(wT)
          }));
        let CT = !1,
          Gw = -1 / 0,
          Ww = !1,
          Bw = !1;
        const Fw = (0, zT.c)(VT.db),
          Rw = (0, zT.c)(VT.db),
          Sw = new vT.b;
        let Aw = !1;
        const Dw = new xw((() => TT.bodies())),
          Mw = () => {
            Fw.reset(), Rw.reset(), Sw.release(), Dw.release(), (0, rw.f)(!1), gT.release(), nT.cancel(), (0, yw.f)(!1), OT.cancel(), aT.release(), eT.release(), KT.release(), BT()
          },
          uw = function() {
            let dT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Mw(), Ww = !1, dT || (CT = !1, NT = mw, Object.assign(wT, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), TT.stopMoving())
          };
        let fw = !1;
        const kw = function(dT, xT, GT) {
            let hT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, PT.i)()) return void(fw || (fw = !0, CT = !1, TT.stopMoving()));
            fw = !1;
            const mT = (0, oT.g)(),
              WT = ((TT, wT) => {
                const NT = (0, VT.h)(TT, wT),
                  dT = Math.min(1, Math.hypot(NT.x, NT.y));
                return {
                  magnitude: dT,
                  speed: Math.min(1, dT / .8),
                  headingOffset: 0 === dT ? 0 : Math.atan2(NT.x, -NT.y),
                  x: NT.x,
                  y: NT.y
                }
              })(xT, mT.moveDeadzone),
              BT = (0, YT.m)("sprint");
            NT = ((TT, wT) => {
              let {
                sprintPressed: NT,
                magnitude: dT,
                autoSprint: yT,
                nowMs: rT
              } = wT;
              const xT = NT ? rT : TT.latchedAtMs,
                YT = (TT => {
                  let {
                    running: wT,
                    magnitude: NT,
                    sprintPressed: dT,
                    autoSprint: yT
                  } = TT;
                  return !(NT < .5) && (!!dT || !!(yT && NT >= .9) || wT)
                })({
                  running: TT.running,
                  magnitude: dT,
                  sprintPressed: rT - xT <= 1e3,
                  autoSprint: yT
                });
              return {
                running: YT,
                latchedAtMs: YT ? -1 / 0 : xT
              }
            })(NT, {
              sprintPressed: dT.wasPressed(BT),
              magnitude: WT.magnitude,
              autoSprint: mT.autoSprint,
              nowMs: GT
            }), wT.running = NT.running, wT.sprintHeld = dT.isHeld(BT), wT.x = WT.x, wT.y = WT.y, wT.magnitude = WT.speed, wT.headingOffset = WT.headingOffset, WT.magnitude > 0 && (!CT || GT - Gw >= 1e3) && (Gw = GT, yT.h.Xh("stickMoved")), CT = WT.magnitude > 0;
            const FT = (0, YT.m)("jump");
            if (wT.jumpHeld = dT.isHeld(FT), wT.jumpPressed = dT.wasPressed(FT), wT.jumpPressed && TT.bodies().jumpDown(), hT) return void TT.move(wT, null);
            const RT = (0, YT.m)("sneak"),
              ST = rT.filter({
                sneakHeld: dT.isHeld(RT),
                sneakPressed: dT.wasPressed(RT),
                sneakTogglePressed: Dw.update(dT, (0, YT.m)("sneakToggle"), GT, ow(), TT.zoomAllowed())
              }, GT);
            TT.move(wT, {
              ...ST,
              mode: mT.sneakMode
            })
          },
          Xw = (TT, wT) => {
            const NT = (0, YT.m)("chat");
            if ("off" === (0, oT.g)().quickChat) return void(TT.wasPressed(NT) && (GT.d.consumeButton(NT), yT.h.Xh(tT.d)));
            const dT = eT.update(TT.wasPressed(NT), TT.isHeld(NT), wT, ow());
            "tap" === dT || "hold" === dT && null === (0, qT.e)() ? yT.h.Xh(tT.d) : "hold" === dT && (GT.d.consumeButton(NT), yT.h.Xh(MT.k))
          },
          Uw = (wT, NT) => {
            ((TT, wT) => {
              const NT = (0, sT.d)(),
                dT = (0, YT.m)("emoteWheel");
              if ("wheel" === (0, oT.g)().emoteButton) return TT.wasPressed(dT) && (GT.d.consumeButton(dT), yT.h.Xh("requestEmoteWheelPadOpen", !0)), (0, sT.d)() !== NT;
              const rT = KT.update(TT.wasPressed(dT), TT.isHeld(dT), wT, ow());
              return "tap" === rT ? yT.h.Xh("requestEmoteRepeatLast") : "hold" === rT && (GT.d.consumeButton(dT), yT.h.Xh("requestEmoteWheelPadOpen", !1)), (0, sT.d)() !== NT
            })(wT, NT) || Xw(wT, NT), wT.wasPressed((0, YT.m)("inventory")) && (GT.d.consumeButton((0, YT.m)("inventory")), (0, iT.T)(Vw(), "inventory", TT.hasFullInventory())), wT.wasPressed((0, YT.m)("pause")) && (GT.d.consumeButton((0, YT.m)("pause")), (0, cT.d)() === ET.i.SOCIAL ? (0, iT.R)(Vw(), ET.i.SOCIAL) : (0, iT.m)(Vw())), wT.wasPressed((0, YT.m)("leaderboard")) && !(0, FT.f)() && (GT.d.consumeButton((0, YT.m)("leaderboard")), ((TT, wT) => {
              if ("shop" === (0, HT.c)()) return yT.h.Xh(Tw.k), void(0, iT.R)(TT, ET.i.SHOP, !0);
              (0, iT.U)(TT, wT, (0, QT.s)())
            })(Vw(), TT.hasLobbyTab()))
          },
          lw = (wT, NT) => {
            const dT = TT.bodies();
            ((wT, NT) => {
              const dT = (0, YT.m)("attack"),
                yT = wT.wasPressed(dT);
              yT && !nT.isLatched() && (lT = TT.targetsBlock()), nT.update(yT, wT.isHeld(dT), NT, "toggle" === (0, oT.g)().attackMode), nT.isLatched() && lT ? bT.update(TT.targetsBlock(), NT) && nT.unlatch() : bT.reset(), (0, yw.f)(nT.isLatched())
            })(wT, NT), OT.update(wT.wasPressed((0, YT.m)("use")), wT.isHeld((0, YT.m)("use")), NT, !1), Fw.update(wT.isHeld((0, YT.m)("hotbarPrevious")), NT) && TT.scrollHotbar(-1), Rw.update(wT.isHeld((0, YT.m)("hotbarNext")), NT) && TT.scrollHotbar(1), ((wT, NT, dT) => {
              const yT = (0, YT.m)("perspective"),
                rT = (0, YT.m)("pickBlock"),
                xT = TT.pickBlockAllowed();
              (0, rw.f)(xT && !Aw && TT.targetsBlock());
              const GT = () => {
                NT.pickBlock() && (Aw = !0, (0, rw.f)(!1))
              };
              if (!xT || rT !== yT) return Sw.release(), wT.wasPressed(yT) && NT.swapCameraZoom(), void(xT && wT.wasPressed(rT) && GT());
              const oT = Sw.update(wT.wasPressed(rT), wT.isHeld(rT), dT, ow());
              "tap" === oT ? GT() : "hold" === oT && NT.swapCameraZoom()
            })(wT, dT, NT), ((wT, NT, dT) => {
              const yT = (0, YT.m)("drop");
              if (wT.wasPressed(yT)) {
                NT.dropItem(!1);
                const TT = (0, oT.g)();
                "off" !== TT.buttonRepeat && (hT = dT, mT = Yw.e[TT.tapHoldTime].dropStackMs, (0, dw.f)(mT))
              }
              null !== hT && (!wT.isHeld(yT) || TT.selectedSlotEmpty() ? BT() : dT - hT >= mT && (BT(), NT.dropItem(!0)))
            })(wT, dT, NT), aT.update(dT, wT, NT, ow()), Uw(wT, NT)
          },
          bw = GT.d.register({
            name: "gameplay",
            isActive: () => {
              const wT = CT && "keyboardMouse" === LT.b.get("activeInputDevice") && !(0, jT.E)(),
                NT = (0, jT.h)() ? [XT] : [];
              return ((0, jT.h)() || wT) && (0, DT.d)(NT) && TT.hasPlayer()
            },
            onFrame: TT => {
              const wT = performance.now(),
                NT = (0, oT.g)(),
                yT = ((TT, wT) => wT ? {
                  ...TT,
                  isHeld: NT => NT !== wT && TT.isHeld(NT),
                  wasPressed: NT => NT !== wT && TT.wasPressed(NT),
                  wasReleased: NT => NT !== wT && TT.wasReleased(NT),
                  value: NT => NT === wT ? 0 : TT.value(NT)
                } : TT)(TT, ((TT, wT, NT) => NT && TT.gyroAiming && "button" === TT.gyroActivation && TT.gyroButton !== wT ? TT.gyroButton : null)(NT, (0, YT.m)("pause"), (0, dT.b)().isSupported())),
                xT = WT(yT, NT.swapSticks);
              return (0, jT.h)() ? (Ww = !1, (0, DT.d)() ? (Bw = !1, gT.update(xT.look, NT, yT.isHeld((0, YT.m)("use"))), kw(yT, xT.move, wT), void lw(yT, wT)) : (Bw || (Bw = !0, rT.lostToPadScreen(), uw()), void Xw(yT, wT))) : (Ww || (Mw(), Ww = !0), void kw(yT, xT.move, wT))
            },
            onDeactivate: TT => {
              (0, jT.h)() && rT.lostToPadScreen(), uw(TT)
            },
            onPeekFrame: wT => {
              (0, jT.h)() && (0, DT.d)(kT) && TT.hasPlayer() ? kw(wT, WT(wT, (0, oT.g)().swapSticks).move, performance.now(), !0) : uw()
            }
          }),
          gw = (TT => {
            const wT = [(0, DT.i)(XT, (() => TT.hasPlayer() && TT.isPlayerDead())), (0, DT.i)("sleeping", (() => UT(RT.e))), (0, DT.i)("turnstile", (() => UT(AT.h))), (0, DT.i)("videoAd", ST.f), (0, DT.i)("replay", (() => (0, FT.f)() || TT.isReplayMode())), (0, DT.i)("freeCamera", (() => TT.isFreeCameraOn())), ...Object.entries(fT).map((TT => {
              let [wT, NT] = TT;
              return (0, DT.i)(wT, NT)
            }))];
            return () => {
              for (const TT of wT) TT()
            }
          })(TT),
          ew = (() => {
            const TT = yT.h.subscribe(IT.b, (TT => {
              !TT && (0, jT.h)() && "inGame" === LT.b.get("gameState") && yT.h.Xh("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              yT.h.unsubscribe(TT)
            }
          })();
        return () => {
          uw(), TT.uninstall(), (0, Nw.d)(!1), (0, rw.f)(!1), yT.h.unsubscribe(xT), yT.h.unsubscribe(pT), bw(), gw(), ew(), gT.uninstall()
        }
      };
    var Bw = NT(2517),
      Fw = NT(41830),
      Rw = NT(7252),
      Sw = NT(7235),
      Aw = NT(41837),
      Dw = NT(39907),
      Mw = NT(7258),
      uw = NT(41915),
      fw = NT(4050),
      kw = NT(41921);
    const Xw = TT => {
        const wT = Mw.d.indexOf(TT);
        if (wT < 0) throw new Error(`No core action "${TT}"`);
        return wT
      },
      Uw = Xw("primary-fire"),
      lw = Xw("alt-fire"),
      bw = Xw("mid-fire"),
      gw = Xw("jump"),
      ew = Xw("ReloadGun"),
      Lw = Xw("SwapCameraZoom"),
      Ew = Xw("Zoom"),
      iw = Xw("TouchAction1"),
      Kw = {
        SpecialAction1: Xw("SpecialAction1"),
        SpecialAction2: Xw("SpecialAction2")
      },
      jw = (TT, wT) => {
        (0, fw.r)(Rw.Q.PadAction, TT, 0, 0, (0, fw.q)(wT, performance.now()))
      },
      Pw = TT => {
        jw(TT, Fw.qd.Down)
      },
      qw = TT => {
        jw(TT, 0)
      },
      zw = TT => {
        Pw(TT), qw(TT)
      },
      sw = () => {
        const TT = (0, Dw.k)();
        return null !== TT && void 0 !== TT && TT.isCoreRunning ? TT : null
      },
      aw = TT => Fw.r.playerFlags(TT.api.apiView, 0),
      pw = TT => null !== TT && Fw.r.targetBlockId(TT.api.apiView, 0) !== Fw.Xc,
      nw = () => {
        const TT = (0, dT.b)(),
          wT = new hT;
        let NT = !1;
        const yT = (TT, wT) => {
            (0, fw.r)(Rw.Q.PadLook, Fw.Bd.Rate, TT, wT, 0)
          },
          rT = () => {
            NT = !1, wT.reset(), yT(0, 0)
          };
        return {
          update: (dT, rT, xT) => {
            NT || (TT.discardPending(), NT = !0);
            const YT = mT(wT, dT, rT, xT, performance.now());
            yT(YT.yawRadPerSec, YT.pitchRadPerSec);
            const GT = TT.drainLookDelta();
            0 === GT.uC && 0 === GT.gC || (0, fw.r)(Rw.Q.PadLook, Fw.Bd.Gyro, GT.uC, GT.gC, 0)
          },
          release: rT,
          uninstall: rT
        }
      },
      vw = () => {
        const TT = sw();
        return null !== TT && 0 !== (aw(TT) & Fw.Hd.PadSneakToggled)
      },
      Jw = () => {
        const TT = (TT => {
          const wT = TT => function() {
            return (0, uw.e)(), TT(...arguments)
          };
          return {
            primaryFireDown: wT((TT => (jw(Uw, Fw.qd.Down | (TT ? Fw.qd.Repeat : 0)), 0))),
            primaryFireUp: wT((() => {
              qw(Uw)
            })),
            altFireDown: wT((() => (Pw(lw), 0))),
            altFireUp: wT((() => {
              qw(lw)
            })),
            jumpDown: wT((() => {
              zw(gw)
            })),
            specialActionDown: wT((TT => {
              Pw(Kw[TT])
            })),
            specialActionUp: wT((TT => {
              qw(Kw[TT])
            })),
            reloadGun: wT((() => {
              zw(ew)
            })),
            dropItem: wT((TT => {
              jw(Fw.ud.Drop, Fw.qd.Down | (TT ? Fw.qd.Stack : 0))
            })),
            swapCameraZoom: wT((() => {
              zw(Lw)
            })),
            zoom: wT((TT => {
              TT ? Pw(Ew) : qw(Ew)
            })),
            pickBlock: wT((() => (zw(bw), pw(TT()))))
          }
        })(sw);
        let wT = !1,
          NT = null;
        const dT = () => {
          var TT;
          null === (TT = NT) || void 0 === TT || TT(), NT = null
        };
        return {
          bodies: () => TT,
          look: nw(),
          move: (TT, NT) => {
            var yT;
            dT();
            const {
              bits: rT,
              flips: xT
            } = (TT => {
              if (null === TT) return {
                bits: Fw.yd.Peek,
                flips: 0
              };
              const wT = TT.sneakHeld ? Fw.yd.SneakHeld : 0;
              return "hold" === TT.mode ? {
                bits: wT | Fw.yd.SneakHoldMode,
                flips: TT.sneakTogglePressed ? 1 : 0
              } : {
                bits: wT,
                flips: TT.sneakPressed || TT.sneakTogglePressed ? 1 : 0
              }
            })(NT);
            null !== (yT = sw()) && void 0 !== yT && yT.padMove(TT.x, TT.y, TT.magnitude, TT.headingOffset, (TT => Fw.yd.Active | (TT.jumpHeld ? Fw.yd.JumpHeld : 0) | (TT.jumpPressed ? Fw.yd.JumpPressed : 0) | (TT.running ? Fw.yd.Running : 0) | (TT.sprintHeld ? Fw.yd.SprintHeld : 0))(TT) | rT, xT) && (wT = !0), (0, Nw.d)(vw())
          },
          stopMoving: () => {
            var TT;
            wT && (wT = !(null !== (TT = sw()) && void 0 !== TT && TT.padMove(0, 0, 0, 0, 0, 0)), dT(), NT = (0, Sw.v)((() => {
              dT(), (0, Nw.d)(vw())
            })))
          },
          uninstall: dT,
          deviceChanged: TT => {
            var NT;
            "touch" === TT ? ((0, Nw.d)(!1), null !== (NT = sw()) && void 0 !== NT && NT.padMove(0, 0, 0, 0, Fw.yd.EndToggle, 0) && (wT = !1)) : "gamepad" === TT && (0, Nw.d)(vw())
          },
          hasPlayer: () => null !== sw(),
          isPlayerDead: () => {
            var TT;
            return !1 === (null === (TT = sw()) || void 0 === TT ? void 0 : TT.localPlayerAlive())
          },
          isReplayMode: () => {
            const TT = sw();
            return null !== TT && 0 !== (aw(TT) & Fw.Hd.Replay)
          },
          isFreeCameraOn: () => {
            const TT = sw();
            return null !== TT && 0 !== (aw(TT) & Fw.Hd.FreeCam)
          },
          targetsBlock: () => pw(sw()),
          selectedSlotEmpty: () => {
            var TT;
            return !(null !== (TT = sw()) && void 0 !== TT && TT.items.held())
          },
          pickBlockAllowed: () => !!Bw.b.get("creative") && !!Bw.b.get("canPickBlocks"),
          zoomAllowed: () => !!Bw.b.get("canUseZoomKey"),
          scrollHotbar: TT => {
            jw(Fw.ud.Hotbar, Fw.qd.Down | (TT > 0 ? Fw.qd.Next : 0))
          },
          hasFullInventory: Aw.q,
          hasLobbyTab: () => (0, kw.e)({
            lobbyLeaderboardInfo: Bw.b.get("lobbyLeaderboardInfo"),
            lobbyManage: Bw.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var TT, wT, NT, dT;
            const yT = sw();
            return {
              holdingGun: !1 !== (null === yT || void 0 === yT ? void 0 : yT.localPlayerAlive()) && "Gun" === (null === yT || void 0 === yT || null === (TT = yT.items.held()) || void 0 === TT || null === (wT = TT.typeObj) || void 0 === wT ? void 0 : wT.type),
              customButtons: null !== (NT = Bw.b.get("customButtons")) && void 0 !== NT ? NT : null,
              touchscreenActionButton: null !== (dT = Bw.b.get("touchscreenActionButton")) && void 0 !== dT ? dT : null
            }
          },
          pressTouchButton: TT => {
            TT ? Pw(iw) : qw(iw)
          }
        }
      },
      Ow = () => {
        const TT = Ww(Jw()),
          wT = (() => {
            let TT = null,
              wT = !1,
              NT = !1;
            return GT.d.register({
              name: "wheel",
              isActive: () => null !== bT(),
              peek: () => {
                const TT = bT();
                return TT && gT(TT) ? null : {
                  over: "gameplay",
                  stick: (0, oT.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: dT => {
                var yT;
                const rT = bT();
                if (!rT) return;
                if (null !== (0, DT.b)([...kT, ...null !== (yT = rT.keptOpenBy) && void 0 !== yT ? yT : []])) return void rT.close();
                const VT = rT.openButton(),
                  hT = WT(dT.frame, (0, oT.g)().swapSticks),
                  mT = gT(rT) ? hT.move : hT.look;
                TT !== rT ? (TT = rT, wT = !eT(dT, VT) || Math.hypot(mT.x, mT.y) >= xT.E, NT = !1) : NT && (NT = !1, eT(dT, VT) && (wT = !1)), rT.aim(mT);
                const BT = (0, YT.m)("menuConfirm"),
                  FT = (0, YT.m)("menuBack");
                return dT.wasPressed(FT) ? (GT.d.consumeButton(FT), void rT.close()) : dT.wasPressed(BT) || dT.wasPressed(VT) ? (GT.d.consumeButton(BT), GT.d.consumeButton(VT), void rT.commit(!1)) : void(wT && eT(dT, VT) && (wT = !1, rT.commit(!0)))
              },
              onDeactivate: () => {
                NT = null !== TT && bT() === TT, NT || (TT = null, wT = !1)
              }
            })
          })(),
          NT = null;
        return () => {
          TT(), wT(), null === NT || void 0 === NT || NT()
        }
      }
  },
  41852: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      f: () => GT,
      j: () => YT
    });
    var dT = NT(1492),
      yT = NT(41830);
    const rT = new TextDecoder,
      xT = new TextEncoder;

    function YT(TT, wT) {
      const NT = TT.queries.entityName(wT);
      if (NT === yT.xc) return;
      const xT = TT.memoryData(TT.scratch(), 4 + NT, 4, "entity_name's answer");
      if (!xT) return;
      const YT = xT.getUint32(0, !0),
        GT = rT.decode(new Uint8Array(xT.buffer, xT.byteOffset + 4, NT));
      return (0, dT.e)(GT, !1, YT === yT.Wd ? null : YT)
    }

    function GT(TT, wT, NT) {
      const dT = xT.encode(NT);
      if (dT.length > yT.Ab) return !1;
      const rT = TT.memoryView(Uint8Array, TT.scratch(), dT.length, "has_effect's name");
      return !!rT && (rT.set(dT), 1 === TT.queries.hasEffect(wT, dT.length))
    }

    function oT(TT, wT, NT, dT) {
      const xT = TT.queries.blockData(wT, NT, dT);
      if (xT === yT.xc) return;
      const YT = TT.memoryView(Uint8Array, TT.scratch(), xT, "block_data's answer");
      return YT ? JSON.parse(rT.decode(YT)) : void 0
    }
  },
  41915: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      h: () => rT,
      i: () => yT
    });
    let dT = null;

    function yT(TT) {
      dT = TT
    }

    function rT(TT) {
      dT === TT && (dT = null)
    }

    function xT() {
      var TT;
      null === (TT = dT) || void 0 === TT || TT()
    }
  },
  41843: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => KT,
      C: () => bT,
      D: () => UT,
      E: () => kT,
      G: () => eT,
      J: () => MT,
      L: () => uT,
      P: () => RT,
      Q: () => lT,
      U: () => ET,
      W: () => BT,
      _: () => jT,
      ab: () => AT,
      bb: () => ST,
      cb: () => DT,
      d: () => yT,
      eb: () => fT,
      h: () => cT,
      k: () => iT,
      o: () => LT,
      r: () => WT,
      t: () => FT,
      u: () => gT,
      y: () => XT
    });
    var dT = NT(3753);
    const yT = {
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

    function rT(TT, wT) {
      return !ArrayBuffer.isView(TT) || TT instanceof DataView ? Array.isArray(TT) ? TT.map((TT => wT(TT))) : TT : Array.from(TT, (TT => wT(TT)))
    }

    function xT(TT) {
      if ("string" !== typeof TT) return TT;
      for (let wT = 0; wT < TT.length; wT++) {
        const NT = TT.charCodeAt(wT);
        if (NT >= 55296 && NT <= 57343) return GT.decode(YT.encode(TT))
      }
      return TT
    }
    const YT = new TextEncoder,
      GT = new TextDecoder;

    function oT(TT) {
      return TT
    }
    let VT;

    function hT(TT) {
      return null === TT || "object" !== typeof TT ? TT : [xT(TT.policy), xT(TT.zx)]
    }

    function mT(TT) {
      return null === TT || "object" !== typeof TT ? TT : [rT(TT.yN, oT), rT(TT.RV, oT)]
    }

    function WT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.BV), xT(wT.FV)];
      var wT
    }

    function BT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.id, wT.WY];
      var wT
    }

    function FT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.CT, xT(wT.ZT), wT.IT, xT(wT.HT), wT.dw, wT.yw, wT.OY, xT(wT.CY), xT(wT.ZY)];
      var wT
    }

    function RT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.hV, oT), wT.mV];
      var wT
    }

    function ST(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.xY, (TT => xT(TT))), xT(wT.YY), wT.GY];
      var wT
    }

    function AT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.Th, oT), xT(wT.wh), xT(wT.Nh), wT.dh];
      var wT
    }

    function DT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.uN), xT(wT.fN)];
      var wT
    }

    function MT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.wY)];
      var wT
    }

    function uT(TT) {
      return xT(TT)
    }

    function fT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.Px), xT(wT.qx), xT(wT.policy), xT(wT.zx), rT(wT.nx, (TT => xT(TT)))];
      var wT
    }

    function kT(TT) {
      return hT(TT)
    }

    function XT(TT) {
      return hT(TT)
    }

    function UT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.LY)];
      var wT
    }

    function lT(TT) {
      return TT
    }

    function bT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.vY), xT(wT.JY)];
      var wT
    }

    function gT(TT) {
      return xT(TT)
    }

    function eT(TT) {
      return mT(TT)
    }

    function LT(TT) {
      return mT(TT)
    }

    function ET(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.PY)];
      var wT
    }

    function iT(TT) {
      return (VT ??= (0, dT.f)().map((TT => TT.name)), VT).map((wT => {
        return "string" === typeof(NT = TT[wT]) ? xT(NT) : rT(NT, oT);
        var NT
      }))
    }

    function cT(TT) {
      return xT(TT)
    }

    function KT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.yY), xT(wT.rY)];
      var wT
    }

    function jT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.SV, wT.AV, wT.DV];
      var wT
    }
  },
  40729: (TT, wT, NT) => {
    function dT(TT) {
      return TT.includes("Leaf Bed")
    }

    function yT(TT) {
      return / Bed(?: Head)?(?:\||$)/.test(TT) && !dT(TT)
    }

    function rT(TT) {
      return TT.includes(" Strongbed")
    }

    function xT(TT) {
      return dT(TT) || yT(TT) || rT(TT)
    }
    NT.d(wT, {
      e: () => xT,
      i: () => dT,
      j: () => rT,
      k: () => yT
    })
  },
  40726: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(40729),
      yT = NT(12068);
    let rT = null;

    function xT() {
      if (null !== rT) return rT;
      const TT = [],
        wT = [],
        NT = [],
        xT = [];
      for (const rT of Object.keys(yT.n))(0, dT.i)(rT) ? TT.push(rT) : (0, dT.k)(rT) && wT.push(rT), (0, dT.j)(rT) && NT.push(rT), (rT.includes(" Bed Head") || rT.includes(" Strongbed Head")) && xT.push(rT);
      return rT = {
        leafBeds: TT,
        woolBeds: wT,
        strongBeds: NT,
        beds: [...TT, ...wT, ...NT],
        bedHeads: xT
      }, rT
    }
    const YT = {
      get leafBeds() {
        return xT().leafBeds
      },
      get woolBeds() {
        return xT().woolBeds
      },
      get strongBeds() {
        return xT().strongBeds
      },
      get beds() {
        return xT().beds
      },
      get bedHeads() {
        return xT().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41909: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      f: () => YT
    });
    var dT = NT(433),
      yT = NT(12145);
    const rT = new Set(yT.i),
      xT = new Map;

    function YT(TT, wT) {
      let NT = xT.get(wT);
      void 0 === NT && (NT = new Map, xT.set(wT, NT));
      let yT = NT.get(TT);
      return void 0 === yT && (yT = `${TT}${(0,dT.t)(wT)}`, NT.set(TT, yT)), yT
    }
  },
  8822: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      f: () => yT,
      i: () => GT,
      j: () => rT,
      m: () => oT,
      q: () => dT,
      r: () => YT
    });
    let dT = function(TT) {
        return TT[TT.DEFAULT = 0] = "DEFAULT", TT[TT.BOAT = 1] = "BOAT", TT[TT.GLIDER = 2] = "GLIDER", TT[TT.BALLOON = 3] = "BALLOON", TT[TT.SLEEPING = 4] = "SLEEPING", TT[TT.RIDING_MOB = 5] = "RIDING_MOB", TT[TT.CAR = 6] = "CAR", TT[TT.HOVERCRAFT = 7] = "HOVERCRAFT", TT
      }({}),
      yT = function(TT) {
        return TT[TT.WOOD = 0] = "WOOD", TT[TT.OBSIDIAN = 1] = "OBSIDIAN", TT[TT.SPEED = 2] = "SPEED", TT
      }({}),
      rT = function(TT) {
        return TT[TT.WOOD = 0] = "WOOD", TT[TT.IRON = 1] = "IRON", TT[TT.GOLD = 2] = "GOLD", TT[TT.DIAMOND = 3] = "DIAMOND", TT
      }({}),
      xT = function(TT) {
        return TT[TT.YELLOW = 0] = "YELLOW", TT[TT.WHITE = 1] = "WHITE", TT[TT.RED = 2] = "RED", TT[TT.PURPLE = 3] = "PURPLE", TT[TT.PINK = 4] = "PINK", TT[TT.ORANGE = 5] = "ORANGE", TT[TT.MAGENTA = 6] = "MAGENTA", TT[TT.LIME = 7] = "LIME", TT[TT.LIGHT_GRAY = 8] = "LIGHT_GRAY", TT[TT.LIGHT_BLUE = 9] = "LIGHT_BLUE", TT[TT.GREEN = 10] = "GREEN", TT[TT.GRAY = 11] = "GRAY", TT[TT.CYAN = 12] = "CYAN", TT[TT.BROWN = 13] = "BROWN", TT[TT.BLUE = 14] = "BLUE", TT[TT.BLACK = 15] = "BLACK", TT
      }({}),
      YT = function(TT) {
        return TT[TT.ROTATION_1 = 0] = "ROTATION_1", TT[TT.ROTATION_2 = 1] = "ROTATION_2", TT[TT.ROTATION_3 = 2] = "ROTATION_3", TT[TT.ROTATION_4 = 3] = "ROTATION_4", TT
      }({}),
      GT = function(TT) {
        return TT[TT.KART = 0] = "KART", TT[TT.OFF_ROADER = 1] = "OFF_ROADER", TT[TT.CAR = 2] = "CAR", TT[TT.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", TT[TT.ARMORED_CAR = 4] = "ARMORED_CAR", TT[TT.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", TT[TT.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", TT[TT.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", TT
      }({});
    dT.DEFAULT, dT.BOAT, yT.SPEED, dT.GLIDER, rT.DIAMOND, dT.BALLOON, xT.BLACK, dT.SLEEPING, YT.ROTATION_4, dT.RIDING_MOB, dT.CAR, GT.MOONSTONE_MINING_DRILL, dT.HOVERCRAFT;
    let oT = function(TT) {
      return TT[TT.NORMAL = 0] = "NORMAL", TT[TT.GLIDING = 1] = "GLIDING", TT[TT.FLOATING = 2] = "FLOATING", TT
    }({})
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);