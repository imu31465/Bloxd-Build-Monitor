export const id = 156;
export const ids = [156];
export const modules = {
  41625: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => cO,
      f: () => KO
    });
    var kO = EO(3829),
      LO = EO(1759),
      zO = EO(58),
      nO = EO(8955),
      dO = EO(3789),
      BO = EO(1468),
      HO = EO(2436),
      QO = EO(2391),
      hO = EO(1768),
      VO = EO(1358),
      tO = EO(41631),
      gO = EO(1230),
      wO = EO.n(gO),
      bO = EO(1603),
      DO = EO(1674),
      UO = EO(1443),
      RO = EO(1265);
    const KO = "SleepingOverlay";

    function cO() {
      const {
        t: OO
      } = (0, VO.B)(), [yO, EO] = (0, zO.useState)(!1), [gO, cO] = (0, zO.useState)(null), [fO, GO] = (0, zO.useState)(1), [ZO, vO] = (0, zO.useState)(!1), [JO, pO] = (0, zO.useState)(!1), mO = (0, zO.useRef)(0), jO = (0, zO.useRef)(!1), sO = (0, zO.useRef)(!1), oO = (0, zO.useRef)(), iO = (0, zO.useRef)(null);

      function lO() {
        const OO = null !== gO && void 0 !== gO ? gO : "Rested Speed";
        HO.gameBridge.send("wakeUp", JO ? OO : null), iO.current = null, EO(!1), cO(null), GO(1), vO(!1), pO(!1)
      }

      function TO() {
        return !ZO && (lO(), !0)
      }
      return (0, LO.g)("PlayerPhysicsTypeUpdate", (OO => {
        OO !== iO.current && (iO.current = OO, OO === nO.s.SLEEPING ? (sO.current || (mO.current = HO.gameBridge.lookup("cameraZoom", null), sO.current = !0), jO.current = !0, HO.gameBridge.send("setCameraZoom", 3), EO(!0), GO(function() {
          for (const OO of HO.gameBridge.lookup("blocksStandingOn", null)) {
            if (tO.c.leafBeds.includes(OO)) return console.log(`Found leaf bed: ${OO}`), 1;
            if (tO.c.woolBeds.includes(OO)) return console.log(`Found woold bed: ${OO}`), 2;
            if (tO.c.strongBeds.includes(OO)) return console.log(`Found strong bed ${OO}`), 3
          }
          return 1
        }())) : (sO.current = !1, EO(!1), cO(null), GO(1)))
      })), (0, zO.useEffect)((() => () => {
        (0, BO.y)(KO)
      }), []), (0, zO.useEffect)((() => {
        yO ? (0, BO.C)(KO) : ((0, BO.y)(KO), jO.current && (HO.gameBridge.send("setCameraZoom", mO.current), jO.current = !1))
      }), [yO]), (0, UO.s)("overlay", oO, TO, yO), (0, RO.jsx)(kO.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: yO,
        timeout: 300,
        nodeRef: oO,
        unmountOnExit: !0,
        children: (0, RO.jsx)("div", {
          ref: oO,
          onClick: OO => {
            TO() && OO.stopPropagation()
          },
          children: (0, RO.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, RO.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: dO.j.map((yO => (0, RO.jsxs)(FO, {
                restedEffect: yO,
                nd: gO,
                setChosenRestedEffect: cO,
                children: [(0, RO.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, RO.jsx)(QO.b, {
                    text: [{
                      icon: yO
                    }]
                  }), dO.g[yO].shortName]
                }), (0, RO.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: OO(dO.g[yO].description, {
                    time: dO.g[yO].effectLevelDurations[fO] / 6e4
                  })
                })]
              }, yO)))
            }), (0, RO.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, RO.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, RO.jsxs)(hO.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: OO => {
                  JO ? lO() : (vO(!0), (0, bO.gb)((() => {
                    vO(!1), pO(!0)
                  }), !0)), OO.stopPropagation()
                },
                loading: ZO,
                children: [!JO && (0, RO.jsxs)(RO.Fragment, {
                  children: [(0, RO.jsx)(DO.c, {
                    name: "film"
                  }), " ", OO("classicGame:watchAdToGetRestedPerk")]
                }), JO && OO("classicGame:wakeUp")]
              }), (0, RO.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, RO.jsx)("div", {
                  className: wO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === fO
                  }),
                  children: (0, RO.jsx)(QO.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, RO.jsx)("div", {
                  className: wO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === fO
                  }),
                  children: (0, RO.jsx)(QO.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, RO.jsx)("div", {
                  className: wO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === fO
                  }),
                  children: (0, RO.jsx)(QO.b, {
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
    const FO = (0, zO.memo)((function(OO) {
      let {
        children: yO,
        restedEffect: EO,
        nd: kO,
        setChosenRestedEffect: LO
      } = OO;
      return EO === kO ? (0, RO.jsx)(hO.j, {
        onClick: OO => {
          OO.stopPropagation()
        },
        children: yO
      }) : (0, RO.jsx)(hO.g, {
        onClick: OO => {
          LO(EO), OO.stopPropagation()
        },
        children: yO
      })
    }))
  },
  42785: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      startWasmPadGameplay: () => Cy
    });
    var kO = EO(11769);
    var LO = EO(24),
      zO = EO(11673),
      nO = EO(11680),
      dO = EO(11026),
      BO = EO(11062),
      HO = EO(11038),
      QO = EO(11004);
    class hO {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(OO, yO, EO) {
        const kO = (0, QO.i)(OO, yO.lookDeadzone);
        if (Math.hypot(kO.x, kO.y) < .9 || Math.abs(kO.x) < Math.abs(kO.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = EO);
        const LO = (zO = yO.lookSensitivityX, Math.min(1, 100 / zO));
        var zO;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (EO - this.fullTiltSinceMs - 250 * LO) / (200 * LO)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const VO = (OO, yO, EO, kO, LO) => {
        let zO = 1;
        return "boost" === EO.lookCurve ? zO = OO.update(yO, EO, LO) : OO.reset(),
          function(OO, yO) {
            let {
              yawBoost: EO = 1,
              aiming: kO = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const LO = (0, QO.f)((0, QO.i)(OO, yO.lookDeadzone), yO.lookCurve),
              zO = 220 * Math.PI / 180,
              nO = kO ? yO.aimLookSensitivity / 100 : 1,
              dO = yO.lookSensitivityX / 100 * nO,
              BO = yO.lookSensitivityY / 100 * nO;
            return {
              yawRadPerSec: LO.x * zO * dO * EO * (yO.invertLookX ? -1 : 1),
              pitchRadPerSec: LO.y * zO * .7 * BO * (yO.invertLookY ? -1 : 1)
            }
          }(yO, EO, {
            yawBoost: zO,
            aiming: kO
          })
      },
      tO = (OO, yO) => yO ? {
        move: OO.rightStick,
        look: OO.leftStick
      } : {
        move: OO.leftStick,
        look: OO.rightStick
      };
    var gO = EO(1468),
      wO = EO(6153),
      bO = EO(41625),
      DO = EO(2131),
      UO = EO(1352),
      RO = EO(11073),
      KO = EO(11582),
      cO = EO(11694);
    const FO = {
        emoteWheel: zO.d,
        quickChatWheel: KO.b,
        actionWheel: cO.u
      },
      fO = Object.keys(FO),
      GO = "dead",
      ZO = OO => (0, gO.u)().includes(OO),
      vO = [{
        isOpen: zO.h,
        openButton: () => (0, dO.i)("emoteWheel"),
        aim: OO => {
          LO.l.Bh("emoteWheelPadAim", OO)
        },
        commit: OO => {
          LO.l.Bh("requestEmoteWheelPadCommit", OO)
        },
        close: () => {
          LO.l.Bh("requestEmoteWheelClose")
        }
      }, {
        isOpen: KO.b,
        openButton: () => (0, dO.i)("chat"),
        aim: OO => {
          LO.l.Bh(KO.e, OO)
        },
        commit: OO => {
          LO.l.Bh(KO.j, OO)
        },
        close: () => {
          LO.l.Bh(KO.g)
        },
        keptOpenBy: [GO]
      }, {
        isOpen: cO.u,
        openButton: () => (0, dO.i)("actionButton"),
        aim: OO => {
          LO.l.Bh(cO.b, OO)
        },
        commit: OO => {
          LO.l.Bh(cO.i, OO)
        },
        close: () => {
          LO.l.Bh(cO.e)
        }
      }],
      JO = () => {
        var OO;
        return null !== (OO = vO.find((OO => OO.isOpen()))) && void 0 !== OO ? OO : null
      },
      pO = OO => (0, dO.O)(OO.openButton()),
      mO = (OO, yO) => !(0, QO.H)(OO.frame.values, yO);
    var jO = EO(21),
      sO = EO(1962),
      oO = EO(6169),
      iO = EO(11564),
      lO = EO(11065),
      TO = EO(1693),
      uO = EO(2090),
      qO = EO(11518),
      xO = EO(11685),
      NO = EO(2436),
      IO = EO(11616),
      YO = EO(11609),
      XO = EO(11577);
    class aO {
      constructor() {
        this.lostAtMs = null
      }
      update(OO, yO) {
        return OO ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= yO, yO - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class CO {
      constructor(OO, yO) {
        this.press = OO, this.release = yO, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(OO, yO, EO, kO) {
        if (OO && null === this.downAtMs) return this.downAtMs = EO, this.latched = kO, void(this.token = this.press(kO));
        null !== this.downAtMs && (this.latched ? OO && this.end() : !yO && EO - this.downAtMs >= 40 && this.end())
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
        const OO = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(OO)
      }
    }
    const PO = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      rO = OO => {
        let yO = null;
        const EO = new XO.d,
          kO = () => {
            yO && (((OO, yO, EO) => {
              switch (EO.kind) {
                case "reload":
                  return void yO.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void yO.specialActionUp(EO.action);
                case "customButton":
                  return void NO.gameBridge.send("pressCustomButton", {
                    id: EO.id,
                    down: !1
                  });
                case "touchButton":
                  OO.pressTouchButton(!1)
              }
            })(OO, yO.bodies, yO.action), yO = null)
          },
          zO = (EO, LO, zO, nO) => {
            kO(), yO = {
              action: LO,
              bodies: EO,
              heldBy: zO,
              atMs: nO
            }, ((OO, yO, EO) => {
              switch (EO.kind) {
                case "reload":
                  return yO.reloadGun(), void yO.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void yO.specialActionDown(EO.action);
                case "customButton":
                  return void NO.gameBridge.send("pressCustomButton", {
                    id: EO.id,
                    down: !0
                  });
                case "touchButton":
                  OO.pressTouchButton(!0)
              }
            })(OO, EO, LO)
          };
        return {
          update: (nO, HO, hO, VO) => {
            var tO;
            const gO = (0, IO.k)(OO.contextActionInputs()),
              wO = null !== (tO = gO[0]) && void 0 !== tO ? tO : PO;
            (0, YO.d)((0, IO.f)(wO) ? wO : null);
            const bO = (0, IO.d)(gO);
            (0, YO.h)(bO);
            const DO = (0, dO.i)("actionButton");
            if (bO) {
              const OO = EO.update(HO.wasPressed(DO), HO.isHeld(DO), hO, VO);
              "tap" === OO ? zO(nO, wO, [DO], hO) : "hold" === OO && (BO.e.consumeButton(DO), LO.l.Bh(cO.m, gO))
            } else EO.release(), HO.wasPressed(DO) && zO(nO, wO, [DO], hO);
            yO && hO - yO.atMs >= 40 && !yO.heldBy.some((OO => (0, QO.H)(HO.frame.values, OO))) && kO()
          },
          pressPicked: (OO, yO) => {
            zO(OO, yO, [(0, dO.i)("menuConfirm"), (0, dO.i)("actionButton")], performance.now())
          },
          release: () => {
            EO.release(), kO(), (0, YO.d)(null), (0, YO.h)(!1)
          }
        }
      };
    var WO = EO(10999);
    var AO = EO(11628),
      eO = EO(399),
      SO = EO(4114),
      MO = EO(11055),
      Oy = EO(11763);
    class yy {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(OO, yO) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = yO, this.graceEndsMs = yO + 500);
        const EO = yO < this.graceEndsMs;
        return EO && (OO.sneakPressed || OO.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, yO + 300))), OO.sneakHeld ? EO && OO.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: OO.sneakHeld && !this.ignoringHeld,
          sneakPressed: OO.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: OO.sneakTogglePressed && !EO
        }
      }
    }
    var Ey = EO(11745),
      ky = EO(11632),
      Ly = EO(11638),
      zy = EO(11647);
    class ny {
      constructor(OO) {
        this.bodies = OO, this.gesture = new XO.d, this.zoomBodies = null
      }
      update(OO, yO, EO, kO, LO) {
        if (!LO) return this.release(), OO.wasPressed(yO);
        if (null !== this.zoomBodies) return OO.isHeld(yO) || this.endZoom(), !1;
        const zO = this.gesture.update(OO.wasPressed(yO), OO.isHeld(yO), EO, kO);
        return "hold" === zO && OO.isHeld(yO) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === zO
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var OO;
        null === (OO = this.zoomBodies) || void 0 === OO || OO.zoom(!1), this.zoomBodies = null
      }
    }
    var dy = EO(11525),
      By = EO(11590);
    const Hy = () => dy.c[(0, HO.i)().tapHoldTime].wheelMs,
      Qy = () => ((0, iO.d)(), (0, By.c)("controllerMenuKey")),
      hy = (OO, yO, EO) => new CO((EO => {
        const kO = OO.bodies();
        return {
          bodies: kO,
          press: yO(kO, EO)
        }
      }), (OO => {
        let {
          bodies: yO,
          press: kO
        } = OO;
        EO(yO, kO)
      })),
      Vy = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      ty = OO => {
        const yO = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let EO = Vy;
        const zO = new yy,
          nO = LO.l.subscribe("appManagerUpdated|activeInputDevice", (yO => {
            OO.deviceChanged(yO)
          }));
        let hO = null,
          VO = 0;
        const gO = () => {
          hO = null, (0, ky.h)(null)
        };
        let vO = !1;
        const JO = new aO,
          pO = OO.look,
          mO = new XO.d,
          iO = new XO.d,
          NO = rO(OO),
          IO = LO.l.subscribe(cO.q, (yO => {
            NO.pressPicked(OO.bodies(), yO)
          })),
          YO = hy(OO, ((OO, yO) => OO.primaryFireDown(!yO)), ((OO, yO) => {
            OO.primaryFireUp(yO)
          })),
          CO = hy(OO, (OO => OO.altFireDown()), ((OO, yO) => {
            OO.altFireUp(yO)
          }));
        let PO = !1,
          By = -1 / 0,
          ty = !1,
          gy = !1;
        const wy = (0, qO.c)(QO.U),
          by = (0, qO.c)(QO.U),
          Dy = new XO.d;
        let Uy = !1;
        const Ry = new ny((() => OO.bodies())),
          Ky = () => {
            wy.reset(), by.reset(), Dy.release(), Ry.release(), (0, zy.e)(!1), pO.release(), YO.cancel(), (0, Ly.g)(!1), CO.cancel(), NO.release(), mO.release(), iO.release(), gO()
          },
          cy = function() {
            let kO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Ky(), ty = !1, kO || (PO = !1, EO = Vy, Object.assign(yO, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), OO.stopMoving())
          };
        let Fy = !1;
        const fy = function(kO, nO, BO) {
            let hO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, TO.h)()) return void(Fy || (Fy = !0, PO = !1, OO.stopMoving()));
            Fy = !1;
            const VO = (0, HO.i)(),
              tO = ((OO, yO) => {
                const EO = (0, QO.i)(OO, yO),
                  kO = Math.min(1, Math.hypot(EO.x, EO.y));
                return {
                  magnitude: kO,
                  speed: Math.min(1, kO / .8),
                  headingOffset: 0 === kO ? 0 : Math.atan2(EO.x, -EO.y),
                  x: EO.x,
                  y: EO.y
                }
              })(nO, VO.moveDeadzone),
              gO = (0, dO.i)("sprint");
            EO = ((OO, yO) => {
              let {
                sprintPressed: EO,
                magnitude: kO,
                autoSprint: LO,
                nowMs: zO
              } = yO;
              const nO = EO ? zO : OO.latchedAtMs,
                dO = (OO => {
                  let {
                    running: yO,
                    magnitude: EO,
                    sprintPressed: kO,
                    autoSprint: LO
                  } = OO;
                  return !(EO < .5) && (!!kO || !!(LO && EO >= .9) || yO)
                })({
                  running: OO.running,
                  magnitude: kO,
                  sprintPressed: zO - nO <= 1e3,
                  autoSprint: LO
                });
              return {
                running: dO,
                latchedAtMs: dO ? -1 / 0 : nO
              }
            })(EO, {
              sprintPressed: kO.wasPressed(gO),
              magnitude: tO.magnitude,
              autoSprint: VO.autoSprint,
              nowMs: BO
            }), yO.running = EO.running, yO.sprintHeld = kO.isHeld(gO), yO.x = tO.x, yO.y = tO.y, yO.magnitude = tO.speed, yO.headingOffset = tO.headingOffset, tO.magnitude > 0 && (!PO || BO - By >= 1e3) && (By = BO, LO.l.Bh("stickMoved")), PO = tO.magnitude > 0;
            const wO = (0, dO.i)("jump");
            if (yO.jumpHeld = kO.isHeld(wO), yO.jumpPressed = kO.wasPressed(wO), yO.jumpPressed && OO.bodies().jumpDown(), hO) return void OO.move(yO, null);
            const bO = (0, dO.i)("sneak"),
              DO = zO.filter({
                sneakHeld: kO.isHeld(bO),
                sneakPressed: kO.wasPressed(bO),
                sneakTogglePressed: Ry.update(kO, (0, dO.i)("sneakToggle"), BO, Hy(), OO.zoomAllowed())
              }, BO);
            OO.move(yO, {
              ...DO,
              mode: VO.sneakMode
            })
          },
          Gy = (OO, yO) => {
            const EO = (0, dO.i)("chat");
            if ("off" === (0, HO.i)().quickChat) return void(OO.wasPressed(EO) && (BO.e.consumeButton(EO), LO.l.Bh(AO.e)));
            const kO = mO.update(OO.wasPressed(EO), OO.isHeld(EO), yO, Hy());
            "tap" === kO || "hold" === kO && null === (0, uO.b)() ? LO.l.Bh(AO.e) : "hold" === kO && (BO.e.consumeButton(EO), LO.l.Bh(KO.k))
          },
          Zy = (yO, EO) => {
            ((OO, yO) => {
              const EO = (0, xO.e)(),
                kO = (0, dO.i)("emoteWheel");
              if ("wheel" === (0, HO.i)().emoteButton) return OO.wasPressed(kO) && (BO.e.consumeButton(kO), LO.l.Bh("requestEmoteWheelPadOpen", !0)), (0, xO.e)() !== EO;
              const zO = iO.update(OO.wasPressed(kO), OO.isHeld(kO), yO, Hy());
              return "tap" === zO ? LO.l.Bh("requestEmoteRepeatLast") : "hold" === zO && (BO.e.consumeButton(kO), LO.l.Bh("requestEmoteWheelPadOpen", !1)), (0, xO.e)() !== EO
            })(yO, EO) || Gy(yO, EO), yO.wasPressed((0, dO.i)("inventory")) && (BO.e.consumeButton((0, dO.i)("inventory")), (0, sO.K)(Qy(), "inventory", OO.hasFullInventory())), yO.wasPressed((0, dO.i)("pause")) && (BO.e.consumeButton((0, dO.i)("pause")), (0, oO.j)(Qy())), yO.wasPressed((0, dO.i)("leaderboard")) && !(0, wO.g)() && (BO.e.consumeButton((0, dO.i)("leaderboard")), ((OO, yO) => {
              if ("shop" === (0, MO.d)()) return LO.l.Bh(Oy.j), void(0, sO.Q)(OO, eO.m.SHOP, !0);
              (0, sO.T)(OO, yO, (0, SO.q)())
            })(Qy(), OO.hasLobbyTab()))
          },
          vy = (yO, EO) => {
            const kO = OO.bodies();
            ((yO, EO) => {
              const kO = (0, dO.i)("attack"),
                LO = yO.wasPressed(kO);
              LO && !YO.isLatched() && (vO = OO.targetsBlock()), YO.update(LO, yO.isHeld(kO), EO, "toggle" === (0, HO.i)().attackMode), YO.isLatched() && vO ? JO.update(OO.targetsBlock(), EO) && YO.unlatch() : JO.reset(), (0, Ly.g)(YO.isLatched())
            })(yO, EO), CO.update(yO.wasPressed((0, dO.i)("use")), yO.isHeld((0, dO.i)("use")), EO, !1), wy.update(yO.isHeld((0, dO.i)("hotbarPrevious")), EO) && OO.scrollHotbar(-1), by.update(yO.isHeld((0, dO.i)("hotbarNext")), EO) && OO.scrollHotbar(1), ((yO, EO, kO) => {
              const LO = (0, dO.i)("perspective"),
                zO = (0, dO.i)("pickBlock"),
                nO = OO.pickBlockAllowed();
              (0, zy.e)(nO && !Uy && OO.targetsBlock());
              const BO = () => {
                EO.pickBlock() && (Uy = !0, (0, zy.e)(!1))
              };
              if (!nO || zO !== LO) return Dy.release(), yO.wasPressed(LO) && EO.swapCameraZoom(), void(nO && yO.wasPressed(zO) && BO());
              const HO = Dy.update(yO.wasPressed(zO), yO.isHeld(zO), kO, Hy());
              "tap" === HO ? BO() : "hold" === HO && EO.swapCameraZoom()
            })(yO, kO, EO), ((yO, EO, kO) => {
              const LO = (0, dO.i)("drop");
              if (yO.wasPressed(LO)) {
                EO.dropItem(!1);
                const OO = (0, HO.i)();
                "off" !== OO.buttonRepeat && (hO = kO, VO = dy.c[OO.tapHoldTime].dropStackMs, (0, ky.h)(VO))
              }
              null !== hO && (!yO.isHeld(LO) || OO.selectedSlotEmpty() ? gO() : kO - hO >= VO && (gO(), EO.dropItem(!0)))
            })(yO, kO, EO), NO.update(kO, yO, EO, Hy()), Zy(yO, EO)
          },
          Jy = BO.e.register({
            name: "gameplay",
            isActive: () => {
              const yO = PO && "keyboardMouse" === jO.e.get("activeInputDevice") && !(0, lO.A)(),
                EO = (0, lO.i)() ? [GO] : [];
              return ((0, lO.i)() || yO) && (0, RO.f)(EO) && OO.hasPlayer()
            },
            onFrame: OO => {
              const yO = performance.now(),
                EO = (0, HO.i)(),
                LO = ((OO, yO) => yO ? {
                  ...OO,
                  isHeld: EO => EO !== yO && OO.isHeld(EO),
                  wasPressed: EO => EO !== yO && OO.wasPressed(EO),
                  wasReleased: EO => EO !== yO && OO.wasReleased(EO),
                  value: EO => EO === yO ? 0 : OO.value(EO)
                } : OO)(OO, ((OO, yO, EO) => EO && OO.gyroAiming && "button" === OO.gyroActivation && OO.gyroButton !== yO ? OO.gyroButton : null)(EO, (0, dO.i)("pause"), (0, kO.d)().isSupported())),
                nO = tO(LO, EO.swapSticks);
              return (0, lO.i)() ? (ty = !1, (0, RO.f)() ? (gy = !1, pO.update(nO.look, EO, LO.isHeld((0, dO.i)("use"))), fy(LO, nO.move, yO), void vy(LO, yO)) : (gy || (gy = !0, zO.lostToPadScreen(), cy()), void Gy(LO, yO))) : (ty || (Ky(), ty = !0), void fy(LO, nO.move, yO))
            },
            onDeactivate: OO => {
              (0, lO.i)() && zO.lostToPadScreen(), cy(OO)
            },
            onPeekFrame: yO => {
              (0, lO.i)() && (0, RO.f)(fO) && OO.hasPlayer() ? fy(yO, tO(yO, (0, HO.i)().swapSticks).move, performance.now(), !0) : cy()
            }
          }),
          py = (OO => {
            const yO = [(0, RO.n)(GO, (() => OO.hasPlayer() && OO.isPlayerDead())), (0, RO.n)("sleeping", (() => ZO(bO.f))), (0, RO.n)("turnstile", (() => ZO(UO.i))), (0, RO.n)("videoAd", DO.d), (0, RO.n)("replay", (() => (0, wO.g)() || OO.isReplayMode())), (0, RO.n)("freeCamera", (() => OO.isFreeCameraOn())), ...Object.entries(FO).map((OO => {
              let [yO, EO] = OO;
              return (0, RO.n)(yO, EO)
            }))];
            return () => {
              for (const OO of yO) OO()
            }
          })(OO),
          my = (() => {
            const OO = LO.l.subscribe(WO.e, (OO => {
              !OO && (0, lO.i)() && "inGame" === jO.e.get("gameState") && LO.l.Bh("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              LO.l.unsubscribe(OO)
            }
          })();
        return () => {
          cy(), OO.uninstall(), (0, Ey.f)(!1), (0, zy.e)(!1), LO.l.unsubscribe(nO), LO.l.unsubscribe(IO), Jy(), py(), my(), pO.uninstall()
        }
      };
    var gy = EO(2463),
      wy = EO(42791),
      by = EO(7271),
      Dy = EO(7253),
      Uy = EO(42795),
      Ry = EO(40807),
      Ky = EO(7279),
      cy = EO(42884),
      Fy = EO(4050),
      fy = EO(11572);
    const Gy = OO => {
        const yO = Ky.d.indexOf(OO);
        if (yO < 0) throw new Error(`No core action "${OO}"`);
        return yO
      },
      Zy = Gy("primary-fire"),
      vy = Gy("alt-fire"),
      Jy = Gy("mid-fire"),
      py = Gy("jump"),
      my = Gy("ReloadGun"),
      jy = Gy("SwapCameraZoom"),
      sy = Gy("Zoom"),
      oy = Gy("TouchAction1"),
      iy = {
        SpecialAction1: Gy("SpecialAction1"),
        SpecialAction2: Gy("SpecialAction2")
      },
      ly = (OO, yO) => {
        (0, Fy.s)(by.M.PadAction, OO, 0, 0, (0, Fy.q)(yO, performance.now()))
      },
      Ty = OO => {
        ly(OO, wy.ld.Down)
      },
      uy = OO => {
        ly(OO, 0)
      },
      qy = OO => {
        Ty(OO), uy(OO)
      },
      xy = () => {
        const OO = (0, Ry.i)();
        return null !== OO && void 0 !== OO && OO.isCoreRunning ? OO : null
      },
      Ny = OO => wy.r.playerFlags(OO.api.apiView, 0),
      Iy = OO => null !== OO && wy.r.targetBlockId(OO.api.apiView, 0) !== wy.Sc,
      Yy = () => {
        const OO = (0, kO.d)(),
          yO = new hO;
        let EO = !1;
        const LO = (OO, yO) => {
            (0, Fy.s)(by.M.PadLook, wy.vd.Rate, OO, yO, 0)
          },
          zO = () => {
            EO = !1, yO.reset(), LO(0, 0)
          };
        return {
          update: (kO, zO, nO) => {
            EO || (OO.discardPending(), EO = !0);
            const dO = VO(yO, kO, zO, nO, performance.now());
            LO(dO.yawRadPerSec, dO.pitchRadPerSec);
            const BO = OO.drainLookDelta();
            0 === BO.eT && 0 === BO.wq || (0, Fy.s)(by.M.PadLook, wy.vd.Gyro, BO.eT, BO.wq, 0)
          },
          release: zO,
          uninstall: zO
        }
      },
      Xy = () => {
        const OO = xy();
        return null !== OO && 0 !== (Ny(OO) & wy.zd.PadSneakToggled)
      },
      ay = () => {
        const OO = (OO => {
          const yO = OO => function() {
            return (0, cy.b)(), OO(...arguments)
          };
          return {
            primaryFireDown: yO((OO => (ly(Zy, wy.ld.Down | (OO ? wy.ld.Repeat : 0)), 0))),
            primaryFireUp: yO((() => {
              uy(Zy)
            })),
            altFireDown: yO((() => (Ty(vy), 0))),
            altFireUp: yO((() => {
              uy(vy)
            })),
            jumpDown: yO((() => {
              qy(py)
            })),
            specialActionDown: yO((OO => {
              Ty(iy[OO])
            })),
            specialActionUp: yO((OO => {
              uy(iy[OO])
            })),
            reloadGun: yO((() => {
              qy(my)
            })),
            dropItem: yO((OO => {
              ly(wy.pd.Drop, wy.ld.Down | (OO ? wy.ld.Stack : 0))
            })),
            swapCameraZoom: yO((() => {
              qy(jy)
            })),
            zoom: yO((OO => {
              OO ? Ty(sy) : uy(sy)
            })),
            pickBlock: yO((() => (qy(Jy), Iy(OO()))))
          }
        })(xy);
        let yO = !1,
          EO = null;
        const kO = () => {
          var OO;
          null === (OO = EO) || void 0 === OO || OO(), EO = null
        };
        return {
          bodies: () => OO,
          look: Yy(),
          move: (OO, EO) => {
            var LO;
            kO();
            const {
              bits: zO,
              flips: nO
            } = (OO => {
              if (null === OO) return {
                bits: wy.td.Peek,
                flips: 0
              };
              const yO = OO.sneakHeld ? wy.td.SneakHeld : 0;
              return "hold" === OO.mode ? {
                bits: yO | wy.td.SneakHoldMode,
                flips: OO.sneakTogglePressed ? 1 : 0
              } : {
                bits: yO,
                flips: OO.sneakPressed || OO.sneakTogglePressed ? 1 : 0
              }
            })(EO);
            null !== (LO = xy()) && void 0 !== LO && LO.padMove(OO.x, OO.y, OO.magnitude, OO.headingOffset, (OO => wy.td.Active | (OO.jumpHeld ? wy.td.JumpHeld : 0) | (OO.jumpPressed ? wy.td.JumpPressed : 0) | (OO.running ? wy.td.Running : 0) | (OO.sprintHeld ? wy.td.SprintHeld : 0))(OO) | zO, nO) && (yO = !0), (0, Ey.f)(Xy())
          },
          stopMoving: () => {
            var OO;
            yO && (yO = !(null !== (OO = xy()) && void 0 !== OO && OO.padMove(0, 0, 0, 0, 0, 0)), kO(), EO = (0, Dy.C)((() => {
              kO(), (0, Ey.f)(Xy())
            })))
          },
          uninstall: kO,
          deviceChanged: OO => {
            var EO;
            "touch" === OO ? ((0, Ey.f)(!1), null !== (EO = xy()) && void 0 !== EO && EO.padMove(0, 0, 0, 0, wy.td.EndToggle, 0) && (yO = !1)) : "gamepad" === OO && (0, Ey.f)(Xy())
          },
          hasPlayer: () => null !== xy(),
          isPlayerDead: () => {
            var OO;
            return !1 === (null === (OO = xy()) || void 0 === OO ? void 0 : OO.localPlayerAlive())
          },
          isReplayMode: () => {
            const OO = xy();
            return null !== OO && 0 !== (Ny(OO) & wy.zd.Replay)
          },
          isFreeCameraOn: () => {
            const OO = xy();
            return null !== OO && 0 !== (Ny(OO) & wy.zd.FreeCam)
          },
          targetsBlock: () => Iy(xy()),
          selectedSlotEmpty: () => {
            var OO;
            return !(null !== (OO = xy()) && void 0 !== OO && OO.items.held())
          },
          pickBlockAllowed: () => !!gy.e.get("creative") && !!gy.e.get("canPickBlocks"),
          zoomAllowed: () => !!gy.e.get("canUseZoomKey"),
          scrollHotbar: OO => {
            ly(wy.pd.Hotbar, wy.ld.Down | (OO > 0 ? wy.ld.Next : 0))
          },
          hasFullInventory: Uy.n,
          hasLobbyTab: () => (0, fy.e)({
            lobbyLeaderboardInfo: gy.e.get("lobbyLeaderboardInfo"),
            lobbyManage: gy.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var OO, yO, EO, kO;
            const LO = xy();
            return {
              holdingGun: !1 !== (null === LO || void 0 === LO ? void 0 : LO.localPlayerAlive()) && "Gun" === (null === LO || void 0 === LO || null === (OO = LO.items.held()) || void 0 === OO || null === (yO = OO.typeObj) || void 0 === yO ? void 0 : yO.type),
              customButtons: null !== (EO = gy.e.get("customButtons")) && void 0 !== EO ? EO : null,
              touchscreenActionButton: null !== (kO = gy.e.get("touchscreenActionButton")) && void 0 !== kO ? kO : null
            }
          },
          pressTouchButton: OO => {
            OO ? Ty(oy) : uy(oy)
          }
        }
      },
      Cy = () => {
        const OO = ty(ay()),
          yO = (() => {
            let OO = null,
              yO = !1,
              EO = !1;
            return BO.e.register({
              name: "wheel",
              isActive: () => null !== JO(),
              peek: () => {
                const OO = JO();
                return OO && pO(OO) ? null : {
                  over: "gameplay",
                  stick: (0, HO.i)().swapSticks ? "right" : "left"
                }
              },
              onFrame: kO => {
                var LO;
                const zO = JO();
                if (!zO) return;
                if (null !== (0, RO.b)([...fO, ...null !== (LO = zO.keptOpenBy) && void 0 !== LO ? LO : []])) return void zO.close();
                const QO = zO.openButton(),
                  hO = tO(kO.frame, (0, HO.i)().swapSticks),
                  VO = pO(zO) ? hO.move : hO.look;
                OO !== zO ? (OO = zO, yO = !mO(kO, QO) || Math.hypot(VO.x, VO.y) >= nO.E, EO = !1) : EO && (EO = !1, mO(kO, QO) && (yO = !1)), zO.aim(VO);
                const gO = (0, dO.i)("menuConfirm"),
                  wO = (0, dO.i)("menuBack");
                return kO.wasPressed(wO) ? (BO.e.consumeButton(wO), void zO.close()) : kO.wasPressed(gO) || kO.wasPressed(QO) ? (BO.e.consumeButton(gO), BO.e.consumeButton(QO), void zO.commit(!1)) : void(yO && mO(kO, QO) && (yO = !1, zO.commit(!0)))
              },
              onDeactivate: () => {
                EO = null !== OO && JO() === OO, EO || (OO = null, yO = !1)
              }
            })
          })(),
          EO = null;
        return () => {
          OO(), yO(), null === EO || void 0 === EO || EO()
        }
      }
  },
  42816: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => HO,
      g: () => BO,
      i: () => dO
    });
    var kO = EO(1418),
      LO = EO(42791);
    const zO = new TextDecoder,
      nO = new TextEncoder;

    function dO(OO, yO) {
      const EO = OO.queries.entityName(yO);
      if (EO === LO.zc) return;
      const nO = OO.memoryData(OO.scratch(), 4 + EO, 4, "entity_name's answer");
      if (!nO) return;
      const dO = nO.getUint32(0, !0),
        BO = zO.decode(new Uint8Array(nO.buffer, nO.byteOffset + 4, EO));
      return (0, kO.c)(BO, !1, dO === LO.Nd ? null : dO)
    }

    function BO(OO, yO, EO) {
      const kO = nO.encode(EO);
      if (kO.length > LO.yb) return !1;
      const zO = OO.memoryView(Uint8Array, OO.scratch(), kO.length, "has_effect's name");
      return !!zO && (zO.set(kO), 1 === OO.queries.hasEffect(yO, kO.length))
    }

    function HO(OO, yO, EO, kO) {
      const nO = OO.queries.blockData(yO, EO, kO);
      if (nO === LO.zc) return;
      const dO = OO.memoryView(Uint8Array, OO.scratch(), nO, "block_data's answer");
      return dO ? JSON.parse(zO.decode(dO)) : void 0
    }
  },
  42884: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      f: () => zO,
      i: () => LO
    });
    let kO = null;

    function LO(OO) {
      kO = OO
    }

    function zO(OO) {
      kO === OO && (kO = null)
    }

    function nO() {
      var OO;
      null === (OO = kO) || void 0 === OO || OO()
    }
  },
  42804: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => JO,
      E: () => ZO,
      F: () => fO,
      I: () => mO,
      L: () => KO,
      N: () => cO,
      O: () => bO,
      S: () => vO,
      W: () => sO,
      _: () => gO,
      bb: () => TO,
      e: () => LO,
      eb: () => UO,
      g: () => iO,
      ib: () => DO,
      jb: () => RO,
      k: () => oO,
      n: () => jO,
      nb: () => FO,
      p: () => tO,
      r: () => wO,
      s: () => pO,
      w: () => GO,
      x: () => lO
    });
    var kO = EO(3745);
    const LO = {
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

    function zO(OO, yO) {
      return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => yO(OO))) : OO : Array.from(OO, (OO => yO(OO)))
    }

    function nO(OO) {
      if ("string" !== typeof OO) return OO;
      for (let yO = 0; yO < OO.length; yO++) {
        const EO = OO.charCodeAt(yO);
        if (EO >= 55296 && EO <= 57343) return BO.decode(dO.encode(OO))
      }
      return OO
    }
    const dO = new TextEncoder,
      BO = new TextDecoder;

    function HO(OO) {
      return OO
    }
    let QO;

    function hO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [nO(OO.policy), nO(OO.Md)]
    }

    function VO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [zO(OO.KE, HO), zO(OO.NB, HO)]
    }

    function tO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Rd), nO(yO.Kd)];
      var yO
    }

    function gO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.id, yO.eB];
      var yO
    }

    function wO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.gz, nO(yO.wz), yO.bz, nO(yO.Rz), yO.fz, yO.Gz, yO.Ln, nO(yO.zn), nO(yO.nn)];
      var yO
    }

    function bO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.wn, HO), yO.bn];
      var yO
    }

    function DO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.zH, (OO => nO(OO))), nO(yO.nH), yO.dH];
      var yO
    }

    function UO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.sd, HO), nO(yO.od), nO(yO.ld), yO.Td];
      var yO
    }

    function RO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nk), nO(yO.dk)];
      var yO
    }

    function KO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Fd)];
      var yO
    }

    function cO(OO) {
      return nO(OO)
    }

    function FO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.ed), nO(yO.Sd), nO(yO.policy), nO(yO.Md), zO(yO.OB, (OO => nO(OO)))];
      var yO
    }

    function fO(OO) {
      return hO(OO)
    }

    function GO(OO) {
      return hO(OO)
    }

    function ZO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.zd)];
      var yO
    }

    function vO(OO) {
      return OO
    }

    function JO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Dn), nO(yO.Un)];
      var yO
    }

    function pO(OO) {
      return nO(OO)
    }

    function mO(OO) {
      return VO(OO)
    }

    function jO(OO) {
      return VO(OO)
    }

    function sO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nd)];
      var yO
    }

    function oO(OO) {
      return (QO ??= (0, kO.c)().map((OO => OO.name)), QO).map((yO => {
        return "string" === typeof(EO = OO[yO]) ? nO(EO) : zO(EO, HO);
        var EO
      }))
    }

    function iO(OO) {
      return nO(OO)
    }

    function lO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.WB), nO(yO.AB)];
      var yO
    }

    function TO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.kB, yO.LB, yO.zB];
      var yO
    }
  },
  41634: (OO, yO, EO) => {
    function kO(OO) {
      return OO.includes("Leaf Bed")
    }

    function LO(OO) {
      return / Bed(?: Head)?(?:\||$)/.test(OO) && !kO(OO)
    }

    function zO(OO) {
      return OO.includes(" Strongbed")
    }

    function nO(OO) {
      return kO(OO) || LO(OO) || zO(OO)
    }
    EO.d(yO, {
      d: () => nO,
      e: () => kO,
      f: () => zO,
      g: () => LO
    })
  },
  41631: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(41634),
      LO = EO(12305);
    let zO = null;

    function nO() {
      if (null !== zO) return zO;
      const OO = [],
        yO = [],
        EO = [],
        nO = [];
      for (const zO of Object.keys(LO.n))(0, kO.e)(zO) ? OO.push(zO) : (0, kO.g)(zO) && yO.push(zO), (0, kO.f)(zO) && EO.push(zO), (zO.includes(" Bed Head") || zO.includes(" Strongbed Head")) && nO.push(zO);
      return zO = {
        leafBeds: OO,
        woolBeds: yO,
        strongBeds: EO,
        beds: [...OO, ...yO, ...EO],
        bedHeads: nO
      }, zO
    }
    const dO = {
      get leafBeds() {
        return nO().leafBeds
      },
      get woolBeds() {
        return nO().woolBeds
      },
      get strongBeds() {
        return nO().strongBeds
      },
      get beds() {
        return nO().beds
      },
      get bedHeads() {
        return nO().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42875: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      i: () => dO
    });
    var kO = EO(404),
      LO = EO(12386);
    const zO = new Set(LO.m),
      nO = new Map;

    function dO(OO, yO) {
      let EO = nO.get(yO);
      void 0 === EO && (EO = new Map, nO.set(yO, EO));
      let LO = EO.get(OO);
      return void 0 === LO && (LO = `${OO}${(0,kO.t)(yO)}`, EO.set(OO, LO)), LO
    }
  },
  8955: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      f: () => LO,
      h: () => BO,
      l: () => zO,
      o: () => HO,
      s: () => kO,
      u: () => dO
    });
    let kO = function(OO) {
        return OO[OO.DEFAULT = 0] = "DEFAULT", OO[OO.BOAT = 1] = "BOAT", OO[OO.GLIDER = 2] = "GLIDER", OO[OO.BALLOON = 3] = "BALLOON", OO[OO.SLEEPING = 4] = "SLEEPING", OO[OO.RIDING_MOB = 5] = "RIDING_MOB", OO[OO.CAR = 6] = "CAR", OO[OO.HOVERCRAFT = 7] = "HOVERCRAFT", OO
      }({}),
      LO = function(OO) {
        return OO[OO.WOOD = 0] = "WOOD", OO[OO.OBSIDIAN = 1] = "OBSIDIAN", OO[OO.SPEED = 2] = "SPEED", OO
      }({}),
      zO = function(OO) {
        return OO[OO.WOOD = 0] = "WOOD", OO[OO.IRON = 1] = "IRON", OO[OO.GOLD = 2] = "GOLD", OO[OO.DIAMOND = 3] = "DIAMOND", OO
      }({}),
      nO = function(OO) {
        return OO[OO.YELLOW = 0] = "YELLOW", OO[OO.WHITE = 1] = "WHITE", OO[OO.RED = 2] = "RED", OO[OO.PURPLE = 3] = "PURPLE", OO[OO.PINK = 4] = "PINK", OO[OO.ORANGE = 5] = "ORANGE", OO[OO.MAGENTA = 6] = "MAGENTA", OO[OO.LIME = 7] = "LIME", OO[OO.LIGHT_GRAY = 8] = "LIGHT_GRAY", OO[OO.LIGHT_BLUE = 9] = "LIGHT_BLUE", OO[OO.GREEN = 10] = "GREEN", OO[OO.GRAY = 11] = "GRAY", OO[OO.CYAN = 12] = "CYAN", OO[OO.BROWN = 13] = "BROWN", OO[OO.BLUE = 14] = "BLUE", OO[OO.BLACK = 15] = "BLACK", OO
      }({}),
      dO = function(OO) {
        return OO[OO.ROTATION_1 = 0] = "ROTATION_1", OO[OO.ROTATION_2 = 1] = "ROTATION_2", OO[OO.ROTATION_3 = 2] = "ROTATION_3", OO[OO.ROTATION_4 = 3] = "ROTATION_4", OO
      }({}),
      BO = function(OO) {
        return OO[OO.KART = 0] = "KART", OO[OO.OFF_ROADER = 1] = "OFF_ROADER", OO[OO.CAR = 2] = "CAR", OO[OO.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", OO[OO.ARMORED_CAR = 4] = "ARMORED_CAR", OO[OO.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", OO[OO.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", OO[OO.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", OO
      }({});
    kO.DEFAULT, kO.BOAT, LO.SPEED, kO.GLIDER, zO.DIAMOND, kO.BALLOON, nO.BLACK, kO.SLEEPING, dO.ROTATION_4, kO.RIDING_MOB, kO.CAR, BO.MOONSTONE_MINING_DRILL, kO.HOVERCRAFT;
    let HO = function(OO) {
      return OO[OO.NORMAL = 0] = "NORMAL", OO[OO.GLIDING = 1] = "GLIDING", OO[OO.FLOATING = 2] = "FLOATING", OO
    }({})
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);