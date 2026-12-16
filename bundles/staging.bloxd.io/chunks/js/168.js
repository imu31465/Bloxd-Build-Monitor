export const id = 168;
export const ids = [168];
export const modules = {
  42278: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => aw,
      e: () => sw
    });
    var Fw = Uw(4064),
      Dw = Uw(1938),
      uw = Uw(76),
      jw = Uw(9371),
      pw = Uw(4023),
      ow = Uw(1632),
      Lw = Uw(2629),
      Kw = Uw(2581),
      tw = Uw(1943),
      ew = Uw(1527),
      Qw = Uw(42284),
      hw = Uw(1390),
      Ew = Uw.n(hw),
      Zw = Uw(1768),
      gw = Uw(1853),
      Ww = Uw(1612),
      nw = Uw(1428);
    const sw = "SleepingOverlay";

    function aw() {
      const {
        t: ww
      } = (0, ew.F)(), [Pw, Uw] = (0, uw.useState)(!1), [hw, aw] = (0, uw.useState)(null), [lw, dw] = (0, uw.useState)(1), [Hw, qw] = (0, uw.useState)(!1), [Mw, mw] = (0, uw.useState)(!1), fw = (0, uw.useRef)(0), Bw = (0, uw.useRef)(!1), zw = (0, uw.useRef)(!1), Yw = (0, uw.useRef)(), Sw = (0, uw.useRef)(null);

      function iw() {
        const ww = null !== hw && void 0 !== hw ? hw : "Rested Speed";
        Lw.gameBridge.send("wakeUp", Mw ? ww : null), Sw.current = null, Uw(!1), aw(null), dw(1), qw(!1), mw(!1)
      }

      function kw() {
        return !Hw && (iw(), !0)
      }
      return (0, Dw.i)("PlayerPhysicsTypeUpdate", (ww => {
        ww !== Sw.current && (Sw.current = ww, ww === jw.k.SLEEPING ? (zw.current || (fw.current = Lw.gameBridge.lookup("cameraZoom", null), zw.current = !0), Bw.current = !0, Lw.gameBridge.send("setCameraZoom", 3), Uw(!0), dw(function() {
          for (const ww of Lw.gameBridge.lookup("blocksStandingOn", null)) {
            if (Qw.e.leafBeds.includes(ww)) return console.log(`Found leaf bed: ${ww}`), 1;
            if (Qw.e.woolBeds.includes(ww)) return console.log(`Found woold bed: ${ww}`), 2;
            if (Qw.e.strongBeds.includes(ww)) return console.log(`Found strong bed ${ww}`), 3
          }
          return 1
        }())) : (zw.current = !1, Uw(!1), aw(null), dw(1)))
      })), (0, uw.useEffect)((() => () => {
        (0, ow.w)(sw)
      }), []), (0, uw.useEffect)((() => {
        Pw ? (0, ow.y)(sw) : ((0, ow.w)(sw), Bw.current && (Lw.gameBridge.send("setCameraZoom", fw.current), Bw.current = !1))
      }), [Pw]), (0, Ww.r)("overlay", Yw, kw, Pw), (0, nw.jsx)(Fw.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Pw,
        timeout: 300,
        nodeRef: Yw,
        unmountOnExit: !0,
        children: (0, nw.jsx)("div", {
          ref: Yw,
          onClick: ww => {
            kw() && ww.stopPropagation()
          },
          children: (0, nw.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, nw.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: pw.j.map((Pw => (0, nw.jsxs)(Aw, {
                restedEffect: Pw,
                jK: hw,
                setChosenRestedEffect: aw,
                children: [(0, nw.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, nw.jsx)(Kw.d, {
                    text: [{
                      icon: Pw
                    }]
                  }), pw.f[Pw].shortName]
                }), (0, nw.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ww(pw.f[Pw].description, {
                    time: pw.f[Pw].effectLevelDurations[lw] / 6e4
                  })
                })]
              }, Pw)))
            }), (0, nw.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, nw.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, nw.jsxs)(tw.g, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ww => {
                  Mw ? iw() : (qw(!0), (0, Zw.eb)((() => {
                    qw(!1), mw(!0)
                  }), !0)), ww.stopPropagation()
                },
                loading: Hw,
                children: [!Mw && (0, nw.jsxs)(nw.Fragment, {
                  children: [(0, nw.jsx)(gw.b, {
                    name: "film"
                  }), " ", ww("classicGame:watchAdToGetRestedPerk")]
                }), Mw && ww("classicGame:wakeUp")]
              }), (0, nw.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, nw.jsx)("div", {
                  className: Ew()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === lw
                  }),
                  children: (0, nw.jsx)(Kw.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, nw.jsx)("div", {
                  className: Ew()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === lw
                  }),
                  children: (0, nw.jsx)(Kw.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, nw.jsx)("div", {
                  className: Ew()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === lw
                  }),
                  children: (0, nw.jsx)(Kw.d, {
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
    const Aw = (0, uw.memo)((function(ww) {
      let {
        children: Pw,
        restedEffect: Uw,
        jK: Fw,
        setChosenRestedEffect: Dw
      } = ww;
      return Uw === Fw ? (0, nw.jsx)(tw.n, {
        onClick: ww => {
          ww.stopPropagation()
        },
        children: Pw
      }) : (0, nw.jsx)(tw.k, {
        onClick: ww => {
          Dw(Uw), ww.stopPropagation()
        },
        children: Pw
      })
    }))
  },
  43659: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      startWasmPadGameplay: () => JP
    });
    var Fw = Uw(12252);
    var Dw = Uw(25),
      uw = Uw(12154),
      jw = Uw(12158),
      pw = Uw(11546),
      ow = Uw(11577),
      Lw = Uw(11555),
      Kw = Uw(11520);
    class tw {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ww, Pw, Uw) {
        const Fw = (0, Kw.l)(ww, Pw.lookDeadzone);
        if (Math.hypot(Fw.x, Fw.y) < .9 || Math.abs(Fw.x) < Math.abs(Fw.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Uw);
        const Dw = (uw = Pw.lookSensitivityX, Math.min(1, 100 / uw));
        var uw;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Uw - this.fullTiltSinceMs - 250 * Dw) / (200 * Dw)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const ew = (ww, Pw, Uw, Fw, Dw) => {
        let uw = 1;
        return "boost" === Uw.lookCurve ? uw = ww.update(Pw, Uw, Dw) : ww.reset(),
          function(ww, Pw) {
            let {
              yawBoost: Uw = 1,
              aiming: Fw = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Dw = (0, Kw.j)((0, Kw.l)(ww, Pw.lookDeadzone), Pw.lookCurve),
              uw = 220 * Math.PI / 180,
              jw = Fw ? Pw.aimLookSensitivity / 100 : 1,
              pw = Pw.lookSensitivityX / 100 * jw,
              ow = Pw.lookSensitivityY / 100 * jw;
            return {
              yawRadPerSec: Dw.x * uw * pw * Uw * (Pw.invertLookX ? -1 : 1),
              pitchRadPerSec: Dw.y * uw * .7 * ow * (Pw.invertLookY ? -1 : 1)
            }
          }(Pw, Uw, {
            yawBoost: uw,
            aiming: Fw
          })
      },
      Qw = (ww, Pw) => Pw ? {
        move: ww.rightStick,
        look: ww.leftStick
      } : {
        move: ww.leftStick,
        look: ww.rightStick
      };
    var hw = Uw(1632),
      Ew = Uw(6568),
      Zw = Uw(42278),
      gw = Uw(2337),
      Ww = Uw(1524),
      nw = Uw(11586),
      sw = Uw(12055),
      aw = Uw(12177);
    const Aw = {
        emoteWheel: uw.g,
        quickChatWheel: sw.c,
        actionWheel: aw.s
      },
      lw = Object.keys(Aw),
      dw = "dead",
      Hw = ww => (0, hw.s)().includes(ww),
      qw = [{
        isOpen: uw.h,
        openButton: () => (0, pw.e)("emoteWheel"),
        aim: ww => {
          Dw.l.Kt("emoteWheelPadAim", ww)
        },
        commit: ww => {
          Dw.l.Kt("requestEmoteWheelPadCommit", ww)
        },
        close: () => {
          Dw.l.Kt("requestEmoteWheelClose")
        }
      }, {
        isOpen: sw.c,
        openButton: () => (0, pw.e)("chat"),
        aim: ww => {
          Dw.l.Kt(sw.d, ww)
        },
        commit: ww => {
          Dw.l.Kt(sw.h, ww)
        },
        close: () => {
          Dw.l.Kt(sw.f)
        },
        keptOpenBy: [dw]
      }, {
        isOpen: aw.s,
        openButton: () => (0, pw.e)("actionButton"),
        aim: ww => {
          Dw.l.Kt(aw.c, ww)
        },
        commit: ww => {
          Dw.l.Kt(aw.j, ww)
        },
        close: () => {
          Dw.l.Kt(aw.g)
        }
      }],
      Mw = () => {
        var ww;
        return null !== (ww = qw.find((ww => ww.isOpen()))) && void 0 !== ww ? ww : null
      },
      mw = ww => (0, pw.P)(ww.openButton()),
      fw = (ww, Pw) => !(0, Kw.U)(ww.frame.values, Pw);
    var Bw = Uw(18),
      zw = Uw(2162),
      Yw = Uw(6593),
      Sw = Uw(12045),
      iw = Uw(11579),
      kw = Uw(1869),
      xw = Uw(2296),
      Gw = Uw(12008),
      vw = Uw(12171),
      Cw = Uw(2629),
      yw = Uw(12097),
      Rw = Uw(12093),
      Ow = Uw(12051);
    class Tw {
      constructor() {
        this.lostAtMs = null
      }
      update(ww, Pw) {
        return ww ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Pw, Pw - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Jw {
      constructor(ww, Pw) {
        this.press = ww, this.release = Pw, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ww, Pw, Uw, Fw) {
        if (ww && null === this.downAtMs) return this.downAtMs = Uw, this.latched = Fw, void(this.token = this.press(Fw));
        null !== this.downAtMs && (this.latched ? ww && this.end() : !Pw && Uw - this.downAtMs >= 40 && this.end())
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
        const ww = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(ww)
      }
    }
    const Vw = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      rw = ww => {
        let Pw = null;
        const Uw = new Ow.b,
          Fw = () => {
            Pw && (((ww, Pw, Uw) => {
              switch (Uw.kind) {
                case "reload":
                  return void Pw.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Pw.specialActionUp(Uw.action);
                case "customButton":
                  return void Cw.gameBridge.send("pressCustomButton", {
                    id: Uw.id,
                    down: !1
                  });
                case "touchButton":
                  ww.pressTouchButton(!1)
              }
            })(ww, Pw.bodies, Pw.action), Pw = null)
          },
          uw = (Uw, Dw, uw, jw) => {
            Fw(), Pw = {
              action: Dw,
              bodies: Uw,
              heldBy: uw,
              atMs: jw
            }, ((ww, Pw, Uw) => {
              switch (Uw.kind) {
                case "reload":
                  return Pw.reloadGun(), void Pw.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Pw.specialActionDown(Uw.action);
                case "customButton":
                  return void Cw.gameBridge.send("pressCustomButton", {
                    id: Uw.id,
                    down: !0
                  });
                case "touchButton":
                  ww.pressTouchButton(!0)
              }
            })(ww, Uw, Dw)
          };
        return {
          update: (jw, Lw, tw, ew) => {
            var Qw;
            const hw = (0, yw.l)(ww.contextActionInputs()),
              Ew = null !== (Qw = hw[0]) && void 0 !== Qw ? Qw : Vw;
            (0, Rw.e)((0, yw.g)(Ew) ? Ew : null);
            const Zw = (0, yw.e)(hw);
            (0, Rw.g)(Zw);
            const gw = (0, pw.e)("actionButton");
            if (Zw) {
              const ww = Uw.update(Lw.wasPressed(gw), Lw.isHeld(gw), tw, ew);
              "tap" === ww ? uw(jw, Ew, [gw], tw) : "hold" === ww && (ow.c.consumeButton(gw), Dw.l.Kt(aw.l, hw))
            } else Uw.release(), Lw.wasPressed(gw) && uw(jw, Ew, [gw], tw);
            Pw && tw - Pw.atMs >= 40 && !Pw.heldBy.some((ww => (0, Kw.U)(Lw.frame.values, ww))) && Fw()
          },
          pressPicked: (ww, Pw) => {
            uw(ww, Pw, [(0, pw.e)("menuConfirm"), (0, pw.e)("actionButton")], performance.now())
          },
          release: () => {
            Uw.release(), Fw(), (0, Rw.e)(null), (0, Rw.g)(!1)
          }
        }
      };
    var Iw = Uw(11512);
    var Xw = Uw(12111),
      Nw = Uw(459),
      bw = Uw(4349),
      wP = Uw(11572),
      PP = Uw(12243);
    class UP {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ww, Pw) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Pw, this.graceEndsMs = Pw + 500);
        const Uw = Pw < this.graceEndsMs;
        return Uw && (ww.sneakPressed || ww.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Pw + 300))), ww.sneakHeld ? Uw && ww.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ww.sneakHeld && !this.ignoringHeld,
          sneakPressed: ww.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ww.sneakTogglePressed && !Uw
        }
      }
    }
    var FP = Uw(12225),
      DP = Uw(12115),
      uP = Uw(12123),
      jP = Uw(12127);
    class pP {
      constructor(ww) {
        this.bodies = ww, this.gesture = new Ow.b, this.zoomBodies = null
      }
      update(ww, Pw, Uw, Fw, Dw) {
        if (!Dw) return this.release(), ww.wasPressed(Pw);
        if (null !== this.zoomBodies) return ww.isHeld(Pw) || this.endZoom(), !1;
        const uw = this.gesture.update(ww.wasPressed(Pw), ww.isHeld(Pw), Uw, Fw);
        return "hold" === uw && ww.isHeld(Pw) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === uw
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ww;
        null === (ww = this.zoomBodies) || void 0 === ww || ww.zoom(!1), this.zoomBodies = null
      }
    }
    var oP = Uw(12011),
      LP = Uw(12070);
    const KP = () => oP.e[(0, Lw.k)().tapHoldTime].wheelMs,
      tP = () => ((0, Sw.c)(), (0, LP.e)("controllerMenuKey")),
      eP = (ww, Pw, Uw) => new Jw((Uw => {
        const Fw = ww.bodies();
        return {
          bodies: Fw,
          press: Pw(Fw, Uw)
        }
      }), (ww => {
        let {
          bodies: Pw,
          press: Fw
        } = ww;
        Uw(Pw, Fw)
      })),
      QP = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      hP = ww => {
        const Pw = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let Uw = QP;
        const uw = new UP,
          jw = Dw.l.subscribe("appManagerUpdated|activeInputDevice", (Pw => {
            ww.deviceChanged(Pw)
          }));
        let tw = null,
          ew = 0;
        const hw = () => {
          tw = null, (0, DP.e)(null)
        };
        let qw = !1;
        const Mw = new Tw,
          mw = ww.look,
          fw = new Ow.b,
          Sw = new Ow.b,
          Cw = rw(ww),
          yw = Dw.l.subscribe(aw.p, (Pw => {
            Cw.pressPicked(ww.bodies(), Pw)
          })),
          Rw = eP(ww, ((ww, Pw) => ww.primaryFireDown(!Pw)), ((ww, Pw) => {
            ww.primaryFireUp(Pw)
          })),
          Jw = eP(ww, (ww => ww.altFireDown()), ((ww, Pw) => {
            ww.altFireUp(Pw)
          }));
        let Vw = !1,
          LP = -1 / 0,
          hP = !1,
          EP = !1;
        const ZP = (0, Gw.b)(Kw.kb),
          gP = (0, Gw.b)(Kw.kb),
          WP = new Ow.b;
        let nP = !1;
        const sP = new pP((() => ww.bodies())),
          aP = () => {
            ZP.reset(), gP.reset(), WP.release(), sP.release(), (0, jP.h)(!1), mw.release(), Rw.cancel(), (0, uP.f)(!1), Jw.cancel(), Cw.release(), fw.release(), Sw.release(), hw()
          },
          AP = function() {
            let Fw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            aP(), hP = !1, Fw || (Vw = !1, Uw = QP, Object.assign(Pw, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), ww.stopMoving())
          };
        let lP = !1;
        const dP = function(Fw, jw, ow) {
            let tw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, kw.i)()) return void(lP || (lP = !0, Vw = !1, ww.stopMoving()));
            lP = !1;
            const ew = (0, Lw.k)(),
              Qw = ((ww, Pw) => {
                const Uw = (0, Kw.l)(ww, Pw),
                  Fw = Math.min(1, Math.hypot(Uw.x, Uw.y));
                return {
                  magnitude: Fw,
                  speed: Math.min(1, Fw / .8),
                  headingOffset: 0 === Fw ? 0 : Math.atan2(Uw.x, -Uw.y),
                  x: Uw.x,
                  y: Uw.y
                }
              })(jw, ew.moveDeadzone),
              hw = (0, pw.e)("sprint");
            Uw = ((ww, Pw) => {
              let {
                sprintPressed: Uw,
                magnitude: Fw,
                autoSprint: Dw,
                nowMs: uw
              } = Pw;
              const jw = Uw ? uw : ww.latchedAtMs,
                pw = (ww => {
                  let {
                    running: Pw,
                    magnitude: Uw,
                    sprintPressed: Fw,
                    autoSprint: Dw
                  } = ww;
                  return !(Uw < .5) && (!!Fw || !!(Dw && Uw >= .9) || Pw)
                })({
                  running: ww.running,
                  magnitude: Fw,
                  sprintPressed: uw - jw <= 1e3,
                  autoSprint: Dw
                });
              return {
                running: pw,
                latchedAtMs: pw ? -1 / 0 : jw
              }
            })(Uw, {
              sprintPressed: Fw.wasPressed(hw),
              magnitude: Qw.magnitude,
              autoSprint: ew.autoSprint,
              nowMs: ow
            }), Pw.running = Uw.running, Pw.sprintHeld = Fw.isHeld(hw), Pw.x = Qw.x, Pw.y = Qw.y, Pw.magnitude = Qw.speed, Pw.headingOffset = Qw.headingOffset, Qw.magnitude > 0 && (!Vw || ow - LP >= 1e3) && (LP = ow, Dw.l.Kt("stickMoved")), Vw = Qw.magnitude > 0;
            const Ew = (0, pw.e)("jump");
            if (Pw.jumpHeld = Fw.isHeld(Ew), Pw.jumpPressed = Fw.wasPressed(Ew), Pw.jumpPressed && ww.bodies().jumpDown(), tw) return void ww.move(Pw, null);
            const Zw = (0, pw.e)("sneak"),
              gw = uw.filter({
                sneakHeld: Fw.isHeld(Zw),
                sneakPressed: Fw.wasPressed(Zw),
                sneakTogglePressed: sP.update(Fw, (0, pw.e)("sneakToggle"), ow, KP(), ww.zoomAllowed())
              }, ow);
            ww.move(Pw, {
              ...gw,
              mode: ew.sneakMode
            })
          },
          HP = (ww, Pw) => {
            const Uw = (0, pw.e)("chat");
            if ("off" === (0, Lw.k)().quickChat) return void(ww.wasPressed(Uw) && (ow.c.consumeButton(Uw), Dw.l.Kt(Xw.d)));
            const Fw = fw.update(ww.wasPressed(Uw), ww.isHeld(Uw), Pw, KP());
            "tap" === Fw || "hold" === Fw && null === (0, xw.c)() ? Dw.l.Kt(Xw.d) : "hold" === Fw && (ow.c.consumeButton(Uw), Dw.l.Kt(sw.l))
          },
          qP = (Pw, Uw) => {
            ((ww, Pw) => {
              const Uw = (0, vw.e)(),
                Fw = (0, pw.e)("emoteWheel");
              if ("wheel" === (0, Lw.k)().emoteButton) return ww.wasPressed(Fw) && (ow.c.consumeButton(Fw), Dw.l.Kt("requestEmoteWheelPadOpen", !0)), (0, vw.e)() !== Uw;
              const uw = Sw.update(ww.wasPressed(Fw), ww.isHeld(Fw), Pw, KP());
              return "tap" === uw ? Dw.l.Kt("requestEmoteRepeatLast") : "hold" === uw && (ow.c.consumeButton(Fw), Dw.l.Kt("requestEmoteWheelPadOpen", !1)), (0, vw.e)() !== Uw
            })(Pw, Uw) || HP(Pw, Uw), Pw.wasPressed((0, pw.e)("inventory")) && (ow.c.consumeButton((0, pw.e)("inventory")), (0, zw.M)(tP(), "inventory", ww.hasFullInventory())), Pw.wasPressed((0, pw.e)("pause")) && (ow.c.consumeButton((0, pw.e)("pause")), (0, Yw.j)(tP())), Pw.wasPressed((0, pw.e)("leaderboard")) && !(0, Ew.e)() && (ow.c.consumeButton((0, pw.e)("leaderboard")), ((ww, Pw) => {
              if ("shop" === (0, wP.d)()) return Dw.l.Kt(PP.n), void(0, zw.R)(ww, Nw.p.SHOP, !0);
              (0, zw.S)(ww, Pw, (0, bw.z)())
            })(tP(), ww.hasLobbyTab()))
          },
          MP = (Pw, Uw) => {
            const Fw = ww.bodies();
            ((Pw, Uw) => {
              const Fw = (0, pw.e)("attack"),
                Dw = Pw.wasPressed(Fw);
              Dw && !Rw.isLatched() && (qw = ww.targetsBlock()), Rw.update(Dw, Pw.isHeld(Fw), Uw, "toggle" === (0, Lw.k)().attackMode), Rw.isLatched() && qw ? Mw.update(ww.targetsBlock(), Uw) && Rw.unlatch() : Mw.reset(), (0, uP.f)(Rw.isLatched())
            })(Pw, Uw), Jw.update(Pw.wasPressed((0, pw.e)("use")), Pw.isHeld((0, pw.e)("use")), Uw, !1), ZP.update(Pw.isHeld((0, pw.e)("hotbarPrevious")), Uw) && ww.scrollHotbar(-1), gP.update(Pw.isHeld((0, pw.e)("hotbarNext")), Uw) && ww.scrollHotbar(1), ((Pw, Uw, Fw) => {
              const Dw = (0, pw.e)("perspective"),
                uw = (0, pw.e)("pickBlock"),
                jw = ww.pickBlockAllowed();
              (0, jP.h)(jw && !nP && ww.targetsBlock());
              const ow = () => {
                Uw.pickBlock() && (nP = !0, (0, jP.h)(!1))
              };
              if (!jw || uw !== Dw) return WP.release(), Pw.wasPressed(Dw) && Uw.swapCameraZoom(), void(jw && Pw.wasPressed(uw) && ow());
              const Lw = WP.update(Pw.wasPressed(uw), Pw.isHeld(uw), Fw, KP());
              "tap" === Lw ? ow() : "hold" === Lw && Uw.swapCameraZoom()
            })(Pw, Fw, Uw), ((Pw, Uw, Fw) => {
              const Dw = (0, pw.e)("drop");
              if (Pw.wasPressed(Dw)) {
                Uw.dropItem(!1);
                const ww = (0, Lw.k)();
                "off" !== ww.buttonRepeat && (tw = Fw, ew = oP.e[ww.tapHoldTime].dropStackMs, (0, DP.e)(ew))
              }
              null !== tw && (!Pw.isHeld(Dw) || ww.selectedSlotEmpty() ? hw() : Fw - tw >= ew && (hw(), Uw.dropItem(!0)))
            })(Pw, Fw, Uw), Cw.update(Fw, Pw, Uw, KP()), qP(Pw, Uw)
          },
          mP = ow.c.register({
            name: "gameplay",
            isActive: () => {
              const Pw = Vw && "keyboardMouse" === Bw.d.get("activeInputDevice") && !(0, iw.J)(),
                Uw = (0, iw.k)() ? [dw] : [];
              return ((0, iw.k)() || Pw) && (0, nw.d)(Uw) && ww.hasPlayer()
            },
            onFrame: ww => {
              const Pw = performance.now(),
                Uw = (0, Lw.k)(),
                Dw = ((ww, Pw) => Pw ? {
                  ...ww,
                  isHeld: Uw => Uw !== Pw && ww.isHeld(Uw),
                  wasPressed: Uw => Uw !== Pw && ww.wasPressed(Uw),
                  wasReleased: Uw => Uw !== Pw && ww.wasReleased(Uw),
                  value: Uw => Uw === Pw ? 0 : ww.value(Uw)
                } : ww)(ww, ((ww, Pw, Uw) => Uw && ww.gyroAiming && "button" === ww.gyroActivation && ww.gyroButton !== Pw ? ww.gyroButton : null)(Uw, (0, pw.e)("pause"), (0, Fw.d)().isSupported())),
                jw = Qw(Dw, Uw.swapSticks);
              return (0, iw.k)() ? (hP = !1, (0, nw.d)() ? (EP = !1, mw.update(jw.look, Uw, Dw.isHeld((0, pw.e)("use"))), dP(Dw, jw.move, Pw), void MP(Dw, Pw)) : (EP || (EP = !0, uw.lostToPadScreen(), AP()), void HP(Dw, Pw))) : (hP || (aP(), hP = !0), void dP(Dw, jw.move, Pw))
            },
            onDeactivate: ww => {
              (0, iw.k)() && uw.lostToPadScreen(), AP(ww)
            },
            onPeekFrame: Pw => {
              (0, iw.k)() && (0, nw.d)(lw) && ww.hasPlayer() ? dP(Pw, Qw(Pw, (0, Lw.k)().swapSticks).move, performance.now(), !0) : AP()
            }
          }),
          fP = (ww => {
            const Pw = [(0, nw.h)(dw, (() => ww.hasPlayer() && ww.isPlayerDead())), (0, nw.h)("sleeping", (() => Hw(Zw.e))), (0, nw.h)("turnstile", (() => Hw(Ww.f))), (0, nw.h)("videoAd", gw.h), (0, nw.h)("replay", (() => (0, Ew.e)() || ww.isReplayMode())), (0, nw.h)("freeCamera", (() => ww.isFreeCameraOn())), ...Object.entries(Aw).map((ww => {
              let [Pw, Uw] = ww;
              return (0, nw.h)(Pw, Uw)
            }))];
            return () => {
              for (const ww of Pw) ww()
            }
          })(ww),
          BP = (() => {
            const ww = Dw.l.subscribe(Iw.c, (ww => {
              !ww && (0, iw.k)() && "inGame" === Bw.d.get("gameState") && Dw.l.Kt("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Dw.l.unsubscribe(ww)
            }
          })();
        return () => {
          AP(), ww.uninstall(), (0, FP.e)(!1), (0, jP.h)(!1), Dw.l.unsubscribe(jw), Dw.l.unsubscribe(yw), mP(), fP(), BP(), mw.uninstall()
        }
      };
    var EP = Uw(2654),
      ZP = Uw(43663),
      gP = Uw(7782),
      WP = Uw(7761),
      nP = Uw(43665),
      sP = Uw(41463),
      aP = Uw(7800),
      AP = Uw(43733),
      lP = Uw(4308),
      dP = Uw(12047);
    const HP = ww => {
        const Pw = aP.d.indexOf(ww);
        if (Pw < 0) throw new Error(`No core action "${ww}"`);
        return Pw
      },
      qP = HP("primary-fire"),
      MP = HP("alt-fire"),
      mP = HP("mid-fire"),
      fP = HP("jump"),
      BP = HP("ReloadGun"),
      zP = HP("SwapCameraZoom"),
      YP = HP("Zoom"),
      SP = HP("TouchAction1"),
      iP = {
        SpecialAction1: HP("SpecialAction1"),
        SpecialAction2: HP("SpecialAction2")
      },
      kP = (ww, Pw) => {
        (0, lP.j)(gP.M.PadAction, ww, 0, 0, (0, lP.i)(Pw, performance.now()))
      },
      xP = ww => {
        kP(ww, ZP.ad.Down)
      },
      GP = ww => {
        kP(ww, 0)
      },
      vP = ww => {
        xP(ww), GP(ww)
      },
      CP = () => {
        const ww = (0, sP.k)();
        return null !== ww && void 0 !== ww && ww.isCoreRunning ? ww : null
      },
      yP = ww => ZP.y.playerFlags(ww.api.apiView, 0),
      RP = ww => null !== ww && ZP.y.targetBlockId(ww.api.apiView, 0) !== ZP.Mc,
      OP = () => {
        const ww = (0, Fw.d)(),
          Pw = new tw;
        let Uw = !1;
        const Dw = (ww, Pw) => {
            (0, lP.j)(gP.M.PadLook, ZP.hd.Rate, ww, Pw, 0)
          },
          uw = () => {
            Uw = !1, Pw.reset(), Dw(0, 0)
          };
        return {
          update: (Fw, uw, jw) => {
            Uw || (ww.discardPending(), Uw = !0);
            const pw = ew(Pw, Fw, uw, jw, performance.now());
            Dw(pw.yawRadPerSec, pw.pitchRadPerSec);
            const ow = ww.drainLookDelta();
            0 === ow.rG && 0 === ow.IG || (0, lP.j)(gP.M.PadLook, ZP.hd.Gyro, ow.rG, ow.IG, 0)
          },
          release: uw,
          uninstall: uw
        }
      },
      cP = () => {
        const ww = CP();
        return null !== ww && 0 !== (yP(ww) & ZP.pd.PadSneakToggled)
      },
      TP = () => {
        const ww = (ww => {
          const Pw = ww => function() {
            return (0, AP.c)(), ww(...arguments)
          };
          return {
            primaryFireDown: Pw((ww => (kP(qP, ZP.ad.Down | (ww ? ZP.ad.Repeat : 0)), 0))),
            primaryFireUp: Pw((() => {
              GP(qP)
            })),
            altFireDown: Pw((() => (xP(MP), 0))),
            altFireUp: Pw((() => {
              GP(MP)
            })),
            jumpDown: Pw((() => {
              vP(fP)
            })),
            specialActionDown: Pw((ww => {
              xP(iP[ww])
            })),
            specialActionUp: Pw((ww => {
              GP(iP[ww])
            })),
            reloadGun: Pw((() => {
              vP(BP)
            })),
            dropItem: Pw((ww => {
              kP(ZP.cd.Drop, ZP.ad.Down | (ww ? ZP.ad.Stack : 0))
            })),
            swapCameraZoom: Pw((() => {
              vP(zP)
            })),
            zoom: Pw((ww => {
              ww ? xP(YP) : GP(YP)
            })),
            pickBlock: Pw((() => (vP(mP), RP(ww()))))
          }
        })(CP);
        let Pw = !1,
          Uw = null;
        const Fw = () => {
          var ww;
          null === (ww = Uw) || void 0 === ww || ww(), Uw = null
        };
        return {
          bodies: () => ww,
          look: OP(),
          move: (ww, Uw) => {
            var Dw;
            Fw();
            const {
              bits: uw,
              flips: jw
            } = (ww => {
              if (null === ww) return {
                bits: ZP.dd.Peek,
                flips: 0
              };
              const Pw = ww.sneakHeld ? ZP.dd.SneakHeld : 0;
              return "hold" === ww.mode ? {
                bits: Pw | ZP.dd.SneakHoldMode,
                flips: ww.sneakTogglePressed ? 1 : 0
              } : {
                bits: Pw,
                flips: ww.sneakPressed || ww.sneakTogglePressed ? 1 : 0
              }
            })(Uw);
            null !== (Dw = CP()) && void 0 !== Dw && Dw.padMove(ww.x, ww.y, ww.magnitude, ww.headingOffset, (ww => ZP.dd.Active | (ww.jumpHeld ? ZP.dd.JumpHeld : 0) | (ww.jumpPressed ? ZP.dd.JumpPressed : 0) | (ww.running ? ZP.dd.Running : 0) | (ww.sprintHeld ? ZP.dd.SprintHeld : 0))(ww) | uw, jw) && (Pw = !0), (0, FP.e)(cP())
          },
          stopMoving: () => {
            var ww;
            Pw && (Pw = !(null !== (ww = CP()) && void 0 !== ww && ww.padMove(0, 0, 0, 0, 0, 0)), Fw(), Uw = (0, WP.s)((() => {
              Fw(), (0, FP.e)(cP())
            })))
          },
          uninstall: Fw,
          deviceChanged: ww => {
            var Uw;
            "touch" === ww ? ((0, FP.e)(!1), null !== (Uw = CP()) && void 0 !== Uw && Uw.padMove(0, 0, 0, 0, ZP.dd.EndToggle, 0) && (Pw = !1)) : "gamepad" === ww && (0, FP.e)(cP())
          },
          hasPlayer: () => null !== CP(),
          isPlayerDead: () => {
            var ww;
            return !1 === (null === (ww = CP()) || void 0 === ww ? void 0 : ww.localPlayerAlive())
          },
          isReplayMode: () => {
            const ww = CP();
            return null !== ww && 0 !== (yP(ww) & ZP.pd.Replay)
          },
          isFreeCameraOn: () => {
            const ww = CP();
            return null !== ww && 0 !== (yP(ww) & ZP.pd.FreeCam)
          },
          targetsBlock: () => RP(CP()),
          selectedSlotEmpty: () => {
            var ww;
            return !(null !== (ww = CP()) && void 0 !== ww && ww.items.held())
          },
          pickBlockAllowed: () => !!EP.b.get("creative") && !!EP.b.get("canPickBlocks"),
          zoomAllowed: () => !!EP.b.get("canUseZoomKey"),
          scrollHotbar: ww => {
            kP(ZP.cd.Hotbar, ZP.ad.Down | (ww > 0 ? ZP.ad.Next : 0))
          },
          hasFullInventory: nP.l,
          hasLobbyTab: () => (0, dP.b)({
            lobbyLeaderboardInfo: EP.b.get("lobbyLeaderboardInfo"),
            lobbyManage: EP.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ww, Pw, Uw, Fw;
            const Dw = CP();
            return {
              holdingGun: !1 !== (null === Dw || void 0 === Dw ? void 0 : Dw.localPlayerAlive()) && "Gun" === (null === Dw || void 0 === Dw || null === (ww = Dw.items.held()) || void 0 === ww || null === (Pw = ww.typeObj) || void 0 === Pw ? void 0 : Pw.type),
              customButtons: null !== (Uw = EP.b.get("customButtons")) && void 0 !== Uw ? Uw : null,
              touchscreenActionButton: null !== (Fw = EP.b.get("touchscreenActionButton")) && void 0 !== Fw ? Fw : null
            }
          },
          pressTouchButton: ww => {
            ww ? xP(SP) : GP(SP)
          }
        }
      },
      JP = () => {
        const ww = hP(TP()),
          Pw = (() => {
            let ww = null,
              Pw = !1,
              Uw = !1;
            return ow.c.register({
              name: "wheel",
              isActive: () => null !== Mw(),
              peek: () => {
                const ww = Mw();
                return ww && mw(ww) ? null : {
                  over: "gameplay",
                  stick: (0, Lw.k)().swapSticks ? "right" : "left"
                }
              },
              onFrame: Fw => {
                var Dw;
                const uw = Mw();
                if (!uw) return;
                if (null !== (0, nw.b)([...lw, ...null !== (Dw = uw.keptOpenBy) && void 0 !== Dw ? Dw : []])) return void uw.close();
                const Kw = uw.openButton(),
                  tw = Qw(Fw.frame, (0, Lw.k)().swapSticks),
                  ew = mw(uw) ? tw.move : tw.look;
                ww !== uw ? (ww = uw, Pw = !fw(Fw, Kw) || Math.hypot(ew.x, ew.y) >= jw.C, Uw = !1) : Uw && (Uw = !1, fw(Fw, Kw) && (Pw = !1)), uw.aim(ew);
                const hw = (0, pw.e)("menuConfirm"),
                  Ew = (0, pw.e)("menuBack");
                return Fw.wasPressed(Ew) ? (ow.c.consumeButton(Ew), void uw.close()) : Fw.wasPressed(hw) || Fw.wasPressed(Kw) ? (ow.c.consumeButton(hw), ow.c.consumeButton(Kw), void uw.commit(!1)) : void(Pw && fw(Fw, Kw) && (Pw = !1, uw.commit(!0)))
              },
              onDeactivate: () => {
                Uw = null !== ww && Mw() === ww, Uw || (ww = null, Pw = !1)
              }
            })
          })(),
          Uw = null;
        return () => {
          ww(), Pw(), null === Uw || void 0 === Uw || Uw()
        }
      }
  },
  43733: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      d: () => uw,
      e: () => Dw
    });
    let Fw = null;

    function Dw(ww) {
      Fw = ww
    }

    function uw(ww) {
      Fw === ww && (Fw = null)
    }

    function jw() {
      var ww;
      null === (ww = Fw) || void 0 === ww || ww()
    }
  },
  43668: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      $: () => gw,
      B: () => lw,
      E: () => fw,
      G: () => sw,
      K: () => aw,
      M: () => Zw,
      O: () => qw,
      R: () => zw,
      U: () => hw,
      Y: () => kw,
      _: () => Ww,
      b: () => Dw,
      bb: () => nw,
      db: () => Aw,
      e: () => Sw,
      i: () => Yw,
      k: () => Bw,
      l: () => Qw,
      o: () => Ew,
      q: () => mw,
      t: () => dw,
      v: () => iw,
      x: () => Mw,
      z: () => Hw
    });
    var Fw = Uw(3976);
    const Dw = {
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

    function uw(ww, Pw) {
      return !ArrayBuffer.isView(ww) || ww instanceof DataView ? Array.isArray(ww) ? ww.map((ww => Pw(ww))) : ww : Array.from(ww, (ww => Pw(ww)))
    }

    function jw(ww) {
      if ("string" !== typeof ww) return ww;
      for (let Pw = 0; Pw < ww.length; Pw++) {
        const Uw = ww.charCodeAt(Pw);
        if (Uw >= 55296 && Uw <= 57343) return ow.decode(pw.encode(ww))
      }
      return ww
    }
    const pw = new TextEncoder,
      ow = new TextDecoder;

    function Lw(ww) {
      return ww
    }
    let Kw;

    function tw(ww) {
      return null === ww || "object" !== typeof ww ? ww : [jw(ww.policy), jw(ww.zj)]
    }

    function ew(ww) {
      return null === ww || "object" !== typeof ww ? ww : [uw(ww.Ew, Lw), uw(ww.pK, Lw)]
    }

    function Qw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.Uj), jw(Pw.Fj)];
      var Pw
    }

    function hw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [Pw.id, Pw.Gp];
      var Pw
    }

    function Ew(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [Pw.sF, jw(Pw.aF), Pw.AF, jw(Pw.HF), Pw.fF, Pw.BF, Pw.Bp, jw(Pw.zp), jw(Pw.Yp)];
      var Pw
    }

    function Zw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [uw(Pw.Lj, Lw), Pw.Kj];
      var Pw
    }

    function gw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [uw(Pw.bu, (ww => jw(ww))), jw(Pw.wj), Pw.Pj];
      var Pw
    }

    function Ww(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [uw(Pw.dj, Lw), jw(Pw.Hj), jw(Pw.qj), Pw.Mj];
      var Pw
    }

    function nw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.jw), jw(Pw.pw)];
      var Pw
    }

    function sw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.Sp)];
      var Pw
    }

    function aw(ww) {
      return jw(ww)
    }

    function Aw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.QK), jw(Pw.hK), jw(Pw.policy), jw(Pw.zj), uw(Pw.EK, (ww => jw(ww)))];
      var Pw
    }

    function lw(ww) {
      return tw(ww)
    }

    function dw(ww) {
      return tw(ww)
    }

    function Hw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.vp)];
      var Pw
    }

    function qw(ww) {
      return ww
    }

    function Mw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.Lp), jw(Pw.Kp)];
      var Pw
    }

    function mw(ww) {
      return jw(ww)
    }

    function fw(ww) {
      return ew(ww)
    }

    function Bw(ww) {
      return ew(ww)
    }

    function zw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.jK)];
      var Pw
    }

    function Yw(ww) {
      return (Kw ??= (0, Fw.g)().map((ww => ww.name)), Kw).map((Pw => {
        return "string" === typeof(Uw = ww[Pw]) ? jw(Uw) : uw(Uw, Lw);
        var Uw
      }))
    }

    function Sw(ww) {
      return jw(ww)
    }

    function iw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [jw(Pw.hj), jw(Pw.Ej)];
      var Pw
    }

    function kw(ww) {
      return null === (Pw = ww) || "object" !== typeof Pw ? Pw : [Pw.gp, Pw.Wp, Pw.np];
      var Pw
    }
  },
  42286: (ww, Pw, Uw) => {
    function Fw(ww) {
      return ww.includes("Leaf Bed")
    }

    function Dw(ww) {
      return / Bed(?: Head)?(?:\||$)/.test(ww) && !Fw(ww)
    }

    function uw(ww) {
      return ww.includes(" Strongbed")
    }

    function jw(ww) {
      return Fw(ww) || Dw(ww) || uw(ww)
    }
    Uw.d(Pw, {
      d: () => jw,
      f: () => Fw,
      j: () => uw,
      k: () => Dw
    })
  },
  42284: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(42286),
      Dw = Uw(12813);
    let uw = null;

    function jw() {
      if (null !== uw) return uw;
      const ww = [],
        Pw = [],
        Uw = [],
        jw = [];
      for (const uw of Object.keys(Dw.l))(0, Fw.f)(uw) ? ww.push(uw) : (0, Fw.k)(uw) && Pw.push(uw), (0, Fw.j)(uw) && Uw.push(uw), (uw.includes(" Bed Head") || uw.includes(" Strongbed Head")) && jw.push(uw);
      return uw = {
        leafBeds: ww,
        woolBeds: Pw,
        strongBeds: Uw,
        beds: [...ww, ...Pw, ...Uw],
        bedHeads: jw
      }, uw
    }
    const pw = {
      get leafBeds() {
        return jw().leafBeds
      },
      get woolBeds() {
        return jw().woolBeds
      },
      get strongBeds() {
        return jw().strongBeds
      },
      get beds() {
        return jw().beds
      },
      get bedHeads() {
        return jw().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9371: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      e: () => Dw,
      g: () => ow,
      h: () => uw,
      j: () => Lw,
      k: () => Fw,
      o: () => pw
    });
    let Fw = function(ww) {
        return ww[ww.DEFAULT = 0] = "DEFAULT", ww[ww.BOAT = 1] = "BOAT", ww[ww.GLIDER = 2] = "GLIDER", ww[ww.BALLOON = 3] = "BALLOON", ww[ww.SLEEPING = 4] = "SLEEPING", ww[ww.RIDING_MOB = 5] = "RIDING_MOB", ww[ww.CAR = 6] = "CAR", ww[ww.HOVERCRAFT = 7] = "HOVERCRAFT", ww
      }({}),
      Dw = function(ww) {
        return ww[ww.WOOD = 0] = "WOOD", ww[ww.OBSIDIAN = 1] = "OBSIDIAN", ww[ww.SPEED = 2] = "SPEED", ww
      }({}),
      uw = function(ww) {
        return ww[ww.WOOD = 0] = "WOOD", ww[ww.IRON = 1] = "IRON", ww[ww.GOLD = 2] = "GOLD", ww[ww.DIAMOND = 3] = "DIAMOND", ww
      }({}),
      jw = function(ww) {
        return ww[ww.YELLOW = 0] = "YELLOW", ww[ww.WHITE = 1] = "WHITE", ww[ww.RED = 2] = "RED", ww[ww.PURPLE = 3] = "PURPLE", ww[ww.PINK = 4] = "PINK", ww[ww.ORANGE = 5] = "ORANGE", ww[ww.MAGENTA = 6] = "MAGENTA", ww[ww.LIME = 7] = "LIME", ww[ww.LIGHT_GRAY = 8] = "LIGHT_GRAY", ww[ww.LIGHT_BLUE = 9] = "LIGHT_BLUE", ww[ww.GREEN = 10] = "GREEN", ww[ww.GRAY = 11] = "GRAY", ww[ww.CYAN = 12] = "CYAN", ww[ww.BROWN = 13] = "BROWN", ww[ww.BLUE = 14] = "BLUE", ww[ww.BLACK = 15] = "BLACK", ww
      }({}),
      pw = function(ww) {
        return ww[ww.ROTATION_1 = 0] = "ROTATION_1", ww[ww.ROTATION_2 = 1] = "ROTATION_2", ww[ww.ROTATION_3 = 2] = "ROTATION_3", ww[ww.ROTATION_4 = 3] = "ROTATION_4", ww
      }({}),
      ow = function(ww) {
        return ww[ww.KART = 0] = "KART", ww[ww.OFF_ROADER = 1] = "OFF_ROADER", ww[ww.CAR = 2] = "CAR", ww[ww.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ww[ww.ARMORED_CAR = 4] = "ARMORED_CAR", ww[ww.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ww[ww.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ww[ww.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ww
      }({});
    Fw.DEFAULT, Fw.BOAT, Dw.SPEED, Fw.GLIDER, uw.DIAMOND, Fw.BALLOON, jw.BLACK, Fw.SLEEPING, pw.ROTATION_4, Fw.RIDING_MOB, Fw.CAR, ow.MOONSTONE_MINING_DRILL, Fw.HOVERCRAFT;
    let Lw = function(ww) {
      return ww[ww.NORMAL = 0] = "NORMAL", ww[ww.GLIDING = 1] = "GLIDING", ww[ww.FLOATING = 2] = "FLOATING", ww
    }({})
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);