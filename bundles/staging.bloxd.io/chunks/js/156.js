export const id = 156;
export const ids = [156];
export const modules = {
  41971: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => AY,
      g: () => GY
    });
    var lY = bY(3882),
      HY = bY(1897),
      vY = bY(64),
      qY = bY(9232),
      BY = bY(3850),
      VY = bY(1626),
      yY = bY(2547),
      pY = bY(2503),
      ZY = bY(1900),
      fY = bY(1517),
      CY = bY(41974),
      oY = bY(1391),
      FY = bY.n(oY),
      xY = bY(1760),
      KY = bY(1813),
      eY = bY(1598),
      DY = bY(1418);
    const GY = "SleepingOverlay";

    function AY() {
      const {
        t: YY
      } = (0, fY.B)(), [QY, bY] = (0, vY.useState)(!1), [oY, AY] = (0, vY.useState)(null), [mY, PY] = (0, vY.useState)(1), [rY, jY] = (0, vY.useState)(!1), [cY, hY] = (0, vY.useState)(!1), wY = (0, vY.useRef)(0), dY = (0, vY.useRef)(!1), gY = (0, vY.useRef)(!1), zY = (0, vY.useRef)(), iY = (0, vY.useRef)(null);

      function uY() {
        const YY = null !== oY && void 0 !== oY ? oY : "Rested Speed";
        yY.gameBridge.send("wakeUp", cY ? YY : null), iY.current = null, bY(!1), AY(null), PY(1), jY(!1), hY(!1)
      }

      function OY() {
        return !rY && (uY(), !0)
      }
      return (0, HY.e)("PlayerPhysicsTypeUpdate", (YY => {
        YY !== iY.current && (iY.current = YY, YY === qY.r.SLEEPING ? (gY.current || (wY.current = yY.gameBridge.lookup("cameraZoom", null), gY.current = !0), dY.current = !0, yY.gameBridge.send("setCameraZoom", 3), bY(!0), PY(function() {
          for (const YY of yY.gameBridge.lookup("blocksStandingOn", null)) {
            if (CY.c.leafBeds.includes(YY)) return console.log(`Found leaf bed: ${YY}`), 1;
            if (CY.c.woolBeds.includes(YY)) return console.log(`Found woold bed: ${YY}`), 2;
            if (CY.c.strongBeds.includes(YY)) return console.log(`Found strong bed ${YY}`), 3
          }
          return 1
        }())) : (gY.current = !1, bY(!1), AY(null), PY(1)))
      })), (0, vY.useEffect)((() => () => {
        (0, VY.u)(GY)
      }), []), (0, vY.useEffect)((() => {
        QY ? (0, VY.v)(GY) : ((0, VY.u)(GY), dY.current && (yY.gameBridge.send("setCameraZoom", wY.current), dY.current = !1))
      }), [QY]), (0, eY.s)("overlay", zY, OY, QY), (0, DY.jsx)(lY.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: QY,
        timeout: 300,
        nodeRef: zY,
        unmountOnExit: !0,
        children: (0, DY.jsx)("div", {
          ref: zY,
          onClick: YY => {
            OY() && YY.stopPropagation()
          },
          children: (0, DY.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, DY.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: BY.k.map((QY => (0, DY.jsxs)(LY, {
                restedEffect: QY,
                aq: oY,
                setChosenRestedEffect: AY,
                children: [(0, DY.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, DY.jsx)(pY.b, {
                    text: [{
                      icon: QY
                    }]
                  }), BY.g[QY].shortName]
                }), (0, DY.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: YY(BY.g[QY].description, {
                    time: BY.g[QY].effectLevelDurations[mY] / 6e4
                  })
                })]
              }, QY)))
            }), (0, DY.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, DY.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, DY.jsxs)(ZY.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: YY => {
                  cY ? uY() : (jY(!0), (0, xY.jb)((() => {
                    jY(!1), hY(!0)
                  }), !0)), YY.stopPropagation()
                },
                loading: rY,
                children: [!cY && (0, DY.jsxs)(DY.Fragment, {
                  children: [(0, DY.jsx)(KY.e, {
                    name: "film"
                  }), " ", YY("classicGame:watchAdToGetRestedPerk")]
                }), cY && YY("classicGame:wakeUp")]
              }), (0, DY.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, DY.jsx)("div", {
                  className: FY()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === mY
                  }),
                  children: (0, DY.jsx)(pY.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, DY.jsx)("div", {
                  className: FY()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === mY
                  }),
                  children: (0, DY.jsx)(pY.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, DY.jsx)("div", {
                  className: FY()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === mY
                  }),
                  children: (0, DY.jsx)(pY.b, {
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
    const LY = (0, vY.memo)((function(YY) {
      let {
        children: QY,
        restedEffect: bY,
        aq: lY,
        setChosenRestedEffect: HY
      } = YY;
      return bY === lY ? (0, DY.jsx)(ZY.n, {
        onClick: YY => {
          YY.stopPropagation()
        },
        children: QY
      }) : (0, DY.jsx)(ZY.g, {
        onClick: YY => {
          HY(bY), YY.stopPropagation()
        },
        children: QY
      })
    }))
  },
  43142: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      startWasmPadGameplay: () => MQ
    });
    var lY = bY(12011);
    var HY = bY(18),
      vY = bY(11907),
      qY = bY(11920),
      BY = bY(11272),
      VY = bY(11308),
      yY = bY(11282),
      pY = bY(11243);
    class ZY {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(YY, QY, bY) {
        const lY = (0, pY.l)(YY, QY.lookDeadzone);
        if (Math.hypot(lY.x, lY.y) < .9 || Math.abs(lY.x) < Math.abs(lY.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = bY);
        const HY = (vY = QY.lookSensitivityX, Math.min(1, 100 / vY));
        var vY;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (bY - this.fullTiltSinceMs - 250 * HY) / (200 * HY)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const fY = (YY, QY, bY, lY, HY) => {
        let vY = 1;
        return "boost" === bY.lookCurve ? vY = YY.update(QY, bY, HY) : YY.reset(),
          function(YY, QY) {
            let {
              yawBoost: bY = 1,
              aiming: lY = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const HY = (0, pY.h)((0, pY.l)(YY, QY.lookDeadzone), QY.lookCurve),
              vY = 220 * Math.PI / 180,
              qY = lY ? QY.aimLookSensitivity / 100 : 1,
              BY = QY.lookSensitivityX / 100 * qY,
              VY = QY.lookSensitivityY / 100 * qY;
            return {
              yawRadPerSec: HY.x * vY * BY * bY * (QY.invertLookX ? -1 : 1),
              pitchRadPerSec: HY.y * vY * .7 * VY * (QY.invertLookY ? -1 : 1)
            }
          }(QY, bY, {
            yawBoost: vY,
            aiming: lY
          })
      },
      CY = (YY, QY) => QY ? {
        move: YY.rightStick,
        look: YY.leftStick
      } : {
        move: YY.leftStick,
        look: YY.rightStick
      };
    var oY = bY(1626),
      FY = bY(6310),
      xY = bY(41971),
      KY = bY(2280),
      eY = bY(1508),
      DY = bY(11326),
      GY = bY(11839),
      AY = bY(11938);
    const LY = {
        emoteWheel: vY.g,
        quickChatWheel: GY.c,
        actionWheel: AY.o
      },
      mY = Object.keys(LY),
      PY = "dead",
      rY = YY => (0, oY.r)().includes(YY),
      jY = [{
        isOpen: vY.k,
        openButton: () => (0, BY.h)("emoteWheel"),
        aim: YY => {
          HY.n.Rp("emoteWheelPadAim", YY)
        },
        commit: YY => {
          HY.n.Rp("requestEmoteWheelPadCommit", YY)
        },
        close: () => {
          HY.n.Rp("requestEmoteWheelClose")
        }
      }, {
        isOpen: GY.c,
        openButton: () => (0, BY.h)("chat"),
        aim: YY => {
          HY.n.Rp(GY.f, YY)
        },
        commit: YY => {
          HY.n.Rp(GY.i, YY)
        },
        close: () => {
          HY.n.Rp(GY.g)
        },
        keptOpenBy: [PY]
      }, {
        isOpen: AY.o,
        openButton: () => (0, BY.h)("actionButton"),
        aim: YY => {
          HY.n.Rp(AY.d, YY)
        },
        commit: YY => {
          HY.n.Rp(AY.g, YY)
        },
        close: () => {
          HY.n.Rp(AY.e)
        }
      }],
      cY = () => {
        var YY;
        return null !== (YY = jY.find((YY => YY.isOpen()))) && void 0 !== YY ? YY : null
      },
      hY = YY => (0, BY.M)(YY.openButton()),
      wY = (YY, QY) => !(0, pY.K)(YY.frame.values, QY);
    var dY = bY(16),
      gY = bY(2092),
      zY = bY(6330),
      iY = bY(11827),
      uY = bY(11317),
      OY = bY(1843),
      WY = bY(2220),
      tY = bY(11797),
      EY = bY(11929),
      UY = bY(2547),
      NY = bY(11874),
      IY = bY(11866),
      sY = bY(11837);
    class nY {
      constructor() {
        this.lostAtMs = null
      }
      update(YY, QY) {
        return YY ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= QY, QY - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class MY {
      constructor(YY, QY) {
        this.press = YY, this.release = QY, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(YY, QY, bY, lY) {
        if (YY && null === this.downAtMs) return this.downAtMs = bY, this.latched = lY, void(this.token = this.press(lY));
        null !== this.downAtMs && (this.latched ? YY && this.end() : !QY && bY - this.downAtMs >= 40 && this.end())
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
        const YY = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(YY)
      }
    }
    const aY = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      XY = YY => {
        let QY = null;
        const bY = new sY.c,
          lY = () => {
            QY && (((YY, QY, bY) => {
              switch (bY.kind) {
                case "reload":
                  return void QY.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void QY.specialActionUp(bY.action);
                case "customButton":
                  return void UY.gameBridge.send("pressCustomButton", {
                    id: bY.id,
                    down: !1
                  });
                case "touchButton":
                  YY.pressTouchButton(!1)
              }
            })(YY, QY.bodies, QY.action), QY = null)
          },
          vY = (bY, HY, vY, qY) => {
            lY(), QY = {
              action: HY,
              bodies: bY,
              heldBy: vY,
              atMs: qY
            }, ((YY, QY, bY) => {
              switch (bY.kind) {
                case "reload":
                  return QY.reloadGun(), void QY.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void QY.specialActionDown(bY.action);
                case "customButton":
                  return void UY.gameBridge.send("pressCustomButton", {
                    id: bY.id,
                    down: !0
                  });
                case "touchButton":
                  YY.pressTouchButton(!0)
              }
            })(YY, bY, HY)
          };
        return {
          update: (qY, yY, ZY, fY) => {
            var CY;
            const oY = (0, NY.k)(YY.contextActionInputs()),
              FY = null !== (CY = oY[0]) && void 0 !== CY ? CY : aY;
            (0, IY.d)((0, NY.h)(FY) ? FY : null);
            const xY = (0, NY.e)(oY);
            (0, IY.h)(xY);
            const KY = (0, BY.h)("actionButton");
            if (xY) {
              const YY = bY.update(yY.wasPressed(KY), yY.isHeld(KY), ZY, fY);
              "tap" === YY ? vY(qY, FY, [KY], ZY) : "hold" === YY && (VY.e.consumeButton(KY), HY.n.Rp(AY.k, oY))
            } else bY.release(), yY.wasPressed(KY) && vY(qY, FY, [KY], ZY);
            QY && ZY - QY.atMs >= 40 && !QY.heldBy.some((YY => (0, pY.K)(yY.frame.values, YY))) && lY()
          },
          pressPicked: (YY, QY) => {
            vY(YY, QY, [(0, BY.h)("menuConfirm"), (0, BY.h)("actionButton")], performance.now())
          },
          release: () => {
            bY.release(), lY(), (0, IY.d)(null), (0, IY.h)(!1)
          }
        }
      };
    var TY = bY(11236);
    var RY = bY(11884),
      SY = bY(438),
      JY = bY(4196),
      kY = bY(11303),
      YQ = bY(12006);
    class QQ {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(YY, QY) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = QY, this.graceEndsMs = QY + 500);
        const bY = QY < this.graceEndsMs;
        return bY && (YY.sneakPressed || YY.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, QY + 300))), YY.sneakHeld ? bY && YY.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: YY.sneakHeld && !this.ignoringHeld,
          sneakPressed: YY.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: YY.sneakTogglePressed && !bY
        }
      }
    }
    var bQ = bY(11987),
      lQ = bY(11886),
      HQ = bY(11888),
      vQ = bY(11890);
    class qQ {
      constructor(YY) {
        this.bodies = YY, this.gesture = new sY.c, this.zoomBodies = null
      }
      update(YY, QY, bY, lY, HY) {
        if (!HY) return this.release(), YY.wasPressed(QY);
        if (null !== this.zoomBodies) return YY.isHeld(QY) || this.endZoom(), !1;
        const vY = this.gesture.update(YY.wasPressed(QY), YY.isHeld(QY), bY, lY);
        return "hold" === vY && YY.isHeld(QY) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === vY
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var YY;
        null === (YY = this.zoomBodies) || void 0 === YY || YY.zoom(!1), this.zoomBodies = null
      }
    }
    var BQ = bY(11800),
      VQ = bY(11846);
    const yQ = () => BQ.e[(0, yY.j)().tapHoldTime].wheelMs,
      pQ = () => ((0, iY.b)(), (0, VQ.b)("controllerMenuKey")),
      ZQ = (YY, QY, bY) => new MY((bY => {
        const lY = YY.bodies();
        return {
          bodies: lY,
          press: QY(lY, bY)
        }
      }), (YY => {
        let {
          bodies: QY,
          press: lY
        } = YY;
        bY(QY, lY)
      })),
      fQ = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      CQ = YY => {
        const QY = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let bY = fQ;
        const vY = new QQ,
          qY = HY.n.subscribe("appManagerUpdated|activeInputDevice", (QY => {
            YY.deviceChanged(QY)
          }));
        let ZY = null,
          fY = 0;
        const oY = () => {
          ZY = null, (0, lQ.e)(null)
        };
        let jY = !1;
        const cY = new nY,
          hY = YY.look,
          wY = new sY.c,
          iY = new sY.c,
          UY = XY(YY),
          NY = HY.n.subscribe(AY.n, (QY => {
            UY.pressPicked(YY.bodies(), QY)
          })),
          IY = ZQ(YY, ((YY, QY) => YY.primaryFireDown(!QY)), ((YY, QY) => {
            YY.primaryFireUp(QY)
          })),
          MY = ZQ(YY, (YY => YY.altFireDown()), ((YY, QY) => {
            YY.altFireUp(QY)
          }));
        let aY = !1,
          VQ = -1 / 0,
          CQ = !1,
          oQ = !1;
        const FQ = (0, tY.c)(pY.$),
          xQ = (0, tY.c)(pY.$),
          KQ = new sY.c;
        let eQ = !1;
        const DQ = new qQ((() => YY.bodies())),
          GQ = () => {
            FQ.reset(), xQ.reset(), KQ.release(), DQ.release(), (0, vQ.g)(!1), hY.release(), IY.cancel(), (0, HQ.h)(!1), MY.cancel(), UY.release(), wY.release(), iY.release(), oY()
          },
          AQ = function() {
            let lY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            GQ(), CQ = !1, lY || (aY = !1, bY = fQ, Object.assign(QY, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), YY.stopMoving())
          };
        let LQ = !1;
        const mQ = function(lY, qY, VY) {
            let ZY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, OY.h)()) return void(LQ || (LQ = !0, aY = !1, YY.stopMoving()));
            LQ = !1;
            const fY = (0, yY.j)(),
              CY = ((YY, QY) => {
                const bY = (0, pY.l)(YY, QY),
                  lY = Math.min(1, Math.hypot(bY.x, bY.y));
                return {
                  magnitude: lY,
                  speed: Math.min(1, lY / .8),
                  headingOffset: 0 === lY ? 0 : Math.atan2(bY.x, -bY.y),
                  x: bY.x,
                  y: bY.y
                }
              })(qY, fY.moveDeadzone),
              oY = (0, BY.h)("sprint");
            bY = ((YY, QY) => {
              let {
                sprintPressed: bY,
                magnitude: lY,
                autoSprint: HY,
                nowMs: vY
              } = QY;
              const qY = bY ? vY : YY.latchedAtMs,
                BY = (YY => {
                  let {
                    running: QY,
                    magnitude: bY,
                    sprintPressed: lY,
                    autoSprint: HY
                  } = YY;
                  return !(bY < .5) && (!!lY || !!(HY && bY >= .9) || QY)
                })({
                  running: YY.running,
                  magnitude: lY,
                  sprintPressed: vY - qY <= 1e3,
                  autoSprint: HY
                });
              return {
                running: BY,
                latchedAtMs: BY ? -1 / 0 : qY
              }
            })(bY, {
              sprintPressed: lY.wasPressed(oY),
              magnitude: CY.magnitude,
              autoSprint: fY.autoSprint,
              nowMs: VY
            }), QY.running = bY.running, QY.sprintHeld = lY.isHeld(oY), QY.x = CY.x, QY.y = CY.y, QY.magnitude = CY.speed, QY.headingOffset = CY.headingOffset, CY.magnitude > 0 && (!aY || VY - VQ >= 1e3) && (VQ = VY, HY.n.Rp("stickMoved")), aY = CY.magnitude > 0;
            const FY = (0, BY.h)("jump");
            if (QY.jumpHeld = lY.isHeld(FY), QY.jumpPressed = lY.wasPressed(FY), QY.jumpPressed && YY.bodies().jumpDown(), ZY) return void YY.move(QY, null);
            const xY = (0, BY.h)("sneak"),
              KY = vY.filter({
                sneakHeld: lY.isHeld(xY),
                sneakPressed: lY.wasPressed(xY),
                sneakTogglePressed: DQ.update(lY, (0, BY.h)("sneakToggle"), VY, yQ(), YY.zoomAllowed())
              }, VY);
            YY.move(QY, {
              ...KY,
              mode: fY.sneakMode
            })
          },
          PQ = (YY, QY) => {
            const bY = (0, BY.h)("chat");
            if ("off" === (0, yY.j)().quickChat) return void(YY.wasPressed(bY) && (VY.e.consumeButton(bY), HY.n.Rp(RY.d)));
            const lY = wY.update(YY.wasPressed(bY), YY.isHeld(bY), QY, yQ());
            "tap" === lY || "hold" === lY && null === (0, WY.d)() ? HY.n.Rp(RY.d) : "hold" === lY && (VY.e.consumeButton(bY), HY.n.Rp(GY.m))
          },
          rQ = (QY, bY) => {
            ((YY, QY) => {
              const bY = (0, EY.b)(),
                lY = (0, BY.h)("emoteWheel");
              if ("wheel" === (0, yY.j)().emoteButton) return YY.wasPressed(lY) && (VY.e.consumeButton(lY), HY.n.Rp("requestEmoteWheelPadOpen", !0)), (0, EY.b)() !== bY;
              const vY = iY.update(YY.wasPressed(lY), YY.isHeld(lY), QY, yQ());
              return "tap" === vY ? HY.n.Rp("requestEmoteRepeatLast") : "hold" === vY && (VY.e.consumeButton(lY), HY.n.Rp("requestEmoteWheelPadOpen", !1)), (0, EY.b)() !== bY
            })(QY, bY) || PQ(QY, bY), QY.wasPressed((0, BY.h)("inventory")) && (VY.e.consumeButton((0, BY.h)("inventory")), (0, gY.K)(pQ(), "inventory", YY.hasFullInventory())), QY.wasPressed((0, BY.h)("pause")) && (VY.e.consumeButton((0, BY.h)("pause")), (0, zY.i)(pQ())), QY.wasPressed((0, BY.h)("leaderboard")) && !(0, FY.e)() && (VY.e.consumeButton((0, BY.h)("leaderboard")), ((YY, QY) => {
              if ("shop" === (0, kY.d)()) return HY.n.Rp(YQ.j), void(0, gY.O)(YY, SY.n.SHOP, !0);
              (0, gY.Q)(YY, QY, (0, JY.z)())
            })(pQ(), YY.hasLobbyTab()))
          },
          jQ = (QY, bY) => {
            const lY = YY.bodies();
            ((QY, bY) => {
              const lY = (0, BY.h)("attack"),
                HY = QY.wasPressed(lY);
              HY && !IY.isLatched() && (jY = YY.targetsBlock()), IY.update(HY, QY.isHeld(lY), bY, "toggle" === (0, yY.j)().attackMode), IY.isLatched() && jY ? cY.update(YY.targetsBlock(), bY) && IY.unlatch() : cY.reset(), (0, HQ.h)(IY.isLatched())
            })(QY, bY), MY.update(QY.wasPressed((0, BY.h)("use")), QY.isHeld((0, BY.h)("use")), bY, !1), FQ.update(QY.isHeld((0, BY.h)("hotbarPrevious")), bY) && YY.scrollHotbar(-1), xQ.update(QY.isHeld((0, BY.h)("hotbarNext")), bY) && YY.scrollHotbar(1), ((QY, bY, lY) => {
              const HY = (0, BY.h)("perspective"),
                vY = (0, BY.h)("pickBlock"),
                qY = YY.pickBlockAllowed();
              (0, vQ.g)(qY && !eQ && YY.targetsBlock());
              const VY = () => {
                bY.pickBlock() && (eQ = !0, (0, vQ.g)(!1))
              };
              if (!qY || vY !== HY) return KQ.release(), QY.wasPressed(HY) && bY.swapCameraZoom(), void(qY && QY.wasPressed(vY) && VY());
              const yY = KQ.update(QY.wasPressed(vY), QY.isHeld(vY), lY, yQ());
              "tap" === yY ? VY() : "hold" === yY && bY.swapCameraZoom()
            })(QY, lY, bY), ((QY, bY, lY) => {
              const HY = (0, BY.h)("drop");
              if (QY.wasPressed(HY)) {
                bY.dropItem(!1);
                const YY = (0, yY.j)();
                "off" !== YY.buttonRepeat && (ZY = lY, fY = BQ.e[YY.tapHoldTime].dropStackMs, (0, lQ.e)(fY))
              }
              null !== ZY && (!QY.isHeld(HY) || YY.selectedSlotEmpty() ? oY() : lY - ZY >= fY && (oY(), bY.dropItem(!0)))
            })(QY, lY, bY), UY.update(lY, QY, bY, yQ()), rQ(QY, bY)
          },
          cQ = VY.e.register({
            name: "gameplay",
            isActive: () => {
              const QY = aY && "keyboardMouse" === dY.d.get("activeInputDevice") && !(0, uY.B)(),
                bY = (0, uY.l)() ? [PY] : [];
              return ((0, uY.l)() || QY) && (0, DY.f)(bY) && YY.hasPlayer()
            },
            onFrame: YY => {
              const QY = performance.now(),
                bY = (0, yY.j)(),
                HY = ((YY, QY) => QY ? {
                  ...YY,
                  isHeld: bY => bY !== QY && YY.isHeld(bY),
                  wasPressed: bY => bY !== QY && YY.wasPressed(bY),
                  wasReleased: bY => bY !== QY && YY.wasReleased(bY),
                  value: bY => bY === QY ? 0 : YY.value(bY)
                } : YY)(YY, ((YY, QY, bY) => bY && YY.gyroAiming && "button" === YY.gyroActivation && YY.gyroButton !== QY ? YY.gyroButton : null)(bY, (0, BY.h)("pause"), (0, lY.e)().isSupported())),
                qY = CY(HY, bY.swapSticks);
              return (0, uY.l)() ? (CQ = !1, (0, DY.f)() ? (oQ = !1, hY.update(qY.look, bY, HY.isHeld((0, BY.h)("use"))), mQ(HY, qY.move, QY), void jQ(HY, QY)) : (oQ || (oQ = !0, vY.lostToPadScreen(), AQ()), void PQ(HY, QY))) : (CQ || (GQ(), CQ = !0), void mQ(HY, qY.move, QY))
            },
            onDeactivate: YY => {
              (0, uY.l)() && vY.lostToPadScreen(), AQ(YY)
            },
            onPeekFrame: QY => {
              (0, uY.l)() && (0, DY.f)(mY) && YY.hasPlayer() ? mQ(QY, CY(QY, (0, yY.j)().swapSticks).move, performance.now(), !0) : AQ()
            }
          }),
          hQ = (YY => {
            const QY = [(0, DY.m)(PY, (() => YY.hasPlayer() && YY.isPlayerDead())), (0, DY.m)("sleeping", (() => rY(xY.g))), (0, DY.m)("turnstile", (() => rY(eY.e))), (0, DY.m)("videoAd", KY.f), (0, DY.m)("replay", (() => (0, FY.e)() || YY.isReplayMode())), (0, DY.m)("freeCamera", (() => YY.isFreeCameraOn())), ...Object.entries(LY).map((YY => {
              let [QY, bY] = YY;
              return (0, DY.m)(QY, bY)
            }))];
            return () => {
              for (const YY of QY) YY()
            }
          })(YY),
          wQ = (() => {
            const YY = HY.n.subscribe(TY.c, (YY => {
              !YY && (0, uY.l)() && "inGame" === dY.d.get("gameState") && HY.n.Rp("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              HY.n.unsubscribe(YY)
            }
          })();
        return () => {
          AQ(), YY.uninstall(), (0, bQ.e)(!1), (0, vQ.g)(!1), HY.n.unsubscribe(qY), HY.n.unsubscribe(NY), cQ(), hQ(), wQ(), hY.uninstall()
        }
      };
    var oQ = bY(2569),
      FQ = bY(43147),
      xQ = bY(7463),
      KQ = bY(7443),
      eQ = bY(43150),
      DQ = bY(41137),
      GQ = bY(7479),
      AQ = bY(43211),
      LQ = bY(4133),
      mQ = bY(11835);
    const PQ = YY => {
        const QY = GQ.c.indexOf(YY);
        if (QY < 0) throw new Error(`No core action "${YY}"`);
        return QY
      },
      rQ = PQ("primary-fire"),
      jQ = PQ("alt-fire"),
      cQ = PQ("mid-fire"),
      hQ = PQ("jump"),
      wQ = PQ("ReloadGun"),
      dQ = PQ("SwapCameraZoom"),
      gQ = PQ("Zoom"),
      zQ = PQ("TouchAction1"),
      iQ = {
        SpecialAction1: PQ("SpecialAction1"),
        SpecialAction2: PQ("SpecialAction2")
      },
      uQ = (YY, QY) => {
        (0, LQ.n)(xQ.J.PadAction, YY, 0, 0, (0, LQ.k)(QY, performance.now()))
      },
      OQ = YY => {
        uQ(YY, FQ.Ed.Down)
      },
      WQ = YY => {
        uQ(YY, 0)
      },
      tQ = YY => {
        OQ(YY), WQ(YY)
      },
      EQ = () => {
        const YY = (0, DQ.i)();
        return null !== YY && void 0 !== YY && YY.isCoreRunning ? YY : null
      },
      UQ = YY => FQ.v.playerFlags(YY.api.apiView, 0),
      NQ = YY => null !== YY && FQ.v.targetBlockId(YY.api.apiView, 0) !== FQ.kd,
      IQ = () => {
        const YY = (0, lY.e)(),
          QY = new ZY;
        let bY = !1;
        const HY = (YY, QY) => {
            (0, LQ.n)(xQ.J.PadLook, FQ.Ld.Rate, YY, QY, 0)
          },
          vY = () => {
            bY = !1, QY.reset(), HY(0, 0)
          };
        return {
          update: (lY, vY, qY) => {
            bY || (YY.discardPending(), bY = !0);
            const BY = fY(QY, lY, vY, qY, performance.now());
            HY(BY.yawRadPerSec, BY.pitchRadPerSec);
            const VY = YY.drainLookDelta();
            0 === VY.iN && 0 === VY.JN || (0, LQ.n)(xQ.J.PadLook, FQ.Ld.Gyro, VY.iN, VY.JN, 0)
          },
          release: vY,
          uninstall: vY
        }
      },
      sQ = () => {
        const YY = EQ();
        return null !== YY && 0 !== (UQ(YY) & FQ.Od.PadSneakToggled)
      },
      nQ = () => {
        const YY = (YY => {
          const QY = YY => function() {
            return (0, AQ.d)(), YY(...arguments)
          };
          return {
            primaryFireDown: QY((YY => (uQ(rQ, FQ.Ed.Down | (YY ? FQ.Ed.Repeat : 0)), 0))),
            primaryFireUp: QY((() => {
              WQ(rQ)
            })),
            altFireDown: QY((() => (OQ(jQ), 0))),
            altFireUp: QY((() => {
              WQ(jQ)
            })),
            jumpDown: QY((() => {
              tQ(hQ)
            })),
            specialActionDown: QY((YY => {
              OQ(iQ[YY])
            })),
            specialActionUp: QY((YY => {
              WQ(iQ[YY])
            })),
            reloadGun: QY((() => {
              tQ(wQ)
            })),
            dropItem: QY((YY => {
              uQ(FQ.Fd.Drop, FQ.Ed.Down | (YY ? FQ.Ed.Stack : 0))
            })),
            swapCameraZoom: QY((() => {
              tQ(dQ)
            })),
            zoom: QY((YY => {
              YY ? OQ(gQ) : WQ(gQ)
            })),
            pickBlock: QY((() => (tQ(cQ), NQ(YY()))))
          }
        })(EQ);
        let QY = !1,
          bY = null;
        const lY = () => {
          var YY;
          null === (YY = bY) || void 0 === YY || YY(), bY = null
        };
        return {
          bodies: () => YY,
          look: IQ(),
          move: (YY, bY) => {
            var HY;
            lY();
            const {
              bits: vY,
              flips: qY
            } = (YY => {
              if (null === YY) return {
                bits: FQ.Jd.Peek,
                flips: 0
              };
              const QY = YY.sneakHeld ? FQ.Jd.SneakHeld : 0;
              return "hold" === YY.mode ? {
                bits: QY | FQ.Jd.SneakHoldMode,
                flips: YY.sneakTogglePressed ? 1 : 0
              } : {
                bits: QY,
                flips: YY.sneakPressed || YY.sneakTogglePressed ? 1 : 0
              }
            })(bY);
            null !== (HY = EQ()) && void 0 !== HY && HY.padMove(YY.x, YY.y, YY.magnitude, YY.headingOffset, (YY => FQ.Jd.Active | (YY.jumpHeld ? FQ.Jd.JumpHeld : 0) | (YY.jumpPressed ? FQ.Jd.JumpPressed : 0) | (YY.running ? FQ.Jd.Running : 0) | (YY.sprintHeld ? FQ.Jd.SprintHeld : 0))(YY) | vY, qY) && (QY = !0), (0, bQ.e)(sQ())
          },
          stopMoving: () => {
            var YY;
            QY && (QY = !(null !== (YY = EQ()) && void 0 !== YY && YY.padMove(0, 0, 0, 0, 0, 0)), lY(), bY = (0, KQ.x)((() => {
              lY(), (0, bQ.e)(sQ())
            })))
          },
          uninstall: lY,
          deviceChanged: YY => {
            var bY;
            "touch" === YY ? ((0, bQ.e)(!1), null !== (bY = EQ()) && void 0 !== bY && bY.padMove(0, 0, 0, 0, FQ.Jd.EndToggle, 0) && (QY = !1)) : "gamepad" === YY && (0, bQ.e)(sQ())
          },
          hasPlayer: () => null !== EQ(),
          isPlayerDead: () => {
            var YY;
            return !1 === (null === (YY = EQ()) || void 0 === YY ? void 0 : YY.localPlayerAlive())
          },
          isReplayMode: () => {
            const YY = EQ();
            return null !== YY && 0 !== (UQ(YY) & FQ.Od.Replay)
          },
          isFreeCameraOn: () => {
            const YY = EQ();
            return null !== YY && 0 !== (UQ(YY) & FQ.Od.FreeCam)
          },
          targetsBlock: () => NQ(EQ()),
          selectedSlotEmpty: () => {
            var YY;
            return !(null !== (YY = EQ()) && void 0 !== YY && YY.items.held())
          },
          pickBlockAllowed: () => !!oQ.c.get("creative") && !!oQ.c.get("canPickBlocks"),
          zoomAllowed: () => !!oQ.c.get("canUseZoomKey"),
          scrollHotbar: YY => {
            uQ(FQ.Fd.Hotbar, FQ.Ed.Down | (YY > 0 ? FQ.Ed.Next : 0))
          },
          hasFullInventory: eQ.q,
          hasLobbyTab: () => (0, mQ.c)({
            lobbyLeaderboardInfo: oQ.c.get("lobbyLeaderboardInfo"),
            lobbyManage: oQ.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var YY, QY, bY, lY;
            const HY = EQ();
            return {
              holdingGun: !1 !== (null === HY || void 0 === HY ? void 0 : HY.localPlayerAlive()) && "Gun" === (null === HY || void 0 === HY || null === (YY = HY.items.held()) || void 0 === YY || null === (QY = YY.typeObj) || void 0 === QY ? void 0 : QY.type),
              customButtons: null !== (bY = oQ.c.get("customButtons")) && void 0 !== bY ? bY : null,
              touchscreenActionButton: null !== (lY = oQ.c.get("touchscreenActionButton")) && void 0 !== lY ? lY : null
            }
          },
          pressTouchButton: YY => {
            YY ? OQ(zQ) : WQ(zQ)
          }
        }
      },
      MQ = () => {
        const YY = CQ(nQ()),
          QY = (() => {
            let YY = null,
              QY = !1,
              bY = !1;
            return VY.e.register({
              name: "wheel",
              isActive: () => null !== cY(),
              peek: () => {
                const YY = cY();
                return YY && hY(YY) ? null : {
                  over: "gameplay",
                  stick: (0, yY.j)().swapSticks ? "right" : "left"
                }
              },
              onFrame: lY => {
                var HY;
                const vY = cY();
                if (!vY) return;
                if (null !== (0, DY.d)([...mY, ...null !== (HY = vY.keptOpenBy) && void 0 !== HY ? HY : []])) return void vY.close();
                const pY = vY.openButton(),
                  ZY = CY(lY.frame, (0, yY.j)().swapSticks),
                  fY = hY(vY) ? ZY.move : ZY.look;
                YY !== vY ? (YY = vY, QY = !wY(lY, pY) || Math.hypot(fY.x, fY.y) >= qY.t, bY = !1) : bY && (bY = !1, wY(lY, pY) && (QY = !1)), vY.aim(fY);
                const oY = (0, BY.h)("menuConfirm"),
                  FY = (0, BY.h)("menuBack");
                return lY.wasPressed(FY) ? (VY.e.consumeButton(FY), void vY.close()) : lY.wasPressed(oY) || lY.wasPressed(pY) ? (VY.e.consumeButton(oY), VY.e.consumeButton(pY), void vY.commit(!1)) : void(QY && wY(lY, pY) && (QY = !1, vY.commit(!0)))
              },
              onDeactivate: () => {
                bY = null !== YY && cY() === YY, bY || (YY = null, QY = !1)
              }
            })
          })(),
          bY = null;
        return () => {
          YY(), QY(), null === bY || void 0 === bY || bY()
        }
      }
  },
  43167: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY,
      g: () => VY,
      h: () => BY
    });
    var lY = bY(1577),
      HY = bY(43147);
    const vY = new TextDecoder,
      qY = new TextEncoder;

    function BY(YY, QY) {
      const bY = YY.queries.entityName(QY);
      if (bY === HY.Lc) return;
      const qY = YY.memoryData(YY.scratch(), 4 + bY, 4, "entity_name's answer");
      if (!qY) return;
      const BY = qY.getUint32(0, !0),
        VY = vY.decode(new Uint8Array(qY.buffer, qY.byteOffset + 4, bY));
      return (0, lY.b)(VY, !1, BY === HY.ae ? null : BY)
    }

    function VY(YY, QY, bY) {
      const lY = qY.encode(bY);
      if (lY.length > HY.Eb) return !1;
      const vY = YY.memoryView(Uint8Array, YY.scratch(), lY.length, "has_effect's name");
      return !!vY && (vY.set(lY), 1 === YY.queries.hasEffect(QY, lY.length))
    }

    function yY(YY, QY, bY, lY) {
      const qY = YY.queries.blockData(QY, bY, lY);
      if (qY === HY.Lc) return;
      const BY = YY.memoryView(Uint8Array, YY.scratch(), qY, "block_data's answer");
      return BY ? JSON.parse(vY.decode(BY)) : void 0
    }
  },
  43211: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => vY,
      i: () => HY
    });
    let lY = null;

    function HY(YY) {
      lY = YY
    }

    function vY(YY) {
      lY === YY && (lY = null)
    }

    function qY() {
      var YY;
      null === (YY = lY) || void 0 === YY || YY()
    }
  },
  43156: (YY, QY, bY) => {
    bY.d(QY, {
      $: () => eY,
      A: () => rY,
      D: () => mY,
      G: () => wY,
      J: () => GY,
      K: () => AY,
      N: () => xY,
      R: () => jY,
      S: () => gY,
      U: () => oY,
      Y: () => OY,
      ab: () => KY,
      c: () => HY,
      db: () => DY,
      e: () => iY,
      eb: () => LY,
      g: () => zY,
      k: () => dY,
      m: () => CY,
      o: () => FY,
      p: () => hY,
      r: () => PY,
      t: () => uY,
      x: () => cY
    });
    var lY = bY(3817);
    const HY = {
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

    function vY(YY, QY) {
      return !ArrayBuffer.isView(YY) || YY instanceof DataView ? Array.isArray(YY) ? YY.map((YY => QY(YY))) : YY : Array.from(YY, (YY => QY(YY)))
    }

    function qY(YY) {
      if ("string" !== typeof YY) return YY;
      for (let QY = 0; QY < YY.length; QY++) {
        const bY = YY.charCodeAt(QY);
        if (bY >= 55296 && bY <= 57343) return VY.decode(BY.encode(YY))
      }
      return YY
    }
    const BY = new TextEncoder,
      VY = new TextDecoder;

    function yY(YY) {
      return YY
    }
    let pY;

    function ZY(YY) {
      return null === YY || "object" !== typeof YY ? YY : [qY(YY.policy), qY(YY.uB)]
    }

    function fY(YY) {
      return null === YY || "object" !== typeof YY ? YY : [vY(YY.Cb, yY), vY(YY.LV, yY)]
    }

    function CY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.vB), qY(QY.qB)];
      var QY
    }

    function oY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.id, QY.zV];
      var QY
    }

    function FY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.Vv, qY(QY.yv), QY.pv, qY(QY.Cv), QY.Kv, QY.ev, QY.Sv, qY(QY.Jv), qY(QY.kv)];
      var QY
    }

    function xY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.Vq, yY), QY.yq];
      var QY
    }

    function KY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.EV, (YY => qY(YY))), qY(QY.NV), QY.IV];
      var QY
    }

    function eY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.FB, yY), qY(QY.xB), qY(QY.eB), QY.DB];
      var QY
    }

    function DY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Yl), qY(QY.Ql)];
      var QY
    }

    function GY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.BB)];
      var QY
    }

    function AY(YY) {
      return qY(YY)
    }

    function LY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.zB), qY(QY.iB), qY(QY.policy), qY(QY.uB), vY(QY.OB, (YY => qY(YY)))];
      var QY
    }

    function mY(YY) {
      return ZY(YY)
    }

    function PY(YY) {
      return ZY(YY)
    }

    function rY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Mq)];
      var QY
    }

    function jY(YY) {
      return YY
    }

    function cY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Zq), qY(QY.fq)];
      var QY
    }

    function hY(YY) {
      return qY(YY)
    }

    function wY(YY) {
      return fY(YY)
    }

    function dY(YY) {
      return fY(YY)
    }

    function gY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.aq)];
      var QY
    }

    function zY(YY) {
      return (pY ??= (0, lY.g)().map((YY => YY.name)), pY).map((QY => {
        return "string" === typeof(bY = YY[QY]) ? qY(bY) : vY(bY, yY);
        var bY
      }))
    }

    function iY(YY) {
      return qY(YY)
    }

    function uY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.dV), qY(QY.gV)];
      var QY
    }

    function OY(YY) {
      return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.EB, QY.UB, QY.NB];
      var QY
    }
  },
  41980: (YY, QY, bY) => {
    function lY(YY) {
      return YY.includes("Leaf Bed")
    }

    function HY(YY) {
      return / Bed(?: Head)?(?:\||$)/.test(YY) && !lY(YY)
    }

    function vY(YY) {
      return YY.includes(" Strongbed")
    }

    function qY(YY) {
      return lY(YY) || HY(YY) || vY(YY)
    }
    bY.d(QY, {
      c: () => qY,
      g: () => lY,
      j: () => vY,
      m: () => HY
    })
  },
  41974: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(41980),
      HY = bY(12541);
    let vY = null;

    function qY() {
      if (null !== vY) return vY;
      const YY = [],
        QY = [],
        bY = [],
        qY = [];
      for (const vY of Object.keys(HY.k))(0, lY.g)(vY) ? YY.push(vY) : (0, lY.m)(vY) && QY.push(vY), (0, lY.j)(vY) && bY.push(vY), (vY.includes(" Bed Head") || vY.includes(" Strongbed Head")) && qY.push(vY);
      return vY = {
        leafBeds: YY,
        woolBeds: QY,
        strongBeds: bY,
        beds: [...YY, ...QY, ...bY],
        bedHeads: qY
      }, vY
    }
    const BY = {
      get leafBeds() {
        return qY().leafBeds
      },
      get woolBeds() {
        return qY().woolBeds
      },
      get strongBeds() {
        return qY().strongBeds
      },
      get beds() {
        return qY().beds
      },
      get bedHeads() {
        return qY().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  43208: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      d: () => BY
    });
    var lY = bY(446),
      HY = bY(12637);
    const vY = new Set(HY.o),
      qY = new Map;

    function BY(YY, QY) {
      let bY = qY.get(QY);
      void 0 === bY && (bY = new Map, qY.set(QY, bY));
      let HY = bY.get(YY);
      return void 0 === HY && (HY = `${YY}${(0,lY.y)(QY)}`, bY.set(YY, HY)), HY
    }
  },
  9232: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      i: () => HY,
      k: () => VY,
      n: () => vY,
      q: () => yY,
      r: () => lY,
      v: () => BY
    });
    let lY = function(YY) {
        return YY[YY.DEFAULT = 0] = "DEFAULT", YY[YY.BOAT = 1] = "BOAT", YY[YY.GLIDER = 2] = "GLIDER", YY[YY.BALLOON = 3] = "BALLOON", YY[YY.SLEEPING = 4] = "SLEEPING", YY[YY.RIDING_MOB = 5] = "RIDING_MOB", YY[YY.CAR = 6] = "CAR", YY[YY.HOVERCRAFT = 7] = "HOVERCRAFT", YY
      }({}),
      HY = function(YY) {
        return YY[YY.WOOD = 0] = "WOOD", YY[YY.OBSIDIAN = 1] = "OBSIDIAN", YY[YY.SPEED = 2] = "SPEED", YY
      }({}),
      vY = function(YY) {
        return YY[YY.WOOD = 0] = "WOOD", YY[YY.IRON = 1] = "IRON", YY[YY.GOLD = 2] = "GOLD", YY[YY.DIAMOND = 3] = "DIAMOND", YY
      }({}),
      qY = function(YY) {
        return YY[YY.YELLOW = 0] = "YELLOW", YY[YY.WHITE = 1] = "WHITE", YY[YY.RED = 2] = "RED", YY[YY.PURPLE = 3] = "PURPLE", YY[YY.PINK = 4] = "PINK", YY[YY.ORANGE = 5] = "ORANGE", YY[YY.MAGENTA = 6] = "MAGENTA", YY[YY.LIME = 7] = "LIME", YY[YY.LIGHT_GRAY = 8] = "LIGHT_GRAY", YY[YY.LIGHT_BLUE = 9] = "LIGHT_BLUE", YY[YY.GREEN = 10] = "GREEN", YY[YY.GRAY = 11] = "GRAY", YY[YY.CYAN = 12] = "CYAN", YY[YY.BROWN = 13] = "BROWN", YY[YY.BLUE = 14] = "BLUE", YY[YY.BLACK = 15] = "BLACK", YY
      }({}),
      BY = function(YY) {
        return YY[YY.ROTATION_1 = 0] = "ROTATION_1", YY[YY.ROTATION_2 = 1] = "ROTATION_2", YY[YY.ROTATION_3 = 2] = "ROTATION_3", YY[YY.ROTATION_4 = 3] = "ROTATION_4", YY
      }({}),
      VY = function(YY) {
        return YY[YY.KART = 0] = "KART", YY[YY.OFF_ROADER = 1] = "OFF_ROADER", YY[YY.CAR = 2] = "CAR", YY[YY.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", YY[YY.ARMORED_CAR = 4] = "ARMORED_CAR", YY[YY.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", YY[YY.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", YY[YY.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", YY
      }({});
    lY.DEFAULT, lY.BOAT, HY.SPEED, lY.GLIDER, vY.DIAMOND, lY.BALLOON, qY.BLACK, lY.SLEEPING, BY.ROTATION_4, lY.RIDING_MOB, lY.CAR, VY.MOONSTONE_MINING_DRILL, lY.HOVERCRAFT;
    let yY = function(YY) {
      return YY[YY.NORMAL = 0] = "NORMAL", YY[YY.GLIDING = 1] = "GLIDING", YY[YY.FLOATING = 2] = "FLOATING", YY
    }({})
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);