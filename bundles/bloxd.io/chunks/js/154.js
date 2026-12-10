export const id = 154;
export const ids = [154];
export const modules = {
  40757: (ff, tf, If) => {
    If.d(tf, {
      d: () => Tf,
      f: () => rf
    });
    var bf = If(3694),
      ef = If(1761),
      Lf = If(77),
      nf = If(8579),
      Ef = If(3665),
      af = If(1480),
      df = If(2412),
      sf = If(2373),
      Df = If(1768),
      zf = If(1379),
      uf = If(40761),
      Xf = If(1293),
      of = If.n(Xf),
      Cf = If(1622),
      wf = If(1686),
      Uf = If(1460),
      Jf = If(1474);
    const rf = "SleepingOverlay";

    function Tf() {
      const {
        t: ff
      } = (0, zf.B)(), [tf, If] = (0, Lf.useState)(!1), [Xf, Tf] = (0, Lf.useState)(null), [kf, Kf] = (0, Lf.useState)(1), [lf, Bf] = (0, Lf.useState)(!1), [Qf, Yf] = (0, Lf.useState)(!1), Af = (0, Lf.useRef)(0), Sf = (0, Lf.useRef)(!1), Vf = (0, Lf.useRef)(!1), jf = (0, Lf.useRef)(), Rf = (0, Lf.useRef)(null);

      function Pf() {
        const ff = null !== Xf && void 0 !== Xf ? Xf : "Rested Speed";
        df.gameBridge.send("wakeUp", Qf ? ff : null), Rf.current = null, If(!1), Tf(null), Kf(1), Bf(!1), Yf(!1)
      }

      function yf() {
        return !lf && (Pf(), !0)
      }
      return (0, ef.e)("PlayerPhysicsTypeUpdate", (ff => {
        ff !== Rf.current && (Rf.current = ff, ff === nf.p.SLEEPING ? (Vf.current || (Af.current = df.gameBridge.lookup("cameraZoom", null), Vf.current = !0), Sf.current = !0, df.gameBridge.send("setCameraZoom", 3), If(!0), Kf(function() {
          for (const ff of df.gameBridge.lookup("blocksStandingOn", null)) {
            if (uf.b.leafBeds.includes(ff)) return console.log(`Found leaf bed: ${ff}`), 1;
            if (uf.b.woolBeds.includes(ff)) return console.log(`Found woold bed: ${ff}`), 2;
            if (uf.b.strongBeds.includes(ff)) return console.log(`Found strong bed ${ff}`), 3
          }
          return 1
        }())) : (Vf.current = !1, If(!1), Tf(null), Kf(1)))
      })), (0, Lf.useEffect)((() => () => {
        (0, af.o)(rf)
      }), []), (0, Lf.useEffect)((() => {
        tf ? (0, af.q)(rf) : ((0, af.o)(rf), Sf.current && (df.gameBridge.send("setCameraZoom", Af.current), Sf.current = !1))
      }), [tf]), (0, Uf.r)("overlay", jf, yf, tf), (0, Jf.jsx)(bf.e, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: tf,
        timeout: 300,
        nodeRef: jf,
        unmountOnExit: !0,
        children: (0, Jf.jsx)("div", {
          ref: jf,
          onClick: ff => {
            yf() && ff.stopPropagation()
          },
          children: (0, Jf.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Jf.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Ef.i.map((tf => (0, Jf.jsxs)(Of, {
                restedEffect: tf,
                Hc: Xf,
                setChosenRestedEffect: Tf,
                children: [(0, Jf.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Jf.jsx)(sf.d, {
                    text: [{
                      icon: tf
                    }]
                  }), Ef.h[tf].shortName]
                }), (0, Jf.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: ff(Ef.h[tf].description, {
                    time: Ef.h[tf].effectLevelDurations[kf] / 6e4
                  })
                })]
              }, tf)))
            }), (0, Jf.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Jf.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Jf.jsxs)(Df.i, {
                className: "SleepingOverlayWakeUpButton",
                onClick: ff => {
                  Qf ? Pf() : (Bf(!0), (0, Cf.ab)((() => {
                    Bf(!1), Yf(!0)
                  }), !0)), ff.stopPropagation()
                },
                loading: lf,
                children: [!Qf && (0, Jf.jsxs)(Jf.Fragment, {
                  children: [(0, Jf.jsx)(wf.b, {
                    name: "film"
                  }), " ", ff("classicGame:watchAdToGetRestedPerk")]
                }), Qf && ff("classicGame:wakeUp")]
              }), (0, Jf.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Jf.jsx)("div", {
                  className: of()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === kf
                  }),
                  children: (0, Jf.jsx)(sf.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Jf.jsx)("div", {
                  className: of()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === kf
                  }),
                  children: (0, Jf.jsx)(sf.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Jf.jsx)("div", {
                  className: of()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === kf
                  }),
                  children: (0, Jf.jsx)(sf.d, {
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
    const Of = (0, Lf.memo)((function(ff) {
      let {
        children: tf,
        restedEffect: If,
        Hc: bf,
        setChosenRestedEffect: ef
      } = ff;
      return If === bf ? (0, Jf.jsx)(Df.q, {
        onClick: ff => {
          ff.stopPropagation()
        },
        children: tf
      }) : (0, Jf.jsx)(Df.k, {
        onClick: ff => {
          ef(If), ff.stopPropagation()
        },
        children: tf
      })
    }))
  },
  41861: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      startWasmPadGameplay: () => qt
    });
    var bf = If(11364);
    var ef = If(28),
      Lf = If(11290),
      nf = If(11299),
      Ef = If(10670),
      af = If(10702),
      df = If(10678),
      sf = If(10652);
    class Df {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(ff, tf, If) {
        const bf = (0, sf.j)(ff, tf.lookDeadzone);
        if (Math.hypot(bf.x, bf.y) < .9 || Math.abs(bf.x) < Math.abs(bf.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = If);
        const ef = (Lf = tf.lookSensitivityX, Math.min(1, 100 / Lf));
        var Lf;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (If - this.fullTiltSinceMs - 250 * ef) / (200 * ef)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const zf = (ff, tf, If, bf, ef) => {
        let Lf = 1;
        return "boost" === If.lookCurve ? Lf = ff.update(tf, If, ef) : ff.reset(),
          function(ff, tf) {
            let {
              yawBoost: If = 1,
              aiming: bf = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const ef = (0, sf.g)((0, sf.j)(ff, tf.lookDeadzone), tf.lookCurve),
              Lf = 220 * Math.PI / 180,
              nf = bf ? tf.aimLookSensitivity / 100 : 1,
              Ef = tf.lookSensitivityX / 100 * nf,
              af = tf.lookSensitivityY / 100 * nf;
            return {
              yawRadPerSec: ef.x * Lf * Ef * If * (tf.invertLookX ? -1 : 1),
              pitchRadPerSec: ef.y * Lf * .7 * af * (tf.invertLookY ? -1 : 1)
            }
          }(tf, If, {
            yawBoost: Lf,
            aiming: bf
          })
      },
      uf = (ff, tf) => tf ? {
        move: ff.rightStick,
        look: ff.leftStick
      } : {
        move: ff.leftStick,
        look: ff.rightStick
      };
    var Xf = If(1480),
      of = If(5946),
      Cf = If(40757),
      wf = If(2121),
      Uf = If(1371),
      Jf = If(10714),
      rf = If(11206),
      Tf = If(11318);
    const Of = {
        emoteWheel: Lf.f,
        quickChatWheel: rf.b,
        actionWheel: Tf.r
      },
      kf = Object.keys(Of),
      Kf = "dead",
      lf = ff => (0, Xf.n)().includes(ff),
      Bf = [{
        isOpen: Lf.j,
        openButton: () => (0, Ef.h)("emoteWheel"),
        aim: ff => {
          ef.f.Os("emoteWheelPadAim", ff)
        },
        commit: ff => {
          ef.f.Os("requestEmoteWheelPadCommit", ff)
        },
        close: () => {
          ef.f.Os("requestEmoteWheelClose")
        }
      }, {
        isOpen: rf.b,
        openButton: () => (0, Ef.h)("chat"),
        aim: ff => {
          ef.f.Os(rf.e, ff)
        },
        commit: ff => {
          ef.f.Os(rf.k, ff)
        },
        close: () => {
          ef.f.Os(rf.i)
        },
        keptOpenBy: [Kf]
      }, {
        isOpen: Tf.r,
        openButton: () => (0, Ef.h)("actionButton"),
        aim: ff => {
          ef.f.Os(Tf.c, ff)
        },
        commit: ff => {
          ef.f.Os(Tf.j, ff)
        },
        close: () => {
          ef.f.Os(Tf.g)
        }
      }],
      Qf = () => {
        var ff;
        return null !== (ff = Bf.find((ff => ff.isOpen()))) && void 0 !== ff ? ff : null
      },
      Yf = ff => (0, Ef.J)(ff.openButton()),
      Af = (ff, tf) => !(0, sf.P)(ff.frame.values, tf);
    var Sf = If(22),
      Vf = If(440),
      jf = If(1975),
      Rf = If(5966),
      Pf = If(11190),
      yf = If(10709),
      mf = If(1708),
      hf = If(2069),
      vf = If(11154),
      Nf = If(11314),
      Gf = If(2412),
      Zf = If(11234),
      xf = If(11227),
      Mf = If(11197);
    class Wf {
      constructor() {
        this.lostAtMs = null
      }
      update(ff, tf) {
        return ff ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= tf, tf - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class qf {
      constructor(ff, tf) {
        this.press = ff, this.release = tf, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(ff, tf, If, bf) {
        if (ff && null === this.downAtMs) return this.downAtMs = If, this.latched = bf, void(this.token = this.press(bf));
        null !== this.downAtMs && (this.latched ? ff && this.end() : !tf && If - this.downAtMs >= 40 && this.end())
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
        const ff = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(ff)
      }
    }
    const gf = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      pf = ff => {
        let tf = null;
        const If = new Mf.d,
          bf = () => {
            tf && (((ff, tf, If) => {
              switch (If.kind) {
                case "reload":
                  return void tf.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void tf.specialActionUp(If.action);
                case "customButton":
                  return void Gf.gameBridge.send("pressCustomButton", {
                    id: If.id,
                    down: !1
                  });
                case "touchButton":
                  ff.pressTouchButton(!1)
              }
            })(ff, tf.bodies, tf.action), tf = null)
          },
          Lf = (If, ef, Lf, nf) => {
            bf(), tf = {
              action: ef,
              bodies: If,
              heldBy: Lf,
              atMs: nf
            }, ((ff, tf, If) => {
              switch (If.kind) {
                case "reload":
                  return tf.reloadGun(), void tf.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void tf.specialActionDown(If.action);
                case "customButton":
                  return void Gf.gameBridge.send("pressCustomButton", {
                    id: If.id,
                    down: !0
                  });
                case "touchButton":
                  ff.pressTouchButton(!0)
              }
            })(ff, If, ef)
          };
        return {
          update: (nf, df, Df, zf) => {
            var uf;
            const Xf = (0, Zf.j)(ff.contextActionInputs()),
              of = null !== (uf = Xf[0]) && void 0 !== uf ? uf : gf;
            (0, xf.b)((0, Zf.d)(of) ? of : null);
            const Cf = (0, Zf.b)(Xf);
            (0, xf.d)(Cf);
            const wf = (0, Ef.h)("actionButton");
            if (Cf) {
              const ff = If.update(df.wasPressed(wf), df.isHeld(wf), Df, zf);
              "tap" === ff ? Lf(nf, of, [wf], Df) : "hold" === ff && (af.c.consumeButton(wf), ef.f.Os(Tf.m, Xf))
            } else If.release(), df.wasPressed(wf) && Lf(nf, of, [wf], Df);
            tf && Df - tf.atMs >= 40 && !tf.heldBy.some((ff => (0, sf.P)(df.frame.values, ff))) && bf()
          },
          pressPicked: (ff, tf) => {
            Lf(ff, tf, [(0, Ef.h)("menuConfirm"), (0, Ef.h)("actionButton")], performance.now())
          },
          release: () => {
            If.release(), bf(), (0, xf.b)(null), (0, xf.d)(!1)
          }
        }
      };
    var Ff = If(10646);
    var Hf = If(11238),
      ft = If(3982),
      tt = If(10697),
      It = If(11362);
    class bt {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(ff, tf) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = tf, this.graceEndsMs = tf + 500);
        const If = tf < this.graceEndsMs;
        return If && (ff.sneakPressed || ff.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, tf + 300))), ff.sneakHeld ? If && ff.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: ff.sneakHeld && !this.ignoringHeld,
          sneakPressed: ff.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: ff.sneakTogglePressed && !If
        }
      }
    }
    var et = If(11346),
      Lt = If(11247),
      nt = If(11251),
      Et = If(11259);
    class dt {
      constructor(ff) {
        this.bodies = ff, this.gesture = new Mf.d, this.zoomBodies = null
      }
      update(ff, tf, If, bf, ef) {
        if (!ef) return this.release(), ff.wasPressed(tf);
        if (null !== this.zoomBodies) return ff.isHeld(tf) || this.endZoom(), !1;
        const Lf = this.gesture.update(ff.wasPressed(tf), ff.isHeld(tf), If, bf);
        return "hold" === Lf && ff.isHeld(tf) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Lf
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var ff;
        null === (ff = this.zoomBodies) || void 0 === ff || ff.zoom(!1), this.zoomBodies = null
      }
    }
    var ct = If(11158),
      st = If(11214);
    const Dt = () => ct.b[(0, df.g)().tapHoldTime].wheelMs,
      zt = () => ((0, Pf.c)(), (0, st.d)("controllerMenuKey")),
      ut = (ff, tf, If) => new qf((If => {
        const bf = ff.bodies();
        return {
          bodies: bf,
          press: tf(bf, If)
        }
      }), (ff => {
        let {
          bodies: tf,
          press: bf
        } = ff;
        If(tf, bf)
      })),
      Xt = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      ot = ff => {
        const tf = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let If = Xt;
        const Lf = new bt,
          nf = ef.f.subscribe("appManagerUpdated|activeInputDevice", (tf => {
            ff.deviceChanged(tf)
          }));
        let Df = null,
          zf = 0;
        const Xf = () => {
          Df = null, (0, Lt.c)(null)
        };
        let Bf = !1;
        const Qf = new Wf,
          Yf = ff.look,
          Af = new Mf.d,
          Pf = new Mf.d,
          Gf = pf(ff),
          Zf = ef.f.subscribe(Tf.p, (tf => {
            Gf.pressPicked(ff.bodies(), tf)
          })),
          xf = ut(ff, ((ff, tf) => ff.primaryFireDown(!tf)), ((ff, tf) => {
            ff.primaryFireUp(tf)
          })),
          qf = ut(ff, (ff => ff.altFireDown()), ((ff, tf) => {
            ff.altFireUp(tf)
          }));
        let gf = !1,
          st = -1 / 0,
          ot = !1,
          Ct = !1;
        const wt = (0, vf.c)(sf.fb),
          Ut = (0, vf.c)(sf.fb),
          Jt = new Mf.d;
        let rt = !1;
        const Tt = new dt((() => ff.bodies())),
          Ot = () => {
            wt.reset(), Ut.reset(), Jt.release(), Tt.release(), (0, Et.c)(!1), Yf.release(), xf.cancel(), (0, nt.h)(!1), qf.cancel(), Gf.release(), Af.release(), Pf.release(), Xf()
          },
          kt = function() {
            let bf = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Ot(), ot = !1, bf || (gf = !1, If = Xt, Object.assign(tf, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), ff.stopMoving())
          };
        let Kt = !1;
        const lt = function(bf, nf, af) {
            let Df = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, mf.g)()) return void(Kt || (Kt = !0, gf = !1, ff.stopMoving()));
            Kt = !1;
            const zf = (0, df.g)(),
              uf = ((ff, tf) => {
                const If = (0, sf.j)(ff, tf),
                  bf = Math.min(1, Math.hypot(If.x, If.y));
                return {
                  magnitude: bf,
                  speed: Math.min(1, bf / .8),
                  headingOffset: 0 === bf ? 0 : Math.atan2(If.x, -If.y),
                  x: If.x,
                  y: If.y
                }
              })(nf, zf.moveDeadzone),
              Xf = (0, Ef.h)("sprint");
            If = ((ff, tf) => {
              let {
                sprintPressed: If,
                magnitude: bf,
                autoSprint: ef,
                nowMs: Lf
              } = tf;
              const nf = If ? Lf : ff.latchedAtMs,
                Ef = (ff => {
                  let {
                    running: tf,
                    magnitude: If,
                    sprintPressed: bf,
                    autoSprint: ef
                  } = ff;
                  return !(If < .5) && (!!bf || !!(ef && If >= .9) || tf)
                })({
                  running: ff.running,
                  magnitude: bf,
                  sprintPressed: Lf - nf <= 1e3,
                  autoSprint: ef
                });
              return {
                running: Ef,
                latchedAtMs: Ef ? -1 / 0 : nf
              }
            })(If, {
              sprintPressed: bf.wasPressed(Xf),
              magnitude: uf.magnitude,
              autoSprint: zf.autoSprint,
              nowMs: af
            }), tf.running = If.running, tf.sprintHeld = bf.isHeld(Xf), tf.x = uf.x, tf.y = uf.y, tf.magnitude = uf.speed, tf.headingOffset = uf.headingOffset, uf.magnitude > 0 && (!gf || af - st >= 1e3) && (st = af, ef.f.Os("stickMoved")), gf = uf.magnitude > 0;
            const of = (0, Ef.h)("jump");
            if (tf.jumpHeld = bf.isHeld(of), tf.jumpPressed = bf.wasPressed(of), tf.jumpPressed && ff.bodies().jumpDown(), Df) return void ff.move(tf, null);
            const Cf = (0, Ef.h)("sneak"),
              wf = Lf.filter({
                sneakHeld: bf.isHeld(Cf),
                sneakPressed: bf.wasPressed(Cf),
                sneakTogglePressed: Tt.update(bf, (0, Ef.h)("sneakToggle"), af, Dt(), ff.zoomAllowed())
              }, af);
            ff.move(tf, {
              ...wf,
              mode: zf.sneakMode
            })
          },
          Bt = (ff, tf) => {
            const If = (0, Ef.h)("chat");
            if ("off" === (0, df.g)().quickChat) return void(ff.wasPressed(If) && (af.c.consumeButton(If), ef.f.Os(Hf.c)));
            const bf = Af.update(ff.wasPressed(If), ff.isHeld(If), tf, Dt());
            "tap" === bf || "hold" === bf && null === (0, hf.b)() ? ef.f.Os(Hf.c) : "hold" === bf && (af.c.consumeButton(If), ef.f.Os(rf.m))
          },
          Qt = (tf, If) => {
            ((ff, tf) => {
              const If = (0, Nf.c)(),
                bf = (0, Ef.h)("emoteWheel");
              if ("wheel" === (0, df.g)().emoteButton) return ff.wasPressed(bf) && (af.c.consumeButton(bf), ef.f.Os("requestEmoteWheelPadOpen", !0)), (0, Nf.c)() !== If;
              const Lf = Pf.update(ff.wasPressed(bf), ff.isHeld(bf), tf, Dt());
              return "tap" === Lf ? ef.f.Os("requestEmoteRepeatLast") : "hold" === Lf && (af.c.consumeButton(bf), ef.f.Os("requestEmoteWheelPadOpen", !1)), (0, Nf.c)() !== If
            })(tf, If) || Bt(tf, If), tf.wasPressed((0, Ef.h)("inventory")) && (af.c.consumeButton((0, Ef.h)("inventory")), (0, jf.N)(zt(), "inventory", ff.hasFullInventory())), tf.wasPressed((0, Ef.h)("pause")) && (af.c.consumeButton((0, Ef.h)("pause")), (0, Rf.d)() === Vf.r.SOCIAL ? (0, jf.L)(zt(), Vf.r.SOCIAL) : (0, jf.h)(zt())), tf.wasPressed((0, Ef.h)("leaderboard")) && !(0, of.h)() && (af.c.consumeButton((0, Ef.h)("leaderboard")), ((ff, tf) => {
              if ("shop" === (0, tt.b)()) return ef.f.Os(It.o), void(0, jf.L)(ff, Vf.r.SHOP, !0);
              (0, jf.P)(ff, tf, (0, ft.x)())
            })(zt(), ff.hasLobbyTab()))
          },
          Yt = (tf, If) => {
            const bf = ff.bodies();
            ((tf, If) => {
              const bf = (0, Ef.h)("attack"),
                ef = tf.wasPressed(bf);
              ef && !xf.isLatched() && (Bf = ff.targetsBlock()), xf.update(ef, tf.isHeld(bf), If, "toggle" === (0, df.g)().attackMode), xf.isLatched() && Bf ? Qf.update(ff.targetsBlock(), If) && xf.unlatch() : Qf.reset(), (0, nt.h)(xf.isLatched())
            })(tf, If), qf.update(tf.wasPressed((0, Ef.h)("use")), tf.isHeld((0, Ef.h)("use")), If, !1), wt.update(tf.isHeld((0, Ef.h)("hotbarPrevious")), If) && ff.scrollHotbar(-1), Ut.update(tf.isHeld((0, Ef.h)("hotbarNext")), If) && ff.scrollHotbar(1), ((tf, If, bf) => {
              const ef = (0, Ef.h)("perspective"),
                Lf = (0, Ef.h)("pickBlock"),
                nf = ff.pickBlockAllowed();
              (0, Et.c)(nf && !rt && ff.targetsBlock());
              const af = () => {
                If.pickBlock() && (rt = !0, (0, Et.c)(!1))
              };
              if (!nf || Lf !== ef) return Jt.release(), tf.wasPressed(ef) && If.swapCameraZoom(), void(nf && tf.wasPressed(Lf) && af());
              const df = Jt.update(tf.wasPressed(Lf), tf.isHeld(Lf), bf, Dt());
              "tap" === df ? af() : "hold" === df && If.swapCameraZoom()
            })(tf, bf, If), ((tf, If, bf) => {
              const ef = (0, Ef.h)("drop");
              if (tf.wasPressed(ef)) {
                If.dropItem(!1);
                const ff = (0, df.g)();
                "off" !== ff.buttonRepeat && (Df = bf, zf = ct.b[ff.tapHoldTime].dropStackMs, (0, Lt.c)(zf))
              }
              null !== Df && (!tf.isHeld(ef) || ff.selectedSlotEmpty() ? Xf() : bf - Df >= zf && (Xf(), If.dropItem(!0)))
            })(tf, bf, If), Gf.update(bf, tf, If, Dt()), Qt(tf, If)
          },
          At = af.c.register({
            name: "gameplay",
            isActive: () => {
              const tf = gf && "keyboardMouse" === Sf.c.get("activeInputDevice") && !(0, yf.H)(),
                If = (0, yf.j)() ? [Kf] : [];
              return ((0, yf.j)() || tf) && (0, Jf.i)(If) && ff.hasPlayer()
            },
            onFrame: ff => {
              const tf = performance.now(),
                If = (0, df.g)(),
                ef = ((ff, tf) => tf ? {
                  ...ff,
                  isHeld: If => If !== tf && ff.isHeld(If),
                  wasPressed: If => If !== tf && ff.wasPressed(If),
                  wasReleased: If => If !== tf && ff.wasReleased(If),
                  value: If => If === tf ? 0 : ff.value(If)
                } : ff)(ff, ((ff, tf, If) => If && ff.gyroAiming && "button" === ff.gyroActivation && ff.gyroButton !== tf ? ff.gyroButton : null)(If, (0, Ef.h)("pause"), (0, bf.b)().isSupported())),
                nf = uf(ef, If.swapSticks);
              return (0, yf.j)() ? (ot = !1, (0, Jf.i)() ? (Ct = !1, Yf.update(nf.look, If, ef.isHeld((0, Ef.h)("use"))), lt(ef, nf.move, tf), void Yt(ef, tf)) : (Ct || (Ct = !0, Lf.lostToPadScreen(), kt()), void Bt(ef, tf))) : (ot || (Ot(), ot = !0), void lt(ef, nf.move, tf))
            },
            onDeactivate: ff => {
              (0, yf.j)() && Lf.lostToPadScreen(), kt(ff)
            },
            onPeekFrame: tf => {
              (0, yf.j)() && (0, Jf.i)(kf) && ff.hasPlayer() ? lt(tf, uf(tf, (0, df.g)().swapSticks).move, performance.now(), !0) : kt()
            }
          }),
          St = (ff => {
            const tf = [(0, Jf.m)(Kf, (() => ff.hasPlayer() && ff.isPlayerDead())), (0, Jf.m)("sleeping", (() => lf(Cf.f))), (0, Jf.m)("turnstile", (() => lf(Uf.k))), (0, Jf.m)("videoAd", wf.i), (0, Jf.m)("replay", (() => (0, of.h)() || ff.isReplayMode())), (0, Jf.m)("freeCamera", (() => ff.isFreeCameraOn())), ...Object.entries(Of).map((ff => {
              let [tf, If] = ff;
              return (0, Jf.m)(tf, If)
            }))];
            return () => {
              for (const ff of tf) ff()
            }
          })(ff),
          Vt = (() => {
            const ff = ef.f.subscribe(Ff.e, (ff => {
              !ff && (0, yf.j)() && "inGame" === Sf.c.get("gameState") && ef.f.Os("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              ef.f.unsubscribe(ff)
            }
          })();
        return () => {
          kt(), ff.uninstall(), (0, et.h)(!1), (0, Et.c)(!1), ef.f.unsubscribe(nf), ef.f.unsubscribe(Zf), At(), St(), Vt(), Yf.uninstall()
        }
      };
    var Ct = If(2439),
      wt = If(41866),
      Ut = If(6964),
      Jt = If(6953),
      rt = If(41875),
      Tt = If(39900),
      Ot = If(6972),
      kt = If(41968),
      Kt = If(3927),
      lt = If(41971);
    const Bt = ff => {
        const tf = Ot.b.indexOf(ff);
        if (tf < 0) throw new Error(`No core action "${ff}"`);
        return tf
      },
      Qt = Bt("primary-fire"),
      Yt = Bt("alt-fire"),
      At = Bt("mid-fire"),
      St = Bt("jump"),
      Vt = Bt("ReloadGun"),
      jt = Bt("SwapCameraZoom"),
      Rt = Bt("Zoom"),
      Pt = Bt("TouchAction1"),
      yt = {
        SpecialAction1: Bt("SpecialAction1"),
        SpecialAction2: Bt("SpecialAction2")
      },
      mt = (ff, tf) => {
        (0, Kt.r)(Ut.N.PadAction, ff, 0, 0, (0, Kt.n)(tf, performance.now()))
      },
      ht = ff => {
        mt(ff, wt.Td.Down)
      },
      vt = ff => {
        mt(ff, 0)
      },
      Nt = ff => {
        ht(ff), vt(ff)
      },
      Gt = () => {
        const ff = (0, Tt.i)();
        return null !== ff && void 0 !== ff && ff.isCoreRunning ? ff : null
      },
      Zt = ff => wt.y.playerFlags(ff.api.apiView, 0),
      xt = ff => null !== ff && wt.y.targetBlockId(ff.api.apiView, 0) !== wt.vd,
      it = () => {
        const ff = (0, bf.b)(),
          tf = new Df;
        let If = !1;
        const ef = (ff, tf) => {
            (0, Kt.r)(Ut.N.PadLook, wt.ae.Rate, ff, tf, 0)
          },
          Lf = () => {
            If = !1, tf.reset(), ef(0, 0)
          };
        return {
          update: (bf, Lf, nf) => {
            If || (ff.discardPending(), If = !0);
            const Ef = zf(tf, bf, Lf, nf, performance.now());
            ef(Ef.yawRadPerSec, Ef.pitchRadPerSec);
            const af = ff.drainLookDelta();
            0 === af.jV && 0 === af.RV || (0, Kt.r)(Ut.N.PadLook, wt.ae.Gyro, af.jV, af.RV, 0)
          },
          release: Lf,
          uninstall: Lf
        }
      },
      Mt = () => {
        const ff = Gt();
        return null !== ff && 0 !== (Zt(ff) & wt.fe.PadSneakToggled)
      },
      Wt = () => {
        const ff = (ff => {
          const tf = ff => function() {
            return (0, kt.e)(), ff(...arguments)
          };
          return {
            primaryFireDown: tf((ff => (mt(Qt, wt.Td.Down | (ff ? wt.Td.Repeat : 0)), 0))),
            primaryFireUp: tf((() => {
              vt(Qt)
            })),
            altFireDown: tf((() => (ht(Yt), 0))),
            altFireUp: tf((() => {
              vt(Yt)
            })),
            jumpDown: tf((() => {
              Nt(St)
            })),
            specialActionDown: tf((ff => {
              ht(yt[ff])
            })),
            specialActionUp: tf((ff => {
              vt(yt[ff])
            })),
            reloadGun: tf((() => {
              Nt(Vt)
            })),
            dropItem: tf((ff => {
              mt(wt.Xd.Drop, wt.Td.Down | (ff ? wt.Td.Stack : 0))
            })),
            swapCameraZoom: tf((() => {
              Nt(jt)
            })),
            zoom: tf((ff => {
              ff ? ht(Rt) : vt(Rt)
            })),
            pickBlock: tf((() => (Nt(At), xt(ff()))))
          }
        })(Gt);
        let tf = !1,
          If = null;
        const bf = () => {
          var ff;
          null === (ff = If) || void 0 === ff || ff(), If = null
        };
        return {
          bodies: () => ff,
          look: it(),
          move: (ff, If) => {
            var ef;
            bf();
            const {
              bits: Lf,
              flips: nf
            } = (ff => {
              if (null === ff) return {
                bits: wt.Yd.Peek,
                flips: 0
              };
              const tf = ff.sneakHeld ? wt.Yd.SneakHeld : 0;
              return "hold" === ff.mode ? {
                bits: tf | wt.Yd.SneakHoldMode,
                flips: ff.sneakTogglePressed ? 1 : 0
              } : {
                bits: tf,
                flips: ff.sneakPressed || ff.sneakTogglePressed ? 1 : 0
              }
            })(If);
            null !== (ef = Gt()) && void 0 !== ef && ef.padMove(ff.x, ff.y, ff.magnitude, ff.headingOffset, (ff => wt.Yd.Active | (ff.jumpHeld ? wt.Yd.JumpHeld : 0) | (ff.jumpPressed ? wt.Yd.JumpPressed : 0) | (ff.running ? wt.Yd.Running : 0) | (ff.sprintHeld ? wt.Yd.SprintHeld : 0))(ff) | Lf, nf) && (tf = !0), (0, et.h)(Mt())
          },
          stopMoving: () => {
            var ff;
            tf && (tf = !(null !== (ff = Gt()) && void 0 !== ff && ff.padMove(0, 0, 0, 0, 0, 0)), bf(), If = (0, Jt.t)((() => {
              bf(), (0, et.h)(Mt())
            })))
          },
          uninstall: bf,
          deviceChanged: ff => {
            var If;
            "touch" === ff ? ((0, et.h)(!1), null !== (If = Gt()) && void 0 !== If && If.padMove(0, 0, 0, 0, wt.Yd.EndToggle, 0) && (tf = !1)) : "gamepad" === ff && (0, et.h)(Mt())
          },
          hasPlayer: () => null !== Gt(),
          isPlayerDead: () => {
            var ff;
            return !1 === (null === (ff = Gt()) || void 0 === ff ? void 0 : ff.localPlayerAlive())
          },
          isReplayMode: () => {
            const ff = Gt();
            return null !== ff && 0 !== (Zt(ff) & wt.fe.Replay)
          },
          isFreeCameraOn: () => {
            const ff = Gt();
            return null !== ff && 0 !== (Zt(ff) & wt.fe.FreeCam)
          },
          targetsBlock: () => xt(Gt()),
          selectedSlotEmpty: () => {
            var ff;
            return !(null !== (ff = Gt()) && void 0 !== ff && ff.items.held())
          },
          pickBlockAllowed: () => !!Ct.d.get("creative") && !!Ct.d.get("canPickBlocks"),
          zoomAllowed: () => !!Ct.d.get("canUseZoomKey"),
          scrollHotbar: ff => {
            mt(wt.Xd.Hotbar, wt.Td.Down | (ff > 0 ? wt.Td.Next : 0))
          },
          hasFullInventory: rt.n,
          hasLobbyTab: () => (0, lt.c)({
            lobbyLeaderboardInfo: Ct.d.get("lobbyLeaderboardInfo"),
            lobbyManage: Ct.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ff, tf, If, bf;
            const ef = Gt();
            return {
              holdingGun: !1 !== (null === ef || void 0 === ef ? void 0 : ef.localPlayerAlive()) && "Gun" === (null === ef || void 0 === ef || null === (ff = ef.items.held()) || void 0 === ff || null === (tf = ff.typeObj) || void 0 === tf ? void 0 : tf.type),
              customButtons: null !== (If = Ct.d.get("customButtons")) && void 0 !== If ? If : null,
              touchscreenActionButton: null !== (bf = Ct.d.get("touchscreenActionButton")) && void 0 !== bf ? bf : null
            }
          },
          pressTouchButton: ff => {
            ff ? ht(Pt) : vt(Pt)
          }
        }
      },
      qt = () => {
        const ff = ot(Wt()),
          tf = (() => {
            let ff = null,
              tf = !1,
              If = !1;
            return af.c.register({
              name: "wheel",
              isActive: () => null !== Qf(),
              peek: () => {
                const ff = Qf();
                return ff && Yf(ff) ? null : {
                  over: "gameplay",
                  stick: (0, df.g)().swapSticks ? "right" : "left"
                }
              },
              onFrame: bf => {
                var ef;
                const Lf = Qf();
                if (!Lf) return;
                if (null !== (0, Jf.e)([...kf, ...null !== (ef = Lf.keptOpenBy) && void 0 !== ef ? ef : []])) return void Lf.close();
                const sf = Lf.openButton(),
                  Df = uf(bf.frame, (0, df.g)().swapSticks),
                  zf = Yf(Lf) ? Df.move : Df.look;
                ff !== Lf ? (ff = Lf, tf = !Af(bf, sf) || Math.hypot(zf.x, zf.y) >= nf.B, If = !1) : If && (If = !1, Af(bf, sf) && (tf = !1)), Lf.aim(zf);
                const Xf = (0, Ef.h)("menuConfirm"),
                  of = (0, Ef.h)("menuBack");
                return bf.wasPressed(of) ? (af.c.consumeButton(of), void Lf.close()) : bf.wasPressed(Xf) || bf.wasPressed(sf) ? (af.c.consumeButton(Xf), af.c.consumeButton(sf), void Lf.commit(!1)) : void(tf && Af(bf, sf) && (tf = !1, Lf.commit(!0)))
              },
              onDeactivate: () => {
                If = null !== ff && Qf() === ff, If || (ff = null, tf = !1)
              }
            })
          })(),
          If = null;
        return () => {
          ff(), tf(), null === If || void 0 === If || If()
        }
      }
  },
  41900: (ff, tf, If) => {
    If.d(tf, {
      b: () => df,
      f: () => af,
      h: () => Ef
    });
    var bf = If(1447),
      ef = If(41866);
    const Lf = new TextDecoder,
      nf = new TextEncoder;

    function Ef(ff, tf) {
      const If = ff.queries.entityName(tf);
      if (If === ef.$c) return;
      const nf = ff.memoryData(ff.scratch(), 4 + If, 4, "entity_name's answer");
      if (!nf) return;
      const Ef = nf.getUint32(0, !0),
        af = Lf.decode(new Uint8Array(nf.buffer, nf.byteOffset + 4, If));
      return (0, bf.c)(af, !1, Ef === ef.ue ? null : Ef)
    }

    function af(ff, tf, If) {
      const bf = nf.encode(If);
      if (bf.length > ef.Pb) return !1;
      const Lf = ff.memoryView(Uint8Array, ff.scratch(), bf.length, "has_effect's name");
      return !!Lf && (Lf.set(bf), 1 === ff.queries.hasEffect(tf, bf.length))
    }

    function df(ff, tf, If, bf) {
      const nf = ff.queries.blockData(tf, If, bf);
      if (nf === ef.$c) return;
      const Ef = ff.memoryView(Uint8Array, ff.scratch(), nf, "block_data's answer");
      return Ef ? JSON.parse(Lf.decode(Ef)) : void 0
    }
  },
  41968: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      g: () => Lf,
      i: () => ef
    });
    let bf = null;

    function ef(ff) {
      bf = ff
    }

    function Lf(ff) {
      bf === ff && (bf = null)
    }

    function nf() {
      var ff;
      null === (ff = bf) || void 0 === ff || ff()
    }
  },
  41884: (ff, tf, If) => {
    If.d(tf, {
      A: () => Pf,
      B: () => Qf,
      E: () => lf,
      G: () => kf,
      J: () => Af,
      M: () => rf,
      P: () => Tf,
      Q: () => Cf,
      U: () => Bf,
      X: () => Vf,
      Z: () => Xf,
      ab: () => yf,
      d: () => ef,
      db: () => Uf,
      eb: () => wf,
      h: () => Rf,
      ib: () => Jf,
      j: () => jf,
      mb: () => Of,
      n: () => Sf,
      r: () => uf,
      u: () => of,
      w: () => Yf,
      z: () => Kf
    });
    var bf = If(3625);
    const ef = {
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

    function Lf(ff, tf) {
      return !ArrayBuffer.isView(ff) || ff instanceof DataView ? Array.isArray(ff) ? ff.map((ff => tf(ff))) : ff : Array.from(ff, (ff => tf(ff)))
    }

    function nf(ff) {
      if ("string" !== typeof ff) return ff;
      for (let tf = 0; tf < ff.length; tf++) {
        const If = ff.charCodeAt(tf);
        if (If >= 55296 && If <= 57343) return af.decode(Ef.encode(ff))
      }
      return ff
    }
    const Ef = new TextEncoder,
      af = new TextDecoder;

    function df(ff) {
      return ff
    }
    let sf;

    function Df(ff) {
      return null === ff || "object" !== typeof ff ? ff : [nf(ff.policy), nf(ff.Sa)]
    }

    function zf(ff) {
      return null === ff || "object" !== typeof ff ? ff : [Lf(ff.jt, df), Lf(ff.Aa, df)]
    }

    function uf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Xn), nf(tf.Cn)];
      var tf
    }

    function Xf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.id, tf.Us];
      var tf
    }

    function of(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.JI, nf(tf.rI), tf.TI, nf(tf.KI), tf.YI, tf.AI, tf.lc, nf(tf.Bc), nf(tf.Qc)];
      var tf
    }

    function Cf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.jc, df), tf.Rc];
      var tf
    }

    function wf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.Is, (ff => nf(ff))), nf(tf.bs), tf.es];
      var tf
    }

    function Uf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.zd, df), nf(tf.ud), nf(tf.Xd), tf.od];
      var tf
    }

    function Jf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.JL), nf(tf.rL)];
      var tf
    }

    function rf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.uc)];
      var tf
    }

    function Tf(ff) {
      return nf(ff)
    }

    function Of(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Xc), nf(tf.oc), nf(tf.policy), nf(tf.Sa), Lf(tf.Cc, (ff => nf(ff)))];
      var tf
    }

    function kf(ff) {
      return Df(ff)
    }

    function Kf(ff) {
      return Df(ff)
    }

    function lf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Kc)];
      var tf
    }

    function Bf(ff) {
      return ff
    }

    function Qf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.rs), nf(tf.Ts)];
      var tf
    }

    function Yf(ff) {
      return nf(ff)
    }

    function Af(ff) {
      return zf(ff)
    }

    function Sf(ff) {
      return zf(ff)
    }

    function Vf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Hc)];
      var tf
    }

    function jf(ff) {
      return (sf ??= (0, bf.d)().map((ff => ff.name)), sf).map((tf => {
        return "string" === typeof(If = ff[tf]) ? nf(If) : Lf(If, df);
        var If
      }))
    }

    function Rf(ff) {
      return nf(ff)
    }

    function Pf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Oc), nf(tf.kc)];
      var tf
    }

    function yf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.wc, tf.Uc, tf.Jc];
      var tf
    }
  },
  40763: (ff, tf, If) => {
    function bf(ff) {
      return ff.includes("Leaf Bed")
    }

    function ef(ff) {
      return / Bed(?: Head)?(?:\||$)/.test(ff) && !bf(ff)
    }

    function Lf(ff) {
      return ff.includes(" Strongbed")
    }

    function nf(ff) {
      return bf(ff) || ef(ff) || Lf(ff)
    }
    If.d(tf, {
      c: () => nf,
      e: () => bf,
      i: () => Lf,
      j: () => ef
    })
  },
  40761: (ff, tf, If) => {
    If.d(tf, {
      b: () => df
    });
    var bf = If(40763),
      ef = If(11847);
    const Lf = [],
      nf = [],
      Ef = [],
      af = [];
    for (const sf of Object.keys(ef.m))(0, bf.e)(sf) ? Lf.push(sf) : (0, bf.j)(sf) && nf.push(sf), (0, bf.i)(sf) && Ef.push(sf), (sf.includes(" Bed Head") || sf.includes(" Strongbed Head")) && af.push(sf);
    const df = {
      leafBeds: Lf,
      woolBeds: nf,
      strongBeds: Ef,
      beds: [...Lf, ...nf, ...Ef],
      bedHeads: af,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41959: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      g: () => Ef
    });
    var bf = If(452),
      ef = If(11921);
    const Lf = new Set(ef.p),
      nf = new Map;

    function Ef(ff, tf) {
      let If = nf.get(tf);
      void 0 === If && (If = new Map, nf.set(tf, If));
      let ef = If.get(ff);
      return void 0 === ef && (ef = `${ff}${(0,bf.u)(tf)}`, If.set(ff, ef)), ef
    }
  },
  8579: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => ef,
      i: () => af,
      m: () => Lf,
      o: () => df,
      p: () => bf,
      q: () => Ef
    });
    let bf = function(ff) {
        return ff[ff.DEFAULT = 0] = "DEFAULT", ff[ff.BOAT = 1] = "BOAT", ff[ff.GLIDER = 2] = "GLIDER", ff[ff.BALLOON = 3] = "BALLOON", ff[ff.SLEEPING = 4] = "SLEEPING", ff[ff.RIDING_MOB = 5] = "RIDING_MOB", ff[ff.CAR = 6] = "CAR", ff[ff.HOVERCRAFT = 7] = "HOVERCRAFT", ff
      }({}),
      ef = function(ff) {
        return ff[ff.WOOD = 0] = "WOOD", ff[ff.OBSIDIAN = 1] = "OBSIDIAN", ff[ff.SPEED = 2] = "SPEED", ff
      }({}),
      Lf = function(ff) {
        return ff[ff.WOOD = 0] = "WOOD", ff[ff.IRON = 1] = "IRON", ff[ff.GOLD = 2] = "GOLD", ff[ff.DIAMOND = 3] = "DIAMOND", ff
      }({}),
      nf = function(ff) {
        return ff[ff.YELLOW = 0] = "YELLOW", ff[ff.WHITE = 1] = "WHITE", ff[ff.RED = 2] = "RED", ff[ff.PURPLE = 3] = "PURPLE", ff[ff.PINK = 4] = "PINK", ff[ff.ORANGE = 5] = "ORANGE", ff[ff.MAGENTA = 6] = "MAGENTA", ff[ff.LIME = 7] = "LIME", ff[ff.LIGHT_GRAY = 8] = "LIGHT_GRAY", ff[ff.LIGHT_BLUE = 9] = "LIGHT_BLUE", ff[ff.GREEN = 10] = "GREEN", ff[ff.GRAY = 11] = "GRAY", ff[ff.CYAN = 12] = "CYAN", ff[ff.BROWN = 13] = "BROWN", ff[ff.BLUE = 14] = "BLUE", ff[ff.BLACK = 15] = "BLACK", ff
      }({}),
      Ef = function(ff) {
        return ff[ff.ROTATION_1 = 0] = "ROTATION_1", ff[ff.ROTATION_2 = 1] = "ROTATION_2", ff[ff.ROTATION_3 = 2] = "ROTATION_3", ff[ff.ROTATION_4 = 3] = "ROTATION_4", ff
      }({}),
      af = function(ff) {
        return ff[ff.KART = 0] = "KART", ff[ff.OFF_ROADER = 1] = "OFF_ROADER", ff[ff.CAR = 2] = "CAR", ff[ff.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ff[ff.ARMORED_CAR = 4] = "ARMORED_CAR", ff[ff.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ff[ff.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ff[ff.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ff
      }({});
    bf.DEFAULT, bf.BOAT, ef.SPEED, bf.GLIDER, Lf.DIAMOND, bf.BALLOON, nf.BLACK, bf.SLEEPING, Ef.ROTATION_4, bf.RIDING_MOB, bf.CAR, af.MOONSTONE_MINING_DRILL, bf.HOVERCRAFT;
    let df = function(ff) {
      return ff[ff.NORMAL = 0] = "NORMAL", ff[ff.GLIDING = 1] = "GLIDING", ff[ff.FLOATING = 2] = "FLOATING", ff
    }({})
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);