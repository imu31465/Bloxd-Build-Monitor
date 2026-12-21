export const id = 170;
export const ids = [170];
export const modules = {
  42535: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => lk,
      e: () => dk
    });
    var rk = jk(4031),
      Yk = jk(1963),
      Qk = jk(76),
      wk = jk(9500),
      Tk = jk(4e3),
      ck = jk(1650),
      yk = jk(2604),
      Uk = jk(2571),
      Ak = jk(1970),
      Ck = jk(1528),
      Ek = jk(42539),
      Gk = jk(1383),
      Lk = jk.n(Gk),
      Dk = jk(1787),
      bk = jk(1867),
      Bk = jk(1618),
      Ik = jk(1413);
    const dk = "SleepingOverlay";

    function lk() {
      const {
        t: kk
      } = (0, Ck.D)(), [Rk, jk] = (0, Qk.useState)(!1), [Gk, lk] = (0, Qk.useState)(null), [qk, nk] = (0, Qk.useState)(1), [Kk, ak] = (0, Qk.useState)(!1), [pk, zk] = (0, Qk.useState)(!1), Fk = (0, Qk.useRef)(0), Hk = (0, Qk.useRef)(!1), Zk = (0, Qk.useRef)(!1), tk = (0, Qk.useRef)(), Xk = (0, Qk.useRef)(null);

      function xk() {
        const kk = null !== Gk && void 0 !== Gk ? Gk : "Rested Speed";
        yk.gameBridge.send("wakeUp", pk ? kk : null), Xk.current = null, jk(!1), lk(null), nk(1), ak(!1), zk(!1)
      }

      function Jk() {
        return !Kk && (xk(), !0)
      }
      return (0, Yk.e)("PlayerPhysicsTypeUpdate", (kk => {
        kk !== Xk.current && (Xk.current = kk, kk === wk.p.SLEEPING ? (Zk.current || (Fk.current = yk.gameBridge.lookup("cameraZoom", null), Zk.current = !0), Hk.current = !0, yk.gameBridge.send("setCameraZoom", 3), jk(!0), nk(function() {
          for (const kk of yk.gameBridge.lookup("blocksStandingOn", null)) {
            if (Ek.b.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
            if (Ek.b.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
            if (Ek.b.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
          }
          return 1
        }())) : (Zk.current = !1, jk(!1), lk(null), nk(1)))
      })), (0, Qk.useEffect)((() => () => {
        (0, ck.t)(dk)
      }), []), (0, Qk.useEffect)((() => {
        Rk ? (0, ck.w)(dk) : ((0, ck.t)(dk), Hk.current && (yk.gameBridge.send("setCameraZoom", Fk.current), Hk.current = !1))
      }), [Rk]), (0, Bk.y)("overlay", tk, Jk, Rk), (0, Ik.jsx)(rk.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Rk,
        timeout: 300,
        nodeRef: tk,
        unmountOnExit: !0,
        children: (0, Ik.jsx)("div", {
          ref: tk,
          onClick: kk => {
            Jk() && kk.stopPropagation()
          },
          children: (0, Ik.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, Ik.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Tk.i.map((Rk => (0, Ik.jsxs)(Sk, {
                restedEffect: Rk,
                pU: Gk,
                setChosenRestedEffect: lk,
                children: [(0, Ik.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, Ik.jsx)(Uk.e, {
                    text: [{
                      icon: Rk
                    }]
                  }), Tk.f[Rk].shortName]
                }), (0, Ik.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: kk(Tk.f[Rk].description, {
                    time: Tk.f[Rk].effectLevelDurations[qk] / 6e4
                  })
                })]
              }, Rk)))
            }), (0, Ik.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, Ik.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, Ik.jsxs)(Ak.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: kk => {
                  pk ? xk() : (ak(!0), (0, Dk.ob)((() => {
                    ak(!1), zk(!0)
                  }), !0)), kk.stopPropagation()
                },
                loading: Kk,
                children: [!pk && (0, Ik.jsxs)(Ik.Fragment, {
                  children: [(0, Ik.jsx)(bk.e, {
                    name: "film"
                  }), " ", kk("classicGame:watchAdToGetRestedPerk")]
                }), pk && kk("classicGame:wakeUp")]
              }), (0, Ik.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, Ik.jsx)("div", {
                  className: Lk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === qk
                  }),
                  children: (0, Ik.jsx)(Uk.e, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, Ik.jsx)("div", {
                  className: Lk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === qk
                  }),
                  children: (0, Ik.jsx)(Uk.e, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, Ik.jsx)("div", {
                  className: Lk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === qk
                  }),
                  children: (0, Ik.jsx)(Uk.e, {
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
    const Sk = (0, Qk.memo)((function(kk) {
      let {
        children: Rk,
        restedEffect: jk,
        pU: rk,
        setChosenRestedEffect: Yk
      } = kk;
      return jk === rk ? (0, Ik.jsx)(Ak.j, {
        onClick: kk => {
          kk.stopPropagation()
        },
        children: Rk
      }) : (0, Ik.jsx)(Ak.e, {
        onClick: kk => {
          Yk(jk), kk.stopPropagation()
        },
        children: Rk
      })
    }))
  },
  43850: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      startWasmPadGameplay: () => mR
    });
    var rk = jk(12767);
    var Yk = jk(29),
      Qk = jk(12669),
      wk = jk(12678),
      Tk = jk(11978),
      ck = jk(12008),
      yk = jk(11989),
      Uk = jk(11950);
    class Ak {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(kk, Rk, jk) {
        const rk = (0, Uk.f)(kk, Rk.lookDeadzone);
        if (Math.hypot(rk.x, rk.y) < .9 || Math.abs(rk.x) < Math.abs(rk.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = jk);
        const Yk = (Qk = Rk.lookSensitivityX, Math.min(1, 100 / Qk));
        var Qk;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (jk - this.fullTiltSinceMs - 250 * Yk) / (200 * Yk)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Ck = (kk, Rk, jk, rk, Yk) => {
        let Qk = 1;
        return "boost" === jk.lookCurve ? Qk = kk.update(Rk, jk, Yk) : kk.reset(),
          function(kk, Rk) {
            let {
              yawBoost: jk = 1,
              aiming: rk = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Yk = (0, Uk.e)((0, Uk.f)(kk, Rk.lookDeadzone), Rk.lookCurve),
              Qk = 220 * Math.PI / 180,
              wk = rk ? Rk.aimLookSensitivity / 100 : 1,
              Tk = Rk.lookSensitivityX / 100 * wk,
              ck = Rk.lookSensitivityY / 100 * wk;
            return {
              yawRadPerSec: Yk.x * Qk * Tk * jk * (Rk.invertLookX ? -1 : 1),
              pitchRadPerSec: Yk.y * Qk * .7 * ck * (Rk.invertLookY ? -1 : 1)
            }
          }(Rk, jk, {
            yawBoost: Qk,
            aiming: rk
          })
      },
      Ek = (kk, Rk) => Rk ? {
        move: kk.rightStick,
        look: kk.leftStick
      } : {
        move: kk.leftStick,
        look: kk.rightStick
      };
    var Gk = jk(1650),
      Lk = jk(6630),
      Dk = jk(42535),
      bk = jk(2357),
      Bk = jk(1525),
      Ik = jk(12019),
      dk = jk(12569),
      lk = jk(12697);
    const Sk = {
        emoteWheel: Qk.f,
        quickChatWheel: dk.c,
        actionWheel: lk.l
      },
      qk = Object.keys(Sk),
      nk = "dead",
      Kk = kk => (0, Gk.s)().includes(kk),
      ak = [{
        isOpen: Qk.h,
        openButton: () => (0, Tk.k)("emoteWheel"),
        aim: kk => {
          Yk.l.EA("emoteWheelPadAim", kk)
        },
        commit: kk => {
          Yk.l.EA("requestEmoteWheelPadCommit", kk)
        },
        close: () => {
          Yk.l.EA("requestEmoteWheelClose")
        }
      }, {
        isOpen: dk.c,
        openButton: () => (0, Tk.k)("chat"),
        aim: kk => {
          Yk.l.EA(dk.f, kk)
        },
        commit: kk => {
          Yk.l.EA(dk.k, kk)
        },
        close: () => {
          Yk.l.EA(dk.i)
        },
        keptOpenBy: [nk]
      }, {
        isOpen: lk.l,
        openButton: () => (0, Tk.k)("actionButton"),
        aim: kk => {
          Yk.l.EA(lk.c, kk)
        },
        commit: kk => {
          Yk.l.EA(lk.f, kk)
        },
        close: () => {
          Yk.l.EA(lk.e)
        }
      }],
      pk = () => {
        var kk;
        return null !== (kk = ak.find((kk => kk.isOpen()))) && void 0 !== kk ? kk : null
      },
      zk = kk => (0, Tk.Q)(kk.openButton()),
      Fk = (kk, Rk) => !(0, Uk.E)(kk.frame.values, Rk);
    var Hk = jk(21),
      Zk = jk(2194),
      tk = jk(6651),
      Xk = jk(12547),
      xk = jk(12016),
      Jk = jk(1888),
      Nk = jk(2310),
      vk = jk(12502),
      fk = jk(12692),
      ik = jk(2604),
      Vk = jk(12608),
      sk = jk(12604),
      uk = jk(12561);
    class Pk {
      constructor() {
        this.lostAtMs = null
      }
      update(kk, Rk) {
        return kk ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Rk, Rk - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class mk {
      constructor(kk, Rk) {
        this.press = kk, this.release = Rk, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(kk, Rk, jk, rk) {
        if (kk && null === this.downAtMs) return this.downAtMs = jk, this.latched = rk, void(this.token = this.press(rk));
        null !== this.downAtMs && (this.latched ? kk && this.end() : !Rk && jk - this.downAtMs >= 40 && this.end())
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
        const kk = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(kk)
      }
    }
    const hk = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      gk = kk => {
        let Rk = null;
        const jk = new uk.c,
          rk = () => {
            Rk && (((kk, Rk, jk) => {
              switch (jk.kind) {
                case "reload":
                  return void Rk.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Rk.specialActionUp(jk.action);
                case "customButton":
                  return void ik.gameBridge.send("pressCustomButton", {
                    id: jk.id,
                    down: !1
                  });
                case "touchButton":
                  kk.pressTouchButton(!1)
              }
            })(kk, Rk.bodies, Rk.action), Rk = null)
          },
          Qk = (jk, Yk, Qk, wk) => {
            rk(), Rk = {
              action: Yk,
              bodies: jk,
              heldBy: Qk,
              atMs: wk
            }, ((kk, Rk, jk) => {
              switch (jk.kind) {
                case "reload":
                  return Rk.reloadGun(), void Rk.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Rk.specialActionDown(jk.action);
                case "customButton":
                  return void ik.gameBridge.send("pressCustomButton", {
                    id: jk.id,
                    down: !0
                  });
                case "touchButton":
                  kk.pressTouchButton(!0)
              }
            })(kk, jk, Yk)
          };
        return {
          update: (wk, yk, Ak, Ck) => {
            var Ek;
            const Gk = (0, Vk.l)(kk.contextActionInputs()),
              Lk = null !== (Ek = Gk[0]) && void 0 !== Ek ? Ek : hk;
            (0, sk.c)((0, Vk.h)(Lk) ? Lk : null);
            const Dk = (0, Vk.e)(Gk);
            (0, sk.g)(Dk);
            const bk = (0, Tk.k)("actionButton");
            if (Dk) {
              const kk = jk.update(yk.wasPressed(bk), yk.isHeld(bk), Ak, Ck);
              "tap" === kk ? Qk(wk, Lk, [bk], Ak) : "hold" === kk && (ck.b.consumeButton(bk), Yk.l.EA(lk.g, Gk))
            } else jk.release(), yk.wasPressed(bk) && Qk(wk, Lk, [bk], Ak);
            Rk && Ak - Rk.atMs >= 40 && !Rk.heldBy.some((kk => (0, Uk.E)(yk.frame.values, kk))) && rk()
          },
          pressPicked: (kk, Rk) => {
            Qk(kk, Rk, [(0, Tk.k)("menuConfirm"), (0, Tk.k)("actionButton")], performance.now())
          },
          release: () => {
            jk.release(), rk(), (0, sk.c)(null), (0, sk.g)(!1)
          }
        }
      };
    var ek = jk(11946);
    var Wk = jk(12621),
      Ok = jk(460),
      Mk = jk(4343),
      kR = jk(12001),
      RR = jk(12764);
    class jR {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(kk, Rk) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Rk, this.graceEndsMs = Rk + 500);
        const jk = Rk < this.graceEndsMs;
        return jk && (kk.sneakPressed || kk.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Rk + 300))), kk.sneakHeld ? jk && kk.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: kk.sneakHeld && !this.ignoringHeld,
          sneakPressed: kk.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: kk.sneakTogglePressed && !jk
        }
      }
    }
    var rR = jk(12750),
      YR = jk(12627),
      QR = jk(12632),
      wR = jk(12635);
    class TR {
      constructor(kk) {
        this.bodies = kk, this.gesture = new uk.c, this.zoomBodies = null
      }
      update(kk, Rk, jk, rk, Yk) {
        if (!Yk) return this.release(), kk.wasPressed(Rk);
        if (null !== this.zoomBodies) return kk.isHeld(Rk) || this.endZoom(), !1;
        const Qk = this.gesture.update(kk.wasPressed(Rk), kk.isHeld(Rk), jk, rk);
        return "hold" === Qk && kk.isHeld(Rk) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Qk
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var kk;
        null === (kk = this.zoomBodies) || void 0 === kk || kk.zoom(!1), this.zoomBodies = null
      }
    }
    var cR = jk(12509),
      yR = jk(12577);
    const UR = () => cR.b[(0, yk.j)().tapHoldTime].wheelMs,
      AR = () => ((0, Xk.e)(), (0, yR.e)("controllerMenuKey")),
      CR = (kk, Rk, jk) => new mk((jk => {
        const rk = kk.bodies();
        return {
          bodies: rk,
          press: Rk(rk, jk)
        }
      }), (kk => {
        let {
          bodies: Rk,
          press: rk
        } = kk;
        jk(Rk, rk)
      })),
      ER = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      GR = kk => {
        const Rk = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let jk = ER;
        const Qk = new jR,
          wk = Yk.l.subscribe("appManagerUpdated|activeInputDevice", (Rk => {
            kk.deviceChanged(Rk)
          }));
        let Ak = null,
          Ck = 0;
        const Gk = () => {
          Ak = null, (0, YR.f)(null)
        };
        let ak = !1;
        const pk = new Pk,
          zk = kk.look,
          Fk = new uk.c,
          Xk = new uk.c,
          ik = gk(kk),
          Vk = Yk.l.subscribe(lk.k, (Rk => {
            ik.pressPicked(kk.bodies(), Rk)
          })),
          sk = CR(kk, ((kk, Rk) => kk.primaryFireDown(!Rk)), ((kk, Rk) => {
            kk.primaryFireUp(Rk)
          })),
          mk = CR(kk, (kk => kk.altFireDown()), ((kk, Rk) => {
            kk.altFireUp(Rk)
          }));
        let hk = !1,
          yR = -1 / 0,
          GR = !1,
          LR = !1;
        const DR = (0, vk.b)(Uk.W),
          bR = (0, vk.b)(Uk.W),
          BR = new uk.c;
        let IR = !1;
        const dR = new TR((() => kk.bodies())),
          lR = () => {
            DR.reset(), bR.reset(), BR.release(), dR.release(), (0, wR.f)(!1), zk.release(), sk.cancel(), (0, QR.h)(!1), mk.cancel(), ik.release(), Fk.release(), Xk.release(), Gk()
          },
          SR = function() {
            let rk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            lR(), GR = !1, rk || (hk = !1, jk = ER, Object.assign(Rk, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), kk.stopMoving())
          };
        let qR = !1;
        const nR = function(rk, wk, ck) {
            let Ak = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Jk.h)()) return void(qR || (qR = !0, hk = !1, kk.stopMoving()));
            qR = !1;
            const Ck = (0, yk.j)(),
              Ek = ((kk, Rk) => {
                const jk = (0, Uk.f)(kk, Rk),
                  rk = Math.min(1, Math.hypot(jk.x, jk.y));
                return {
                  magnitude: rk,
                  speed: Math.min(1, rk / .8),
                  headingOffset: 0 === rk ? 0 : Math.atan2(jk.x, -jk.y),
                  x: jk.x,
                  y: jk.y
                }
              })(wk, Ck.moveDeadzone),
              Gk = (0, Tk.k)("sprint");
            jk = ((kk, Rk) => {
              let {
                sprintPressed: jk,
                magnitude: rk,
                autoSprint: Yk,
                nowMs: Qk
              } = Rk;
              const wk = jk ? Qk : kk.latchedAtMs,
                Tk = (kk => {
                  let {
                    running: Rk,
                    magnitude: jk,
                    sprintPressed: rk,
                    autoSprint: Yk
                  } = kk;
                  return !(jk < .5) && (!!rk || !!(Yk && jk >= .9) || Rk)
                })({
                  running: kk.running,
                  magnitude: rk,
                  sprintPressed: Qk - wk <= 1e3,
                  autoSprint: Yk
                });
              return {
                running: Tk,
                latchedAtMs: Tk ? -1 / 0 : wk
              }
            })(jk, {
              sprintPressed: rk.wasPressed(Gk),
              magnitude: Ek.magnitude,
              autoSprint: Ck.autoSprint,
              nowMs: ck
            }), Rk.running = jk.running, Rk.sprintHeld = rk.isHeld(Gk), Rk.x = Ek.x, Rk.y = Ek.y, Rk.magnitude = Ek.speed, Rk.headingOffset = Ek.headingOffset, Ek.magnitude > 0 && (!hk || ck - yR >= 1e3) && (yR = ck, Yk.l.EA("stickMoved")), hk = Ek.magnitude > 0;
            const Lk = (0, Tk.k)("jump");
            if (Rk.jumpHeld = rk.isHeld(Lk), Rk.jumpPressed = rk.wasPressed(Lk), Rk.jumpPressed && kk.bodies().jumpDown(), Ak) return void kk.move(Rk, null);
            const Dk = (0, Tk.k)("sneak"),
              bk = Qk.filter({
                sneakHeld: rk.isHeld(Dk),
                sneakPressed: rk.wasPressed(Dk),
                sneakTogglePressed: dR.update(rk, (0, Tk.k)("sneakToggle"), ck, UR(), kk.zoomAllowed())
              }, ck);
            kk.move(Rk, {
              ...bk,
              mode: Ck.sneakMode
            })
          },
          KR = (kk, Rk) => {
            const jk = (0, Tk.k)("chat");
            if ("off" === (0, yk.j)().quickChat) return void(kk.wasPressed(jk) && (ck.b.consumeButton(jk), Yk.l.EA(Wk.e)));
            const rk = Fk.update(kk.wasPressed(jk), kk.isHeld(jk), Rk, UR());
            "tap" === rk || "hold" === rk && null === (0, Nk.d)() ? Yk.l.EA(Wk.e) : "hold" === rk && (ck.b.consumeButton(jk), Yk.l.EA(dk.l))
          },
          aR = (Rk, jk) => {
            ((kk, Rk) => {
              const jk = (0, fk.c)(),
                rk = (0, Tk.k)("emoteWheel");
              if ("wheel" === (0, yk.j)().emoteButton) return kk.wasPressed(rk) && (ck.b.consumeButton(rk), Yk.l.EA("requestEmoteWheelPadOpen", !0)), (0, fk.c)() !== jk;
              const Qk = Xk.update(kk.wasPressed(rk), kk.isHeld(rk), Rk, UR());
              return "tap" === Qk ? Yk.l.EA("requestEmoteRepeatLast") : "hold" === Qk && (ck.b.consumeButton(rk), Yk.l.EA("requestEmoteWheelPadOpen", !1)), (0, fk.c)() !== jk
            })(Rk, jk) || KR(Rk, jk), Rk.wasPressed((0, Tk.k)("inventory")) && (ck.b.consumeButton((0, Tk.k)("inventory")), (0, Zk.V)(AR(), "inventory", kk.hasFullInventory())), Rk.wasPressed((0, Tk.k)("pause")) && (ck.b.consumeButton((0, Tk.k)("pause")), (0, tk.e)(AR())), Rk.wasPressed((0, Tk.k)("leaderboard")) && !(0, Lk.d)() && (ck.b.consumeButton((0, Tk.k)("leaderboard")), ((kk, Rk) => {
              if ("shop" === (0, kR.e)()) return Yk.l.EA(RR.i), void(0, Zk._)(kk, Ok.r.SHOP, !0);
              (0, Zk.bb)(kk, Rk, (0, Mk.v)())
            })(AR(), kk.hasLobbyTab()))
          },
          pR = (Rk, jk) => {
            const rk = kk.bodies();
            ((Rk, jk) => {
              const rk = (0, Tk.k)("attack"),
                Yk = Rk.wasPressed(rk);
              Yk && !sk.isLatched() && (ak = kk.targetsBlock()), sk.update(Yk, Rk.isHeld(rk), jk, "toggle" === (0, yk.j)().attackMode), sk.isLatched() && ak ? pk.update(kk.targetsBlock(), jk) && sk.unlatch() : pk.reset(), (0, QR.h)(sk.isLatched())
            })(Rk, jk), mk.update(Rk.wasPressed((0, Tk.k)("use")), Rk.isHeld((0, Tk.k)("use")), jk, !1), DR.update(Rk.isHeld((0, Tk.k)("hotbarPrevious")), jk) && kk.scrollHotbar(-1), bR.update(Rk.isHeld((0, Tk.k)("hotbarNext")), jk) && kk.scrollHotbar(1), ((Rk, jk, rk) => {
              const Yk = (0, Tk.k)("perspective"),
                Qk = (0, Tk.k)("pickBlock"),
                wk = kk.pickBlockAllowed();
              (0, wR.f)(wk && !IR && kk.targetsBlock());
              const ck = () => {
                jk.pickBlock() && (IR = !0, (0, wR.f)(!1))
              };
              if (!wk || Qk !== Yk) return BR.release(), Rk.wasPressed(Yk) && jk.swapCameraZoom(), void(wk && Rk.wasPressed(Qk) && ck());
              const yk = BR.update(Rk.wasPressed(Qk), Rk.isHeld(Qk), rk, UR());
              "tap" === yk ? ck() : "hold" === yk && jk.swapCameraZoom()
            })(Rk, rk, jk), ((Rk, jk, rk) => {
              const Yk = (0, Tk.k)("drop");
              if (Rk.wasPressed(Yk)) {
                jk.dropItem(!1);
                const kk = (0, yk.j)();
                "off" !== kk.buttonRepeat && (Ak = rk, Ck = cR.b[kk.tapHoldTime].dropStackMs, (0, YR.f)(Ck))
              }
              null !== Ak && (!Rk.isHeld(Yk) || kk.selectedSlotEmpty() ? Gk() : rk - Ak >= Ck && (Gk(), jk.dropItem(!0)))
            })(Rk, rk, jk), ik.update(rk, Rk, jk, UR()), aR(Rk, jk)
          },
          zR = ck.b.register({
            name: "gameplay",
            isActive: () => {
              const Rk = hk && "keyboardMouse" === Hk.c.get("activeInputDevice") && !(0, xk.K)(),
                jk = (0, xk.l)() ? [nk] : [];
              return ((0, xk.l)() || Rk) && (0, Ik.f)(jk) && kk.hasPlayer()
            },
            onFrame: kk => {
              const Rk = performance.now(),
                jk = (0, yk.j)(),
                Yk = ((kk, Rk) => Rk ? {
                  ...kk,
                  isHeld: jk => jk !== Rk && kk.isHeld(jk),
                  wasPressed: jk => jk !== Rk && kk.wasPressed(jk),
                  wasReleased: jk => jk !== Rk && kk.wasReleased(jk),
                  value: jk => jk === Rk ? 0 : kk.value(jk)
                } : kk)(kk, ((kk, Rk, jk) => jk && kk.gyroAiming && "button" === kk.gyroActivation && kk.gyroButton !== Rk ? kk.gyroButton : null)(jk, (0, Tk.k)("pause"), (0, rk.e)().isSupported())),
                wk = Ek(Yk, jk.swapSticks);
              return (0, xk.l)() ? (GR = !1, (0, Ik.f)() ? (LR = !1, zk.update(wk.look, jk, Yk.isHeld((0, Tk.k)("use"))), nR(Yk, wk.move, Rk), void pR(Yk, Rk)) : (LR || (LR = !0, Qk.lostToPadScreen(), SR()), void KR(Yk, Rk))) : (GR || (lR(), GR = !0), void nR(Yk, wk.move, Rk))
            },
            onDeactivate: kk => {
              (0, xk.l)() && Qk.lostToPadScreen(), SR(kk)
            },
            onPeekFrame: Rk => {
              (0, xk.l)() && (0, Ik.f)(qk) && kk.hasPlayer() ? nR(Rk, Ek(Rk, (0, yk.j)().swapSticks).move, performance.now(), !0) : SR()
            }
          }),
          FR = (kk => {
            const Rk = [(0, Ik.n)(nk, (() => kk.hasPlayer() && kk.isPlayerDead())), (0, Ik.n)("sleeping", (() => Kk(Dk.e))), (0, Ik.n)("turnstile", (() => Kk(Bk.k))), (0, Ik.n)("videoAd", bk.i), (0, Ik.n)("replay", (() => (0, Lk.d)() || kk.isReplayMode())), (0, Ik.n)("freeCamera", (() => kk.isFreeCameraOn())), ...Object.entries(Sk).map((kk => {
              let [Rk, jk] = kk;
              return (0, Ik.n)(Rk, jk)
            }))];
            return () => {
              for (const kk of Rk) kk()
            }
          })(kk),
          HR = (() => {
            const kk = Yk.l.subscribe(ek.d, (kk => {
              !kk && (0, xk.l)() && "inGame" === Hk.c.get("gameState") && Yk.l.EA("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              Yk.l.unsubscribe(kk)
            }
          })();
        return () => {
          SR(), kk.uninstall(), (0, rR.f)(!1), (0, wR.f)(!1), Yk.l.unsubscribe(wk), Yk.l.unsubscribe(Vk), zR(), FR(), HR(), zk.uninstall()
        }
      };
    var LR = jk(2633),
      DR = jk(43858),
      bR = jk(7802),
      BR = jk(7786),
      IR = jk(43861),
      dR = jk(41718),
      lR = jk(7813),
      SR = jk(43941),
      qR = jk(4290),
      nR = jk(12554);
    const KR = kk => {
        const Rk = lR.b.indexOf(kk);
        if (Rk < 0) throw new Error(`No core action "${kk}"`);
        return Rk
      },
      aR = KR("primary-fire"),
      pR = KR("alt-fire"),
      zR = KR("mid-fire"),
      FR = KR("jump"),
      HR = KR("ReloadGun"),
      ZR = KR("SwapCameraZoom"),
      oR = KR("Zoom"),
      tR = KR("TouchAction1"),
      XR = {
        SpecialAction1: KR("SpecialAction1"),
        SpecialAction2: KR("SpecialAction2")
      },
      xR = (kk, Rk) => {
        (0, qR.r)(bR.M.PadAction, kk, 0, 0, (0, qR.n)(Rk, performance.now()))
      },
      JR = kk => {
        xR(kk, DR.Md.Down)
      },
      NR = kk => {
        xR(kk, 0)
      },
      vR = kk => {
        JR(kk), NR(kk)
      },
      fR = () => {
        const kk = (0, dR.i)();
        return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
      },
      iR = kk => DR.s.playerFlags(kk.api.apiView, 0),
      VR = kk => null !== kk && DR.s.targetBlockId(kk.api.apiView, 0) !== DR.md,
      sR = () => {
        const kk = (0, rk.e)(),
          Rk = new Ak;
        let jk = !1;
        const Yk = (kk, Rk) => {
            (0, qR.r)(bR.M.PadLook, DR.Vd.Rate, kk, Rk, 0)
          },
          Qk = () => {
            jk = !1, Rk.reset(), Yk(0, 0)
          };
        return {
          update: (rk, Qk, wk) => {
            jk || (kk.discardPending(), jk = !0);
            const Tk = Ck(Rk, rk, Qk, wk, performance.now());
            Yk(Tk.yawRadPerSec, Tk.pitchRadPerSec);
            const ck = kk.drainLookDelta();
            0 === ck.KJ && 0 === ck.HJ || (0, qR.r)(bR.M.PadLook, DR.Vd.Gyro, ck.KJ, ck.HJ, 0)
          },
          release: Qk,
          uninstall: Qk
        }
      },
      uR = () => {
        const kk = fR();
        return null !== kk && 0 !== (iR(kk) & DR.$d.PadSneakToggled)
      },
      PR = () => {
        const kk = (kk => {
          const Rk = kk => function() {
            return (0, SR.b)(), kk(...arguments)
          };
          return {
            primaryFireDown: Rk((kk => (xR(aR, DR.Md.Down | (kk ? DR.Md.Repeat : 0)), 0))),
            primaryFireUp: Rk((() => {
              NR(aR)
            })),
            altFireDown: Rk((() => (JR(pR), 0))),
            altFireUp: Rk((() => {
              NR(pR)
            })),
            jumpDown: Rk((() => {
              vR(FR)
            })),
            specialActionDown: Rk((kk => {
              JR(XR[kk])
            })),
            specialActionUp: Rk((kk => {
              NR(XR[kk])
            })),
            reloadGun: Rk((() => {
              vR(HR)
            })),
            dropItem: Rk((kk => {
              xR(DR.Pd.Drop, DR.Md.Down | (kk ? DR.Md.Stack : 0))
            })),
            swapCameraZoom: Rk((() => {
              vR(ZR)
            })),
            zoom: Rk((kk => {
              kk ? JR(oR) : NR(oR)
            })),
            pickBlock: Rk((() => (vR(zR), VR(kk()))))
          }
        })(fR);
        let Rk = !1,
          jk = null;
        const rk = () => {
          var kk;
          null === (kk = jk) || void 0 === kk || kk(), jk = null
        };
        return {
          bodies: () => kk,
          look: sR(),
          move: (kk, jk) => {
            var Yk;
            rk();
            const {
              bits: Qk,
              flips: wk
            } = (kk => {
              if (null === kk) return {
                bits: DR.Sd.Peek,
                flips: 0
              };
              const Rk = kk.sneakHeld ? DR.Sd.SneakHeld : 0;
              return "hold" === kk.mode ? {
                bits: Rk | DR.Sd.SneakHoldMode,
                flips: kk.sneakTogglePressed ? 1 : 0
              } : {
                bits: Rk,
                flips: kk.sneakPressed || kk.sneakTogglePressed ? 1 : 0
              }
            })(jk);
            null !== (Yk = fR()) && void 0 !== Yk && Yk.padMove(kk.x, kk.y, kk.magnitude, kk.headingOffset, (kk => DR.Sd.Active | (kk.jumpHeld ? DR.Sd.JumpHeld : 0) | (kk.jumpPressed ? DR.Sd.JumpPressed : 0) | (kk.running ? DR.Sd.Running : 0) | (kk.sprintHeld ? DR.Sd.SprintHeld : 0))(kk) | Qk, wk) && (Rk = !0), (0, rR.f)(uR())
          },
          stopMoving: () => {
            var kk;
            Rk && (Rk = !(null !== (kk = fR()) && void 0 !== kk && kk.padMove(0, 0, 0, 0, 0, 0)), rk(), jk = (0, BR.v)((() => {
              rk(), (0, rR.f)(uR())
            })))
          },
          uninstall: rk,
          deviceChanged: kk => {
            var jk;
            "touch" === kk ? ((0, rR.f)(!1), null !== (jk = fR()) && void 0 !== jk && jk.padMove(0, 0, 0, 0, DR.Sd.EndToggle, 0) && (Rk = !1)) : "gamepad" === kk && (0, rR.f)(uR())
          },
          hasPlayer: () => null !== fR(),
          isPlayerDead: () => {
            var kk;
            return !1 === (null === (kk = fR()) || void 0 === kk ? void 0 : kk.localPlayerAlive())
          },
          isReplayMode: () => {
            const kk = fR();
            return null !== kk && 0 !== (iR(kk) & DR.$d.Replay)
          },
          isFreeCameraOn: () => {
            const kk = fR();
            return null !== kk && 0 !== (iR(kk) & DR.$d.FreeCam)
          },
          targetsBlock: () => VR(fR()),
          selectedSlotEmpty: () => {
            var kk;
            return !(null !== (kk = fR()) && void 0 !== kk && kk.items.held())
          },
          pickBlockAllowed: () => !!LR.c.get("creative") && !!LR.c.get("canPickBlocks"),
          zoomAllowed: () => !!LR.c.get("canUseZoomKey"),
          scrollHotbar: kk => {
            xR(DR.Pd.Hotbar, DR.Md.Down | (kk > 0 ? DR.Md.Next : 0))
          },
          hasFullInventory: IR.n,
          hasLobbyTab: () => (0, nR.b)({
            lobbyLeaderboardInfo: LR.c.get("lobbyLeaderboardInfo"),
            lobbyManage: LR.c.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var kk, Rk, jk, rk;
            const Yk = fR();
            return {
              holdingGun: !1 !== (null === Yk || void 0 === Yk ? void 0 : Yk.localPlayerAlive()) && "Gun" === (null === Yk || void 0 === Yk || null === (kk = Yk.items.held()) || void 0 === kk || null === (Rk = kk.typeObj) || void 0 === Rk ? void 0 : Rk.type),
              customButtons: null !== (jk = LR.c.get("customButtons")) && void 0 !== jk ? jk : null,
              touchscreenActionButton: null !== (rk = LR.c.get("touchscreenActionButton")) && void 0 !== rk ? rk : null
            }
          },
          pressTouchButton: kk => {
            kk ? JR(tR) : NR(tR)
          }
        }
      },
      mR = () => {
        const kk = GR(PR()),
          Rk = (() => {
            let kk = null,
              Rk = !1,
              jk = !1;
            return ck.b.register({
              name: "wheel",
              isActive: () => null !== pk(),
              peek: () => {
                const kk = pk();
                return kk && zk(kk) ? null : {
                  over: "gameplay",
                  stick: (0, yk.j)().swapSticks ? "right" : "left"
                }
              },
              onFrame: rk => {
                var Yk;
                const Qk = pk();
                if (!Qk) return;
                if (null !== (0, Ik.d)([...qk, ...null !== (Yk = Qk.keptOpenBy) && void 0 !== Yk ? Yk : []])) return void Qk.close();
                const Uk = Qk.openButton(),
                  Ak = Ek(rk.frame, (0, yk.j)().swapSticks),
                  Ck = zk(Qk) ? Ak.move : Ak.look;
                kk !== Qk ? (kk = Qk, Rk = !Fk(rk, Uk) || Math.hypot(Ck.x, Ck.y) >= wk.D, jk = !1) : jk && (jk = !1, Fk(rk, Uk) && (Rk = !1)), Qk.aim(Ck);
                const Gk = (0, Tk.k)("menuConfirm"),
                  Lk = (0, Tk.k)("menuBack");
                return rk.wasPressed(Lk) ? (ck.b.consumeButton(Lk), void Qk.close()) : rk.wasPressed(Gk) || rk.wasPressed(Uk) ? (ck.b.consumeButton(Gk), ck.b.consumeButton(Uk), void Qk.commit(!1)) : void(Rk && Fk(rk, Uk) && (Rk = !1, Qk.commit(!0)))
              },
              onDeactivate: () => {
                jk = null !== kk && pk() === kk, jk || (kk = null, Rk = !1)
              }
            })
          })(),
          jk = null;
        return () => {
          kk(), Rk(), null === jk || void 0 === jk || jk()
        }
      }
  },
  43941: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => Qk,
      e: () => Yk
    });
    let rk = null;

    function Yk(kk) {
      rk = kk
    }

    function Qk(kk) {
      rk === kk && (rk = null)
    }

    function wk() {
      var kk;
      null === (kk = rk) || void 0 === kk || kk()
    }
  },
  43867: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => dk,
      E: () => lk,
      G: () => Dk,
      J: () => ak,
      M: () => Zk,
      Q: () => Gk,
      R: () => Nk,
      S: () => Bk,
      T: () => bk,
      V: () => Ik,
      Z: () => Sk,
      c: () => Yk,
      e: () => Xk,
      f: () => tk,
      h: () => Hk,
      j: () => Ek,
      k: () => Lk,
      m: () => zk,
      p: () => Jk,
      q: () => nk,
      s: () => xk,
      t: () => pk,
      w: () => Kk,
      y: () => qk,
      z: () => Fk
    });
    var rk = jk(3959);
    const Yk = {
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
      CreatorPurchaseAnswer: 99,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Qk(kk, Rk) {
      return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => Rk(kk))) : kk : Array.from(kk, (kk => Rk(kk)))
    }

    function wk(kk) {
      if ("string" !== typeof kk) return kk;
      for (let Rk = 0; Rk < kk.length; Rk++) {
        const jk = kk.charCodeAt(Rk);
        if (jk >= 55296 && jk <= 57343) return ck.decode(Tk.encode(kk))
      }
      return kk
    }
    const Tk = new TextEncoder,
      ck = new TextDecoder;

    function yk(kk) {
      return kk
    }
    let Uk;

    function Ak(kk) {
      return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.jw)]
    }

    function Ck(kk) {
      return null === kk || "object" !== typeof kk ? kk : [Qk(kk.BR, yk), Qk(kk.Cw, yk)]
    }

    function Ek(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.TT), wk(Rk.cT)];
      var Rk
    }

    function Gk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.id, Rk.accepted];
      var Rk
    }

    function Lk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.HY, wk(Rk.ZY), Rk.oY, wk(Rk.xY), Rk.fY, Rk.iY, Rk.dT, wk(Rk.lT), wk(Rk.ST)];
      var Rk
    }

    function Dk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.QT, yk), Rk.wT];
      var Rk
    }

    function bk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.rA, (kk => wk(kk))), wk(Rk.YA), Rk.QA];
      var Rk
    }

    function Bk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.vT, yk), wk(Rk.fT), wk(Rk.iT), Rk.VT];
      var Rk
    }

    function Ik(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lj), wk(Rk.Sj)];
      var Rk
    }

    function dk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.UA)];
      var Rk
    }

    function lk(kk) {
      return wk(kk)
    }

    function Sk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Yw), wk(Rk.Qw), wk(Rk.policy), wk(Rk.jw), Qk(Rk.ww, (kk => wk(kk)))];
      var Rk
    }

    function qk(kk) {
      return Ak(kk)
    }

    function nk(kk) {
      return Ak(kk)
    }

    function Kk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.dU)];
      var Rk
    }

    function ak(kk) {
      return kk
    }

    function pk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.AA), wk(Rk.CA)];
      var Rk
    }

    function zk(kk) {
      return wk(kk)
    }

    function Fk(kk) {
      return Ck(kk)
    }

    function Hk(kk) {
      return Ck(kk)
    }

    function Zk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.pU)];
      var Rk
    }

    function tk(kk) {
      return (Uk ??= (0, rk.e)().map((kk => kk.name)), Uk).map((Rk => {
        return "string" === typeof(jk = kk[Rk]) ? wk(jk) : Qk(jk, yk);
        var jk
      }))
    }

    function Xk(kk) {
      return wk(kk)
    }

    function xk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Rc), wk(Rk.jc)];
      var Rk
    }

    function Jk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lU), Rk.accepted, Rk.SU];
      var Rk
    }

    function Nk(kk) {
      return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.eU, Rk.WU, Rk.OU];
      var Rk
    }
  },
  42545: (kk, Rk, jk) => {
    function rk(kk) {
      return kk.includes("Leaf Bed")
    }

    function Yk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !rk(kk)
    }

    function Qk(kk) {
      return kk.includes(" Strongbed")
    }

    function wk(kk) {
      return rk(kk) || Yk(kk) || Qk(kk)
    }
    jk.d(Rk, {
      e: () => wk,
      i: () => rk,
      k: () => Qk,
      n: () => Yk
    })
  },
  42539: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk
    });
    var rk = jk(42545),
      Yk = jk(9674);
    let Qk = null;

    function wk() {
      if (null !== Qk) return Qk;
      const kk = [],
        Rk = [],
        jk = [],
        wk = [];
      for (const Qk of Object.keys(Yk.l))(0, rk.i)(Qk) ? kk.push(Qk) : (0, rk.n)(Qk) && Rk.push(Qk), (0, rk.k)(Qk) && jk.push(Qk), (Qk.includes(" Bed Head") || Qk.includes(" Strongbed Head")) && wk.push(Qk);
      return Qk = {
        leafBeds: kk,
        woolBeds: Rk,
        strongBeds: jk,
        beds: [...kk, ...Rk, ...jk],
        bedHeads: wk
      }, Qk
    }
    const Tk = {
      get leafBeds() {
        return wk().leafBeds
      },
      get woolBeds() {
        return wk().woolBeds
      },
      get strongBeds() {
        return wk().strongBeds
      },
      get beds() {
        return wk().beds
      },
      get bedHeads() {
        return wk().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  9500: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      d: () => Yk,
      f: () => ck,
      j: () => Qk,
      m: () => yk,
      p: () => rk,
      s: () => Tk
    });
    let rk = function(kk) {
        return kk[kk.DEFAULT = 0] = "DEFAULT", kk[kk.BOAT = 1] = "BOAT", kk[kk.GLIDER = 2] = "GLIDER", kk[kk.BALLOON = 3] = "BALLOON", kk[kk.SLEEPING = 4] = "SLEEPING", kk[kk.RIDING_MOB = 5] = "RIDING_MOB", kk[kk.CAR = 6] = "CAR", kk[kk.HOVERCRAFT = 7] = "HOVERCRAFT", kk
      }({}),
      Yk = function(kk) {
        return kk[kk.WOOD = 0] = "WOOD", kk[kk.OBSIDIAN = 1] = "OBSIDIAN", kk[kk.SPEED = 2] = "SPEED", kk
      }({}),
      Qk = function(kk) {
        return kk[kk.WOOD = 0] = "WOOD", kk[kk.IRON = 1] = "IRON", kk[kk.GOLD = 2] = "GOLD", kk[kk.DIAMOND = 3] = "DIAMOND", kk
      }({}),
      wk = function(kk) {
        return kk[kk.YELLOW = 0] = "YELLOW", kk[kk.WHITE = 1] = "WHITE", kk[kk.RED = 2] = "RED", kk[kk.PURPLE = 3] = "PURPLE", kk[kk.PINK = 4] = "PINK", kk[kk.ORANGE = 5] = "ORANGE", kk[kk.MAGENTA = 6] = "MAGENTA", kk[kk.LIME = 7] = "LIME", kk[kk.LIGHT_GRAY = 8] = "LIGHT_GRAY", kk[kk.LIGHT_BLUE = 9] = "LIGHT_BLUE", kk[kk.GREEN = 10] = "GREEN", kk[kk.GRAY = 11] = "GRAY", kk[kk.CYAN = 12] = "CYAN", kk[kk.BROWN = 13] = "BROWN", kk[kk.BLUE = 14] = "BLUE", kk[kk.BLACK = 15] = "BLACK", kk
      }({}),
      Tk = function(kk) {
        return kk[kk.ROTATION_1 = 0] = "ROTATION_1", kk[kk.ROTATION_2 = 1] = "ROTATION_2", kk[kk.ROTATION_3 = 2] = "ROTATION_3", kk[kk.ROTATION_4 = 3] = "ROTATION_4", kk
      }({}),
      ck = function(kk) {
        return kk[kk.KART = 0] = "KART", kk[kk.OFF_ROADER = 1] = "OFF_ROADER", kk[kk.CAR = 2] = "CAR", kk[kk.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", kk[kk.ARMORED_CAR = 4] = "ARMORED_CAR", kk[kk.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", kk[kk.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", kk[kk.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", kk
      }({});
    rk.DEFAULT, rk.BOAT, Yk.SPEED, rk.GLIDER, Qk.DIAMOND, rk.BALLOON, wk.BLACK, rk.SLEEPING, Tk.ROTATION_4, rk.RIDING_MOB, rk.CAR, ck.MOONSTONE_MINING_DRILL, rk.HOVERCRAFT;
    let yk = function(kk) {
      return kk[kk.NORMAL = 0] = "NORMAL", kk[kk.GLIDING = 1] = "GLIDING", kk[kk.FLOATING = 2] = "FLOATING", kk
    }({})
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);