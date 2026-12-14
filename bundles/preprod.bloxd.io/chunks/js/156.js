export const id = 156;
export const ids = [156];
export const modules = {
  41736: (pp, op, gp) => {
    gp.d(op, {
      c: () => vp,
      f: () => Vp
    });
    var Zp = gp(3991),
      Tp = gp(1946),
      zp = gp(64),
      Op = gp(9068),
      Dp = gp(3953),
      ap = gp(1662),
      Bp = gp(2611),
      Ip = gp(2552),
      lp = gp(1954),
      bp = gp(1521),
      jp = gp(41740),
      qp = gp(1396),
      Cp = gp.n(qp),
      ip = gp(1803),
      Up = gp(1875),
      rp = gp(1631),
      dp = gp(1620);
    const Vp = "SleepingOverlay";

    function vp() {
      const {
        t: pp
      } = (0, bp.D)(), [op, gp] = (0, zp.useState)(!1), [qp, vp] = (0, zp.useState)(null), [Rp, Fp] = (0, zp.useState)(1), [Ap, yp] = (0, zp.useState)(!1), [sp, Jp] = (0, zp.useState)(!1), Lp = (0, zp.useRef)(0), kp = (0, zp.useRef)(!1), Mp = (0, zp.useRef)(!1), np = (0, zp.useRef)(), Xp = (0, zp.useRef)(null);

      function mp() {
        const pp = null !== qp && void 0 !== qp ? qp : "Rested Speed";
        Bp.gameBridge.send("wakeUp", sp ? pp : null), Xp.current = null, gp(!1), vp(null), Fp(1), yp(!1), Jp(!1)
      }

      function Wp() {
        return !Ap && (mp(), !0)
      }
      return (0, Tp.f)("PlayerPhysicsTypeUpdate", (pp => {
        pp !== Xp.current && (Xp.current = pp, pp === Op.l.SLEEPING ? (Mp.current || (Lp.current = Bp.gameBridge.lookup("cameraZoom", null), Mp.current = !0), kp.current = !0, Bp.gameBridge.send("setCameraZoom", 3), gp(!0), Fp(function() {
          for (const pp of Bp.gameBridge.lookup("blocksStandingOn", null)) {
            if (jp.e.leafBeds.includes(pp)) return console.log(`Found leaf bed: ${pp}`), 1;
            if (jp.e.woolBeds.includes(pp)) return console.log(`Found woold bed: ${pp}`), 2;
            if (jp.e.strongBeds.includes(pp)) return console.log(`Found strong bed ${pp}`), 3
          }
          return 1
        }())) : (Mp.current = !1, gp(!1), vp(null), Fp(1)))
      })), (0, zp.useEffect)((() => () => {
        (0, ap.x)(Vp)
      }), []), (0, zp.useEffect)((() => {
        op ? (0, ap.A)(Vp) : ((0, ap.x)(Vp), kp.current && (Bp.gameBridge.send("setCameraZoom", Lp.current), kp.current = !1))
      }), [op]), (0, rp.p)("overlay", np, Wp, op), (0, dp.jsx)(Zp.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: op,
        timeout: 300,
        nodeRef: np,
        unmountOnExit: !0,
        children: (0, dp.jsx)("div", {
          ref: np,
          onClick: pp => {
            Wp() && pp.stopPropagation()
          },
          children: (0, dp.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, dp.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Dp.j.map((op => (0, dp.jsxs)(Sp, {
                restedEffect: op,
                OD: qp,
                setChosenRestedEffect: vp,
                children: [(0, dp.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, dp.jsx)(Ip.d, {
                    text: [{
                      icon: op
                    }]
                  }), Dp.g[op].shortName]
                }), (0, dp.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: pp(Dp.g[op].description, {
                    time: Dp.g[op].effectLevelDurations[Rp] / 6e4
                  })
                })]
              }, op)))
            }), (0, dp.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, dp.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, dp.jsxs)(lp.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: pp => {
                  sp ? mp() : (yp(!0), (0, ip.ib)((() => {
                    yp(!1), Jp(!0)
                  }), !0)), pp.stopPropagation()
                },
                loading: Ap,
                children: [!sp && (0, dp.jsxs)(dp.Fragment, {
                  children: [(0, dp.jsx)(Up.e, {
                    name: "film"
                  }), " ", pp("classicGame:watchAdToGetRestedPerk")]
                }), sp && pp("classicGame:wakeUp")]
              }), (0, dp.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, dp.jsx)("div", {
                  className: Cp()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Rp
                  }),
                  children: (0, dp.jsx)(Ip.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, dp.jsx)("div", {
                  className: Cp()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Rp
                  }),
                  children: (0, dp.jsx)(Ip.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, dp.jsx)("div", {
                  className: Cp()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Rp
                  }),
                  children: (0, dp.jsx)(Ip.d, {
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
    const Sp = (0, zp.memo)((function(pp) {
      let {
        children: op,
        restedEffect: gp,
        OD: Zp,
        setChosenRestedEffect: Tp
      } = pp;
      return gp === Zp ? (0, dp.jsx)(lp.m, {
        onClick: pp => {
          pp.stopPropagation()
        },
        children: op
      }) : (0, dp.jsx)(lp.f, {
        onClick: pp => {
          Tp(gp), pp.stopPropagation()
        },
        children: op
      })
    }))
  },
  42874: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      startWasmPadGameplay: () => to
    });
    var Zp = gp(11823);
    var Tp = gp(20),
      zp = gp(11729),
      Op = gp(11741),
      Dp = gp(11100),
      ap = gp(11131),
      Bp = gp(11111),
      Ip = gp(11076);
    class lp {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(pp, op, gp) {
        const Zp = (0, Ip.i)(pp, op.lookDeadzone);
        if (Math.hypot(Zp.x, Zp.y) < .9 || Math.abs(Zp.x) < Math.abs(Zp.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = gp);
        const Tp = (zp = op.lookSensitivityX, Math.min(1, 100 / zp));
        var zp;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (gp - this.fullTiltSinceMs - 250 * Tp) / (200 * Tp)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const bp = (pp, op, gp, Zp, Tp) => {
        let zp = 1;
        return "boost" === gp.lookCurve ? zp = pp.update(op, gp, Tp) : pp.reset(),
          function(pp, op) {
            let {
              yawBoost: gp = 1,
              aiming: Zp = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Tp = (0, Ip.h)((0, Ip.i)(pp, op.lookDeadzone), op.lookCurve),
              zp = 220 * Math.PI / 180,
              Op = Zp ? op.aimLookSensitivity / 100 : 1,
              Dp = op.lookSensitivityX / 100 * Op,
              ap = op.lookSensitivityY / 100 * Op;
            return {
              yawRadPerSec: Tp.x * zp * Dp * gp * (op.invertLookX ? -1 : 1),
              pitchRadPerSec: Tp.y * zp * .7 * ap * (op.invertLookY ? -1 : 1)
            }
          }(op, gp, {
            yawBoost: zp,
            aiming: Zp
          })
      },
      jp = (pp, op) => op ? {
        move: pp.rightStick,
        look: pp.leftStick
      } : {
        move: pp.leftStick,
        look: pp.rightStick
      };
    var qp = gp(1662),
      Cp = gp(6370),
      ip = gp(41736),
      Up = gp(2318),
      rp = gp(1514),
      dp = gp(11149),
      Vp = gp(11649),
      vp = gp(11755);
    const Sp = {
        emoteWheel: zp.f,
        quickChatWheel: Vp.e,
        actionWheel: vp.q
      },
      Rp = Object.keys(Sp),
      Fp = "dead",
      Ap = pp => (0, qp.w)().includes(pp),
      yp = [{
        isOpen: zp.h,
        openButton: () => (0, Dp.i)("emoteWheel"),
        aim: pp => {
          Tp.e.Zl("emoteWheelPadAim", pp)
        },
        commit: pp => {
          Tp.e.Zl("requestEmoteWheelPadCommit", pp)
        },
        close: () => {
          Tp.e.Zl("requestEmoteWheelClose")
        }
      }, {
        isOpen: Vp.e,
        openButton: () => (0, Dp.i)("chat"),
        aim: pp => {
          Tp.e.Zl(Vp.f, pp)
        },
        commit: pp => {
          Tp.e.Zl(Vp.i, pp)
        },
        close: () => {
          Tp.e.Zl(Vp.h)
        },
        keptOpenBy: [Fp]
      }, {
        isOpen: vp.q,
        openButton: () => (0, Dp.i)("actionButton"),
        aim: pp => {
          Tp.e.Zl(vp.c, pp)
        },
        commit: pp => {
          Tp.e.Zl(vp.h, pp)
        },
        close: () => {
          Tp.e.Zl(vp.d)
        }
      }],
      sp = () => {
        var pp;
        return null !== (pp = yp.find((pp => pp.isOpen()))) && void 0 !== pp ? pp : null
      },
      Jp = pp => (0, Dp.L)(pp.openButton()),
      Lp = (pp, op) => !(0, Ip.G)(pp.frame.values, op);
    var kp = gp(18),
      Mp = gp(2147),
      np = gp(6381),
      Xp = gp(11625),
      mp = gp(11140),
      Wp = gp(1894),
      cp = gp(2282),
      Gp = gp(11580),
      wp = gp(11751),
      Pp = gp(2611),
      Hp = gp(11691),
      Yp = gp(11683),
      xp = gp(11642);
    class Qp {
      constructor() {
        this.lostAtMs = null
      }
      update(pp, op) {
        return pp ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= op, op - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Ep {
      constructor(pp, op) {
        this.press = pp, this.release = op, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(pp, op, gp, Zp) {
        if (pp && null === this.downAtMs) return this.downAtMs = gp, this.latched = Zp, void(this.token = this.press(Zp));
        null !== this.downAtMs && (this.latched ? pp && this.end() : !op && gp - this.downAtMs >= 40 && this.end())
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
        const pp = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(pp)
      }
    }
    const hp = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      tp = pp => {
        let op = null;
        const gp = new xp.c,
          Zp = () => {
            op && (((pp, op, gp) => {
              switch (gp.kind) {
                case "reload":
                  return void op.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void op.specialActionUp(gp.action);
                case "customButton":
                  return void Pp.gameBridge.send("pressCustomButton", {
                    id: gp.id,
                    down: !1
                  });
                case "touchButton":
                  pp.pressTouchButton(!1)
              }
            })(pp, op.bodies, op.action), op = null)
          },
          zp = (gp, Tp, zp, Op) => {
            Zp(), op = {
              action: Tp,
              bodies: gp,
              heldBy: zp,
              atMs: Op
            }, ((pp, op, gp) => {
              switch (gp.kind) {
                case "reload":
                  return op.reloadGun(), void op.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void op.specialActionDown(gp.action);
                case "customButton":
                  return void Pp.gameBridge.send("pressCustomButton", {
                    id: gp.id,
                    down: !0
                  });
                case "touchButton":
                  pp.pressTouchButton(!0)
              }
            })(pp, gp, Tp)
          };
        return {
          update: (Op, Bp, lp, bp) => {
            var jp;
            const qp = (0, Hp.i)(pp.contextActionInputs()),
              Cp = null !== (jp = qp[0]) && void 0 !== jp ? jp : hp;
            (0, Yp.d)((0, Hp.d)(Cp) ? Cp : null);
            const ip = (0, Hp.b)(qp);
            (0, Yp.f)(ip);
            const Up = (0, Dp.i)("actionButton");
            if (ip) {
              const pp = gp.update(Bp.wasPressed(Up), Bp.isHeld(Up), lp, bp);
              "tap" === pp ? zp(Op, Cp, [Up], lp) : "hold" === pp && (ap.b.consumeButton(Up), Tp.e.Zl(vp.k, qp))
            } else gp.release(), Bp.wasPressed(Up) && zp(Op, Cp, [Up], lp);
            op && lp - op.atMs >= 40 && !op.heldBy.some((pp => (0, Ip.G)(Bp.frame.values, pp))) && Zp()
          },
          pressPicked: (pp, op) => {
            zp(pp, op, [(0, Dp.i)("menuConfirm"), (0, Dp.i)("actionButton")], performance.now())
          },
          release: () => {
            gp.release(), Zp(), (0, Yp.d)(null), (0, Yp.f)(!1)
          }
        }
      };
    var ep = gp(11067);
    var fp = gp(11701),
      Kp = gp(432),
      Np = gp(4273),
      po = gp(11123),
      oo = gp(11819);
    class go {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(pp, op) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = op, this.graceEndsMs = op + 500);
        const gp = op < this.graceEndsMs;
        return gp && (pp.sneakPressed || pp.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, op + 300))), pp.sneakHeld ? gp && pp.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: pp.sneakHeld && !this.ignoringHeld,
          sneakPressed: pp.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: pp.sneakTogglePressed && !gp
        }
      }
    }
    var Zo = gp(11810),
      To = gp(11703),
      zo = gp(11707),
      Oo = gp(11710);
    class Do {
      constructor(pp) {
        this.bodies = pp, this.gesture = new xp.c, this.zoomBodies = null
      }
      update(pp, op, gp, Zp, Tp) {
        if (!Tp) return this.release(), pp.wasPressed(op);
        if (null !== this.zoomBodies) return pp.isHeld(op) || this.endZoom(), !1;
        const zp = this.gesture.update(pp.wasPressed(op), pp.isHeld(op), gp, Zp);
        return "hold" === zp && pp.isHeld(op) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === zp
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var pp;
        null === (pp = this.zoomBodies) || void 0 === pp || pp.zoom(!1), this.zoomBodies = null
      }
    }
    var ao = gp(11585),
      Bo = gp(11657);
    const Io = () => ao.c[(0, Bp.j)().tapHoldTime].wheelMs,
      bo = () => ((0, Xp.d)(), (0, Bo.e)("controllerMenuKey")),
      jo = (pp, op, gp) => new Ep((gp => {
        const Zp = pp.bodies();
        return {
          bodies: Zp,
          press: op(Zp, gp)
        }
      }), (pp => {
        let {
          bodies: op,
          press: Zp
        } = pp;
        gp(op, Zp)
      })),
      qo = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      Co = pp => {
        const op = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let gp = qo;
        const zp = new go,
          Op = Tp.e.subscribe("appManagerUpdated|activeInputDevice", (op => {
            pp.deviceChanged(op)
          }));
        let lp = null,
          bp = 0;
        const qp = () => {
          lp = null, (0, To.f)(null)
        };
        let yp = !1;
        const sp = new Qp,
          Jp = pp.look,
          Lp = new xp.c,
          Xp = new xp.c,
          Pp = tp(pp),
          Hp = Tp.e.subscribe(vp.o, (op => {
            Pp.pressPicked(pp.bodies(), op)
          })),
          Yp = jo(pp, ((pp, op) => pp.primaryFireDown(!op)), ((pp, op) => {
            pp.primaryFireUp(op)
          })),
          Ep = jo(pp, (pp => pp.altFireDown()), ((pp, op) => {
            pp.altFireUp(op)
          }));
        let hp = !1,
          Bo = -1 / 0,
          Co = !1,
          io = !1;
        const Uo = (0, Gp.b)(Ip.Z),
          ro = (0, Gp.b)(Ip.Z),
          Vo = new xp.c;
        let vo = !1;
        const So = new Do((() => pp.bodies())),
          Ro = () => {
            Uo.reset(), ro.reset(), Vo.release(), So.release(), (0, Oo.e)(!1), Jp.release(), Yp.cancel(), (0, zo.g)(!1), Ep.cancel(), Pp.release(), Lp.release(), Xp.release(), qp()
          },
          Fo = function() {
            let Zp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Ro(), Co = !1, Zp || (hp = !1, gp = qo, Object.assign(op, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), pp.stopMoving())
          };
        let Ao = !1;
        const yo = function(Zp, Op, ap) {
            let lp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Wp.g)()) return void(Ao || (Ao = !0, hp = !1, pp.stopMoving()));
            Ao = !1;
            const bp = (0, Bp.j)(),
              jp = ((pp, op) => {
                const gp = (0, Ip.i)(pp, op),
                  Zp = Math.min(1, Math.hypot(gp.x, gp.y));
                return {
                  magnitude: Zp,
                  speed: Math.min(1, Zp / .8),
                  headingOffset: 0 === Zp ? 0 : Math.atan2(gp.x, -gp.y),
                  x: gp.x,
                  y: gp.y
                }
              })(Op, bp.moveDeadzone),
              qp = (0, Dp.i)("sprint");
            gp = ((pp, op) => {
              let {
                sprintPressed: gp,
                magnitude: Zp,
                autoSprint: Tp,
                nowMs: zp
              } = op;
              const Op = gp ? zp : pp.latchedAtMs,
                Dp = (pp => {
                  let {
                    running: op,
                    magnitude: gp,
                    sprintPressed: Zp,
                    autoSprint: Tp
                  } = pp;
                  return !(gp < .5) && (!!Zp || !!(Tp && gp >= .9) || op)
                })({
                  running: pp.running,
                  magnitude: Zp,
                  sprintPressed: zp - Op <= 1e3,
                  autoSprint: Tp
                });
              return {
                running: Dp,
                latchedAtMs: Dp ? -1 / 0 : Op
              }
            })(gp, {
              sprintPressed: Zp.wasPressed(qp),
              magnitude: jp.magnitude,
              autoSprint: bp.autoSprint,
              nowMs: ap
            }), op.running = gp.running, op.sprintHeld = Zp.isHeld(qp), op.x = jp.x, op.y = jp.y, op.magnitude = jp.speed, op.headingOffset = jp.headingOffset, jp.magnitude > 0 && (!hp || ap - Bo >= 1e3) && (Bo = ap, Tp.e.Zl("stickMoved")), hp = jp.magnitude > 0;
            const Cp = (0, Dp.i)("jump");
            if (op.jumpHeld = Zp.isHeld(Cp), op.jumpPressed = Zp.wasPressed(Cp), op.jumpPressed && pp.bodies().jumpDown(), lp) return void pp.move(op, null);
            const ip = (0, Dp.i)("sneak"),
              Up = zp.filter({
                sneakHeld: Zp.isHeld(ip),
                sneakPressed: Zp.wasPressed(ip),
                sneakTogglePressed: So.update(Zp, (0, Dp.i)("sneakToggle"), ap, Io(), pp.zoomAllowed())
              }, ap);
            pp.move(op, {
              ...Up,
              mode: bp.sneakMode
            })
          },
          so = (pp, op) => {
            const gp = (0, Dp.i)("chat");
            if ("off" === (0, Bp.j)().quickChat) return void(pp.wasPressed(gp) && (ap.b.consumeButton(gp), Tp.e.Zl(fp.d)));
            const Zp = Lp.update(pp.wasPressed(gp), pp.isHeld(gp), op, Io());
            "tap" === Zp || "hold" === Zp && null === (0, cp.c)() ? Tp.e.Zl(fp.d) : "hold" === Zp && (ap.b.consumeButton(gp), Tp.e.Zl(Vp.l))
          },
          Jo = (op, gp) => {
            ((pp, op) => {
              const gp = (0, wp.d)(),
                Zp = (0, Dp.i)("emoteWheel");
              if ("wheel" === (0, Bp.j)().emoteButton) return pp.wasPressed(Zp) && (ap.b.consumeButton(Zp), Tp.e.Zl("requestEmoteWheelPadOpen", !0)), (0, wp.d)() !== gp;
              const zp = Xp.update(pp.wasPressed(Zp), pp.isHeld(Zp), op, Io());
              return "tap" === zp ? Tp.e.Zl("requestEmoteRepeatLast") : "hold" === zp && (ap.b.consumeButton(Zp), Tp.e.Zl("requestEmoteWheelPadOpen", !1)), (0, wp.d)() !== gp
            })(op, gp) || so(op, gp), op.wasPressed((0, Dp.i)("inventory")) && (ap.b.consumeButton((0, Dp.i)("inventory")), (0, Mp.M)(bo(), "inventory", pp.hasFullInventory())), op.wasPressed((0, Dp.i)("pause")) && (ap.b.consumeButton((0, Dp.i)("pause")), (0, np.h)(bo())), op.wasPressed((0, Dp.i)("leaderboard")) && !(0, Cp.h)() && (ap.b.consumeButton((0, Dp.i)("leaderboard")), ((pp, op) => {
              if ("shop" === (0, po.b)()) return Tp.e.Zl(oo.i), void(0, Mp.Q)(pp, Kp.t.SHOP, !0);
              (0, Mp.U)(pp, op, (0, Np.w)())
            })(bo(), pp.hasLobbyTab()))
          },
          Lo = (op, gp) => {
            const Zp = pp.bodies();
            ((op, gp) => {
              const Zp = (0, Dp.i)("attack"),
                Tp = op.wasPressed(Zp);
              Tp && !Yp.isLatched() && (yp = pp.targetsBlock()), Yp.update(Tp, op.isHeld(Zp), gp, "toggle" === (0, Bp.j)().attackMode), Yp.isLatched() && yp ? sp.update(pp.targetsBlock(), gp) && Yp.unlatch() : sp.reset(), (0, zo.g)(Yp.isLatched())
            })(op, gp), Ep.update(op.wasPressed((0, Dp.i)("use")), op.isHeld((0, Dp.i)("use")), gp, !1), Uo.update(op.isHeld((0, Dp.i)("hotbarPrevious")), gp) && pp.scrollHotbar(-1), ro.update(op.isHeld((0, Dp.i)("hotbarNext")), gp) && pp.scrollHotbar(1), ((op, gp, Zp) => {
              const Tp = (0, Dp.i)("perspective"),
                zp = (0, Dp.i)("pickBlock"),
                Op = pp.pickBlockAllowed();
              (0, Oo.e)(Op && !vo && pp.targetsBlock());
              const ap = () => {
                gp.pickBlock() && (vo = !0, (0, Oo.e)(!1))
              };
              if (!Op || zp !== Tp) return Vo.release(), op.wasPressed(Tp) && gp.swapCameraZoom(), void(Op && op.wasPressed(zp) && ap());
              const Bp = Vo.update(op.wasPressed(zp), op.isHeld(zp), Zp, Io());
              "tap" === Bp ? ap() : "hold" === Bp && gp.swapCameraZoom()
            })(op, Zp, gp), ((op, gp, Zp) => {
              const Tp = (0, Dp.i)("drop");
              if (op.wasPressed(Tp)) {
                gp.dropItem(!1);
                const pp = (0, Bp.j)();
                "off" !== pp.buttonRepeat && (lp = Zp, bp = ao.c[pp.tapHoldTime].dropStackMs, (0, To.f)(bp))
              }
              null !== lp && (!op.isHeld(Tp) || pp.selectedSlotEmpty() ? qp() : Zp - lp >= bp && (qp(), gp.dropItem(!0)))
            })(op, Zp, gp), Pp.update(Zp, op, gp, Io()), Jo(op, gp)
          },
          ko = ap.b.register({
            name: "gameplay",
            isActive: () => {
              const op = hp && "keyboardMouse" === kp.b.get("activeInputDevice") && !(0, mp.G)(),
                gp = (0, mp.i)() ? [Fp] : [];
              return ((0, mp.i)() || op) && (0, dp.h)(gp) && pp.hasPlayer()
            },
            onFrame: pp => {
              const op = performance.now(),
                gp = (0, Bp.j)(),
                Tp = ((pp, op) => op ? {
                  ...pp,
                  isHeld: gp => gp !== op && pp.isHeld(gp),
                  wasPressed: gp => gp !== op && pp.wasPressed(gp),
                  wasReleased: gp => gp !== op && pp.wasReleased(gp),
                  value: gp => gp === op ? 0 : pp.value(gp)
                } : pp)(pp, ((pp, op, gp) => gp && pp.gyroAiming && "button" === pp.gyroActivation && pp.gyroButton !== op ? pp.gyroButton : null)(gp, (0, Dp.i)("pause"), (0, Zp.d)().isSupported())),
                Op = jp(Tp, gp.swapSticks);
              return (0, mp.i)() ? (Co = !1, (0, dp.h)() ? (io = !1, Jp.update(Op.look, gp, Tp.isHeld((0, Dp.i)("use"))), yo(Tp, Op.move, op), void Lo(Tp, op)) : (io || (io = !0, zp.lostToPadScreen(), Fo()), void so(Tp, op))) : (Co || (Ro(), Co = !0), void yo(Tp, Op.move, op))
            },
            onDeactivate: pp => {
              (0, mp.i)() && zp.lostToPadScreen(), Fo(pp)
            },
            onPeekFrame: op => {
              (0, mp.i)() && (0, dp.h)(Rp) && pp.hasPlayer() ? yo(op, jp(op, (0, Bp.j)().swapSticks).move, performance.now(), !0) : Fo()
            }
          }),
          Mo = (pp => {
            const op = [(0, dp.n)(Fp, (() => pp.hasPlayer() && pp.isPlayerDead())), (0, dp.n)("sleeping", (() => Ap(ip.f))), (0, dp.n)("turnstile", (() => Ap(rp.k))), (0, dp.n)("videoAd", Up.f), (0, dp.n)("replay", (() => (0, Cp.h)() || pp.isReplayMode())), (0, dp.n)("freeCamera", (() => pp.isFreeCameraOn())), ...Object.entries(Sp).map((pp => {
              let [op, gp] = pp;
              return (0, dp.n)(op, gp)
            }))];
            return () => {
              for (const pp of op) pp()
            }
          })(pp),
          no = (() => {
            const pp = Tp.e.subscribe(ep.b, (pp => {
              !pp && (0, mp.i)() && "inGame" === kp.b.get("gameState") && Tp.e.Zl("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Tp.e.unsubscribe(pp)
            }
          })();
        return () => {
          Fo(), pp.uninstall(), (0, Zo.d)(!1), (0, Oo.e)(!1), Tp.e.unsubscribe(Op), Tp.e.unsubscribe(Hp), ko(), Mo(), no(), Jp.uninstall()
        }
      };
    var io = gp(2637),
      Uo = gp(42882),
      ro = gp(7419),
      Vo = gp(7407),
      vo = gp(42887),
      So = gp(40925),
      Ro = gp(7435),
      Fo = gp(42972),
      Ao = gp(4220),
      yo = gp(11634);
    const so = pp => {
        const op = Ro.c.indexOf(pp);
        if (op < 0) throw new Error(`No core action "${pp}"`);
        return op
      },
      Jo = so("primary-fire"),
      Lo = so("alt-fire"),
      ko = so("mid-fire"),
      Mo = so("jump"),
      no = so("ReloadGun"),
      Xo = so("SwapCameraZoom"),
      mo = so("Zoom"),
      Wo = so("TouchAction1"),
      co = {
        SpecialAction1: so("SpecialAction1"),
        SpecialAction2: so("SpecialAction2")
      },
      Go = (pp, op) => {
        (0, Ao.r)(ro.M.PadAction, pp, 0, 0, (0, Ao.n)(op, performance.now()))
      },
      wo = pp => {
        Go(pp, Uo.ld.Down)
      },
      Po = pp => {
        Go(pp, 0)
      },
      Ho = pp => {
        wo(pp), Po(pp)
      },
      uo = () => {
        const pp = (0, So.h)();
        return null !== pp && void 0 !== pp && pp.isCoreRunning ? pp : null
      },
      Yo = pp => Uo.u.playerFlags(pp.api.apiView, 0),
      xo = pp => null !== pp && Uo.u.targetBlockId(pp.api.apiView, 0) !== Uo.Tc,
      Qo = () => {
        const pp = (0, Zp.d)(),
          op = new lp;
        let gp = !1;
        const Tp = (pp, op) => {
            (0, Ao.r)(ro.M.PadLook, Uo.rd.Rate, pp, op, 0)
          },
          zp = () => {
            gp = !1, op.reset(), Tp(0, 0)
          };
        return {
          update: (Zp, zp, Op) => {
            gp || (pp.discardPending(), gp = !0);
            const Dp = bp(op, Zp, zp, Op, performance.now());
            Tp(Dp.yawRadPerSec, Dp.pitchRadPerSec);
            const ap = pp.drainLookDelta();
            0 === ap.qm && 0 === ap.Um || (0, Ao.r)(ro.M.PadLook, Uo.rd.Gyro, ap.qm, ap.Um, 0)
          },
          release: zp,
          uninstall: zp
        }
      },
      Eo = () => {
        const pp = uo();
        return null !== pp && 0 !== (Yo(pp) & Uo.td.PadSneakToggled)
      },
      ho = () => {
        const pp = (pp => {
          const op = pp => function() {
            return (0, Fo.d)(), pp(...arguments)
          };
          return {
            primaryFireDown: op((pp => (Go(Jo, Uo.ld.Down | (pp ? Uo.ld.Repeat : 0)), 0))),
            primaryFireUp: op((() => {
              Po(Jo)
            })),
            altFireDown: op((() => (wo(Lo), 0))),
            altFireUp: op((() => {
              Po(Lo)
            })),
            jumpDown: op((() => {
              Ho(Mo)
            })),
            specialActionDown: op((pp => {
              wo(co[pp])
            })),
            specialActionUp: op((pp => {
              Po(co[pp])
            })),
            reloadGun: op((() => {
              Ho(no)
            })),
            dropItem: op((pp => {
              Go(Uo.pd.Drop, Uo.ld.Down | (pp ? Uo.ld.Stack : 0))
            })),
            swapCameraZoom: op((() => {
              Ho(Xo)
            })),
            zoom: op((pp => {
              pp ? wo(mo) : Po(mo)
            })),
            pickBlock: op((() => (Ho(ko), xo(pp()))))
          }
        })(uo);
        let op = !1,
          gp = null;
        const Zp = () => {
          var pp;
          null === (pp = gp) || void 0 === pp || pp(), gp = null
        };
        return {
          bodies: () => pp,
          look: Qo(),
          move: (pp, gp) => {
            var Tp;
            Zp();
            const {
              bits: zp,
              flips: Op
            } = (pp => {
              if (null === pp) return {
                bits: Uo.qd.Peek,
                flips: 0
              };
              const op = pp.sneakHeld ? Uo.qd.SneakHeld : 0;
              return "hold" === pp.mode ? {
                bits: op | Uo.qd.SneakHoldMode,
                flips: pp.sneakTogglePressed ? 1 : 0
              } : {
                bits: op,
                flips: pp.sneakPressed || pp.sneakTogglePressed ? 1 : 0
              }
            })(gp);
            null !== (Tp = uo()) && void 0 !== Tp && Tp.padMove(pp.x, pp.y, pp.magnitude, pp.headingOffset, (pp => Uo.qd.Active | (pp.jumpHeld ? Uo.qd.JumpHeld : 0) | (pp.jumpPressed ? Uo.qd.JumpPressed : 0) | (pp.running ? Uo.qd.Running : 0) | (pp.sprintHeld ? Uo.qd.SprintHeld : 0))(pp) | zp, Op) && (op = !0), (0, Zo.d)(Eo())
          },
          stopMoving: () => {
            var pp;
            op && (op = !(null !== (pp = uo()) && void 0 !== pp && pp.padMove(0, 0, 0, 0, 0, 0)), Zp(), gp = (0, Vo.z)((() => {
              Zp(), (0, Zo.d)(Eo())
            })))
          },
          uninstall: Zp,
          deviceChanged: pp => {
            var gp;
            "touch" === pp ? ((0, Zo.d)(!1), null !== (gp = uo()) && void 0 !== gp && gp.padMove(0, 0, 0, 0, Uo.qd.EndToggle, 0) && (op = !1)) : "gamepad" === pp && (0, Zo.d)(Eo())
          },
          hasPlayer: () => null !== uo(),
          isPlayerDead: () => {
            var pp;
            return !1 === (null === (pp = uo()) || void 0 === pp ? void 0 : pp.localPlayerAlive())
          },
          isReplayMode: () => {
            const pp = uo();
            return null !== pp && 0 !== (Yo(pp) & Uo.td.Replay)
          },
          isFreeCameraOn: () => {
            const pp = uo();
            return null !== pp && 0 !== (Yo(pp) & Uo.td.FreeCam)
          },
          targetsBlock: () => xo(uo()),
          selectedSlotEmpty: () => {
            var pp;
            return !(null !== (pp = uo()) && void 0 !== pp && pp.items.held())
          },
          pickBlockAllowed: () => !!io.d.get("creative") && !!io.d.get("canPickBlocks"),
          zoomAllowed: () => !!io.d.get("canUseZoomKey"),
          scrollHotbar: pp => {
            Go(Uo.pd.Hotbar, Uo.ld.Down | (pp > 0 ? Uo.ld.Next : 0))
          },
          hasFullInventory: vo.j,
          hasLobbyTab: () => (0, yo.d)({
            lobbyLeaderboardInfo: io.d.get("lobbyLeaderboardInfo"),
            lobbyManage: io.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var pp, op, gp, Zp;
            const Tp = uo();
            return {
              holdingGun: !1 !== (null === Tp || void 0 === Tp ? void 0 : Tp.localPlayerAlive()) && "Gun" === (null === Tp || void 0 === Tp || null === (pp = Tp.items.held()) || void 0 === pp || null === (op = pp.typeObj) || void 0 === op ? void 0 : op.type),
              customButtons: null !== (gp = io.d.get("customButtons")) && void 0 !== gp ? gp : null,
              touchscreenActionButton: null !== (Zp = io.d.get("touchscreenActionButton")) && void 0 !== Zp ? Zp : null
            }
          },
          pressTouchButton: pp => {
            pp ? wo(Wo) : Po(Wo)
          }
        }
      },
      to = () => {
        const pp = Co(ho()),
          op = (() => {
            let pp = null,
              op = !1,
              gp = !1;
            return ap.b.register({
              name: "wheel",
              isActive: () => null !== sp(),
              peek: () => {
                const pp = sp();
                return pp && Jp(pp) ? null : {
                  over: "gameplay",
                  stick: (0, Bp.j)().swapSticks ? "right" : "left"
                }
              },
              onFrame: Zp => {
                var Tp;
                const zp = sp();
                if (!zp) return;
                if (null !== (0, dp.e)([...Rp, ...null !== (Tp = zp.keptOpenBy) && void 0 !== Tp ? Tp : []])) return void zp.close();
                const Ip = zp.openButton(),
                  lp = jp(Zp.frame, (0, Bp.j)().swapSticks),
                  bp = Jp(zp) ? lp.move : lp.look;
                pp !== zp ? (pp = zp, op = !Lp(Zp, Ip) || Math.hypot(bp.x, bp.y) >= Op.A, gp = !1) : gp && (gp = !1, Lp(Zp, Ip) && (op = !1)), zp.aim(bp);
                const qp = (0, Dp.i)("menuConfirm"),
                  Cp = (0, Dp.i)("menuBack");
                return Zp.wasPressed(Cp) ? (ap.b.consumeButton(Cp), void zp.close()) : Zp.wasPressed(qp) || Zp.wasPressed(Ip) ? (ap.b.consumeButton(qp), ap.b.consumeButton(Ip), void zp.commit(!1)) : void(op && Lp(Zp, Ip) && (op = !1, zp.commit(!0)))
              },
              onDeactivate: () => {
                gp = null !== pp && sp() === pp, gp || (pp = null, op = !1)
              }
            })
          })(),
          gp = null;
        return () => {
          pp(), op(), null === gp || void 0 === gp || gp()
        }
      }
  },
  42906: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      e: () => ap,
      f: () => Dp
    });
    var Zp = gp(1597),
      Tp = gp(42882);
    const zp = new TextDecoder,
      Op = new TextEncoder;

    function Dp(pp, op) {
      const gp = pp.queries.entityName(op);
      if (gp === Tp.Ec) return;
      const Op = pp.memoryData(pp.scratch(), 4 + gp, 4, "entity_name's answer");
      if (!Op) return;
      const Dp = Op.getUint32(0, !0),
        ap = zp.decode(new Uint8Array(Op.buffer, Op.byteOffset + 4, gp));
      return (0, Zp.d)(ap, !1, Dp === Tp.Id ? null : Dp)
    }

    function ap(pp, op, gp) {
      const Zp = Op.encode(gp);
      if (Zp.length > Tp.yb) return !1;
      const zp = pp.memoryView(Uint8Array, pp.scratch(), Zp.length, "has_effect's name");
      return !!zp && (zp.set(Zp), 1 === pp.queries.hasEffect(op, Zp.length))
    }

    function Bp(pp, op, gp, Zp) {
      const Op = pp.queries.blockData(op, gp, Zp);
      if (Op === Tp.Ec) return;
      const Dp = pp.memoryView(Uint8Array, pp.scratch(), Op, "block_data's answer");
      return Dp ? JSON.parse(zp.decode(Dp)) : void 0
    }
  },
  42972: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      e: () => zp,
      i: () => Tp
    });
    let Zp = null;

    function Tp(pp) {
      Zp = pp
    }

    function zp(pp) {
      Zp === pp && (Zp = null)
    }

    function Op() {
      var pp;
      null === (pp = Zp) || void 0 === pp || pp()
    }
  },
  42892: (pp, op, gp) => {
    gp.d(op, {
      $: () => rp,
      B: () => Rp,
      E: () => Lp,
      G: () => Vp,
      K: () => vp,
      M: () => ip,
      O: () => yp,
      R: () => Mp,
      U: () => qp,
      X: () => Wp,
      ab: () => Up,
      c: () => Tp,
      db: () => dp,
      e: () => Xp,
      f: () => np,
      hb: () => Sp,
      i: () => kp,
      l: () => jp,
      n: () => Cp,
      p: () => Jp,
      r: () => Fp,
      s: () => mp,
      w: () => sp,
      y: () => Ap
    });
    var Zp = gp(3905);
    const Tp = {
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

    function zp(pp, op) {
      return !ArrayBuffer.isView(pp) || pp instanceof DataView ? Array.isArray(pp) ? pp.map((pp => op(pp))) : pp : Array.from(pp, (pp => op(pp)))
    }

    function Op(pp) {
      if ("string" !== typeof pp) return pp;
      for (let op = 0; op < pp.length; op++) {
        const gp = pp.charCodeAt(op);
        if (gp >= 55296 && gp <= 57343) return ap.decode(Dp.encode(pp))
      }
      return pp
    }
    const Dp = new TextEncoder,
      ap = new TextDecoder;

    function Bp(pp) {
      return pp
    }
    let Ip;

    function lp(pp) {
      return null === pp || "object" !== typeof pp ? pp : [Op(pp.policy), Op(pp.fD)]
    }

    function bp(pp) {
      return null === pp || "object" !== typeof pp ? pp : [zp(pp.Fg, Bp), zp(pp.Ga, Bp)]
    }

    function jp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.dD), Op(op.VD)];
      var op
    }

    function qp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.id, op.ta];
      var op
    }

    function Cp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.dz, Op(op.Vz), op.vz, Op(op.Fz), op.Jz, op.Lz, op.IO, Op(op.lO), Op(op.bO)];
      var op
    }

    function ip(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.vO, Bp), op.SO];
      var op
    }

    function Up(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.oB, (pp => Op(pp))), Op(op.gB), op.ZB];
      var op
    }

    function rp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [zp(op.kD, Bp), Op(op.MD), Op(op.nD), op.XD];
      var op
    }

    function dp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.bZ), Op(op.jZ)];
      var op
    }

    function Vp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.vD)];
      var op
    }

    function vp(pp) {
      return Op(pp)
    }

    function Sp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.tD), Op(op.eD), Op(op.policy), Op(op.fD), zp(op.KD, (pp => Op(pp)))];
      var op
    }

    function Rp(pp) {
      return lp(pp)
    }

    function Fp(pp) {
      return lp(pp)
    }

    function Ap(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.zD)];
      var op
    }

    function yp(pp) {
      return pp
    }

    function sp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.RO), Op(op.FO)];
      var op
    }

    function Jp(pp) {
      return Op(pp)
    }

    function Lp(pp) {
      return bp(pp)
    }

    function kp(pp) {
      return bp(pp)
    }

    function Mp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.OD)];
      var op
    }

    function np(pp) {
      return (Ip ??= (0, Zp.d)().map((pp => pp.name)), Ip).map((op => {
        return "string" === typeof(gp = pp[op]) ? Op(gp) : zp(gp, Bp);
        var gp
      }))
    }

    function Xp(pp) {
      return Op(pp)
    }

    function mp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [Op(op.Ea), Op(op.ha)];
      var op
    }

    function Wp(pp) {
      return null === (op = pp) || "object" !== typeof op ? op : [op.oa, op.ga, op.Ta];
      var op
    }
  },
  41747: (pp, op, gp) => {
    function Zp(pp) {
      return pp.includes("Leaf Bed")
    }

    function Tp(pp) {
      return / Bed(?: Head)?(?:\||$)/.test(pp) && !Zp(pp)
    }

    function zp(pp) {
      return pp.includes(" Strongbed")
    }

    function Op(pp) {
      return Zp(pp) || Tp(pp) || zp(pp)
    }
    gp.d(op, {
      b: () => Op,
      e: () => Zp,
      i: () => zp,
      l: () => Tp
    })
  },
  41740: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp
    });
    var Zp = gp(41747),
      Tp = gp(12357);
    let zp = null;

    function Op() {
      if (null !== zp) return zp;
      const pp = [],
        op = [],
        gp = [],
        Op = [];
      for (const zp of Object.keys(Tp.q))(0, Zp.e)(zp) ? pp.push(zp) : (0, Zp.l)(zp) && op.push(zp), (0, Zp.i)(zp) && gp.push(zp), (zp.includes(" Bed Head") || zp.includes(" Strongbed Head")) && Op.push(zp);
      return zp = {
        leafBeds: pp,
        woolBeds: op,
        strongBeds: gp,
        beds: [...pp, ...op, ...gp],
        bedHeads: Op
      }, zp
    }
    const Dp = {
      get leafBeds() {
        return Op().leafBeds
      },
      get woolBeds() {
        return Op().woolBeds
      },
      get strongBeds() {
        return Op().strongBeds
      },
      get beds() {
        return Op().beds
      },
      get bedHeads() {
        return Op().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42964: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Dp
    });
    var Zp = gp(441),
      Tp = gp(12454);
    const zp = new Set(Tp.o),
      Op = new Map;

    function Dp(pp, op) {
      let gp = Op.get(op);
      void 0 === gp && (gp = new Map, Op.set(op, gp));
      let Tp = gp.get(pp);
      return void 0 === Tp && (Tp = `${pp}${(0,Zp.z)(op)}`, gp.set(pp, Tp)), Tp
    }
  },
  9068: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      e: () => Tp,
      f: () => ap,
      h: () => zp,
      i: () => Bp,
      l: () => Zp,
      o: () => Dp
    });
    let Zp = function(pp) {
        return pp[pp.DEFAULT = 0] = "DEFAULT", pp[pp.BOAT = 1] = "BOAT", pp[pp.GLIDER = 2] = "GLIDER", pp[pp.BALLOON = 3] = "BALLOON", pp[pp.SLEEPING = 4] = "SLEEPING", pp[pp.RIDING_MOB = 5] = "RIDING_MOB", pp[pp.CAR = 6] = "CAR", pp[pp.HOVERCRAFT = 7] = "HOVERCRAFT", pp
      }({}),
      Tp = function(pp) {
        return pp[pp.WOOD = 0] = "WOOD", pp[pp.OBSIDIAN = 1] = "OBSIDIAN", pp[pp.SPEED = 2] = "SPEED", pp
      }({}),
      zp = function(pp) {
        return pp[pp.WOOD = 0] = "WOOD", pp[pp.IRON = 1] = "IRON", pp[pp.GOLD = 2] = "GOLD", pp[pp.DIAMOND = 3] = "DIAMOND", pp
      }({}),
      Op = function(pp) {
        return pp[pp.YELLOW = 0] = "YELLOW", pp[pp.WHITE = 1] = "WHITE", pp[pp.RED = 2] = "RED", pp[pp.PURPLE = 3] = "PURPLE", pp[pp.PINK = 4] = "PINK", pp[pp.ORANGE = 5] = "ORANGE", pp[pp.MAGENTA = 6] = "MAGENTA", pp[pp.LIME = 7] = "LIME", pp[pp.LIGHT_GRAY = 8] = "LIGHT_GRAY", pp[pp.LIGHT_BLUE = 9] = "LIGHT_BLUE", pp[pp.GREEN = 10] = "GREEN", pp[pp.GRAY = 11] = "GRAY", pp[pp.CYAN = 12] = "CYAN", pp[pp.BROWN = 13] = "BROWN", pp[pp.BLUE = 14] = "BLUE", pp[pp.BLACK = 15] = "BLACK", pp
      }({}),
      Dp = function(pp) {
        return pp[pp.ROTATION_1 = 0] = "ROTATION_1", pp[pp.ROTATION_2 = 1] = "ROTATION_2", pp[pp.ROTATION_3 = 2] = "ROTATION_3", pp[pp.ROTATION_4 = 3] = "ROTATION_4", pp
      }({}),
      ap = function(pp) {
        return pp[pp.KART = 0] = "KART", pp[pp.OFF_ROADER = 1] = "OFF_ROADER", pp[pp.CAR = 2] = "CAR", pp[pp.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", pp[pp.ARMORED_CAR = 4] = "ARMORED_CAR", pp[pp.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", pp[pp.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", pp[pp.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", pp
      }({});
    Zp.DEFAULT, Zp.BOAT, Tp.SPEED, Zp.GLIDER, zp.DIAMOND, Zp.BALLOON, Op.BLACK, Zp.SLEEPING, Dp.ROTATION_4, Zp.RIDING_MOB, Zp.CAR, ap.MOONSTONE_MINING_DRILL, Zp.HOVERCRAFT;
    let Bp = function(pp) {
      return pp[pp.NORMAL = 0] = "NORMAL", pp[pp.GLIDING = 1] = "GLIDING", pp[pp.FLOATING = 2] = "FLOATING", pp
    }({})
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);