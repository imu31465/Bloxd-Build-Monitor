export const id = 154;
export const ids = [154];
export const modules = {
  40749: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Lr,
      f: () => Kr
    });
    var mr = or(3711),
      xr = or(1725),
      Vr = or(68),
      Zr = or(8664),
      dr = or(3680),
      Rr = or(1432),
      gr = or(2321),
      Xr = or(2286),
      nr = or(1733),
      Sr = or(1329),
      Er = or(40753),
      Br = or(1247),
      Nr = or.n(Br),
      Ur = or(1574),
      zr = or(1644),
      Dr = or(1407),
      pr = or(1425);
    const Kr = "SleepingOverlay";

    function Lr() {
      const {
        t: rr
      } = (0, Sr.v)(), [Wr, or] = (0, Vr.useState)(!1), [Br, Lr] = (0, Vr.useState)(null), [Qr, Fr] = (0, Vr.useState)(1), [ar, Cr] = (0, Vr.useState)(!1), [Ar, fr] = (0, Vr.useState)(!1), wr = (0, Vr.useRef)(0), Or = (0, Vr.useRef)(!1), kr = (0, Vr.useRef)(!1), hr = (0, Vr.useRef)(), cr = (0, Vr.useRef)(null);

      function br() {
        const rr = null !== Br && void 0 !== Br ? Br : "Rested Speed";
        gr.gameBridge.send("wakeUp", Ar ? rr : null), cr.current = null, or(!1), Lr(null), Fr(1), Cr(!1), fr(!1)
      }

      function Gr() {
        return !ar && (br(), !0)
      }
      return (0, xr.e)("PlayerPhysicsTypeUpdate", (rr => {
        rr !== cr.current && (cr.current = rr, rr === Zr.q.SLEEPING ? (kr.current || (wr.current = gr.gameBridge.lookup("cameraZoom", null), kr.current = !0), Or.current = !0, gr.gameBridge.send("setCameraZoom", 3), or(!0), Fr(function() {
          for (const rr of gr.gameBridge.lookup("blocksStandingOn", null)) {
            if (Er.e.leafBeds.includes(rr)) return console.log(`Found leaf bed: ${rr}`), 1;
            if (Er.e.woolBeds.includes(rr)) return console.log(`Found woold bed: ${rr}`), 2;
            if (Er.e.strongBeds.includes(rr)) return console.log(`Found strong bed ${rr}`), 3
          }
          return 1
        }())) : (kr.current = !1, or(!1), Lr(null), Fr(1)))
      })), (0, Vr.useEffect)((() => () => {
        (0, Rr.t)(Kr)
      }), []), (0, Vr.useEffect)((() => {
        Wr ? (0, Rr.u)(Kr) : ((0, Rr.t)(Kr), Or.current && (gr.gameBridge.send("setCameraZoom", wr.current), Or.current = !1))
      }), [Wr]), (0, Dr.s)("overlay", hr, Gr, Wr), (0, pr.jsx)(mr.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Wr,
        timeout: 300,
        nodeRef: hr,
        unmountOnExit: !0,
        children: (0, pr.jsx)("div", {
          ref: hr,
          onClick: rr => {
            Gr() && rr.stopPropagation()
          },
          children: (0, pr.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, pr.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: dr.h.map((Wr => (0, pr.jsxs)(lr, {
                restedEffect: Wr,
                iX: Br,
                setChosenRestedEffect: Lr,
                children: [(0, pr.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, pr.jsx)(Xr.d, {
                    text: [{
                      icon: Wr
                    }]
                  }), dr.g[Wr].shortName]
                }), (0, pr.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: rr(dr.g[Wr].description, {
                    time: dr.g[Wr].effectLevelDurations[Qr] / 6e4
                  })
                })]
              }, Wr)))
            }), (0, pr.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, pr.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, pr.jsxs)(nr.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: rr => {
                  Ar ? br() : (Cr(!0), (0, Ur.eb)((() => {
                    Cr(!1), fr(!0)
                  }), !0)), rr.stopPropagation()
                },
                loading: ar,
                children: [!Ar && (0, pr.jsxs)(pr.Fragment, {
                  children: [(0, pr.jsx)(zr.e, {
                    name: "film"
                  }), " ", rr("classicGame:watchAdToGetRestedPerk")]
                }), Ar && rr("classicGame:wakeUp")]
              }), (0, pr.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, pr.jsx)("div", {
                  className: Nr()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Qr
                  }),
                  children: (0, pr.jsx)(Xr.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, pr.jsx)("div", {
                  className: Nr()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Qr
                  }),
                  children: (0, pr.jsx)(Xr.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, pr.jsx)("div", {
                  className: Nr()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Qr
                  }),
                  children: (0, pr.jsx)(Xr.d, {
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
    const lr = (0, Vr.memo)((function(rr) {
      let {
        children: Wr,
        restedEffect: or,
        iX: mr,
        setChosenRestedEffect: xr
      } = rr;
      return or === mr ? (0, pr.jsx)(nr.n, {
        onClick: rr => {
          rr.stopPropagation()
        },
        children: Wr
      }) : (0, pr.jsx)(nr.g, {
        onClick: rr => {
          xr(or), rr.stopPropagation()
        },
        children: Wr
      })
    }))
  },
  41903: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      startWasmPadGameplay: () => uW
    });
    var mr = or(11387);
    var xr = or(25),
      Vr = or(11310),
      Zr = or(11317),
      dr = or(10658),
      Rr = or(10688),
      gr = or(10671),
      Xr = or(10631);
    class nr {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(rr, Wr, or) {
        const mr = (0, Xr.l)(rr, Wr.lookDeadzone);
        if (Math.hypot(mr.x, mr.y) < .9 || Math.abs(mr.x) < Math.abs(mr.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = or);
        const xr = (Vr = Wr.lookSensitivityX, Math.min(1, 100 / Vr));
        var Vr;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (or - this.fullTiltSinceMs - 250 * xr) / (200 * xr)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Sr = (rr, Wr, or, mr, xr) => {
        let Vr = 1;
        return "boost" === or.lookCurve ? Vr = rr.update(Wr, or, xr) : rr.reset(),
          function(rr, Wr) {
            let {
              yawBoost: or = 1,
              aiming: mr = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const xr = (0, Xr.h)((0, Xr.l)(rr, Wr.lookDeadzone), Wr.lookCurve),
              Vr = 220 * Math.PI / 180,
              Zr = mr ? Wr.aimLookSensitivity / 100 : 1,
              dr = Wr.lookSensitivityX / 100 * Zr,
              Rr = Wr.lookSensitivityY / 100 * Zr;
            return {
              yawRadPerSec: xr.x * Vr * dr * or * (Wr.invertLookX ? -1 : 1),
              pitchRadPerSec: xr.y * Vr * .7 * Rr * (Wr.invertLookY ? -1 : 1)
            }
          }(Wr, or, {
            yawBoost: Vr,
            aiming: mr
          })
      },
      Er = (rr, Wr) => Wr ? {
        move: rr.rightStick,
        look: rr.leftStick
      } : {
        move: rr.leftStick,
        look: rr.rightStick
      };
    var Br = or(1432),
      Nr = or(5953),
      Ur = or(40749),
      zr = or(2067),
      Dr = or(1327),
      pr = or(10697),
      Kr = or(11226),
      Lr = or(11336);
    const lr = {
        emoteWheel: Vr.f,
        quickChatWheel: Kr.c,
        actionWheel: Lr.r
      },
      Qr = Object.keys(lr),
      Fr = "dead",
      ar = rr => (0, Br.p)().includes(rr),
      Cr = [{
        isOpen: Vr.h,
        openButton: () => (0, dr.h)("emoteWheel"),
        aim: rr => {
          xr.l.Un("emoteWheelPadAim", rr)
        },
        commit: rr => {
          xr.l.Un("requestEmoteWheelPadCommit", rr)
        },
        close: () => {
          xr.l.Un("requestEmoteWheelClose")
        }
      }, {
        isOpen: Kr.c,
        openButton: () => (0, dr.h)("chat"),
        aim: rr => {
          xr.l.Un(Kr.e, rr)
        },
        commit: rr => {
          xr.l.Un(Kr.j, rr)
        },
        close: () => {
          xr.l.Un(Kr.h)
        },
        keptOpenBy: [Fr]
      }, {
        isOpen: Lr.r,
        openButton: () => (0, dr.h)("actionButton"),
        aim: rr => {
          xr.l.Un(Lr.c, rr)
        },
        commit: rr => {
          xr.l.Un(Lr.g, rr)
        },
        close: () => {
          xr.l.Un(Lr.f)
        }
      }],
      Ar = () => {
        var rr;
        return null !== (rr = Cr.find((rr => rr.isOpen()))) && void 0 !== rr ? rr : null
      },
      fr = rr => (0, dr.R)(rr.openButton()),
      wr = (rr, Wr) => !(0, Xr.G)(rr.frame.values, Wr);
    var Or = or(20),
      kr = or(412),
      hr = or(1920),
      cr = or(5970),
      br = or(11214),
      Gr = or(10695),
      tr = or(1667),
      er = or(2018),
      Ir = or(11173),
      vr = or(11327),
      Mr = or(2321),
      Jr = or(11258),
      qr = or(11253),
      Hr = or(11218);
    class ur {
      constructor() {
        this.lostAtMs = null
      }
      update(rr, Wr) {
        return rr ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Wr, Wr - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Tr {
      constructor(rr, Wr) {
        this.press = rr, this.release = Wr, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(rr, Wr, or, mr) {
        if (rr && null === this.downAtMs) return this.downAtMs = or, this.latched = mr, void(this.token = this.press(mr));
        null !== this.downAtMs && (this.latched ? rr && this.end() : !Wr && or - this.downAtMs >= 40 && this.end())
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
        const rr = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(rr)
      }
    }
    const Yr = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      sr = rr => {
        let Wr = null;
        const or = new Hr.c,
          mr = () => {
            Wr && (((rr, Wr, or) => {
              switch (or.kind) {
                case "reload":
                  return void Wr.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Wr.specialActionUp(or.action);
                case "customButton":
                  return void Mr.gameBridge.send("pressCustomButton", {
                    id: or.id,
                    down: !1
                  });
                case "touchButton":
                  rr.pressTouchButton(!1)
              }
            })(rr, Wr.bodies, Wr.action), Wr = null)
          },
          Vr = (or, xr, Vr, Zr) => {
            mr(), Wr = {
              action: xr,
              bodies: or,
              heldBy: Vr,
              atMs: Zr
            }, ((rr, Wr, or) => {
              switch (or.kind) {
                case "reload":
                  return Wr.reloadGun(), void Wr.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Wr.specialActionDown(or.action);
                case "customButton":
                  return void Mr.gameBridge.send("pressCustomButton", {
                    id: or.id,
                    down: !0
                  });
                case "touchButton":
                  rr.pressTouchButton(!0)
              }
            })(rr, or, xr)
          };
        return {
          update: (Zr, gr, nr, Sr) => {
            var Er;
            const Br = (0, Jr.k)(rr.contextActionInputs()),
              Nr = null !== (Er = Br[0]) && void 0 !== Er ? Er : Yr;
            (0, qr.d)((0, Jr.g)(Nr) ? Nr : null);
            const Ur = (0, Jr.d)(Br);
            (0, qr.f)(Ur);
            const zr = (0, dr.h)("actionButton");
            if (Ur) {
              const rr = or.update(gr.wasPressed(zr), gr.isHeld(zr), nr, Sr);
              "tap" === rr ? Vr(Zr, Nr, [zr], nr) : "hold" === rr && (Rr.b.consumeButton(zr), xr.l.Un(Lr.k, Br))
            } else or.release(), gr.wasPressed(zr) && Vr(Zr, Nr, [zr], nr);
            Wr && nr - Wr.atMs >= 40 && !Wr.heldBy.some((rr => (0, Xr.G)(gr.frame.values, rr))) && mr()
          },
          pressPicked: (rr, Wr) => {
            Vr(rr, Wr, [(0, dr.h)("menuConfirm"), (0, dr.h)("actionButton")], performance.now())
          },
          release: () => {
            or.release(), mr(), (0, qr.d)(null), (0, qr.f)(!1)
          }
        }
      };
    var yr = or(10627);
    var ir = or(11270),
      Pr = or(3976),
      jr = or(10684),
      rW = or(11380);
    class WW {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(rr, Wr) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Wr, this.graceEndsMs = Wr + 500);
        const or = Wr < this.graceEndsMs;
        return or && (rr.sneakPressed || rr.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Wr + 300))), rr.sneakHeld ? or && rr.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: rr.sneakHeld && !this.ignoringHeld,
          sneakPressed: rr.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: rr.sneakTogglePressed && !or
        }
      }
    }
    var oW = or(11363),
      mW = or(11272),
      xW = or(11277),
      VW = or(11284);
    class ZW {
      constructor(rr) {
        this.bodies = rr, this.gesture = new Hr.c, this.zoomBodies = null
      }
      update(rr, Wr, or, mr, xr) {
        if (!xr) return this.release(), rr.wasPressed(Wr);
        if (null !== this.zoomBodies) return rr.isHeld(Wr) || this.endZoom(), !1;
        const Vr = this.gesture.update(rr.wasPressed(Wr), rr.isHeld(Wr), or, mr);
        return "hold" === Vr && rr.isHeld(Wr) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Vr
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var rr;
        null === (rr = this.zoomBodies) || void 0 === rr || rr.zoom(!1), this.zoomBodies = null
      }
    }
    var dW = or(11178),
      RW = or(11235);
    const gW = () => dW.c[(0, gr.h)().tapHoldTime].wheelMs,
      XW = () => ((0, br.c)(), (0, RW.b)("controllerMenuKey")),
      nW = (rr, Wr, or) => new Tr((or => {
        const mr = rr.bodies();
        return {
          bodies: mr,
          press: Wr(mr, or)
        }
      }), (rr => {
        let {
          bodies: Wr,
          press: mr
        } = rr;
        or(Wr, mr)
      })),
      SW = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      EW = rr => {
        const Wr = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let or = SW;
        const Vr = new WW,
          Zr = xr.l.subscribe("appManagerUpdated|activeInputDevice", (Wr => {
            rr.deviceChanged(Wr)
          }));
        let nr = null,
          Sr = 0;
        const Br = () => {
          nr = null, (0, mW.g)(null)
        };
        let Cr = !1;
        const Ar = new ur,
          fr = rr.look,
          wr = new Hr.c,
          br = new Hr.c,
          Mr = sr(rr),
          Jr = xr.l.subscribe(Lr.n, (Wr => {
            Mr.pressPicked(rr.bodies(), Wr)
          })),
          qr = nW(rr, ((rr, Wr) => rr.primaryFireDown(!Wr)), ((rr, Wr) => {
            rr.primaryFireUp(Wr)
          })),
          Tr = nW(rr, (rr => rr.altFireDown()), ((rr, Wr) => {
            rr.altFireUp(Wr)
          }));
        let Yr = !1,
          RW = -1 / 0,
          EW = !1,
          BW = !1;
        const NW = (0, Ir.c)(Xr.Y),
          UW = (0, Ir.c)(Xr.Y),
          zW = new Hr.c;
        let DW = !1;
        const pW = new ZW((() => rr.bodies())),
          KW = () => {
            NW.reset(), UW.reset(), zW.release(), pW.release(), (0, VW.f)(!1), fr.release(), qr.cancel(), (0, xW.c)(!1), Tr.cancel(), Mr.release(), wr.release(), br.release(), Br()
          },
          LW = function() {
            let mr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            KW(), EW = !1, mr || (Yr = !1, or = SW, Object.assign(Wr, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), rr.stopMoving())
          };
        let lW = !1;
        const QW = function(mr, Zr, Rr) {
            let nr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, tr.i)()) return void(lW || (lW = !0, Yr = !1, rr.stopMoving()));
            lW = !1;
            const Sr = (0, gr.h)(),
              Er = ((rr, Wr) => {
                const or = (0, Xr.l)(rr, Wr),
                  mr = Math.min(1, Math.hypot(or.x, or.y));
                return {
                  magnitude: mr,
                  speed: Math.min(1, mr / .8),
                  headingOffset: 0 === mr ? 0 : Math.atan2(or.x, -or.y),
                  x: or.x,
                  y: or.y
                }
              })(Zr, Sr.moveDeadzone),
              Br = (0, dr.h)("sprint");
            or = ((rr, Wr) => {
              let {
                sprintPressed: or,
                magnitude: mr,
                autoSprint: xr,
                nowMs: Vr
              } = Wr;
              const Zr = or ? Vr : rr.latchedAtMs,
                dr = (rr => {
                  let {
                    running: Wr,
                    magnitude: or,
                    sprintPressed: mr,
                    autoSprint: xr
                  } = rr;
                  return !(or < .5) && (!!mr || !!(xr && or >= .9) || Wr)
                })({
                  running: rr.running,
                  magnitude: mr,
                  sprintPressed: Vr - Zr <= 1e3,
                  autoSprint: xr
                });
              return {
                running: dr,
                latchedAtMs: dr ? -1 / 0 : Zr
              }
            })(or, {
              sprintPressed: mr.wasPressed(Br),
              magnitude: Er.magnitude,
              autoSprint: Sr.autoSprint,
              nowMs: Rr
            }), Wr.running = or.running, Wr.sprintHeld = mr.isHeld(Br), Wr.x = Er.x, Wr.y = Er.y, Wr.magnitude = Er.speed, Wr.headingOffset = Er.headingOffset, Er.magnitude > 0 && (!Yr || Rr - RW >= 1e3) && (RW = Rr, xr.l.Un("stickMoved")), Yr = Er.magnitude > 0;
            const Nr = (0, dr.h)("jump");
            if (Wr.jumpHeld = mr.isHeld(Nr), Wr.jumpPressed = mr.wasPressed(Nr), Wr.jumpPressed && rr.bodies().jumpDown(), nr) return void rr.move(Wr, null);
            const Ur = (0, dr.h)("sneak"),
              zr = Vr.filter({
                sneakHeld: mr.isHeld(Ur),
                sneakPressed: mr.wasPressed(Ur),
                sneakTogglePressed: pW.update(mr, (0, dr.h)("sneakToggle"), Rr, gW(), rr.zoomAllowed())
              }, Rr);
            rr.move(Wr, {
              ...zr,
              mode: Sr.sneakMode
            })
          },
          FW = (rr, Wr) => {
            const or = (0, dr.h)("chat");
            if ("off" === (0, gr.h)().quickChat) return void(rr.wasPressed(or) && (Rr.b.consumeButton(or), xr.l.Un(ir.b)));
            const mr = wr.update(rr.wasPressed(or), rr.isHeld(or), Wr, gW());
            "tap" === mr || "hold" === mr && null === (0, er.b)() ? xr.l.Un(ir.b) : "hold" === mr && (Rr.b.consumeButton(or), xr.l.Un(Kr.l))
          },
          aW = (Wr, or) => {
            ((rr, Wr) => {
              const or = (0, vr.e)(),
                mr = (0, dr.h)("emoteWheel");
              if ("wheel" === (0, gr.h)().emoteButton) return rr.wasPressed(mr) && (Rr.b.consumeButton(mr), xr.l.Un("requestEmoteWheelPadOpen", !0)), (0, vr.e)() !== or;
              const Vr = br.update(rr.wasPressed(mr), rr.isHeld(mr), Wr, gW());
              return "tap" === Vr ? xr.l.Un("requestEmoteRepeatLast") : "hold" === Vr && (Rr.b.consumeButton(mr), xr.l.Un("requestEmoteWheelPadOpen", !1)), (0, vr.e)() !== or
            })(Wr, or) || FW(Wr, or), Wr.wasPressed((0, dr.h)("inventory")) && (Rr.b.consumeButton((0, dr.h)("inventory")), (0, hr.O)(XW(), "inventory", rr.hasFullInventory())), Wr.wasPressed((0, dr.h)("pause")) && (Rr.b.consumeButton((0, dr.h)("pause")), (0, cr.c)() === kr.o.SOCIAL ? (0, hr.K)(XW(), kr.o.SOCIAL) : (0, hr.j)(XW())), Wr.wasPressed((0, dr.h)("leaderboard")) && !(0, Nr.i)() && (Rr.b.consumeButton((0, dr.h)("leaderboard")), ((rr, Wr) => {
              if ("shop" === (0, jr.d)()) return xr.l.Un(rW.k), void(0, hr.K)(rr, kr.o.SHOP, !0);
              (0, hr.Q)(rr, Wr, (0, Pr.r)())
            })(XW(), rr.hasLobbyTab()))
          },
          CW = (Wr, or) => {
            const mr = rr.bodies();
            ((Wr, or) => {
              const mr = (0, dr.h)("attack"),
                xr = Wr.wasPressed(mr);
              xr && !qr.isLatched() && (Cr = rr.targetsBlock()), qr.update(xr, Wr.isHeld(mr), or, "toggle" === (0, gr.h)().attackMode), qr.isLatched() && Cr ? Ar.update(rr.targetsBlock(), or) && qr.unlatch() : Ar.reset(), (0, xW.c)(qr.isLatched())
            })(Wr, or), Tr.update(Wr.wasPressed((0, dr.h)("use")), Wr.isHeld((0, dr.h)("use")), or, !1), NW.update(Wr.isHeld((0, dr.h)("hotbarPrevious")), or) && rr.scrollHotbar(-1), UW.update(Wr.isHeld((0, dr.h)("hotbarNext")), or) && rr.scrollHotbar(1), ((Wr, or, mr) => {
              const xr = (0, dr.h)("perspective"),
                Vr = (0, dr.h)("pickBlock"),
                Zr = rr.pickBlockAllowed();
              (0, VW.f)(Zr && !DW && rr.targetsBlock());
              const Rr = () => {
                or.pickBlock() && (DW = !0, (0, VW.f)(!1))
              };
              if (!Zr || Vr !== xr) return zW.release(), Wr.wasPressed(xr) && or.swapCameraZoom(), void(Zr && Wr.wasPressed(Vr) && Rr());
              const gr = zW.update(Wr.wasPressed(Vr), Wr.isHeld(Vr), mr, gW());
              "tap" === gr ? Rr() : "hold" === gr && or.swapCameraZoom()
            })(Wr, mr, or), ((Wr, or, mr) => {
              const xr = (0, dr.h)("drop");
              if (Wr.wasPressed(xr)) {
                or.dropItem(!1);
                const rr = (0, gr.h)();
                "off" !== rr.buttonRepeat && (nr = mr, Sr = dW.c[rr.tapHoldTime].dropStackMs, (0, mW.g)(Sr))
              }
              null !== nr && (!Wr.isHeld(xr) || rr.selectedSlotEmpty() ? Br() : mr - nr >= Sr && (Br(), or.dropItem(!0)))
            })(Wr, mr, or), Mr.update(mr, Wr, or, gW()), aW(Wr, or)
          },
          AW = Rr.b.register({
            name: "gameplay",
            isActive: () => {
              const Wr = Yr && "keyboardMouse" === Or.d.get("activeInputDevice") && !(0, Gr.J)(),
                or = (0, Gr.k)() ? [Fr] : [];
              return ((0, Gr.k)() || Wr) && (0, pr.g)(or) && rr.hasPlayer()
            },
            onFrame: rr => {
              const Wr = performance.now(),
                or = (0, gr.h)(),
                xr = ((rr, Wr) => Wr ? {
                  ...rr,
                  isHeld: or => or !== Wr && rr.isHeld(or),
                  wasPressed: or => or !== Wr && rr.wasPressed(or),
                  wasReleased: or => or !== Wr && rr.wasReleased(or),
                  value: or => or === Wr ? 0 : rr.value(or)
                } : rr)(rr, ((rr, Wr, or) => or && rr.gyroAiming && "button" === rr.gyroActivation && rr.gyroButton !== Wr ? rr.gyroButton : null)(or, (0, dr.h)("pause"), (0, mr.d)().isSupported())),
                Zr = Er(xr, or.swapSticks);
              return (0, Gr.k)() ? (EW = !1, (0, pr.g)() ? (BW = !1, fr.update(Zr.look, or, xr.isHeld((0, dr.h)("use"))), QW(xr, Zr.move, Wr), void CW(xr, Wr)) : (BW || (BW = !0, Vr.lostToPadScreen(), LW()), void FW(xr, Wr))) : (EW || (KW(), EW = !0), void QW(xr, Zr.move, Wr))
            },
            onDeactivate: rr => {
              (0, Gr.k)() && Vr.lostToPadScreen(), LW(rr)
            },
            onPeekFrame: Wr => {
              (0, Gr.k)() && (0, pr.g)(Qr) && rr.hasPlayer() ? QW(Wr, Er(Wr, (0, gr.h)().swapSticks).move, performance.now(), !0) : LW()
            }
          }),
          fW = (rr => {
            const Wr = [(0, pr.l)(Fr, (() => rr.hasPlayer() && rr.isPlayerDead())), (0, pr.l)("sleeping", (() => ar(Ur.f))), (0, pr.l)("turnstile", (() => ar(Dr.i))), (0, pr.l)("videoAd", zr.f), (0, pr.l)("replay", (() => (0, Nr.i)() || rr.isReplayMode())), (0, pr.l)("freeCamera", (() => rr.isFreeCameraOn())), ...Object.entries(lr).map((rr => {
              let [Wr, or] = rr;
              return (0, pr.l)(Wr, or)
            }))];
            return () => {
              for (const rr of Wr) rr()
            }
          })(rr),
          wW = (() => {
            const rr = xr.l.subscribe(yr.d, (rr => {
              !rr && (0, Gr.k)() && "inGame" === Or.d.get("gameState") && xr.l.Un("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              xr.l.unsubscribe(rr)
            }
          })();
        return () => {
          LW(), rr.uninstall(), (0, oW.c)(!1), (0, VW.f)(!1), xr.l.unsubscribe(Zr), xr.l.unsubscribe(Jr), AW(), fW(), wW(), fr.uninstall()
        }
      };
    var BW = or(2347),
      NW = or(41910),
      UW = or(7003),
      zW = or(6985),
      DW = or(41918),
      pW = or(39879),
      KW = or(7016),
      LW = or(41999),
      lW = or(3911),
      QW = or(42003);
    const FW = rr => {
        const Wr = KW.d.indexOf(rr);
        if (Wr < 0) throw new Error(`No core action "${rr}"`);
        return Wr
      },
      aW = FW("primary-fire"),
      CW = FW("alt-fire"),
      AW = FW("mid-fire"),
      fW = FW("jump"),
      wW = FW("ReloadGun"),
      OW = FW("SwapCameraZoom"),
      kW = FW("Zoom"),
      hW = FW("TouchAction1"),
      cW = {
        SpecialAction1: FW("SpecialAction1"),
        SpecialAction2: FW("SpecialAction2")
      },
      bW = (rr, Wr) => {
        (0, lW.r)(UW.I.PadAction, rr, 0, 0, (0, lW.n)(Wr, performance.now()))
      },
      GW = rr => {
        bW(rr, NW.Fd.Down)
      },
      tW = rr => {
        bW(rr, 0)
      },
      eW = rr => {
        GW(rr), tW(rr)
      },
      IW = () => {
        const rr = (0, pW.i)();
        return null !== rr && void 0 !== rr && rr.isCoreRunning ? rr : null
      },
      vW = rr => NW.q.playerFlags(rr.api.apiView, 0),
      MW = rr => null !== rr && NW.q.targetBlockId(rr.api.apiView, 0) !== NW.od,
      JW = () => {
        const rr = (0, mr.d)(),
          Wr = new nr;
        let or = !1;
        const xr = (rr, Wr) => {
            (0, lW.r)(UW.I.PadLook, NW.Ld.Rate, rr, Wr, 0)
          },
          Vr = () => {
            or = !1, Wr.reset(), xr(0, 0)
          };
        return {
          update: (mr, Vr, Zr) => {
            or || (rr.discardPending(), or = !0);
            const dr = Sr(Wr, mr, Vr, Zr, performance.now());
            xr(dr.yawRadPerSec, dr.pitchRadPerSec);
            const Rr = rr.drainLookDelta();
            0 === Rr.mJ && 0 === Rr.RJ || (0, lW.r)(UW.I.PadLook, NW.Ld.Gyro, Rr.mJ, Rr.RJ, 0)
          },
          release: Vr,
          uninstall: Vr
        }
      },
      qW = () => {
        const rr = IW();
        return null !== rr && 0 !== (vW(rr) & NW.Nd.PadSneakToggled)
      },
      HW = () => {
        const rr = (rr => {
          const Wr = rr => function() {
            return (0, LW.c)(), rr(...arguments)
          };
          return {
            primaryFireDown: Wr((rr => (bW(aW, NW.Fd.Down | (rr ? NW.Fd.Repeat : 0)), 0))),
            primaryFireUp: Wr((() => {
              tW(aW)
            })),
            altFireDown: Wr((() => (GW(CW), 0))),
            altFireUp: Wr((() => {
              tW(CW)
            })),
            jumpDown: Wr((() => {
              eW(fW)
            })),
            specialActionDown: Wr((rr => {
              GW(cW[rr])
            })),
            specialActionUp: Wr((rr => {
              tW(cW[rr])
            })),
            reloadGun: Wr((() => {
              eW(wW)
            })),
            dropItem: Wr((rr => {
              bW(NW.Gd.Drop, NW.Fd.Down | (rr ? NW.Fd.Stack : 0))
            })),
            swapCameraZoom: Wr((() => {
              eW(OW)
            })),
            zoom: Wr((rr => {
              rr ? GW(kW) : tW(kW)
            })),
            pickBlock: Wr((() => (eW(AW), MW(rr()))))
          }
        })(IW);
        let Wr = !1,
          or = null;
        const mr = () => {
          var rr;
          null === (rr = or) || void 0 === rr || rr(), or = null
        };
        return {
          bodies: () => rr,
          look: JW(),
          move: (rr, or) => {
            var xr;
            mr();
            const {
              bits: Vr,
              flips: Zr
            } = (rr => {
              if (null === rr) return {
                bits: NW.Jd.Peek,
                flips: 0
              };
              const Wr = rr.sneakHeld ? NW.Jd.SneakHeld : 0;
              return "hold" === rr.mode ? {
                bits: Wr | NW.Jd.SneakHoldMode,
                flips: rr.sneakTogglePressed ? 1 : 0
              } : {
                bits: Wr,
                flips: rr.sneakPressed || rr.sneakTogglePressed ? 1 : 0
              }
            })(or);
            null !== (xr = IW()) && void 0 !== xr && xr.padMove(rr.x, rr.y, rr.magnitude, rr.headingOffset, (rr => NW.Jd.Active | (rr.jumpHeld ? NW.Jd.JumpHeld : 0) | (rr.jumpPressed ? NW.Jd.JumpPressed : 0) | (rr.running ? NW.Jd.Running : 0) | (rr.sprintHeld ? NW.Jd.SprintHeld : 0))(rr) | Vr, Zr) && (Wr = !0), (0, oW.c)(qW())
          },
          stopMoving: () => {
            var rr;
            Wr && (Wr = !(null !== (rr = IW()) && void 0 !== rr && rr.padMove(0, 0, 0, 0, 0, 0)), mr(), or = (0, zW.E)((() => {
              mr(), (0, oW.c)(qW())
            })))
          },
          uninstall: mr,
          deviceChanged: rr => {
            var or;
            "touch" === rr ? ((0, oW.c)(!1), null !== (or = IW()) && void 0 !== or && or.padMove(0, 0, 0, 0, NW.Jd.EndToggle, 0) && (Wr = !1)) : "gamepad" === rr && (0, oW.c)(qW())
          },
          hasPlayer: () => null !== IW(),
          isPlayerDead: () => {
            var rr;
            return !1 === (null === (rr = IW()) || void 0 === rr ? void 0 : rr.localPlayerAlive())
          },
          isReplayMode: () => {
            const rr = IW();
            return null !== rr && 0 !== (vW(rr) & NW.Nd.Replay)
          },
          isFreeCameraOn: () => {
            const rr = IW();
            return null !== rr && 0 !== (vW(rr) & NW.Nd.FreeCam)
          },
          targetsBlock: () => MW(IW()),
          selectedSlotEmpty: () => {
            var rr;
            return !(null !== (rr = IW()) && void 0 !== rr && rr.items.held())
          },
          pickBlockAllowed: () => !!BW.c.get("creative") && !!BW.c.get("canPickBlocks"),
          zoomAllowed: () => !!BW.c.get("canUseZoomKey"),
          scrollHotbar: rr => {
            bW(NW.Gd.Hotbar, NW.Fd.Down | (rr > 0 ? NW.Fd.Next : 0))
          },
          hasFullInventory: DW.k,
          hasLobbyTab: () => (0, QW.b)({
            lobbyLeaderboardInfo: BW.c.get("lobbyLeaderboardInfo"),
            lobbyManage: BW.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var rr, Wr, or, mr;
            const xr = IW();
            return {
              holdingGun: !1 !== (null === xr || void 0 === xr ? void 0 : xr.localPlayerAlive()) && "Gun" === (null === xr || void 0 === xr || null === (rr = xr.items.held()) || void 0 === rr || null === (Wr = rr.typeObj) || void 0 === Wr ? void 0 : Wr.type),
              customButtons: null !== (or = BW.c.get("customButtons")) && void 0 !== or ? or : null,
              touchscreenActionButton: null !== (mr = BW.c.get("touchscreenActionButton")) && void 0 !== mr ? mr : null
            }
          },
          pressTouchButton: rr => {
            rr ? GW(hW) : tW(hW)
          }
        }
      },
      uW = () => {
        const rr = EW(HW()),
          Wr = (() => {
            let rr = null,
              Wr = !1,
              or = !1;
            return Rr.b.register({
              name: "wheel",
              isActive: () => null !== Ar(),
              peek: () => {
                const rr = Ar();
                return rr && fr(rr) ? null : {
                  over: "gameplay",
                  stick: (0, gr.h)().swapSticks ? "right" : "left"
                }
              },
              onFrame: mr => {
                var xr;
                const Vr = Ar();
                if (!Vr) return;
                if (null !== (0, pr.c)([...Qr, ...null !== (xr = Vr.keptOpenBy) && void 0 !== xr ? xr : []])) return void Vr.close();
                const Xr = Vr.openButton(),
                  nr = Er(mr.frame, (0, gr.h)().swapSticks),
                  Sr = fr(Vr) ? nr.move : nr.look;
                rr !== Vr ? (rr = Vr, Wr = !wr(mr, Xr) || Math.hypot(Sr.x, Sr.y) >= Zr.B, or = !1) : or && (or = !1, wr(mr, Xr) && (Wr = !1)), Vr.aim(Sr);
                const Br = (0, dr.h)("menuConfirm"),
                  Nr = (0, dr.h)("menuBack");
                return mr.wasPressed(Nr) ? (Rr.b.consumeButton(Nr), void Vr.close()) : mr.wasPressed(Br) || mr.wasPressed(Xr) ? (Rr.b.consumeButton(Br), Rr.b.consumeButton(Xr), void Vr.commit(!1)) : void(Wr && wr(mr, Xr) && (Wr = !1, Vr.commit(!0)))
              },
              onDeactivate: () => {
                or = null !== rr && Ar() === rr, or || (rr = null, Wr = !1)
              }
            })
          })(),
          or = null;
        return () => {
          rr(), Wr(), null === or || void 0 === or || or()
        }
      }
  },
  41939: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr,
      e: () => Rr,
      g: () => dr
    });
    var mr = or(1398),
      xr = or(41910);
    const Vr = new TextDecoder,
      Zr = new TextEncoder;

    function dr(rr, Wr) {
      const or = rr.queries.entityName(Wr);
      if (or === xr.Tc) return;
      const Zr = rr.memoryData(rr.scratch(), 4 + or, 4, "entity_name's answer");
      if (!Zr) return;
      const dr = Zr.getUint32(0, !0),
        Rr = Vr.decode(new Uint8Array(Zr.buffer, Zr.byteOffset + 4, or));
      return (0, mr.d)(Rr, !1, dr === xr._d ? null : dr)
    }

    function Rr(rr, Wr, or) {
      const mr = Zr.encode(or);
      if (mr.length > xr.Ib) return !1;
      const Vr = rr.memoryView(Uint8Array, rr.scratch(), mr.length, "has_effect's name");
      return !!Vr && (Vr.set(mr), 1 === rr.queries.hasEffect(Wr, mr.length))
    }

    function gr(rr, Wr, or, mr) {
      const Zr = rr.queries.blockData(Wr, or, mr);
      if (Zr === xr.Tc) return;
      const dr = rr.memoryView(Uint8Array, rr.scratch(), Zr, "block_data's answer");
      return dr ? JSON.parse(Vr.decode(dr)) : void 0
    }
  },
  41999: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      f: () => Vr,
      i: () => xr
    });
    let mr = null;

    function xr(rr) {
      mr = rr
    }

    function Vr(rr) {
      mr === rr && (mr = null)
    }

    function Zr() {
      var rr;
      null === (rr = mr) || void 0 === rr || rr()
    }
  },
  41926: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Qr,
      C: () => wr,
      D: () => Kr,
      F: () => Lr,
      I: () => Ur,
      L: () => Cr,
      M: () => kr,
      O: () => Br,
      Q: () => Gr,
      R: () => Dr,
      V: () => zr,
      W: () => pr,
      _: () => lr,
      d: () => xr,
      e: () => cr,
      g: () => hr,
      h: () => Or,
      k: () => Er,
      n: () => Nr,
      q: () => fr,
      r: () => Fr,
      v: () => br,
      w: () => Ar,
      y: () => ar
    });
    var mr = or(3647);
    const xr = {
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

    function Vr(rr, Wr) {
      return !ArrayBuffer.isView(rr) || rr instanceof DataView ? Array.isArray(rr) ? rr.map((rr => Wr(rr))) : rr : Array.from(rr, (rr => Wr(rr)))
    }

    function Zr(rr) {
      if ("string" !== typeof rr) return rr;
      for (let Wr = 0; Wr < rr.length; Wr++) {
        const or = rr.charCodeAt(Wr);
        if (or >= 55296 && or <= 57343) return Rr.decode(dr.encode(rr))
      }
      return rr
    }
    const dr = new TextEncoder,
      Rr = new TextDecoder;

    function gr(rr) {
      return rr
    }
    let Xr;

    function nr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Zr(rr.policy), Zr(rr.eR)]
    }

    function Sr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Vr(rr.OW, gr), Vr(rr.tR, gr)]
    }

    function Er(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.LZ), Zr(Wr.lZ)];
      var Wr
    }

    function Br(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.id, Wr.En];
      var Wr
    }

    function Nr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.po, Zr(Wr.Ko), Wr.Qo, Zr(Wr.Co), Wr.Oo, Wr.ko, Wr.CX, Zr(Wr.AX), Zr(Wr.fX)];
      var Wr
    }

    function Ur(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.cX, gr), Wr.bX];
      var Wr
    }

    function zr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.PX, (rr => Zr(rr))), Zr(Wr.jX), Wr.rn];
      var Wr
    }

    function Dr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.Ug, gr), Zr(Wr.zg), Zr(Wr.Dg), Wr.pg];
      var Wr
    }

    function pr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.OV), Zr(Wr.kV)];
      var Wr
    }

    function Kr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.BX)];
      var Wr
    }

    function Lr(rr) {
      return Zr(rr)
    }

    function lr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.NX), Zr(Wr.UX), Zr(Wr.policy), Zr(Wr.eR), Vr(Wr.zX, (rr => Zr(rr)))];
      var Wr
    }

    function Qr(rr) {
      return nr(rr)
    }

    function Fr(rr) {
      return nr(rr)
    }

    function ar(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.aX)];
      var Wr
    }

    function Cr(rr) {
      return rr
    }

    function Ar(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.Bn), Zr(Wr.Nn)];
      var Wr
    }

    function fr(rr) {
      return Zr(rr)
    }

    function wr(rr) {
      return Sr(rr)
    }

    function Or(rr) {
      return Sr(rr)
    }

    function kr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.iX)];
      var Wr
    }

    function hr(rr) {
      return (Xr ??= (0, mr.i)().map((rr => rr.name)), Xr).map((Wr => {
        return "string" === typeof(or = rr[Wr]) ? Zr(or) : Vr(or, gr);
        var or
      }))
    }

    function cr(rr) {
      return Zr(rr)
    }

    function br(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.QX), Zr(Wr.FX)];
      var Wr
    }

    function Gr(rr) {
      return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.DX, Wr.pX, Wr.KX];
      var Wr
    }
  },
  40756: (rr, Wr, or) => {
    function mr(rr) {
      return rr.includes("Leaf Bed")
    }

    function xr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !mr(rr)
    }

    function Vr(rr) {
      return rr.includes(" Strongbed")
    }

    function Zr(rr) {
      return mr(rr) || xr(rr) || Vr(rr)
    }
    or.d(Wr, {
      e: () => Zr,
      h: () => mr,
      l: () => Vr,
      n: () => xr
    })
  },
  40753: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(40756),
      xr = or(11845);
    const Vr = [],
      Zr = [],
      dr = [],
      Rr = [];
    for (const Xr of Object.keys(xr.k))(0, mr.h)(Xr) ? Vr.push(Xr) : (0, mr.n)(Xr) && Zr.push(Xr), (0, mr.l)(Xr) && dr.push(Xr), (Xr.includes(" Bed Head") || Xr.includes(" Strongbed Head")) && Rr.push(Xr);
    const gr = {
      leafBeds: Vr,
      woolBeds: Zr,
      strongBeds: dr,
      beds: [...Vr, ...Zr, ...dr],
      bedHeads: Rr,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41991: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      f: () => dr
    });
    var mr = or(423),
      xr = or(11931);
    const Vr = new Set(xr.m),
      Zr = new Map;

    function dr(rr, Wr) {
      let or = Zr.get(Wr);
      void 0 === or && (or = new Map, Zr.set(Wr, or));
      let xr = or.get(rr);
      return void 0 === xr && (xr = `${rr}${(0,mr.x)(Wr)}`, or.set(rr, xr)), xr
    }
  },
  8664: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      e: () => xr,
      i: () => Rr,
      j: () => Vr,
      m: () => gr,
      q: () => mr,
      r: () => dr
    });
    let mr = function(rr) {
        return rr[rr.DEFAULT = 0] = "DEFAULT", rr[rr.BOAT = 1] = "BOAT", rr[rr.GLIDER = 2] = "GLIDER", rr[rr.BALLOON = 3] = "BALLOON", rr[rr.SLEEPING = 4] = "SLEEPING", rr[rr.RIDING_MOB = 5] = "RIDING_MOB", rr[rr.CAR = 6] = "CAR", rr[rr.HOVERCRAFT = 7] = "HOVERCRAFT", rr
      }({}),
      xr = function(rr) {
        return rr[rr.WOOD = 0] = "WOOD", rr[rr.OBSIDIAN = 1] = "OBSIDIAN", rr[rr.SPEED = 2] = "SPEED", rr
      }({}),
      Vr = function(rr) {
        return rr[rr.WOOD = 0] = "WOOD", rr[rr.IRON = 1] = "IRON", rr[rr.GOLD = 2] = "GOLD", rr[rr.DIAMOND = 3] = "DIAMOND", rr
      }({}),
      Zr = function(rr) {
        return rr[rr.YELLOW = 0] = "YELLOW", rr[rr.WHITE = 1] = "WHITE", rr[rr.RED = 2] = "RED", rr[rr.PURPLE = 3] = "PURPLE", rr[rr.PINK = 4] = "PINK", rr[rr.ORANGE = 5] = "ORANGE", rr[rr.MAGENTA = 6] = "MAGENTA", rr[rr.LIME = 7] = "LIME", rr[rr.LIGHT_GRAY = 8] = "LIGHT_GRAY", rr[rr.LIGHT_BLUE = 9] = "LIGHT_BLUE", rr[rr.GREEN = 10] = "GREEN", rr[rr.GRAY = 11] = "GRAY", rr[rr.CYAN = 12] = "CYAN", rr[rr.BROWN = 13] = "BROWN", rr[rr.BLUE = 14] = "BLUE", rr[rr.BLACK = 15] = "BLACK", rr
      }({}),
      dr = function(rr) {
        return rr[rr.ROTATION_1 = 0] = "ROTATION_1", rr[rr.ROTATION_2 = 1] = "ROTATION_2", rr[rr.ROTATION_3 = 2] = "ROTATION_3", rr[rr.ROTATION_4 = 3] = "ROTATION_4", rr
      }({}),
      Rr = function(rr) {
        return rr[rr.KART = 0] = "KART", rr[rr.OFF_ROADER = 1] = "OFF_ROADER", rr[rr.CAR = 2] = "CAR", rr[rr.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", rr[rr.ARMORED_CAR = 4] = "ARMORED_CAR", rr[rr.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", rr[rr.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", rr[rr.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", rr
      }({});
    mr.DEFAULT, mr.BOAT, xr.SPEED, mr.GLIDER, Vr.DIAMOND, mr.BALLOON, Zr.BLACK, mr.SLEEPING, dr.ROTATION_4, mr.RIDING_MOB, mr.CAR, Rr.MOONSTONE_MINING_DRILL, mr.HOVERCRAFT;
    let gr = function(rr) {
      return rr[rr.NORMAL = 0] = "NORMAL", rr[rr.GLIDING = 1] = "GLIDING", rr[rr.FLOATING = 2] = "FLOATING", rr
    }({})
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);